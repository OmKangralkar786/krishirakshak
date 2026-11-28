import logging
import re
import time
from typing import Any, Literal

import httpx

from config import normalize_language
from models.schemas import WeatherAdvisorResponse

logger = logging.getLogger("krishirakshak.weather")

GEOCODING_URL = "https://geocoding-api.open-meteo.com/v1/search"
FORECAST_URL = "https://api.open-meteo.com/v1/forecast"
CACHE_TTL_SECONDS = 300  # 5 minutes

# Common historical / alternate Indian district spellings mapped to Open-Meteo canonical names
INDIAN_DISTRICT_ALIASES: dict[str, str] = {
    "belgaum": "Belagavi",
    "bangalore": "Bengaluru",
    "bengaluru urban": "Bengaluru",
    "bengaluru rural": "Bengaluru",
    "bellary": "Ballari",
    "bijapur": "Vijayapura",
    "chikmagalur": "Chikkamagaluru",
    "davangere": "Davanagere",
    "gulbarga": "Kalaburagi",
    "hubli": "Hubballi",
    "mangalore": "Mangaluru",
    "mysore": "Mysuru",
    "shimoga": "Shivamogga",
    "tumkur": "Tumakuru",
    "poona": "Pune",
    "nasik": "Nashik",
    "trichinopoly": "Tiruchirappalli",
    "trichy": "Tiruchirappalli",
    "tanjore": "Thanjavur",
    "madras": "Chennai",
    "bombay": "Mumbai",
    "calcutta": "Kolkata",
    "banaras": "Varanasi",
    "gurgaon": "Gurugram",
}

VERDICT_TRANSLATIONS: dict[str, dict[str, tuple[str, str]]] = {
    "DO_NOT_SPRAY_RAIN": {
        "en": (
            "Do Not Spray Today (Rain Expected)",
            "Rain may wash off foliar sprays; postpone pesticide/fungicide application and pause irrigation.",
        ),
        "kn": (
            "ಇಂದು ಔಷಧಿ ಸಿಂಪಡಿಸಬೇಡಿ (ಮಳೆ ಸಾಧ್ಯತೆ)",
            "ಮಳೆಯಿಂದ ಸಿಂಪಡಿಸಿದ ಔಷಧಿ ತೊಳೆದುಹೋಗಬಹುದು; ಸಿಂಪಡಣೆ ಮತ್ತು ನೀರಾವರಿಯನ್ನು ಮುಂದೂಡಿ.",
        ),
        "hi": (
            "आज छिड़काव न करें (बारिश की संभावना)",
            "बारिश से दवा धुल सकती है; कीटनाशक/फफूंदनाशक छिड़काव और सिंचाई अभी टालें।",
        ),
        "mr": (
            "आज फवारणी करू नका (पावसाची शक्यता)",
            "पावसामुळे फवारणीचे औषध वाहून जाऊ शकते; फवारणी व पाणी देणे पुढे ढकला.",
        ),
        "ta": (
            "இன்று மருந்து தெளிக்க வேண்டாம் (மழை வாய்ப்பு)",
            "மழையால் மருந்து கரைந்து வீணாகும்; தெளிப்பு மற்றும் பாசனத்தை ஒத்திவைக்கவும்.",
        ),
    },
    "AVOID_SPRAY_WIND": {
        "en": (
            "Avoid Spraying (High Wind Drift)",
            "Strong winds cause spray drift and wastage; wait for calm early morning or late afternoon hours.",
        ),
        "kn": (
            "ಸಿಂಪಡಣೆ ತಪ್ಪಿಸಿ (ಗಾಳಿಯ ವೇಗ ಹೆಚ್ಚು)",
            "ಜೋರಾದ ಗಾಳಿಯಿಂದ ಔಷಧಿ ಹಾರಿಹೋಗುತ್ತದೆ; ಗಾಳಿ ಕಡಿಮೆಯಿರುವ ಮುಂಜಾನೆ ಅಥವಾ ಸಂಜೆ ಸಿಂಪಡಿಸಿ.",
        ),
        "hi": (
            "छिड़काव से बचें (तेज़ हवा का बहाव)",
            "तेज़ हवा से दवा उड़कर बर्बाद होती है; शांत सुबह या शाम के समय ही छिड़काव करें।",
        ),
        "mr": (
            "फवारणी टाळा (वेगवान वारा)",
            "वाऱ्यामुळे औषध उडून वाया जाते; शांत सकाळी किंवा संध्याकाळी फवारणी करा.",
        ),
        "ta": (
            "தெளிப்பதைத் தவிர்க்கவும் (பலத்த காற்று)",
            "பலத்த காற்றினால் மருந்து சிதறும்; காற்று குறைவான காலை அல்லது மாலை நேரத்தில் தெளிக்கவும்.",
        ),
    },
    "GOOD_TO_SPRAY": {
        "en": (
            "Good Window for Spraying / Irrigation",
            "Calm winds and low rain risk — ideal conditions for foliar spraying or scheduled irrigation.",
        ),
        "kn": (
            "ಸಿಂಪಡಣೆ ಮತ್ತು ನೀರಾವರಿಗೆ ಉತ್ತಮ ಸಮಯ",
            "ಗಾಳಿ ಶಾಂತವಾಗಿದೆ ಮತ್ತು ಮಳೆ ಸಾಧ್ಯತೆ ಕಡಿಮೆ — ಬೆಳಿಗ್ಗೆ/ಸಂಜೆ ಸಿಂಪಡಣೆ ಅಥವಾ ನೀರಾವರಿಗೆ ಸೂಕ್ತ ಸಮಯ.",
        ),
        "hi": (
            "छिड़काव / सिंचाई के लिए उपयुक्त समय",
            "हवा शांत है और बारिश की संभावना कम है — छिड़काव या सिंचाई के लिए अनुकूल मौसम।",
        ),
        "mr": (
            "फवारणी / सिंचनासाठी उत्तम वेळ",
            "वारा शांत आणि पावसाची शक्यता कमी आहे — फवारणी किंवा पाण्यासाठी योग्य वातावरण.",
        ),
        "ta": (
            "மருந்து தெளிக்க / பாசனத்திற்கு ஏற்ற நேரம்",
            "மிதமான காற்று மற்றும் குறைந்த மழை வாய்ப்பு — தெளிப்பு மற்றும் பாசனத்திற்கு உகந்த சூழல்.",
        ),
    },
}

