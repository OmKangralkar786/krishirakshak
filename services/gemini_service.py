import asyncio
from datetime import datetime
import io
import json
import logging
import re
from typing import Any
from urllib.parse import urlparse

from google import genai
from google.genai import errors as genai_errors
from google.genai import types
from PIL import Image, ImageOps, UnidentifiedImageError

from config import (
    ALLOWED_IMAGE_MIME_TYPES,
    MAX_IMAGE_BYTES,
    MAX_IMAGE_DIMENSION,
    SUPPORTED_LANGUAGES,
    get_gemini_api_key,
    get_gemini_model,
    normalize_language,
)
from models.schemas import (
    ChatAdvisorResponse,
    CropDiagnosisResponse,
    GeminiDiagnosisPayload,
    GroundingSource,
    MandiAdvisorResponse,
    NearbyMandiPrice,
)

logger = logging.getLogger("krishirakshak.gemini")


class GeminiConfigError(Exception):
    """Raised when GEMINI_API_KEY is missing or invalid."""


class ImageValidationError(Exception):
    """Raised when uploaded crop photo is invalid or exceeds limits."""


class GeminiUpstreamError(Exception):
    """Raised when the Gemini API call fails."""

    def __init__(self, message: str, status_code: int = 502) -> None:
        super().__init__(message)
        self.status_code = status_code


_client_cache: dict[str, genai.Client] = {}


def _get_client() -> genai.Client:
    api_key = get_gemini_api_key()
    if not api_key:
        raise GeminiConfigError(
            "GEMINI_API_KEY is not configured on the server. "
            "Set GEMINI_API_KEY in your environment variables to enable AI diagnosis and live Mandi advisory."
        )
    client = _client_cache.get(api_key)
    if client is None:
        client = genai.Client(api_key=api_key)
        _client_cache.clear()
        _client_cache[api_key] = client
    return client


def _process_and_validate_image(
    raw_bytes: bytes, content_type: str | None
) -> tuple[bytes, str]:
    """Validate uploaded image bytes and normalize dimensions/orientation."""
    if not raw_bytes:
        raise ImageValidationError("Uploaded image file is empty.")
    if len(raw_bytes) > MAX_IMAGE_BYTES:
        raise ImageValidationError(
            f"Image exceeds maximum allowed size of {MAX_IMAGE_BYTES // (1024 * 1024)} MB."
        )

    normalized_ct = (content_type or "").split(";")[0].strip().lower()
    if normalized_ct and normalized_ct not in ALLOWED_IMAGE_MIME_TYPES:
        raise ImageValidationError(
            "Unsupported image type. Please upload a JPG, PNG, or WebP photo."
        )

    try:
        with Image.open(io.BytesIO(raw_bytes)) as img:
            detected_format = (img.format or "").upper()
            if detected_format not in {"JPEG", "PNG", "WEBP"}:
                raise ImageValidationError(
                    "Invalid image format. Please upload a valid JPG, PNG, or WebP file."
                )

            img = ImageOps.exif_transpose(img)
            if detected_format == "JPEG" and img.mode not in ("RGB", "L"):
                img = img.convert("RGB")
            elif detected_format in {"PNG", "WEBP"} and img.mode not in (
                "RGB",
                "RGBA",
                "L",
            ):
                img = img.convert("RGBA")

            if max(img.size) > MAX_IMAGE_DIMENSION:
                img.thumbnail(
                    (MAX_IMAGE_DIMENSION, MAX_IMAGE_DIMENSION),
                    Image.Resampling.LANCZOS,
                )

            output = io.BytesIO()
            save_kwargs: dict[str, Any] = {"format": detected_format}
            if detected_format == "JPEG":
                save_kwargs.update({"quality": 88, "optimize": True})
                canonical_mime = "image/jpeg"
            elif detected_format == "WEBP":
                save_kwargs.update({"quality": 88})
                canonical_mime = "image/webp"
            else:
                save_kwargs.update({"optimize": True})
                canonical_mime = "image/png"

            img.save(output, **save_kwargs)
            return output.getvalue(), canonical_mime
    except ImageValidationError:
        raise
    except (UnidentifiedImageError, OSError, ValueError) as exc:
        raise ImageValidationError(
            "Could not read the uploaded image. Please ensure it is a valid JPG, PNG, or WebP photo."
        ) from exc


