import asyncio
from contextlib import asynccontextmanager
import json
import logging
from pathlib import Path
from typing import Any

from fastapi import Depends, FastAPI, File, Form, HTTPException, Query, Request, UploadFile, status
from fastapi.responses import FileResponse, JSONResponse
from fastapi.staticfiles import StaticFiles
import uvicorn

from config import (
    JWT_EXPIRE_HOURS,
    RATE_LIMIT_REQUESTS,
    STATIC_DIR,
    SUPPORTED_LANGUAGES,
    get_gemini_model,
    get_port,
    is_api_key_configured,
)
from models.schemas import (
    AppConfigResponse,
    AuthTokenResponse,
    ChatAdvisorRequest,
    ChatAdvisorResponse,
    CropDiagnosisResponse,
    HealthResponse,
    HistoryItem,
    HistoryListResponse,
    LoginRequest,
    MandiAdvisorRequest,
    MandiAdvisorResponse,
    RegisterRequest,
    ResetPasswordRequest,
    UserProfile,
    WeatherAdvisorResponse,
)
from services.auth_service import (
    authenticate_user_with_reason,
    create_access_token,
    districts_match,
    get_current_user,
    get_optional_current_user,
    hash_password,
    is_ephemeral_jwt_secret,
    to_public_user,
)
from services.database import (
    DuplicateUserError,
    create_user,
    get_user_by_identifier,
    get_user_history,
    init_db,
    save_history_entry,
    update_user_password,
)
from services.gemini_service import (
    GeminiConfigError,
    GeminiUpstreamError,
    ImageValidationError,
    ask_followup_chat,
    diagnose_crop,
    get_mandi_advice,
)
from services.rate_limiter import enforce_ai_rate_limit
from services.weather_service import WeatherLookupError, get_district_weather

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(name)s: %(message)s",
)
logger = logging.getLogger("krishirakshak.app")


@asynccontextmanager
async def lifespan(_app: FastAPI):
    init_db()
    if is_ephemeral_jwt_secret():
        logger.warning(
            "JWT_SECRET_KEY is not set; using an ephemeral random fallback secret for local development."
        )
    yield


app = FastAPI(
    title="KrishiRakshak — Hyper-Local Crop & Mandi Advisor",
    description="Multimodal crop disease doctor and live Search-grounded APMC Mandi advisor for Indian farmers.",
    version="1.1.0",
    lifespan=lifespan,
)

app.mount("/static", StaticFiles(directory=str(STATIC_DIR)), name="static")


@app.exception_handler(GeminiConfigError)
async def gemini_config_error_handler(
    _request: Request, exc: GeminiConfigError
) -> JSONResponse:
    return JSONResponse(
        status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
        content={"detail": str(exc), "error_code": "GEMINI_API_KEY_MISSING"},
    )


@app.exception_handler(ImageValidationError)
async def image_validation_error_handler(
    _request: Request, exc: ImageValidationError
) -> JSONResponse:
    return JSONResponse(
        status_code=status.HTTP_400_BAD_REQUEST,
        content={"detail": str(exc), "error_code": "INVALID_IMAGE"},
    )


@app.exception_handler(GeminiUpstreamError)
async def gemini_upstream_error_handler(
    _request: Request, exc: GeminiUpstreamError
) -> JSONResponse:
    return JSONResponse(
        status_code=exc.status_code,
        content={"detail": str(exc), "error_code": "GEMINI_UPSTREAM_ERROR"},
    )


@app.exception_handler(WeatherLookupError)
async def weather_lookup_error_handler(
    _request: Request, exc: WeatherLookupError
) -> JSONResponse:
    return JSONResponse(
        status_code=exc.status_code,
        content={"detail": str(exc), "error_code": "WEATHER_LOOKUP_ERROR"},
    )


@app.get("/", include_in_schema=False)
async def serve_index() -> FileResponse:
    index_path: Path = STATIC_DIR / "index.html"
    return FileResponse(index_path, headers={"Cache-Control": "no-cache"})


@app.get("/health", response_model=HealthResponse, tags=["System"])
async def health_check() -> HealthResponse:
    """Health probe for Google Cloud Run, Render, and local readiness checks."""
    return HealthResponse(
        status="ok",
        service="KrishiRakshak",
        model=get_gemini_model(),
        api_key_configured=is_api_key_configured(),
    )


