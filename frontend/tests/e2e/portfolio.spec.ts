import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import {
  ccssArchitecture,
  experience,
  formatMetric,
  impactMetrics,
  metric,
  profile,
  projectAnchor,
  projects,
  tradingArchitecture,
  zaloArchitecture,
} from '../../src/data/content';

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
  for (const [path, name] of [
    ['/', 'View résumé'],
    ['/vi/', 'Xem hồ sơ'],
  ] as const) {
    await page.goto(path);
    await expect(
      page.locator('.hero').getByRole('link', { name }),
    ).toHaveAttribute('href', '/resume.pdf');
  }
  const resume = await request.get('/resume.pdf');
  expect(resume.status()).toBe(200);
  expect(resume.headers()['content-type']).toBe('application/pdf');
});

test('the home page follows the content order', async ({ page }) => {
  for (const path of ['/', '/vi/']) {
    await page.goto(path);
    const order = await page
      .locator('main > section')
      .evaluateAll((sections) =>
        sections.map(
          (section) =>
            section.getAttribute('aria-labelledby')?.replace('-title', '') ??
            '',
        ),
      );
    expect(order, path).toEqual([
      'hero',
      'impact',
      'work',
      'career',
      'expertise',
      'ecosystem',
      'background',
      'contact',
    ]);
  }
});

test('the impact strip renders the metric registry', async ({ page }) => {
  for (const [path, locale] of [
    ['/', 'en'],
    ['/vi/', 'vi'],
  ] as const) {
    await page.goto(path);
    const items = page.locator('.impact li');
    await expect(items).toHaveCount(impactMetrics.length);
    for (const [index, id] of impactMetrics.entries()) {
      const item = items.nth(index);
      await expect(item.locator('.impact-value')).toHaveText(
        formatMetric(metric(id), locale).value,
      );
      await expect(item.locator('.impact-label')).toHaveText(
        metric(id).label[locale],
      );
      await expect(item.locator('.impact-context')).toBeVisible();
    }
  }
});

test('the first impact values are visible on a desktop first screen', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  for (const path of ['/', '/vi/']) {
    await page.goto(path);
    for (const value of await page.locator('.impact-value').all()) {
      await expect(value).toBeInViewport({ ratio: 1 });
    }
  }
});

test('experience shows every employer and expands the extra detail', async ({
  page,
}) => {
  await page.goto('/portfolio/');
  const items = page.locator('.timeline-item');
  await expect(items).toHaveCount(experience.length);
  for (const item of experience.filter((entry) => entry.more.length > 0)) {
    const entry = page.locator(`[data-employer="${item.id}"]`);
    const extra = entry.locator('details li');
    await expect(extra).toHaveCount(item.more.length);
    await expect(extra.first()).toBeHidden();
    await entry.locator('summary').focus();
    await page.keyboard.press('Enter');
    await expect(extra.first()).toBeVisible();
  }
});

test('every project has a detail entry that the home page can reach', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const [home, portfolio] of [
    ['/', '/portfolio/'],
    ['/vi/', '/vi/portfolio/'],
  ] as const) {
    await page.goto(portfolio);
    for (const project of projects) {
      await expect(page.locator(`#${projectAnchor(project.id)}`)).toHaveCount(
        1,
      );
    }
    await page.goto(home);
    const targets = await page
      .locator('#work a[href*="#project-"]')
      .evaluateAll((links) =>
        links.map((link) => link.getAttribute('href') ?? ''),
      );
    expect(targets).toEqual(
      projects
        .filter((project) => project.featured)
        .map((project) => `${portfolio}#${projectAnchor(project.id)}`),
    );
  }
  await page.goto(`/portfolio/#${projectAnchor('ccss')}`);
  const header = await page.locator('.site-header').boundingBox();
  const entry = await page.locator(`#${projectAnchor('ccss')}`).boundingBox();
  expect(entry!.y).toBeGreaterThanOrEqual(header!.y + header!.height);
});

test('architecture drawings load and open full size', async ({
  page,
  request,
}) => {
  const drawn = projects.filter((project) => project.diagram);
  expect(drawn.map((project) => project.id).sort()).toEqual(['fe-credit']);
  for (const [path, locale] of [
    ['/portfolio/', 'en'],
    ['/vi/portfolio/', 'vi'],
  ] as const) {
    await page.goto(path);
    for (const project of drawn) {
      const figure = page.locator(`#diagram-${project.diagram!.id}`);
      const image = figure.getByRole('img');
      await expect(image).toHaveAttribute('alt', project.diagram!.alt[locale]);
      await image.scrollIntoViewIfNeeded();
      await expect
        .poll(() =>
          image.evaluate((node: HTMLImageElement) => node.naturalWidth),
        )
        .toBeGreaterThan(0);
      const full = await figure.locator('a').getAttribute('href');
      expect((await request.get(full!)).status()).toBe(200);
    }
  }
});

