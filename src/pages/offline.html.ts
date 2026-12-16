import type { APIRoute } from 'astro';
import { offlineDocument } from '../offline/document';

export const GET: APIRoute = () => new Response(offlineDocument, {
  headers: { 'Content-Type': 'text/html; charset=utf-8' },
});
