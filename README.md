# KrishiRakshak

**Multilingual AI Crop Doctor, Live APMC Mandi Advisor & Weather Spray Assistant for Indian Farmers**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Cloud%20Run-4285F4?style=for-the-badge&logo=googlecloud&logoColor=white)](https://krishirakshak-988939544879.asia-south1.run.app/)
[![GitHub Repo](https://img.shields.io/badge/GitHub-krishirakshak-181717?style=for-the-badge&logo=github)](https://github.com/OmKangralkar786/krishirakshak)

- **Live Application:** https://krishirakshak-988939544879.asia-south1.run.app/
- **Demo Video:** *(Add your YouTube / Loom link here)*

---

## Problem Statement

Smallholder farmers across India face two major income-threatening challenges:
1. **Delayed Crop Disease & Pest Identification:** Lack of timely agronomy expertise leads to avoidable yield loss and overuse of incorrect pesticides.
2. **Opaque Market Pricing:** Limited access to real-time local APMC mandi prices often forces farmers into distress selling.

Existing digital tools are frequently English-only, text-heavy, and disconnected from local weather conditions.

---

## Solution

**KrishiRakshak** is a voice-first, mobile-friendly AI farming companion designed to put actionable agronomy and market intelligence directly in farmers' hands:

- **AI Crop Doctor (Multimodal Vision):** Upload a photo of an affected leaf, stem, or pest to receive an instant diagnosis, severity level, organic and chemical treatment steps, and preventive guidance.
- **Live APMC Mandi Advisor (Search Grounding):** Query live local mandi prices powered by Gemini with Google Search Grounding, complete with clear **Sell vs. Hold** recommendations.
- **Hyper-Local Weather & Spray Alerts:** Fetches real-time district weather via Open-Meteo and generates actionable pesticide-spraying suitability alerts.
- **Voice-First & Regional Accessibility:** Supports regional voice input and audio read-aloud using the Web Speech API, alongside one-click **WhatsApp Sharing** and **PDF Export** for offline use.
- **Farmer Accounts & Scan History:** Secure account registration and login so farmers can save and revisit past crop diagnoses and market advisories.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **AI & Grounding** | Google Gemini API (`gemini-4-hydrogen` via `google-genai` SDK), Google Search Grounding |
| **Backend** | Python, FastAPI, Uvicorn |
| **Database & Auth** | SQLite, PyJWT, Argon2 (`pwdlib`) |
| **Frontend** | HTML5, Tailwind CSS, Vanilla JavaScript, Web Speech API |
| **Weather Data** | Open-Meteo API |
| **Deployment** | Docker, Google Cloud Run (`asia-south1`), Google Cloud Build CI/CD |

---

## Getting Started (Local Setup)

### 1. Clone the Repository
```bash
git clone https://github.com/OmKangralkar786/krishirakshak.git
cd krishirakshak
```

### 2. Install Dependencies
```bash
python -m venv .venv
# Windows (PowerShell)
.venv\Scripts\Activate.ps1
# macOS / Linux
source .venv/bin/activate

pip install -r requirements.txt
```

### 3. Configure Environment Variables
Create a `.env` file in the root directory:
```env
GEMINI_API_KEY=your_google_ai_studio_api_key
GEMINI_MODEL=gemini-4-hydrogen
JWT_SECRET_KEY=your_random_64_char_secret_key
```

### 4. Run the Application
```bash
uvicorn main:app --reload --port 8000
```
Open `http://localhost:8000` in your browser.

---

## Deployment (Docker & Google Cloud Run)

KrishiRakshak is containerized with a `Dockerfile` and deployed on **Google Cloud Run** (`asia-south1`) with continuous deployment via **Cloud Build**.

To deploy manually using the Google Cloud CLI:
```bash
gcloud run deploy krishirakshak \
  --source . \
  --region asia-south1 \
  --allow-unauthenticated \
  --set-env-vars GEMINI_API_KEY="YOUR_KEY",GEMINI_MODEL="gemini-4-hydrogen",JWT_SECRET_KEY="YOUR_SECRET"
```

---

## License

This project was built for hackathon submission and educational/social-impact purposes.