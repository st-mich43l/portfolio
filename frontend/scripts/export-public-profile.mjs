// Writes contract/public-profile.json from the typed content, or with --check
// fails when the committed file no longer matches it.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { createServer } from 'vite';

const output = resolve('contract/public-profile.json');
const server = await createServer({
  configFile: false,
  logLevel: 'error',
  appType: 'custom',
  server: { middlewareMode: true, hmr: false, ws: false },
});
try {
  const { serializePublicProfile } = await server.ssrLoadModule(
    '/src/data/public-profile.ts',
  );
  const next = serializePublicProfile();
  if (process.argv.includes('--check')) {
    const current = await readFile(output, 'utf8').catch(() => '');
    if (current !== next)
      throw new Error(
        'contract/public-profile.json is stale; run pnpm export:public-profile',
      );
    console.log('Public profile export matches the content.');
  } else {
    await mkdir(dirname(output), { recursive: true });
    await writeFile(output, next);
    console.log(`Wrote ${output}`);
  }
} finally {
  await server.close();
}
