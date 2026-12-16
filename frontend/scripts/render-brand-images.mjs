// Renders the raster brand assets (social card, touch icon) with the site fonts.
// Usage: node scripts/render-brand-images.mjs
import { readFile } from 'node:fs/promises';
import { chromium } from '@playwright/test';

const dataUrl = async (path, type) =>
  `data:${type};base64,${(await readFile(path)).toString('base64')}`;
const font = (name) =>
  dataUrl(`src/assets/fonts/${name}-latin-wght-normal.woff2`, 'font/woff2');
const [jakarta, geist, mono, portrait] = await Promise.all([
  font('plus-jakarta-sans'),
  font('geist'),
  font('geist-mono'),
  dataUrl('src/assets/images/portrait.webp', 'image/webp'),
]);
const mark = (size) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 32 32"><path fill="#f7f3ff" d="M3 27V5h5.8L16 13.7 21 7.7v9.4l-5 6-7-8.4V27z"/><path fill="#b49afa" d="M23 5h6v17.5L24.5 27H23z"/></svg>`;
const faces = `
  @font-face { font-family: J; src: url(${jakarta}); font-weight: 200 800; }
  @font-face { font-family: G; src: url(${geist}); font-weight: 100 900; }
  @font-face { font-family: M; src: url(${mono}); font-weight: 100 900; }
  * { margin: 0; box-sizing: border-box; }
`;
const card = `<style>${faces}
  body { width: 1200px; height: 630px; overflow: hidden; background: #0d0a15; color: #f7f3ff; font-family: G; position: relative; }
  body::before { content: ''; position: absolute; inset: 0; background: radial-gradient(600px 460px at 78% 40%, rgb(121 81 210 / .32), transparent 70%); }
  body::after { content: ''; position: absolute; inset: 0; background-image: linear-gradient(rgb(180 154 250 / .09) 1px, transparent 1px), linear-gradient(90deg, rgb(180 154 250 / .09) 1px, transparent 1px); background-size: 64px 64px; -webkit-mask-image: radial-gradient(520px 420px at 78% 45%, #000, transparent 75%); }
  .text { position: absolute; z-index: 1; left: 80px; top: 72px; bottom: 64px; display: flex; flex-direction: column; }
  .eyebrow { font: 500 18px M; letter-spacing: .12em; color: #b49afa; margin-top: auto; }
  h1 { font: 700 82px/1.1 J; letter-spacing: -.032em; margin-top: 18px; }
  h1 span { color: #b49afa; }
  h2 { font: 600 34px/1.3 J; letter-spacing: -.015em; margin-top: 8px; }
  p { color: #b4abbf; font-size: 18px; white-space: nowrap; margin-top: 18px; }
  .host { font: 400 18px M; color: #b4abbf; margin-top: 56px; }
  figure { position: absolute; z-index: 1; right: 96px; top: 75px; padding: 10px; width: 384px; height: 480px; border: 1px solid #5a466f; border-radius: 20px; background: #17111f; }
  img { width: 100%; height: 100%; object-fit: cover; object-position: 50% 65%; border-radius: 12px; }
</style>
<div class="text">${mark(56)}
  <p class="eyebrow">ENGINEER &amp; FOUNDER</p>
  <h1>Michael Dang<span>.</span></h1>
  <h2>DevOps &amp; Platform Engineer</h2>
  <p>Cloud Architecture · Distributed Systems · Infrastructure Automation</p>
  <p class="host">mich43l.pro</p>
</div>
<figure><img src="${portrait}"></figure>`;
const icon = `<style>${faces} body { width: 180px; height: 180px; display: grid; place-items: center; background: #0d0a15; }</style>${mark(132)}`;

const browser = await chromium.launch();
for (const [html, width, height, path] of [
  [card, 1200, 630, 'public/brand/og-image.png'],
  [icon, 180, 180, 'public/brand/apple-touch-icon.png'],
]) {
  const page = await browser.newPage({ viewport: { width, height } });
  await page.setContent(html);
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all([...document.images].map((image) => image.decode()));
  });
  await page.screenshot({ path });
  await page.close();
}
await browser.close();
