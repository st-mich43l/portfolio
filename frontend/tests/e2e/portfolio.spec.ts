import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

const routes = [
  '/',
  '/vi/',
  '/portfolio/',
  '/vi/portfolio/',
  '/404.html',
  '/vi/404/',
];
const viewports = [
  [320, 568],
  [360, 800],
  [390, 844],
  [430, 932],
  [768, 1024],
  [1024, 768],
  [1280, 800],
  [1440, 900],
  [1920, 1080],
] as const;

const themeOption = (page: Page, value: string) =>
  page.locator(`[data-theme-option][value="${value}"]`);
const chooseTheme = (page: Page, value: string) =>
  page.locator(`label:has([data-theme-option][value="${value}"])`).click();

function collectErrors(page: Page) {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  page.on('response', (response) => {
    if (response.status() >= 400 && !response.url().includes('/404'))
      errors.push(`${response.status()} ${response.url()}`);
  });
  return errors;
}

test('the name is the only primary heading on each home locale', async ({
  page,
}) => {
  for (const [path, name] of [
    ['/', 'Michael Dang'],
    ['/vi/', 'Đặng Bảo Phong'],
  ] as const) {
    await page.goto(path);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      `${name}.`,
    );
    await expect(page.getByRole('heading', { level: 1, name })).toBeVisible();
  }
});

test('every route renders without console errors or missing assets', async ({
  page,
}) => {
  const errors = collectErrors(page);
  for (const path of routes) {
    await page.goto(path, { waitUntil: 'networkidle' });
  }
  expect(errors).toEqual([]);
});

test('résumé links resolve to the existing PDF', async ({ page, request }) => {
  await page.goto('/');
  await expect(page.getByRole('link', { name: 'View résumé' })).toHaveAttribute(
    'href',
    '/resume.pdf',
  );
  const resume = await request.get('/resume.pdf');
  expect(resume.status()).toBe(200);
  expect(resume.headers()['content-type']).toBe('application/pdf');
});

test('in-page links point at sections that exist', async ({ page }) => {
  for (const path of ['/', '/vi/', '/portfolio/', '/vi/portfolio/']) {
    await page.goto(path);
    const missing = await page.evaluate(() =>
      [...document.querySelectorAll('a[href*="#"]')]
        .map((link) => new URL((link as HTMLAnchorElement).href))
        .filter(
          (url) =>
            url.pathname === location.pathname &&
            url.hash &&
            !document.getElementById(url.hash.slice(1)),
        )
        .map((url) => url.hash),
    );
    expect(missing, path).toEqual([]);
  }
});

test('no route overflows horizontally at any target viewport', async ({
  page,
}) => {
  test.slow();
  for (const [width, height] of viewports) {
    await page.setViewportSize({ width, height });
    for (const path of routes) {
      await page.goto(path);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      );
      expect(overflow, `${path} at ${width}x${height}`).toBeLessThanOrEqual(0);
    }
  }
});

test('type scale stays inside the design hierarchy', async ({ page }) => {
  const size = (selector: string) =>
    page
      .locator(selector)
      .first()
      .evaluate((node) => parseFloat(getComputedStyle(node).fontSize));
  for (const [width, ranges] of [
    [
      1440,
      {
        h1: [64, 72],
        '.hero-role': [26, 32],
        '#capabilities-title': [32, 40],
        '.feature h3': [22, 24],
        body: [16, 17],
      },
    ],
    [
      390,
      {
        h1: [38, 44],
        '.hero-role': [21, 25],
        '#capabilities-title': [26, 30],
        '.feature h3': [19, 21],
        body: [15, 16],
      },
    ],
  ] as const) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    for (const [selector, [min, max]] of Object.entries(ranges)) {
      const actual = await size(selector);
      expect(actual, `${selector} at ${width}`).toBeGreaterThanOrEqual(min);
      expect(actual, `${selector} at ${width}`).toBeLessThanOrEqual(max);
    }
  }
});

test('web fonts load, including the Vietnamese subsets', async ({ page }) => {
  await page.goto('/vi/portfolio/');
  const loaded = await page.evaluate(async () => {
    await document.fonts.ready;
    return [...document.fonts]
      .filter((face) => face.status === 'loaded')
      .map((face) => `${face.family.replaceAll('"', '')} ${face.unicodeRange}`);
  });
  for (const family of ['Plus Jakarta Sans', 'Geist', 'Geist Mono']) {
    const faces = loaded.filter((face) => face.startsWith(`${family} U+`));
    expect(
      faces.some((face) => face.includes('U+1EA0-1EF9')),
      `${family} Vietnamese subset`,
    ).toBe(true);
  }
});

test('theme choice applies, persists and can return to system', async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/');
  await expect(themeOption(page, 'system')).toBeChecked();
  await chooseTheme(page, 'light');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await page.reload();
  await expect(themeOption(page, 'light')).toBeChecked();
  await chooseTheme(page, 'system');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.emulateMedia({ colorScheme: 'light' });
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
});

