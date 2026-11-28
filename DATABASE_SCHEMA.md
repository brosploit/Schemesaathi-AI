# Database Schema

## 1. Status

This is a **proposed logical data model**, not a migration file or a description of an existing database. The project README suggests PostgreSQL / Supabase but does not confirm a selected database or current schema.

The model prioritizes traceable scheme information, structured eligibility criteria, and optional conversation history.

## 2. Design principles

- Keep scheme facts separate from user conversation data.
- Store official source references and verification dates.
- Support multiple sources and revisions for a scheme.
- Represent eligibility conditions as structured records when possible.
- Avoid collecting identity or sensitive attributes unless necessary.
- Keep voice recordings out of persistent storage by default.
- Use stable IDs and timestamps for auditability.

## 3. Entity relationship overview

```mermaid
erDiagram
    SCHEMES ||--o{ SCHEME_VERSIONS : has
    SCHEME_VERSIONS ||--o{ ELIGIBILITY_CRITERIA : defines
    SCHEME_VERSIONS ||--o{ SCHEME_BENEFITS : describes
    SCHEME_VERSIONS ||--o{ REQUIRED_DOCUMENTS : requires
    SCHEME_VERSIONS ||--o{ SCHEME_SOURCES : cites
    SOURCES ||--o{ SCHEME_SOURCES : referenced_by
    USERS ||--o{ CONVERSATION_SESSIONS : owns
    CONVERSATION_SESSIONS ||--o{ CONVERSATION_MESSAGES : contains
    CONVERSATION_SESSIONS ||--o{ ELIGIBILITY_ASSESSMENTS : records
    SCHEME_VERSIONS ||--o{ ELIGIBILITY_ASSESSMENTS : assessed_against
```

## 4. Proposed tables

### `schemes`

One stable identity per government scheme.

| Column | Suggested type | Notes |
|---|---|---|
| `id` | UUID, primary key | Internal identifier |
| `slug` | VARCHAR, unique | Stable URL-friendly key |
| `official_name` | TEXT | Official scheme name |
| `department` | TEXT, nullable | Responsible department |
| `government_level` | VARCHAR | Central, state, or other defined scope |
| `state_code` | VARCHAR, nullable | Applicable state when state-specific |
| `category` | VARCHAR, nullable | Agriculture, education, healthcare, etc. |
| `is_active` | BOOLEAN | Whether the record is currently presented as active |
| `created_at` | TIMESTAMPTZ | Creation time |
| `updated_at` | TIMESTAMPTZ | Last update |

### `scheme_versions`

Versioned content for a scheme so changes do not silently overwrite prior information.

| Column | Suggested type | Notes |
|---|---|---|
| `id` | UUID, primary key | Version identifier |
| `scheme_id` | UUID, foreign key | References `schemes.id` |
| `version_number` | INTEGER | Incrementing version |
| `summary` | TEXT | Plain-language description |
| `benefits_summary` | TEXT, nullable | Benefit description |
| `application_steps` | JSONB, nullable | Ordered steps, if structured |
| `effective_from` | DATE, nullable | Known effective date |
| `effective_to` | DATE, nullable | Known end date |
| `verification_status` | VARCHAR | Pending, verified, stale, disputed |
| `verified_at` | TIMESTAMPTZ, nullable | Last verification timestamp |
| `created_at` | TIMESTAMPTZ | Version creation time |

Suggested unique constraint: (`scheme_id`, `version_number`).

### `eligibility_criteria`

One row per criterion attached to a scheme version.

| Column | Suggested type | Notes |
|---|---|---|
| `id` | UUID, primary key | Criterion identifier |
| `scheme_version_id` | UUID, foreign key | References `scheme_versions.id` |
| `attribute_key` | VARCHAR | e.g. `state`, `age`, `occupation` |
| `operator` | VARCHAR | e.g. `equals`, `in`, `gte`, `lte`, `document_required` |
| `expected_value` | JSONB | Structured expected value |
| `description` | TEXT | Human-readable explanation |
| `is_mandatory` | BOOLEAN | Whether criterion is mandatory |
| `source_reference_id` | UUID, nullable | Evidence for this criterion |

Avoid evaluating unsupported or ambiguous operators as if they were certain.

### `scheme_benefits`

| Column | Suggested type | Notes |
|---|---|---|
| `id` | UUID, primary key | Benefit identifier |
| `scheme_version_id` | UUID, foreign key | Related scheme version |
| `description` | TEXT | Benefit description |
| `amount_value` | NUMERIC, nullable | Numeric amount when verified |
| `amount_currency` | CHAR(3), nullable | Currency code |
| `frequency` | VARCHAR, nullable | One-time, monthly, annual, etc. |
| `conditions` | TEXT, nullable | Conditions or caveats |

