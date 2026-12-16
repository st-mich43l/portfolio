# Changelog

All notable changes to this project will be documented in this file.

## 0.2.0 — AVP-1 (Unreleased)

### Added
- Astro static site generation, strict TypeScript setup and a static version metadata route.
- New editorial personal identity, monogram, Vietnamese-capable self-hosted Geist fonts and the supplied profile avatar.
- Dark, light and system theme preference; English and Vietnamese routes; SEO, sitemap and localized metadata.
- Text-first experience and project summaries, public profile contract, artifact/budget checks, Vitest and Playwright test foundations.
- CloudFront Function routing for static directory pages and 404-preserving missing-route behavior.
- CI workflow, Astro Docker development and updated deployment/testing documentation.

### Changed
- Version `0.1.0` to `0.2.0`; retired the React/Vite single-page application and its route handling.
- Migrated the homepage and portfolio to semantic static HTML and responsive CSS tokens.
- Updated AWS deployment assumptions for Astro output while preserving existing S3, CloudFront, certificate, DNS and backend state identities.

### Privacy and publication review
- Removed the donation QR and unreviewed enterprise images from public build inputs. The existing downloadable résumé is retained; its mobile number needs owner verification before release.
- Detailed migration, tests and remaining review gates are in `docs/avp-1-audit.md` and `docs/testing.md`.

## 2026-02-01
### Added
- Bootstrap 5 grid-based responsive layout for frontend sections.
- Donation widget click-to-toggle behavior with outside-click close.
- CloudFront cache policies for HTML and static assets to reduce S3 load.
- Centralized Terraform state key under `portfolio/terraform.tfstate`.

### Changed
- Donation widget positioning and mobile icon sizing.
- README with cache policy notes and centralized state guidance.
