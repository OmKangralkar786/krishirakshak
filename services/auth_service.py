import asyncio
from datetime import datetime, timedelta, timezone
import os
import re
from typing import Any, Literal

from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
import jwt
from pwdlib import PasswordHash

from config import JWT_ALGORITHM, JWT_EXPIRE_HOURS, get_jwt_secret_key
from services.database import get_user_by_id, get_user_by_identifier

_password_hasher = PasswordHash.recommended()
_DUMMY_ARGON2_HASH = _password_hasher.hash("krishirakshak-timing-pad-value")

_bearer_scheme = HTTPBearer(auto_error=False)

AuthFailureReason = Literal["account_not_found", "invalid_password"]


def hash_password(plain_password: str) -> str:
    """Hash a plaintext password using Argon2 via pwdlib."""
    return _password_hasher.hash(plain_password)


def verify_password(plain_password: str, hashed_password: str) -> bool:
    """Verify a plaintext password against an Argon2 hash."""
    try:
        return _password_hasher.verify(plain_password, hashed_password)
    except Exception:
        return False


def to_public_user(user_row: dict[str, Any]) -> dict[str, Any]:
    """Return a sanitized user dict excluding hashed_password."""
    return {
        "id": user_row["id"],
        "full_name": user_row["full_name"],
        "phone_or_email": user_row["phone_or_email"],
        "email": user_row.get("email"),
        "phone": user_row.get("phone"),
        "district": user_row["district"],
        "preferred_language": user_row["preferred_language"],
        "created_at": user_row["created_at"],
    }


def authenticate_user_with_reason(
    phone_or_email: str, plain_password: str
) -> tuple[dict[str, Any] | None, AuthFailureReason | None]:
    """Verify farmer credentials and return (public_user, failure_reason)."""
    user = get_user_by_identifier(phone_or_email)
    if user is None:
        # Run dummy verification to keep timing uniform across unknown accounts
        verify_password(plain_password, _DUMMY_ARGON2_HASH)
        return None, "account_not_found"
    if not verify_password(plain_password, user["hashed_password"]):
        return None, "invalid_password"
    return to_public_user(user), None


def authenticate_user(phone_or_email: str, plain_password: str) -> dict[str, Any] | None:
    """Verify farmer credentials against SQLite and Argon2 hash."""
    user, _reason = authenticate_user_with_reason(phone_or_email, plain_password)
    return user


def districts_match(stored_district: str, provided_district: str) -> bool:
    """Case-insensitive district check allowing 'Belgaum' to match 'Belgaum, Karnataka'."""
    norm_stored = re.sub(r"\s+", " ", stored_district.strip().lower())
    norm_input = re.sub(r"\s+", " ", provided_district.strip().lower())
    if not norm_stored or not norm_input:
        return False
    if norm_stored == norm_input:
        return True
    stored_primary = norm_stored.split(",")[0].strip()
    input_primary = norm_input.split(",")[0].strip()
    return bool(stored_primary and stored_primary == input_primary)


def create_access_token(user_id: int, phone_or_email: str) -> str:
    """Create an HS256 JWT access token valid for 24 hours."""
    now = datetime.now(timezone.utc)
    expires_at = now + timedelta(hours=JWT_EXPIRE_HOURS)
    payload = {
        "sub": str(user_id),
        "identifier": phone_or_email,
        "iat": now,
        "exp": expires_at,
    }
    return jwt.encode(payload, get_jwt_secret_key(), algorithm=JWT_ALGORITHM)


def decode_access_token(token: str) -> int | None:
    """Decode and validate an HS256 JWT access token, returning user_id or None."""
    try:
        payload = jwt.decode(
            token,
            get_jwt_secret_key(),
            algorithms=[JWT_ALGORITHM],
        )
        sub = payload.get("sub")
        if sub is None:
            return None
        return int(sub)
    except (jwt.PyJWTError, ValueError, TypeError):
        return None


def is_ephemeral_jwt_secret() -> bool:
    """Return True when JWT_SECRET_KEY is not explicitly set in env."""
    return not bool(os.getenv("JWT_SECRET_KEY", "").strip())


async def get_optional_current_user(
    credentials: HTTPAuthorizationCredentials | None = Depends(_bearer_scheme),
) -> dict[str, Any] | None:
    """Resolve authenticated user if valid Bearer token is provided; otherwise None (Guest Mode)."""
    if credentials is None or credentials.scheme.lower() != "bearer":
        return None
    user_id = decode_access_token(credentials.credentials)
    if user_id is None:
        return None
    user = await asyncio.to_thread(get_user_by_id, user_id)
    if user is None:
        return None
    return to_public_user(user)


async def get_current_user(
    credentials: HTTPAuthorizationCredentials | None = Depends(_bearer_scheme),
) -> dict[str, Any]:
    """Require a valid Bearer JWT token and return the logged-in farmer profile."""
    auth_error = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Invalid or expired authentication credentials.",
        headers={"WWW-Authenticate": "Bearer"},
    )
    if credentials is None or credentials.scheme.lower() != "bearer":
        raise auth_error

    user_id = decode_access_token(credentials.credentials)
    if user_id is None:
        raise auth_error

    user = await asyncio.to_thread(get_user_by_id, user_id)
    if user is None:
        raise auth_error
    return to_public_user(user)
