# Public profile contract

This repository owns the professional content. `frontend/contract/public-profile.json` is the part of it that the ApexVoid site may show on `apexvoid.net/portfolio/`. `mich43l.pro` remains the canonical portfolio.

## Ownership and flow

1. Content is edited here, in the typed modules under `frontend/src/data/`.
2. `pnpm export:public-profile` writes the contract from an explicit allowlist, and the change is reviewed in a pull request.
3. `apexvoid-web` copies the file at an approved commit (`pnpm sync:portfolio -- --ref <commit>`), records the commit and checksum, and reviews the difference in its own pull request.

There is no runtime call between the sites, no file is published on `mich43l.pro`, and nothing follows the latest branch automatically.

## Fields (schema 2.0.0)

| Field | Content |
| --- | --- |
| `schemaVersion` | `2.0.0` |
| `identity` | handle, display name, Vietnamese name, canonical URL |
| `localized.en` / `.vi` | headline, founder title, founder introduction, portfolio URL |
| `disciplines[]` | up to four localized terms |
| `metricsAsOf` | the month the figures are stated for, `YYYY-MM` |
| `metrics[]` (4) | id, value, unit, whether approximate, the employer or project it belongs to, and localized display value, label and context |
| `capabilities[]` (4) | area name and technologies, each one listed in the skills table |
| `featuredProjects[]` (4) | name, category, role, summary, technologies, optional outcome, portfolio anchor per language, source and website links |
| `professionalLinks[]` | GitHub and LinkedIn |
| `ecosystem` | ApexVoid, its URL and the founder relationship |

Every object is strict and every address must be HTTPS. The schema is `frontend/src/data/public-profile-schema.ts`.

## Privacy

The export picks each value by name. It never serializes `profile` or a project whole, so a field added to the content is not published until it is added to the allowlist and the schema. It leaves out email addresses, telephone numbers, the résumé and its source, employment history, education, images and internal addresses. Tests fail if a private field reaches the file.

Project summaries and links are the same text the public portfolio shows. Do not add employer-internal addresses, source code or diagrams.

## Changing content

Edit the content, run `pnpm export:public-profile` from `frontend/`, and commit the JSON with the change. CI runs `pnpm check:public-profile` and fails on a stale file. Figures come from the metric registry; the export states no number of its own. The founder introduction and the project categories exist only for the contract and live in `public-profile.ts`.

## Compatibility

- Adding, removing or renaming a field, or changing its meaning, raises the major version, because the consumer rejects unknown fields. Update the schema in both repositories together.
- Changing text or figures keeps the version.
- A consumer must refuse a version it does not know.

## Rollback

The consumer holds its own copy, so reverting content here changes nothing on `apexvoid.net`. To roll back what that site shows, sync the earlier commit there or revert its snapshot change.
