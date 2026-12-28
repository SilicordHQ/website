import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const lines = site
    ? ['User-agent: *', 'Disallow:', `Sitemap: ${new URL('/sitemap-index.xml', site)}`]
    : ['User-agent: *', 'Disallow: /'];
  return new Response(lines.join('\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