test('theme control works from the keyboard', async ({ page }) => {
  await page.goto('/');
  await themeOption(page, 'system').focus();
  await page.keyboard.press('ArrowLeft');
  await expect(themeOption(page, 'dark')).toBeChecked();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});

test('the stored theme is applied before the body is parsed', async ({
  page,
}) => {
  await page.addInitScript(() => {
    localStorage.setItem('mich43l-theme', 'light');
    new MutationObserver((_, observer) => {
      if (!document.body) return;
      document.body.dataset.themeAtParse =
        document.documentElement.dataset.theme ?? 'unset';
      observer.disconnect();
    }).observe(document, { childList: true, subtree: true });
  });
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/');
  await expect(page.locator('body')).toHaveAttribute(
    'data-theme-at-parse',
    'light',
  );
});

test('mobile menu opens, localizes its label and closes', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/vi/');
  const toggle = page.locator('[data-menu-toggle]');
  const menu = page.locator('[data-menu]');
  await expect(menu).toBeHidden();
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-label', 'Đóng trình đơn');
  await expect(menu).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(menu).toBeHidden();
  await expect(toggle).toBeFocused();
  await toggle.click();
  await page.locator('main').click({ position: { x: 10, y: 700 } });
  await expect(menu).toBeHidden();
  await toggle.click();
  await menu.getByRole('link', { name: 'Liên hệ' }).click();
  await expect(menu).toBeHidden();
  await expect(page.locator('#contact-title')).toBeInViewport();
});

test('anchored sections are not hidden under the sticky header', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/portfolio/#skills');
  const header = await page.locator('.site-header').boundingBox();
  const heading = await page.locator('#skills-title').boundingBox();
  expect(heading!.y).toBeGreaterThan(header!.y + header!.height);
});

test('mobile touch targets are at least 40px', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.locator('[data-menu-toggle]').click();
  for (const target of await page
    .locator(
      '[data-menu] a, [data-menu] label, .menu-toggle, .hero .button, .socials a',
    )
    .all()) {
    const box = await target.boundingBox();
    expect(box!.height, await target.innerText()).toBeGreaterThanOrEqual(40);
    expect(box!.width).toBeGreaterThanOrEqual(40);
  }
});

test('language switch keeps the current page', async ({ page }) => {
  await page.goto('/portfolio/');
  await page.getByRole('link', { name: 'VI Tiếng Việt' }).click();
  await expect(page).toHaveURL(/\/vi\/portfolio\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'vi');
  await page.getByRole('link', { name: 'EN English' }).click();
  await expect(page).toHaveURL(/\/portfolio\/$/);
});

test('Vietnamese pages carry no English interface text', async ({ page }) => {
  for (const path of ['/vi/', '/vi/portfolio/', '/vi/404/']) {
    await page.goto(path);
    const text = await page.evaluate(() =>
      [
        document.body.innerText,
        ...[...document.querySelectorAll('[aria-label], [alt], [title]')].map(
          (node) =>
            `${node.getAttribute('aria-label') ?? ''} ${node.getAttribute('alt') ?? ''} ${node.getAttribute('title') ?? ''}`,
        ),
      ].join('\n'),
    );
    expect(text, path).not.toMatch(
      /Skip to content|View résumé|Selected work|Founder of|Open navigation|Primary navigation|Professional links|Experience|Contact\b(?! Center)|Home\b(?! Credit)/,
    );
  }
});

test('portrait and decorations respect reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const running = await page.evaluate(() => document.getAnimations().length);
  expect(running).toBe(0);
});

test('accessibility rules pass on every route in both themes', async ({
  page,
}) => {
  test.slow();
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const theme of ['dark', 'light'] as const) {
    await page.emulateMedia({ colorScheme: theme });
    for (const path of routes) {
      await page.goto(path);
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();
      expect(
        results.violations.map(
          (violation) =>
            `${theme} ${path}: ${violation.id} ${violation.nodes.map((node) => node.target.join(' ')).join(', ')}`,
        ),
      ).toEqual([]);
    }
  }
});

test('content and navigation work with JavaScript disabled', async ({
  browser,
}) => {
  for (const width of [1440, 390]) {
    const context = await browser.newContext({
      javaScriptEnabled: false,
      viewport: { width, height: 844 },
    });
    const page = await context.newPage();
    await page.goto('/');
    await expect(
      page.getByRole('heading', { level: 1, name: 'Michael Dang' }),
    ).toBeVisible();
    await expect(
      page
        .getByRole('navigation', { name: 'Primary navigation' })
        .getByRole('link', { name: 'Experience' }),
    ).toBeVisible();
    await context.close();
  }
});

test('directory routes and missing files keep static URL semantics', async ({
  page,
  request,
}) => {
  await page.goto('/portfolio');
  await expect(page.locator('h1')).toContainText('Experience');
  const missing = await request.get('/missing-asset.js');
  expect(missing.status()).toBe(404);
});
