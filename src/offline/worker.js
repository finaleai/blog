const SHELL_PREFIX = 'finaleai-offline-shell-';
const SHELL_CACHE = SHELL_PREFIX + OFFLINE_REVISION;
const INDEX_CACHE = 'finaleai-offline-index-v1';
const ARTICLE_PREFIX = 'finaleai-offline-article-v1-';
const SCOPE = new URL(self.registration.scope);
const FALLBACK_URL = new URL('offline.html', SCOPE).href;
const localPath = url => url.href.startsWith(SCOPE.href) ? url.pathname.slice(SCOPE.pathname.length - 1) : '';
const INDEX_URL = new URL('.offline-storage/index', SCOPE).href;
const MAX_ARTICLES = 12;
const MAX_ASSETS = 80;
const MAX_ARTICLE_BYTES = 16 * 1024 * 1024;
const MAX_TOTAL_BYTES = 48 * 1024 * 1024;
const MAX_DOCUMENT_BYTES = 2 * 1024 * 1024;

let changes = Promise.resolve();

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(SHELL_CACHE);
    await cache.add(new Request(FALLBACK_URL, { cache: 'reload' }));
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    await pruneArticleCaches(await readIndex());
    const staleCaches = (await caches.keys()).filter((name) => name.startsWith(SHELL_PREFIX) && name !== SHELL_CACHE);
    await Promise.all(staleCaches.map((name) => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  if (request.mode === 'navigate' || assetUrl(request.url)) event.respondWith(networkFirst(request));
});

async function networkFirst(request) {
  try {
    return await fetch(request);
  } catch {
    return (await findOfflineResponse(request)) ?? Response.error();
  }
}

async function findOfflineResponse(request) {
  if (request.mode === 'navigate') {
    const path = articlePath(request.url);
    if (path) {
      const article = (await readIndex()).find((entry) => entry.path === path);
      if (article) {
        const document = await caches.match(new URL(path, self.location.origin).href, { cacheName: article.cacheName });
        if (document) return document;
      }
    }
    return caches.match(FALLBACK_URL, { cacheName: SHELL_CACHE });
  }

  const articles = await readIndex();
  const referringArticle = articlePath(request.referrer);
  if (referringArticle) {
    articles.sort((a, b) => Number(b.path === referringArticle) - Number(a.path === referringArticle));
  }
  for (const article of articles) {
    const asset = await caches.match(request.url, { cacheName: article.cacheName });
    if (asset) return asset;
  }
}

self.addEventListener('message', (event) => {
  const port = event.ports[0];
  if (!port || !event.data || !event.source || !isLocalClient(event.source)) return;

  const task = changes.then(async () => {
    switch (event.data.type) {
      case 'offline-list':
        return listArticles();
      case 'offline-save':
        await saveArticle(event.data);
        break;
      case 'offline-remove':
        await removeArticle(event.data.path);
        break;
      default:
        throw new OfflineError('离线操作无法识别。');
    }
    for (const client of await self.clients.matchAll({ type: 'window' })) {
      client.postMessage({ type: 'offline-changed' });
    }
    return listArticles();
  });

  const reply = task.then(
    (result) => port.postMessage({ ok: true, ...result }),
    (error) => port.postMessage({
      ok: false,
      message: error instanceof OfflineError ? error.message : '离线操作失败，请检查连接和浏览器存储空间。',
    }),
  );
  changes = reply.catch(() => {});
  event.waitUntil(changes);
});

class OfflineError extends Error {}

function isLocalClient(client) {
  return typeof client.url === 'string' && client.url.startsWith(SCOPE.href);
}

function articlePath(value) {
  if (typeof value !== 'string' || !value) return null;
  try {
    const url = new URL(value, self.location.origin);
    if (url.origin !== self.location.origin || !/^\/(?:en\/)?posts\/[^/]+(?:\/[^/]+)*\/?$/.test(localPath(url))) return null;
    return url.pathname.replace(/\/$/, '');
  } catch {
    return null;
  }
}

