import assert from 'node:assert/strict';
import { mkdtemp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Readable } from 'node:stream';
import test from 'node:test';
import sharp from 'sharp';
import { localStudioMiddleware } from '../scripts/local-studio.mjs';

const endpoint = '/__journal/studio/posts';
const imagesUrl = '/__journal/studio/images';
const local = '127.0.0.1:4321';
const article = (body) => `---\ntitle: Test article\ndescription: Local test\npubDate: 2026-11-28\n---\n\n${body}\n`;

async function setup(t) {
  const root = await mkdtemp(join(tmpdir(), 'shiguang-studio-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const posts = join(root, 'posts');
  await mkdir(posts);
  const images = join(root, 'images');
  await mkdir(images);
  const middleware = localStudioMiddleware(posts, images);

  const request = (method, url, data, options = {}) => new Promise((resolve, reject) => {
    const incoming = Readable.from(data === undefined ? [] : [Buffer.isBuffer(data) ? data : Buffer.from(JSON.stringify(data))]);
    Object.assign(incoming, {
      method, url,
      headers: {
        host: local, origin: `http://${local}`, 'sec-fetch-site': 'same-origin', 'content-type': 'application/json',
        ...options.headers,
      },
      socket: { remoteAddress: options.address ?? '127.0.0.1' },
    });
    let status;
    const response = {
      writeHead(code) { status = code; },
      end(payload) { resolve({ status, data: JSON.parse(payload) }); },
    };
    middleware(incoming, response, () => resolve({ status: 404 })).catch(reject);
  });
  return { posts, images, root, request };
}

test('lists and opens nested Markdown articles', async (t) => {
  const { posts, request } = await setup(t);
  await mkdir(join(posts, '手账'));
  await writeFile(join(posts, '手账', '初冬.md'), article('Nested article'));
  await writeFile(join(posts, 'unrelated.txt'), 'Not a post');
  assert.deepEqual((await request('GET', endpoint)).data.files, ['手账/初冬.md']);
  const result = await request('GET', endpoint + '?path=' + encodeURIComponent('手账/初冬.md'));
  assert.equal(result.status, 200);
  assert.equal(result.data.content, article('Nested article'));
  assert.match(result.data.revision, /^[0-9a-f]{64}$/);
});

test('creates a new article without replacing an existing file', async (t) => {
  const { posts, request } = await setup(t);
  const path = '冬日-记录.md';
  const result = await request('PUT', endpoint, { path, content: article('First'), revision: null });
  assert.equal(result.status, 201);
  const duplicate = await request('PUT', endpoint, { path, content: article('Second'), revision: null });
  assert.deepEqual(duplicate, { status: 409, data: { error: 'exists' } });
  assert.equal(await readFile(join(posts, path), 'utf8'), article('First'));
  assert.deepEqual(await readdir(posts), [path]);
});

test('preserves the chosen blog or notes section and rejects typos before saving', async (t) => {
  const { posts, request } = await setup(t);
  for (const section of ['blog', 'notes', 'unknown']) {
    const path = section + '.md';
    const content = article('Article body').replace('title:', 'section: ' + section + '\ntitle:');
    const result = await request('PUT', endpoint, { path, content, revision: null });
    if (section === 'unknown') {
      assert.equal(result.status, 400);
      assert.equal(result.data.error, 'invalid-article');
      assert.ok(!(await readdir(posts)).includes(path));
    } else {
      assert.equal(result.status, 201);
      assert.equal(await readFile(join(posts, path), 'utf8'), content);
    }
  }
});

test('only applies one edit when two saves start from the same revision', async (t) => {
  const { posts, request } = await setup(t);
  const path = 'existing.md';
  const filename = join(posts, path);
  await writeFile(filename, article('Before'));
  const { revision } = (await request('GET', endpoint + '?path=' + path)).data;
  const updates = ['Update one', 'Update two'];
  const results = await Promise.all(updates.map((body) => request('PUT', endpoint, { path, content: article(body), revision })));
  assert.deepEqual(results.map(({ status }) => status).sort(), [200, 409]);
  assert.equal(await readFile(filename, 'utf8'), article(updates[results.findIndex(({ status }) => status === 200)]));
  const current = (await request('GET', endpoint + '?path=' + path)).data;
  await writeFile(filename, article('Changed by another editor'));
  assert.deepEqual(await request('PUT', endpoint, { path, content: article('Stale edit'), revision: current.revision }),
    { status: 409, data: { error: 'changed' } });
  assert.equal(await readFile(filename, 'utf8'), article('Changed by another editor'));
});

test('rejects foreign origins, non-loopback connections, traversal and invalid content', async (t) => {
  const { posts, root, request } = await setup(t);
  await writeFile(join(root, 'outside.md'), article('Outside'));
  const valid = { path: 'would-create.md', content: article('Body'), revision: null };
  assert.equal((await request('PUT', endpoint, valid, { headers: { origin: 'https://other.example' } })).status, 403);
  assert.equal((await request('GET', endpoint, undefined, { address: '192.0.2.30' })).status, 403);
  assert.equal((await request('GET', endpoint, undefined, { headers: { host: 'other.example' } })).status, 403);
  assert.equal((await request('GET', endpoint + '?path=..%2Foutside.md')).status, 400);
  assert.equal((await request('PUT', endpoint, { ...valid, path: 'CON.md' })).status, 400);
  assert.equal((await request('PUT', endpoint, { ...valid, content: '# No metadata' })).status, 400);
  assert.deepEqual(await readdir(posts), []);
});

test('lists project images and atomically imports a scaled, oriented WebP copy', async (t) => {
  const { images, request } = await setup(t);
  await mkdir(join(images, '冬天'));
  await writeFile(join(images, '冬天', '原稿.svg'), '<svg/>');
  await writeFile(join(images, 'notes.txt'), 'not a photo');
  const bytes = await sharp({ create: { width: 2500, height: 1000, channels: 3, background: '#976' } })
    .jpeg().withMetadata({ orientation: 6 }).toBuffer();
  const url = imagesUrl + '?name=' + encodeURIComponent('窗边的咖啡.jpg');
  const importImage = () => request('POST', url, bytes, { headers: { 'content-type': 'image/jpeg' } });
  const results = await Promise.all([importImage(), importImage()]);
  assert.deepEqual(results.map((item) => item.status).sort(), [200, 201]);
  const { file, width, height, size } = results[0].data;
  assert.match(file, /^窗边的咖啡-[a-f0-9]{16}\.webp$/);
  assert.equal(file, results[1].data.file);
  const stored = await readFile(join(images, file));
  assert.equal(size, stored.length);
  const metadata = await sharp(stored).metadata();
  assert.deepEqual([width, height, metadata.format, metadata.exif], [768, 1920, 'webp', undefined]);
  const list = (await request('GET', imagesUrl)).data.files;
  assert.deepEqual(list.sort(), [file, '冬天/原稿.svg'].sort());
  await writeFile(join(images, file), 'Changed by author');
  assert.equal((await importImage()).status, 409);
  assert.equal(await readFile(join(images, file), 'utf8'), 'Changed by author');
});

test('rejects unsupported photos, oversized requests and foreign image imports before writing', async (t) => {
  const { images, request } = await setup(t);
  const data = Buffer.from('<svg/>');
  const submit = (headers) => request('POST', imagesUrl, data, { headers: { 'content-type': 'image/jpeg', ...headers } });
  assert.equal((await submit({ 'content-type': 'image/svg+xml' })).status, 415);
  assert.equal((await submit({})).status, 422);
  assert.equal((await submit({ 'content-length': 13 * 1024 * 1024 })).status, 413);
  assert.equal((await submit({ origin: 'https://elsewhere.example' })).status, 403);
  assert.deepEqual(await readdir(images), []);
});
