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

`test:e2e` serves `dist/` with `scripts/serve-dist.mjs` (directory indexes, real 404s, gzip) and covers routes and console errors, overflow at nine viewports, the type scale, fonts, theme and menu behaviour including keyboard use, touch targets, untranslated strings, reduced motion, JavaScript-disabled rendering and axe (WCAG 2.2 AA rules) on every route in both themes.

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
- Vitest: 5 passed. Playwright: 19 passed. Visual: 12 passed.
- Artifact check passed. Initial transfer estimate 170,951 bytes against a 500 KiB budget; JavaScript 1,033 bytes gzip against 75 KiB.

Lighthouse 13, local `serve-dist` with gzip, simulated throttling, home median of three runs, other pages one run. These are lab numbers, not field data or CloudFront measurements.

| Page | Form | Perf / A11y / BP / SEO | LCP AVP-1 → AVP-1.1 | CLS | Transfer AVP-1 → AVP-1.1 |
| --- | --- | --- | --- | --- | --- |
| `/` | mobile | 100 / 100 / 100 / 100 | 902 → 1051 ms | 0 | 103 → 105 KiB |
| `/` | desktop | 100 / 100 / 100 / 100 | 241 → 242 ms | 0 | 111 → 112 KiB |
| `/vi/` | mobile | 100 / 100 / 100 / 100 | 901 → 1127 ms | 0 | 119 → 129 KiB |
| `/portfolio/` | mobile | 100 / 100 / 100 / 100 | 901 → 902 ms | 0 | 63 → 94 KiB |

The higher mobile home LCP is because the portrait is now the largest element; before, it was the slogan text. The extra portfolio transfer is the third font family.

## Manual release review still open

- Screen-reader pass.
- Real devices, including Safari.
- S3/CloudFront URL paths, MIME types and status codes after a reviewed infrastructure deployment.