def _extract_json_dict(text: str) -> dict[str, Any] | None:
    """Extract a JSON object from raw model text or fenced code blocks."""
    if not text:
        return None
    stripped = text.strip()

    # 1. Direct parse
    try:
        parsed = json.loads(stripped)
        if isinstance(parsed, dict):
            return parsed
    except json.JSONDecodeError:
        pass

    # 2. Fenced ```json ... ``` or ``` ... ``` block
    fence_match = re.search(r"```(?:json)?\s*(\{.*?\})\s*```", stripped, re.DOTALL)
    if fence_match:
        try:
            parsed = json.loads(fence_match.group(1))
            if isinstance(parsed, dict):
                return parsed
        except json.JSONDecodeError:
            pass

    # 3. Outermost balanced braces fallback
    first_brace = stripped.find("{")
    last_brace = stripped.rfind("}")
    if first_brace != -1 and last_brace > first_brace:
        candidate = stripped[first_brace : last_brace + 1]
        try:
            parsed = json.loads(candidate)
            if isinstance(parsed, dict):
                return parsed
        except json.JSONDecodeError:
            pass

    return None


def _format_inr_value(value: Any) -> str:
    """Normalize price values returned by Gemini into clean INR strings."""
    if value is None or value == "":
        return "N/A"
    if isinstance(value, (int, float)):
        return f"₹{int(round(value)):,}"
    text = str(value).strip()
    if not text:
        return "N/A"
    if text.isdigit():
        return f"₹{int(text):,}"
    return text


def _map_genai_error(exc: Exception) -> GeminiUpstreamError:
    """Translate google-genai exceptions into safe HTTP errors without exposing secrets."""
    if isinstance(exc, genai_errors.APIError):
        code = getattr(exc, "code", None) or 502
        msg = str(exc)
        lower_msg = msg.lower()
        if code in (401, 403) or "api key" in lower_msg or "permission" in lower_msg:
            return GeminiUpstreamError(
                "Gemini API authentication failed. Please verify the server GEMINI_API_KEY configuration.",
                status_code=503,
            )
        if code == 429 or "quota" in lower_msg or "rate limit" in lower_msg:
            return GeminiUpstreamError(
                "Upstream Gemini AI quota temporarily reached. Please wait a moment and try again.",
                status_code=429,
            )
        if code == 404 or "not found" in lower_msg:
            return GeminiUpstreamError(
                f"Configured Gemini model '{get_gemini_model()}' was unavailable or not found.",
                status_code=502,
            )
        return GeminiUpstreamError(
            "Gemini AI service returned an unexpected error. Please try again.",
            status_code=502,
        )
    return GeminiUpstreamError(
        "Unable to complete AI request right now. Please try again shortly.",
        status_code=502,
    )


def _extract_grounding_citations(
    response: Any,
) -> tuple[list[GroundingSource], list[str]]:
    """Extract verified web sources and search queries from Google Search grounding metadata."""
    sources: list[GroundingSource] = []
    search_queries: list[str] = []
    seen_urls: set[str] = set()

    candidates = getattr(response, "candidates", None) or []
    if not candidates:
        return sources, search_queries

    metadata = getattr(candidates[0], "grounding_metadata", None)
    if not metadata:
        return sources, search_queries

    raw_queries = getattr(metadata, "web_search_queries", None) or []
    search_queries = [str(q).strip() for q in raw_queries if str(q).strip()]

    chunks = getattr(metadata, "grounding_chunks", None) or []
    for chunk in chunks:
        web = getattr(chunk, "web", None)
        if not web:
            continue
        uri = (getattr(web, "uri", None) or "").strip()
        title = (getattr(web, "title", None) or "").strip()
        if not uri or uri in seen_urls:
            continue
        seen_urls.add(uri)

        parsed = urlparse(uri)
        domain = (getattr(web, "domain", None) or parsed.netloc or "").replace(
            "www.", ""
        )
        display_title = title or domain or "Verified Agricultural Source"
        sources.append(GroundingSource(title=display_title, url=uri, domain=domain))

    return sources, search_queries


