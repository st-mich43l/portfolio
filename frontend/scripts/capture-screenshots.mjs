// Visual review captures: node scripts/capture-screenshots.mjs <out-dir> [base-url]
// Serve the production build first (see docs/testing.md).
import { mkdir } from 'node:fs/promises';
import { chromium } from '@playwright/test';

const out = process.argv[2] ?? 'test-results/visual';
const base = process.argv[3] ?? 'http://127.0.0.1:8765';
const desktop = { width: 1440, height: 900 };
const tablet = { width: 768, height: 1024 };
const mobile = { width: 390, height: 844 };

const shots = [
  ['home-desktop-dark', '/', desktop, 'dark'],
  ['home-desktop-light', '/', desktop, 'light'],
  ['home-mobile-dark', '/', mobile, 'dark'],
  ['home-mobile-light', '/', mobile, 'light'],
  ['home-tablet-dark', '/', tablet, 'dark'],
  ['home-tablet-light', '/', tablet, 'light'],
  ['home-vi-desktop-dark', '/vi/', desktop, 'dark'],
  ['home-vi-mobile-dark', '/vi/', mobile, 'dark'],
  ['portfolio-en-desktop-dark', '/portfolio/', desktop, 'dark'],
  ['portfolio-vi-desktop-light', '/vi/portfolio/', desktop, 'light'],
  ['portfolio-vi-mobile-dark', '/vi/portfolio/', mobile, 'dark'],
  ['404-desktop-dark', '/404.html', desktop, 'dark'],
];
const sections = [
  ['section-impact', '/', '.impact'],
  ['section-career', '/portfolio/', '#career'],
  ['section-experience', '/', '#experience'],
  ['section-projects', '/', '#work'],
  ['section-project-details', '/portfolio/', '#projects'],
  ['section-apexvoid', '/', '.ecosystem'],
  ['section-footer', '/', 'footer'],
];

await mkdir(out, { recursive: true });
const browser = await chromium.launch();

async function open(path, viewport, theme) {
  const context = await browser.newContext({
    viewport,
    colorScheme: theme,
    reducedMotion: 'reduce',
  });
  await context.addInitScript((mode) => {
    localStorage.setItem('mich43l-theme', mode);
  }, theme);
  const page = await context.newPage();
  await page.goto(base + path, { waitUntil: 'networkidle' });
  // Below-the-fold images are lazy; load them before a full-page capture.
  await page.evaluate(async () => {
    for (const image of document.images) image.loading = 'eager';
    await Promise.all(
      [...document.images].map((image) => image.decode().catch(() => {})),
    );
    await document.fonts.ready;
  });
  return { context, page };
}

for (const [name, path, viewport, theme] of shots) {
  const { context, page } = await open(path, viewport, theme);
  await page.screenshot({ path: `${out}/${name}.png` });
  await page.screenshot({ path: `${out}/${name}-full.png`, fullPage: true });
  await context.close();
}
for (const [name, path, selector] of sections) {
  for (const theme of ['dark', 'light']) {
    const { context, page } = await open(path, desktop, theme);
    await page
      .locator(selector)
      .first()
      .screenshot({
        path: `${out}/${name}-${theme}.png`,
        // The sticky header would otherwise cover the top of a tall section.
        style: '.site-header { position: static !important; }',
      });
    await context.close();
  }
}
for (const [name, path] of [
  ['menu-mobile-en', '/'],
  ['menu-mobile-vi', '/vi/'],
]) {
  const { context, page } = await open(path, mobile, 'dark');
  await page.locator('[data-menu-toggle]').click();
  await page.screenshot({ path: `${out}/${name}.png` });
  await context.close();
}
await browser.close();
console.log(`Captured screenshots into ${out}`);
