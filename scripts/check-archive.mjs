// Run after astro build. Check the static files that Netlify will serve.
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, sep } from 'node:path';

const read = (path) => readFileSync(join('dist', path), 'utf8');
const routes = new Map();
const titles = new Set();
const assets = new Set();
const links = [];
for (const file of readdirSync('dist', { recursive: true })) {
    if (!/\.(html|xml)$/.test(file)) continue;
    const html = read(file);
    if (process.env.EXCLUDE_TEXT) assert(!html.includes(process.env.EXCLUDE_TEXT), file);
    if (!file.endsWith('.html')) continue;
    const route =
        '/' +
        file
            .split(sep)
            .join('/')
            .replace(/index\.html$/, '');
    if (route === '/meet/') {
        assert.match(html, /contact\//);
        continue;
    }
    routes.set(route, html);
    const ids = Array.from(html.matchAll(/\sid="([^"]+)"/g), (match) => match[1]);
    assert.equal(ids.length, new Set(ids).size, 'Duplicate IDs in ' + file);
    assert.equal(html.match(/<h1\b/g)?.length, 1, file);
    for (const [, target] of html.matchAll(/aria-controls="([^"]+)"/g)) assert(ids.includes(target), file + ' ' + target);
    for (const [, url] of html.matchAll(/property="og:image" content="([^"]+)"/g)) assets.add(new URL(url).pathname);
    const title = html.match(/<title>(.*?)<\/title>/)?.[1];
    assert(title && !titles.has(title), 'Duplicate or missing title at ' + route);
    titles.add(title);
    assert.match(html, /<link rel="canonical"/);
    assert.match(html, /<meta name="description" content="[^"]+"/);
    for (const [, url] of html.matchAll(/\s(?:href|src)="([^"]*)"/g)) {
        assert(url && url !== '#', route);
        if (url.startsWith('/') || url.startsWith('#')) links.push([route, url]);
    }
    for (const [tag] of html.matchAll(/<img\b[^>]*>/g)) {
        for (const attr of ['width', 'height', 'src', 'alt']) assert(tag.includes(' ' + attr + '='), route + ' ' + tag);
        for (const [, url] of tag.matchAll(/(\/_astro\/[\w.-]+) \d+w/g)) assets.add(url);
    }
}
for (const [route, href] of links) {
    const { pathname, hash } = new URL(href, 'https://local.invalid' + route);
    const target = routes.get(pathname) || routes.get(pathname + '/');
    if (!target) assets.add(pathname);
    if (hash) assert(target?.includes('id="' + hash.slice(1) + '"'), route + ' links to ' + href);
}
for (const asset of assets) {
    const path = join('dist', asset);
    assert(existsSync(path) && statSync(path).isFile() && statSync(path).size > 0, asset);
}
const home = routes.get('/');
assert.equal(home.match(/<project-print /g)?.length, 3);
assert.match(home, /id="timeline"/);
assert.equal(routes.get('/photos/').match(/<figure /g)?.length >= 6, true);
for (const path of [
    '/lab/',
    '/timeline/',
    '/contact/',
    '/museum/',
    '/now/',
    '/projects/',
    '/about/',
    '/blog/a-love-letter/',
    '/women-in-stem/',
    '/recommends/',
    '/search/',
    '/colophon/',
    '/resume/',
    '/404.html'
])
    assert(routes.has(path), path);
assert(read('rss.xml').includes('a-love-letter'));
assert(!read('rss.xml').includes('/blog/post-'));
assert.equal(routes.get('/lab/').match(/data-demo/g)?.length, 8);
assert.equal(routes.get('/timeline/').match(/data-enlarge/g)?.length >= 10, true);
assert(read('gurleen.vcf').includes('EMAIL;TYPE=INTERNET'));
assert(routes.get('/contact/').includes('data-netlify="true"'));
assert(!read('sitemap-0.xml').includes('/terms/'));
const { default: sharp } = await import('sharp');
const images = [...assets].filter((asset) => /\.(webp|jpe?g|png|svg)$/i.test(asset));
for (const image of images) await sharp(join('dist', image)).resize(8, 8).raw().toBuffer();
console.log(images.length + ' generated image files decoded.');
console.log(routes.size + ' pages, ' + links.length + ' references and ' + assets.size + ' local assets checked.');