async def diagnose_crop(
    image_bytes: bytes,
    content_type: str | None,
    notes: str = "",
    crop_hint: str = "",
    language: str = "en",
) -> CropDiagnosisResponse:
    """Analyze a crop/leaf photo with Gemini Vision and return structured advice."""
    lang_code = normalize_language(language)
    lang_meta = SUPPORTED_LANGUAGES[lang_code]
    model_name = get_gemini_model()

    processed_bytes, canonical_mime = _process_and_validate_image(
        image_bytes, content_type
    )
    client = _get_client()

    farmer_context_lines = []
    if crop_hint.strip():
        farmer_context_lines.append(f"- Farmer's crop hint: {crop_hint.strip()}")
    if notes.strip():
        farmer_context_lines.append(f"- Farmer's observed symptoms: {notes.strip()}")
    context_block = (
        "\n".join(farmer_context_lines)
        if farmer_context_lines
        else "- No extra text notes provided; rely on visual inspection of the photo."
    )

    prompt = f"""You are KrishiRakshak, a trusted Indian Krishi Vigyan Kendra (KVK) & ICAR-aligned plant pathologist and entomologist advising smallholder farmers in India.

Analyze the attached crop/leaf photograph along with the farmer's optional notes:
{context_block}

TARGET OUTPUT LANGUAGE: {lang_meta['instruction']}
CRITICAL LANGUAGE RULES:
1. Write EVERY human-readable field (`identified_crop`, `condition_name`, `condition_type_label`, `confidence_label`, `severity_label`, `summary`, `immediate_action_plan`, `organic_remedies`, `chemical_remedies`, `safety_precautions`, `preventive_tips`) in {lang_meta['instruction']}.
2. Keep machine enum fields strictly in English as specified by the schema:
   - `condition_type`: one of "Disease", "Pest", "Nutrient Deficiency", "Healthy", "Uncertain"
   - `severity`: one of "Low", "Medium", "High"
3. If the image is NOT a plant/crop or is too blurry/dark to identify, set `condition_type` to "Uncertain", `severity` to "Low", `confidence_percent` <= 40, and politely explain how to retake a clear close-up photo in daylight.

PRACTICAL INDIAN AGRI-ADVICE RULES:
- `immediate_action_plan`: 3 to 4 simple, numbered-ready actions the farmer can take immediately today.
- `organic_remedies`: Practical bio/organic options available locally in Indian villages or KVKs (e.g., Neem Oil 1500 ppm, Trichoderma viride, Pseudomonas fluorescens, buttermilk/cow-urine fermented sprays, pheromone traps, sticky traps) with practical water dilution guidance.
- `chemical_remedies`: Widely stocked Indian agri-input shop solutions (mention active ingredient + formulation like Mancozeb 75% WP, Copper Oxychloride 50% WP, Metalaxyl-M + Mancozeb, Emamectin Benzoate 5% SG, Spinosad, etc.) with standard label-safe dosage per litre/acre.
- `safety_precautions`: Clear safety advice (gloves/mask, avoid spraying during peak midday heat or strong wind, keep away from water bodies/children/livestock, observe pre-harvest waiting interval).
- `preventive_tips`: 3 actionable tips for the next crop cycle (seed treatment, spacing, resistant varieties, field sanitation, crop rotation).
"""

    def _call_vision() -> Any:
        return client.models.generate_content(
            model=model_name,
            contents=[
                types.Part.from_bytes(data=processed_bytes, mime_type=canonical_mime),
                prompt,
            ],
            config=types.GenerateContentConfig(
                response_mime_type="application/json",
                response_schema=GeminiDiagnosisPayload,
                temperature=0.2,
            ),
        )

    try:
        response = await asyncio.to_thread(_call_vision)
    except GeminiConfigError:
        raise
    except Exception as exc:
        logger.exception("Gemini vision diagnosis failed")
        raise _map_genai_error(exc) from exc

    payload: GeminiDiagnosisPayload | None = None
    parsed_obj = getattr(response, "parsed", None)
    if isinstance(parsed_obj, GeminiDiagnosisPayload):
        payload = parsed_obj
    elif isinstance(parsed_obj, dict):
        try:
            payload = GeminiDiagnosisPayload.model_validate(parsed_obj)
        except Exception:
            payload = None

    if payload is None:
        raw_text = getattr(response, "text", "") or ""
        try:
            payload = GeminiDiagnosisPayload.model_validate_json(raw_text)
        except Exception:
            extracted = _extract_json_dict(raw_text)
            if extracted is not None:
                payload = GeminiDiagnosisPayload.model_validate(extracted)
            else:
                raise GeminiUpstreamError(
                    "AI returned an unreadable diagnosis format. Please retry with a clearer photo.",
                    status_code=502,
                )

    return CropDiagnosisResponse(
        **payload.model_dump(),
        language=lang_code,
        model_used=model_name,
    )