test('architecture diagrams show one drawing per width with fitting labels', async ({
  page,
}) => {
  test.slow();
  const everywhere = ['/', '/vi/', '/portfolio/', '/vi/portfolio/'];
  for (const [spec, paths] of [
    [tradingArchitecture, everywhere],
    [ccssArchitecture, everywhere],
    // Not a featured project, so it is only on the portfolio page.
    [zaloArchitecture, ['/portfolio/', '/vi/portfolio/']],
  ] as const) {
    for (const path of paths) {
      for (const [width, shown] of [
        [1440, 'wide'],
        [390, 'narrow'],
      ] as const) {
        await page.setViewportSize({ width, height: 900 });
        await page.goto(path, { waitUntil: 'networkidle' });
        const figure = page.locator(`#architecture-${spec.id}`);
        await expect(figure.getByRole('img')).toHaveCount(1);
        await expect(figure.locator(`.arch-${shown}`)).toBeVisible();
        await expect(figure.locator('.arch-steps li')).toHaveCount(
          spec.steps.length,
        );
        const problems = await figure
          .locator(`.arch-${shown}`)
          .evaluate(async (svg) => {
            await document.fonts.ready;
            const nodes = [...svg.querySelectorAll('.arch-node')];
            const boxes = nodes.map((node) =>
              node.querySelector('rect')!.getBBox(),
            );
            const spilling = nodes.flatMap((node, index) =>
              [...node.querySelectorAll('text')]
                .filter((label) => {
                  const size = label.getBBox();
                  const box = boxes[index]!;
                  return (
                    size.x < box.x || size.x + size.width > box.x + box.width
                  );
                })
                .map((label) => label.textContent!.trim()),
            );
            const covered = [
              ...svg.querySelectorAll<SVGTextElement>('.arch-caption'),
            ]
              .filter((caption) => {
                const size = caption.getBBox();
                return boxes.some(
                  (box) =>
                    size.x < box.x + box.width &&
                    size.x + size.width > box.x &&
                    size.y < box.y + box.height &&
                    size.y + size.height > box.y,
                );
              })
              .map((caption) => caption.textContent!.trim());
            return [...spilling, ...covered];
          });
        expect(problems, `${spec.id} ${path} at ${width}px`).toEqual([]);
      }
    }
  }
});

test('search and sharing metadata is complete for both locales', async ({
  page,
}) => {
  const attribute = (selector: string, name = 'content') =>
    page.locator(selector).getAttribute(name);
  for (const [path, locale] of [
    ['/', 'en'],
    ['/vi/', 'vi'],
    ['/portfolio/', 'en'],
    ['/vi/portfolio/', 'vi'],
  ] as const) {
    await page.goto(path);
    const url = `${profile.canonicalUrl}${path}`;
    await expect(page.locator('html')).toHaveAttribute('lang', locale);
    expect(await page.title()).toContain(locale === 'vi' ? 'Phong' : 'Michael');
    expect(await attribute('meta[name="description"]')).toBeTruthy();
    expect(await attribute('link[rel="canonical"]', 'href')).toBe(url);
    expect(await attribute('meta[property="og:url"]')).toBe(url);
    expect(await attribute('meta[property="og:title"]')).toBe(
      await page.title(),
    );
    await expect(page.locator('link[rel="alternate"][hreflang]')).toHaveCount(
      3,
    );
    const person = JSON.parse(
      (await page.locator('script[type="application/ld+json"]').textContent())!,
    );
    expect(person.jobTitle).toBe(profile.headline[locale]);
  }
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
        '#work-title': [32, 40],
        '.project-row h3': [22, 24],
        body: [16, 17],
      },
    ],
    [
      390,
      {
        h1: [38, 44],
        '.hero-role': [21, 25],
        '#work-title': [26, 30],
        '.project-row h3': [19, 21],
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

test('each locale loads its own typefaces', async ({ page }) => {
  const loaded = async (path: string) => {
    await page.goto(path, { waitUntil: 'networkidle' });
    return page.evaluate(async () => {
      await document.fonts.ready;
      return (
        [...document.fonts]
          // The local() fallbacks are Arial, not downloaded typefaces.
          .filter(
            (face) =>
              face.status === 'loaded' && !face.family.includes('Fallback'),
          )
          .map(
            (face) => `${face.family.replaceAll('"', '')} ${face.unicodeRange}`,
          )
      );
    });
  };
  const families = (faces: string[]) =>
    [...new Set(faces.map((face) => face.split(' U+')[0]))].sort();

  const vietnamese = await loaded('/vi/portfolio/');
  expect(families(vietnamese)).toEqual(['Be Vietnam Pro']);
  expect(vietnamese.some((face) => face.includes('U+1EA0-1EF9'))).toBe(true);

  expect(families(await loaded('/portfolio/'))).toEqual([
    'Geist',
    'Geist Mono',
    'Plus Jakarta Sans',
  ]);
});

test('the Vietnamese name stays on one line', async ({ page }) => {
  for (const width of [320, 390, 761, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/vi/', { waitUntil: 'networkidle' });
    const lines = await page.locator('.hero h1').evaluate(async (node) => {
      await document.fonts.ready;
      const { lineHeight } = getComputedStyle(node);
      return Math.round(
        node.getBoundingClientRect().height / parseFloat(lineHeight),
      );
    });
    expect(lines, `${width}px`).toBe(1);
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
      /Skip to content|View résumé|selected work|Founder of|Engineering impact|Technical expertise|More from this role|All projects|Open navigation|Primary navigation|Professional links|Experience|Contact\b(?! Center)|Home\b(?! Credit)/i,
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
