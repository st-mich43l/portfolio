import { access, readFile, stat, readdir } from 'node:fs/promises';
import { resolve } from 'node:path';

const dist = resolve('dist');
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
  version.version !== '0.2.0' ||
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
const missingAsset = await stat(resolve(dist, 'mich43l-avatar.webp'));
if (!missingAsset.size) throw new Error('Avatar asset is empty');
const htmlFiles = (await readdir(dist, { recursive: true }))
  .filter((path) => path.endsWith('.html'))
  .map((path) => resolve(dist, path));
for (const htmlFile of htmlFiles) {
  const source = await readFile(htmlFile, 'utf8');
  for (const [, href] of source.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (!href.startsWith('/') || href.startsWith('//')) continue;
    const pathname = new URL(href, 'https://mich43l.pro').pathname;
    const object = pathname.endsWith('/')
      ? `${pathname.slice(1)}index.html`
      : pathname.slice(1);
    await access(resolve(dist, object));
  }
}
console.log(`Artifact check passed for ${required.length} required objects.`);
