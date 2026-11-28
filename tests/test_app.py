import io
import json
import os
from pathlib import Path
import sys
import tempfile
from types import SimpleNamespace
import unittest
from unittest.mock import patch

from fastapi.testclient import TestClient
from PIL import Image

# Ensure project root is importable
ROOT_DIR = Path(__file__).resolve().parent.parent
if str(ROOT_DIR) not in sys.path:
    sys.path.insert(0, str(ROOT_DIR))

import config  # noqa: E402
import main  # noqa: E402
from models.schemas import GeminiDiagnosisPayload  # noqa: E402
from services import auth_service, database, gemini_service  # noqa: E402
from services.rate_limiter import InMemoryRateLimiter  # noqa: E402


def _make_jpeg_bytes(color=(34, 139, 34)) -> bytes:
    buf = io.BytesIO()
    img = Image.new("RGB", (64, 64), color=color)
    img.save(buf, format="JPEG")
    return buf.getvalue()


class RateLimiterTests(unittest.TestCase):
    def test_blocks_after_15_requests_per_ip(self) -> None:
        limiter = InMemoryRateLimiter(max_requests=15, window_seconds=60)
        for i in range(15):
            st = limiter.check("203.0.113.10")
            self.assertTrue(st.allowed, f"Request {i + 1} should be allowed")
            self.assertEqual(st.remaining, 15 - (i + 1))

        blocked = limiter.check("203.0.113.10")
        self.assertFalse(blocked.allowed)
        self.assertEqual(blocked.remaining, 0)
        self.assertGreaterEqual(blocked.retry_after_seconds, 1)

        # Separate IP remains unaffected
        other = limiter.check("203.0.113.11")
        self.assertTrue(other.allowed)
        self.assertEqual(other.remaining, 14)


class ConfigAndImageValidationTests(unittest.TestCase):
    def test_default_model_and_port(self) -> None:
        with patch.dict(os.environ, {}, clear=False):
            os.environ.pop("GEMINI_MODEL", None)
            os.environ.pop("PORT", None)
            self.assertEqual(config.get_gemini_model(), "gemini-4-hydrogen")
            self.assertEqual(config.get_port(), 8080)

    def test_env_overrides(self) -> None:
        with patch.dict(
            os.environ,
            {"GEMINI_MODEL": "gemini-4-hydrogen-custom", "PORT": "9090"},
            clear=False,
        ):
            self.assertEqual(config.get_gemini_model(), "gemini-4-hydrogen-custom")
            self.assertEqual(config.get_port(), 9090)

    def test_rejects_invalid_image_bytes(self) -> None:
        with self.assertRaises(gemini_service.ImageValidationError):
            gemini_service._process_and_validate_image(b"not-an-image", "image/jpeg")

    def test_accepts_valid_jpeg(self) -> None:
        raw = _make_jpeg_bytes()
        processed, mime = gemini_service._process_and_validate_image(raw, "image/jpg")
        self.assertEqual(mime, "image/jpeg")
        self.assertTrue(len(processed) > 0)


