# API Documentation

## 1. Status and conventions

The endpoints in this document are **proposed API contracts** based on the project README. They are not evidence of deployed or implemented routes. Adjust paths, schemas, authentication, and provider behavior to match the actual backend.

Suggested base path: `/api`

- Transport: HTTPS in deployed environments.
- Payload format: JSON unless an endpoint explicitly accepts audio/multipart data.
- Character encoding: UTF-8.
- All timestamps should use ISO 8601 with timezone information.
- Do not expose AI, speech, or database credentials to the frontend.

## 2. Endpoint summary

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/health` | Health check |
| POST | `/voice/transcribe` | Convert submitted audio to text |
| POST | `/chat` | Continue a conversational scheme-discovery session |
| POST | `/schemes/search` | Search scheme records |
| POST | `/schemes/eligibility` | Assess potential eligibility |
| GET | `/schemes/{id}` | Retrieve scheme details |
| GET | `/languages` | List supported languages |
| POST | `/voice/synthesize` | Convert response text into speech |

The original README lists `/api/health`, `/api/voice/transcribe`, etc. This document treats `/api` as the base path, so the equivalent full route is `/api/health`, `/api/chat`, and so on.

## 3. Health check

### `GET /api/health`

Purpose: report whether the API process is responding.

Illustrative response:

```json
{
  "status": "ok"
}
```

Do not include secrets, internal stack traces, or sensitive infrastructure details in a public health response.

## 4. Speech transcription

### `POST /api/voice/transcribe`

Purpose: transcribe audio in a supported language.

Suggested request: `multipart/form-data`

| Field | Type | Required | Description |
|---|---|---:|---|
| `audio` | file | Yes | Audio payload |
| `language` | string | No | Preferred language code |
| `session_id` | string | No | Conversation session reference |

Illustrative response:

```json
{
  "success": true,
  "transcript": "माझ्या शेतीसाठी कोणत्या योजना आहेत?",
  "language": "mr"
}
```

Validate file type, size, duration, and provider limits. Avoid retaining raw audio unless the user has been clearly informed and the retention is necessary.

## 5. Conversational chat

### `POST /api/chat`

Purpose: understand the user's situation, ask clarifying questions, and return potentially relevant scheme information.

Illustrative request:

```json
{
  "message": "I am a farmer from Maharashtra. What schemes are available?",
  "language": "en",
  "context": {
    "state": "Maharashtra",
    "occupation": "Farmer"
  },
  "session_id": "optional-session-reference"
}
```

Illustrative response:

```json
{
  "success": true,
  "message": "I can help you explore potentially relevant agricultural schemes. Which district are you in?",
  "language": "en",
  "needs_clarification": true,
  "schemes": [],
  "sources": []
}
```

When results are available, a scheme item should contain, where known:
- Scheme identifier and official name.
- Department.
- Benefits summary.
- Eligibility summary and assessment status.
- Required documents.
- Application procedure.
- Official application or information URL.
- Source reference and last verification date.

The README's sample response uses `eligibility_status: "needs_verification"` and an `official_source` URL. The response shape above expands this into a clearer illustrative structure; it is not a finalized implementation contract.

## 6. Scheme search

### `POST /api/schemes/search`

Illustrative request:

```json
{
  "query": "agriculture financial assistance",
  "language": "en",
  "filters": {
    "state": "Maharashtra",
    "occupation": "Farmer",
    "category": "agriculture"
  },
  "page": 1,
  "page_size": 10
}
```

Illustrative response:

```json
{
  "success": true,
  "items": [],
  "page": 1,
  "page_size": 10,
  "total": 0
}
```

Search results should not imply eligibility. Search relevance and eligibility assessment are separate operations.

## 7. Eligibility assessment

### `POST /api/schemes/eligibility`

Illustrative request:

```json
{
  "scheme_id": "scheme-reference",
  "applicant": {
    "state": "Maharashtra",
    "district": "Jalgaon",
    "occupation": "Farmer"
  }
}
```

Illustrative response:

```json
{
  "success": true,
  "scheme_id": "scheme-reference",
  "assessment": "not_enough_information",
  "matched_criteria": [],
  "unconfirmed_criteria": ["landholding details"],
  "explanation": "More information is needed before assessing the listed criteria.",
  "source_url": "https://www.myscheme.gov.in/",
  "verified_at": null,
  "disclaimer": "This is an informational assessment, not an official approval."
}
```

Suggested assessment values:
- `potentially_eligible`
- `criteria_not_met`
- `not_enough_information`
- `needs_verification`

Only return a conclusive status when the structured criteria and user-provided information support it. A `potentially_eligible` result is not a guarantee of approval.

## 8. Scheme details

### `GET /api/schemes/{id}`

Returns a single scheme record with its available benefits, eligibility criteria, required documents, application steps, source links, and verification metadata.

If a record is unavailable, return a standard `404` response.

## 9. Supported languages

### `GET /api/languages`

Illustrative response:

```json
{
  "success": true,
  "languages": [
    {"code": "mr", "name": "Marathi"},
    {"code": "hi", "name": "Hindi"},
    {"code": "en", "name": "English"},
    {"code": "gu", "name": "Gujarati"},
    {"code": "ta", "name": "Tamil"},
    {"code": "te", "name": "Telugu"}
  ]
}
```

The project README names these six languages. Actual availability depends on the selected speech and AI providers and must be tested.

## 10. Speech synthesis

### `POST /api/voice/synthesize`

Illustrative request:

```json
{
  "text": "Here are some schemes you may want to explore.",
  "language": "en"
}
```

The response may be an audio stream or a short-lived URL, depending on the selected provider. Do not return permanent public URLs for private user content.

## 11. Error format

Suggested consistent error body:

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "The request could not be processed.",
    "request_id": "optional-reference"
  }
}
```

Suggested HTTP status codes:
- `400` — malformed request.
- `401` — authentication required or invalid.
- `403` — operation not permitted.
- `404` — resource not found.
- `413` — upload too large.
- `415` — unsupported media type.
- `422` — valid JSON but invalid field values.
- `429` — rate limit exceeded.
- `500` — unexpected server error.
- `502` / `503` — upstream provider unavailable.

Never send stack traces, API keys, raw provider errors, or personal data in public error messages.

## 12. API implementation checklist

- [ ] Confirm route names and API versioning.
- [ ] Define Pydantic or equivalent request/response schemas.
- [ ] Enforce request size and audio duration limits.
- [ ] Validate language codes against supported provider capabilities.
- [ ] Add rate limiting to expensive AI and speech endpoints.
- [ ] Add request IDs and privacy-safe logging.
- [ ] Define authentication and session expiration behavior.
- [ ] Add tests for missing, stale, and conflicting scheme data.
- [ ] Document actual response examples from the running application.
