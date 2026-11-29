# Privacy and Security

## 1. Purpose

SchemeSaathi AI may process information about a person's circumstances to help identify potentially relevant government schemes. This document defines baseline privacy and security expectations for the project.

It is a design checklist, not a legal compliance certification or a claim that controls are already implemented.

## 2. Privacy principles

### Data minimization
- Ask only for information needed to search or assess a particular scheme.
- Do not require account creation for basic discovery unless necessary.
- Avoid collecting government identity numbers, bank details, or document scans in the discovery flow.
- Do not collect precise location when state or district is sufficient.

### Transparency
- Explain what information is processed and why.
- Explain whether speech is sent to an external provider.
- Disclose whether conversation history is retained.
- Make clear that AI recommendations are informational and are not official approvals.

### Purpose limitation
- Use applicant context only for the requested discovery or eligibility-assessment purpose.
- Do not repurpose conversation content for unrelated profiling or marketing.

### Retention limitation
- Prefer transient audio processing.
- If conversation history is retained, define a retention period and deletion process.
- Do not keep voice recordings by default.
- Remove expired records according to the documented retention policy.

## 3. Secrets management

- Keep AI, ASR, TTS, and database credentials on the backend.
- Use environment variables or the hosting provider's secret manager.
- Keep `.env` files out of version control.
- Commit only placeholder values in `.env.example`.
- Rotate credentials if they are exposed.
- Never print secrets in logs or error responses.

## 4. Application security

- Enforce HTTPS in deployed environments.
- Validate request bodies, query parameters, language codes, and uploaded files.
- Apply strict upload size and duration limits to audio endpoints.
- Configure CORS with known frontend origins rather than wildcard origins in production.
- Use secure, short-lived sessions where sessions are required.
- Add rate limits to AI and speech endpoints to reduce abuse and unexpected cost.
- Apply authorization checks to saved profiles and conversation history.
- Use parameterized database queries or a safe ORM.
- Keep dependencies updated and scan for known vulnerabilities.
- Return generic public errors; keep diagnostic details in restricted server logs.

## 5. Authentication and access control

The project README says authentication should be applied where required; it does not specify an account system.

If accounts are introduced:
- Use a trusted authentication provider or a well-reviewed implementation.
- Store only the minimum profile information needed.
- Enforce authorization on every user-owned resource.
- Do not rely on frontend route guards as the only access control.
- If using Supabase, evaluate Row Level Security policies for every exposed table.
- Test that one user cannot read or modify another user's records.

## 6. Voice and third-party provider handling

Before selecting a speech or AI provider, review:
- Supported languages and dialects.
- Audio and text retention policies.
- Whether submitted content may be used for provider model training.
- Data processing region and subprocessors.
- Encryption and access controls.
- Rate limits, quotas, and failure behavior.
- Contractual terms and user-facing disclosure requirements.

Do not claim that audio is private, deleted, or never retained unless the selected provider's configuration and policy support that statement.

## 7. AI safety and reliability

The assistant must:
- Never guarantee government scheme approval.
- Never invent benefits, documents, deadlines, or eligibility requirements.
- Avoid presenting outdated information as current.
- Clearly identify missing, ambiguous, or unverified criteria.
- Separate retrieved official facts from generated explanations.
- Provide official source links and verification dates where available.
- Direct users to official government channels for final confirmation.

A model-generated answer must not override contradictory official source data.

## 8. Logging and monitoring

Logs should support debugging without unnecessarily recording personal information.

Recommended:
- Request ID and timestamp.
- Route and response status.
- Provider latency and error category.
- Non-sensitive operational metrics.

Avoid logging:
- API keys or authorization headers.
- Raw audio.
- Full conversation text unless explicitly justified and protected.
- Identity numbers, bank details, or uploaded document contents.

Restrict log access and define log retention.

## 9. Incident response

Prepare a basic process to:
1. Identify and contain the affected service or credential.
2. Revoke or rotate exposed secrets.
3. Determine which records or users may be affected.
4. Preserve only necessary investigation evidence with restricted access.
5. Notify affected parties or authorities when required by applicable obligations.
6. Record the incident, remediation, and preventive actions.

## 10. Pre-release checklist

- [ ] No secrets committed to Git.
- [ ] HTTPS enabled.
- [ ] CORS restricted to approved origins.
- [ ] Request validation and upload limits enabled.
- [ ] Rate limiting enabled for costly endpoints.
- [ ] Database access controls tested.
- [ ] Logs reviewed for accidental personal data.
- [ ] Audio retention behavior documented and tested.
- [ ] Provider privacy terms reviewed.
- [ ] Privacy notice accurately describes actual processing.
- [ ] AI responses show uncertainty and source references.
- [ ] Deletion and retention behavior tested.