_weather_cache: dict[str, tuple[float, WeatherAdvisorResponse]] = {}


class WeatherLookupError(Exception):
    """Raised when district geocoding or Open-Meteo lookup fails."""

    def __init__(self, message: str, status_code: int = 404) -> None:
        super().__init__(message)
        self.status_code = status_code


def _candidate_search_names(raw_district: str) -> list[str]:
    """Generate clean search candidates for Open-Meteo geocoding."""
    cleaned = re.sub(r"\s+", " ", raw_district.strip())
    if not cleaned:
        return ["Bengaluru"]

    primary = cleaned.split(",")[0].split("-")[0].split("/")[0].strip()
    primary = re.sub(r"\b(district|dist|taluk|taluka|apmc)\b", "", primary, flags=re.IGNORECASE).strip()

    candidates: list[str] = []
    alias = INDIAN_DISTRICT_ALIASES.get(primary.lower())
    if alias:
        candidates.append(alias)
    if primary and primary not in candidates:
        candidates.append(primary)
    if cleaned not in candidates:
        candidates.append(cleaned)
    return [c for c in candidates if c]


def compute_spray_verdict(
    rain_probability_pct: int,
    precipitation_mm: float,
    wind_speed_kmh: float,
    language: str = "en",
) -> tuple[
    Literal["DO_NOT_SPRAY_RAIN", "AVOID_SPRAY_WIND", "GOOD_TO_SPRAY"],
    Literal["red", "amber", "green"],
    str,
    str,
]:
    """Compute practical spray & irrigation verdict from current + 24h forecast metrics."""
    lang = normalize_language(language)
    if rain_probability_pct > 50 or precipitation_mm > 0.0:
        code: Literal["DO_NOT_SPRAY_RAIN", "AVOID_SPRAY_WIND", "GOOD_TO_SPRAY"] = "DO_NOT_SPRAY_RAIN"
        color: Literal["red", "amber", "green"] = "red"
    elif wind_speed_kmh > 15.0:
        code = "AVOID_SPRAY_WIND"
        color = "amber"
    else:
        code = "GOOD_TO_SPRAY"
        color = "green"

    badge, detail = VERDICT_TRANSLATIONS[code].get(lang, VERDICT_TRANSLATIONS[code]["en"])
    return code, color, badge, detail


