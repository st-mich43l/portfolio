# Testing and release evidence

## Automated gates

From `frontend/`:

```bash
pnpm format:check
pnpm lint
pnpm check
pnpm test
pnpm check:public-profile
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
