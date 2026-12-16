# Changelog

All notable changes to this project will be documented in this file.

## 0.3.0 — AVP-4 public profile contract (Unreleased)

### Added
- A versioned public profile, `frontend/contract/public-profile.json` (schema 2.0.0), for the founder page on apexvoid.net: identity, introduction, four figures, four capability areas, four projects and professional links, in English and Vietnamese.
- `pnpm export:public-profile`, and `pnpm check:public-profile` in CI, which fails when the committed file no longer matches the content.
- A strict schema that rejects unlisted fields, other versions and non-HTTPS addresses.
- A link from the ApexVoid section of the home page to `https://apexvoid.net/portfolio/`, in both languages.

### Changed
- The in-code `publicProfile` object (schema 1.1.0), which nothing consumed, is replaced by the contract above.

### Deployment note
- Deploy this after apexvoid.net serves `/portfolio/`; until then the new link leads to a 404.

## 0.2.1 — AVP-1.1 visual refinement and content modernization (Unreleased)

### Changed
- Hero leads with the name as the only `h1`; the slogan moved to the footer. Two-column layout with a framed portrait replaces the arch.
- Typography is Plus Jakarta Sans and Geist Sans with a fluid scale. Headings no longer render at the reset weight of 400.
- Architectural Amethyst colour tokens for both themes.
- Navigation with a segmented language switcher, an icon theme control (light, dark, system) and a résumé button; redesigned mobile menu.
- New monogram, favicon, wordmarks, social card and touch icon.
- Every section and page redesigned; English and Vietnamese now share one view per page type.
- Fonts and the portrait are fingerprinted under `/_astro/`; the portrait is served in responsive sizes.

### Added
- Content from the 2026-12-16 résumé in typed modules: profile, metric registry, experience, projects and background, each value carrying both locales.
- Engineering impact strip, a flagship entry for the ApexVoid Trading Platform, Infomart Data Stream and contact center modernization projects, expandable role detail and per-project anchors.
- `publicProfile` schema 1.1.0 with identity, capabilities, selected projects and achievements.
- ApexVoid Trading and CCSS architecture diagrams on the home and portfolio pages, and Zalo–Genesys and OpenSIPS on the portfolio page, in both themes and languages.
- Build check for phone numbers, unapproved email addresses and extra PDFs.
- ApexVoid and product marks, Lucide icons for links.
- Visual regression baselines, wider browser coverage and `scripts/serve-dist.mjs`.

### Removed
- Figures, titles and skills the new résumé does not support.

### Fixed
- Vietnamese pages use Be Vietnam Pro; the previous faces set tone marks unevenly and ran words together in headings.
- GitHub link pointed at a missing account.
- Skip link, navigation labels and footer text are translated on Vietnamese pages.
- Timeline bullets are visible again; section headers no longer collapse at tablet widths.
- The menu stays usable without JavaScript.
- 404 pages are `noindex` and left out of the sitemap.
- CI installs pnpm before `setup-node` uses its cache.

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

## 2026-02-01
### Added
- Bootstrap 5 grid-based responsive layout for frontend sections.
- Donation widget click-to-toggle behavior with outside-click close.
- CloudFront cache policies for HTML and static assets to reduce S3 load.
- Centralized Terraform state key under `portfolio/terraform.tfstate`.

### Changed
- Donation widget positioning and mobile icon sizing.
- README with cache policy notes and centralized state guidance.
