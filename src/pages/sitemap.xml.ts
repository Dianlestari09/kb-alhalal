import type { APIRoute } from 'astro';
import { getPublicSiteData } from '../lib/data';

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export const GET: APIRoute = async ({ site, url }) => {
  const baseUrl = (site?.toString() || import.meta.env.PUBLIC_SITE_URL || url.origin).replace(/\/$/, '');
  const { activities, facilities, announcements, settings } = await getPublicSiteData();
  const today = (settings.updated_at || new Date().toISOString()).slice(0, 10);

  const entries = [
    { loc: `${baseUrl}/`, lastmod: today, changefreq: 'weekly', priority: '1.0' },
    { loc: `${baseUrl}/tentang`, lastmod: today, changefreq: 'monthly', priority: '0.9' },
    { loc: `${baseUrl}/program`, lastmod: today, changefreq: 'monthly', priority: '0.9' },
    { loc: `${baseUrl}/kegiatan`, lastmod: today, changefreq: 'weekly', priority: '0.9' },
    { loc: `${baseUrl}/fasilitas`, lastmod: today, changefreq: 'monthly', priority: '0.9' },
    { loc: `${baseUrl}/pengumuman`, lastmod: today, changefreq: 'daily', priority: '0.9' },
    { loc: `${baseUrl}/galeri`, lastmod: today, changefreq: 'weekly', priority: '0.8' },
    { loc: `${baseUrl}/kontak`, lastmod: today, changefreq: 'monthly', priority: '0.9' },
    ...announcements.map((n) => ({
      loc: `${baseUrl}/pengumuman/${encodeURIComponent(n.slug)}`,
      lastmod: (n.updated_at || n.published_at || today).slice(0, 10),
      changefreq: 'weekly',
      priority: '0.8',
    })),
    ...activities.map((a) => ({
      loc: `${baseUrl}/kegiatan/${encodeURIComponent(a.slug)}`,
      lastmod: (a.updated_at || today).slice(0, 10),
      changefreq: 'monthly',
      priority: '0.8',
    })),
    ...facilities.map((f) => ({
      loc: `${baseUrl}/fasilitas/${encodeURIComponent(f.slug)}`,
      lastmod: (f.updated_at || today).slice(0, 10),
      changefreq: 'monthly',
      priority: '0.8',
    })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map(
    (entry) => `  <url>
    <loc>${escapeXml(entry.loc)}</loc>
    <lastmod>${entry.lastmod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
};