@app.get("/api/config", response_model=AppConfigResponse, tags=["System"])
async def get_public_config() -> AppConfigResponse:
    """Public UI metadata without ever exposing GEMINI_API_KEY."""
    langs = [
        {
            "code": meta["code"],
            "name": meta["name"],
            "native": meta["native"],
            "bcp47": meta["bcp47"],
        }
        for meta in SUPPORTED_LANGUAGES.values()
    ]
    return AppConfigResponse(
        service="KrishiRakshak",
        model=get_gemini_model(),
        api_key_configured=is_api_key_configured(),
        rate_limit_rpm=RATE_LIMIT_REQUESTS,
        supported_languages=langs,
    )


@app.post(
    "/api/auth/register",
    response_model=AuthTokenResponse,
    status_code=status.HTTP_201_CREATED,
    tags=["Auth"],
)
async def register_farmer(payload: RegisterRequest) -> AuthTokenResponse:
    """Register a new farmer account with Argon2 password hashing and issue a 24h JWT."""
    hashed = await asyncio.to_thread(hash_password, payload.password)
    try:
        user_row = await asyncio.to_thread(
            create_user,
            payload.full_name,
            payload.phone_or_email,
            payload.district,
            payload.preferred_language,
            hashed,
            payload.secondary_contact,
        )
    except DuplicateUserError as exc:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail=str(exc),
        ) from exc

    public_user = to_public_user(user_row)
    token = create_access_token(public_user["id"], public_user["phone_or_email"])
    return AuthTokenResponse(
        access_token=token,
        expires_in=JWT_EXPIRE_HOURS * 3600,
        user=UserProfile(**public_user),
    )


@app.post("/api/auth/login", response_model=AuthTokenResponse, tags=["Auth"])
async def login_farmer(payload: LoginRequest) -> AuthTokenResponse | JSONResponse:
    """Authenticate an existing farmer account and return a 24h JWT access token."""
    user, reason = await asyncio.to_thread(
        authenticate_user_with_reason, payload.phone_or_email, payload.password
    )
    if user is None:
        if reason == "account_not_found":
            return JSONResponse(
                status_code=status.HTTP_401_UNAUTHORIZED,
                content={
                    "detail": (
                        f"No farmer account found for '{payload.phone_or_email}'. "
                        "Click 'Register' to create an account with this email/phone, or sign in with the phone/email you registered with."
                    ),
                    "error_code": "ACCOUNT_NOT_FOUND",
                },
                headers={"WWW-Authenticate": "Bearer"},
            )
        return JSONResponse(
            status_code=status.HTTP_401_UNAUTHORIZED,
            content={
                "detail": (
                    f"Incorrect password for '{payload.phone_or_email}'. "
                    "Click 'Show' to check your password or click 'Forgot password?' below to reset it."
                ),
                "error_code": "INVALID_PASSWORD",
            },
            headers={"WWW-Authenticate": "Bearer"},
        )

    token = create_access_token(user["id"], user["phone_or_email"])
    return AuthTokenResponse(
        access_token=token,
        expires_in=JWT_EXPIRE_HOURS * 3600,
        user=UserProfile(**user),
    )


@app.post("/api/auth/reset-password", response_model=AuthTokenResponse, tags=["Auth"])
async def reset_farmer_password(payload: ResetPasswordRequest) -> AuthTokenResponse:
    """Reset a farmer's password after verifying their registered phone/email and district."""
    existing = await asyncio.to_thread(get_user_by_identifier, payload.phone_or_email)
    if existing is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"No farmer account found for '{payload.phone_or_email}'. Please register first.",
        )

    if not districts_match(existing["district"], payload.district):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Registered district did not match this account. Enter the district used during registration.",
        )

    new_hash = await asyncio.to_thread(hash_password, payload.new_password)
    updated_row = await asyncio.to_thread(update_user_password, existing["id"], new_hash)
    if updated_row is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Account not found.",
        )

    public_user = to_public_user(updated_row)
    token = create_access_token(public_user["id"], public_user["phone_or_email"])
    return AuthTokenResponse(
        access_token=token,
        expires_in=JWT_EXPIRE_HOURS * 3600,
        user=UserProfile(**public_user),
    )


@app.get("/api/auth/me", response_model=UserProfile, tags=["Auth"])
async def get_my_profile(
    current_user: dict[str, Any] = Depends(get_current_user),
) -> UserProfile:
    """Protected route returning the authenticated farmer's profile."""
    return UserProfile(**current_user)


