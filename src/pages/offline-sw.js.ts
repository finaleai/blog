import type { APIRoute } from 'astro';
import workerSource from '../offline/worker.js?raw';
import { offlineDocument } from '../offline/document';

// FNV-1a gives the fallback shell a new cache name when either source changes.
let hash = 2166136261;
const source = workerSource + offlineDocument;
for (let index = 0; index < source.length; index++) {
  hash = Math.imul(hash ^ source.charCodeAt(index), 16777619);
}
const revision = (hash >>> 0).toString(16);

export const GET: APIRoute = () => new Response(
  'const OFFLINE_REVISION = ' + JSON.stringify(revision) + ';\n' + workerSource,
  { headers: { 'Content-Type': 'text/javascript; charset=utf-8', 'Cache-Control': 'no-cache' } },
);
