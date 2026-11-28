# 🇮🇳 SchemeSaathi AI
### Your Voice. Your Language. Your Government Benefits.

<p align="center">
  <strong>A Multilingual, Voice-First AI Government Scheme Discovery Assistant</strong>
</p>

<p align="center">
  Making government welfare schemes accessible to every Indian citizen through natural conversations.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Track-Civic%20Services-16a34a?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Focus-Voice--First%20AI-blue?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Country-India-orange?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Status-Hackathon%20Prototype-yellow?style=for-the-badge" />
</p>

<p align="center">
  <a href="#-overview">Overview</a> •
  <a href="#-key-features">Features</a> •
  <a href="#-how-it-works">How It Works</a> •
  <a href="#-architecture">Architecture</a> •
  <a href="#-installation">Installation</a> •
  <a href="#-roadmap">Roadmap</a>
</p>

---

## 📌 Table of Contents

<details>
<summary><strong>Explore Documentation</strong></summary>

- [Overview](#-overview)
- [Problem Statement](#-problem-statement)
- [Our Solution](#-our-solution)
- [Key Features](#-key-features)
- [Voice-First Experience](#-voice-first-experience)
- [Supported Languages](#-supported-languages)
- [How It Works](#-how-it-works)
- [System Architecture](#-architecture)
- [Technology Stack](#-technology-stack)
- [Project Structure](#-project-structure)
- [Installation](#-installation)
- [Environment Variables](#-environment-variables)
- [Application Workflow](#-application-workflow)
- [Government Data Sources](#-government-data-sources)
- [API Documentation](#-api-documentation)
- [Privacy and Security](#-privacy-and-security)
- [Use Cases](#-real-world-use-cases)
- [Impact and Success Metrics](#-impact-and-success-metrics)
- [Roadmap](#-project-roadmap)
- [Limitations](#-limitations)
- [Contributing](#-contributing)
- [License](#-license)
- [Acknowledgements](#-acknowledgements)

</details>

---

## 🌐 Overview

**SchemeSaathi AI** is a multilingual, voice-first AI-powered government scheme discovery assistant designed to bridge the gap between Indian citizens and government welfare programmes.

Millions of citizens are unaware of government schemes that could benefit them. Existing information is often scattered across different portals, written in complicated language, and difficult to navigate.

SchemeSaathi AI changes this experience.

Instead of searching for scheme names, users can simply explain their situation in their preferred language. The AI assistant understands their needs, asks relevant questions, identifies potentially applicable schemes, and explains the available benefits through natural voice conversations.

### Our Vision

> Every Indian citizen should be able to discover government benefits simply by speaking in their own language.

### Project Information

| Attribute | Details |
|---|---|
| Project | SchemeSaathi AI |
| Category | Civic Technology |
| Hackathon Track | Civic Services |
| Core Technology | Voice AI and Conversational AI |
| Primary Audience | Indian Citizens |
| Primary Interface | Voice |
| Platform | Responsive Web Application |
| Project Status | Hackathon Prototype |

---

## ❗ Problem Statement

India has numerous government welfare programmes covering education, agriculture, healthcare, employment, financial assistance, and social security.

However, accessing these benefits remains challenging.

**Major challenges:**

- Lack of awareness about available government schemes.
- Complicated eligibility criteria.
- Language barriers across different Indian states.
- Limited digital literacy in rural communities.
- Information scattered across multiple government portals.
- Difficulty understanding official government terminology.
- Uncertainty about required documents and application procedures.

Traditional search-based applications expect users to know what they are looking for.

But what happens when someone doesn't even know which scheme could help them?

That's the problem SchemeSaathi AI aims to solve.

---

## 💡 Our Solution

SchemeSaathi AI introduces a situation-first, voice-driven approach to government scheme discovery.

Users don't need to search using technical keywords or remember government scheme names.

They simply speak.

**Example:**

A farmer from Maharashtra asks:

> "माझ्या शेतीसाठी सरकारकडून कोणत्या योजना उपलब्ध आहेत?"

SchemeSaathi AI:

1. Understands the user's spoken Marathi.
2. Identifies the user's requirements.
3. Asks relevant follow-up questions.
4. Searches verified government scheme information.
5. Identifies potentially relevant programmes.
6. Explains benefits and eligibility in Marathi.
7. Provides official sources and application guidance.

The entire experience is designed around natural conversation rather than traditional form-based searching.

---

## 🚀 Key Features

### 🎙️ 1. Voice-First AI Assistant

- Natural voice-based conversations.
- Speech-to-text transcription.
- Text-to-speech responses.
- Interactive microphone and waveform interface.
- Conversation context retention.
- Ability to interrupt, repeat, and clarify responses.
- Text fallback for accessibility.

### 🌏 2. Multilingual Support

Communicate in supported Indian languages.

- Marathi
- Hindi
- English
- Gujarati
- Tamil
- Telugu
- Extensible language support.

### 🧠 3. Intelligent Scheme Discovery

Understand user circumstances and discover potentially relevant government schemes based on:

- Age
- State and district
- Occupation
- Annual household income
- Education level
- Specific requirements

### 🎯 4. Conversational Eligibility Assessment

Instead of lengthy forms, the AI asks relevant questions naturally.

It evaluates user-provided information against available scheme criteria and communicates potential eligibility, missing information, and uncertainty.

### 📋 5. Detailed Scheme Information

Each scheme recommendation should include:

| Information | Description |
|---|---|
| Scheme Name | Official scheme title |
| Department | Responsible government department |
| Benefits | Available assistance |
| Eligibility | Qualification requirements |
| Documents | Required documentation |
| Application | Application procedure |
| Official Link | Government application portal |
| Source | Verified official reference |
| Verification Date | Last information check |

### 🔐 6. Trust and Verification

- Prioritize official government information.
- Provide source references for recommendations.
- Avoid fabricated scheme details.
- Communicate uncertainty transparently.
- Distinguish potential eligibility from official approval.
- Track information verification dates.

### 📱 7. Personalized Dashboard

Planned dashboard capabilities:

- Recently discovered schemes.
- Saved schemes.
- Conversation history.
- Preferred language.
- User profile and preferences.

---

## 🎙️ Voice-First Experience

Voice is not an additional feature. It is the primary interaction method.

The application is designed so users can complete scheme discovery without needing to type search queries or navigate complicated menus.

### Example Conversation

<details>
<summary><strong>🎧 View Marathi conversation example</strong></summary>

**User:**

"मी महाराष्ट्रातील शेतकरी आहे. माझ्या शेतीसाठी कोणत्या सरकारी योजना आहेत?"

**SchemeSaathi AI:**

"नक्कीच! मी तुम्हाला योग्य सरकारी योजनांची माहिती शोधण्यात मदत करू शकतो. तुम्ही कोणत्या जिल्ह्यात राहता?"

**User:**

"मी जळगाव जिल्ह्यात राहतो."

**SchemeSaathi AI:**

"छान! तुमच्याकडे स्वतःची शेती आहे का आणि तुम्हाला आर्थिक मदत, पीक विमा की शेतीसाठी अनुदान हवे आहे?"

**User:**

"मला शेतीसाठी आर्थिक मदत हवी आहे."

**SchemeSaathi AI:**

"तुमच्या माहितीनुसार काही कृषी योजना तपासता येतील. मी त्यांची पात्रता, फायदे आणि अधिकृत अर्ज प्रक्रिया समजावून सांगतो."

*Illustrative conversation. Actual recommendations depend on verified scheme information and eligibility criteria.*

</details>

---

## ⚙️ How It Works

The application follows a conversational AI pipeline.

```mermaid
flowchart TD
    A["👤 User Opens Application"] --> B["🌐 Select Preferred Language"]
    B --> C["🎙️ Speak Naturally"]
    C --> D["Speech-to-Text"]
    D --> E["🧠 AI Understands Intent"]
    E --> F{"More Information Needed?"}
    F -->|Yes| G["Ask Follow-up Questions"]
    G --> C
    F -->|No| H["🔍 Search Scheme Database"]
    H --> I["Eligibility Matching"]
    I --> J["📋 Relevant Schemes"]
    J --> K["🗣️ Voice Explanation"]
    K --> L["Official Sources and Application Guidance"]
    L --> M["Continue Conversation"]
```

### Core Processing Stages

1. **Input:** Capture the user's speech.
2. **Transcription:** Convert speech into text.
3. **Understanding:** Extract intent and relevant information.
4. **Clarification:** Ask questions when information is missing.
5. **Discovery:** Retrieve relevant government schemes.
6. **Matching:** Compare user information with scheme criteria.
7. **Response:** Generate source-backed explanations.
8. **Speech:** Convert the response into the selected language.

---

## 🏗️ Architecture

The proposed architecture separates the frontend, voice processing, AI intelligence, and government scheme data.

```mermaid
flowchart TB
    U["Citizen"] --> FE["Frontend Application"]
    FE --> VOICE["Voice Processing Layer"]
    VOICE --> STT["Speech Recognition"]
    STT --> AI["Conversational AI Engine"]
    AI --> CONTEXT["User Context and Intent"]
    CONTEXT --> MATCH["Scheme Matching Engine"]
    MATCH --> DB["Government Scheme Database"]
    DB --> VERIFY["Source Verification Layer"]
    VERIFY --> AI
    AI --> TTS["Text-to-Speech"]
    TTS --> FE
    FE --> U
```

### Main Components

| Component | Responsibility |
|---|---|
| Frontend | User interface and voice interaction |
| Speech Recognition | Converts speech into text |
| AI Engine | Understands user intent |
| Context Manager | Maintains conversation context |
| Scheme Database | Stores structured scheme information |
| Matching Engine | Matches user circumstances with criteria |
| Verification Layer | Checks official information and sources |
| Speech Synthesis | Generates spoken responses |

---

## 💻 Technology Stack

The following is a suggested implementation stack. Update it to match the actual technologies used in your repository.

| Layer | Suggested Technology |
|---|---|
| Frontend | React / Next.js |
| UI | Tailwind CSS |
| Backend | Python / FastAPI |
| AI | LLM API |
| Speech-to-Text | Multilingual ASR service |
| Text-to-Speech | Multilingual TTS service |
| Database | PostgreSQL / Supabase |
| API Communication | REST API |
| Deployment | Vercel + Render |

### Technology Selection Principles

- Prefer services with Indian language support.
- Keep API keys on the backend.
- Use structured scheme records.
- Separate AI reasoning from eligibility rules.
- Support future integration with official data sources.

---

## 📂 Project Structure

Suggested modular repository structure:

```text
SchemeSaathi-AI/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── VoiceAssistant/
│   │   │   ├── Microphone/
│   │   │   ├── LanguageSelector/
│   │   │   └── SchemeCard/
│   │   │
│   │   ├── pages/
│   │   ├── services/
│   │   ├── hooks/
│   │   ├── assets/
│   │   └── App.jsx
│   │
│   └── package.json
│
├── backend/
│   ├── app/
│   │   ├── api/
│   │   ├── core/
│   │   ├── services/
│   │   │   ├── speech_service.py
│   │   │   ├── ai_service.py
│   │   │   ├── scheme_service.py
│   │   │   └── eligibility_service.py
│   │   │
│   │   ├── models/
│   │   ├── database/
│   │   └── main.py
│   │
│   └── requirements.txt
│
├── data/
│   └── schemes/
│
├── docs/
│   ├── ARCHITECTURE.md
│   ├── API_DOCUMENTATION.md
│   ├── DATABASE_SCHEMA.md
│   └── PRIVACY_SECURITY.md
│
├── .env.example
├── .gitignore
└── README.md
```

*This is a proposed structure, not a claim about the current repository contents.*

---

## 🛠️ Installation

### Prerequisites

Make sure you have:

- Git
- Node.js and npm
- Python 3.11 or newer, if using the suggested Python backend
- A supported database
- API credentials for the selected AI and speech services

### 1. Clone the Repository

```bash
git clone https://github.com/brosploit/SchemeSaathi-AI.git

cd SchemeSaathi-AI
```

### 2. Configure the Backend

```bash
cd backend

python -m venv venv
```

Activate the environment.

**Windows:**

```powershell
venv\Scripts\activate
```

**Linux / macOS:**

```bash
source venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

### 3. Configure the Frontend

```bash
cd ../frontend

npm install
```

### 4. Configure Environment Variables

Create `.env` files using the provided `.env.example` templates.

Add the required API credentials and database configuration.

### 5. Start the Application

**Backend:**

```bash
cd backend

uvicorn app.main:app --reload
```

**Frontend:**

```bash
cd frontend

npm run dev
```

Open the local frontend URL displayed by your development server.

*Note: These commands assume the suggested architecture. Adjust them if the actual repository uses a different framework or entry point.*

---

## 🔑 Environment Variables

Example configuration:

```env
# Application
APP_ENV=development
APP_SECRET_KEY=

# AI Provider
AI_API_KEY=
AI_MODEL=

# Speech Services
STT_API_KEY=
TTS_API_KEY=

# Database
DATABASE_URL=

# Frontend
FRONTEND_URL=http://localhost:5173
```

Never commit real API credentials, passwords, database URLs, or secret keys.

---

## 🔄 Application Workflow

```mermaid
sequenceDiagram
    actor User
    participant App as SchemeSaathi AI
    participant Speech as Speech Service
    participant AI as AI Engine
    participant DB as Scheme Database

    User->>App: Speaks in preferred language
    App->>Speech: Send audio
    Speech-->>App: Transcribed text
    App->>AI: Send text and conversation context
    AI->>AI: Understand user requirements
    AI->>DB: Find relevant schemes
    DB-->>AI: Return scheme records
    AI->>AI: Match eligibility and prepare answer
    AI-->>App: Source-backed response
    App->>Speech: Generate spoken response
    Speech-->>User: Voice explanation
```

---

## 🏛️ Government Data Sources

SchemeSaathi AI aims to prioritize authoritative government information.

| Source | Purpose |
|---|---|
| [myScheme](https://www.myscheme.gov.in/) | Government scheme discovery |
| [National Portal of India](https://www.india.gov.in/) | Government information |
| [Digital India](https://www.digitalindia.gov.in/) | Digital public services |

### Data Integrity Principles

- Use official government sources wherever possible.
- Record the source URL for each scheme.
- Store the last verified date.
- Recheck information before presenting time-sensitive claims.
- Do not fabricate missing eligibility conditions.
- Clearly communicate when information cannot be verified.

---

## 🔌 API Documentation

Proposed backend API endpoints:

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Application health |
| POST | `/api/voice/transcribe` | Speech transcription |
| POST | `/api/chat` | Conversational AI |
| POST | `/api/schemes/search` | Scheme discovery |
| POST | `/api/schemes/eligibility` | Eligibility assessment |
| GET | `/api/schemes/{id}` | Scheme details |
| GET | `/api/languages` | Supported languages |
| POST | `/api/voice/synthesize` | Generate speech |

### Example Chat Request

```json
{
  "message": "I am a farmer from Maharashtra. What schemes are available?",
  "language": "en",
  "context": {
    "state": "Maharashtra",
    "occupation": "Farmer"
  }
}
```

### Example Response

```json
{
  "success": true,
  "message": "Here are some potentially relevant schemes.",
  "schemes": [
    {
      "name": "Example Scheme",
      "eligibility_status": "needs_verification",
      "official_source": "https://www.india.gov.in/",
      "benefits": "Refer to the official scheme information."
    }
  ]
}
```

*Examples are illustrative API contracts, not live API responses or verified scheme records.*

---

## 🔐 Privacy and Security

SchemeSaathi AI may process personal information during eligibility assessments. Protecting user information is essential.

Security principles:

- Never expose API keys in frontend code.
- Use HTTPS for communication.
- Validate and sanitize user inputs.
- Apply authentication where required.
- Restrict access to personal information.
- Avoid collecting unnecessary personal data.
- Do not store voice recordings without appropriate consent.
- Protect database credentials.
- Use secure session management.
- Provide clear privacy information to users.

### AI Safety and Reliability

The assistant must:

- Never guarantee government scheme approval.
- Never invent benefits or eligibility requirements.
- Avoid presenting outdated information as current.
- Clearly identify missing or uncertain information.
- Direct users to official government portals for final confirmation.

---

## 👥 Real-World Use Cases

<details>
<summary><strong>🌾 Farmers</strong></summary>

Discover agricultural subsidies, crop insurance, and financial assistance programmes.

</details>

<details>
<summary><strong>🎓 Students</strong></summary>

Discover educational scholarships, fee assistance, and student welfare programmes.

</details>

<details>
<summary><strong>👩 Women</strong></summary>

Explore financial assistance, entrepreneurship support, and welfare programmes.

</details>

<details>
<summary><strong>👴 Senior Citizens</strong></summary>

Discover pension, healthcare, and social security programmes.

</details>

<details>
<summary><strong>🏪 Small Business Owners</strong></summary>

Explore government-backed business support, subsidies, and financing programmes.

</details>

---

## 📊 Impact and Success Metrics

Our objective is to make government scheme discovery more accessible and understandable.

We will measure success using:

| Metric | What We Measure |
|---|---|
| Discovery Accuracy | Recommendations supported by relevant official sources |
| Eligibility Quality | Correct identification of potentially applicable criteria |
| Voice Completion Rate | Users completing discovery primarily through voice |
| Language Coverage | Successful conversations in supported languages |
| Task Completion | Users discovering at least one relevant scheme |
| User Satisfaction | Feedback on clarity and usefulness |
| Time Saved | Reduction in discovery time compared with manual searching |

### Expected Social Impact

- Improved awareness of government welfare programmes.
- Reduced language barriers.
- Better access for rural communities.
- More accessible digital public services.
- Easier understanding of eligibility and application procedures.

---



## ⚠️ Limitations and Disclaimer

SchemeSaathi AI is an informational assistance platform.

- It is not an official government application.
- It does not guarantee eligibility or approval.
- Final eligibility decisions belong to the relevant government authorities.
- Government schemes and requirements may change.
- Users should verify details through official government sources before applying.

The application must clearly distinguish AI-generated explanations from verified government information.

---

## 🤝 Contributing

Contributions, ideas, and suggestions are welcome!

You can contribute by:

1. Forking the repository.
2. Creating a feature branch.
3. Making your changes.
4. Testing your implementation.
5. Submitting a pull request.

### Contribution Workflow

```bash
git fork YOUR_USERNAME/SchemeSaathi-AI

git checkout -b feature/your-feature-name

git add .

git commit -m "feat: describe your contribution"

git push origin feature/your-feature-name
```

Open a pull request describing your changes.

### Contribution Ideas

- Indian language support.
- Voice recognition improvements.
- Government scheme data integration.
- Eligibility matching improvements.
- Accessibility improvements.
- UI/UX enhancements.
- Security improvements.

---

## 📜 License

Add an appropriate `LICENSE` file to the repository before publishing.

The licensing terms should reflect the project's intended source-code distribution and contribution policy.

---

## 🙌 Acknowledgements

We acknowledge the public digital infrastructure and government information resources that make this initiative possible.

Special recognition to:

- Government of India digital initiatives.
- myScheme.
- National Portal of India.
- Open-source developers and AI communities.
- The Voice-First AI Hackathon community.

---

## ❤️ Our Mission

<p align="center">
  <h3 align="center">Technology should remove barriers, not create them.</h3>
  <p align="center">
    We believe every citizen deserves equal access to information about government benefits, regardless of language, location, or digital literacy.
  </p>
  <h3 align="center">SchemeSaathi AI 🇮🇳</h3>
  <p align="center"><strong>Your Voice. Your Language. Your Government Benefits.</strong></p>
</p>

---

<p align="center">
  Made with ❤️ for a more accessible Digital India.
</p>

<p align="center">
  ⭐ If you find this project interesting, consider giving the repository a star!
</p>
