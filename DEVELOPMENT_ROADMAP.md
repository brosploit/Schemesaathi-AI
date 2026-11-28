# Development Roadmap

## 1. Purpose and status

This roadmap translates the SchemeSaathi AI concept into implementation phases. It is a proposed plan, not a statement that any milestone is already complete.

## 2. Product principles

1. Voice-first, with a usable text fallback.
2. Indian-language accessibility.
3. Source-backed scheme information.
4. Deterministic eligibility checks wherever possible.
5. Honest uncertainty and no promise of government approval.
6. Privacy and security built into the first usable release.

## 3. Phases

### Phase 0 — Repository and product baseline

**Deliverables**
- Confirm frontend and backend frameworks.
- Confirm deployment targets and environment configuration.
- Add project setup instructions and `.env.example`.
- Establish formatting, linting, and test commands.
- Confirm supported languages against selected providers.

**Acceptance criteria**
- A new developer can install dependencies using documented steps.
- No real secrets are stored in Git.
- README and documentation reflect the actual repository.

### Phase 1 — Core scheme discovery

**Deliverables**
- Define the initial scheme record format.
- Add a small, manually verified dataset for the prototype.
- Implement scheme search and scheme detail retrieval.
- Display source URL and verification date.
- Add basic backend health endpoint.

**Acceptance criteria**
- Search returns only records in the dataset.
- Every displayed scheme has traceable source metadata.
- Missing facts are shown as unknown, not fabricated.

### Phase 2 — Conversational assistant

**Deliverables**
- Implement chat endpoint and conversation orchestration.
- Detect user intent and extract relevant context.
- Ask follow-up questions when required information is missing.
- Connect retrieval to the conversation response.
- Add source-backed scheme cards or summaries.

**Acceptance criteria**
- The assistant can handle a simple scheme-discovery conversation.
- It asks for missing information instead of guessing.
- It distinguishes a relevant scheme from confirmed eligibility.

### Phase 3 — Voice-first interaction

**Deliverables**
- Add speech-to-text integration.
- Add text-to-speech integration.
- Add microphone state, transcript, playback, repeat, and interruption controls.
- Retain text input as a fallback.
- Test language selection and provider limitations.

**Acceptance criteria**
- A user can complete a basic discovery flow primarily through voice.
- Transcription failures have a usable text fallback.
- The application communicates unsupported language or provider errors clearly.

### Phase 4 — Eligibility assessment

**Deliverables**
- Structure supported eligibility criteria.
- Implement deterministic rule evaluation.
- Return matched, unmet, and unconfirmed criteria.
- Include source/version references in assessment output.
- Add tests for boundary values and missing data.

**Acceptance criteria**
- Results are reproducible for the same inputs and scheme version.
- Missing criteria produce an incomplete or verification-needed status.
- No response describes the result as official approval.

### Phase 5 — User experience and optional accounts

**Deliverables**
- Improve responsive layout and accessibility.
- Add preferred language settings.
- Consider saved schemes and conversation history.
- Add authentication only if required by product scope.
- Implement retention and deletion controls before retaining user history.

**Acceptance criteria**
- Voice and text experiences remain usable on supported screen sizes.
- Users can understand and control any retained history.
- User-owned records are protected by server-side authorization.

### Phase 6 — Reliability, security, and deployment

**Deliverables**
- Add automated tests and CI checks.
- Add rate limiting, upload validation, and safe error handling.
- Review provider data handling and secret management.
- Configure production CORS, HTTPS, monitoring, and backups.
- Conduct source accuracy and multilingual quality reviews.

**Acceptance criteria**
- Security checklist in `PRIVACY_SECURITY.md` is reviewed.
- Critical flows have automated tests.
- Production secrets are configured outside source control.
- Scheme recommendations show provenance and verification state.

## 4. Suggested priority order

| Priority | Work item | Reason |
|---|---|---|
| P0 | Verified scheme data and source metadata | Prevents unsupported claims |
| P0 | Basic search and scheme details | Establishes the core product value |
| P0 | Conversation flow with clarification | Enables situation-first discovery |
| P0 | Privacy-safe backend configuration | Protects users and credentials |
| P1 | Voice transcription and synthesis | Delivers the primary interaction model |
| P1 | Structured eligibility matching | Improves recommendation quality |
| P1 | Multilingual quality testing | Validates language accessibility |
| P2 | Saved schemes and conversation history | Adds continuity |
| P2 | Analytics and impact measurement | Helps evaluate usefulness |

## 5. Quality and evaluation metrics

The project README identifies these intended measures:
- Discovery accuracy: recommendations supported by relevant official sources.
- Eligibility quality: correct identification of potentially applicable criteria.
- Voice completion rate: discovery completed primarily through voice.
- Language coverage: successful conversations in supported languages.
- Task completion: users discovering at least one relevant scheme.
- User satisfaction: feedback on clarity and usefulness.
- Time saved: reduction in discovery time compared with manual searching.

Define measurement methods and privacy-safe event collection before collecting analytics.

## 6. Testing strategy

### Unit tests
- Eligibility rule operators and boundary conditions.
- Input normalization and language-code validation.
- Scheme version and source status handling.
- Request and response validation.

### Integration tests
- API-to-database operations.
- API-to-AI provider adapter.
- API-to-ASR/TTS adapters.
- Retrieval and source metadata propagation.

### End-to-end tests
- Text-based discovery.
- Voice-based discovery.
- Missing-information follow-up.
- No-result and provider-failure states.
- Stale or unverified scheme handling.

### Human review
- Native or fluent speaker review for supported languages.
- Review of translations of eligibility criteria.
- Manual verification of scheme facts against official sources.
- Accessibility review of voice and text flows.

## 7. Release gates

Do not label the product production-ready until:
- Scheme records have documented official sources.
- Unverified information is visibly identified.
- AI responses do not claim guaranteed eligibility.
- User data handling and retention are documented.
- Secrets and access controls have been reviewed.
- Core flows pass automated and human testing.
