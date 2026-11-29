# System Architecture

## 1. Purpose

This document describes the proposed architecture for SchemeSaathi AI: a multilingual, voice-first assistant that helps citizens discover potentially relevant Indian government welfare schemes through natural conversation.

The architecture is based on the project README. It is a design proposal and must be checked against the actual repository before implementation-specific assumptions are made.

## 2. Architectural goals

- Make voice the primary interaction method while retaining a text fallback.
- Support multiple Indian languages.
- Ask conversational follow-up questions when important information is missing.
- Separate language-model reasoning from deterministic eligibility rules.
- Keep scheme information structured and traceable to sources.
- Show uncertainty, source links, and verification dates.
- Protect personal information and provider credentials.
- Keep the frontend, AI orchestration, speech services, and scheme data loosely coupled.

## 3. High-level component view

```mermaid
flowchart TB
    Citizen["Citizen"] --> UI["Responsive Web Frontend"]
    UI --> Voice["Voice Interaction Layer"]
    Voice --> ASR["Speech-to-Text Provider"]
    ASR --> Orchestrator["Backend Conversation API"]
    UI --> Orchestrator
    Orchestrator --> Context["Conversation Context Manager"]
    Context --> AI["AI Intent and Response Service"]
    AI --> Matcher["Scheme Retrieval and Eligibility Matcher"]
    Matcher --> Store["Scheme Data Store"]
    Store --> Provenance["Source and Verification Metadata"]
    Provenance --> Matcher
    AI --> Orchestrator
    Orchestrator --> TTS["Text-to-Speech Provider"]
    TTS --> UI
    Orchestrator --> UI
```

## 4. Component responsibilities

| Component | Responsibility | Boundary |
|---|---|---|
| Frontend | Language selection, microphone controls, transcript, scheme cards, text fallback | Must not contain secret provider keys |
| Voice interaction layer | Capture audio, manage recording state, send audio for transcription, play synthesized speech | Browser/device capabilities vary |
| Speech recognition (ASR) | Convert supported-language speech into text | Provider-specific language and audio limits apply |
| Backend API | Validate requests, orchestrate services, enforce access controls | Owns trusted server-side operations |
| Conversation context manager | Track the information provided in the current conversation | Store only what is necessary |
| AI service | Interpret intent, identify missing details, produce understandable explanations | Must not invent authoritative scheme facts |
| Scheme retrieval | Retrieve relevant scheme records | Search results must retain source provenance |
| Eligibility matcher | Compare known user facts against structured criteria | Return potential status, not official approval |
| Scheme data store | Store scheme descriptions, criteria, benefits, documents, and links | Must support versioning and verification metadata |
| Source verification layer | Track source URLs, verification dates, and source authority | Must make stale or missing verification visible |
| Speech synthesis (TTS) | Convert response text into speech | Provider-specific voices and language coverage apply |

## 5. Main request flow

1. The user selects a preferred language.
2. The user speaks or types a question.
3. If voice is used, the frontend submits audio to the speech transcription service through the backend.
4. The backend receives a transcript and conversation context.
5. The AI service identifies the user's intent and known attributes.
6. If a required attribute is missing, the assistant asks a focused follow-up question.
7. Once sufficient context exists, scheme retrieval finds relevant records.
8. The eligibility matcher evaluates available user facts against recorded criteria.
9. The response composer prepares a plain-language explanation with source references and uncertainty.
10. The backend returns text and, when requested, obtains synthesized speech.
11. The frontend presents the response, scheme details, source links, and verification dates.

## 6. Eligibility assessment design

Eligibility matching should not rely solely on free-form LLM reasoning.

Recommended approach:
- Store eligibility conditions as structured criteria where possible.
- Normalize known user facts into explicit attributes.
- Evaluate deterministic conditions in application code.
- Use the AI service to explain the result in the selected language.
- Return `potentially_eligible`, `not_enough_information`, or `criteria_not_met` only when the underlying data supports that conclusion.
- Use `needs_verification` when scheme criteria are incomplete, ambiguous, or stale.

The final decision belongs to the relevant government authority.

## 7. Suggested logical backend modules

```text
backend/
└── app/
    ├── api/                 # HTTP routes and request validation
    ├── core/                # Settings, logging, shared configuration
    ├── services/
    │   ├── speech_service   # ASR/TTS provider adapters
    │   ├── ai_service       # Intent and response orchestration
    │   ├── scheme_service   # Scheme retrieval and details
    │   └── eligibility_service
    ├── models/              # Request/response and persistence models
    ├── database/            # Database connection and repositories
    └── main.py              # Application entry point
```

This is a suggested module layout from the project concept, not a verified repository tree.

## 8. External integrations

Potential integrations named in the project README:
- myScheme — government scheme discovery.
- National Portal of India — government information.
- Digital India — digital public-service information.
- An AI language-model provider.
- Multilingual speech-to-text and text-to-speech providers.

Do not assume that a public website provides an API, permits automated extraction, or offers a particular service-level guarantee. Confirm terms, access methods, and data reuse permissions before integration.

## 9. Deployment view

The README suggests Vercel for the frontend and Render for the backend. A possible deployment arrangement is:

```text
Browser
  |
  v
Frontend hosting (e.g. Vercel)
  |
  | HTTPS API requests
  v
Backend hosting (e.g. Render)
  |             |
  v             v
PostgreSQL     AI / ASR / TTS providers
```

Production configuration should include HTTPS, restricted CORS origins, secret management, health checks, structured logs, database backups, and environment-specific settings.

## 10. Architecture decisions to finalize

- Actual frontend framework and build tool.
- Actual backend framework and API prefix/versioning.
- AI provider, model, retention settings, and regional processing.
- ASR/TTS providers and supported language codes.
- Database provider and migration tool.
- Authentication requirements and account model.
- Whether audio is processed transiently or stored with explicit consent.
- Source ingestion method and verification workflow.
- Hosting regions, retention periods, and operational monitoring.
