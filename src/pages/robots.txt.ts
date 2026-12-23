import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site, url }) => {
  const baseUrl = (site?.toString() || import.meta.env.PUBLIC_SITE_URL || url.origin).replace(/\/$/, '');
  const body = `User-agent: *
Allow: /
Disallow: /admin
Disallow: /api/

Sitemap: ${baseUrl}/sitemap.xml
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=86400',
    },
  });
};
