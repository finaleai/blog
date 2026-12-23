import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { load } from 'js-yaml';

const read = file => readFileSync(file, 'utf8');
const base = process.env.BLOG_PAGES === '1' ? '/blog/' : '/';
const published = folder => readdirSync(folder, { recursive: true })
  .filter(file => file.endsWith('.md'))
  .filter(file => !load(read(folder + '/' + file).split(/^---\s*$/m)[1]).draft);
const originals = new Set(published('src/content/posts'));
const pairs = published('src/content/en').filter(file => originals.has(file));
assert.ok(pairs.length, 'Expected bilingual articles');

for (const prefix of ['', 'en/']) {
  const index = JSON.parse(read('dist/' + prefix + 'search-index.json'));
  const opposite = prefix ? '' : 'en/';
  const routes = ['', 'archive/', 'kb/', 'projects/', 'reading/', ...pairs.map(file =>
    'posts/' + file.replaceAll('\\', '/').slice(0, -3) + '/',
  )];
  for (const route of routes) {
    const file = 'dist/' + prefix + route + 'index.html';
    const html = read(file);
    assert.ok(html.includes('<html lang="' + (prefix ? 'en' : 'zh-CN') + '"'), file);
    const target = html.match(/<a id="language-switch" href="([^"]+)"/)?.[1];
    assert.equal(target, base + opposite + route, file);
    if (!route.startsWith('posts/')) continue;
    assert.ok(index.some(item => item.url.replace(/\/?$/, '/') === base + prefix + route), file);
    const ids = new Set([...html.matchAll(/ id="([^"]+)"/g)].map(match => match[1]));
    for (const [, slug] of html.matchAll(/ href="#([^"]+)"/g)) {
      assert.ok(ids.has(decodeURIComponent(slug)), file + ' #' + slug);
    }
    const other = read('dist/' + opposite + route + 'index.html');
    for (const [, slug] of html.matchAll(/ data-alternate="([^"]+)"/g)) {
      assert.ok(other.includes(' id="' + slug + '"'), file + ' alternate #' + slug);
    }
  }
}
console.log('Checked language links, article anchors and search for ' + pairs.length + ' bilingual articles.');
