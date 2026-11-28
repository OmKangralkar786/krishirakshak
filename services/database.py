from contextlib import closing
from datetime import datetime, timezone
import re
import sqlite3
from typing import Any, Literal

from config import get_db_path, normalize_language


class DuplicateUserError(Exception):
    """Raised when registering an account with an existing phone_or_email."""


_INVISIBLE_CHARS_RE = re.compile(r"[\s\u200b-\u200d\ufeff]+")
_PHONE_PUNCT_RE = re.compile(r"[\s\-\(\)\.\u200b-\u200d\ufeff]+")
_INDIAN_91_RE = re.compile(r"^\+?91([6-9]\d{9})$")
_INDIAN_0_RE = re.compile(r"^0([6-9]\d{9})$")


def normalize_identifier(value: str) -> str:
    """Normalize email (lowercase, strip hidden/whitespace chars) or phone number consistently."""
    raw = value.strip()
    if "@" in raw:
        return _INVISIBLE_CHARS_RE.sub("", raw).lower()

    cleaned_phone = _PHONE_PUNCT_RE.sub("", raw)
    m91 = _INDIAN_91_RE.match(cleaned_phone)
    if m91:
        return m91.group(1)
    m0 = _INDIAN_0_RE.match(cleaned_phone)
    if m0:
        return m0.group(1)
    return cleaned_phone


def _split_contact_fields(
    primary_identifier: str, secondary_contact: str = ""
) -> tuple[str, str | None, str | None]:
    """Extract normalized primary identifier plus optional email and phone values."""
    norm_primary = normalize_identifier(primary_identifier)
    email_val: str | None = norm_primary if "@" in norm_primary else None
    phone_val: str | None = None if "@" in norm_primary else norm_primary

    if secondary_contact and secondary_contact.strip():
        norm_secondary = normalize_identifier(secondary_contact)
        if norm_secondary:
            if "@" in norm_secondary and email_val is None:
                email_val = norm_secondary
            elif "@" not in norm_secondary and phone_val is None:
                phone_val = norm_secondary

    return norm_primary, email_val, phone_val


def _connect() -> sqlite3.Connection:
    db_path = get_db_path()
    db_path.parent.mkdir(parents=True, exist_ok=True)
    conn = sqlite3.connect(str(db_path), timeout=10.0)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON;")
    conn.execute("PRAGMA journal_mode = WAL;")
    return conn


def init_db() -> None:
    """Initialize SQLite users and history tables and run non-destructive column migrations."""
    with closing(_connect()) as conn:
        with conn:
            conn.execute(
                """
                CREATE TABLE IF NOT EXISTS users (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    full_name TEXT NOT NULL,
                    phone_or_email TEXT NOT NULL UNIQUE,
                    email TEXT,
                    phone TEXT,
                    district TEXT NOT NULL,
                    preferred_language TEXT NOT NULL DEFAULT 'en',
                    hashed_password TEXT NOT NULL,
                    created_at TEXT NOT NULL
                );
                """
            )
            existing_cols = {
                row["name"]
                for row in conn.execute("PRAGMA table_info(users);").fetchall()
            }
            if "email" not in existing_cols:
                conn.execute("ALTER TABLE users ADD COLUMN email TEXT;")
            if "phone" not in existing_cols:
                conn.execute("ALTER TABLE users ADD COLUMN phone TEXT;")

            # Backfill email / phone columns for pre-existing rows so both lookups work seamlessly
            legacy_rows = conn.execute(
                "SELECT id, phone_or_email, email, phone FROM users WHERE email IS NULL AND phone IS NULL"
            ).fetchall()
            for r in legacy_rows:
                _, em, ph = _split_contact_fields(r["phone_or_email"])
                conn.execute(
                    "UPDATE users SET email = ?, phone = ? WHERE id = ?",
                    (em, ph, r["id"]),
                )

            conn.execute(
                """
                CREATE TABLE IF NOT EXISTS history (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    user_id INTEGER NOT NULL,
                    type TEXT NOT NULL CHECK (type IN ('disease', 'mandi')),
                    title TEXT NOT NULL,
                    summary_json TEXT NOT NULL,
                    created_at TEXT NOT NULL,
                    FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
                );
                """
            )
            conn.execute(
                """
                CREATE INDEX IF NOT EXISTS idx_history_user_created
                ON history (user_id, id DESC);
                """
            )


def _row_to_dict(row: sqlite3.Row | None) -> dict[str, Any] | None:
    return dict(row) if row is not None else None


