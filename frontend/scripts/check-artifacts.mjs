import { access, readFile, stat, readdir } from 'node:fs/promises';
import { resolve } from 'node:path';

const dist = resolve('dist');
const pkg = JSON.parse(await readFile(resolve('package.json'), 'utf8'));
const required = [
  'index.html',
  'portfolio/index.html',
  'vi/index.html',
  'vi/portfolio/index.html',
  '404.html',
  'version.json',
  'robots.txt',
  'sitemap-index.xml',
  'resume.pdf',
];
for (const path of required) await access(resolve(dist, path));
const html = await readFile(resolve(dist, 'index.html'), 'utf8');
for (const token of [
  'https://mich43l.pro/',
  'hreflang="vi"',
  'name="description"',
  'application/ld+json',
]) {
  if (!html.includes(token))
    throw new Error(`Missing homepage artifact metadata: ${token}`);
}
const version = JSON.parse(
  await readFile(resolve(dist, 'version.json'), 'utf8'),
);
if (
  version.name !== 'mich43l-portfolio' ||
  version.version !== pkg.version ||
  !version.builtAt
)
  throw new Error('Invalid version metadata');
const excluded = [
  'myQR.jpg',
  'hcvn_ccss.png',
  'migrateEKS.png',
  'CCSS_diagram.png',
  'ZaloChatWF.png',
  'opensips_architecture.drawio.png',
  'profile.png',
  'mich43l-avatar.png',
];
for (const path of excluded) {
  try {
    await access(resolve(dist, path));
    throw new Error(
      `Unreviewed or superseded file was copied into the public artifact: ${path}`,
    );
  } catch (error) {
    if (error instanceof Error && error.message.startsWith('Unreviewed'))
      throw error;
  }
}
const assets = await readdir(resolve(dist, '_astro'));
for (const [label, pattern] of [
  ['portrait', /^portrait\..+\.webp$/],
  ['Plus Jakarta Sans', /^plus-jakarta-sans-latin.+\.woff2$/],
  ['Geist', /^geist-latin.+\.woff2$/],
  ['Geist Mono', /^geist-mono-latin.+\.woff2$/],
  ['Be Vietnam Pro', /^be-vietnam-pro-vietnamese-400.+\.woff2$/],
]) {
  const name = assets.find((asset) => pattern.test(asset));
  if (!name || !(await stat(resolve(dist, '_astro', name))).size)
    throw new Error(`Missing or empty production asset: ${label}`);
}
const htmlFiles = (await readdir(dist, { recursive: true }))
  .filter((path) => path.endsWith('.html'))
  .map((path) => resolve(dist, path));
for (const htmlFile of htmlFiles) {
  const source = await readFile(htmlFile, 'utf8');
  if (source.includes('astro-dev-toolbar') || source.includes('@vite/client'))
    throw new Error(`Development-only UI in production output: ${htmlFile}`);
  for (const [, href] of source.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (!href.startsWith('/') || href.startsWith('//')) continue;
    const pathname = new URL(href, 'https://mich43l.pro').pathname;
    const object = pathname.endsWith('/')
      ? `${pathname.slice(1)}index.html`
      : pathname.slice(1);
    await access(resolve(dist, object));
  }
}
// Publication safety: no private contact details and no unreviewed documents.
const published = await readdir(dist, { recursive: true });
const pdfs = published.filter((path) => path.endsWith('.pdf'));
if (pdfs.join() !== 'resume.pdf')
  throw new Error(`Unexpected PDF in the public artifact: ${pdfs.join(', ')}`);
for (const path of published.filter((p) =>
  /\.(html|js|json|txt|xml)$/.test(p),
)) {
  const source = await readFile(resolve(dist, path), 'utf8');
  if (/(?<![\d./])(?:\+84|0)\d{9}(?!\d)/.test(source))
    throw new Error(`Phone number in public artifact: ${path}`);
  for (const [address] of source.matchAll(/[\w.+-]+@[\w-]+\.[a-z]{2,}/gi))
    if (address !== 'michaeldang.general@gmail.com')
      throw new Error(`Unapproved email address in public artifact: ${path}`);
}
console.log(`Artifact check passed for ${required.length} required objects.`);
