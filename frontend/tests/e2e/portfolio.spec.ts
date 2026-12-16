import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('English homepage renders static professional content', async ({
  page,
}) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('h1')).toContainText('Engineering systems');
  await expect(
    page.getByRole('img', { name: 'Portrait of Michael Dang' }),
  ).toBeVisible();
  await expect(page.getByRole('link', { name: /View résumé/ })).toHaveAttribute(
    'href',
    '/resume.pdf',
  );
  expect(errors).toEqual([]);
});

test('Vietnamese routes render localized page metadata and copy', async ({
  page,
}) => {
  await page.goto('/vi/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'vi');
  await expect(page.locator('h1')).toContainText('Kiến tạo hệ thống');
  await page.goto('/vi/portfolio/');
  await expect(page.locator('h1')).toContainText('Kinh nghiệm');
});

test('theme preference persists and system theme remains selectable', async ({
  page,
}) => {
  await page.goto('/');
  await page.locator('[data-theme-select]').selectOption('light');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await page.reload();
  await expect(page.locator('[data-theme-select]')).toHaveValue('light');
  await page.locator('[data-theme-select]').selectOption('system');
  await expect(page.locator('html')).not.toHaveAttribute(
    'data-theme',
    'system',
  );
});

test('mobile navigation is keyboard dismissible', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const toggle = page.locator('[data-menu-toggle]');
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Escape');
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
});

test('critical and serious accessibility rules pass on both home locales', async ({
  page,
}) => {
  for (const path of ['/', '/vi/']) {
    await page.goto(path);
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(
      results.violations
        .filter((violation) =>
          ['critical', 'serious'].includes(violation.impact ?? ''),
        )
        .map((violation) => `${path}: ${violation.id} ${violation.help}`),
    ).toEqual([]);
  }
});

test('static text and navigation remain available with JavaScript disabled', async ({
  browser,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('/');
  await expect(page.locator('h1')).toContainText('Engineering systems');
  await expect(
    page.getByRole('link', { name: 'Experience', exact: true }),
  ).toHaveAttribute('href', '/portfolio/');
  await context.close();
});

test('extensionless portfolio routes and missing files keep static URL semantics', async ({
  page,
  request,
}) => {
  await page.goto('/portfolio');
  await expect(page.locator('h1')).toContainText('Experience');
  const missing = await request.get('/missing-asset.js');
  expect(missing.status()).toBe(404);
});

test('language switch preserves the current page', async ({ page }) => {
  await page.goto('/portfolio/');
  await page.getByRole('link', { name: /VI Tiếng Việt/ }).click();
  await expect(page).toHaveURL(/\/vi\/portfolio\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'vi');
});

test('capture representative desktop, mobile, locale and theme screenshots', async ({
  page,
}) => {
  const freezeMotion = async () => {
    await page.addStyleTag({
      content:
        '*,:before,:after{animation:none!important;transition:none!important;scroll-behavior:auto!important}',
    });
    await page.evaluate(() => document.fonts.ready);
  };
  for (const route of [
    { name: 'home-en', url: '/' },
    { name: 'home-vi', url: '/vi/' },
    { name: 'portfolio-en', url: '/portfolio/' },
    { name: 'portfolio-vi', url: '/vi/portfolio/' },
  ]) {
    for (const theme of ['dark', 'light']) {
      await page.setViewportSize({ width: 1440, height: 1000 });
      await page.goto(route.url);
      await page.locator('[data-theme-select]').selectOption(theme);
      await freezeMotion();
      await page.screenshot({
        path: `test-results/${route.name}-${theme}-desktop.png`,
        fullPage: true,
      });
      await page.setViewportSize({ width: 390, height: 844 });
      await page.screenshot({
        path: `test-results/${route.name}-${theme}-mobile.png`,
        fullPage: true,
      });
    }
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await freezeMotion();
  await page.locator('[data-menu-toggle]').click();
  await page.screenshot({
    path: 'test-results/home-mobile-menu.png',
    fullPage: true,
  });
});