def create_user(
    full_name: str,
    phone_or_email: str,
    district: str,
    preferred_language: str,
    hashed_password: str,
    secondary_contact: str = "",
) -> dict[str, Any]:
    """Create a new farmer record in SQLite and return the saved row."""
    init_db()
    normalized_id, email_val, phone_val = _split_contact_fields(
        phone_or_email, secondary_contact
    )
    lang_code = normalize_language(preferred_language)
    created_at = datetime.now(timezone.utc).isoformat()

    try:
        with closing(_connect()) as conn:
            with conn:
                # Check uniqueness across phone_or_email, email, and phone (case-insensitive)
                candidates = [c for c in {normalized_id, email_val, phone_val} if c]
                for candidate in candidates:
                    existing = conn.execute(
                        """
                        SELECT id FROM users
                        WHERE LOWER(TRIM(phone_or_email)) = LOWER(?)
                           OR (email IS NOT NULL AND LOWER(TRIM(email)) = LOWER(?))
                           OR (phone IS NOT NULL AND TRIM(phone) = ?)
                        LIMIT 1
                        """,
                        (candidate, candidate, candidate),
                    ).fetchone()
                    if existing is not None:
                        raise DuplicateUserError(
                            "An account with this phone number or email already exists."
                        )

                cursor = conn.execute(
                    """
                    INSERT INTO users (
                        full_name,
                        phone_or_email,
                        email,
                        phone,
                        district,
                        preferred_language,
                        hashed_password,
                        created_at
                    )
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
                    """,
                    (
                        full_name.strip(),
                        normalized_id,
                        email_val,
                        phone_val,
                        district.strip(),
                        lang_code,
                        hashed_password,
                        created_at,
                    ),
                )
                user_id = cursor.lastrowid
                row = conn.execute(
                    "SELECT * FROM users WHERE id = ?",
                    (user_id,),
                ).fetchone()
    except sqlite3.IntegrityError as exc:
        raise DuplicateUserError(
            "An account with this phone number or email already exists."
        ) from exc

    user = _row_to_dict(row)
    assert user is not None
    return user


def get_user_by_identifier(phone_or_email: str) -> dict[str, Any] | None:
    """Fetch a user row by normalized phone_or_email, email, or phone (case-insensitive)."""
    init_db()
    normalized_id = normalize_identifier(phone_or_email)
    raw_trimmed = phone_or_email.strip()
    with closing(_connect()) as conn:
        row = conn.execute(
            """
            SELECT * FROM users
            WHERE LOWER(TRIM(phone_or_email)) = LOWER(?)
               OR LOWER(TRIM(phone_or_email)) = LOWER(?)
               OR (email IS NOT NULL AND LOWER(TRIM(email)) = LOWER(?))
               OR (phone IS NOT NULL AND TRIM(phone) = ?)
            LIMIT 1
            """,
            (normalized_id, raw_trimmed, normalized_id, normalized_id),
        ).fetchone()
    return _row_to_dict(row)


def get_user_by_id(user_id: int) -> dict[str, Any] | None:
    """Fetch a user row by primary key ID."""
    init_db()
    with closing(_connect()) as conn:
        row = conn.execute(
            "SELECT * FROM users WHERE id = ?",
            (user_id,),
        ).fetchone()
    return _row_to_dict(row)


def update_user_password(user_id: int, hashed_password: str) -> dict[str, Any] | None:
    """Update a farmer's Argon2 password hash and return the updated row."""
    init_db()
    with closing(_connect()) as conn:
        with conn:
            conn.execute(
                "UPDATE users SET hashed_password = ? WHERE id = ?",
                (hashed_password, user_id),
            )
            row = conn.execute(
                "SELECT * FROM users WHERE id = ?",
                (user_id,),
            ).fetchone()
    return _row_to_dict(row)


def save_history_entry(
    user_id: int,
    entry_type: Literal["disease", "mandi"],
    title: str,
    summary_json: str,
) -> dict[str, Any]:
    """Persist a crop diagnosis or mandi check for a logged-in user."""
    init_db()
    created_at = datetime.now(timezone.utc).isoformat()
    with closing(_connect()) as conn:
        with conn:
            cursor = conn.execute(
                """
                INSERT INTO history (user_id, type, title, summary_json, created_at)
                VALUES (?, ?, ?, ?, ?)
                """,
                (user_id, entry_type, title.strip(), summary_json, created_at),
            )
            entry_id = cursor.lastrowid
            row = conn.execute(
                "SELECT * FROM history WHERE id = ?",
                (entry_id,),
            ).fetchone()
    saved = _row_to_dict(row)
    assert saved is not None
    return saved


def get_user_history(user_id: int, limit: int = 50) -> list[dict[str, Any]]:
    """Return saved scan and mandi history items for a user, newest first."""
    init_db()
    bounded_limit = max(1, min(limit, 100))
    with closing(_connect()) as conn:
        rows = conn.execute(
            """
            SELECT id, user_id, type, title, summary_json, created_at
            FROM history
            WHERE user_id = ?
            ORDER BY id DESC
            LIMIT ?
            """,
            (user_id, bounded_limit),
        ).fetchall()
    return [dict(r) for r in rows]