async def get_district_weather(
    district: str, language: str = "en"
) -> WeatherAdvisorResponse:
    """Geocode an Indian district and return live Open-Meteo weather + spray verdict."""
    lang_code = normalize_language(language)
    raw_query = (district or "").strip() or "Kolar, Karnataka"
    cache_key = f"{raw_query.lower()}::{lang_code}"

    now = time.monotonic()
    cached = _weather_cache.get(cache_key)
    if cached and (now - cached[0]) < CACHE_TTL_SECONDS:
        return cached[1]

    candidates = _candidate_search_names(raw_query)

    try:
        async with httpx.AsyncClient(timeout=8.0) as client:
            geo_hit: dict[str, Any] | None = None
            for name in candidates:
                geo_res = await client.get(
                    GEOCODING_URL,
                    params={
                        "name": name,
                        "count": 1,
                        "countryCode": "IN",
                        "language": "en",
                        "format": "json",
                    },
                )
                geo_res.raise_for_status()
                results = geo_res.json().get("results") or []
                if results:
                    geo_hit = results[0]
                    break

            # Broad fallback without countryCode if spelling matched globally in India region
            if geo_hit is None and candidates:
                geo_res = await client.get(
                    GEOCODING_URL,
                    params={"name": candidates[0], "count": 3, "language": "en", "format": "json"},
                )
                geo_res.raise_for_status()
                for item in geo_res.json().get("results") or []:
                    if str(item.get("country_code", "")).upper() == "IN":
                        geo_hit = item
                        break

            if geo_hit is None:
                raise WeatherLookupError(
                    f"Could not find weather coordinates for '{raw_query}'. Enter a nearby Indian district or town (e.g., Kolar, Nashik, Belagavi).",
                    status_code=404,
                )

            lat = float(geo_hit["latitude"])
            lon = float(geo_hit["longitude"])
            resolved_name = str(geo_hit.get("name") or candidates[0]).strip()
            admin1 = str(geo_hit.get("admin1") or "").strip()
            resolved_display = f"{resolved_name}, {admin1}" if admin1 else resolved_name

            forecast_res = await client.get(
                FORECAST_URL,
                params={
                    "latitude": lat,
                    "longitude": lon,
                    "current": "temperature_2m,relative_humidity_2m,wind_speed_10m,precipitation",
                    "hourly": "precipitation_probability",
                    "forecast_days": 1,
                    "timezone": "auto",
                },
            )
            forecast_res.raise_for_status()
            wx = forecast_res.json()
    except WeatherLookupError:
        raise
    except httpx.HTTPError as exc:
        logger.warning("Open-Meteo HTTP error for district=%s: %s", raw_query, exc)
        raise WeatherLookupError(
            "Live weather service is temporarily unreachable. Please retry shortly.",
            status_code=502,
        ) from exc

    current = wx.get("current") or {}
    hourly = wx.get("hourly") or {}
    probs_raw = hourly.get("precipitation_probability") or []
    valid_probs = [int(round(float(p))) for p in probs_raw if p is not None]
    rain_prob_pct = max(valid_probs) if valid_probs else 0

    temp_c = round(float(current.get("temperature_2m") or 0.0), 1)
    humidity_pct = int(round(float(current.get("relative_humidity_2m") or 0)))
    wind_kmh = round(float(current.get("wind_speed_10m") or 0.0), 1)
    precip_mm = round(float(current.get("precipitation") or 0.0), 2)

    verdict_code, badge_color, verdict_badge, verdict_advice = compute_spray_verdict(
        rain_probability_pct=rain_prob_pct,
        precipitation_mm=precip_mm,
        wind_speed_kmh=wind_kmh,
        language=lang_code,
    )

    result = WeatherAdvisorResponse(
        district_query=raw_query,
        resolved_location=resolved_display,
        latitude=round(lat, 4),
        longitude=round(lon, 4),
        temperature_c=temp_c,
        humidity_pct=humidity_pct,
        wind_speed_kmh=wind_kmh,
        precipitation_mm=precip_mm,
        rain_probability_pct=rain_prob_pct,
        verdict_code=verdict_code,
        badge_color=badge_color,
        verdict_badge=verdict_badge,
        verdict_advice=verdict_advice,
        language=lang_code,
    )

    if len(_weather_cache) > 250:
        _weather_cache.clear()
    _weather_cache[cache_key] = (now, result)
    return result