class GeminiServiceMockTests(unittest.IsolatedAsyncioTestCase):
    async def test_diagnose_crop_mocked_vision(self) -> None:
        fake_payload = GeminiDiagnosisPayload(
            identified_crop="Tomato (ಟೊಮೆಟೊ)",
            condition_name="Late Blight (ಅಂಗಮಾರಿ ರೋಗ)",
            condition_type="Disease",
            condition_type_label="ರೋಗ (Disease)",
            confidence_percent=94,
            confidence_label="ಹೆಚ್ಚು (94%)",
            severity="High",
            severity_label="ತೀವ್ರ (High)",
            summary="Dark water-soaked lesions observed on leaves.",
            immediate_action_plan=[
                "Remove heavily infected lower leaves carefully.",
                "Avoid overhead sprinkler irrigation.",
                "Spray recommended fungicide in cool evening hours.",
            ],
            organic_remedies=["Trichoderma viride bio-spray 5g/L water"],
            chemical_remedies=["Mancozeb 75% WP at 2.5 g/L water"],
            safety_precautions=[
                "Wear gloves and mask while spraying.",
                "Observe 7-day pre-harvest interval.",
            ],
            preventive_tips=[
                "Use disease-free seedlings and raised beds.",
                "Maintain proper plant spacing for airflow.",
            ],
        )

        class FakeModels:
            def __init__(self) -> None:
                self.last_kwargs = None

            def generate_content(self, **kwargs):
                self.last_kwargs = kwargs
                return SimpleNamespace(parsed=fake_payload, text=fake_payload.model_dump_json())

        fake_client = SimpleNamespace(models=FakeModels())

        with patch.dict(
            os.environ,
            {"GEMINI_API_KEY": "test-fake-key", "GEMINI_MODEL": "gemini-4-hydrogen"},
            clear=False,
        ):
            with patch("services.gemini_service._get_client", return_value=fake_client):
                res = await gemini_service.diagnose_crop(
                    image_bytes=_make_jpeg_bytes(),
                    content_type="image/jpeg",
                    notes="Brown leaf patches",
                    crop_hint="Tomato",
                    language="kn",
                )

        self.assertEqual(res.language, "kn")
        self.assertEqual(res.model_used, "gemini-4-hydrogen")
        self.assertEqual(res.severity, "High")
        self.assertEqual(fake_client.models.last_kwargs["model"], "gemini-4-hydrogen")

    async def test_mandi_advice_mocked_search_grounding(self) -> None:
        mandi_json = {
            "crop_display": "Onion",
            "location_display": "Nashik, Maharashtra",
            "price_date_note": "Latest APMC Bulletin",
            "unit": "₹ / Quintal (100 kg)",
            "min_price_inr": "₹1,650",
            "modal_price_inr": "₹2,200",
            "max_price_inr": "₹2,650",
            "market_trend": "Steady to Firm",
            "nearby_mandis": [
                {
                    "mandi_name": "Lasalgaon APMC",
                    "distance_note": "Primary onion hub",
                    "min_price_inr": "₹1,700",
                    "modal_price_inr": "₹2,250",
                    "max_price_inr": "₹2,700",
                    "arrival_trend": "Moderate arrivals",
                }
            ],
            "sell_hold_signal": "SPLIT_SELL",
            "sell_hold_badge": "Sell in Batches",
            "sell_hold_recommendation": "Sell cured grade-A lots now and hold dry stock 5-7 days for potential upside.",
            "market_drivers": ["Moderate arrivals in Lasalgaon APMC"],
        }
        fake_response = SimpleNamespace(
            text=f"```json\n{json.dumps(mandi_json)}\n```",
            candidates=[
                SimpleNamespace(
                    grounding_metadata=SimpleNamespace(
                        web_search_queries=["Nashik Lasalgaon onion mandi price today"],
                        grounding_chunks=[
                            SimpleNamespace(
                                web=SimpleNamespace(
                                    title="e-NAM Onion Market Rates",
                                    uri="https://enam.gov.in/web/dashboard/trade-data",
                                    domain="enam.gov.in",
                                )
                            )
                        ],
                    )
                )
            ],
        )

        class FakeModels:
            def __init__(self) -> None:
                self.last_kwargs = None

            def generate_content(self, **kwargs):
                self.last_kwargs = kwargs
                return fake_response

        fake_client = SimpleNamespace(models=FakeModels())

        with patch.dict(
            os.environ,
            {"GEMINI_API_KEY": "test-fake-key", "GEMINI_MODEL": "gemini-4-hydrogen"},
            clear=False,
        ):
            with patch("services.gemini_service._get_client", return_value=fake_client):
                res = await gemini_service.get_mandi_advice(
                    crop="Onion",
                    location="Nashik, Maharashtra",
                    language="en",
                )

        self.assertTrue(res.grounded)
        self.assertEqual(res.modal_price_inr, "₹2,200")
        self.assertEqual(res.sell_hold_signal, "SPLIT_SELL")
        self.assertEqual(len(res.sources), 1)
        self.assertEqual(res.sources[0].domain, "enam.gov.in")
        tools = fake_client.models.last_kwargs["config"].tools
        self.assertIsNotNone(tools[0].google_search)


