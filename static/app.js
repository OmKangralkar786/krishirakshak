(() => {
  "use strict";

  const I18N = {
    en: {
      appTitle: "KrishiRakshak",
      appSubtitle: "Hyper-Local Crop Doctor & Live APMC Mandi Advisor",
      languageLabel: "Language:",
      missingKeyTitle: "GEMINI_API_KEY is not configured on the server",
      missingKeyDesc:
        "Set GEMINI_API_KEY in your server environment variables and restart to enable live Crop Vision diagnosis and Google Search-grounded Mandi prices.",
      demoTitle: "One-Click Demo Scenarios",
      demoSubtitle: "Test live Gemini Vision & Search Grounding instantly",
      demo1Title: "Kolar Tomato Blight + Mandi",
      demo1Desc: "Vision leaf check + live Kolar APMC rate",
      demo2Title: "Nashik Onion Mandi",
      demo2Desc: "Live Lasalgaon / Nashik APMC & sell advice",
      demo3Title: "Davangere Maize Pest",
      demo3Desc: "Fall Armyworm whorl damage diagnosis",
      tabDoctor: "Crop Doctor",
      tabMandi: "Mandi Advisor",
      doctorHeading: "Upload or Capture Crop Leaf Photo",
      doctorSubheading:
        "Take a sharp daylight photo of the affected leaf, stem, or pest for instant ICAR-style treatment guidance.",
      uploadPrompt: "Drag & drop a leaf photo here, or choose below",
      uploadFormats: "Supports JPG, PNG, WebP (max 10 MB)",
      btnUploadPhoto: "Choose Photo",
      btnTakePhoto: "Open Camera",
      btnChangePhoto: "Change",
      btnClearPhoto: "Clear",
      cropHintLabel: "Crop Name (Optional)",
      cropHintPlaceholder: "e.g., Tomato, Paddy, Cotton, Maize",
      symptomsLabel: "Symptoms / Field Notes (Optional)",
      symptomsPlaceholder: "e.g., Brown spots after rain, curling leaves",
      btnDiagnose: "Analyze Crop Photo",
      loadingDoctor: "Examining leaf symptoms & preparing regional treatment plan...",
      mandiHeading: "Live APMC / e-NAM Mandi Price & Sell Advisor",
      mandiSubheading:
        "Powered by real-time Google Search Grounding to fetch current mandi quintal rates, nearby markets, and sell-or-hold guidance.",
      mandiCropLabel: "Crop / Commodity *",
      mandiCropPlaceholder: "e.g., Tomato, Onion, Ragi, Cotton, Rice",
      mandiLocationLabel: "District / State *",
      mandiLocationPlaceholder: "e.g., Kolar, Karnataka or Nashik, Maharashtra",
      btnCheckMandi: "Fetch Live Mandi Rates & Advice",
      btnCheckMandiShort: "Check Rates",
      loadingMandi: "Searching live APMC & e-NAM mandi arrivals via Google Search...",
      footerNote:
        "KrishiRakshak — Advisory aid for Indian farmers. Always follow agri-input label instructions and consult your nearest KVK or APMC desk for critical decisions.",
      listenBtn: "Listen",
      stopBtn: "Stop Audio",
      listenFullBtn: "Listen in Regional Language",
      errSelectImage: "Please select or capture a crop photo (JPG, PNG, or WebP) first.",
      errInvalidImageType: "Only JPG, PNG, or WebP images are supported.",
      errImageTooLarge: "Image size exceeds 10 MB. Please choose a smaller photo.",
      errMandiInputs: "Please enter both Crop name and District / State.",
      errSpeechUnsupported:
        "Voice read-aloud is not supported on this browser or no local voice pack is installed.",
      secDiagnosisOverview: "Identified Crop & Condition",
      confidenceLabel: "Confidence",
      severityLabel: "Severity",
      secImmediatePlan: "Immediate Action Plan",
      secRemedies: "Organic & Chemical Remedies",
      remedyTabBoth: "Both",
      remedyTabOrganic: "Organic",
      remedyTabChemical: "Chemical",
      organicTitle: "Organic / Bio Remedies (Village & KVK)",
      chemicalTitle: "Chemical Agri-Store Remedies",
      safetyTitle: "Safety Precautions",
      secPreventive: "Preventive Tips (Next Crop Cycle)",
      checkCropMandiBtn: "Check Live Mandi Price for this Crop",
      secMandiRates: "APMC Mandi Price Snapshot",
      minPriceLabel: "Min Price / Quintal",
      modalPriceLabel: "Modal Price / Quintal",
      maxPriceLabel: "Max Price / Quintal",
      trendLabel: "Market Trend",
      secSellAdvisor: "Sell vs. Hold Recommendation",
      driversTitle: "Key Market Drivers",
      secNearbyMandis: "Nearby Mandi Comparison",
      colMandi: "Mandi / APMC",
      colMin: "Min",
      colModal: "Modal",
      colMax: "Max",
      colArrival: "Arrivals & Trend",
      secSources: "Verified Search Grounding Citations",
      noSourcesNote:
        "No external citation links were returned for this query; verify locally at your APMC board.",
      searchQueriesLabel: "Grounded search queries:",
      mandiReadyToast: "Kolar Tomato Mandi rates are also ready in Mandi Advisor!",
      btnLoginRegister: "Login / Register",
      btnLogout: "Logout",
      tabHistory: "My History",
      historyHeading: "My Saved Scans & Mandi History",
      historySubheading:
        "Your crop disease diagnoses and APMC mandi checks are saved automatically whenever you are logged in.",
      btnRefresh: "Refresh",
      authModalTitle: "Farmer Account",
      authModalSubtitle: "Save crop diagnoses, mandi checks & preferred district",
      authTabLogin: "Login",
      authTabRegister: "Register",
      fieldIdentifier: "Phone Number or Email *",
      fieldIdentifierPlaceholder: "e.g., 9876543210 or ramesh@farm.in",
      fieldPassword: "Password *",
      fieldPasswordPlaceholder: "Enter password",
      btnSubmitLogin: "Login",
      fieldFullName: "Full Name *",
      fieldFullNamePlaceholder: "e.g., Ramesh Gowda",
      fieldDistrict: "District *",
      fieldDistrictPlaceholder: "e.g., Kolar, Karnataka",
      fieldPrefLang: "Preferred Language *",
      fieldPasswordMin: "Password (min 6 characters) *",
      fieldPasswordCreatePlaceholder: "Create password",
      btnSubmitRegister: "Create Farmer Account",
      guestModeHint: "Guest Mode remains available anytime without signing in.",
      historyEmptyTitle: "No saved history yet",
      historyEmptyDesc:
        "Analyze a crop leaf photo or check APMC Mandi prices while logged in to save records here.",
      historyTypeDisease: "Disease Scan",
      historyTypeMandi: "Mandi Check",
      btnViewReport: "Open Report",
      welcomeToast: "Signed in! Language and district preferences applied.",
      loggedOutToast: "Logged out. Continuing in Guest Mode.",
      loginHintNoAccount: "Don't have an account?",
      loginHintRegisterLink: "Register here",
      forgotPasswordLink: "Forgot password?",
      btnShowPw: "Show",
      btnHidePw: "Hide",
      fieldSecondaryContact: "Alternate Email or Phone (optional — login with either)",
      fieldSecondaryPlaceholder: "e.g., add email if above is phone (or vice versa)",
      resetPasswordIntro:
        "Verify your registered email/phone and district to set a new password immediately.",
      fieldResetDistrict: "Registered District *",
      fieldNewPassword: "New Password (min 6 characters) *",
      btnSubmitReset: "Reset Password & Login",
      btnBackToLogin: "← Back to Login",
      passwordResetToast: "Password updated! You are now signed in.",
      weatherTitle: "Weather & Spray Advisor",
      weatherChangeDistrict: "Change",
      weatherHumidityShort: "Hum",
      weatherWindShort: "Wind",
      weatherRainShort: "Rain",
      weatherDistrictPlaceholder: "Enter district or town (e.g., Kolar, Nashik, Belagavi)",
      weatherUpdateBtn: "Check Weather",
      btnShareWhatsapp: "WhatsApp",
      btnPrintPdf: "Print / PDF",
      chatFabLabel: "Ask KrishiRakshak",
      chatHeaderTitle: "Ask KrishiRakshak",
      chatHeaderSub: "Voice & text field advisor",
      chatVoiceOn: "Voice On",
      chatVoiceMuted: "Muted",
      chatQuick1: "How much neem oil per liter?",
      chatQuick2: "Is it safe to spray today?",
      chatQuick3: "Tips to store harvest safely?",
      chatListeningStatus: "Listening... Speak in your selected language",
      chatInputPlaceholder: "Ask or tap mic to speak...",
      chatWelcomeMsg:
        "Namaste! Tap the microphone or type any follow-up question on dosage, spraying time, pests, or mandi storage.",
      errVoiceRecUnsupported:
        "Voice microphone input requires Chrome or Edge. You can type your question below.",
      kccCallLabel: "Kisan Call Centre (Toll-Free): 1800-180-1551",
      kccHoursBadge: "6:00 AM – 10:00 PM • 22 Indian Languages",
    },
    kn: {
      appTitle: "ಕೃಷಿರಕ್ಷಕ್",
      appSubtitle: "ಸ್ಥಳೀಯ ಬೆಳೆ ರೋಗ ಸಲಹೆಗಾರ ಮತ್ತು ನೇರ APMC ಮಂಡಿ ದರ",
      languageLabel: "ಭಾಷೆ:",
      missingKeyTitle: "ಸರ್ವರ್‌ನಲ್ಲಿ GEMINI_API_KEY ಸೆಟ್ ಆಗಿಲ್ಲ",
      missingKeyDesc:
        "ಲೈವ್ ಬೆಳೆ ರೋಗ ಪರೀಕ್ಷೆ ಮತ್ತು ಮಂಡಿ ದರ ಸಲಹೆಗಾಗಿ ಸರ್ವರ್ ಎನ್ವಿರಾನ್‌ಮೆಂಟ್‌ನಲ್ಲಿ GEMINI_API_KEY ಸೇರಿಸಿ ಮರುಪ್ರಾರಂಭಿಸಿ.",
      demoTitle: "ಒಂದು ಕ್ಲಿಕ್ ಡೆಮೊ ಪರೀಕ್ಷೆಗಳು",
      demoSubtitle: "ಲೈವ್ AI ಬೆಳೆ ಪರೀಕ್ಷೆ ಮತ್ತು ಮಂಡಿ ದರವನ್ನು ತಕ್ಷಣ ಪರೀಕ್ಷಿಸಿ",
      demo1Title: "ಕೋಲಾರ ಟೊಮೆಟೊ ಅಂಗಮಾರಿ + ಮಂಡಿ",
      demo1Desc: "ಎಲೆ ರೋಗ ಪರೀಕ್ಷೆ + ಕೋಲಾರ APMC ದರ",
      demo2Title: "ನಾಸಿಕ್ ಈರುಳ್ಳಿ ಮಂಡಿ ದರ",
      demo2Desc: "ಲಸಲ್‌ಗಾಂವ್ / ನಾಸಿಕ್ ದರ ಮತ್ತು ಮಾರಾಟ ಸಲಹೆ",
      demo3Title: "ದಾವಣಗೆರೆ ಮೆಕ್ಕೆಜೋಳ ಕೀಟ ಪರೀಕ್ಷೆ",
      demo3Desc: "ಸೈನಿಕ ಹುಳು (Fall Armyworm) ಹಾನಿ ಪತ್ತೆ",
      tabDoctor: "ಬೆಳೆ ವೈದ್ಯ",
      tabMandi: "ಮಂಡಿ ಸಲಹೆಗಾರ",
      doctorHeading: "ಬೆಳೆ ಎಲೆಯ ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ಅಥವಾ ತೆಗೆಯಿರಿ",
      doctorSubheading:
        "ಹಗಲು ಬೆಳಕಿನಲ್ಲಿ ರೋಗ ಪೀಡಿತ ಎಲೆ ಅಥವಾ ಕೀಟದ ಸ್ಪಷ್ಟ ಫೋಟೋ ತೆಗೆದು ತಕ್ಷಣದ ಪರಿಹಾರ ಪಡೆಯಿರಿ.",
      uploadPrompt: "ಫೋಟೋವನ್ನು ಇಲ್ಲಿ ಎಳೆದು ಬಿಡಿ ಅಥವಾ ಕೆಳಗೆ ಆಯ್ಕೆ ಮಾಡಿ",
      uploadFormats: "JPG, PNG, WebP (ಗರಿಷ್ಠ 10 MB)",
      btnUploadPhoto: "ಫೋಟೋ ಆಯ್ಕೆ ಮಾಡಿ",
      btnTakePhoto: "ಕ್ಯಾಮೆರಾ ತೆರೆಯಿರಿ",
      btnChangePhoto: "ಬದಲಿಸಿ",
      btnClearPhoto: "ತೆಗೆದುಹಾಕಿ",
      cropHintLabel: "ಬೆಳೆಯ ಹೆಸರು (ಐಚ್ಛಿಕ)",
      cropHintPlaceholder: "ಉದಾ: ಟೊಮೆಟೊ, ಭತ್ತ, ಹತ್ತಿ, ಮೆಕ್ಕೆಜೋಳ",
      symptomsLabel: "ಲಕ್ಷಣಗಳು / ಟಿಪ್ಪಣಿ (ಐಚ್ಛಿಕ)",
      symptomsPlaceholder: "ಉದಾ: ಮಳೆಯ ನಂತರ ಎಲೆ ಮೇಲೆ ಕಂದು ಕಲೆಗಳು",
      btnDiagnose: "ಬೆಳೆ ಫೋಟೋ ಪರಿಶೀಲಿಸಿ",
      loadingDoctor: "ಎಲೆಯ ಲಕ್ಷಣಗಳನ್ನು ಪರಿಶೀಲಿಸಿ ಕನ್ನಡದಲ್ಲಿ ಚಿಕಿತ್ಸಾ ಸಲಹೆ ಸಿದ್ಧಪಡಿಸಲಾಗುತ್ತಿದೆ...",
      mandiHeading: "ನೇರ APMC / e-NAM ಮಂಡಿ ಬೆಲೆ ಮತ್ತು ಮಾರಾಟ ಸಲಹೆ",
      mandiSubheading:
        "Google Search ಮೂಲಕ ಇಂದಿನ ಮಂಡಿ ಕ್ವಿಂಟಾಲ್ ದರ, ಹತ್ತಿರದ ಮಾರುಕಟ್ಟೆ ಹೋಲಿಕೆ ಮತ್ತು ಮಾರಾಟ ಸಲಹೆ ಪಡೆಯಿರಿ.",
      mandiCropLabel: "ಬೆಳೆ / ಉತ್ಪನ್ನ *",
      mandiCropPlaceholder: "ಉದಾ: ಟೊಮೆಟೊ, ಈರುಳ್ಳಿ, ರಾಗಿ, ಹತ್ತಿ, ಭತ್ತ",
      mandiLocationLabel: "ಜಿಲ್ಲೆ / ರಾಜ್ಯ *",
      mandiLocationPlaceholder: "ಉದಾ: Kolar, Karnataka ಅಥವಾ Nashik, Maharashtra",
      btnCheckMandi: "ನೇರ ಮಂಡಿ ದರ ಮತ್ತು ಸಲಹೆ ಪಡೆಯಿರಿ",
      btnCheckMandiShort: "ದರ ನೋಡಿ",
      loadingMandi: "Google Search ಮೂಲಕ ಇಂದಿನ APMC ಮತ್ತು e-NAM ದರಗಳನ್ನು ಹುಡುಕಲಾಗುತ್ತಿದೆ...",
      footerNote:
        "ಕೃಷಿರಕ್ಷಕ್ — ರೈತರಿಗೆ ಸಹಾಯಕ ಮಾಹಿತಿ. ರಾಸಾಯನಿಕ ಸಿಂಪಡಣೆಗೆ ಮುನ್ನ ಲೇಬಲ್ ಸೂಚನೆ ಓದಿ ಹಾಗೂ ಹತ್ತಿರದ KVK ಸಲಹೆ ಪಡೆಯಿರಿ.",
      listenBtn: "ಕೇಳಿ",
      stopBtn: "ನಿಲ್ಲಿಸಿ",
      listenFullBtn: "ಕನ್ನಡದಲ್ಲಿ ಪೂರ್ಣ ಸಲಹೆ ಕೇಳಿ",
      errSelectImage: "ದಯವಿಟ್ಟು ಮೊದಲು ಬೆಳೆ ಫೋಟೋವನ್ನು (JPG, PNG, WebP) ಆಯ್ಕೆ ಮಾಡಿ.",
      errInvalidImageType: "JPG, PNG ಅಥವಾ WebP ಚಿತ್ರಗಳು ಮಾತ್ರ ಬೆಂಬಲಿತವಾಗಿವೆ.",
      errImageTooLarge: "ಚಿತ್ರದ ಗಾತ್ರ 10 MB ಗಿಂತ ಹೆಚ್ಚಿದೆ. ದಯವಿಟ್ಟು ಚಿಕ್ಕ ಫೋಟೋ ಆಯ್ಕೆ ಮಾಡಿ.",
      errMandiInputs: "ದಯವಿಟ್ಟು ಬೆಳೆ ಮತ್ತು ಜಿಲ್ಲೆ/ರಾಜ್ಯ ಎರಡನ್ನೂ ನಮೂದಿಸಿ.",
      errSpeechUnsupported:
        "ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಓದುವ ಸೌಲಭ್ಯ ಲಭ್ಯವಿಲ್ಲ ಅಥವಾ ಕನ್ನಡ ಧ್ವನಿ ಪ್ಯಾಕ್ ಸ್ಥಾಪಿಸಲಾಗಿಲ್ಲ.",
      secDiagnosisOverview: "ಗುರುತಿಸಿದ ಬೆಳೆ ಮತ್ತು ಸಮಸ್ಯೆ",
      confidenceLabel: "ನಿಖರತೆ",
      severityLabel: "ತೀವ್ರತೆ",
      secImmediatePlan: "ತಕ್ಷಣದ ಕ್ರಮದ ಯೋಜನೆ",
      secRemedies: "ಸಾವಯವ ಮತ್ತು ರಾಸಾಯನಿಕ ಪರಿಹಾರಗಳು",
      remedyTabBoth: "ಎರಡೂ",
      remedyTabOrganic: "ಸಾವಯವ",
      remedyTabChemical: "ರಾಸಾಯನಿಕ",
      organicTitle: "ಸಾವಯವ / ಜೈವಿಕ ಪರಿಹಾರಗಳು",
      chemicalTitle: "ಕೃಷಿ ಅಂಗಡಿ ರಾಸಾಯನಿಕ ಔಷಧಗಳು",
      safetyTitle: "ಸುರಕ್ಷತಾ ಮುನ್ನೆಚ್ಚರಿಕೆಗಳು",
      secPreventive: "ಮುಂದಿನ ಬೆಳೆಗೆ ಮುಂಜಾಗ್ರತಾ ಸಲಹೆಗಳು",
      checkCropMandiBtn: "ಈ ಬೆಳೆಯ ನೇರ ಮಂಡಿ ದರ ನೋಡಿ",
      secMandiRates: "APMC ಮಂಡಿ ದರ ಸಾರಾಂಶ",
      minPriceLabel: "ಕನಿಷ್ಠ ದರ / ಕ್ವಿಂಟಾಲ್",
      modalPriceLabel: "ಮಾದರಿ ದರ / ಕ್ವಿಂಟಾಲ್",
      maxPriceLabel: "ಗರಿಷ್ಠ ದರ / ಕ್ವಿಂಟಾಲ್",
      trendLabel: "ಮಾರುಕಟ್ಟೆ ಪ್ರವೃತ್ತಿ",
      secSellAdvisor: "ಮಾರಾಟ ಅಥವಾ ಸಂಗ್ರಹಣೆ ಸಲಹೆ",
      driversTitle: "ದರದ ಪ್ರಮುಖ ಕಾರಣಗಳು",
      secNearbyMandis: "ಹತ್ತಿರದ ಮಂಡಿಗಳ ಹೋಲಿಕೆ",
      colMandi: "ಮಂಡಿ / APMC",
      colMin: "ಕನಿಷ್ಠ",
      colModal: "ಮಾದರಿ",
      colMax: "ಗರಿಷ್ಠ",
      colArrival: "ಆವಕ ಮತ್ತು ಪ್ರವೃತ್ತಿ",
      secSources: "ದೃಢೀಕೃತ Search ಮೂಲಗಳು",
      noSourcesNote: "ಈ ಹುಡುಕಾಟಕ್ಕೆ ಲಿಂಕ್‌ಗಳು ಲಭ್ಯವಾಗಿಲ್ಲ; ಹತ್ತಿರದ APMC ಯಲ್ಲಿ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.",
      searchQueriesLabel: "ಬಳಸಿದ ಹುಡುಕಾಟ ಪದಗಳು:",
      mandiReadyToast: "ಕೋಲಾರ ಟೊಮೆಟೊ ಮಂಡಿ ದರಗಳು ಮಂಡಿ ಸಲಹೆಗಾರ ಟ್ಯಾಬ್‌ನಲ್ಲಿ ಸಿದ್ಧವಾಗಿವೆ!",
      btnLoginRegister: "ಲಾಗಿನ್ / ನೋಂದಣಿ",
      btnLogout: "ಲಾಗ್ ಔಟ್",
      tabHistory: "ನನ್ನ ಇತಿಹಾಸ",
      historyHeading: "ನನ್ನ ಉಳಿಸಿದ ಬೆಳೆ ಪರೀಕ್ಷೆ ಮತ್ತು ಮಂಡಿ ಇತಿಹಾಸ",
      historySubheading:
        "ನೀವು ಲಾಗಿನ್ ಆಗಿರುವಾಗ ನಿಮ್ಮ ಬೆಳೆ ರೋಗ ತಪಾಸಣೆ ಮತ್ತು APMC ಮಂಡಿ ದರಗಳು ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಉಳಿಸಲ್ಪಡುತ್ತವೆ.",
      btnRefresh: "ರಿಫ್ರೆಶ್",
      authModalTitle: "ರೈತ ಖಾತೆ",
      authModalSubtitle: "ಬೆಳೆ ತಪಾಸಣೆ, ಮಂಡಿ ದರ ಮತ್ತು ನಿಮ್ಮ ಜಿಲ್ಲೆಯನ್ನು ಉಳಿಸಿ",
      authTabLogin: "ಲಾಗಿನ್",
      authTabRegister: "ನೋಂದಣಿ",
      fieldIdentifier: "ಫೋನ್ ಸಂಖ್ಯೆ ಅಥವಾ ಇಮೇಲ್ *",
      fieldIdentifierPlaceholder: "ಉದಾ: 9876543210 ಅಥವಾ ramesh@farm.in",
      fieldPassword: "ಪಾಸ್‌ವರ್ಡ್ *",
      fieldPasswordPlaceholder: "ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ",
      btnSubmitLogin: "ಲಾಗಿನ್ ಮಾಡಿ",
      fieldFullName: "ಪೂರ್ಣ ಹೆಸರು *",
      fieldFullNamePlaceholder: "ಉದಾ: ರಮೇಶ್ ಗೌಡ",
      fieldDistrict: "ಜಿಲ್ಲೆ *",
      fieldDistrictPlaceholder: "ಉದಾ: Kolar, Karnataka",
      fieldPrefLang: "ಆದ್ಯತೆಯ ಭಾಷೆ *",
      fieldPasswordMin: "ಪಾಸ್‌ವರ್ಡ್ (ಕನಿಷ್ಠ 6 ಅಕ್ಷರಗಳು) *",
      fieldPasswordCreatePlaceholder: "ಹೊಸ ಪಾಸ್‌ವರ್ಡ್ ರಚಿಸಿ",
      btnSubmitRegister: "ರೈತ ಖಾತೆ ತೆರೆಯಿರಿ",
      guestModeHint: "ಲಾಗಿನ್ ಆಗದೆಯೇ ಅತಿಥಿ ಮೋಡ್‌ನಲ್ಲಿಯೂ ಬಳಸಬಹುದು.",
      historyEmptyTitle: "ಇನ್ನೂ ಯಾವುದೇ ಉಳಿಸಿದ ಇತಿಹಾಸವಿಲ್ಲ",
      historyEmptyDesc:
        "ಇಲ್ಲಿ ದಾಖಲೆಗಳನ್ನು ಉಳಿಸಲು ಲಾಗಿನ್ ಆಗಿರುವಾಗ ಬೆಳೆ ಫೋಟೋ ಪರಿಶೀಲಿಸಿ ಅಥವಾ ಮಂಡಿ ದರ ನೋಡಿ.",
      historyTypeDisease: "ರೋಗ ಪರೀಕ್ಷೆ",
      historyTypeMandi: "ಮಂಡಿ ದರ",
      btnViewReport: "ವರದಿ ನೋಡಿ",
      welcomeToast: "ಲಾಗಿನ್ ಯಶಸ್ವಿಯಾಗಿದೆ! ನಿಮ್ಮ ಭಾಷೆ ಮತ್ತು ಜಿಲ್ಲೆ ಅನ್ವಯಿಸಲಾಗಿದೆ.",
      loggedOutToast: "ಲಾಗ್ ಔಟ್ ಆಗಿದೆ. ಅತಿಥಿ ಮೋಡ್‌ನಲ್ಲಿ ಮುಂದುವರಿಯಲಾಗುತ್ತಿದೆ.",
      loginHintNoAccount: "ಖಾತೆ ಇಲ್ಲವೇ?",
      loginHintRegisterLink: "ಇಲ್ಲಿ ನೋಂದಾಯಿಸಿ",
      forgotPasswordLink: "ಪಾಸ್‌ವರ್ಡ್ ಮರೆತಿರಾ?",
      btnShowPw: "ತೋರಿಸಿ",
      btnHidePw: "ಮರೆಮಾಡಿ",
      fieldSecondaryContact: "ಪರ್ಯಾಯ ಇಮೇಲ್ ಅಥವಾ ಫೋನ್ (ಐಚ್ಛಿಕ — ಎರಡರಿಂದಲೂ ಲಾಗಿನ್ ಆಗಬಹುದು)",
      fieldSecondaryPlaceholder: "ಉದಾ: ಮೇಲೆ ಫೋನ್ ನಮೂದಿಸಿದ್ದರೆ ಇಲ್ಲಿ ಇಮೇಲ್ ಸೇರಿಸಿ",
      resetPasswordIntro:
        "ಹೊಸ ಪಾಸ್‌ವರ್ಡ್ ಹೊಂದಿಸಲು ನಿಮ್ಮ ನೋಂದಾಯಿತ ಇಮೇಲ್/ಫೋನ್ ಮತ್ತು ಜಿಲ್ಲೆಯನ್ನು ನಮೂದಿಸಿ.",
      fieldResetDistrict: "ನೋಂದಾಯಿತ ಜಿಲ್ಲೆ *",
      fieldNewPassword: "ಹೊಸ ಪಾಸ್‌ವರ್ಡ್ (ಕನಿಷ್ಠ 6 ಅಕ್ಷರಗಳು) *",
      btnSubmitReset: "ಪಾಸ್‌ವರ್ಡ್ ಬದಲಿಸಿ ಮತ್ತು ಲಾಗಿನ್ ಆಗಿ",
      btnBackToLogin: "← ಲಾಗಿನ್‌ಗೆ ಹಿಂತಿರುಗಿ",
      passwordResetToast: "ಪಾಸ್‌ವರ್ಡ್ ನವೀಕರಿಸಲಾಗಿದೆ! ಲಾಗಿನ್ ಯಶಸ್ವಿಯಾಗಿದೆ.",
      weatherTitle: "ಹವಾಮಾನ ಮತ್ತು ಸಿಂಪಡಣೆ ಸಲಹೆ",
      weatherChangeDistrict: "ಬದಲಿಸಿ",
      weatherHumidityShort: "ತೇವಾಂಶ",
      weatherWindShort: "ಗಾಳಿ",
      weatherRainShort: "ಮಳೆ",
      weatherDistrictPlaceholder: "ಜಿಲ್ಲೆ ಅಥವಾ ಊರು ನಮೂದಿಸಿ (ಉದಾ: Kolar, Belagavi)",
      weatherUpdateBtn: "ಹವಾಮಾನ ನೋಡಿ",
      btnShareWhatsapp: "WhatsApp",
      btnPrintPdf: "ಮುದ್ರಿಸಿ / PDF",
      chatFabLabel: "ಕೃಷಿರಕ್ಷಕ್ ಕೇಳಿ",
      chatHeaderTitle: "ಕೃಷಿರಕ್ಷಕ್ ಸಹಾಯಕ",
      chatHeaderSub: "ಧ್ವನಿ ಮತ್ತು ಪಠ್ಯ ಕೃಷಿ ಸಲಹೆಗಾರ",
      chatVoiceOn: "ಧ್ವನಿ ಆನ್",
      chatVoiceMuted: "ಮ್ಯೂಟ್",
      chatQuick1: "ಪ್ರತಿ ಲೀಟರ್ ನೀರಿಗೆ ಎಷ್ಟು ಬೇವಿನ ಎಣ್ಣೆ ಬೆರೆಸಬೇಕು?",
      chatQuick2: "ಇಂದು ಔಷಧಿ ಸಿಂಪಡಿಸಲು ಸೂಕ್ತವೇ?",
      chatQuick3: "ಕೊಯ್ಲು ಮಾಡಿದ ಬೆಳೆಯನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಸಂಗ್ರಹಿಸುವುದು ಹೇಗೆ?",
      chatListeningStatus: "ಆಲಿಸಲಾಗುತ್ತಿದೆ... ಕನ್ನಡದಲ್ಲಿ ಮಾತನಾಡಿ",
      chatInputPlaceholder: "ಪ್ರಶ್ನೆ ಟೈಪ್ ಮಾಡಿ ಅಥವಾ ಮೈಕ್ ಒತ್ತಿ ಮಾತನಾಡಿ...",
      chatWelcomeMsg:
        "ನಮಸ್ಕಾರ! ಔಷಧಿ ಪ್ರಮಾಣ, ಸಿಂಪಡಣೆ ಸಮಯ ಅಥವಾ ಮಂಡಿ ಬಗ್ಗೆ ಮೈಕ್ ಒತ್ತಿ ಅಥವಾ ಟೈಪ್ ಮಾಡಿ ಕೇಳಿ.",
      errVoiceRecUnsupported:
        "ಧ್ವನಿ ಮೈಕ್ Chrome ಅಥವಾ Edge ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ. ದಯವಿಟ್ಟು ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ.",
      kccCallLabel: "ಕಿಸಾನ್ ಕಾಲ್ ಸೆಂಟರ್ (ಉಚಿತ): 1800-180-1551",
      kccHoursBadge: "ಬೆಳಿಗ್ಗೆ 6:00 – ರಾತ್ರಿ 10:00 • 22 ಭಾರತೀಯ ಭಾಷೆಗಳು",
    },
    hi: {
      appTitle: "कृषिरक्षक",
      appSubtitle: "फसल रोग सलाहकार एवं लाइव APMC मंडी भाव गाइड",
      languageLabel: "भाषा:",
      missingKeyTitle: "सर्वर पर GEMINI_API_KEY कॉन्फ़िगर नहीं है",
      missingKeyDesc:
        "लाइव फसल जांच और मंडी भाव के लिए सर्वर एनवायरनमेंट में GEMINI_API_KEY सेट करें और सर्वर रीस्टार्ट करें।",
      demoTitle: "वन-क्लिक डेमो परिदृश्य",
      demoSubtitle: "लाइव AI विज़न और मंडी सर्च ग्राउंडिंग तुरंत परखें",
      demo1Title: "कोलार टमाटर झुलसा रोग + मंडी",
      demo1Desc: "पत्ती रोग जांच + लाइव कोलार APMC भाव",
      demo2Title: "नासिक प्याज मंडी भाव",
      demo2Desc: "लासलगांव / नासिक मंडी भाव व बिक्री सलाह",
      demo3Title: "दावणगेरे मक्का कीट जांच",
      demo3Desc: "फॉल आर्मीवर्म (Fall Armyworm) कीट पहचान",
      tabDoctor: "फसल डॉक्टर",
      tabMandi: "मंडी सलाहकार",
      doctorHeading: "फसल की पत्ती का फ़ोटो अपलोड करें या खींचें",
      doctorSubheading:
        "प्रभावित पत्ती, तने या कीट का दिन की रोशनी में साफ़ फ़ोटो लें और तुरंत उपचार सलाह पाएं।",
      uploadPrompt: "पत्ती का फ़ोटो यहाँ छोड़ें या नीचे से चुनें",
      uploadFormats: "JPG, PNG, WebP समर्थित (अधिकतम 10 MB)",
      btnUploadPhoto: "फ़ोटो चुनें",
      btnTakePhoto: "कैमरा खोलें",
      btnChangePhoto: "बदलें",
      btnClearPhoto: "हटाएं",
      cropHintLabel: "फसल का नाम (वैकल्पिक)",
      cropHintPlaceholder: "जैसे: टमाटर, धान, कपास, मक्का",
      symptomsLabel: "लक्षण / खेत नोट्स (वैकल्पिक)",
      symptomsPlaceholder: "जैसे: बारिश के बाद भूरे धब्बे, मुड़ती पत्तियां",
      btnDiagnose: "फसल फ़ोटो की जांच करें",
      loadingDoctor: "पत्ती के लक्षणों का विश्लेषण और हिंदी में उपचार योजना तैयार हो रही है...",
      mandiHeading: "लाइव APMC / e-NAM मंडी भाव एवं बिक्री सलाहकार",
      mandiSubheading:
        "Google Search Grounding की मदद से ताज़ा क्विंटल मंडी भाव, नज़दीकी मंडी तुलना और बेचें या रोकें सलाह पाएं।",
      mandiCropLabel: "फसल / उपज *",
      mandiCropPlaceholder: "जैसे: टमाटर, प्याज, रागी, कपास, धान",
      mandiLocationLabel: "जिला / राज्य *",
      mandiLocationPlaceholder: "जैसे: Kolar, Karnataka या Nashik, Maharashtra",
      btnCheckMandi: "ताज़ा मंडी भाव और सलाह देखें",
      btnCheckMandiShort: "भाव देखें",
      loadingMandi: "Google Search के माध्यम से लाइव APMC और e-NAM भाव खोजे जा रहे हैं...",
      footerNote:
        "कृषिरक्षक — किसानों के लिए सहायक सलाह। दवा के छिड़काव से पहले लेबल निर्देश पढ़ें और नज़दीकी KVK से परामर्श लें।",
      listenBtn: "सुनें",
      stopBtn: "रोकें",
      listenFullBtn: "पूरी सलाह अपनी भाषा में सुनें",
      errSelectImage: "कृपया पहले फसल का फ़ोटो (JPG, PNG, या WebP) चुनें।",
      errInvalidImageType: "केवल JPG, PNG, या WebP फ़ोटो समर्थित हैं।",
      errImageTooLarge: "फ़ोटो का आकार 10 MB से अधिक है। कृपया छोटा फ़ोटो चुनें।",
      errMandiInputs: "कृपया फसल का नाम और जिला / राज्य दोनों भरें।",
      errSpeechUnsupported: "इस ब्राउज़र में आवाज़ में पढ़ने की सुविधा उपलब्ध नहीं है।",
      secDiagnosisOverview: "पहचानी गई फसल और समस्या",
      confidenceLabel: "सटीकता",
      severityLabel: "गंभीरता",
      secImmediatePlan: "तुरंत करने योग्य कदम",
      secRemedies: "जैविक और रासायनिक उपचार",
      remedyTabBoth: "दोनों",
      remedyTabOrganic: "जैविक",
      remedyTabChemical: "रासायनिक",
      organicTitle: "जैविक / घरेलू कृषि उपाय",
      chemicalTitle: "कृषि सेवा केंद्र रासायनिक दवाएं",
      safetyTitle: "सुरक्षा सावधानियां",
      secPreventive: "अगली फसल के लिए बचाव के उपाय",
      checkCropMandiBtn: "इस फसल का लाइव मंडी भाव देखें",
      secMandiRates: "APMC मंडी भाव सारांश",
      minPriceLabel: "न्यूनतम भाव / क्विंटल",
      modalPriceLabel: "मॉडल भाव / क्विंटल",
      maxPriceLabel: "अधिकतम भाव / क्विंटल",
      trendLabel: "बाज़ार रुझान",
      secSellAdvisor: "बेचें या रोकें (Sell vs. Hold) सलाह",
      driversTitle: "बाज़ार के प्रमुख कारण",
      secNearbyMandis: "नज़दीकी मंडियों की तुलना",
      colMandi: "मंडी / APMC",
      colMin: "न्यूनतम",
      colModal: "मॉडल",
      colMax: "अधिकतम",
      colArrival: "आवक व रुझान",
      secSources: "सत्यापित Search स्रोत",
      noSourcesNote: "इस खोज के लिए बाहरी लिंक उपलब्ध नहीं हैं; कृपया स्थानीय APMC बोर्ड पर जांचें।",
      searchQueriesLabel: "प्रयुक्त खोज शब्द:",
      mandiReadyToast: "कोलार टमाटर मंडी के ताज़ा भाव मंडी सलाहकार टैब में तैयार हैं!",
      btnLoginRegister: "लॉगिन / रजिस्टर",
      btnLogout: "लॉगआउट",
      tabHistory: "मेरा इतिहास",
      historyHeading: "मेरी सहेजी गई फसल जांच और मंडी इतिहास",
      historySubheading:
        "लॉगिन रहने पर आपकी सभी फसल जांच और APMC मंडी भाव अपने आप सुरक्षित हो जाते हैं।",
      btnRefresh: "रीफ़्रेश",
      authModalTitle: "किसान खाता",
      authModalSubtitle: "फसल जांच, मंडी भाव और अपना जिला सहेजें",
      authTabLogin: "लॉगिन",
      authTabRegister: "नया खाता",
      fieldIdentifier: "फ़ोन नंबर या ईमेल *",
      fieldIdentifierPlaceholder: "उदा: 9876543210 या ramesh@farm.in",
      fieldPassword: "पासवर्ड *",
      fieldPasswordPlaceholder: "पासवर्ड दर्ज करें",
      btnSubmitLogin: "लॉगिन करें",
      fieldFullName: "पूरा नाम *",
      fieldFullNamePlaceholder: "उदा: रमेश गौड़ा",
      fieldDistrict: "जिला *",
      fieldDistrictPlaceholder: "उदा: Kolar, Karnataka",
      fieldPrefLang: "पसंदीदा भाषा *",
      fieldPasswordMin: "पासवर्ड (कम से कम 6 अक्षर) *",
      fieldPasswordCreatePlaceholder: "पासवर्ड बनाएं",
      btnSubmitRegister: "किसान खाता बनाएं",
      guestModeHint: "बिना लॉगिन के भी गेस्ट मोड में ऐप का उपयोग कर सकते हैं।",
      historyEmptyTitle: "अभी कोई इतिहास सहेजा नहीं गया है",
      historyEmptyDesc: "रिकॉर्ड सहेजने के लिए लॉगिन करके फसल फ़ोटो जांचें या मंडी भाव देखें।",
      historyTypeDisease: "फसल जांच",
      historyTypeMandi: "मंडी भाव",
      btnViewReport: "रिपोर्ट खोलें",
      welcomeToast: "लॉगिन सफल! आपकी भाषा और जिला लागू कर दिए गए हैं।",
      loggedOutToast: "लॉगआउट हो गया। गेस्ट मोड जारी है।",
      loginHintNoAccount: "खाता नहीं है?",
      loginHintRegisterLink: "यहाँ रजिस्टर करें",
      forgotPasswordLink: "पासवर्ड भूल गए?",
      btnShowPw: "दिखाएं",
      btnHidePw: "छिपाएं",
      fieldSecondaryContact: "वैकल्पिक ईमेल या फ़ोन (दोनों से लॉगिन संभव)",
      fieldSecondaryPlaceholder: "उदा: ऊपर फ़ोन है तो यहाँ ईमेल लिखें",
      resetPasswordIntro:
        "नया पासवर्ड सेट करने के लिए अपना पंजीकृत ईमेल/फ़ोन और जिला दर्ज करें।",
      fieldResetDistrict: "पंजीकृत जिला *",
      fieldNewPassword: "नया पासवर्ड (कम से कम 6 अक्षर) *",
      btnSubmitReset: "पासवर्ड रीसेट करें और लॉगिन करें",
      btnBackToLogin: "← लॉगिन पर वापस जाएं",
      passwordResetToast: "पासवर्ड बदल दिया गया है! आप लॉगिन हो गए हैं।",
      weatherTitle: "मौसम व छिड़काव सलाहकार",
      weatherChangeDistrict: "बदलें",
      weatherHumidityShort: "नमी",
      weatherWindShort: "हवा",
      weatherRainShort: "बारिश",
      weatherDistrictPlaceholder: "जिला या शहर लिखें (जैसे: Kolar, Nashik)",
      weatherUpdateBtn: "मौसम देखें",
      btnShareWhatsapp: "WhatsApp",
      btnPrintPdf: "प्रिंट / PDF",
      chatFabLabel: "कृषिरक्षक से पूछें",
      chatHeaderTitle: "कृषिरक्षक सहायक",
      chatHeaderSub: "आवाज़ व चैट कृषि सलाहकार",
      chatVoiceOn: "आवाज़ चालू",
      chatVoiceMuted: "म्यूट",
      chatQuick1: "प्रति लीटर पानी में कितना नीम तेल मिलाएं?",
      chatQuick2: "क्या आज छिड़काव करना सुरक्षित है?",
      chatQuick3: "उपज को सुरक्षित भंडारण कैसे करें?",
      chatListeningStatus: "सुन रहे हैं... अपनी भाषा में बोलें",
      chatInputPlaceholder: "सवाल लिखें या माइक दबाकर बोलें...",
      chatWelcomeMsg:
        "नमस्ते! दवा की मात्रा, छिड़काव का समय या मंडी भंडारण पर माइक दबाकर या लिखकर सवाल पूछें।",
      errVoiceRecUnsupported:
        "माइक इनपुट Chrome या Edge में उपलब्ध है। कृपया नीचे अपना सवाल टाइप करें।",
      kccCallLabel: "किसान कॉल सेंटर (टोल-फ्री): 1800-180-1551",
      kccHoursBadge: "सुबह 6:00 – रात 10:00 • 22 भारतीय भाषाएं",
    },
    mr: {
      appTitle: "कृषिरक्षक",
      appSubtitle: "पीक रोग सल्लागार आणि थेट APMC बाजारभाव मार्गदर्शक",
      languageLabel: "भाषा:",
      missingKeyTitle: "सर्व्हरवर GEMINI_API_KEY सेट केलेला नाही",
      missingKeyDesc:
        "थेट पीक निदान आणि बाजारभाव पाहण्यासाठी सर्व्हर एन्व्हायर्नमेंटमध्ये GEMINI_API_KEY सेट करून रीस्टार्ट करा.",
      demoTitle: "वन-क्लिक डेमो चाचण्या",
      demoSubtitle: "थेट AI व्हिजन आणि मंडी सर्च ग्राउंडिंग लगेच तपासा",
      demo1Title: "कोलार टोमॅटो करपा + बाजारभाव",
      demo1Desc: "पानावरील रोग निदान + कोलार APMC भाव",
      demo2Title: "नाशिक कांदा बाजारभाव",
      demo2Desc: "लासलगाव / नाशिक APMC दर आणि विक्री सल्ला",
      demo3Title: "दावणगेरे मका कीड तपासणी",
      demo3Desc: "लष्करी अळी (Fall Armyworm) प्रादुर्भाव निदान",
      tabDoctor: "पीक डॉक्टर",
      tabMandi: "बाजारभाव सल्लागार",
      doctorHeading: "पिकाच्या पानाचा फोटो अपलोड करा किंवा काढा",
      doctorSubheading:
        "रोगाने बाधित पान, खोड किंवा किडीचा दिवसाच्या प्रकाशात स्पष्ट फोटो घ्या आणि त्वरित उपाय मिळवा.",
      uploadPrompt: "पानाचा फोटो येथे टाका किंवा खालून निवडा",
      uploadFormats: "JPG, PNG, WebP समर्थित (कमाल 10 MB)",
      btnUploadPhoto: "फोटो निवडा",
      btnTakePhoto: "कॅमेरा उघडा",
      btnChangePhoto: "बदला",
      btnClearPhoto: "काढून टाका",
      cropHintLabel: "पिकाचे नाव (ऐच्छिक)",
      cropHintPlaceholder: "उदा. टोमॅटो, भात, कापूस, मका",
      symptomsLabel: "लक्षणे / शेतातील नोंदी (ऐच्छिक)",
      symptomsPlaceholder: "उदा. पावसानंतर तपकिरी ठिपके, पाने वळणे",
      btnDiagnose: "पीक फोटो तपासा",
      loadingDoctor: "पानावरील लक्षणे तपासून मराठीत उपचार सल्ला तयार होत आहे...",
      mandiHeading: "थेट APMC / e-NAM बाजारभाव आणि विक्री सल्लागार",
      mandiSubheading:
        "Google Search द्वारे चालू क्विंटल बाजारभाव, जवळच्या बाजार समित्यांची तुलना आणि विक्री सल्ला मिळवा.",
      mandiCropLabel: "पीक / शेतमाल *",
      mandiCropPlaceholder: "उदा. टोमॅटो, कांदा, नाचणी, कापूस, भात",
      mandiLocationLabel: "जिल्हा / राज्य *",
      mandiLocationPlaceholder: "उदा. Nashik, Maharashtra किंवा Kolar, Karnataka",
      btnCheckMandi: "थेट बाजारभाव आणि सल्ला पहा",
      btnCheckMandiShort: "दर पहा",
      loadingMandi: "Google Search द्वारे ताजे APMC व e-NAM बाजारभाव शोधले जात आहेत...",
      footerNote:
        "कृषिरक्षक — शेतकऱ्यांसाठी मार्गदर्शक माहिती. फवारणीपूर्वी औषधावरील सूचना वाचा व जवळच्या KVK शी संपर्क साधा.",
      listenBtn: "ऐका",
      stopBtn: "थांबवा",
      listenFullBtn: "संपूर्ण सल्ला मराठीत ऐका",
      errSelectImage: "कृपया आधी पिकाचा फोटो (JPG, PNG किंवा WebP) निवडा.",
      errInvalidImageType: "फक्त JPG, PNG किंवा WebP फोटो चालतात.",
      errImageTooLarge: "फोटोची साईज 10 MB पेक्षा जास्त आहे. लहान फोटो निवडा.",
      errMandiInputs: "कृपया पिकाचे नाव आणि जिल्हा / राज्य दोन्ही भरा.",
      errSpeechUnsupported: "या ब्राउझरमध्ये आवाज वाचून दाखवण्याची सोय उपलब्ध नाही.",
      secDiagnosisOverview: "ओळखलेले पीक आणि समस्या",
      confidenceLabel: "अचूकता",
      severityLabel: "तीव्रता",
      secImmediatePlan: "तातडीची कृती योजना",
      secRemedies: "सेंद्रिय आणि रासायनिक उपाय",
      remedyTabBoth: "दोन्ही",
      remedyTabOrganic: "सेंद्रिय",
      remedyTabChemical: "रासायनिक",
      organicTitle: "सेंद्रिय / जैविक उपाय",
      chemicalTitle: "कृषी सेवा केंद्र रासायनिक औषधे",
      safetyTitle: "फवारणी सुरक्षा काळजी",
      secPreventive: "पुढील हंगामासाठी प्रतिबंधक उपाय",
      checkCropMandiBtn: "या पिकाचा थेट बाजारभाव पहा",
      secMandiRates: "APMC बाजारभाव आढावा",
      minPriceLabel: "किमान दर / क्विंटल",
      modalPriceLabel: "सरासरी (Modal) दर / क्विंटल",
      maxPriceLabel: "कमाल दर / क्विंटल",
      trendLabel: "बाजार कल",
      secSellAdvisor: "विकावे की थांबावे सल्ला",
      driversTitle: "दराबद्दलची प्रमुख कारणे",
      secNearbyMandis: "जवळच्या बाजार समित्यांची तुलना",
      colMandi: "बाजार समिती",
      colMin: "किमान",
      colModal: "सरासरी",
      colMax: "कमाल",
      colArrival: "आवक व कल",
      secSources: "पडताळलेले Search स्रोत",
      noSourcesNote: "या शोधासाठी बाह्य दुवे उपलब्ध नाहीत; स्थानिक APMC फलकावर खात्री करा.",
      searchQueriesLabel: "वापरलेले शोध शब्द:",
      mandiReadyToast: "कोलार टोमॅटो बाजारभाव बाजारभाव सल्लागार टॅबमध्ये तयार आहेत!",
      btnLoginRegister: "लॉगिन / नोंदणी",
      btnLogout: "लॉगआउट",
      tabHistory: "माझा इतिहास",
      historyHeading: "माझे जतन केलेले पीक निदान व बाजारभाव",
      historySubheading:
        "तुम्ही लॉगिन असताना केलेली पीक तपासणी आणि APMC बाजारभाव आपोआप जतन होतात.",
      btnRefresh: "रिफ्रेश",
      authModalTitle: "शेतकरी खाते",
      authModalSubtitle: "पीक निदान, बाजारभाव व तुमचा जिल्हा जतन करा",
      authTabLogin: "लॉगिन",
      authTabRegister: "नोंदणी",
      fieldIdentifier: "फोन नंबर किंवा ईमेल *",
      fieldIdentifierPlaceholder: "उदा: 9876543210 किंवा ramesh@farm.in",
      fieldPassword: "पासवर्ड *",
      fieldPasswordPlaceholder: "पासवर्ड टाका",
      btnSubmitLogin: "लॉगिन करा",
      fieldFullName: "पूर्ण नाव *",
      fieldFullNamePlaceholder: "उदा: रमेश पाटील",
      fieldDistrict: "जिल्हा *",
      fieldDistrictPlaceholder: "उदा: Nashik, Maharashtra",
      fieldPrefLang: "पसंतीची भाषा *",
      fieldPasswordMin: "पासवर्ड (किमान 6 अक्षरे) *",
      fieldPasswordCreatePlaceholder: "पासवर्ड तयार करा",
      btnSubmitRegister: "शेतकरी खाते तयार करा",
      guestModeHint: "लॉगिन न करताही गेस्ट मोडमध्ये वापरता येते.",
      historyEmptyTitle: "अजून कोणताही इतिहास जतन केलेला नाही",
      historyEmptyDesc: "नोंदी जतन करण्यासाठी लॉगिन करून पीक फोटो तपासा किंवा बाजारभाव पहा.",
      historyTypeDisease: "पीक निदान",
      historyTypeMandi: "बाजारभाव",
      btnViewReport: "अहवाल पहा",
      welcomeToast: "लॉगिन यशस्वी! तुमची भाषा आणि जिल्हा लागू केले आहेत.",
      loggedOutToast: "लॉगआउट झाले. गेस्ट मोड सुरू आहे.",
      loginHintNoAccount: "खाते नाही का?",
      loginHintRegisterLink: "येथे नोंदणी करा",
      forgotPasswordLink: "पासवर्ड विसरलात?",
      btnShowPw: "दाखवा",
      btnHidePw: "लपवा",
      fieldSecondaryContact: "पर्यायी ईमेल किंवा फोन (ऐच्छिक — दोन्हीने लॉगिन करता येईल)",
      fieldSecondaryPlaceholder: "उदा: वर फोन दिला असल्यास येथे ईमेल द्या",
      resetPasswordIntro:
        "नवीन पासवर्ड सेट करण्यासाठी तुमचा नोंदणीकृत ईमेल/फोन आणि जिल्हा टाका.",
      fieldResetDistrict: "नोंदणीकृत जिल्हा *",
      fieldNewPassword: "नवीन पासवर्ड (किमान 6 अक्षरे) *",
      btnSubmitReset: "पासवर्ड रीसेट करा आणि लॉगिन करा",
      btnBackToLogin: "← लॉगिनकडे परत जा",
      passwordResetToast: "पासवर्ड अपडेट झाला! तुम्ही लॉगिन झाला आहात.",
      weatherTitle: "हवामान व फवारणी सल्लागार",
      weatherChangeDistrict: "बदला",
      weatherHumidityShort: "आर्द्रता",
      weatherWindShort: "वारा",
      weatherRainShort: "पाऊस",
      weatherDistrictPlaceholder: "जिल्हा किंवा गाव टाका (उदा: Nashik, Belagavi)",
      weatherUpdateBtn: "हवामान पहा",
      btnShareWhatsapp: "WhatsApp",
      btnPrintPdf: "प्रिंट / PDF",
      chatFabLabel: "कृषिरक्षकला विचारा",
      chatHeaderTitle: "कृषिरक्षक सहाय्यक",
      chatHeaderSub: "आवाज आणि मजकूर कृषी सल्लागार",
      chatVoiceOn: "आवाज सुरू",
      chatVoiceMuted: "म्यूट",
      chatQuick1: "प्रति लिटर पाण्यात किती कडुनिंब तेल मिसळावे?",
      chatQuick2: "आज फवारणी करणे सुरक्षित आहे का?",
      chatQuick3: "काढणी केलेला माल सुरक्षित कसा साठवावा?",
      chatListeningStatus: "ऐकत आहे... मराठीत बोला",
      chatInputPlaceholder: "प्रश्न लिहा किंवा माइक दाबून बोला...",
      chatWelcomeMsg:
        "नमस्कार! औषधाचे प्रमाण, फवारणीची वेळ किंवा बाजारभावाबद्दल माइक दाबून किंवा टाइप करून विचारा.",
      errVoiceRecUnsupported:
        "माइक सुविधा Chrome किंवा Edge मध्ये चालते. कृपया खाली आपला प्रश्न टाइप करा.",
      kccCallLabel: "किसान कॉल सेंटर (टोल-फ्री): 1800-180-1551",
      kccHoursBadge: "सकाळी 6:00 – रात्री 10:00 • 22 भारतीय भाषा",
    },
    ta: {
      appTitle: "கிருஷிரக்ஷக்",
      appSubtitle: "உள்ளூர் பயிர் நோய் மருத்துவர் & நேரடி APMC சந்தை ஆலோசகர்",
      languageLabel: "மொழி:",
      missingKeyTitle: "சர்வரில் GEMINI_API_KEY அமைக்கப்படவில்லை",
      missingKeyDesc:
        "நேரடி பயிர் நோய் கண்டறிதல் மற்றும் மண்டி விலை ஆலோசனையைப் பெற சர்வரில் GEMINI_API_KEY அமைத்து மீண்டும் தொடங்கவும்.",
      demoTitle: "ஒரு-கிளிக் டெமோ காட்சிகள்",
      demoSubtitle: "நேரடி AI பார்வை மற்றும் கூகுள் தேடல் விலையை உடனே சோதிக்கவும்",
      demo1Title: "கோலார் தக்காளி கருகல் + மண்டி",
      demo1Desc: "இலை நோய் ஆய்வு + கோலார் APMC விலை",
      demo2Title: "நாசிக் வெங்காய மண்டி விலை",
      demo2Desc: "லாசல்காவ் / நாசிக் விலை & விற்பனை ஆலோசனை",
      demo3Title: "தாவண்கரே மக்காச்சோள பூச்சி ஆய்வு",
      demo3Desc: "படைப்புழு (Fall Armyworm) பாதிப்பு கண்டறிதல்",
      tabDoctor: "பயிர் மருத்துவர்",
      tabMandi: "மண்டி ஆலோசகர்",
      doctorHeading: "பயிர் இலை புகைப்படத்தை பதிவேற்றவும் அல்லது எடுக்கவும்",
      doctorSubheading:
        "பாதிக்கப்பட்ட இலை, தண்டு அல்லது பூச்சியின் தெளிவான பகல்நேர புகைப்படத்தை எடுத்து உடனடி தீர்வைப் பெறுங்கள்.",
      uploadPrompt: "இலை புகைப்படத்தை இங்கே இழுத்து விடவும் அல்லது கீழே தேர்வு செய்யவும்",
      uploadFormats: "JPG, PNG, WebP (அதிகபட்சம் 10 MB)",
      btnUploadPhoto: "புகைப்படம் தேர்வு செய்",
      btnTakePhoto: "கேமராவைத் திற",
      btnChangePhoto: "மாற்று",
      btnClearPhoto: "நீக்கு",
      cropHintLabel: "பயிர் பெயர் (விருப்பத்தேர்வு)",
      cropHintPlaceholder: "எ.கா: தக்காளி, நெல், பருத்தி, மக்காச்சோளம்",
      symptomsLabel: "அறிகுறிகள் / குறிப்புகள் (விருப்பத்தேர்வு)",
      symptomsPlaceholder: "எ.கா: மழைக்குப் பின் பழுப்பு புள்ளிகள், சுருண்ட இலைகள்",
      btnDiagnose: "பயிர் புகைப்படத்தை ஆய்வு செய்",
      loadingDoctor: "இலை அறிகுறிகளை ஆராய்ந்து தமிழில் சிகிச்சைத் திட்டம் தயாராகிறது...",
      mandiHeading: "நேரடி APMC / e-NAM மண்டி விலை & விற்பனை ஆலோசகர்",
      mandiSubheading:
        "Google Search மூலம் தற்போதைய குவிண்டால் மண்டி விலை, அருகிலுள்ள சந்தை ஒப்பீடு மற்றும் விற்பனை ஆலோசனையைப் பெறுங்கள்.",
      mandiCropLabel: "பயிர் / விளைபொருள் *",
      mandiCropPlaceholder: "எ.கா: தக்காளி, வெங்காயம், கேழ்வரகு, பருத்தி, நெல்",
      mandiLocationLabel: "மாவட்டம் / மாநிலம் *",
      mandiLocationPlaceholder: "எ.கா: Thanjavur, Tamil Nadu அல்லது Kolar, Karnataka",
      btnCheckMandi: "நேரடி மண்டி விலை & ஆலோசனை பெறுக",
      btnCheckMandiShort: "விலை பார்",
      loadingMandi: "Google Search மூலம் நேரடி APMC மற்றும் e-NAM விலைகள் தேடப்படுகின்றன...",
      footerNote:
        "கிருஷிரக்ஷக் — விவசாயிகளுக்கான வழிகாட்டி. மருந்து தெளிக்கும் முன் லேபிள் வழிமுறைகளைப் படித்து அருகிலுள்ள KVK ஆலோசனையைப் பெறவும்.",
      listenBtn: "கேள்",
      stopBtn: "நிறுத்து",
      listenFullBtn: "முழு ஆலோசனையைத் தமிழில் கேள்",
      errSelectImage: "முதலில் பயிர் புகைப்படத்தை (JPG, PNG, WebP) தேர்வு செய்யவும்.",
      errInvalidImageType: "JPG, PNG அல்லது WebP படங்கள் மட்டுமே அனுமதிக்கப்படும்.",
      errImageTooLarge: "படத்தின் அளவு 10 MB-ஐ விட அதிகமாக உள்ளது.",
      errMandiInputs: "பயிர் பெயர் மற்றும் மாவட்டம் / மாநிலம் இரண்டையும் உள்ளிடவும்.",
      errSpeechUnsupported: "இந்த உலாவியில் குரல் வாசிப்பு வசதி இல்லை.",
      secDiagnosisOverview: "கண்டறியப்பட்ட பயிர் & பாதிப்பு",
      confidenceLabel: "நம்பகத்தன்மை",
      severityLabel: "தீவிரம்",
      secImmediatePlan: "உடனடி செயல் திட்டம்",
      secRemedies: "இயற்கை & இரசாயன தீர்வுகள்",
      remedyTabBoth: "இரண்டும்",
      remedyTabOrganic: "இயற்கை",
      remedyTabChemical: "இரசாயனம்",
      organicTitle: "இயற்கை / உயிரியல் தீர்வுகள்",
      chemicalTitle: "வேளாண் கடை இரசாயன மருந்துகள்",
      safetyTitle: "பாதுகாப்பு முன்னெச்சரிக்கைகள்",
      secPreventive: "அடுத்த சாகுபடிக்கான தடுப்பு குறிப்புகள்",
      checkCropMandiBtn: "இந்தப் பயிரின் நேரடி மண்டி விலையைப் பார்",
      secMandiRates: "APMC மண்டி விலை சுருக்கம்",
      minPriceLabel: "குறைந்தபட்ச விலை / குவிண்டால்",
      modalPriceLabel: "சராசரி (Modal) விலை / குவிண்டால்",
      maxPriceLabel: "அதிகபட்ச விலை / குவிண்டால்",
      trendLabel: "சந்தை போக்கு",
      secSellAdvisor: "விற்கலாமா அல்லது காத்திருக்கலாமா ஆலோசனை",
      driversTitle: "முக்கிய சந்தை காரணிகள்",
      secNearbyMandis: "அருகிலுள்ள மண்டிகள் ஒப்பீடு",
      colMandi: "மண்டி / ஒழுங்குமுறை விற்பனைக்கூடம்",
      colMin: "குறைந்த",
      colModal: "சராசரி",
      colMax: "அதிகபட்ச",
      colArrival: "வரத்து & போக்கு",
      secSources: "சரிபார்க்கப்பட்ட Search ஆதாரங்கள்",
      noSourcesNote:
        "வெளிப்புற இணைப்புகள் கிடைக்கவில்லை; உங்கள் உள்ளூர் APMC பலகையில் சரிபார்க்கவும்.",
      searchQueriesLabel: "பயன்படுத்தப்பட்ட தேடல் சொற்கள்:",
      mandiReadyToast: "கோலார் தக்காளி மண்டி விலை மண்டி ஆலோசகர் பகுதியில் தயாராக உள்ளது!",
      btnLoginRegister: "உள்நுழை / பதிவு",
      btnLogout: "வெளியேறு",
      tabHistory: "என் வரலாறு",
      historyHeading: "எனது சேமித்த பயிர் ஆய்வு & மண்டி வரலாறு",
      historySubheading:
        "நீங்கள் உள்நுழைந்திருக்கும்போது பயிர் நோய் ஆய்வுகள் மற்றும் மண்டி விலைகள் தானாகச் சேமிக்கப்படும்.",
      btnRefresh: "புதுப்பி",
      authModalTitle: "விவசாயி கணக்கு",
      authModalSubtitle: "பயிர் ஆய்வுகள், மண்டி விலைகள் & மாவட்டத்தைச் சேமிக்கவும்",
      authTabLogin: "உள்நுழை",
      authTabRegister: "பதிவு செய்",
      fieldIdentifier: "தொலைபேசி எண் அல்லது மின்னஞ்சல் *",
      fieldIdentifierPlaceholder: "எ.கா: 9876543210 அல்லது ramesh@farm.in",
      fieldPassword: "கடவுச்சொல் *",
      fieldPasswordPlaceholder: "கடவுச்சொல்லை உள்ளிடவும்",
      btnSubmitLogin: "உள்நுழைக",
      fieldFullName: "முழுப் பெயர் *",
      fieldFullNamePlaceholder: "எ.கா: முருகன்",
      fieldDistrict: "மாவட்டம் *",
      fieldDistrictPlaceholder: "எ.கா: Thanjavur, Tamil Nadu",
      fieldPrefLang: "விருப்ப மொழி *",
      fieldPasswordMin: "கடவுச்சொல் (குறைந்தது 6 எழுத்துகள்) *",
      fieldPasswordCreatePlaceholder: "கடவுச்சொல்லை உருவாக்கவும்",
      btnSubmitRegister: "விவசாயி கணக்கை உருவாக்கு",
      guestModeHint: "உள்நுழையாமலும் விருந்தினர் முறையில் பயன்படுத்தலாம்.",
      historyEmptyTitle: "சேமித்த வரலாறு எதுவும் இல்லை",
      historyEmptyDesc:
        "வரலாற்றைச் சேமிக்க உள்நுழைந்து பயிர் புகைப்படம் அல்லது மண்டி விலையைச் சரிபார்க்கவும்.",
      historyTypeDisease: "பயிர் ஆய்வு",
      historyTypeMandi: "மண்டி விலை",
      btnViewReport: "அறிக்கையைத் திற",
      welcomeToast: "உள்நுழைவு வெற்றி! உங்கள் மொழியும் மாவட்டமும் அமைக்கப்பட்டுள்ளன.",
      loggedOutToast: "வெளியேறிவிட்டீர்கள். விருந்தினர் முறை தொடர்கிறது.",
      loginHintNoAccount: "கணக்கு இல்லையா?",
      loginHintRegisterLink: "இங்கே பதிவு செய்க",
      forgotPasswordLink: "கடவுச்சொல் மறந்ததா?",
      btnShowPw: "காட்டு",
      btnHidePw: "மறை",
      fieldSecondaryContact: "மாற்று மின்னஞ்சல் அல்லது தொலைபேசி (விருப்பத்தேர்வு)",
      fieldSecondaryPlaceholder: "எ.கா: மேலே தொலைபேசி எனில் இங்கே மின்னஞ்சல் இடவும்",
      resetPasswordIntro:
        "புதிய கடவுச்சொல்லை அமைக்க பதிவுசெய்த மின்னஞ்சல்/தொலைபேசி மற்றும் மாவட்டத்தை உள்ளிடவும்.",
      fieldResetDistrict: "பதிவுசெய்த மாவட்டம் *",
      fieldNewPassword: "புதிய கடவுச்சொல் (குறைந்தது 6 எழுத்துகள்) *",
      btnSubmitReset: "கடவுச்சொல்லை மாற்றி உள்நுழைக",
      btnBackToLogin: "← உள்நுழைவுக்குத் திரும்பு",
      passwordResetToast: "கடவுச்சொல் மாற்றப்பட்டது! உள்நுழைந்துவிட்டீர்கள்.",
      weatherTitle: "வானிலை & மருந்து தெளிப்பு ஆலோசகர்",
      weatherChangeDistrict: "மாற்று",
      weatherHumidityShort: "ஈரப்பதம்",
      weatherWindShort: "காற்று",
      weatherRainShort: "மழை",
      weatherDistrictPlaceholder: "மாவட்டம் அல்லது ஊரை உள்ளிடவும் (எ.கா: Thanjavur, Kolar)",
      weatherUpdateBtn: "வானிலை பார்",
      btnShareWhatsapp: "WhatsApp",
      btnPrintPdf: "அச்சிடு / PDF",
      chatFabLabel: "கிருஷிரக்ஷக்கைக் கேள்",
      chatHeaderTitle: "கிருஷிரக்ஷக் உதவியாளர்",
      chatHeaderSub: "குரல் & உரை வேளாண் ஆலோசகர்",
      chatVoiceOn: "குரல் ஆன்",
      chatVoiceMuted: "மியூட்",
      chatQuick1: "ஒரு லிட்டர் தண்ணீருக்கு எவ்வளவு வேப்பெண்ணெய் கலக்க வேண்டும்?",
      chatQuick2: "இன்று மருந்து தெளிப்பது பாதுகாப்பானதா?",
      chatQuick3: "அறுவடை செய்த பயிரைப் பாதுகாப்பாக சேமிப்பது எப்படி?",
      chatListeningStatus: "கேட்கிறது... தமிழில் பேசுங்கள்",
      chatInputPlaceholder: "கேள்வியை உள்ளிடவும் அல்லது மைக்கை அழுத்திப் பேசவும்...",
      chatWelcomeMsg:
        "வணக்கம்! மருந்து அளவு, தெளிக்கும் நேரம் அல்லது மண்டி சேமிப்பு குறித்து மைக்கில் பேசியோ தட்டச்சு செய்தோ கேளுங்கள்.",
      errVoiceRecUnsupported:
        "குரல் மைக் Chrome அல்லது Edge உலாவியில் செயல்படும். கீழே தட்டச்சு செய்யவும்.",
      kccCallLabel: "கிசான் கால் சென்டர் (இலவசம்): 1800-180-1551",
      kccHoursBadge: "காலை 6:00 – இரவு 10:00 • 22 இந்திய மொழிகள்",
    },
  };

  // Crisp Lucide-style inline SVG icons
  const ICONS = {
    volume: `<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`,
    wave: `<span class="audio-wave" aria-hidden="true"><span></span><span></span><span></span><span></span></span>`,
    bolt: `<svg class="w-4 h-4 text-emerald-600 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
    flask: `<svg class="w-4 h-4 text-emerald-600 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 2v7.31"/><path d="M14 9.3V1.99"/><path d="M8.5 2h7"/><path d="M14 9.3a6.5 6.5 0 1 1-4 0"/><path d="M5.52 16h12.96"/></svg>`,
    sprout: `<svg class="w-4 h-4 text-emerald-600 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 20h10"/><path d="M10 20c5.5-2.5.8-6.4 3-10"/><path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z"/><path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z"/></svg>`,
    shieldAlert: `<svg class="w-4 h-4 text-rose-600 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg>`,
    shieldCheck: `<svg class="w-4 h-4 text-emerald-600 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
    check: `<svg class="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
    trendUp: `<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>`,
    store: `<svg class="w-4 h-4 text-emerald-700 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"/><path d="M2 7h20"/></svg>`,
    globe: `<svg class="w-3.5 h-3.5 text-emerald-600 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
    external: `<svg class="w-3.5 h-3.5 shrink-0 opacity-70" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>`,
    arrowRight: `<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
    leaf: `<svg class="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>`,
    whatsapp: `<svg class="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21"/><path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1"/></svg>`,
    printer: `<svg class="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect width="12" height="8" x="6" y="14"/></svg>`,
    volumeOff: `<svg class="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>`,
  };

  const BCP47_MAP = {
    en: "en-IN",
    kn: "kn-IN",
    hi: "hi-IN",
    mr: "mr-IN",
    ta: "ta-IN",
  };

  const TOKEN_STORAGE_KEY = "krishirakshak_token";

  const state = {
    lang: localStorage.getItem("krishirakshak_lang") || "en",
    activeTab: "doctor",
    remedyFilter: "both",
    selectedFile: null,
    previewUrl: null,
    activeSpeechId: null,
    speechCancelled: false,
    lastDoctorData: null,
    lastMandiData: null,
    lastMandiQuery: null,
    lastWeatherData: null,
    weatherDistrict: "Bengaluru, Karnataka",
    chatOpen: false,
    chatAutoSpeak: true,
    chatListening: false,
    chatMessages: [],
    voices: [],
    token: localStorage.getItem(TOKEN_STORAGE_KEY) || null,
    user: null,
    historyItems: [],
  };

  if (!I18N[state.lang]) {
    state.lang = "en";
  }

  const els = {
    apiKeyBanner: document.getElementById("apiKeyBanner"),
    globalAlert: document.getElementById("globalAlert"),
    globalAlertIcon: document.getElementById("globalAlertIcon"),
    globalAlertText: document.getElementById("globalAlertText"),
    closeAlertBtn: document.getElementById("closeAlertBtn"),
    toastContainer: document.getElementById("toastContainer"),
    guestAuthBox: document.getElementById("guestAuthBox"),
    userProfileBox: document.getElementById("userProfileBox"),
    headerUserInitials: document.getElementById("headerUserInitials"),
    headerUserName: document.getElementById("headerUserName"),
    headerUserDistrict: document.getElementById("headerUserDistrict"),
    openAuthModalBtn: document.getElementById("openAuthModalBtn"),
    logoutBtn: document.getElementById("logoutBtn"),
    primaryTabNav: document.getElementById("primaryTabNav"),
    tabDoctorBtn: document.getElementById("tabDoctorBtn"),
    tabMandiBtn: document.getElementById("tabMandiBtn"),
    tabHistoryBtn: document.getElementById("tabHistoryBtn"),
    historyCountBadge: document.getElementById("historyCountBadge"),
    mandiReadyDot: document.getElementById("mandiReadyDot"),
    panelDoctor: document.getElementById("panelDoctor"),
    panelMandi: document.getElementById("panelMandi"),
    panelHistory: document.getElementById("panelHistory"),
    historyLoading: document.getElementById("historyLoading"),
    historyList: document.getElementById("historyList"),
    refreshHistoryBtn: document.getElementById("refreshHistoryBtn"),
    authModal: document.getElementById("authModal"),
    closeAuthModalBtn: document.getElementById("closeAuthModalBtn"),
    authTabLoginBtn: document.getElementById("authTabLoginBtn"),
    authTabRegisterBtn: document.getElementById("authTabRegisterBtn"),
    authModalError: document.getElementById("authModalError"),
    loginForm: document.getElementById("loginForm"),
    loginIdentifier: document.getElementById("loginIdentifier"),
    loginPassword: document.getElementById("loginPassword"),
    toggleLoginPwBtn: document.getElementById("toggleLoginPwBtn"),
    forgotPasswordBtn: document.getElementById("forgotPasswordBtn"),
    switchToRegisterBtn: document.getElementById("switchToRegisterBtn"),
    loginSubmitBtn: document.getElementById("loginSubmitBtn"),
    registerForm: document.getElementById("registerForm"),
    regFullName: document.getElementById("regFullName"),
    regIdentifier: document.getElementById("regIdentifier"),
    regSecondaryContact: document.getElementById("regSecondaryContact"),
    regDistrict: document.getElementById("regDistrict"),
    regLanguage: document.getElementById("regLanguage"),
    regPassword: document.getElementById("regPassword"),
    toggleRegPwBtn: document.getElementById("toggleRegPwBtn"),
    registerSubmitBtn: document.getElementById("registerSubmitBtn"),
    resetPasswordForm: document.getElementById("resetPasswordForm"),
    resetIdentifier: document.getElementById("resetIdentifier"),
    resetDistrict: document.getElementById("resetDistrict"),
    resetNewPassword: document.getElementById("resetNewPassword"),
    toggleResetPwBtn: document.getElementById("toggleResetPwBtn"),
    resetSubmitBtn: document.getElementById("resetSubmitBtn"),
    backToLoginBtn: document.getElementById("backToLoginBtn"),
    doctorForm: document.getElementById("doctorForm"),
    dropZone: document.getElementById("dropZone"),
    cropImageInput: document.getElementById("cropImageInput"),
    cropCameraInput: document.getElementById("cropCameraInput"),
    browsePhotoBtn: document.getElementById("browsePhotoBtn"),
    cameraPhotoBtn: document.getElementById("cameraPhotoBtn"),
    changePhotoBtn: document.getElementById("changePhotoBtn"),
    clearPhotoBtn: document.getElementById("clearPhotoBtn"),
    uploadPlaceholder: document.getElementById("uploadPlaceholder"),
    imagePreviewBox: document.getElementById("imagePreviewBox"),
    imagePreview: document.getElementById("imagePreview"),
    imageMetaBadge: document.getElementById("imageMetaBadge"),
    cropHintInput: document.getElementById("cropHintInput"),
    symptomsInput: document.getElementById("symptomsInput"),
    diagnoseSubmitBtn: document.getElementById("diagnoseSubmitBtn"),
    doctorSkeleton: document.getElementById("doctorSkeleton"),
    doctorResults: document.getElementById("doctorResults"),
    mandiForm: document.getElementById("mandiForm"),
    mandiCropInput: document.getElementById("mandiCropInput"),
    mandiLocationInput: document.getElementById("mandiLocationInput"),
    mandiSubmitBtn: document.getElementById("mandiSubmitBtn"),
    mandiSkeleton: document.getElementById("mandiSkeleton"),
    mandiResults: document.getElementById("mandiResults"),
    demoKolarBtn: document.getElementById("demoKolarBtn"),
    demoNashikBtn: document.getElementById("demoNashikBtn"),
    demoDavangereBtn: document.getElementById("demoDavangereBtn"),
    printReportMeta: document.getElementById("printReportMeta"),
    weatherSkeleton: document.getElementById("weatherSkeleton"),
    weatherContent: document.getElementById("weatherContent"),
    weatherLocationLabel: document.getElementById("weatherLocationLabel"),
    weatherVerdictAdvice: document.getElementById("weatherVerdictAdvice"),
    weatherTempVal: document.getElementById("weatherTempVal"),
    weatherHumidityVal: document.getElementById("weatherHumidityVal"),
    weatherWindVal: document.getElementById("weatherWindVal"),
    weatherRainVal: document.getElementById("weatherRainVal"),
    weatherVerdictBadge: document.getElementById("weatherVerdictBadge"),
    weatherVerdictDot: document.getElementById("weatherVerdictDot"),
    weatherVerdictText: document.getElementById("weatherVerdictText"),
    weatherListenSlot: document.getElementById("weatherListenSlot"),
    weatherEditToggleBtn: document.getElementById("weatherEditToggleBtn"),
    weatherForm: document.getElementById("weatherForm"),
    weatherDistrictInput: document.getElementById("weatherDistrictInput"),
    weatherSubmitBtn: document.getElementById("weatherSubmitBtn"),
    chatFabBtn: document.getElementById("chatFabBtn"),
    chatDrawer: document.getElementById("chatDrawer"),
    closeChatDrawerBtn: document.getElementById("closeChatDrawerBtn"),
    chatContextBadge: document.getElementById("chatContextBadge"),
    chatMuteToggleBtn: document.getElementById("chatMuteToggleBtn"),
    chatMuteIcon: document.getElementById("chatMuteIcon"),
    chatMuteLabel: document.getElementById("chatMuteLabel"),
    chatMessagesList: document.getElementById("chatMessagesList"),
    chatListeningBanner: document.getElementById("chatListeningBanner"),
    chatStopMicBtn: document.getElementById("chatStopMicBtn"),
    chatForm: document.getElementById("chatForm"),
    chatMicBtn: document.getElementById("chatMicBtn"),
    chatInput: document.getElementById("chatInput"),
    chatSendBtn: document.getElementById("chatSendBtn"),
  };

  function t(key) {
    const dict = I18N[state.lang] || I18N.en;
    return dict[key] || I18N.en[key] || key;
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function safeHttpUrl(url) {
    const raw = String(url ?? "").trim();
    if (raw.startsWith("https://") || raw.startsWith("http://")) {
      return raw;
    }
    return "#";
  }

  function getInitials(nameOrId) {
    const clean = String(nameOrId || "").trim();
    if (!clean) return "KR";
    const parts = clean.split(/\s+/).filter(Boolean);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return clean.slice(0, 2).toUpperCase();
  }

  function pushToast(message, tone = "info") {
    if (!els.toastContainer) return;
    const toast = document.createElement("div");
    const toneStyles =
      tone === "error"
        ? "border-rose-200 bg-white text-rose-900 shadow-rose-900/10"
        : tone === "warn"
          ? "border-amber-200 bg-white text-amber-950 shadow-amber-900/10"
          : "border-emerald-800/15 bg-white text-slate-900 shadow-emerald-900/10";
    const dotCls =
      tone === "error"
        ? "bg-rose-500"
        : tone === "warn"
          ? "bg-amber-500"
          : "bg-emerald-500";

    toast.className = `pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-2xl border shadow-lg text-xs sm:text-sm font-semibold animate-card-in ${toneStyles}`;
    toast.innerHTML = `
      <span class="w-2.5 h-2.5 rounded-full ${dotCls} shrink-0"></span>
      <span class="flex-1 leading-snug">${escapeHtml(message)}</span>
    `;
    els.toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transition = "opacity 0.25s ease";
      setTimeout(() => toast.remove(), 260);
    }, 3800);
  }

  function showAlert(message, tone = "error") {
    if (tone === "info") {
      pushToast(message, "info");
      return;
    }
    els.globalAlertText.textContent = message;
    els.globalAlert.classList.remove(
      "hidden",
      "border-rose-200",
      "bg-rose-50",
      "text-rose-950",
      "border-amber-200",
      "bg-amber-50",
      "text-amber-950",
      "border-emerald-200",
      "bg-emerald-50",
      "text-emerald-950"
    );
    if (tone === "warn") {
      els.globalAlert.classList.add("border-amber-200", "bg-amber-50", "text-amber-950");
      if (els.globalAlertIcon) els.globalAlertIcon.className = "mt-0.5 shrink-0 text-amber-600";
    } else {
      els.globalAlert.classList.add("border-rose-200", "bg-rose-50", "text-rose-950");
      if (els.globalAlertIcon) els.globalAlertIcon.className = "mt-0.5 shrink-0 text-rose-600";
    }
    els.globalAlert.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function hideAlert() {
    els.globalAlert.classList.add("hidden");
  }

  function applyTranslations() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      el.textContent = t(key);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      el.setAttribute("placeholder", t(key));
    });
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.getAttribute("data-lang") === state.lang;
      btn.className = active
        ? "lang-btn px-3 py-1 rounded-full text-xs font-extrabold transition whitespace-nowrap bg-emerald-800 text-white shadow-sm"
        : "lang-btn px-2.5 py-1 rounded-full text-xs font-semibold transition whitespace-nowrap text-slate-600 hover:text-emerald-900 hover:bg-white/70";
    });
    resetPasswordFieldToggles();
    updateChatMuteUI();
    if (state.lastDoctorData) {
      renderDoctorResults(state.lastDoctorData);
    }
    if (state.lastMandiData) {
      renderMandiResults(state.lastMandiData);
    }
    if (state.user) {
      renderHistoryList();
    }
    if (state.chatMessages.length === 0) {
      renderChatMessages();
    }
  }

  function setLanguage(langCode) {
    if (!I18N[langCode]) return;
    stopSpeech();
    stopVoiceRecognition();
    state.lang = langCode;
    localStorage.setItem("krishirakshak_lang", langCode);
    applyTranslations();
    if (state.weatherDistrict) {
      fetchWeather(state.weatherDistrict, { silent: true });
    }
  }

  function switchTab(tab) {
    if (tab === "history" && !state.user) {
      openAuthModal("login");
      return;
    }
    state.activeTab = tab;
    const isDoctor = tab === "doctor";
    const isMandi = tab === "mandi";
    const isHistory = tab === "history";

    els.panelDoctor.classList.toggle("hidden", !isDoctor);
    els.panelMandi.classList.toggle("hidden", !isMandi);
    els.panelHistory.classList.toggle("hidden", !isHistory);

    const activeCls =
      "tab-btn flex items-center justify-center gap-2 py-2.5 sm:py-3 px-2 sm:px-4 rounded-xl text-xs sm:text-sm font-bold transition-all bg-white text-emerald-900 shadow-sm ring-1 ring-emerald-900/10";
    const idleCls =
      "tab-btn flex items-center justify-center gap-2 py-2.5 sm:py-3 px-2 sm:px-4 rounded-xl text-xs sm:text-sm font-bold transition-all text-slate-600 hover:text-emerald-900";

    els.tabDoctorBtn.className = isDoctor ? activeCls : idleCls;
    els.tabMandiBtn.className = isMandi ? activeCls : idleCls;
    els.tabHistoryBtn.className = isHistory ? activeCls : idleCls;

    if (isMandi) {
      els.mandiReadyDot.classList.add("hidden");
    }
    if (isHistory && state.user) {
      fetchHistory();
    }
  }

  // --- Web Speech API (Voice Read-Aloud with animated audio wave indicator) ---
  function loadVoices() {
    if ("speechSynthesis" in window) {
      state.voices = window.speechSynthesis.getVoices() || [];
    }
  }
  if ("speechSynthesis" in window) {
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }

  function updateListenButtonsUI() {
    document.querySelectorAll("[data-listen-id]").forEach((btn) => {
      const id = btn.getAttribute("data-listen-id");
      const isFull = btn.getAttribute("data-listen-full") === "true";
      const isPlaying = state.activeSpeechId === id;
      const iconEl = btn.querySelector(".listen-icon");
      const labelEl = btn.querySelector(".listen-label");

      if (isPlaying) {
        btn.className = isFull
          ? "listen-trigger inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs sm:text-sm font-extrabold shadow-sm transition shrink-0"
          : "listen-trigger inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold shadow-sm transition shrink-0";
        if (iconEl) iconEl.innerHTML = ICONS.wave;
        if (labelEl) labelEl.textContent = t("stopBtn");
      } else {
        btn.className = isFull
          ? "listen-trigger inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs sm:text-sm font-bold shadow-sm transition shrink-0"
          : "listen-trigger inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-emerald-900/15 bg-emerald-50/70 hover:bg-emerald-100/80 text-emerald-900 text-xs font-bold transition shrink-0";
        if (iconEl) iconEl.innerHTML = ICONS.volume;
        if (labelEl) {
          labelEl.textContent = isFull ? t("listenFullBtn") : t("listenBtn");
        }
      }
    });
  }

  function stopSpeech() {
    state.speechCancelled = true;
    state.activeSpeechId = null;
    if ("speechSynthesis" in window) {
      try {
        window.speechSynthesis.cancel();
      } catch (_) {}
    }
    updateListenButtonsUI();
  }

  function splitIntoSpeechChunks(text) {
    const cleaned = String(text || "").replace(/\s+/g, " ").trim();
    if (!cleaned) return [];
    const parts = cleaned.split(/(?<=[.!?।॥])\s+/);
    const chunks = [];
    for (const part of parts) {
      if (part.length <= 180) {
        chunks.push(part);
      } else {
        const subParts = part.split(/,\s+/);
        let buf = "";
        for (const sub of subParts) {
          if ((buf + ", " + sub).length > 180 && buf) {
            chunks.push(buf);
            buf = sub;
          } else {
            buf = buf ? `${buf}, ${sub}` : sub;
          }
        }
        if (buf) chunks.push(buf);
      }
    }
    return chunks;
  }

  function pickVoice(langCode) {
    const targetBcp = BCP47_MAP[langCode] || "en-IN";
    const prefix = targetBcp.split("-")[0].toLowerCase();
    const voices = state.voices.length
      ? state.voices
      : "speechSynthesis" in window
        ? window.speechSynthesis.getVoices()
        : [];
    return (
      voices.find((v) => v.lang && v.lang.toLowerCase() === targetBcp.toLowerCase()) ||
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(prefix)) ||
      null
    );
  }

  function toggleSpeech(cardId, text, langCode) {
    if (state.activeSpeechId === cardId) {
      stopSpeech();
      return;
    }

    if (!("speechSynthesis" in window) || typeof SpeechSynthesisUtterance === "undefined") {
      showAlert(t("errSpeechUnsupported"), "warn");
      return;
    }

    const chunks = splitIntoSpeechChunks(text);
    if (!chunks.length) return;

    stopSpeech();
    state.speechCancelled = false;
    state.activeSpeechId = cardId;
    updateListenButtonsUI();

    const targetLang = BCP47_MAP[langCode] || "en-IN";
    const chosenVoice = pickVoice(langCode);

    let index = 0;
    const speakNext = () => {
      if (state.speechCancelled || index >= chunks.length) {
        state.activeSpeechId = null;
        updateListenButtonsUI();
        return;
      }
      try {
        const utterance = new SpeechSynthesisUtterance(chunks[index]);
        utterance.lang = chosenVoice ? chosenVoice.lang : targetLang;
        if (chosenVoice) {
          utterance.voice = chosenVoice;
        }
        utterance.rate = 0.96;
        utterance.onend = () => {
          index += 1;
          speakNext();
        };
        utterance.onerror = () => {
          state.activeSpeechId = null;
          updateListenButtonsUI();
          if (!state.speechCancelled) {
            showAlert(t("errSpeechUnsupported"), "warn");
          }
        };
        window.speechSynthesis.speak(utterance);
      } catch (_) {
        state.activeSpeechId = null;
        updateListenButtonsUI();
        showAlert(t("errSpeechUnsupported"), "warn");
      }
    };

    speakNext();
  }

  function renderListenButton(cardId, speechKey, isFull = false) {
    const label = isFull ? t("listenFullBtn") : t("listenBtn");
    const baseCls = isFull
      ? "listen-trigger inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs sm:text-sm font-bold shadow-sm transition shrink-0"
      : "listen-trigger inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-emerald-900/15 bg-emerald-50/70 hover:bg-emerald-100/80 text-emerald-900 text-xs font-bold transition shrink-0";
    return `
      <button
        type="button"
        data-listen-id="${escapeHtml(cardId)}"
        data-speech-key="${escapeHtml(speechKey)}"
        data-listen-full="${isFull ? "true" : "false"}"
        class="${baseCls}"
      >
        <span class="listen-icon">${ICONS.volume}</span>
        <span class="listen-label">${escapeHtml(label)}</span>
      </button>
    `;
  }

  // --- Image Dropzone & Thumbnail Handling ---
  function setSelectedFile(file) {
    if (!file) return;
    const allowed = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
    if (file.type && !allowed.includes(file.type.toLowerCase())) {
      showAlert(t("errInvalidImageType"));
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      showAlert(t("errImageTooLarge"));
      return;
    }

    hideAlert();
    if (state.previewUrl) {
      URL.revokeObjectURL(state.previewUrl);
    }
    state.selectedFile = file;
    state.previewUrl = URL.createObjectURL(file);

    els.imagePreview.src = state.previewUrl;
    const sizeKb = file.size >= 1024 * 1024
      ? `${(file.size / (1024 * 1024)).toFixed(1)} MB`
      : `${Math.max(1, Math.round(file.size / 1024))} KB`;
    els.imageMetaBadge.textContent = `${file.name} • ${sizeKb}`;
    els.uploadPlaceholder.classList.add("hidden");
    els.imagePreviewBox.classList.remove("hidden");
  }

  function clearSelectedFile() {
    if (state.previewUrl) {
      URL.revokeObjectURL(state.previewUrl);
      state.previewUrl = null;
    }
    state.selectedFile = null;
    els.cropImageInput.value = "";
    els.cropCameraInput.value = "";
    els.imagePreview.src = "";
    els.imagePreviewBox.classList.add("hidden");
    els.uploadPlaceholder.classList.remove("hidden");
  }

  // --- Bento Diagnosis Results Renderer ---
  const speechTextRegistry = {};

  function severityStyles(severity) {
    if (severity === "High") {
      return {
        badge: "bg-rose-50 text-rose-800 border-rose-200",
        dot: "bg-rose-500",
        bar: "bg-rose-500",
      };
    }
    if (severity === "Medium") {
      return {
        badge: "bg-amber-50 text-amber-800 border-amber-200",
        dot: "bg-amber-500",
        bar: "bg-amber-500",
      };
    }
    return {
      badge: "bg-emerald-50 text-emerald-800 border-emerald-200",
      dot: "bg-emerald-500",
      bar: "bg-emerald-500",
    };
  }

  function applyRemedyFilterUI() {
    const mode = state.remedyFilter || "both";
    const orgCard = document.getElementById("remedyOrganicCard");
    const chemCard = document.getElementById("remedyChemicalCard");
    const gridEl = document.getElementById("remediesSplitGrid");

    if (orgCard && chemCard && gridEl) {
      orgCard.classList.toggle("hidden", mode === "chemical");
      chemCard.classList.toggle("hidden", mode === "organic");
      gridEl.className =
        mode === "both"
          ? "grid grid-cols-1 sm:grid-cols-2 gap-3.5"
          : "grid grid-cols-1 gap-3.5";
    }

    document.querySelectorAll("[data-remedy-filter]").forEach((btn) => {
      const active = btn.getAttribute("data-remedy-filter") === mode;
      btn.className = active
        ? "px-3 py-1 rounded-lg text-xs font-bold bg-white text-emerald-900 shadow-sm transition"
        : "px-3 py-1 rounded-lg text-xs font-semibold text-slate-600 hover:text-emerald-900 transition";
    });
  }

  function renderDoctorResults(data) {
    state.lastDoctorData = data;
    const langCode = data.language || state.lang;
    const sev = severityStyles(data.severity);
    const confPct = Math.max(0, Math.min(100, Number(data.confidence_percent || 0)));

    const overviewSpeech = `${data.identified_crop}. ${data.condition_name}. ${t("severityLabel")}: ${data.severity_label}. ${data.summary}`;
    const actionSpeech = `${t("secImmediatePlan")}. ${(data.immediate_action_plan || []).join(". ")}`;
    const remediesSpeech = `${t("organicTitle")}: ${(data.organic_remedies || []).join(". ")}. ${t("chemicalTitle")}: ${(data.chemical_remedies || []).join(". ")}. ${t("safetyTitle")}: ${(data.safety_precautions || []).join(". ")}`;
    const preventiveSpeech = `${t("secPreventive")}. ${(data.preventive_tips || []).join(". ")}`;
    const fullSpeech = [overviewSpeech, actionSpeech, remediesSpeech, preventiveSpeech].join(". ");

    speechTextRegistry["doc-overview"] = { text: overviewSpeech, lang: langCode };
    speechTextRegistry["doc-action"] = { text: actionSpeech, lang: langCode };
    speechTextRegistry["doc-remedies"] = { text: remediesSpeech, lang: langCode };
    speechTextRegistry["doc-preventive"] = { text: preventiveSpeech, lang: langCode };
    speechTextRegistry["doctor-full"] = { text: fullSpeech, lang: langCode };

    const actionTimelineHtml = (data.immediate_action_plan || [])
      .map(
        (step, idx, arr) => `
        <li class="relative pl-9 ${idx < arr.length - 1 ? "pb-4" : ""}">
          ${idx < arr.length - 1 ? `<span class="absolute left-3.5 top-7 bottom-0 w-0.5 bg-emerald-100" aria-hidden="true"></span>` : ""}
          <span class="absolute left-0 top-0.5 w-7 h-7 rounded-full bg-emerald-800 text-white text-xs font-extrabold flex items-center justify-center shadow-sm">
            ${idx + 1}
          </span>
          <div class="rounded-xl bg-stone-50/80 border border-emerald-900/10 px-3.5 py-2.5 text-sm text-slate-800 leading-relaxed">
            ${escapeHtml(step)}
          </div>
        </li>`
      )
      .join("");

    const organicHtml = (data.organic_remedies || [])
      .map(
        (item) => `
        <li class="flex items-start gap-2.5 text-sm text-slate-800 leading-relaxed">
          <span class="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 shrink-0"></span>
          <span>${escapeHtml(item)}</span>
        </li>`
      )
      .join("");

    const chemicalHtml = (data.chemical_remedies || [])
      .map(
        (item) => `
        <li class="flex items-start gap-2.5 text-sm text-slate-800 leading-relaxed">
          <span class="w-1.5 h-1.5 rounded-full bg-amber-500 mt-2 shrink-0"></span>
          <span>${escapeHtml(item)}</span>
        </li>`
      )
      .join("");

    const safetyHtml = (data.safety_precautions || [])
      .map(
        (item) => `
        <li class="flex items-start gap-2 text-xs sm:text-sm text-rose-900 leading-relaxed">
          <span class="w-1.5 h-1.5 rounded-full bg-rose-500 mt-2 shrink-0"></span>
          <span>${escapeHtml(item)}</span>
        </li>`
      )
      .join("");

    const preventiveHtml = (data.preventive_tips || [])
      .map(
        (item) => `
        <li class="flex items-start gap-2.5 rounded-xl bg-stone-50/80 border border-emerald-900/10 p-3 text-sm text-slate-800 leading-relaxed">
          ${ICONS.check}
          <span>${escapeHtml(item)}</span>
        </li>`
      )
      .join("");

    els.doctorResults.innerHTML = `
      <!-- Bento Top Summary Banner -->
      <article class="bg-white rounded-2xl border border-emerald-900/10 p-5 sm:p-7 shadow-sm space-y-5 animate-card-in">
        <div class="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
          <div class="space-y-2">
            <div class="flex flex-wrap items-center gap-2">
              <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${sev.badge}">
                <span class="w-2 h-2 rounded-full ${sev.dot}"></span>
                <span>${escapeHtml(t("severityLabel"))}: ${escapeHtml(data.severity_label)} (${escapeHtml(data.severity)})</span>
              </span>
              <span class="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-800/15">
                ${ICONS.leaf}
                <span>${escapeHtml(data.condition_type_label || data.condition_type)}</span>
              </span>
            </div>
            <p class="text-[11px] font-bold uppercase tracking-wider text-slate-400 pt-0.5">${escapeHtml(t("secDiagnosisOverview"))}</p>
            <h3 class="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
              ${escapeHtml(data.identified_crop)} — <span class="text-emerald-800">${escapeHtml(data.condition_name)}</span>
            </h3>
          </div>

          <!-- Prominent Regional Audio, WhatsApp Share & Print/PDF Actions -->
          <div class="card-action-bar flex flex-wrap items-center gap-2 shrink-0">
            ${renderListenButton("doctor-full", "doctor-full", true)}
            ${renderShareAndPrintButtons("doctor")}
            ${renderListenButton("doc-overview", "doc-overview")}
          </div>
        </div>

        <!-- Confidence Meter Bar -->
        <div class="rounded-xl bg-stone-50 border border-emerald-900/10 p-3.5 space-y-2">
          <div class="flex items-center justify-between text-xs font-bold">
            <span class="text-slate-600">${escapeHtml(t("confidenceLabel"))}: <strong class="text-slate-900">${escapeHtml(data.confidence_label)}</strong></span>
            <span class="text-emerald-800 font-extrabold">${confPct}%</span>
          </div>
          <div class="w-full h-2 rounded-full bg-stone-200 overflow-hidden">
            <div class="h-full rounded-full bg-gradient-to-r from-emerald-700 to-emerald-400 transition-all duration-500" style="width: ${confPct}%"></div>
          </div>
        </div>

        <p class="text-sm sm:text-base text-slate-700 leading-relaxed bg-emerald-50/40 rounded-xl p-4 border border-emerald-900/10">
          ${escapeHtml(data.summary)}
        </p>

        <div class="flex flex-wrap items-center justify-between gap-3 pt-1">
          <button
            type="button"
            id="crossCheckMandiBtn"
            class="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-amber-800 hover:text-amber-950 bg-amber-50 hover:bg-amber-100/80 border border-amber-600/25 px-4 py-2 rounded-xl transition"
          >
            ${ICONS.trendUp}
            <span>${escapeHtml(t("checkCropMandiBtn"))}</span>
            ${ICONS.arrowRight}
          </button>
          <span class="text-[11px] font-medium text-slate-400">Model: ${escapeHtml(data.model_used || "")}</span>
        </div>
      </article>

      <!-- Bento Middle Grid: Action Timeline + Remedies -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <!-- Left Bento Card: Immediate Action Plan Timeline -->
        <article class="lg:col-span-5 bg-white rounded-2xl border border-emerald-900/10 p-5 sm:p-6 shadow-sm space-y-4 animate-card-in">
          <div class="flex items-center justify-between gap-2">
            <h3 class="text-base sm:text-lg font-extrabold text-slate-900 flex items-center gap-2">
              ${ICONS.bolt}
              <span>${escapeHtml(t("secImmediatePlan"))}</span>
            </h3>
            ${renderListenButton("doc-action", "doc-action")}
          </div>
          <ol class="pt-1">${actionTimelineHtml}</ol>
        </article>

        <!-- Right Bento Card: Toggleable / Side-by-Side Organic vs Chemical Remedies -->
        <article class="lg:col-span-7 bg-white rounded-2xl border border-emerald-900/10 p-5 sm:p-6 shadow-sm space-y-4 animate-card-in">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h3 class="text-base sm:text-lg font-extrabold text-slate-900 flex items-center gap-2">
              ${ICONS.flask}
              <span>${escapeHtml(t("secRemedies"))}</span>
            </h3>
            <div class="flex items-center gap-2">
              <div class="inline-flex items-center bg-stone-100 border border-emerald-900/10 p-0.5 rounded-xl">
                <button type="button" data-remedy-filter="both" class="px-3 py-1 rounded-lg text-xs font-bold bg-white text-emerald-900 shadow-sm transition">${escapeHtml(t("remedyTabBoth"))}</button>
                <button type="button" data-remedy-filter="organic" class="px-3 py-1 rounded-lg text-xs font-semibold text-slate-600 hover:text-emerald-900 transition">${escapeHtml(t("remedyTabOrganic"))}</button>
                <button type="button" data-remedy-filter="chemical" class="px-3 py-1 rounded-lg text-xs font-semibold text-slate-600 hover:text-emerald-900 transition">${escapeHtml(t("remedyTabChemical"))}</button>
              </div>
              ${renderListenButton("doc-remedies", "doc-remedies")}
            </div>
          </div>

          <div id="remediesSplitGrid" class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div id="remedyOrganicCard" class="rounded-2xl border border-emerald-800/15 bg-emerald-50/50 p-4 space-y-2.5">
              <h4 class="text-xs sm:text-sm font-extrabold text-emerald-900 flex items-center gap-2">
                ${ICONS.sprout}
                <span>${escapeHtml(t("organicTitle"))}</span>
              </h4>
              <ul class="space-y-2">${organicHtml}</ul>
            </div>

            <div id="remedyChemicalCard" class="rounded-2xl border border-amber-600/20 bg-amber-50/50 p-4 space-y-2.5">
              <h4 class="text-xs sm:text-sm font-extrabold text-amber-900 flex items-center gap-2">
                ${ICONS.flask}
                <span>${escapeHtml(t("chemicalTitle"))}</span>
              </h4>
              <ul class="space-y-2">${chemicalHtml}</ul>
            </div>
          </div>

          <div class="rounded-2xl border border-rose-200 bg-rose-50/60 p-4 space-y-2">
            <h4 class="text-xs sm:text-sm font-extrabold text-rose-900 flex items-center gap-2">
              ${ICONS.shieldAlert}
              <span>${escapeHtml(t("safetyTitle"))}</span>
            </h4>
            <ul class="space-y-1.5">${safetyHtml}</ul>
          </div>
        </article>
      </div>

      <!-- Bento Bottom Card: Preventive Tips -->
      <article class="bg-white rounded-2xl border border-emerald-900/10 p-5 sm:p-6 shadow-sm space-y-4 animate-card-in">
        <div class="flex items-center justify-between gap-3">
          <h3 class="text-base sm:text-lg font-extrabold text-slate-900 flex items-center gap-2">
            ${ICONS.shieldCheck}
            <span>${escapeHtml(t("secPreventive"))}</span>
          </h3>
          ${renderListenButton("doc-preventive", "doc-preventive")}
        </div>
        <ul class="grid grid-cols-1 sm:grid-cols-2 gap-3">${preventiveHtml}</ul>
      </article>
    `;

    els.doctorResults.classList.remove("hidden");
    applyRemedyFilterUI();

    els.doctorResults.querySelectorAll("[data-remedy-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.remedyFilter = btn.getAttribute("data-remedy-filter") || "both";
        applyRemedyFilterUI();
      });
    });

    const crossBtn = document.getElementById("crossCheckMandiBtn");
    if (crossBtn) {
      crossBtn.addEventListener("click", () => {
        const cleanCrop = (els.cropHintInput.value.trim() || data.identified_crop || "Tomato")
          .split("(")[0]
          .trim();
        els.mandiCropInput.value = cleanCrop;
        if (!els.mandiLocationInput.value.trim()) {
          els.mandiLocationInput.value =
            (state.user && state.user.district) || "Kolar, Karnataka";
        }
        switchTab("mandi");
        const targetLoc = els.mandiLocationInput.value.trim();
        const sameQuery =
          state.lastMandiQuery &&
          state.lastMandiQuery.crop.toLowerCase() === cleanCrop.toLowerCase() &&
          state.lastMandiQuery.location.toLowerCase() === targetLoc.toLowerCase();
        if (!state.lastMandiData || !sameQuery) {
          runMandiSearch();
        }
      });
    }
    updateListenButtonsUI();
  }

  // --- Market Dashboard Mandi Results Renderer ---
  function signalStyles(signal) {
    if (signal === "SELL") {
      return {
        pill: "bg-emerald-600 text-white",
        callout: "border-l-4 border-l-emerald-600 bg-emerald-50/50 border-emerald-900/10",
      };
    }
    if (signal === "HOLD") {
      return {
        pill: "bg-amber-600 text-white",
        callout: "border-l-4 border-l-amber-600 bg-amber-50/60 border-amber-600/20",
      };
    }
    return {
      pill: "bg-emerald-800 text-white",
      callout: "border-l-4 border-l-emerald-800 bg-stone-50 border-emerald-900/10",
    };
  }

  function renderMandiResults(data) {
    state.lastMandiData = data;
    const langCode = data.language || state.lang;
    const sig = signalStyles(data.sell_hold_signal);

    const ratesSpeech = `${data.crop_display}, ${data.location_display}. ${t("minPriceLabel")} ${data.min_price_inr}, ${t("modalPriceLabel")} ${data.modal_price_inr}, ${t("maxPriceLabel")} ${data.max_price_inr}. ${t("trendLabel")}: ${data.market_trend}`;
    const advisorySpeech = `${data.sell_hold_badge}. ${data.sell_hold_recommendation}. ${(data.market_drivers || []).join(". ")}`;
    const nearbySpeech = (data.nearby_mandis || [])
      .map((m) => `${m.mandi_name}: ${t("colModal")} ${m.modal_price_inr}, ${m.arrival_trend}`)
      .join(". ");

    speechTextRegistry["mandi-rates"] = { text: ratesSpeech, lang: langCode };
    speechTextRegistry["mandi-advisory"] = { text: advisorySpeech, lang: langCode };
    speechTextRegistry["mandi-nearby"] = {
      text: nearbySpeech || ratesSpeech,
      lang: langCode,
    };

    const nearbyRowsDesktop = (data.nearby_mandis || [])
      .map(
        (m) => `
        <tr class="border-t border-emerald-900/10 hover:bg-stone-50/70 transition">
          <td class="py-3.5 pr-4">
            <p class="font-bold text-slate-900">${escapeHtml(m.mandi_name)}</p>
            ${m.distance_note ? `<p class="text-xs text-slate-500">${escapeHtml(m.distance_note)}</p>` : ""}
          </td>
          <td class="py-3.5 px-3 font-semibold text-slate-600">${escapeHtml(m.min_price_inr)}</td>
          <td class="py-3.5 px-3">
            <span class="inline-flex px-2.5 py-0.5 rounded-lg bg-amber-50 border border-amber-600/20 font-extrabold text-amber-800">
              ${escapeHtml(m.modal_price_inr)}
            </span>
          </td>
          <td class="py-3.5 px-3 font-semibold text-emerald-800">${escapeHtml(m.max_price_inr)}</td>
          <td class="py-3.5 pl-3 text-xs text-slate-600">${escapeHtml(m.arrival_trend)}</td>
        </tr>`
      )
      .join("");

    const nearbyCardsMobile = (data.nearby_mandis || [])
      .map(
        (m) => `
        <div class="rounded-2xl border border-emerald-900/10 bg-stone-50/70 p-3.5 space-y-2.5">
          <div class="flex items-start justify-between gap-2">
            <div>
              <p class="font-bold text-sm text-slate-900">${escapeHtml(m.mandi_name)}</p>
              ${m.distance_note ? `<p class="text-xs text-slate-500">${escapeHtml(m.distance_note)}</p>` : ""}
            </div>
            <span class="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-amber-100 text-amber-900">${escapeHtml(m.modal_price_inr)}</span>
          </div>
          <div class="grid grid-cols-3 gap-2 text-xs bg-white rounded-xl p-2.5 border border-emerald-900/5">
            <div><span class="text-slate-400 block">${escapeHtml(t("colMin"))}</span> <strong class="text-slate-800">${escapeHtml(m.min_price_inr)}</strong></div>
            <div><span class="text-amber-700 block">${escapeHtml(t("colModal"))}</span> <strong class="text-amber-800">${escapeHtml(m.modal_price_inr)}</strong></div>
            <div><span class="text-emerald-700 block">${escapeHtml(t("colMax"))}</span> <strong class="text-emerald-800">${escapeHtml(m.max_price_inr)}</strong></div>
          </div>
          ${m.arrival_trend ? `<p class="text-xs text-slate-600">${escapeHtml(m.arrival_trend)}</p>` : ""}
        </div>`
      )
      .join("");

    const driversHtml = (data.market_drivers || [])
      .map(
        (d) => `
        <li class="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
          <span class="w-1.5 h-1.5 rounded-full bg-amber-500 mt-2 shrink-0"></span>
          <span>${escapeHtml(d)}</span>
        </li>`
      )
      .join("");

    const citationPillsHtml = (data.sources || []).length
      ? (data.sources || [])
          .map(
            (s) => `
            <a
              href="${escapeHtml(safeHttpUrl(s.url))}"
              target="_blank"
              rel="noopener noreferrer"
              class="group inline-flex items-center gap-2.5 max-w-full rounded-full border border-emerald-900/15 hover:border-emerald-600 bg-stone-50 hover:bg-emerald-50/70 px-3.5 py-2 transition shadow-sm"
            >
              ${ICONS.globe}
              <span class="text-xs font-bold text-slate-800 group-hover:text-emerald-900 truncate max-w-[200px] sm:max-w-[260px]">${escapeHtml(s.title)}</span>
              <span class="text-[11px] font-medium text-slate-400 hidden sm:inline truncate max-w-[130px]">(${escapeHtml(s.domain || "source")})</span>
              ${ICONS.external}
            </a>`
          )
          .join("")
      : `<p class="text-xs text-slate-500">${escapeHtml(t("noSourcesNote"))}</p>`;

    const queriesHtml = (data.search_queries || []).length
      ? `
        <div class="pt-3 border-t border-emerald-900/5 flex flex-wrap items-center gap-1.5">
          <span class="text-[11px] font-semibold text-slate-400">${escapeHtml(t("searchQueriesLabel"))}</span>
          ${data.search_queries
            .map(
              (q) =>
                `<span class="px-2.5 py-0.5 rounded-full bg-stone-100 text-slate-600 text-[11px] font-medium">${escapeHtml(q)}</span>`
            )
            .join("")}
        </div>`
      : "";

    els.mandiResults.innerHTML = `
      <!-- KPI Stat Cards Dashboard -->
      <article class="bg-white rounded-2xl border border-emerald-900/10 p-5 sm:p-7 shadow-sm space-y-5 animate-card-in">
        <div class="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p class="text-[11px] font-bold uppercase tracking-wider text-amber-700">${escapeHtml(t("secMandiRates"))}</p>
            <h3 class="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight mt-0.5">
              ${escapeHtml(data.crop_display)} — <span class="text-emerald-800">${escapeHtml(data.location_display)}</span>
            </h3>
            <p class="text-xs text-slate-500 mt-1">${escapeHtml(data.price_date_note)} • ${escapeHtml(data.unit)}</p>
          </div>
          <div class="card-action-bar flex flex-wrap items-center gap-2 shrink-0">
            ${renderListenButton("mandi-rates", "mandi-rates")}
            ${renderShareAndPrintButtons("mandi")}
          </div>
        </div>

        <!-- 3 Bold KPI Stat Cards -->
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div class="rounded-2xl border border-emerald-900/10 bg-stone-50/80 p-4 sm:p-5 flex flex-col justify-between">
            <div class="flex items-center justify-between text-xs font-bold text-slate-500">
              <span>${escapeHtml(t("minPriceLabel"))}</span>
              <span class="px-2 py-0.5 rounded-md bg-stone-200/70 text-[10px] text-slate-600">LOW</span>
            </div>
            <p class="text-2xl sm:text-3xl font-extrabold text-slate-800 tracking-tight mt-2">${escapeHtml(data.min_price_inr)}</p>
          </div>

          <div class="rounded-2xl border-2 border-amber-500/70 bg-gradient-to-br from-amber-50/90 via-white to-amber-50/40 p-4 sm:p-5 shadow-sm flex flex-col justify-between relative">
            <div class="flex items-center justify-between text-xs font-extrabold text-amber-800">
              <span>${escapeHtml(t("modalPriceLabel"))}</span>
              <span class="px-2 py-0.5 rounded-md bg-amber-500 text-white text-[10px]">MODAL</span>
            </div>
            <p class="text-3xl sm:text-4xl font-extrabold text-amber-700 tracking-tight mt-2">${escapeHtml(data.modal_price_inr)}</p>
          </div>

          <div class="rounded-2xl border border-emerald-900/10 bg-emerald-50/40 p-4 sm:p-5 flex flex-col justify-between">
            <div class="flex items-center justify-between text-xs font-bold text-emerald-800">
              <span>${escapeHtml(t("maxPriceLabel"))}</span>
              <span class="px-2 py-0.5 rounded-md bg-emerald-100 text-[10px] text-emerald-800">HIGH</span>
            </div>
            <p class="text-2xl sm:text-3xl font-extrabold text-emerald-900 tracking-tight mt-2">${escapeHtml(data.max_price_inr)}</p>
          </div>
        </div>

        <div class="flex flex-wrap items-center justify-between gap-2 text-xs pt-1">
          <span class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-600/20 text-amber-900 font-bold">
            ${ICONS.trendUp}
            <span>${escapeHtml(t("trendLabel"))}: ${escapeHtml(data.market_trend)}</span>
          </span>
          <span class="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-400">
            ${ICONS.globe}
            <span>${data.grounded ? "Google Search Grounded" : "Market Estimate"} • ${escapeHtml(data.model_used || "")}</span>
          </span>
        </div>
      </article>

      <!-- Sell vs. Hold Recommendation Callout + Verified Source Citation Pills -->
      <article class="bg-white rounded-2xl border border-emerald-900/10 p-5 sm:p-7 shadow-sm space-y-5 animate-card-in">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div class="flex flex-wrap items-center gap-2.5">
            <h3 class="text-base sm:text-lg font-extrabold text-slate-900">${escapeHtml(t("secSellAdvisor"))}</h3>
            <span class="px-3 py-1 rounded-full text-xs font-extrabold tracking-wide shadow-sm ${sig.pill}">
              ${escapeHtml(data.sell_hold_badge)}
            </span>
          </div>
          ${renderListenButton("mandi-advisory", "mandi-advisory")}
        </div>

        <div class="rounded-2xl border p-4 sm:p-5 ${sig.callout}">
          <p class="text-sm sm:text-base text-slate-900 leading-relaxed font-semibold">
            ${escapeHtml(data.sell_hold_recommendation)}
          </p>
          ${
            driversHtml
              ? `<div class="mt-3.5 pt-3.5 border-t border-emerald-900/10 space-y-2">
                  <h4 class="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">${escapeHtml(t("driversTitle"))}</h4>
                  <ul class="grid grid-cols-1 sm:grid-cols-2 gap-2">${driversHtml}</ul>
                </div>`
              : ""
          }
        </div>

        <!-- Clickable Verified Source Citation Pills -->
        <div class="space-y-3 pt-1">
          <h4 class="text-xs font-extrabold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
            ${ICONS.globe}
            <span>${escapeHtml(t("secSources"))}</span>
          </h4>
          <div class="flex flex-wrap gap-2">${citationPillsHtml}</div>
          ${queriesHtml}
        </div>
      </article>

      <!-- Nearby Mandi Comparison Table -->
      ${
        (data.nearby_mandis || []).length
          ? `
        <article class="bg-white rounded-2xl border border-emerald-900/10 p-5 sm:p-7 shadow-sm space-y-4 animate-card-in">
          <div class="flex items-center justify-between gap-3">
            <h3 class="text-base sm:text-lg font-extrabold text-slate-900 flex items-center gap-2">
              ${ICONS.store}
              <span>${escapeHtml(t("secNearbyMandis"))}</span>
            </h3>
            ${renderListenButton("mandi-nearby", "mandi-nearby")}
          </div>

          <div class="hidden sm:block overflow-x-auto">
            <table class="w-full text-left text-sm">
              <thead>
                <tr class="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                  <th class="pb-3 pr-4">${escapeHtml(t("colMandi"))}</th>
                  <th class="pb-3 px-3">${escapeHtml(t("colMin"))}</th>
                  <th class="pb-3 px-3">${escapeHtml(t("colModal"))}</th>
                  <th class="pb-3 px-3">${escapeHtml(t("colMax"))}</th>
                  <th class="pb-3 pl-3">${escapeHtml(t("colArrival"))}</th>
                </tr>
              </thead>
              <tbody>${nearbyRowsDesktop}</tbody>
            </table>
          </div>

          <div class="sm:hidden space-y-3">${nearbyCardsMobile}</div>
        </article>`
          : ""
      }
    `;

    els.mandiResults.classList.remove("hidden");
    updateListenButtonsUI();
  }

  // --- Auth & History Helpers ---
  function getAuthHeaders() {
    return state.token ? { Authorization: `Bearer ${state.token}` } : {};
  }

  function showAuthModalError(message) {
    els.authModalError.textContent = message;
    els.authModalError.classList.remove("hidden");
  }

  function hideAuthModalError() {
    els.authModalError.textContent = "";
    els.authModalError.classList.add("hidden");
  }

  function resetPasswordFieldToggles() {
    [
      [els.loginPassword, els.toggleLoginPwBtn],
      [els.regPassword, els.toggleRegPwBtn],
      [els.resetNewPassword, els.toggleResetPwBtn],
    ].forEach(([inputEl, btnEl]) => {
      if (inputEl && btnEl) {
        inputEl.type = "password";
        btnEl.textContent = t("btnShowPw");
      }
    });
  }

  function togglePasswordVisibility(inputEl, btnEl) {
    if (!inputEl || !btnEl) return;
    const reveal = inputEl.type === "password";
    inputEl.type = reveal ? "text" : "password";
    btnEl.textContent = reveal ? t("btnHidePw") : t("btnShowPw");
    inputEl.focus();
  }

  function switchAuthModalTab(mode) {
    hideAuthModalError();
    resetPasswordFieldToggles();
    const isLogin = mode === "login";
    const isRegister = mode === "register";
    const isReset = mode === "reset";

    els.loginForm.classList.toggle("hidden", !isLogin);
    els.registerForm.classList.toggle("hidden", !isRegister);
    if (els.resetPasswordForm) {
      els.resetPasswordForm.classList.toggle("hidden", !isReset);
    }

    const activeCls =
      "py-2 rounded-lg text-xs sm:text-sm font-bold bg-white text-emerald-900 shadow-sm transition";
    const idleCls =
      "py-2 rounded-lg text-xs sm:text-sm font-bold text-slate-600 hover:text-emerald-900 transition";
    els.authTabLoginBtn.className = isLogin || isReset ? activeCls : idleCls;
    els.authTabRegisterBtn.className = isRegister ? activeCls : idleCls;

    const typedLoginId = els.loginIdentifier ? els.loginIdentifier.value.trim() : "";
    if (isRegister) {
      els.regLanguage.value = state.lang;
      if (typedLoginId && !els.regIdentifier.value.trim()) {
        els.regIdentifier.value = typedLoginId;
      }
    } else if (isReset && els.resetIdentifier) {
      if (typedLoginId) {
        els.resetIdentifier.value = typedLoginId;
      }
    }
  }

  function openAuthModal(mode = "login") {
    switchAuthModalTab(mode);
    els.authModal.classList.remove("hidden");
    let targetInput = els.loginIdentifier;
    if (mode === "register") targetInput = els.regFullName;
    if (mode === "reset" && els.resetIdentifier) {
      targetInput = els.resetIdentifier.value ? els.resetDistrict : els.resetIdentifier;
    }
    setTimeout(() => targetInput && targetInput.focus(), 50);
  }

  function closeAuthModal() {
    els.authModal.classList.add("hidden");
    hideAuthModalError();
    resetPasswordFieldToggles();
  }

  function updateAuthHeaderUI() {
    const loggedIn = Boolean(state.user);
    els.guestAuthBox.classList.toggle("hidden", loggedIn);
    els.userProfileBox.classList.toggle("hidden", !loggedIn);
    els.userProfileBox.classList.toggle("flex", loggedIn);

    if (loggedIn) {
      const displayName = state.user.full_name || state.user.phone_or_email;
      els.headerUserName.textContent = displayName;
      if (els.headerUserInitials) {
        els.headerUserInitials.textContent = getInitials(displayName);
      }
      els.headerUserDistrict.textContent = state.user.district || "";
    } else {
      els.headerUserName.textContent = "";
      els.headerUserDistrict.textContent = "";
      els.historyCountBadge.classList.add("hidden");
    }
    switchTab(state.activeTab === "history" && !loggedIn ? "doctor" : state.activeTab);
  }

  function applyLoggedInSession(
    user,
    token,
    { applyPreferences = true, showWelcome = false } = {}
  ) {
    state.token = token;
    state.user = user;
    localStorage.setItem(TOKEN_STORAGE_KEY, token);

    if (applyPreferences && user) {
      if (user.preferred_language && I18N[user.preferred_language]) {
        state.lang = user.preferred_language;
        localStorage.setItem("krishirakshak_lang", user.preferred_language);
      }
      if (user.district) {
        els.mandiLocationInput.value = user.district;
        state.weatherDistrict = user.district;
        fetchWeather(user.district, { silent: true });
      }
    }

    applyTranslations();
    updateAuthHeaderUI();
    fetchHistory();

    if (showWelcome) {
      pushToast(t("welcomeToast"), "info");
    }
  }

  function clearSession({ notify = false } = {}) {
    stopSpeech();
    state.token = null;
    state.user = null;
    state.historyItems = [];
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    updateAuthHeaderUI();
    els.historyList.innerHTML = "";
    if (notify) {
      pushToast(t("loggedOutToast"), "info");
    }
  }

  function formatHistoryTimestamp(isoString) {
    if (!isoString) return "";
    const dt = new Date(isoString);
    if (Number.isNaN(dt.getTime())) return isoString;
    const locale = BCP47_MAP[state.lang] || "en-IN";
    try {
      return new Intl.DateTimeFormat(locale, {
        dateStyle: "medium",
        timeStyle: "short",
      }).format(dt);
    } catch (_) {
      return dt.toLocaleString();
    }
  }

  function renderHistoryList() {
    if (!state.user) return;
    const items = state.historyItems || [];
    if (items.length > 0) {
      els.historyCountBadge.textContent = String(items.length);
      els.historyCountBadge.classList.remove("hidden");
    } else {
      els.historyCountBadge.classList.add("hidden");
    }

    if (!items.length) {
      els.historyList.innerHTML = `
        <div class="bg-white rounded-2xl border border-emerald-900/10 p-10 text-center space-y-3 shadow-sm">
          <div class="mx-auto w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
            ${ICONS.sprout}
          </div>
          <h3 class="text-base font-extrabold text-slate-900">${escapeHtml(t("historyEmptyTitle"))}</h3>
          <p class="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">${escapeHtml(t("historyEmptyDesc"))}</p>
        </div>
      `;
      return;
    }

    els.historyList.innerHTML = items
      .map((item) => {
        const s = item.summary || {};
        const isDisease = item.type === "disease";
        const badgeCls = isDisease
          ? "bg-emerald-50 text-emerald-800 border-emerald-800/15"
          : "bg-amber-50 text-amber-800 border-amber-600/20";
        const badgeIcon = isDisease ? ICONS.leaf : ICONS.trendUp;
        const badgeLabel = isDisease ? t("historyTypeDisease") : t("historyTypeMandi");

        let previewText = "";
        if (isDisease) {
          const sev = s.severity_label || s.severity || "";
          const summary = s.summary || "";
          previewText = sev ? `${t("severityLabel")}: ${sev} — ${summary}` : summary;
        } else {
          const modal = s.modal_price_inr ? `${t("colModal")}: ${s.modal_price_inr}` : "";
          const advice = s.sell_hold_recommendation || "";
          previewText = [modal, s.sell_hold_badge, advice].filter(Boolean).join(" • ");
        }

        const speechKey = `hist-${item.id}`;
        const speechLang = s.language || state.lang;
        speechTextRegistry[speechKey] = {
          text: `${item.title}. ${previewText}`,
          lang: speechLang,
        };

        return `
          <article class="bg-white rounded-2xl border border-emerald-900/10 p-4 sm:p-5 shadow-sm hover:border-emerald-600/30 transition space-y-3">
            <div class="flex flex-wrap items-start justify-between gap-3">
              <div class="space-y-1.5">
                <div class="flex flex-wrap items-center gap-2">
                  <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold border ${badgeCls}">
                    ${badgeIcon}
                    <span>${escapeHtml(badgeLabel)}</span>
                  </span>
                  <span class="text-xs font-medium text-slate-400">${escapeHtml(formatHistoryTimestamp(item.created_at))}</span>
                </div>
                <h3 class="text-base sm:text-lg font-extrabold text-slate-900">${escapeHtml(item.title)}</h3>
              </div>
              <div class="flex items-center gap-2">
                ${renderListenButton(speechKey, speechKey)}
                <button
                  type="button"
                  data-history-open="${item.id}"
                  class="open-history-btn inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold shadow-sm transition"
                >
                  <span>${escapeHtml(t("btnViewReport"))}</span>
                  ${ICONS.arrowRight}
                </button>
              </div>
            </div>
            ${previewText ? `<p class="text-xs sm:text-sm text-slate-600 leading-relaxed bg-stone-50/80 rounded-xl p-3 border border-emerald-900/5">${escapeHtml(previewText)}</p>` : ""}
          </article>
        `;
      })
      .join("");

    updateListenButtonsUI();
  }

  async function fetchHistory() {
    if (!state.token || !state.user) return;
    els.historyLoading.classList.remove("hidden");
    try {
      const res = await fetch("/api/history", {
        headers: { ...getAuthHeaders() },
      });
      if (res.status === 401) {
        clearSession();
        return;
      }
      if (!res.ok) return;
      const data = await res.json();
      state.historyItems = data.items || [];
      renderHistoryList();
    } catch (_) {
      // Non-blocking history fetch error
    } finally {
      els.historyLoading.classList.add("hidden");
    }
  }

  async function handleLoginSubmit(e) {
    e.preventDefault();
    hideAuthModalError();
    const phone_or_email = els.loginIdentifier.value.trim();
    const password = els.loginPassword.value;
    if (!phone_or_email || !password) return;

    els.loginSubmitBtn.disabled = true;
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone_or_email, password }),
      });
      const payload = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(payload.detail || `Login failed (${res.status})`);
      }
      els.loginPassword.value = "";
      closeAuthModal();
      applyLoggedInSession(payload.user, payload.access_token, {
        applyPreferences: true,
        showWelcome: true,
      });
    } catch (err) {
      showAuthModalError(err.message || "Login failed.");
    } finally {
      els.loginSubmitBtn.disabled = false;
    }
  }

  async function handleRegisterSubmit(e) {
    e.preventDefault();
    hideAuthModalError();
    const full_name = els.regFullName.value.trim();
    const phone_or_email = els.regIdentifier.value.trim();
    const secondary_contact = els.regSecondaryContact
      ? els.regSecondaryContact.value.trim()
      : "";
    const district = els.regDistrict.value.trim();
    const preferred_language = els.regLanguage.value || state.lang;
    const password = els.regPassword.value;

    els.registerSubmitBtn.disabled = true;
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          full_name,
          phone_or_email,
          secondary_contact,
          district,
          preferred_language,
          password,
        }),
      });
      const payload = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(payload.detail || `Registration failed (${res.status})`);
      }
      els.regPassword.value = "";
      if (els.regSecondaryContact) els.regSecondaryContact.value = "";
      closeAuthModal();
      applyLoggedInSession(payload.user, payload.access_token, {
        applyPreferences: true,
        showWelcome: true,
      });
    } catch (err) {
      showAuthModalError(err.message || "Registration failed.");
    } finally {
      els.registerSubmitBtn.disabled = false;
    }
  }

  async function handleResetPasswordSubmit(e) {
    e.preventDefault();
    hideAuthModalError();
    const phone_or_email = els.resetIdentifier.value.trim();
    const district = els.resetDistrict.value.trim();
    const new_password = els.resetNewPassword.value;
    if (!phone_or_email || !district || !new_password) return;

    els.resetSubmitBtn.disabled = true;
    try {
      const res = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone_or_email, district, new_password }),
      });
      const payload = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(payload.detail || `Password reset failed (${res.status})`);
      }
      els.resetNewPassword.value = "";
      closeAuthModal();
      applyLoggedInSession(payload.user, payload.access_token, {
        applyPreferences: true,
        showWelcome: false,
      });
      pushToast(t("passwordResetToast"), "info");
    } catch (err) {
      showAuthModalError(err.message || "Password reset failed.");
    } finally {
      els.resetSubmitBtn.disabled = false;
    }
  }

  // --- API Calls ---
  async function runDoctorDiagnosis() {
    if (!state.selectedFile) {
      showAlert(t("errSelectImage"));
      return;
    }
    hideAlert();
    stopSpeech();
    els.diagnoseSubmitBtn.disabled = true;
    els.doctorResults.classList.add("hidden");
    els.doctorSkeleton.classList.remove("hidden");

    try {
      const formData = new FormData();
      formData.append("image", state.selectedFile);
      formData.append("crop_hint", els.cropHintInput.value.trim());
      formData.append("notes", els.symptomsInput.value.trim());
      formData.append("language", state.lang);

      const res = await fetch("/api/diagnose", {
        method: "POST",
        headers: { ...getAuthHeaders() },
        body: formData,
      });
      const payload = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (payload.error_code === "GEMINI_API_KEY_MISSING") {
          els.apiKeyBanner.classList.remove("hidden");
        }
        throw new Error(payload.detail || `Request failed (${res.status})`);
      }

      renderDoctorResults(payload);
      if (state.token && state.user) {
        fetchHistory();
      }
    } catch (err) {
      showAlert(err.message || "Diagnosis failed.");
    } finally {
      els.doctorSkeleton.classList.add("hidden");
      els.diagnoseSubmitBtn.disabled = false;
    }
  }

  async function runMandiSearch({ showReadyDotIfHidden = false } = {}) {
    const crop = els.mandiCropInput.value.trim();
    const location = els.mandiLocationInput.value.trim();
    if (!crop || !location) {
      showAlert(t("errMandiInputs"));
      return;
    }

    if (state.activeTab === "mandi") {
      hideAlert();
    }
    els.mandiSubmitBtn.disabled = true;
    els.mandiResults.classList.add("hidden");
    els.mandiSkeleton.classList.remove("hidden");

    try {
      const res = await fetch("/api/mandi", {
        method: "POST",
        headers: { "Content-Type": "application/json", ...getAuthHeaders() },
        body: JSON.stringify({
          crop,
          location,
          language: state.lang,
        }),
      });
      const payload = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (payload.error_code === "GEMINI_API_KEY_MISSING") {
          els.apiKeyBanner.classList.remove("hidden");
        }
        throw new Error(payload.detail || `Request failed (${res.status})`);
      }

      renderMandiResults(payload);
      state.lastMandiQuery = { crop, location };
      if (state.token && state.user) {
        fetchHistory();
      }
      if (showReadyDotIfHidden && state.activeTab !== "mandi") {
        els.mandiReadyDot.classList.remove("hidden");
      }
    } catch (err) {
      if (state.activeTab === "mandi" || !showReadyDotIfHidden) {
        showAlert(err.message || "Mandi price lookup failed.");
      }
    } finally {
      els.mandiSkeleton.classList.add("hidden");
      els.mandiSubmitBtn.disabled = false;
    }
  }

  // --- One-Click Demo Scenarios ---
  async function loadDemoImageAsFile(url, filename) {
    const res = await fetch(url);
    if (!res.ok) {
      throw new Error(`Could not load demo image (${filename}).`);
    }
    const blob = await res.blob();
    return new File([blob], filename, { type: blob.type || "image/jpeg" });
  }

  async function runDemoKolarTomato() {
    try {
      hideAlert();
      switchTab("doctor");
      const file = await loadDemoImageAsFile(
        "/static/demos/tomato_late_blight.jpg",
        "kolar_tomato_late_blight.jpg"
      );
      setSelectedFile(file);
      els.cropHintInput.value = "Tomato";
      els.symptomsInput.value =
        "Dark brown water-soaked patches with yellow halos on tomato leaves after humid weather (Kolar, Karnataka)";
      els.mandiCropInput.value = "Tomato";
      els.mandiLocationInput.value = "Kolar, Karnataka";

      await Promise.all([
        runDoctorDiagnosis(),
        runMandiSearch({ showReadyDotIfHidden: true }),
      ]);
      if (state.lastMandiData && state.activeTab === "doctor") {
        pushToast(t("mandiReadyToast"), "info");
      }
    } catch (err) {
      showAlert(err.message || "Demo launch failed.");
    }
  }

  async function runDemoNashikOnion() {
    hideAlert();
    switchTab("mandi");
    els.mandiCropInput.value = "Onion";
    els.mandiLocationInput.value = "Nashik, Maharashtra";
    await runMandiSearch();
  }

  async function runDemoDavangereMaize() {
    try {
      hideAlert();
      switchTab("doctor");
      const file = await loadDemoImageAsFile(
        "/static/demos/maize_pest.jpg",
        "davangere_maize_pest.jpg"
      );
      setSelectedFile(file);
      els.cropHintInput.value = "Maize";
      els.symptomsInput.value =
        "Ragged holes on young maize leaves and brownish sawdust-like frass inside the central whorl (Davangere, Karnataka)";
      await runDoctorDiagnosis();
    } catch (err) {
      showAlert(err.message || "Demo launch failed.");
    }
  }

  // --- Event Listeners ---
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => setLanguage(btn.getAttribute("data-lang")));
  });

  els.closeAlertBtn.addEventListener("click", hideAlert);
  els.tabDoctorBtn.addEventListener("click", () => switchTab("doctor"));
  els.tabMandiBtn.addEventListener("click", () => switchTab("mandi"));
  els.tabHistoryBtn.addEventListener("click", () => switchTab("history"));
  els.refreshHistoryBtn.addEventListener("click", fetchHistory);

  els.openAuthModalBtn.addEventListener("click", () => openAuthModal("login"));
  els.closeAuthModalBtn.addEventListener("click", closeAuthModal);
  els.authTabLoginBtn.addEventListener("click", () => switchAuthModalTab("login"));
  els.authTabRegisterBtn.addEventListener("click", () => switchAuthModalTab("register"));
  if (els.switchToRegisterBtn) {
    els.switchToRegisterBtn.addEventListener("click", () =>
      switchAuthModalTab("register")
    );
  }
  if (els.forgotPasswordBtn) {
    els.forgotPasswordBtn.addEventListener("click", () => openAuthModal("reset"));
  }
  if (els.backToLoginBtn) {
    els.backToLoginBtn.addEventListener("click", () => switchAuthModalTab("login"));
  }
  if (els.toggleLoginPwBtn) {
    els.toggleLoginPwBtn.addEventListener("click", () =>
      togglePasswordVisibility(els.loginPassword, els.toggleLoginPwBtn)
    );
  }
  if (els.toggleRegPwBtn) {
    els.toggleRegPwBtn.addEventListener("click", () =>
      togglePasswordVisibility(els.regPassword, els.toggleRegPwBtn)
    );
  }
  if (els.toggleResetPwBtn) {
    els.toggleResetPwBtn.addEventListener("click", () =>
      togglePasswordVisibility(els.resetNewPassword, els.toggleResetPwBtn)
    );
  }
  els.loginForm.addEventListener("submit", handleLoginSubmit);
  els.registerForm.addEventListener("submit", handleRegisterSubmit);
  if (els.resetPasswordForm) {
    els.resetPasswordForm.addEventListener("submit", handleResetPasswordSubmit);
  }
  els.logoutBtn.addEventListener("click", () => clearSession({ notify: true }));

  els.authModal.addEventListener("click", (e) => {
    if (e.target === els.authModal) closeAuthModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !els.authModal.classList.contains("hidden")) {
      closeAuthModal();
    }
  });

  els.browsePhotoBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    els.cropImageInput.click();
  });
  els.cameraPhotoBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    els.cropCameraInput.click();
  });
  els.changePhotoBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    els.cropImageInput.click();
  });
  els.clearPhotoBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    clearSelectedFile();
  });

  els.dropZone.addEventListener("click", (e) => {
    if (e.target === els.dropZone || els.uploadPlaceholder.contains(e.target)) {
      if (!e.target.closest("button")) {
        els.cropImageInput.click();
      }
    }
  });

  els.dropZone.addEventListener("dragover", (e) => {
    e.preventDefault();
    els.dropZone.classList.add("border-emerald-600", "bg-emerald-50/80", "ring-4", "ring-emerald-500/15");
  });
  els.dropZone.addEventListener("dragleave", () => {
    els.dropZone.classList.remove("border-emerald-600", "bg-emerald-50/80", "ring-4", "ring-emerald-500/15");
  });
  els.dropZone.addEventListener("drop", (e) => {
    e.preventDefault();
    els.dropZone.classList.remove("border-emerald-600", "bg-emerald-50/80", "ring-4", "ring-emerald-500/15");
    if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]) {
      setSelectedFile(e.dataTransfer.files[0]);
    }
  });

  els.cropImageInput.addEventListener("change", (e) => {
    if (e.target.files && e.target.files[0]) setSelectedFile(e.target.files[0]);
  });
  els.cropCameraInput.addEventListener("change", (e) => {
    if (e.target.files && e.target.files[0]) setSelectedFile(e.target.files[0]);
  });

  els.doctorForm.addEventListener("submit", (e) => {
    e.preventDefault();
    runDoctorDiagnosis();
  });

  els.mandiForm.addEventListener("submit", (e) => {
    e.preventDefault();
    runMandiSearch();
  });

  document.querySelectorAll(".crop-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      els.mandiCropInput.value = chip.getAttribute("data-value") || "";
    });
  });

  document.querySelectorAll(".loc-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      els.mandiLocationInput.value = chip.getAttribute("data-value") || "";
    });
  });

  // --- 1-Click WhatsApp Share & Clean 1-Page Print/PDF Helpers ---
  function renderShareAndPrintButtons(mode) {
    return `
      <button
        type="button"
        data-share-whatsapp="${escapeHtml(mode)}"
        class="no-print inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-emerald-700/25 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 text-xs font-bold transition shrink-0"
      >
        ${ICONS.whatsapp}
        <span>${escapeHtml(t("btnShareWhatsapp"))}</span>
      </button>
      <button
        type="button"
        data-print-report="${escapeHtml(mode)}"
        class="no-print inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-emerald-900/15 bg-stone-100 hover:bg-stone-200/80 text-slate-800 text-xs font-bold transition shrink-0"
      >
        ${ICONS.printer}
        <span>${escapeHtml(t("btnPrintPdf"))}</span>
      </button>
    `;
  }

  function shareOnWhatsApp(mode) {
    let lines = [];
    if (mode === "doctor" && state.lastDoctorData) {
      const d = state.lastDoctorData;
      const steps = (d.immediate_action_plan || [])
        .slice(0, 3)
        .map((s, idx) => `${idx + 1}. ${s}`)
        .join("\n");
      const org = (d.organic_remedies || [])[0] || "";
      const chem = (d.chemical_remedies || [])[0] || "";
      lines = [
        `*KrishiRakshak — ${t("secDiagnosisOverview")}*`,
        `${d.identified_crop} — ${d.condition_name}`,
        `${t("severityLabel")}: ${d.severity_label} (${d.confidence_percent}%)`,
        "",
        `*${t("secImmediatePlan")}:*`,
        steps,
        org ? `\n*${t("remedyTabOrganic")}:* ${org}` : "",
        chem ? `*${t("remedyTabChemical")}:* ${chem}` : "",
        `\nKCC Toll-Free: 1800-180-1551`,
      ].filter(Boolean);
    } else if (mode === "mandi" && state.lastMandiData) {
      const m = state.lastMandiData;
      lines = [
        `*KrishiRakshak — ${t("secMandiRates")}*`,
        `${m.crop_display} (${m.location_display})`,
        `${t("colModal")}: ${m.modal_price_inr} | ${t("colMin")}: ${m.min_price_inr} | ${t("colMax")}: ${m.max_price_inr} (${m.unit})`,
        `${t("trendLabel")}: ${m.market_trend}`,
        "",
        `*${m.sell_hold_badge}:* ${m.sell_hold_recommendation}`,
        `\nKCC Toll-Free: 1800-180-1551`,
      ];
    }
    if (!lines.length) return;
    const url = `https://wa.me/?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  function triggerPrintReport(mode) {
    if (mode === "doctor" && state.activeTab !== "doctor") {
      switchTab("doctor");
    } else if (mode === "mandi" && state.activeTab !== "mandi") {
      switchTab("mandi");
    }
    if (els.printReportMeta) {
      const stamp = new Date().toLocaleString(BCP47_MAP[state.lang] || "en-IN");
      const who = state.user
        ? `${state.user.full_name} (${state.user.district})`
        : state.weatherDistrict;
      els.printReportMeta.textContent = `${stamp} • ${who}`;
    }
    setTimeout(() => window.print(), 60);
  }

  // --- Hyper-Local Weather & Spray Advisor (Open-Meteo) ---
  function renderWeatherWidget(wx) {
    state.lastWeatherData = wx;
    if (!els.weatherContent || !els.weatherSkeleton) return;

    els.weatherSkeleton.classList.add("hidden");
    els.weatherContent.classList.remove("hidden");

    els.weatherLocationLabel.textContent = wx.resolved_location || wx.district_query;
    els.weatherVerdictAdvice.textContent = wx.verdict_advice || "";
    els.weatherTempVal.textContent = `${wx.temperature_c}°C`;
    els.weatherHumidityVal.textContent = `${wx.humidity_pct}%`;
    els.weatherWindVal.textContent = `${wx.wind_speed_kmh} km/h`;
    els.weatherRainVal.textContent = `${wx.rain_probability_pct}%`;
    els.weatherVerdictText.textContent = wx.verdict_badge;

    if (wx.badge_color === "red") {
      els.weatherVerdictBadge.className =
        "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-extrabold border bg-rose-50 text-rose-800 border-rose-200";
      els.weatherVerdictDot.className = "w-2 h-2 rounded-full bg-rose-500 animate-pulse";
    } else if (wx.badge_color === "amber") {
      els.weatherVerdictBadge.className =
        "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-extrabold border bg-amber-50 text-amber-800 border-amber-200";
      els.weatherVerdictDot.className = "w-2 h-2 rounded-full bg-amber-500";
    } else {
      els.weatherVerdictBadge.className =
        "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-extrabold border bg-emerald-50 text-emerald-800 border-emerald-200";
      els.weatherVerdictDot.className = "w-2 h-2 rounded-full bg-emerald-500";
    }

    const wxSpeech = `${wx.resolved_location}. ${wx.temperature_c}°C. ${wx.verdict_badge}. ${wx.verdict_advice}`;
    speechTextRegistry["weather-verdict"] = {
      text: wxSpeech,
      lang: wx.language || state.lang,
    };
    if (els.weatherListenSlot) {
      els.weatherListenSlot.innerHTML = renderListenButton(
        "weather-verdict",
        "weather-verdict"
      );
      updateListenButtonsUI();
    }
    updateChatContextBadge();
  }

  async function fetchWeather(district, { silent = false } = {}) {
    const cleanDistrict = (district || state.weatherDistrict || "Bengaluru, Karnataka").trim();
    state.weatherDistrict = cleanDistrict;
    if (!silent && els.weatherSkeleton && els.weatherContent) {
      els.weatherSkeleton.classList.remove("hidden");
      els.weatherContent.classList.add("hidden");
    }
    try {
      const qs = new URLSearchParams({
        district: cleanDistrict,
        language: state.lang,
      });
      const res = await fetch(`/api/weather?${qs.toString()}`);
      const payload = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(payload.detail || `Weather lookup failed (${res.status})`);
      }
      renderWeatherWidget(payload);
      if (els.weatherForm) {
        els.weatherForm.classList.add("hidden");
      }
    } catch (err) {
      if (els.weatherSkeleton && els.weatherContent) {
        els.weatherSkeleton.classList.add("hidden");
        els.weatherContent.classList.remove("hidden");
      }
      if (!silent) {
        pushToast(err.message || "Could not load weather for that district.", "warn");
      }
    }
  }

  // --- Voice-First Follow-Up Chat ("Ask KrishiRakshak") ---
  let speechRecognizer = null;

  function buildActiveFarmContext() {
    const parts = [];
    if (state.lastWeatherData) {
      const w = state.lastWeatherData;
      parts.push(
        `Weather (${w.resolved_location}): ${w.temperature_c}°C, Humidity ${w.humidity_pct}%, Wind ${w.wind_speed_kmh} km/h, Rain Prob ${w.rain_probability_pct}%, Spray Verdict: ${w.verdict_badge}`
      );
    }
    if (state.lastDoctorData) {
      const d = state.lastDoctorData;
      parts.push(
        `Latest Crop Diagnosis: ${d.identified_crop} — ${d.condition_name} (Severity: ${d.severity}). Organic: ${(d.organic_remedies || []).join("; ")}. Chemical: ${(d.chemical_remedies || []).join("; ")}.`
      );
    }
    if (state.lastMandiData) {
      const m = state.lastMandiData;
      parts.push(
        `Latest Mandi Check: ${m.crop_display} in ${m.location_display}, Modal ${m.modal_price_inr} (${m.unit}), Signal: ${m.sell_hold_badge}.`
      );
    }
    return parts.join("\n").slice(0, 1900);
  }

  function updateChatContextBadge() {
    if (!els.chatContextBadge) return;
    if (state.lastDoctorData) {
      els.chatContextBadge.textContent = `${state.lastDoctorData.identified_crop} • ${state.lastDoctorData.condition_name}`;
    } else if (state.lastMandiData) {
      els.chatContextBadge.textContent = `${state.lastMandiData.crop_display} • ${state.lastMandiData.modal_price_inr}`;
    } else if (state.lastWeatherData) {
      els.chatContextBadge.textContent = `${state.lastWeatherData.resolved_location} • ${state.lastWeatherData.temperature_c}°C`;
    } else {
      els.chatContextBadge.textContent = t("chatHeaderSub");
    }
  }

  function updateChatMuteUI() {
    if (!els.chatMuteIcon || !els.chatMuteLabel) return;
    els.chatMuteIcon.innerHTML = state.chatAutoSpeak ? ICONS.volume : ICONS.volumeOff;
    els.chatMuteLabel.textContent = state.chatAutoSpeak
      ? t("chatVoiceOn")
      : t("chatVoiceMuted");
  }

  function renderChatMessages() {
    if (!els.chatMessagesList) return;
    const list = state.chatMessages.length
      ? state.chatMessages
      : [{ id: "welcome", role: "assistant", text: t("chatWelcomeMsg"), lang: state.lang }];

    els.chatMessagesList.innerHTML = list
      .map((m) => {
        if (m.role === "user") {
          return `
            <div class="flex justify-end">
              <div class="max-w-[85%] rounded-2xl rounded-br-sm bg-emerald-800 text-white px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed shadow-sm">
                ${escapeHtml(m.text)}
              </div>
            </div>
          `;
        }
        if (m.loading) {
          return `
            <div class="flex justify-start">
              <div class="rounded-2xl rounded-bl-sm bg-white border border-emerald-900/10 px-4 py-3 shadow-sm flex items-center gap-1.5">
                <span class="w-2 h-2 rounded-full bg-emerald-500 animate-bounce"></span>
                <span class="w-2 h-2 rounded-full bg-emerald-500 animate-bounce" style="animation-delay:0.15s"></span>
                <span class="w-2 h-2 rounded-full bg-emerald-500 animate-bounce" style="animation-delay:0.3s"></span>
              </div>
            </div>
          `;
        }
        const key = `chat-msg-${m.id}`;
        speechTextRegistry[key] = { text: m.text, lang: m.lang || state.lang };
        return `
          <div class="flex justify-start">
            <div class="max-w-[90%] rounded-2xl rounded-bl-sm bg-white border border-emerald-900/10 p-3 shadow-sm space-y-2">
              <p class="text-xs sm:text-sm text-slate-800 leading-relaxed">${escapeHtml(m.text)}</p>
              <div class="flex justify-end">
                ${renderListenButton(key, key)}
              </div>
            </div>
          </div>
        `;
      })
      .join("");

    els.chatMessagesList.scrollTop = els.chatMessagesList.scrollHeight;
    updateListenButtonsUI();
  }

  function toggleChatDrawer(forceOpen) {
    state.chatOpen = typeof forceOpen === "boolean" ? forceOpen : !state.chatOpen;
    if (!els.chatDrawer) return;
    els.chatDrawer.classList.toggle("hidden", !state.chatOpen);
    if (state.chatOpen) {
      updateChatContextBadge();
      updateChatMuteUI();
      renderChatMessages();
      setTimeout(() => els.chatInput && els.chatInput.focus(), 60);
    } else {
      stopVoiceRecognition();
    }
  }

  async function sendChatMessage(rawText, { viaVoice = false } = {}) {
    const message = String(rawText || "").trim();
    if (!message) return;

    if (!state.chatOpen) {
      toggleChatDrawer(true);
    }
    const userMsgId = Date.now();
    const loadingId = `load-${userMsgId}`;
    state.chatMessages.push({ id: userMsgId, role: "user", text: message });
    state.chatMessages.push({ id: loadingId, role: "assistant", loading: true });
    if (els.chatInput) els.chatInput.value = "";
    if (els.chatSendBtn) els.chatSendBtn.disabled = true;
    renderChatMessages();

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json", ...getAuthHeaders() },
        body: JSON.stringify({
          message,
          language: state.lang,
          context: buildActiveFarmContext(),
        }),
      });
      const payload = await res.json().catch(() => ({}));
      state.chatMessages = state.chatMessages.filter((m) => m.id !== loadingId);
      if (!res.ok) {
        if (payload.error_code === "GEMINI_API_KEY_MISSING") {
          els.apiKeyBanner.classList.remove("hidden");
        }
        throw new Error(payload.detail || `Chat failed (${res.status})`);
      }

      const replyId = `ai-${Date.now()}`;
      const replyLang = payload.language || state.lang;
      state.chatMessages.push({
        id: replyId,
        role: "assistant",
        text: payload.reply,
        lang: replyLang,
      });
      renderChatMessages();

      if (viaVoice && state.chatAutoSpeak) {
        const key = `chat-msg-${replyId}`;
        toggleSpeech(key, payload.reply, replyLang);
      }
    } catch (err) {
      state.chatMessages = state.chatMessages.filter((m) => m.id !== loadingId);
      state.chatMessages.push({
        id: `err-${Date.now()}`,
        role: "assistant",
        text: err.message || "Unable to reach KrishiRakshak right now.",
        lang: state.lang,
      });
      renderChatMessages();
    } finally {
      if (els.chatSendBtn) els.chatSendBtn.disabled = false;
    }
  }

  function stopVoiceRecognition() {
    state.chatListening = false;
    if (els.chatListeningBanner) els.chatListeningBanner.classList.add("hidden");
    if (els.chatMicBtn) {
      els.chatMicBtn.classList.remove(
        "bg-rose-600",
        "text-white",
        "border-rose-600",
        "mic-recording"
      );
      els.chatMicBtn.classList.add("bg-emerald-50", "text-emerald-800");
    }
    if (speechRecognizer) {
      try {
        speechRecognizer.abort();
      } catch (_) {}
      speechRecognizer = null;
    }
  }

  function startVoiceRecognition() {
    if (state.chatListening) {
      stopVoiceRecognition();
      return;
    }
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      pushToast(t("errVoiceRecUnsupported"), "warn");
      return;
    }

    stopSpeech();
    try {
      const rec = new SpeechRec();
      speechRecognizer = rec;
      rec.lang = BCP47_MAP[state.lang] || "en-IN";
      rec.interimResults = true;
      rec.maxAlternatives = 1;

      state.chatListening = true;
      if (els.chatListeningBanner) els.chatListeningBanner.classList.remove("hidden");
      if (els.chatMicBtn) {
        els.chatMicBtn.classList.remove("bg-emerald-50", "text-emerald-800");
        els.chatMicBtn.classList.add(
          "bg-rose-600",
          "text-white",
          "border-rose-600",
          "mic-recording"
        );
      }

      let finalTranscript = "";
      rec.onresult = (event) => {
        let interim = "";
        for (let i = event.resultIndex; i < event.results.length; i += 1) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalTranscript += transcript;
          } else {
            interim += transcript;
          }
        }
        if (els.chatInput) {
          els.chatInput.value = (finalTranscript || interim).trim();
        }
      };

      rec.onend = () => {
        const captured = (finalTranscript || (els.chatInput && els.chatInput.value) || "").trim();
        stopVoiceRecognition();
        if (captured) {
          sendChatMessage(captured, { viaVoice: true });
        }
      };

      rec.onerror = () => {
        stopVoiceRecognition();
      };

      rec.start();
    } catch (_) {
      stopVoiceRecognition();
      pushToast(t("errVoiceRecUnsupported"), "warn");
    }
  }

  document.addEventListener("click", (e) => {
    const shareBtn = e.target.closest("[data-share-whatsapp]");
    if (shareBtn) {
      shareOnWhatsApp(shareBtn.getAttribute("data-share-whatsapp"));
      return;
    }

    const printBtn = e.target.closest("[data-print-report]");
    if (printBtn) {
      triggerPrintReport(printBtn.getAttribute("data-print-report"));
      return;
    }

    const historyBtn = e.target.closest(".open-history-btn");
    if (historyBtn) {
      const id = Number(historyBtn.getAttribute("data-history-open"));
      const item = (state.historyItems || []).find((h) => h.id === id);
      if (item && item.summary) {
        if (item.type === "disease") {
          renderDoctorResults(item.summary);
          switchTab("doctor");
        } else {
          renderMandiResults(item.summary);
          switchTab("mandi");
        }
      }
      return;
    }

    const trigger = e.target.closest(".listen-trigger");
    if (!trigger) return;
    const cardId = trigger.getAttribute("data-listen-id");
    const speechKey = trigger.getAttribute("data-speech-key");
    const entry = speechTextRegistry[speechKey];
    if (entry) {
      toggleSpeech(cardId, entry.text, entry.lang);
    }
  });

  if (els.weatherEditToggleBtn && els.weatherForm) {
    els.weatherEditToggleBtn.addEventListener("click", () => {
      const nowHidden = els.weatherForm.classList.toggle("hidden");
      if (!nowHidden && els.weatherDistrictInput) {
        els.weatherDistrictInput.value = state.weatherDistrict;
        els.weatherDistrictInput.focus();
      }
    });
  }

  if (els.weatherForm) {
    els.weatherForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const entered = els.weatherDistrictInput ? els.weatherDistrictInput.value.trim() : "";
      if (entered) {
        fetchWeather(entered);
      }
    });
  }

  if (els.chatFabBtn) {
    els.chatFabBtn.addEventListener("click", () => toggleChatDrawer());
  }
  if (els.closeChatDrawerBtn) {
    els.closeChatDrawerBtn.addEventListener("click", () => toggleChatDrawer(false));
  }
  if (els.chatMuteToggleBtn) {
    els.chatMuteToggleBtn.addEventListener("click", () => {
      state.chatAutoSpeak = !state.chatAutoSpeak;
      if (!state.chatAutoSpeak) {
        stopSpeech();
      }
      updateChatMuteUI();
    });
  }
  if (els.chatMicBtn) {
    els.chatMicBtn.addEventListener("click", startVoiceRecognition);
  }
  if (els.chatStopMicBtn) {
    els.chatStopMicBtn.addEventListener("click", stopVoiceRecognition);
  }
  if (els.chatForm) {
    els.chatForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const text = els.chatInput ? els.chatInput.value.trim() : "";
      if (text) {
        sendChatMessage(text, { viaVoice: false });
      }
    });
  }
  document.querySelectorAll(".chat-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      sendChatMessage(chip.textContent.trim(), { viaVoice: false });
    });
  });

  els.demoKolarBtn.addEventListener("click", runDemoKolarTomato);
  els.demoNashikBtn.addEventListener("click", runDemoNashikOnion);
  els.demoDavangereBtn.addEventListener("click", runDemoDavangereMaize);

  // --- Initial Bootstrap ---
  async function init() {
    applyTranslations();
    switchTab("doctor");

    if (state.token) {
      try {
        const meRes = await fetch("/api/auth/me", {
          headers: { ...getAuthHeaders() },
        });
        if (meRes.ok) {
          const user = await meRes.json();
          applyLoggedInSession(user, state.token, {
            applyPreferences: true,
            showWelcome: false,
          });
        } else {
          clearSession();
          fetchWeather(state.weatherDistrict, { silent: true });
        }
      } catch (_) {
        clearSession();
        fetchWeather(state.weatherDistrict, { silent: true });
      }
    } else {
      updateAuthHeaderUI();
      fetchWeather(state.weatherDistrict, { silent: true });
    }

    try {
      const res = await fetch("/api/config");
      if (res.ok) {
        const cfg = await res.json();
        if (!cfg.api_key_configured) {
          els.apiKeyBanner.classList.remove("hidden");
        }
      }
    } catch (_) {
      // Ignore config check error during offline preview
    }
  }

  init();
})();
