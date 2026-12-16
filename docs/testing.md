# Testing and release evidence

## Automated gates

From `frontend/`, run `pnpm format:check`, `pnpm lint`, `pnpm check`, `pnpm test`, `pnpm build`, `pnpm test:artifacts`, `pnpm test:budgets` and `pnpm test:e2e`. CI runs these on pull requests and pushes to master and uploads browser results. Browser tests cover primary routes, translated metadata, theme preference, résumé URL, accessibility rules and Escape dismissal for the mobile navigation.

Artifact validation checks required route objects, SEO metadata, profile contract version, build metadata, résumé presence and absence of the QR, old portrait and unreviewed enterprise images. Transfer budgets measure gzip size of local HTML/CSS/JS output; they are lab artifact budgets, not real-user metrics.

## Manual release review

- Capture screenshots at desktop and mobile widths for English/Vietnamese, light/dark modes and expanded mobile navigation. Review manually; no visual baseline is auto-accepted.
- Keyboard-test skip link, nav, language routes, theme select and all content links.
- Run an accessibility scanner and inspect contrast and headings; automated scoring alone does not establish WCAG 2.2 AA.
- Run Lighthouse against the production-equivalent static preview. Record environment, scores, LCP and CLS; do not claim field INP without real-user data.
- Verify S3/CloudFront URL paths and MIME/status behavior after a reviewed infrastructure deployment.

## AVP-1 local results

- Astro type/content check: passed with 0 errors, warnings or hints.
- ESLint: passed.
- Vitest: 5 tests passed.
- Astro static build: passed for all six localized and error routes.
- Static artifact and link validation: passed for all 9 required artifact checks.
- Transfer budget: 134,515 bytes (about 131.4 KiB) for measured initial HTML/CSS/JS, image and font assets; JavaScript gzip was 855 bytes. This is a local artifact estimate, not Lighthouse or field data.
- Playwright and axe: 9 browser tests passed, including home and portfolio routes, theme modes, locale navigation, mobile menu behavior, and serious/critical accessibility checks on both home locales.
- Visual review: desktop and mobile screenshots were reviewed for English dark mode, English light mode, and Vietnamese dark mode. Representative captures are in `docs/screenshots/`; Playwright also produced the broader locale/theme/viewport set in its ignored test-results directory.
- Terraform formatting: `terraform fmt -check -recursive` passed. `terraform init -backend=false` could not download the AWS provider because registry.terraform.io DNS/network access is unavailable, so `terraform validate` and an authenticated plan were not run.
- Clean dependency installation: not verified locally. pnpm is unavailable in this environment and registry access is blocked; frontend checks used the matching locally installed toolchain. CI must confirm `pnpm install --frozen-lockfile` from a clean checkout.

Lighthouse, keyboard/screen-reader manual review, live CloudFront URL behavior, CI execution, authenticated Terraform plan, and production deployment remain release gates. No baseline app run was possible, so before screenshots and baseline Lighthouse scores are unavailable.
