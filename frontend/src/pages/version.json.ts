import type { APIRoute } from 'astro';

export const prerender = true;

export const GET: APIRoute = () => {
  const metadata = {
    name: 'mich43l-portfolio',
    version: '0.2.0',
    commit: import.meta.env.BUILD_COMMIT_SHA || 'unknown',
    builtAt: new Date().toISOString(),
  };
  return new Response(JSON.stringify(metadata, null, 2), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-cache',
    },
  });
};
