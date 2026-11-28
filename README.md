# 🎙️ Awaaz Khata (आवाज़ खाता)
### Pan-India Voice-First Smart Kirana Ledger & Instant Bill Engine

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Theme: Livelihoods & Small Business](https://img.shields.io/badge/Hackathon%20Theme-Livelihoods%20%26%20Small%20Business-orange.svg)](#)
[![Pan-India 10 Languages](https://img.shields.io/badge/Languages-10%20Indian%20Languages-blue.svg)](#)
[![Starts Without Keys](https://img.shields.io/badge/API%20Keys-Zero%20Required-success.svg)](#)
[![Docker Ready](https://img.shields.io/badge/Docker-One%20Command%20Start-blue.svg)](#)

> **Submission Brief:** Build a working voice-first prototype for India. One core flow that works end to end. The main task is done by speaking.

---

## 🇮🇳 Pan-India Multilingual Support (10 Indian Languages)

Awaaz Khata works across all major Indian linguistic zones, supporting **Speech Recognition**, **Local Zero-Key NLP Parsing**, **Native Speech Synthesis**, and **Localized WhatsApp Billing** across:

| Language | Native Script | Sample Voice Command | Regional Action |
|:---|:---|:---|:---|
| **Hindi** (`hi-IN`) | हिंदी | *"रमेश शर्मा ने 2 किलो आटा लिया 120 रुपये उधार लिख दो"* | उधार (Udhar) |
| **Tamil** (`ta-IN`) | தமிழ் | *"ரமேஷ் சர்மா 2 கிலோ அரிசி வாங்கினார் 120 ரூபாய் கடன் எழுது"* | கடன் (Kadan) |
| **Telugu** (`te-IN`) | తెలుగు | *"రమేష్ శర్మ 2 కిలోల బియ్యం తీసుకున్నాడు 120 రూపాయలు అప్పు రాయండి"* | అప్పు (Appu) |
| **Kannada** (`kn-IN`) | ಕನ್ನಡ | *"ರಮೇಶ್ ಶರ್ಮಾ 2 ಕಿಲೋ ಅಕ್ಕಿ ತಗೊಂಡಿದ್ದಾರೆ 120 ರೂಪಾಯಿ ಸಾಲ ಬರೆಯಿರಿ"* | ಸಾಲ (Saala) |
| **Malayalam** (`ml-IN`) | മലയാളം | *"രമേഷ് ശർമ്മ 2 കിലോ അരി വാങ്ങി 120 രൂപ കടം എഴുതു"* | കടം (Kadam) |
| **Marathi** (`mr-IN`) | मराठी | *"रमेश शर्मा ने 2 किलो तांदूळ घेतला 120 रुपये उधारी लिहा"* | उधारी (Udhari) |
| **Bengali** (`bn-IN`) | বাংলা | *"রমেশ শর্মা 2 কেজি চাল নিল 120 টাকা ধার লিখুন"* | ধার (Dhar) |
| **Gujarati** (`gu-IN`) | ગુજરાતી | *"રમેશ શર્મા 2 કિલો ચોખા લીધા 120 રૂપિયા ઉધાર લખો"* | ઉધાર (Udhar) |
| **Punjabi** (`pa-IN`) | ਪੰਜਾਬੀ | *"ਰਮੇਸ਼ ਸ਼ਰਮਾ ਨੇ 2 ਕਿਲੋ ਆਟਾ ਲਿਆ 120 ਰੁਪਏ ਉਧਾਰ ਲਿਖ ਲਓ"* | ਉਧਾਰ (Udhar) |
| **Indian English** (`en-IN`) | English | *"Add 120 rupees credit for Ramesh Sharma for grocery"* | Credit |

---

## 🚀 Quick Start (Docker - Starts with One Command)

As mandated by hackathon rules, this app **starts without any secret keys or `.env` files**:

```bash
# Clone the repository
git clone https://github.com/your-username/awaaz-khata.git
cd awaaz-khata

# Start with Docker Compose
docker-compose up --build
```

Open your browser at: **[http://localhost:3000](http://localhost:3000)** (or dev server at **[http://localhost:8080](http://localhost:8080)**).

---

## 🎯 Instant Testing Guide (For Hackathon Judges)

1. Select your preferred Indian language from the top language dropdown (Hindi, Tamil, Telugu, Kannada, Malayalam, Marathi, Bengali, Gujarati, Punjabi, English).
2. Tap the microphone and speak in that language, OR click any of the **Pan-India Voice Simulator Presets** at the bottom.
3. Observe:
   - Live pulsating sound visualizer
   - Zero-key extraction of Customer, Items, and Amount
   - Auditory voice confirmation in your native Indian language
   - Instant ledger balance update
   - 1-click WhatsApp bill formatted in that exact language with dynamic UPI payment link!

---

## 📦 Project Artifacts
- **YouTube Demo Video:** [`awaaz_khata_demo.mp4`](awaaz_khata_demo.mp4) (2 min 29 sec, 1080p Full HD)
- **Pitch Deck (Printable PDF HTML):** [`pitch_deck.html`](pitch_deck.html)
- **Pitch Deck (Markdown):** [`PITCH_DECK.md`](PITCH_DECK.md)
- **Demo Script:** [`YOUTUBE_DEMO_SCRIPT.md`](YOUTUBE_DEMO_SCRIPT.md)

---

## 📄 License
MIT License. Built for the India Voice-First Prototype Hackathon.
