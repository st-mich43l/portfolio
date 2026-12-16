# AVP-1 repository audit

Audit source: `master` checkout at `970eb98` (2026-12-16), plus the local ApexVoid Web checkout at its current `master`. No AWS credentials, Terraform state access, deployment, or production browser session were used.

## Baseline

- Routes: React Router served `/` and `/portfolio`; Vite SPA output with a single `frontend/index.html` entry.
- Framework: React 18.3.1, TypeScript 5.5.4, Vite 5.4.2; `react-router-dom` 7.13.0 and `lucide-react` 0.460.0. Package version was `0.1.0`; npm lockfile was committed.
- Content in `frontend/src/data.ts`: identity and contact channels, experience (3 entries), skills (12 groups), projects (6 entries), education (2), certificates (2), award (1), availability and donations.
- Public assets: portrait, résumé PDF, donation QR, two enterprise diagrams/screenshots, Zalo workflow image, OpenSIPS diagram and favicon. The resume PDF contains a mobile number in its contact row; the public status of that number requires owner review. The supplied new avatar replaces the old portrait in this feature branch.
- Design: Bootstrap-inspired card layout, dark-only presentation, multiple scroll and modal interactions, and a donation widget. No Vietnamese route, theme preference, static metadata architecture, or meaningful static 404 route existed.
- Docker: Node 20 development and production build stages. Production stage ran `npm ci --only=production` before the build even though TypeScript and Vite were development dependencies. Compose mounted Vite configuration and served port 5173.
- AWS: Terraform defines private S3, OAC, CloudFront, ACM in `us-east-1`, Route 53, short HTML and long asset cache policies. The CloudFront distribution had a configurable 403/404-to-root SPA fallback. This does not resolve Astro's `portfolio/index.html` objects by itself and returns homepage content with status 200 for unknown paths when enabled.
- CI: no workflow existed. Terraform backend uses the S3 state bucket configured by `backend.hcl`, with state key `portfolio/terraform.tfstate` and DynamoDB state locking. `backend.tf` has placeholder values that are overridden by the repository's configured backend file.
- Reference: `apexvoid-web` uses Astro, Tailwind 4, TypeScript strict mode, Vitest, Playwright, self-hosted Geist fonts, sitemap, CI, and scripts for artifact/performance checks. Its design assets were not copied as the portfolio identity.

## Migration inventory

| Source content | AVP-1 result |
| --- | --- |
| Professional display name, Vietnamese name, email, résumé URL and professional links | Migrated to `frontend/src/data/content.ts`; telephone omitted from page data |
| Role summaries and selected responsibility bullets | Migrated and translated in the shared content model; see remaining coverage note below |
| Project summaries and technology lists | Migrated into text-first project summaries; existing images withheld pending enterprise confidentiality review |
| Education, certificates and award | Migrated to the portfolio route |
| Skills inventory | All 12 groups migrated to the full portfolio route; capability areas summarized on homepage |
| Availability and Solution Architect-track note | Excluded pending current owner verification; it is not treated as a historical employment title |
| Donation QR and donation widget | Excluded from built public content; the QR image is removed from the feature branch |
| Existing portrait | Replaced with the newly supplied avatar, optimized as a self-hosted WebP |
| Existing resume | Preserved at `/resume.pdf`; PDF text contains the mobile number noted above and needs owner review before release |
| Enterprise and workflow screenshots | Removed from public asset directory in this branch until confidentiality and publication permissions are verified |

## Baseline evidence and limits

The source tree and Terraform were inspected. The original frontend was not installed or launched for this audit, so baseline build/test status and before screenshots were not captured. No Lighthouse baseline could be collected. The existing React site therefore has no measured before score in this report.

## Known migration risks

1. Existing Terraform workspaces/variables may set `enable_spa_fallback`; the distribution behavior change has not been planned against authenticated remote state.
2. CloudFront Function changes require a reviewed Terraform plan/apply and distribution propagation before new Astro routes are deployable.
3. The resume phone number, overlapping PLS/INCEPTIONLABS dates, title and numeric performance claims need owner review against the current resume before public release.
4. Local Astro, unit, artifact, accessibility and browser checks passed and screenshots were reviewed. CI has not run on this feature branch. Lighthouse, keyboard/screen-reader manual review, authenticated Terraform plan, live CloudFront compatibility and production deployment remain open as documented in `docs/testing.md`.
