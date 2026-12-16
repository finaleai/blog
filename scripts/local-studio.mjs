import { createHash, randomUUID } from 'node:crypto';
import { link, lstat, readFile, readdir, realpath, rename, unlink, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { JSON_SCHEMA, load } from 'js-yaml';
import sharp from 'sharp';

const endpoint = '/__journal/studio/posts';
const imageEndpoint = '/__journal/studio/images';
const photoLimit = 12 * 1024 * 1024;
const markdownLimit = 960_000;
const requestLimit = 2_000_000;
const localHost = /^(?:localhost|127\.0\.0\.1|\[::1\])(?::[0-9]{1,5})?$/i;
const reserved = /^(?:con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/i;

class RequestError extends Error {
  constructor(status, code) {
    super(code);
    this.status = status;
    this.code = code;
  }
}

function isLoopback(address) {
  return address === '::1' || address === '127.0.0.1' || address === '::ffff:127.0.0.1';
}

function safeSegment(name) {
  return name.length > 0 && !/^[.]|[. ]$|[\\<>:"|?*\u0000-\u001f]/.test(name) && !reserved.test(name);
}

function segmentsFor(path) {
  if (typeof path !== 'string' || path.length > 240 || !path.endsWith('.md')) throw new RequestError(400, 'invalid-path');
  const segments = path.split('/');
  if (!segments.every(safeSegment)) throw new RequestError(400, 'invalid-path');
  return segments;
}

function digest(bytes) {
  return createHash('sha256').update(bytes).digest('hex');
}

async function articlePath(root, name) {
  const segments = segmentsFor(name);
  const file = segments.pop();
  let parent = root;
  for (const part of segments) {
    parent = join(parent, part);
    const info = await lstat(parent);
    if (!info.isDirectory()) throw new RequestError(404, 'missing');
  }
  return join(parent, file);
}

async function listFiles(directory, extension, prefix = '') {
  const found = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (!safeSegment(entry.name)) continue;
    const path = prefix + entry.name;
    if (path.length > 240) continue;
    if (entry.isDirectory()) found.push(...await listFiles(join(directory, entry.name), extension, path + '/'));
    else if (entry.isFile() && extension.test(entry.name)) found.push(path);
  }
  return found;
}

async function readArticle(path) {
  const info = await lstat(path);
  if (!info.isFile()) throw new RequestError(404, 'missing');
  if (info.size > markdownLimit) throw new RequestError(413, 'too-large');
  const bytes = await readFile(path);
  if (bytes.length > markdownLimit) throw new RequestError(413, 'too-large');
  return { content: bytes.toString('utf8'), revision: digest(bytes) };
}

async function readBytes(request, limit) {
  if (Number(request.headers['content-length']) > limit) {
    request.resume();
    throw new RequestError(413, 'too-large');
  }
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    request.on('data', (part) => {
      size += part.length;
      if (size <= limit) chunks.push(part);
      else {
        chunks.length = 0;
        reject(new RequestError(413, 'too-large'));
      }
    });
    request.on('error', reject);
    request.on('end', () => resolve(Buffer.concat(chunks)));
  });
}

async function importPhoto(request, directory, name) {
  const formats = { 'image/jpeg': 'jpeg', 'image/png': 'png', 'image/webp': 'webp' };
  const format = formats[request.headers['content-type']];
  if (!format) throw new RequestError(415, 'image-format');
  const input = await readBytes(request, photoLimit);
  let photo;
  try {
    const pipeline = sharp(input, { limitInputPixels: 50_000_000, failOn: 'warning' });
    const metadata = await pipeline.metadata();
    if (metadata.format !== format || (metadata.pages ?? 1) > 1) throw new Error();
    photo = await pipeline.rotate().resize({ width: 1920, height: 1920, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 82 }).toBuffer({ resolveWithObject: true });
  } catch {
    throw new RequestError(422, 'invalid-image');
  }
  const normalizedName = (name ?? '').normalize('NFKC').replace(/\.[^.]*$/, '').replace(/[^\p{L}\p{N}]+/gu, '-');
  const stem = [...normalizedName].slice(0, 40).join('').replace(/^-+|-+$/g, '') || 'photo';
  const file = `${stem}-${digest(photo.data).slice(0, 16)}.webp`;
  const target = join(directory, file);
  const stage = join(directory, `.${randomUUID()}.studio-tmp`);
  let reused = false;
  try {
    await writeFile(stage, photo.data, { flag: 'wx' });
    try { await link(stage, target); }
    catch (error) {
      if (error.code !== 'EEXIST') throw error;
      const existing = await lstat(target);
      if (!existing.isFile() || existing.size !== photo.data.length || !(await readFile(target)).equals(photo.data)) {
        throw new RequestError(409, 'image-conflict');
      }
      reused = true;
    }
  } finally {
    await unlink(stage).catch(() => {});
  }
  return { file, width: photo.info.width, height: photo.info.height, size: photo.data.length, reused };
}

