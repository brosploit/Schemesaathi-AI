# SchemeSaathi AI — Documentation

> **Your Voice. Your Language. Your Government Benefits.**

This folder contains the technical and product documentation for **SchemeSaathi AI**, a multilingual, voice-first government scheme discovery assistant for India.

## Documentation index

| Document | Purpose |
|---|---|
| [ARCHITECTURE.md](./ARCHITECTURE.md) | System components, data flow, boundaries, and deployment view |
| [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) | Proposed REST endpoints, request/response contracts, and errors |
| [DATABASE_SCHEMA.md](./DATABASE_SCHEMA.md) | Proposed logical data model for schemes, sources, eligibility, and conversations |
| [PRIVACY_SECURITY.md](./PRIVACY_SECURITY.md) | Privacy principles, security controls, and AI reliability safeguards |
| [DATA_GOVERNANCE.md](./DATA_GOVERNANCE.md) | Government source handling, verification, freshness, and provenance |
| [DEVELOPMENT_ROADMAP.md](./DEVELOPMENT_ROADMAP.md) | Phased implementation plan and acceptance criteria |

## Project summary

SchemeSaathi AI helps people describe their circumstances in a supported Indian language and discover government welfare programmes that may be relevant to them. The intended experience is conversational and voice-first, with text as an accessible fallback.

The project concept includes:
- Speech-to-text and text-to-speech interaction.
- Marathi, Hindi, English, Gujarati, Tamil, and Telugu language support.
- Conversational collection of relevant user context.
- Scheme discovery and potential eligibility matching.
- Source-backed scheme explanations and application guidance.
- Clear communication of uncertainty and verification dates.

## Important status note

The source project README describes a **hackathon prototype** and labels the architecture, stack, API endpoints, and project structure as suggested or proposed. This documentation therefore defines a **proposed design**, not proof that these components or endpoints are already implemented.

Before treating any contract as production-ready, reconcile it with the actual repository code, selected providers, database migrations, and deployment configuration.

## Suggested technology direction

The README lists the following as suggested technologies, not confirmed implementation choices:

- Frontend: React / Next.js and Tailwind CSS
- Backend: Python / FastAPI
- AI: LLM API
- Speech: multilingual speech recognition and synthesis services
- Database: PostgreSQL / Supabase
- Deployment: Vercel + Render

## Core reliability rule

A recommendation means **potential relevance**, not official eligibility approval. The application must not guarantee benefits, invent criteria, or present unverified information as current. Users should be directed to the responsible official source for final confirmation.

## Updating these documents

When implementation decisions change:
1. Update the relevant architecture or API document.
2. Update the logical schema and migration notes together.
3. Record provider-specific behavior and limitations.
4. Keep `.env.example` synchronized with configuration names.
5. Update the roadmap when a phase is completed.
