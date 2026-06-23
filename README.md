# 🛡️ Citizen Fraud Shield

> AI-Powered Digital Public Safety Intelligence Platform

**ET AI Hackathon 2026 | Problem Statement #6**
*AI for Digital Public Safety: Defeating Counterfeiting, Fraud & Digital Arrest Scams*

---

## 🌟 Overview

Citizen Fraud Shield is an AI-powered platform that shifts law enforcement and citizens from **reactive complaint filing to proactive fraud prevention**. The platform uses conversational AI, fraud pattern recognition, graph-based network analysis, and geospatial crime mapping to detect, disrupt, and respond to organised digital fraud at scale.

## 🚀 Features

### Module 1 — Citizen Fraud Shield Chatbot
- Real-time scam analysis with instant verdicts (🔴 SCAM / 🟠 SUSPICIOUS / 🟢 SAFE)
- Confidence scoring with weighted signal analysis
- Emergency alert system for active scam situations
- Multilingual support (English + Hindi)
- One-tap NCRB reporting and 1930 helpline integration
- 6 scam category classifiers: Digital Arrest, KYC Fraud, Investment Scam, Fake Customer Care, Job Scam, Lottery Fraud

### Module 2 — Scam Pattern Detection Engine
- 4-signal weighted classification (Authority 35%, Financial 30%, Isolation 20%, Urgency 15%)
- 100+ keywords matched across categories
- Real-time signal bar visualization with keyword highlighting

### Module 3 — Fraud Network Graph Intelligence
- Interactive force-directed SVG graph
- 4 realistic fraud ring visualizations
- Clickable nodes with victim details, amounts, and ring metadata
- Case Package generator for court-ready reports

### Module 4 — Geospatial Crime Intelligence Map
- Leaflet.js dark-themed map of India
- Fraud hotspot circles sized by complaint volume
- 4-week time-lapse animation
- Toggleable fraud type layers
- Patrol prioritization recommendations

## 🛠️ Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| Frontend | React.js + Vite | Chat UI, verdict display, responsive design |
| Styling | Vanilla CSS (Glassmorphism) | Premium dark mode design system |
| Maps | Leaflet.js + React-Leaflet | Interactive crime heatmap |
| Graph | Custom SVG + Force Simulation | Fraud network visualization |
| AI Engine | In-browser Pattern Matching | Weighted signal scam classification |

## 📦 Getting Started

```bash
# Clone the repository
git clone https://github.com/AkshatJain-Programming/citizen-fraud-shield.git
cd citizen-fraud-shield

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## 🎯 Demo Scenarios

| Scenario | Input | Expected Verdict |
|----------|-------|-----------------|
| Digital Arrest | "Someone called claiming to be CBI..." | 🔴 SCAM (98%) + Emergency |
| Fake KYC Call | "SBI called asking for my OTP..." | 🔴 SCAM (95%) |
| Legitimate Call | "Bank called about credit card abroad..." | 🟢 LIKELY SAFE (82%) |

## 📸 Screenshots

### Citizen Portal
The chatbot interface where citizens can describe suspicious calls and receive instant AI-powered fraud verdicts.

### Police Command Centre
Law enforcement dashboard with fraud network graph, geospatial crime heatmap, and patrol prioritization.

## 👥 Team

- **AI & Backend Lead** — API integration, fraud detection prompts, scoring logic
- **Frontend Developer** — React chat UI, verdict components, responsive design
- **Research & Data Lead** — Scam examples, demo scripts, Hindi translations
- **Presentation & Architecture** — System architecture, pitch deck, demo video

## 📄 License

This project was built for the ET AI Hackathon 2026.

---

*Built with ❤️ for India's digital safety*
