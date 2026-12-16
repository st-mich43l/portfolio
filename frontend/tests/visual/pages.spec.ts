import { expect, test, type Page } from '@playwright/test';

// Baselines are rendered in the pinned Playwright container (docs/testing.md).
test.skip(
  !process.env.VISUAL,
  'Set VISUAL=1 inside the Playwright container to compare baselines.',
);

const desktop = { width: 1440, height: 900 };
const tablet = { width: 768, height: 1024 };
const mobile = { width: 390, height: 844 };

async function open(
  page: Page,
  path: string,
  viewport: { width: number; height: number },
  theme: 'dark' | 'light',
) {
  await page.setViewportSize(viewport);
  await page.emulateMedia({ colorScheme: theme, reducedMotion: 'reduce' });
  await page.goto(path, { waitUntil: 'networkidle' });
  await page.evaluate(async () => {
    for (const image of document.images) image.loading = 'eager';
    await Promise.all(
      [...document.images].map((image) => image.decode().catch(() => {})),
    );
    await document.fonts.ready;
  });
}

for (const [name, path, viewport, theme] of [
  ['home-desktop-dark', '/', desktop, 'dark'],
  ['home-desktop-light', '/', desktop, 'light'],
  ['home-tablet-dark', '/', tablet, 'dark'],
  ['home-mobile-dark', '/', mobile, 'dark'],
  ['home-mobile-light', '/', mobile, 'light'],
  ['home-vi-mobile-dark', '/vi/', mobile, 'dark'],
  ['portfolio-en-desktop-dark', '/portfolio/', desktop, 'dark'],
  ['portfolio-vi-desktop-light', '/vi/portfolio/', desktop, 'light'],
] as const) {
  test(name, async ({ page }) => {
    await open(page, path, viewport, theme);
    await expect(page).toHaveScreenshot(`${name}.png`);
  });
}

for (const [name, path, selector] of [
  ['career', '/portfolio/', '#career'],
  ['impact', '/', '.impact'],
  ['projects', '/', '#work'],
  ['experience', '/', '#experience'],
  ['apexvoid', '/', '.ecosystem'],
] as const) {
  test(name, async ({ page }) => {
    await open(page, path, desktop, 'dark');
    await expect(page.locator(selector)).toHaveScreenshot(`${name}.png`, {
      // The sticky header would otherwise cover the top of the section.
      stylePath: 'tests/visual/static-header.css',
    });
  });
}

test('mobile-menu', async ({ page }) => {
  await open(page, '/', mobile, 'dark');
  await page.locator('[data-menu-toggle]').click();
  await expect(page).toHaveScreenshot('mobile-menu.png');
});
