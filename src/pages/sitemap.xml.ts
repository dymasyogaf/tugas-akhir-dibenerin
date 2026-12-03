import type { APIRoute } from 'astro';
import { SITE } from '../data/site';

const ROUTES = [
  '/',
  '/skripsi-tesis/',
  '/olah-data/',
  '/harga/',
  '/tentang-kami/',
  '/kontak/',
  '/testimoni/',
  '/artikel/',
];

export const GET: APIRoute = () => {
  const urls = ROUTES.map(
    (route) => `<url><loc>${SITE.url}${route}</loc></url>`,
  ).join('');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>\n`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
