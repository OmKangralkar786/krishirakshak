import os
from pathlib import Path
import secrets
from dotenv import load_dotenv

BASE_DIR = Path(__file__).resolve().parent
STATIC_DIR = BASE_DIR / "static"
DEFAULT_DB_PATH = BASE_DIR / "krishirakshak.db"

# Load optional local .env file without overriding existing environment variables
load_dotenv(BASE_DIR / ".env", override=False)

DEFAULT_GEMINI_MODEL = "gemini-4-hydrogen"
RATE_LIMIT_REQUESTS = 15
RATE_LIMIT_WINDOW_SECONDS = 60
MAX_IMAGE_BYTES = 10 * 1024 * 1024  # 10 MB
MAX_IMAGE_DIMENSION = 1600
JWT_ALGORITHM = "HS256"
JWT_EXPIRE_HOURS = 24
_FALLBACK_JWT_SECRET = secrets.token_urlsafe(32)

ALLOWED_IMAGE_MIME_TYPES = {
    "image/jpeg": "JPEG",
    "image/jpg": "JPEG",
    "image/png": "PNG",
    "image/webp": "WEBP",
}

SUPPORTED_LANGUAGES = {
    "en": {
        "code": "en",
        "name": "English",
        "native": "English",
        "bcp47": "en-IN",
        "instruction": "English (clear, simple farmer-friendly Indian English)",
    },
    "kn": {
        "code": "kn",
        "name": "Kannada",
        "native": "ಕನ್ನಡ",
        "bcp47": "kn-IN",
        "instruction": "Kannada (ಕನ್ನಡ script, natural rural Karnataka farmer-friendly language)",
    },
    "hi": {
        "code": "hi",
        "name": "Hindi",
        "native": "हिन्दी",
        "bcp47": "hi-IN",
        "instruction": "Hindi (हिन्दी Devanagari script, simple farmer-friendly language)",
    },
    "mr": {
        "code": "mr",
        "name": "Marathi",
        "native": "मराठी",
        "bcp47": "mr-IN",
        "instruction": "Marathi (मराठी Devanagari script, natural Maharashtra farmer-friendly language)",
    },
    "ta": {
        "code": "ta",
        "name": "Tamil",
        "native": "தமிழ்",
        "bcp47": "ta-IN",
        "instruction": "Tamil (தமிழ் script, natural Tamil Nadu farmer-friendly language)",
    },
}


def get_gemini_model() -> str:
    """Return the configured Gemini model name from GEMINI_MODEL env var."""
    return os.getenv("GEMINI_MODEL", DEFAULT_GEMINI_MODEL).strip() or DEFAULT_GEMINI_MODEL


def get_gemini_api_key() -> str:
    """Return GEMINI_API_KEY from environment on server side only."""
    return os.getenv("GEMINI_API_KEY", "").strip()


def is_api_key_configured() -> bool:
    """Return True if a non-empty GEMINI_API_KEY is present."""
    return bool(get_gemini_api_key())


def get_port() -> int:
    """Return listening port from PORT env var (default 8080)."""
    raw = os.getenv("PORT", "8080").strip()
    try:
        port = int(raw)
        return port if 1 <= port <= 65535 else 8080
    except ValueError:
        return 8080


def normalize_language(lang: str | None) -> str:
    """Normalize incoming language code to one of the 5 supported codes."""
    if not lang:
        return "en"
    code = lang.strip().lower()
    return code if code in SUPPORTED_LANGUAGES else "en"


def get_jwt_secret_key() -> str:
    """Return JWT signing key from JWT_SECRET_KEY env var or a safe random local fallback."""
    return os.getenv("JWT_SECRET_KEY", "").strip() or _FALLBACK_JWT_SECRET


def get_db_path() -> Path:
    """Return SQLite database file path (overrideable via KRISHIRAKSHAK_DB_PATH)."""
    raw = os.getenv("KRISHIRAKSHAK_DB_PATH", "").strip()
    return Path(raw) if raw else DEFAULT_DB_PATH