async def get_mandi_advice(
    crop: str,
    location: str,
    language: str = "en",
) -> MandiAdvisorResponse:
    """Fetch live Indian APMC / e-NAM market prices & sell/hold advice using Google Search grounding."""
    lang_code = normalize_language(language)
    lang_meta = SUPPORTED_LANGUAGES[lang_code]
    model_name = get_gemini_model()
    client = _get_client()

    today_str = datetime.now().strftime("%d %B %Y")

    prompt = f"""You are KrishiRakshak, an Indian agricultural market intelligence advisor helping farmers check live APMC / e-NAM mandi prices and decide whether to sell now or hold.

Today's date: {today_str}
Requested Crop: {crop.strip()}
Requested District / State: {location.strip()}
Target Output Language: {lang_meta['instruction']}

Use Google Search to find the latest available APMC / e-NAM / Agmarknet / state agricultural market board mandi prices (per Quintal = 100 kg in INR ₹) and arrival/price trends for "{crop.strip()}" in and around "{location.strip()}".
Search recent mandi price portals (such as e-NAM, Agmarknet, CommodityOnline, Napanta, Krishi Marata Vahini, KisanDeals, or regional APMC bulletins).

CRITICAL OUTPUT RULES:
1. Return ONLY a single valid JSON object (no markdown commentary outside the JSON).
2. Write ALL text values (crop name, location display, date note, trend, nearby mandi notes, recommendation, market drivers) in {lang_meta['instruction']}.
3. Keep JSON keys strictly in English, and keep `sell_hold_signal` strictly one of: "SELL", "HOLD", or "SPLIT_SELL".
4. Ground all price figures strictly in what Google Search finds; if exact today's rate isn't published yet for a specific taluka, report the latest verified APMC rate with its actual date/week in `price_date_note` — never fabricate exact rates without stating the timeframe found.
5. Format prices cleanly like "₹2,400".

Required JSON structure:
{{
  "crop_display": "Crop name in target language",
  "location_display": "District, State in target language",
  "price_date_note": "Latest verified market date/timeframe note from search results in target language",
  "unit": "₹ / Quintal (100 kg) localized",
  "min_price_inr": "₹1,800",
  "modal_price_inr": "₹2,350",
  "max_price_inr": "₹2,800",
  "market_trend": "Short trend label e.g. Steady / Rising / Softening in target language",
  "nearby_mandis": [
    {{
      "mandi_name": "Primary APMC name",
      "distance_note": "Primary market or approx distance in target language",
      "min_price_inr": "₹1,800",
      "modal_price_inr": "₹2,350",
      "max_price_inr": "₹2,800",
      "arrival_trend": "Brief arrival/demand note in target language"
    }}
  ],
  "sell_hold_signal": "SELL",
  "sell_hold_badge": "Localized action pill e.g. Sell Now / Hold 3-5 Days / Staggered Sell",
  "sell_hold_recommendation": "1 to 2 practical, farmer-friendly sentences considering crop perishability, storage cost, and current arrival trend in target language.",
  "market_drivers": [
    "Key driver 1 (arrivals, weather, export/festive demand) in target language",
    "Key driver 2 in target language"
  ]
}}
"""

    def _call_mandi_search() -> Any:
        return client.models.generate_content(
            model=model_name,
            contents=prompt,
            config=types.GenerateContentConfig(
                tools=[types.Tool(google_search=types.GoogleSearch())],
                temperature=0.2,
            ),
        )

    try:
        response = await asyncio.to_thread(_call_mandi_search)
    except GeminiConfigError:
        raise
    except Exception as exc:
        logger.exception("Gemini Mandi search grounding call failed")
        raise _map_genai_error(exc) from exc

    sources, search_queries = _extract_grounding_citations(response)
    raw_text = getattr(response, "text", "") or ""
    data = _extract_json_dict(raw_text)

    if data is None:
        fallback_text = (
            raw_text.strip()
            or "Live mandi rates could not be structured automatically. Please review the verified sources below."
        )
        return MandiAdvisorResponse(
            crop_display=crop.strip(),
            location_display=location.strip(),
            price_date_note=today_str,
            unit="₹ / Quintal",
            min_price_inr="N/A",
            modal_price_inr="N/A",
            max_price_inr="N/A",
            market_trend="Check sources",
            nearby_mandis=[],
            sell_hold_signal="SPLIT_SELL",
            sell_hold_badge="Market Advisory",
            sell_hold_recommendation=fallback_text[:600],
            market_drivers=[],
            sources=sources,
            search_queries=search_queries,
            language=lang_code,
            model_used=model_name,
            grounded=bool(sources or search_queries),
        )

    raw_signal = str(data.get("sell_hold_signal", "SPLIT_SELL")).strip().upper()
    if raw_signal not in {"SELL", "HOLD", "SPLIT_SELL"}:
        if "HOLD" in raw_signal:
            raw_signal = "HOLD"
        elif "SELL" in raw_signal and "SPLIT" not in raw_signal and "BATCH" not in raw_signal:
            raw_signal = "SELL"
        else:
            raw_signal = "SPLIT_SELL"

    nearby_items: list[NearbyMandiPrice] = []
    for item in data.get("nearby_mandis") or []:
        if not isinstance(item, dict):
            continue
        mandi_name = str(item.get("mandi_name") or "").strip()
        if not mandi_name:
            continue
        nearby_items.append(
            NearbyMandiPrice(
                mandi_name=mandi_name,
                distance_note=str(item.get("distance_note") or "").strip(),
                min_price_inr=_format_inr_value(item.get("min_price_inr")),
                modal_price_inr=_format_inr_value(item.get("modal_price_inr")),
                max_price_inr=_format_inr_value(item.get("max_price_inr")),
                arrival_trend=str(item.get("arrival_trend") or "").strip(),
            )
        )

    drivers = [
        str(d).strip()
        for d in (data.get("market_drivers") or [])
        if str(d).strip()
    ][:4]

    return MandiAdvisorResponse(
        crop_display=str(data.get("crop_display") or crop.strip()).strip(),
        location_display=str(data.get("location_display") or location.strip()).strip(),
        price_date_note=str(data.get("price_date_note") or today_str).strip(),
        unit=str(data.get("unit") or "₹ / Quintal").strip(),
        min_price_inr=_format_inr_value(data.get("min_price_inr")),
        modal_price_inr=_format_inr_value(data.get("modal_price_inr")),
        max_price_inr=_format_inr_value(data.get("max_price_inr")),
        market_trend=str(data.get("market_trend") or "Steady").strip(),
        nearby_mandis=nearby_items[:5],
        sell_hold_signal=raw_signal,  # type: ignore[arg-type]
        sell_hold_badge=str(data.get("sell_hold_badge") or raw_signal).strip(),
        sell_hold_recommendation=str(
            data.get("sell_hold_recommendation") or ""
        ).strip(),
        market_drivers=drivers,
        sources=sources,
        search_queries=search_queries,
        language=lang_code,
        model_used=model_name,
        grounded=bool(sources or search_queries),
    )


