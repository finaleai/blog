import { sitePath } from '../utils/site-path';
import type { APIRoute } from 'astro';
import { SITE_CONFIG } from '../site.config';

export const GET: APIRoute = () => new Response(JSON.stringify({
  id: sitePath('/'),
  name: SITE_CONFIG.title,
  short_name: SITE_CONFIG.title,
  description: SITE_CONFIG.subtitle,
  lang: SITE_CONFIG.language,
  start_url: sitePath('/'),
  scope: sitePath('/'),
  display: 'standalone',
  background_color: '#f4f9ff',
  theme_color: '#f4f9ff',
  icons: [192, 512].map((size) => ({
    src: sitePath('/icons/journal-' + size + '.png'),
    sizes: size + 'x' + size,
    type: 'image/png',
    purpose: 'any',
  })),
}), { headers: { 'Content-Type': 'application/manifest+json; charset=utf-8' } });
