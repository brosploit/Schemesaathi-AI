# Government Data Governance

## 1. Purpose

SchemeSaathi AI depends on accurate government scheme information. This document defines how scheme records should be sourced, checked, represented, and refreshed.

The project README identifies myScheme, the National Portal of India, and Digital India as intended reference sources. Their inclusion here does not imply that an API, feed, or permission for automated extraction is available.

## 2. Source priority

Prioritize:
1. The official scheme page or notification from the responsible government department.
2. Official central or state government portals that reproduce or link to the scheme details.
3. Official application portals and government-issued guidelines.
4. Secondary sources only as discovery aids, not as the final authority for eligibility claims.

Potential portals named in the project README:
- [myScheme](https://www.myscheme.gov.in/)
- [National Portal of India](https://www.india.gov.in/)
- [Digital India](https://www.digitalindia.gov.in/)

## 3. Minimum scheme record

Where available, capture:

| Field | Description |
|---|---|
| Official scheme name | Exact name used by the responsible authority |
| Department | Responsible ministry, department, or agency |
| Government level | Central or state |
| Applicable geography | State, district, or nationwide scope |
| Category | Education, agriculture, healthcare, employment, etc. |
| Benefits | Assistance described by the official source |
| Eligibility | Conditions and exclusions |
| Required documents | Documents explicitly listed by the authority |
| Application procedure | Officially documented steps |
| Official application URL | Direct official destination, if available |
| Source URL | Page or document supporting the record |
| Verification date | Date the source was last checked |
| Record status | Draft, verified, stale, disputed, archived |

Do not fill unknown fields with guesses. Use an explicit unknown or unavailable state.

## 4. Verification workflow

```mermaid
flowchart TD
    A["Discover scheme"] --> B["Locate responsible official source"]
    B --> C{"Official source available?"}
    C -->|No| D["Keep as unverified lead; do not present as confirmed"]
    C -->|Yes| E["Extract scheme facts and criteria"]
    E --> F["Cross-check key details"]
    F --> G{"Conflicts or missing details?"}
    G -->|Yes| H["Flag for manual review"]
    G -->|No| I["Save source URL and checked date"]
    I --> J["Publish verified record"]
    H --> K["Mark disputed or needs verification"]
```

## 5. Verification rules

- Keep the exact URL used to support each material claim.
- Record when the source was last checked.
- Recheck time-sensitive details before presenting them as current.
- Preserve source wording for legal or technical criteria; provide a separate plain-language explanation.
- Record conflicting sources rather than silently choosing one.
- Treat expired deadlines and discontinued schemes carefully.
- Do not infer that a scheme is open merely because its information page remains online.
- Keep a history of material changes through scheme versions.

## 6. Eligibility data quality

Eligibility criteria should be represented as structured facts only when the official source makes them sufficiently clear.

For each criterion, retain:
- Attribute being evaluated.
- Operator or comparison rule.
- Expected value or range.
- Whether it is mandatory.
- Supporting source reference.
- Any qualification, exception, or ambiguity.

If a criterion cannot be represented reliably, mark it for manual explanation or verification rather than forcing it into a simplistic rule.

## 7. Language and translation

- Preserve the official scheme name.
- Translate explanations into the selected language without changing the meaning of eligibility conditions.
- Keep important official terms in parentheses when translation may be ambiguous.
- Do not translate a generated summary as though it were an official government translation.
- Where available, link to the official language version.

## 8. Refresh and stale-data handling

A production implementation should define refresh intervals based on scheme volatility and available source mechanisms. The project README requires rechecking time-sensitive information but does not define a fixed schedule.

At minimum:
- Mark records stale when their verification date exceeds the project's chosen threshold.
- Recheck deadlines, benefit amounts, eligibility criteria, and application links before surfacing them as current.
- Keep the last-known information visible only with a clear stale/unverified warning.
- Do not automatically delete historical versions needed to explain previous assessments.

## 9. Data ingestion constraints

Before crawling, scraping, or importing:
- Review the source website's terms and access rules.
- Check for an official API or downloadable data source.
- Respect robots and rate limits where applicable.
- Avoid bypassing authentication or technical restrictions.
- Keep provenance for every imported record.
- Provide a manual review path for uncertain or conflicting content.

## 10. User-facing source presentation

Every recommendation should show, where available:
- Scheme name.
- Why it may be relevant.
- Key eligibility conditions and missing information.
- Benefits and application guidance.
- Official source link.
- Last verification date.
- A clear statement that final eligibility and approval are determined by the responsible authority.