async def ask_followup_chat(
    message: str,
    language: str = "en",
    context: str = "",
) -> ChatAdvisorResponse:
    """Answer a farmer's voice/text follow-up question concisely in their regional language."""
    lang_code = normalize_language(language)
    lang_meta = SUPPORTED_LANGUAGES[lang_code]
    model_name = get_gemini_model()
    client = _get_client()

    system_instruction = (
        "You are KrishiRakshak, a practical Indian Krishi Vigyan Kendra (KVK) & APMC field advisor. "
        f"Respond strictly in {lang_meta['instruction']}. "
        "Keep your answer concise, warm, and voice-friendly: maximum 3 to 4 short sentences in plain text "
        "(avoid markdown bullet symbols, asterisks, or tables so text-to-speech reads smoothly). "
        "Give actionable, locally available Indian agri-input dosages (per litre of water or per acre), "
        "safety precautions, and remind farmers to check product labels or consult KVK for severe outbreaks."
    )

    clean_ctx = context.strip()
    user_prompt = (
        f"Active Farm Context:\n{clean_ctx}\n\nFarmer's Question: {message.strip()}"
        if clean_ctx
        else f"Farmer's Question: {message.strip()}"
    )

    def _call_chat() -> Any:
        return client.models.generate_content(
            model=model_name,
            contents=user_prompt,
            config=types.GenerateContentConfig(
                system_instruction=system_instruction,
                temperature=0.3,
            ),
        )

    try:
        response = await asyncio.to_thread(_call_chat)
    except GeminiConfigError:
        raise
    except Exception as exc:
        logger.exception("Gemini follow-up chat call failed")
        raise _map_genai_error(exc) from exc

    raw_reply = (getattr(response, "text", "") or "").strip()
    cleaned_reply = re.sub(r"[*_#`]+", "", raw_reply).strip()
    if not cleaned_reply:
        raise GeminiUpstreamError(
            "AI assistant returned an empty response. Please try asking again.",
            status_code=502,
        )

    return ChatAdvisorResponse(
        reply=cleaned_reply,
        language=lang_code,
        model_used=model_name,
    )