class AuthAndHistoryIntegrationTests(unittest.TestCase):
    def setUp(self) -> None:
        self._tmp_dir = tempfile.TemporaryDirectory()
        self._db_path = Path(self._tmp_dir.name) / "test_krishirakshak.db"
        self._env_patch = patch.dict(
            os.environ,
            {
                "KRISHIRAKSHAK_DB_PATH": str(self._db_path),
                "JWT_SECRET_KEY": "test-jwt-secret-key-for-unit-tests",
                "GEMINI_API_KEY": "test-fake-key",
            },
            clear=False,
        )
        self._env_patch.start()
        database.init_db()
        self.client = TestClient(main.app)

    def tearDown(self) -> None:
        self._env_patch.stop()
        self._tmp_dir.cleanup()

    def test_register_login_me_and_duplicate_guard(self) -> None:
        # Unauthenticated /me is rejected
        unauth_me = self.client.get("/api/auth/me")
        self.assertEqual(unauth_me.status_code, 401)

        # Register new farmer
        reg_res = self.client.post(
            "/api/auth/register",
            json={
                "full_name": "Ramesh Gowda",
                "phone_or_email": "9876543210",
                "district": "Kolar, Karnataka",
                "preferred_language": "kn",
                "password": "farmerPassword123",
            },
        )
        self.assertEqual(reg_res.status_code, 201, reg_res.text)
        reg_body = reg_res.json()
        self.assertIn("access_token", reg_body)
        self.assertEqual(reg_body["token_type"], "bearer")
        self.assertEqual(reg_body["user"]["full_name"], "Ramesh Gowda")
        self.assertEqual(reg_body["user"]["preferred_language"], "kn")
        self.assertNotIn("hashed_password", reg_body["user"])

        # Duplicate registration fails cleanly with 409
        dup_res = self.client.post(
            "/api/auth/register",
            json={
                "full_name": "Another Name",
                "phone_or_email": "9876543210",
                "district": "Kolar",
                "preferred_language": "en",
                "password": "password123",
            },
        )
        self.assertEqual(dup_res.status_code, 409)

        # Login with wrong password fails cleanly with 401
        bad_login = self.client.post(
            "/api/auth/login",
            json={"phone_or_email": "9876543210", "password": "wrong-password"},
        )
        self.assertEqual(bad_login.status_code, 401)

        # Login with valid credentials succeeds
        login_res = self.client.post(
            "/api/auth/login",
            json={"phone_or_email": "9876543210", "password": "farmerPassword123"},
        )
        self.assertEqual(login_res.status_code, 200)
        token = login_res.json()["access_token"]

        # /api/auth/me returns farmer profile
        me_res = self.client.get(
            "/api/auth/me",
            headers={"Authorization": f"Bearer {token}"},
        )
        self.assertEqual(me_res.status_code, 200)
        self.assertEqual(me_res.json()["district"], "Kolar, Karnataka")

        # Verify password in DB is Argon2id hashed, not plaintext
        stored = database.get_user_by_identifier("9876543210")
        self.assertIsNotNone(stored)
        self.assertTrue(stored["hashed_password"].startswith("$argon2"))
        self.assertNotEqual(stored["hashed_password"], "farmerPassword123")

    def test_email_login_case_whitespace_secondary_contact_and_password_reset(self) -> None:
        # 1. Register with phone + secondary email so BOTH phone and email can log in
        reg_res = self.client.post(
            "/api/auth/register",
            json={
                "full_name": "Om Kangralkar",
                "phone_or_email": "+91 78928 18322",
                "secondary_contact": "  OmShrikant@Gmail.COM\u200b ",
                "district": "Belgaum, Karnataka",
                "preferred_language": "en",
                "password": "initialPassword1",
            },
        )
        self.assertEqual(reg_res.status_code, 201, reg_res.text)

        # Login with lowercase email works
        email_login = self.client.post(
            "/api/auth/login",
            json={"phone_or_email": "omshrikant@gmail.com", "password": "initialPassword1"},
        )
        self.assertEqual(email_login.status_code, 200, email_login.text)
        self.assertEqual(email_login.json()["user"]["email"], "omshrikant@gmail.com")

        # Login with uppercase/spaced email works
        upper_login = self.client.post(
            "/api/auth/login",
            json={"phone_or_email": "  OMSHRIKANT@GMAIL.COM ", "password": "initialPassword1"},
        )
        self.assertEqual(upper_login.status_code, 200)

        # Login with 10-digit phone also works for the same account
        phone_login = self.client.post(
            "/api/auth/login",
            json={"phone_or_email": "7892818322", "password": "initialPassword1"},
        )
        self.assertEqual(phone_login.status_code, 200)

        # Unknown email returns ACCOUNT_NOT_FOUND
        unknown_login = self.client.post(
            "/api/auth/login",
            json={"phone_or_email": "unknown@farm.in", "password": "initialPassword1"},
        )
        self.assertEqual(unknown_login.status_code, 401)
        self.assertEqual(unknown_login.json()["error_code"], "ACCOUNT_NOT_FOUND")

        # Wrong password for existing email returns INVALID_PASSWORD
        wrong_pw = self.client.post(
            "/api/auth/login",
            json={"phone_or_email": "omshrikant@gmail.com", "password": "wrongPassword"},
        )
        self.assertEqual(wrong_pw.status_code, 401)
        self.assertEqual(wrong_pw.json()["error_code"], "INVALID_PASSWORD")

        # Password reset with matching district (even short form 'belgaum') updates password & logs in
        reset_res = self.client.post(
            "/api/auth/reset-password",
            json={
                "phone_or_email": "omshrikant@gmail.com",
                "district": "belgaum",
                "new_password": "newFreshPassword99",
            },
        )
        self.assertEqual(reset_res.status_code, 200, reset_res.text)
        self.assertIn("access_token", reset_res.json())

        # Login with new password succeeds
        new_login = self.client.post(
            "/api/auth/login",
            json={"phone_or_email": "omshrikant@gmail.com", "password": "newFreshPassword99"},
        )
        self.assertEqual(new_login.status_code, 200)

    def test_guest_mode_and_authenticated_auto_save_history(self) -> None:
        # Register farmer
        reg = self.client.post(
            "/api/auth/register",
            json={
                "full_name": "Sita Patil",
                "phone_or_email": "sita@farm.in",
                "district": "Nashik, Maharashtra",
                "preferred_language": "mr",
                "password": "securePass99",
            },
        ).json()
        token = reg["access_token"]

        fake_mandi = models_stub_mandi()
        fake_diagnosis = models_stub_diagnosis()

        with (
            patch("main.get_mandi_advice", return_value=fake_mandi),
            patch("main.diagnose_crop", return_value=fake_diagnosis),
        ):
            # 1. Guest mode works without token (and with invalid token)
            guest_res = self.client.post(
                "/api/mandi",
                json={"crop": "Onion", "location": "Nashik, Maharashtra", "language": "en"},
            )
            self.assertEqual(guest_res.status_code, 200)

            stale_res = self.client.post(
                "/api/mandi",
                headers={"Authorization": "Bearer invalid-expired-token"},
                json={"crop": "Onion", "location": "Nashik, Maharashtra", "language": "en"},
            )
            self.assertEqual(stale_res.status_code, 200)

            # History is still empty for Sita
            empty_hist = self.client.get(
                "/api/history",
                headers={"Authorization": f"Bearer {token}"},
            )
            self.assertEqual(empty_hist.status_code, 200)
            self.assertEqual(empty_hist.json()["total"], 0)

            # 2. Logged-in calls auto-save to history
            auth_mandi = self.client.post(
                "/api/mandi",
                headers={"Authorization": f"Bearer {token}"},
                json={"crop": "Onion", "location": "Nashik, Maharashtra", "language": "mr"},
            )
            self.assertEqual(auth_mandi.status_code, 200)

            auth_diag = self.client.post(
                "/api/diagnose",
                headers={"Authorization": f"Bearer {token}"},
                files={"image": ("leaf.jpg", _make_jpeg_bytes(), "image/jpeg")},
                data={"crop_hint": "Tomato", "notes": "Spots", "language": "mr"},
            )
            self.assertEqual(auth_diag.status_code, 200)

        hist_res = self.client.get(
            "/api/history",
            headers={"Authorization": f"Bearer {token}"},
        )
        self.assertEqual(hist_res.status_code, 200)
        body = hist_res.json()
        self.assertEqual(body["total"], 2)
        self.assertEqual(body["items"][0]["type"], "disease")
        self.assertEqual(body["items"][1]["type"], "mandi")
        self.assertIn("modal_price_inr", body["items"][1]["summary"])

    def test_weather_and_chat_endpoints(self) -> None:
        from services.weather_service import compute_spray_verdict

        # Verify spray verdict thresholds (Rain > 50% -> red, Wind > 15 -> amber, Clear -> green)
        code_rain, col_rain, badge_rain, _ = compute_spray_verdict(65, 0.0, 8.0, "en")
        self.assertEqual((code_rain, col_rain), ("DO_NOT_SPRAY_RAIN", "red"))
        self.assertIn("Do Not Spray Today", badge_rain)

        code_wind, col_wind, badge_wind, _ = compute_spray_verdict(20, 0.0, 18.5, "en")
        self.assertEqual((code_wind, col_wind), ("AVOID_SPRAY_WIND", "amber"))
        self.assertIn("High Wind", badge_wind)

        code_ok, col_ok, badge_ok, _ = compute_spray_verdict(10, 0.0, 7.2, "kn")
        self.assertEqual((code_ok, col_ok), ("GOOD_TO_SPRAY", "green"))
        self.assertTrue(len(badge_ok) > 5)

        # Mock /api/chat Gemini response
        fake_chat_res = SimpleNamespace(
            text="Mix 3 ml to 5 ml of Neem Oil (1500 ppm) per liter of water with a drop of mild soap emulsifier. Spray in the evening and wear gloves."
        )
        fake_client = SimpleNamespace(
            models=SimpleNamespace(generate_content=lambda **_kw: fake_chat_res)
        )
        with patch("services.gemini_service._get_client", return_value=fake_client):
            chat_http = self.client.post(
                "/api/chat",
                json={
                    "message": "How much neem oil per liter of water?",
                    "language": "en",
                    "context": "Tomato — Late Blight",
                },
            )
        self.assertEqual(chat_http.status_code, 200, chat_http.text)
        self.assertIn("Neem Oil", chat_http.json()["reply"])
        self.assertEqual(chat_http.json()["model_used"], "gemini-4-hydrogen")


