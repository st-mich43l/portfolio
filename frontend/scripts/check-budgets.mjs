import { readdir } from 'node:fs/promises';
import { readFileSync, statSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { resolve } from 'node:path';

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const paths = await Promise.all(
    entries.map((entry) =>
      entry.isDirectory()
        ? walk(resolve(dir, entry.name))
        : resolve(dir, entry.name),
    ),
  );
  return paths.flat();
}
const files = await walk(resolve('dist'));
const relevant = files.filter((file) => /\.(html|css|js)$/.test(file));
const compressed = relevant.reduce(
  (sum, file) => sum + gzipSync(readFileSync(file)).length,
  0,
);
const scripts = files
  .filter((file) => file.endsWith('.js'))
  .reduce((sum, file) => sum + gzipSync(readFileSync(file)).length, 0);
const initialAssets = [
  // A browser fetches one responsive variant: count the largest.
  files
    .filter((file) => /portrait\..+\.webp$/.test(file))
    .sort((a, b) => statSync(b).size - statSync(a).size)[0],
  resolve('dist/favicon.svg'),
  ...files.filter((file) => file.endsWith('.woff2')),
].reduce((sum, file) => sum + readFileSync(file).length, 0);
const initialTransfer = compressed + initialAssets;
if (initialTransfer > 500 * 1024)
  throw new Error(
    `Initial compressed assets budget exceeded: ${initialTransfer} bytes`,
  );
if (scripts > 75 * 1024)
  throw new Error(`JavaScript gzip budget exceeded: ${scripts} bytes`);
console.log(
  `Initial lab transfer estimate: ${initialTransfer} B (gzip for HTML/CSS/JS, stored bytes for image/fonts); JavaScript: ${scripts} B gzip`,
);