function validateContent(content) {
  if (typeof content !== 'string') throw new RequestError(400, 'invalid-request');
  if (Buffer.byteLength(content, 'utf8') > markdownLimit) throw new RequestError(413, 'too-large');
  const match = /^\uFEFF?---[ \t]*\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/.exec(content);
  let data;
  try { data = match && load(match[1], { schema: JSON_SCHEMA }); } catch { /* Invalid frontmatter. */ }
  if (!data || typeof data.title !== 'string' || !data.title.trim() || typeof data.description !== 'string'
    || !Number.isFinite(new Date(data.pubDate ?? '').valueOf())) throw new RequestError(400, 'invalid-article');
  if (Object.hasOwn(data, 'section') && !['blog', 'notes'].includes(data.section)) {
    throw new RequestError(400, 'invalid-article');
  }
  for (const name of ['category', 'cover', 'coverAlt']) {
    if (Object.hasOwn(data, name) && typeof data[name] !== 'string') throw new RequestError(400, 'invalid-article');
  }
  for (const name of ['draft', 'pinned']) {
    if (Object.hasOwn(data, name) && typeof data[name] !== 'boolean') throw new RequestError(400, 'invalid-article');
  }
  if (Object.hasOwn(data, 'tags') && (!Array.isArray(data.tags) || !data.tags.every((tag) => typeof tag === 'string'))) {
    throw new RequestError(400, 'invalid-article');
  }
  if (Object.hasOwn(data, 'updatedDate') && !Number.isFinite(new Date(data.updatedDate).valueOf())) {
    throw new RequestError(400, 'invalid-article');
  }
}

export function localStudioMiddleware(postsDirectory, imagesDirectory) {
  const pending = new Map();

  function serialize(path, operation) {
    const key = process.platform === 'win32' ? path.toLowerCase() : path;
    const task = (pending.get(key) ?? Promise.resolve()).catch(() => {}).then(operation);
    pending.set(key, task);
    return task.finally(() => { if (pending.get(key) === task) pending.delete(key); });
  }

  async function save(target, content, revision) {
    const stage = join(dirname(target), `.${randomUUID()}.studio-tmp`);
    try {
      await writeFile(stage, content, { flag: 'wx' });
      if (revision === null) {
        try { await link(stage, target); }
        catch (error) { if (error.code === 'EEXIST') throw new RequestError(409, 'exists'); throw error; }
      } else {
        const latest = await readArticle(target).catch((error) => {
          if (error.code === 'ENOENT' || error.code === 'missing') throw new RequestError(409, 'changed');
          throw error;
        });
        if (latest.revision !== revision) throw new RequestError(409, 'changed');
        await rename(stage, target);
      }
      return { revision: digest(content) };
    } finally {
      await unlink(stage).catch(() => {});
    }
  }

  return async function handle(request, response, next) {
    const requestTarget = request.url ?? '';
    const pathName = requestTarget.split('?', 1)[0];
    if (pathName !== endpoint && !(imagesDirectory && pathName === imageEndpoint)) return next();
    const url = new URL(requestTarget, 'http://localhost');
    const send = (status, data) => {
      response.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
      response.end(JSON.stringify(data));
    };

    try {
      const host = request.headers.host ?? '';
      const ownOrigin = `${request.socket.encrypted ? 'https' : 'http'}://${host.toLowerCase()}`;
      const origin = request.headers.origin;
      const scope = request.headers['sec-fetch-site'];
      const method = request.method;
      if (!isLoopback(request.socket.remoteAddress) || !localHost.test(host) || (origin && origin !== ownOrigin)
        || (scope && scope !== 'same-origin' && scope !== 'none') || (method !== 'GET' && origin !== ownOrigin)) {
        throw new RequestError(403, 'local-only');
      }
      if (pathName === imageEndpoint) {
        const root = await realpath(imagesDirectory);
        if (method === 'GET') {
          const files = await listFiles(root, /\.(?:avif|gif|jpe?g|png|svg|webp)$/i);
          return send(200, { files: files.sort((a, b) => a.localeCompare(b, 'zh-CN', { numeric: true })) });
        }
        if (method !== 'POST') throw new RequestError(405, 'method');
        const photo = await importPhoto(request, root, url.searchParams.get('name'));
        return send(photo.reused ? 200 : 201, photo);
      }
      const root = await realpath(postsDirectory);
      if (method === 'GET') {
        const path = url.searchParams.get('path');
        if (path !== null) return send(200, await readArticle(await articlePath(root, path)));
        const files = await listFiles(root, /\.md$/);
        return send(200, { files: files.sort((a, b) => a.localeCompare(b, 'zh-CN', { numeric: true })) });
      }
      if (method !== 'PUT') throw new RequestError(405, 'method');
      if (!/^application\/json(?:;|$)/i.test(request.headers['content-type'] ?? '')) throw new RequestError(415, 'invalid-request');
      const bytes = await readBytes(request, requestLimit);
      let data;
      try { data = JSON.parse(bytes.toString('utf8')); }
      catch { throw new RequestError(400, 'invalid-request'); }
      if (!data || typeof data !== 'object') throw new RequestError(400, 'invalid-request');
      const { path, content, revision } = data;
      if (revision === null) {
        if (typeof path !== 'string' || !/^[\p{L}\p{N}]+(?:-[\p{L}\p{N}]+)*\.md$/u.test(path)) throw new RequestError(400, 'invalid-path');
      } else if (typeof revision !== 'string' || !/^[0-9a-f]{64}$/.test(revision)) {
        throw new RequestError(400, 'invalid-request');
      }
      const target = await articlePath(root, path);
      validateContent(content);
      const result = await serialize(target, () => save(target, content, revision));
      return send(revision === null ? 201 : 200, result);
    } catch (error) {
      if (error instanceof RequestError) return send(error.status, { error: error.code });
      if (error.code === 'ENOENT') return send(404, { error: 'missing' });
      return send(500, { error: 'io' });
    }
  };
}

export function localStudioPlugin() {
  return {
    name: 'journal-local-studio',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use(localStudioMiddleware(join(server.config.root, 'src', 'content', 'posts'), join(server.config.publicDir, 'images')));
    },
  };
}
