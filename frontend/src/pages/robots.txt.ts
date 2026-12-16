import type { APIRoute } from 'astro';

export const prerender = true;

export const GET: APIRoute = () => {
  const content = import.meta.env.PROD
    ? 'User-agent: *\nAllow: /\nSitemap: https://mich43l.pro/sitemap-index.xml\n'
    : 'User-agent: *\nDisallow: /\n';
  return new Response(content, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
