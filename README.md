# mich43l — Engineering Portfolio

Static professional portfolio for Michael Dang (Đặng Bảo Phong), DevOps and Platform Engineer and founder of ApexVoid. The production domain remains [mich43l.pro](https://mich43l.pro), hosted on the existing private S3 and CloudFront stack.

## Stack

- Astro static site generation with strict TypeScript.
- Tailwind CSS 4 build integration and semantic CSS variables.
- English (`/`) and Vietnamese (`/vi/`) routes, with portfolio pages at `/portfolio/` and `/vi/portfolio/`.
- Vitest unit tests and Playwright browser checks.
- Node.js 22.23.4 and pnpm 12.28.0, matching the ApexVoid Web build tooling.

## Local development

```bash
cd frontend
nvm use
corepack enable
pnpm install --frozen-lockfile
pnpm dev
```

Astro serves the site at <http://localhost:4321>. Docker development is also available with `docker compose up --build` from the repository root.

## Build and quality checks

```bash
cd frontend
pnpm format:check
pnpm lint
pnpm check
pnpm test
pnpm build
pnpm test:artifacts
pnpm test:budgets
pnpm test:e2e
```

The build emits a static site into `frontend/dist/`. `version.json` includes a real build timestamp and uses `BUILD_COMMIT_SHA` when supplied by CI. The checked-in screenshots below were captured from the local Playwright preview. Lighthouse and production measurements remain release-review work.

## Architecture

Astro renders HTML at build time. Components and page content stay server-side; only the theme preference and mobile menu use small browser scripts. The same layout serves both locales. Shared approved professional content is in `frontend/src/data/content.ts`; translated UI text is in `frontend/src/i18n/copy.ts`. The public export contract is `publicProfile` in the content module.

See [docs/architecture.md](docs/architecture.md), [docs/design-system.md](docs/design-system.md), [docs/content-guide.md](docs/content-guide.md), [docs/testing.md](docs/testing.md), [docs/aws-deployment.md](docs/aws-deployment.md) and [docs/avp-1-audit.md](docs/avp-1-audit.md).

## Screenshots

Captured from the local Playwright preview for AVP-1 visual review. These are after screenshots; the baseline application was not launched, so before screenshots are unavailable.

| English homepage · dark · desktop | English homepage · dark · mobile |
| --- | --- |
| ![English homepage in dark mode on desktop](docs/screenshots/home-en-dark-desktop.png) | ![English homepage in dark mode on mobile](docs/screenshots/home-en-dark-mobile.png) |

| English homepage · light · desktop | Vietnamese portfolio · dark · mobile |
| --- | --- |
| ![English homepage in light mode on desktop](docs/screenshots/home-en-light-desktop.png) | ![Vietnamese portfolio in dark mode on mobile](docs/screenshots/portfolio-vi-dark-mobile.png) |

## AWS deployment

AWS S3, CloudFront OAC, ACM, Route 53 and Terraform state remain the production architecture. Static pages are emitted as `<route>/index.html`. A narrowly scoped CloudFront Function resolves extensionless route paths to those directory index objects. The distribution maps S3 403/404 responses to the generated 404 page with an HTTP 404 status.

Review [AWS deployment instructions](docs/aws-deployment.md) before a release. Never run Terraform apply, modify DNS, or invalidate the production distribution without the normal production approval. No production deployment or authenticated Terraform plan is part of AVP-1 implementation.

## ApexVoid

The portfolio is the canonical personal profile. ApexVoid appears only as a founder relationship and outbound link. No runtime requests depend on ApexVoid. The future profile contract is versioned and documented in `docs/architecture.md`; no ApexVoid repository or navigation has been changed.

## Version

Frontend version: **0.2.0**. Release notes are in [CHANGELOG.md](CHANGELOG.md).
