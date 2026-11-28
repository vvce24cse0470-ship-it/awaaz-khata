# 🎙️ Awaaz Khata (आवाज़ खाता)
### Voice-First Smart Kirana Ledger & Instant Bill Engine for India

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Theme: Livelihoods & Small Business](https://img.shields.io/badge/Hackathon%20Theme-Livelihoods%20%26%20Small%20Business-orange.svg)](#)
[![Starts Without Keys](https://img.shields.io/badge/API%20Keys-Zero%20Required-success.svg)](#)
[![Docker Ready](https://img.shields.io/badge/Docker-One%20Command%20Start-blue.svg)](#)

> **Submission Brief:** Build a working voice-first prototype for India. One core flow that works end to end. The main task is done by speaking.

---

## 🇮🇳 The Problem
Across India, **over 13 Million Kirana (neighborhood grocery) stores** extend informal daily credit (*udhar*) to regular customers. Existing bookkeeping apps (KhataBook, OkCredit) fail in the real world:
- Shopkeepers handle dusty goods, count currency, and attend to crowded counters.
- Typing item names, numbers, and switching keyboards between Hindi and English is cumbersome and error-prone.
- **Result:** 65%+ of vendors abandon apps and revert to red paper notebooks (*Bahi-Khata*), losing over **₹1.2 Lakh per year** in forgotten, illegible, or disputed debts.

---

## 💡 The Solution
**Awaaz Khata** replaces typing with speaking. The merchant simply taps the microphone and speaks naturally in Hindi, Hinglish, or English:

> *"Ramesh Sharma ne do kilo aata aur ek namak liya, 140 rupaye udhar likh do"*

### What Happens Instantly (Core Voice Flow):
1. **Real-time Audio Visualizer & Transcription:** Transcribes Indian speech with accent resilience.
2. **Zero-Key Indian Retail NLP Parser:** Automatically extracts:
   - **Customer Name:** *Ramesh Sharma*
   - **Action Intent:** *Udhar (Credit)*
   - **Amount:** *₹140*
   - **Items Breakdown:** *2 kilo aata, 1 namak*
3. **Auditory Confirmation:** The system speaks back in Hindi:
   > *"Ramesh Sharma ke khate mein ₹140 udhar darj kar diya gaya hai."*
4. **Instant Ledger Update:** Customer balance & ledger stream update instantly.
5. **1-Tap WhatsApp Bill & UPI Payment:** Generates a pre-formatted WhatsApp bill with an embedded dynamic UPI payment deep-link (`upi://pay?pa=...&am=140`) for instant settlement.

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

Open your browser at: **[http://localhost:3000](http://localhost:3000)**

---

## 💻 Manual Setup (Node.js)

```bash
# Install dependencies
npm install

# Run development server
npm run dev
# App starts at http://localhost:3000

# Or build and preview production bundle
npm run build
npm run preview
```

---

## 🎯 Instant Testing Guide (For Hackathon Judges)

If testing inside a Docker container or a browser where microphone access is restricted, we built a **One-Click Voice Simulator** directly into the interface:

1. **Test Credit (Udhar):** Click the preset `🛒 Udhar (Credit) Entry` or speak:
   > *"Ramesh Sharma ne 2 kilo aata aur 1 namak liya 120 rupaye udhar likh do"*
   - Watch the audio wave animate, the voice confirmation play, and the balance update from ₹450 to ₹570.
2. **Test Payment (Jama):** Click `💵 Jama (Payment) Received` or speak:
   > *"Suresh Gupta ne 500 rupaye cash jama kar diye"*
   - Watch confetti burst, voice confirm the receipt, and Suresh's debt decrease by ₹500.
3. **Test Balance Inquiry (Hisaab):** Click `🔍 Hisaab (Balance Inquiry)` or speak:
   > *"Ramesh ka hisaab batao"*
   - The voice assistant announces the balance aloud.
4. **Test WhatsApp Settlement & Invoice:**
   - Click **"WhatsApp Hisaab"** on any customer card to see the pre-populated Hinglish billing message.
   - Click **"रसीद (Bill)"** to preview the printable digital Kirana invoice with dynamic UPI QR code.
5. **Review Hackathon Pitch Deck:**
   - Click the **"Pitch Deck (PDF)"** button in the header bar to inspect all 4 submission criteria directly inside the app, or print it to PDF!

---

## 🛠️ Architecture & Hackathon Compliance

| Requirement | Implementation & Compliance |
|-------------|-----------------------------|
| **Public GitHub Code** | Ready for public repository push with zero secrets committed. |
| **Starts Without Secret Keys** | Operates 100% out-of-the-box using the W3C Web Speech API + custom Indian retail NLP tokenizer. Optional Gemini 1.5 Flash toggle available if user supplies key. |
| **Docker Compose** | Single-command deployment on port `3000:3000` (`docker-compose up --build`). |
| **No .env required** | Ships with `.env.example`. Starts seamlessly without `.env`. |
| **300+ Lines Custom Code** | **1,046 lines** of modular React, Tailwind CSS, Canvas visualizer, and custom NLP parsing. |
| **Indian Friction Addressed** | Solves daily Kirana credit friction for 13M+ Indian micro-merchants. |

---

## 📦 Project Structure

```
awaaz-khata/
├── docker-compose.yml       # Hackathon single-command start
├── Dockerfile               # Multi-stage production build (Node + Nginx)
├── .env.example             # Example configuration (app starts without .env)
├── package.json             # React 18, Vite 5, Tailwind CSS
├── index.html
├── src/
│   ├── main.jsx
│   ├── App.jsx              # Main voice dashboard & state controller
│   ├── index.css
│   ├── data/
│   │   └── mockData.js      # Realistic Kirana customers & test voice presets
│   ├── services/
│   │   ├── voiceParser.js   # Zero-key Indian retail NLP engine
│   │   ├── speechSynthesis.js # Indian Hindi/English voice output
│   │   └── geminiService.js # Optional LLM enhancement adapter
│   └── components/
│       ├── AudioVisualizer.jsx # Canvas pulsating sound wave visualizer
│       ├── MicController.jsx   # Primary voice button & preset simulator
│       ├── CustomerCards.jsx   # Ledger cards & WhatsApp settlement
│       ├── LedgerTable.jsx     # Live auditory transaction audit stream
│       ├── BillModal.jsx       # Printable Kirana receipt & UPI QR code
│       └── PitchDeckModal.jsx  # In-app PDF pitch deck viewer
└── PITCH_DECK.md            # Standalone pitch deck text for PDF generation
```

---

## 📄 License
MIT License. Built for the India Voice-First Prototype Hackathon.