### `required_documents`

| Column | Suggested type | Notes |
|---|---|---|
| `id` | UUID, primary key | Document identifier |
| `scheme_version_id` | UUID, foreign key | Related scheme version |
| `document_name` | TEXT | Document name |
| `is_mandatory` | BOOLEAN | Whether required |
| `notes` | TEXT, nullable | Additional explanation |

### `sources`

A reusable record for a source website or document.

| Column | Suggested type | Notes |
|---|---|---|
| `id` | UUID, primary key | Source identifier |
| `name` | TEXT | Source name |
| `base_url` | TEXT | Official source URL |
| `source_type` | VARCHAR | Government portal, department page, document |
| `authority_level` | VARCHAR | Internal source-quality classification |
| `created_at` | TIMESTAMPTZ | Creation time |

### `scheme_sources`

Connects scheme versions to supporting source records.

| Column | Suggested type | Notes |
|---|---|---|
| `id` | UUID, primary key | Link identifier |
| `scheme_version_id` | UUID, foreign key | Scheme version |
| `source_id` | UUID, foreign key | Source |
| `source_url` | TEXT | Exact supporting page/document URL |
| `source_title` | TEXT, nullable | Page or document title |
| `checked_at` | TIMESTAMPTZ, nullable | Last checked time |
| `notes` | TEXT, nullable | What the source supports |

### `users` (optional)

Only add accounts if the product requires saved preferences or cross-session history.

| Column | Suggested type | Notes |
|---|---|---|
| `id` | UUID, primary key | Internal user identifier |
| `preferred_language` | VARCHAR, nullable | Selected language |
| `created_at` | TIMESTAMPTZ | Account creation |
| `updated_at` | TIMESTAMPTZ | Last update |

Do not add unnecessary identity fields by default.

### `conversation_sessions`

| Column | Suggested type | Notes |
|---|---|---|
| `id` | UUID, primary key | Session identifier |
| `user_id` | UUID, nullable, foreign key | Null for anonymous sessions |
| `language` | VARCHAR | Conversation language |
| `created_at` | TIMESTAMPTZ | Session start |
| `expires_at` | TIMESTAMPTZ, nullable | Retention/expiry boundary |

### `conversation_messages`

| Column | Suggested type | Notes |
|---|---|---|
| `id` | UUID, primary key | Message identifier |
| `session_id` | UUID, foreign key | Parent session |
| `role` | VARCHAR | User or assistant |
| `content` | TEXT | Message text |
| `created_at` | TIMESTAMPTZ | Message time |

Conversation retention should be configurable and disclosed. Do not store raw audio in this table.

### `eligibility_assessments`

| Column | Suggested type | Notes |
|---|---|---|
| `id` | UUID, primary key | Assessment identifier |
| `session_id` | UUID, nullable, foreign key | Related session |
| `scheme_version_id` | UUID, foreign key | Exact scheme version assessed |
| `status` | VARCHAR | Potential, unmet, incomplete, needs verification |
| `input_snapshot` | JSONB | Minimal attributes used for this assessment |
| `matched_criteria` | JSONB | Criteria supported by the provided information |
| `unconfirmed_criteria` | JSONB | Missing or uncertain criteria |
| `created_at` | TIMESTAMPTZ | Assessment time |

The input snapshot may contain personal information. Apply access controls, retention limits, and data minimization.

## 5. Indexing suggestions

- Unique index on `schemes.slug`.
- Index on `schemes.category`, `government_level`, and `state_code`.
- Index on `scheme_versions.scheme_id` and `verification_status`.
- Index on `eligibility_criteria.scheme_version_id`.
- Index on `scheme_sources.scheme_version_id` and `source_id`.
- Index on `conversation_messages.session_id, created_at`.
- Index on `eligibility_assessments.scheme_version_id, created_at`.

Add full-text or trigram search only after selecting the database and measuring search needs.

## 6. Data integrity rules

- A scheme version must reference an existing scheme.
- A scheme version should not be marked verified without at least one supporting source reference.
- Keep source URL and checked date with the exact version they support.
- Do not overwrite old criteria without creating a new version or audit record.
- Unknown values must remain unknown; do not silently substitute defaults.
- Eligibility results must identify the version used for assessment.

## 7. Implementation decisions still required

- UUID generation strategy.
- ORM and migration tool.
- Whether users and conversation history are needed in the prototype.
- Retention periods and deletion workflow.
- Full-text search strategy.
- Whether scheme ingestion is manual, semi-automated, or API-based.
- Database row-level security and role model, if using Supabase.
