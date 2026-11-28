from typing import Any, Literal
from pydantic import BaseModel, Field, field_validator


class HealthResponse(BaseModel):
    status: str = "ok"
    service: str = "KrishiRakshak"
    model: str
    api_key_configured: bool


class AppConfigResponse(BaseModel):
    service: str = "KrishiRakshak"
    model: str
    api_key_configured: bool
    rate_limit_rpm: int
    supported_languages: list[dict[str, str]]


class GeminiDiagnosisPayload(BaseModel):
    """Structured schema enforced via Gemini Vision response_schema."""

    identified_crop: str = Field(
        description="Identified crop name in the requested regional language."
    )
    condition_name: str = Field(
        description="Identified disease, pest, nutrient deficiency, or healthy status in the requested language."
    )
    condition_type: Literal[
        "Disease", "Pest", "Nutrient Deficiency", "Healthy", "Uncertain"
    ] = Field(description="Standardized category of finding.")
    condition_type_label: str = Field(
        description="Localized display label for condition_type in the requested language."
    )
    confidence_percent: int = Field(
        ge=0, le=100, description="Diagnosis confidence percentage from 0 to 100."
    )
    confidence_label: str = Field(
        description="Localized confidence summary, e.g. High (92%) in the requested language."
    )
    severity: Literal["Low", "Medium", "High"] = Field(
        description="Crop risk severity level: Low, Medium, or High."
    )
    severity_label: str = Field(
        description="Localized severity badge text in the requested language."
    )
    summary: str = Field(
        description="1 to 2 concise sentences explaining visible symptoms on the leaf/plant in the requested language."
    )
    immediate_action_plan: list[str] = Field(
        min_length=2,
        max_length=5,
        description="3 to 4 simple, practical step-by-step actions the farmer should take today, in the requested language.",
    )
    organic_remedies: list[str] = Field(
        min_length=1,
        max_length=4,
        description="Organic or biological remedies available in Indian villages/agri-stores with clear dosage, in the requested language.",
    )
    chemical_remedies: list[str] = Field(
        min_length=1,
        max_length=4,
        description="Recommended chemical fungicides/pesticides available at Indian agri-input shops with safe dosage, in the requested language.",
    )
    safety_precautions: list[str] = Field(
        min_length=2,
        max_length=4,
        description="Essential spraying safety and pre-harvest waiting precautions in the requested language.",
    )
    preventive_tips: list[str] = Field(
        min_length=2,
        max_length=4,
        description="Preventive practices for the next crop cycle in the requested language.",
    )


class CropDiagnosisResponse(GeminiDiagnosisPayload):
    language: str
    model_used: str


class MandiAdvisorRequest(BaseModel):
    crop: str = Field(..., min_length=1, max_length=100)
    location: str = Field(..., min_length=1, max_length=120)
    language: str = Field(default="en", max_length=10)

    @field_validator("crop", "location")
    @classmethod
    def strip_non_empty(cls, value: str) -> str:
        cleaned = value.strip()
        if not cleaned:
            raise ValueError("Field cannot be empty.")
        return cleaned


class NearbyMandiPrice(BaseModel):
    mandi_name: str
    distance_note: str = ""
    min_price_inr: str
    modal_price_inr: str
    max_price_inr: str
    arrival_trend: str = ""


class GroundingSource(BaseModel):
    title: str
    url: str
    domain: str = ""


class MandiAdvisorResponse(BaseModel):
    crop_display: str
    location_display: str
    price_date_note: str
    unit: str
    min_price_inr: str
    modal_price_inr: str
    max_price_inr: str
    market_trend: str
    nearby_mandis: list[NearbyMandiPrice] = Field(default_factory=list)
    sell_hold_signal: Literal["SELL", "HOLD", "SPLIT_SELL"] = "SPLIT_SELL"
    sell_hold_badge: str
    sell_hold_recommendation: str
    market_drivers: list[str] = Field(default_factory=list)
    sources: list[GroundingSource] = Field(default_factory=list)
    search_queries: list[str] = Field(default_factory=list)
    language: str
    model_used: str
    grounded: bool = False


class RegisterRequest(BaseModel):
    full_name: str = Field(..., min_length=2, max_length=100)
    phone_or_email: str = Field(..., min_length=4, max_length=120)
    secondary_contact: str = Field(default="", max_length=120)
    district: str = Field(..., min_length=2, max_length=120)
    preferred_language: str = Field(default="en", max_length=10)
    password: str = Field(..., min_length=6, max_length=128)

    @field_validator("full_name", "phone_or_email", "district")
    @classmethod
    def strip_required_text(cls, value: str) -> str:
        cleaned = value.strip()
        if not cleaned:
            raise ValueError("Field cannot be empty.")
        return cleaned

    @field_validator("secondary_contact")
    @classmethod
    def strip_optional_contact(cls, value: str) -> str:
        return value.strip()


class LoginRequest(BaseModel):
    phone_or_email: str = Field(..., min_length=1, max_length=120)
    password: str = Field(..., min_length=1, max_length=128)

    @field_validator("phone_or_email")
    @classmethod
    def strip_identifier(cls, value: str) -> str:
        cleaned = value.strip()
        if not cleaned:
            raise ValueError("Phone or email cannot be empty.")
        return cleaned


class ResetPasswordRequest(BaseModel):
    phone_or_email: str = Field(..., min_length=1, max_length=120)
    district: str = Field(..., min_length=2, max_length=120)
    new_password: str = Field(..., min_length=6, max_length=128)

    @field_validator("phone_or_email", "district")
    @classmethod
    def strip_reset_fields(cls, value: str) -> str:
        cleaned = value.strip()
        if not cleaned:
            raise ValueError("Field cannot be empty.")
        return cleaned


class UserProfile(BaseModel):
    id: int
    full_name: str
    phone_or_email: str
    email: str | None = None
    phone: str | None = None
    district: str
    preferred_language: str
    created_at: str


class AuthTokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    expires_in: int = 86400
    user: UserProfile


class HistoryItem(BaseModel):
    id: int
    user_id: int
    type: Literal["disease", "mandi"]
    title: str
    summary_json: str
    summary: dict[str, Any] = Field(default_factory=dict)
    created_at: str


class HistoryListResponse(BaseModel):
    items: list[HistoryItem]
    total: int


class WeatherAdvisorResponse(BaseModel):
    district_query: str
    resolved_location: str
    latitude: float
    longitude: float
    temperature_c: float
    humidity_pct: int
    wind_speed_kmh: float
    precipitation_mm: float
    rain_probability_pct: int
    verdict_code: Literal["DO_NOT_SPRAY_RAIN", "AVOID_SPRAY_WIND", "GOOD_TO_SPRAY"]
    badge_color: Literal["red", "amber", "green"]
    verdict_badge: str
    verdict_advice: str
    language: str = "en"


class ChatAdvisorRequest(BaseModel):
    message: str = Field(..., min_length=1, max_length=600)
    language: str = Field(default="en", max_length=10)
    context: str = Field(default="", max_length=2000)

    @field_validator("message")
    @classmethod
    def strip_message(cls, value: str) -> str:
        cleaned = value.strip()
        if not cleaned:
            raise ValueError("Message cannot be empty.")
        return cleaned


class ChatAdvisorResponse(BaseModel):
    reply: str
    language: str
    model_used: str
