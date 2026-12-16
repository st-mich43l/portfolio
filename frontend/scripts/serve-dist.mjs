// Static server for tests and local review of dist/, close to CloudFront:
// directory indexes, 404.html with status 404, gzip and the same cache split.
import { readFile, stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, join, resolve, sep } from 'node:path';
import { gzipSync } from 'node:zlib';

const root = resolve(process.argv[2] ?? 'dist');
const port = Number(process.argv[3] ?? 8765);
const types = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.pdf': 'application/pdf',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml; charset=utf-8',
};

async function find(pathname) {
  const file = join(root, decodeURIComponent(pathname));
  if (file !== root && !file.startsWith(root + sep)) return undefined;
  const info = await stat(file).catch(() => undefined);
  if (info?.isDirectory())
    return find(`${pathname.replace(/\/$/, '')}/index.html`);
  return info ? file : undefined;
}

createServer(async (request, response) => {
  const { pathname } = new URL(request.url ?? '/', 'http://localhost');
  const found = await find(pathname);
  const file = found ?? join(root, '404.html');
  const type = types[extname(file)] ?? 'application/octet-stream';
  const compress =
    /^(text|application\/(json|xml)|image\/svg)/.test(type) &&
    /\bgzip\b/.test(request.headers['accept-encoding'] ?? '');
  const body = await readFile(file);
  response.writeHead(found ? 200 : 404, {
    'Content-Type': type,
    'Cache-Control': pathname.startsWith('/_astro/')
      ? 'public, max-age=31536000, immutable'
      : 'public, max-age=60',
    ...(compress ? { 'Content-Encoding': 'gzip' } : {}),
  });
  response.end(compress ? gzipSync(body) : body);
}).listen(port, '127.0.0.1');