@app.get("/api/history", response_model=HistoryListResponse, tags=["History"])
async def list_my_history(
    limit: int = Query(default=50, ge=1, le=100),
    current_user: dict[str, Any] = Depends(get_current_user),
) -> HistoryListResponse:
    """Protected route returning the logged-in farmer's saved diagnoses and mandi checks."""
    rows = await asyncio.to_thread(get_user_history, current_user["id"], limit)
    items: list[HistoryItem] = []
    for row in rows:
        parsed_summary: dict[str, Any] = {}
        try:
            loaded = json.loads(row["summary_json"])
            if isinstance(loaded, dict):
                parsed_summary = loaded
        except json.JSONDecodeError:
            parsed_summary = {}

        items.append(
            HistoryItem(
                id=row["id"],
                user_id=row["user_id"],
                type=row["type"],
                title=row["title"],
                summary_json=row["summary_json"],
                summary=parsed_summary,
                created_at=row["created_at"],
            )
        )

    return HistoryListResponse(items=items, total=len(items))


async def _try_save_history(
    current_user: dict[str, Any] | None,
    entry_type: str,
    title: str,
    summary_json: str,
) -> None:
    if current_user is None:
        return
    try:
        await asyncio.to_thread(
            save_history_entry,
            current_user["id"],
            entry_type,  # type: ignore[arg-type]
            title,
            summary_json,
        )
    except Exception:
        logger.exception("Failed to save %s history for user_id=%s", entry_type, current_user["id"])


@app.post(
    "/api/diagnose",
    response_model=CropDiagnosisResponse,
    dependencies=[Depends(enforce_ai_rate_limit)],
    tags=["AI Advisors"],
)
async def diagnose_crop_endpoint(
    image: UploadFile = File(...),
    notes: str = Form(default=""),
    crop_hint: str = Form(default=""),
    language: str = Form(default="en"),
    current_user: dict[str, Any] | None = Depends(get_optional_current_user),
) -> CropDiagnosisResponse:
    """Multimodal Crop Disease & Pest Doctor powered by Gemini Vision."""
    if not image:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Please upload a crop or leaf photo (JPG, PNG, or WebP).",
        )
    raw_bytes = await image.read()
    result = await diagnose_crop(
        image_bytes=raw_bytes,
        content_type=image.content_type,
        notes=notes[:500],
        crop_hint=crop_hint[:100],
        language=language,
    )
    title = f"{result.identified_crop} — {result.condition_name}"
    await _try_save_history(
        current_user,
        "disease",
        title,
        result.model_dump_json(),
    )
    return result


@app.post(
    "/api/mandi",
    response_model=MandiAdvisorResponse,
    dependencies=[Depends(enforce_ai_rate_limit)],
    tags=["AI Advisors"],
)
async def mandi_advisor_endpoint(
    payload: MandiAdvisorRequest,
    current_user: dict[str, Any] | None = Depends(get_optional_current_user),
) -> MandiAdvisorResponse:
    """Live APMC / e-NAM Mandi Price & Sell Advisor powered by Gemini + Google Search Grounding."""
    result = await get_mandi_advice(
        crop=payload.crop,
        location=payload.location,
        language=payload.language,
    )
    title = f"{result.crop_display} — {result.location_display} ({result.modal_price_inr})"
    await _try_save_history(
        current_user,
        "mandi",
        title,
        result.model_dump_json(),
    )
    return result


@app.get(
    "/api/weather",
    response_model=WeatherAdvisorResponse,
    tags=["Weather & Spray Advisor"],
)
async def weather_advisor_endpoint(
    district: str = Query(default="Kolar, Karnataka", min_length=1, max_length=120),
    language: str = Query(default="en", max_length=10),
) -> WeatherAdvisorResponse:
    """Hyper-local weather and spray/irrigation verdict via Open-Meteo (zero API key)."""
    return await get_district_weather(district=district, language=language)


@app.post(
    "/api/chat",
    response_model=ChatAdvisorResponse,
    dependencies=[Depends(enforce_ai_rate_limit)],
    tags=["AI Advisors"],
)
async def followup_chat_endpoint(payload: ChatAdvisorRequest) -> ChatAdvisorResponse:
    """Voice-first regional follow-up assistant ('Ask KrishiRakshak')."""
    return await ask_followup_chat(
        message=payload.message,
        language=payload.language,
        context=payload.context,
    )


if __name__ == "__main__":
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=get_port(),
        proxy_headers=True,
        forwarded_allow_ips="*",
    )
