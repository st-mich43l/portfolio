# Testing and release evidence

## Automated gates

From `frontend/`:

```bash
pnpm format:check
pnpm lint
pnpm check
pnpm test
pnpm build
pnpm test:artifacts
pnpm test:budgets
pnpm test:e2e
```

`test:e2e` serves `dist/` with `scripts/serve-dist.mjs` (directory indexes, real 404s, gzip) and covers the home section order, the impact figures against the metric registry, expandable role detail, project anchors, SEO metadata, résumé links, routes and console errors, overflow at nine viewports, the type scale, fonts, theme and menu behaviour including keyboard use, touch targets, untranslated strings, reduced motion, JavaScript-disabled rendering and axe (WCAG 2.2 AA rules) on every route in both themes.

## Visual regression

Baselines are in `frontend/tests/visual/baselines/` and are rendered in the pinned Playwright image, the same one CI uses, so fonts rasterise identically. From `frontend/`, after `pnpm build`:

```bash
docker run --rm --user $(id -u):$(id -g) -e HOME=/tmp -v "$PWD":/work -w /work \
  mcr.microsoft.com/playwright:v1.65.2-noble \
  sh -c 'VISUAL=1 npx --no-install playwright test --project=visual'
```

Add `--update-snapshots` only after reviewing the diffs.

For manual review, `node scripts/capture-screenshots.mjs <out-dir>` captures every page type, section and the open menu from a running `serve-dist`.

## AVP-1.1 local results (2026-12-16)

Node 22.23.4, pnpm 12.28.0, Linux.

- Format, ESLint and Astro check: clean.
- Vitest: 18 passed (locale parity, employers and dates, metric registry, claims, project links, public profile). Playwright: 27 passed. Visual: 14 passed.
- Artifact check passed, including the publication safety scan. Initial transfer estimate 320,687 bytes (this sums both locales’ fonts; a visitor downloads one set) against a 500 KiB budget; JavaScript 1,033 bytes gzip against 75 KiB.
- Docker `build` target succeeds.

Lighthouse 13, local `serve-dist` with gzip, simulated throttling, home median of three runs, other pages one run. These are lab numbers, not field data or CloudFront measurements. All scores are Performance / Accessibility / Best practices / SEO.

| Page | Form | Scores | LCP AVP-1 → AVP-1.1 | CLS | Transfer AVP-1 → AVP-1.1 |
| --- | --- | --- | --- | --- | --- |
| `/` | mobile | 100 / 100 / 100 / 100 | 902 → 1051 ms | 0 | 103 → 108 KiB |
| `/` | desktop | 100 / 100 / 100 / 100 | 242 → 241 ms | 0 | 111 → 113 KiB |
| `/vi/` | mobile | 100 / 100 / 100 / 100 | 902 → 1426 ms | 0 | 119 → 164 KiB |
| `/portfolio/` | mobile | 100 / 100 / 100 / 100 | 901 → 901 ms | 0 | 63 → 97 KiB |

The higher mobile home LCP is because the portrait is now the largest element. The extra transfer is mostly fonts and the added content. The Vietnamese LCP is higher because Be Vietnam Pro ships one file per weight. The drawings on `/portfolio/` load lazily.

## Manual release review still open

- Screen-reader pass.
- LinkedIn profile link: LinkedIn blocks automated requests, so open it by hand.
- Real devices, including Safari.
- S3/CloudFront URL paths, MIME types and status codes after a reviewed infrastructure deployment.