function assetUrl(value, base = self.location.origin) {
  if (typeof value !== 'string' || !value || value.startsWith('#')) return null;
  try {
    const url = new URL(value, base);
    if (url.origin !== self.location.origin || url.username || url.password) return null;
    if (!/^\/(?:_astro|images|icons|fonts)\//.test(localPath(url)) && localPath(url) !== '/favicon.svg') return null;
    url.hash = '';
    return url.href;
  } catch {
    return null;
  }
}

async function readIndex() {
  const response = await caches.match(INDEX_URL, { cacheName: INDEX_CACHE });
  return response ? response.json() : [];
}

async function writeIndex(articles) {
  const cache = await caches.open(INDEX_CACHE);
  await cache.put(INDEX_URL, new Response(JSON.stringify(articles), {
    headers: { 'Content-Type': 'application/json' },
  }));
}

async function pruneArticleCaches(index) {
  const activeNames = new Set(index.map((article) => article.cacheName));
  const abandoned = (await caches.keys()).filter((name) => name.startsWith(ARTICLE_PREFIX) && !activeNames.has(name));
  await Promise.all(abandoned.map((name) => caches.delete(name)));
}

async function listArticles() {
  const articles = (await readIndex()).map(({ path, title, bytes, savedAt }) => ({ path, title, bytes, savedAt }));
  return { articles, capacity: MAX_ARTICLES };
}

async function saveArticle({ path: inputPath, title, html, assets }) {
  const path = articlePath(inputPath);
  if (!path || typeof title !== 'string' || typeof html !== 'string' || !Array.isArray(assets)) {
    throw new OfflineError('这篇文章无法保存。');
  }
  const document = new Blob([html], { type: 'text/html; charset=utf-8' });
  if (document.size > MAX_DOCUMENT_BYTES || assets.length > MAX_ASSETS) {
    throw new OfflineError('这篇文章包含的资源过多，无法离线保存。');
  }

  const index = await readIndex();
  await pruneArticleCaches(index);
  const previous = index.find((entry) => entry.path === path);
  if (!previous && index.length >= MAX_ARTICLES) {
    throw new OfflineError('已到保存篇数上限，请先删除一篇离线文章。');
  }
  const others = index.filter((entry) => entry.path !== path);
  const availableBytes = Math.min(MAX_ARTICLE_BYTES, MAX_TOTAL_BYTES - others.reduce((total, entry) => total + entry.bytes, 0));
  if (document.size > availableBytes) throw sizeLimit();

  const cacheName = ARTICLE_PREFIX + crypto.randomUUID();
  const cache = await caches.open(cacheName);
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20_000);
  const documentUrl = new URL(path, self.location.origin).href;
  try {
    await cache.put(documentUrl, new Response(document));
    const bytes = document.size + await cacheAssets(cache, assets, availableBytes - document.size, controller.signal);
    await writeIndex([{
      path,
      title: title.trim().slice(0, 300) || path,
      bytes,
      savedAt: Date.now(),
      cacheName,
    }, ...others]);
  } catch (error) {
    await caches.delete(cacheName);
    throw error;
  } finally {
    clearTimeout(timeout);
  }
  if (previous) await caches.delete(previous.cacheName);
}

async function cacheAssets(cache, input, availableBytes, signal) {
  const pending = new Set(input.map((url) => assetUrl(url)).filter(Boolean));
  let total = 0;

  for (const url of pending) {
    if (pending.size > MAX_ASSETS) throw new OfflineError('这篇文章包含的资源过多，无法离线保存。');
    const response = await fetch(url, { redirect: 'error', signal });
    if (response.status !== 200 || !response.body) throw new OfflineError('有一项文章资源下载失败，请重试。');
    const resource = await readResource(response, availableBytes - total);
    total += resource.size;
    await cache.put(url, new Response(resource));

    const pathname = localPath(new URL(url));
    if (!pathname.startsWith('/_astro/') || !/\.(?:css|m?js)$/.test(pathname)) continue;
    for (const dependency of getDependencies(await resource.text(), url, pathname.endsWith('.css'))) {
      pending.add(dependency);
    }
  }
  return total;
}

function getDependencies(source, base, isStylesheet) {
  const pattern = isStylesheet
    ? /(?:url\(\s*|@import\s+)(?:['"]([^'"]+)['"]|([^'"\s)]+))/g
    : /\b(?:from\s*|import\s*(?:\(\s*)?)['"]((?:\.{1,2}\/|\/(?!\/))[^'"]+)['"]/g;
  return Array.from(source.matchAll(pattern), (match) => assetUrl(match[1] ?? match[2], base)).filter(Boolean);
}

async function readResource(response, availableBytes) {
  const declared = Number(response.headers.get('Content-Length'));
  // The response size can increase after the browser decodes it.
  if (declared > availableBytes) throw sizeLimit();
  const reader = response.body.getReader();
  const chunks = [];
  let size = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > availableBytes) {
      await reader.cancel();
      throw sizeLimit();
    }
    chunks.push(value);
  }
  const type = response.headers.get('Content-Type') ?? 'application/octet-stream';
  return new Blob(chunks, { type });
}

function sizeLimit() {
  return new OfflineError('离线空间不足，请删除一篇已保存的文章后重试。');
}

async function removeArticle(value) {
  const path = articlePath(value);
  const index = await readIndex();
  const article = index.find((entry) => entry.path === path);
  if (!article) return;
  await writeIndex(index.filter((entry) => entry !== article));
  await caches.delete(article.cacheName);
}