def models_stub_mandi():
    from models.schemas import MandiAdvisorResponse

    return MandiAdvisorResponse(
        crop_display="Onion",
        location_display="Nashik, Maharashtra",
        price_date_note="Today",
        unit="₹ / Quintal",
        min_price_inr="₹1,600",
        modal_price_inr="₹2,200",
        max_price_inr="₹2,600",
        market_trend="Steady",
        nearby_mandis=[],
        sell_hold_signal="SPLIT_SELL",
        sell_hold_badge="Sell in Batches",
        sell_hold_recommendation="Sell cured stock in two batches.",
        market_drivers=["Moderate arrivals"],
        sources=[],
        search_queries=[],
        language="mr",
        model_used="gemini-4-hydrogen",
        grounded=True,
    )


def models_stub_diagnosis():
    from models.schemas import CropDiagnosisResponse

    return CropDiagnosisResponse(
        identified_crop="Tomato",
        condition_name="Late Blight",
        condition_type="Disease",
        condition_type_label="Disease",
        confidence_percent=92,
        confidence_label="High (92%)",
        severity="High",
        severity_label="High",
        summary="Dark blight lesions seen.",
        immediate_action_plan=["Remove infected leaves.", "Avoid overhead watering."],
        organic_remedies=["Trichoderma viride spray"],
        chemical_remedies=["Mancozeb 75% WP"],
        safety_precautions=["Wear gloves and mask.", "Follow waiting period."],
        preventive_tips=["Ensure spacing.", "Use healthy seedlings."],
        language="mr",
        model_used="gemini-4-hydrogen",
    )


if __name__ == "__main__":
    unittest.main()
