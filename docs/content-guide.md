# Content and publication guide

## Source of truth

Professional content comes from the owner's résumé dated 2026-12-16 (`DANG-BAO-PHONG-TopCV.vn-161226.130813.pdf`). The file is **not** in this repository: it holds private contact details. When the résumé changes, update the typed modules below and `resumeSource` in `metrics.ts`.

| Module in `frontend/src/data/` | Holds |
| --- | --- |
| `types.ts` | `Localized`, `EngineeringMetric`, `ProfessionalExperience`, `ProjectSummary`, `TechnicalCapability`, `Education`, `Certification`, `Award` |
| `profile.ts` | Identity, headline, disciplines, tagline, summary, public links |
| `metrics.ts` | Every figure on the site, once |
| `experience.ts` | Employers, roles, dates and statements |
| `projects.ts` | Projects, in display order |
| `background.ts` | Capability groups, education, certifications, awards |
| `content.ts` | Re-exports, ApexVoid products and the `publicProfile` contract |

Each localized value carries `en` and `vi` together (`text(en, vi)`; `same(value)` for names and identifiers), so one locale cannot be updated without the other being visible in the same place. Interface labels are in `src/i18n/copy.ts`.

## Figures

A metric has a value, unit, optional starting value, label, context, the employer or project it belongs to and the résumé section it came from. Pages show figures by id; they never retype them.

- Keep before-and-after values where the résumé gives them (`30 → 7 min`).
- Do not add figures from different employers or periods together, or merge two achievements.
- `careerYears` is computed from December 2018 to the résumé date. Overlapping roles are not summed.
- Statements may repeat a figure in prose. A unit test fails if prose contains a percentage that is not in the registry.

## Writing rules

- Use the actual employment titles. “Solution Architect” is a role on ApexVoid and a direction, never a past job title.
- Homepage: project summaries of roughly 25–45 words, bullets of 15–30, one short introduction per section. `**bold**` marks the technology or result a reader scans for.
- Do not add ratings, unverified certifications, trading performance or private financial data.
- Infomart Data Stream: add implementation detail (language, polling, checkpoints, recovery) only from documentation the owner has approved, and do not describe it as CDC or real-time.

## Publication safety

- The only public contact address is the one in `profile.ts`. No phone number, personal address or other email goes into the repository, tests included. `scripts/check-artifacts.mjs` fails the build on a Vietnamese phone-number pattern, another email address or a second PDF.
- `public/resume.pdf` is the downloadable résumé. Replace it only with a version the owner has approved for publication, at the same path.
- Architecture drawings are in `src/assets/diagrams/`. The owner asked for the CCSS, Zalo–Genesys and OpenSIPS drawings to be shown (2026-12-16). Keep a dark canvas behind them: their text is white.
- Do not add further enterprise diagrams, screenshots, internal endpoints, customer data or operational detail without publication approval.
- The public profile export is an allowlist. Never add phone, banking, private customer, account, credential, internal endpoint or infrastructure details to it.

## Before release

- Approve the project summaries: they condense résumé bullets and are not quoted text.
- Review the Vietnamese copy.
- The existing public résumé still shows older titles and dates, and a phone number. Decide on its replacement.
- Confirm that the overlap between PLS (to January 2023) and INCEPTIONLABS (from May 2022) should be shown as recorded.
