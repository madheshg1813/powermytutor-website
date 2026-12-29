import { updatedOn } from '@/lib/pages';
import { site } from '@/lib/site';

// Every indexable page in src/pages. The 404 page and the redirects are not .astro routes to list.
const pages = Object.keys(import.meta.glob('./**/*.astro'))
  .map((f) => f.replace(/^\.\//, '/').replace(/\.astro$/, '').replace(/\/index$/, '/'))
  .filter((p) => p !== '/404');

export const GET = () =>
  new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((p) => `  <url><loc>${new URL(p, site.url).href}</loc>${updatedOn(p) ? `<lastmod>${updatedOn(p)}</lastmod>` : ''}</url>`).join('\n')}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
