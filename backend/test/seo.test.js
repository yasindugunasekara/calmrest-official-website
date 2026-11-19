const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { resolve } = require('node:path');
const request = require('supertest');
const root = resolve(__dirname, '../..');
const read = path => readFileSync(resolve(root, path), 'utf8');

test('sitemap lists public pages and current rooms, without private or duplicate URLs', async () => {
  const { buildSitemap } = await import('../../frontend/api/sitemap.js');
  const id = '507f1f77bcf86cd799439011';
  const xml = buildSitemap([{ _id: id }, { _id: id }]);
  assert.match(xml, /xmlns="http:\/\/www.sitemaps.org\/schemas\/sitemap\/0.9"/);
  assert.equal((xml.match(/<loc>/g) || []).length, 8);
  assert.ok(xml.includes(`https://www.calmrestmidigama.com/rooms/${id}`));
  assert.doesNotMatch(xml, /admin|profile|login|register|\/api|\/book|write-review/);
  assert.throws(() => buildSitemap([{ _id: '</loc>' }]));
  assert.throws(() => buildSitemap({ error: 'Unavailable' }));
  assert.equal((buildSitemap([]).match(/<loc>/g) || []).length, 7);
});

test('sitemap HTTP endpoint fetches rooms and handles outages without caching partial data', async t => {
  const { default: handler } = await import('../../frontend/api/sitemap.js');
  const app = require('express')();
  app.all('/sitemap.xml', handler);
  const fetchMock = t.mock.method(globalThis, 'fetch', async url => {
    assert.match(url, /\/api\/rooms$/);
    return { ok: true, json: async () => [{ _id: '507f1f77bcf86cd799439011' }] };
  });
  const response = await request(app).get('/sitemap.xml').expect(200).expect('Content-Type', /application\/xml/);
  assert.match(response.text, /\/rooms\/507f1f77bcf86cd799439011/);
  assert.match(response.headers['cache-control'], /s-maxage=3600/);
  await request(app).head('/sitemap.xml').expect(200);
  await request(app).post('/sitemap.xml').expect(405).expect('Allow', 'GET, HEAD');
  fetchMock.mock.mockImplementation(async () => { throw new Error('Offline'); });
  await request(app).get('/sitemap.xml').expect(503).expect('Cache-Control', 'no-store').expect('Retry-After', '300');
});

test('admin and API responses declare noindex, including API errors', async () => {
  const admin = JSON.parse(read('Dashbord 2/vercel.json'));
  assert.ok(admin.headers.find(rule => rule.source === '/(.*)').headers.some(header => header.key === 'X-Robots-Tag' && header.value.includes('noindex')));
  assert.match(read('Dashbord 2/index.html'), /name="robots" content="noindex/);
  const app = require('../app');
  for (const path of ['/api/health', '/robots.txt', '/unknown']) {
    const response = await request(app).get(path);
    assert.equal(response.headers['x-robots-tag'], 'noindex, nofollow, noarchive');
  }
});

test('crawler routing serves sitemap and robots separately from the SPA and excludes private pages', () => {
  const config = JSON.parse(read('frontend/vercel.json'));
  assert.deepEqual(config.rewrites[0], { source: '/sitemap.xml', destination: '/api/sitemap' });
  const spaPattern = new RegExp(`^${config.rewrites[1].source}$`);
  for (const path of ['/sitemap.xml', '/robots.txt', '/api/sitemap']) assert.equal(spaPattern.test(path), false);
  assert.equal(spaPattern.test('/rooms'), true);
  const privateRule = config.headers.find(rule => rule.headers.some(header => header.key === 'X-Robots-Tag'));
  const privatePattern = new RegExp(`^${privateRule.source}$`, 'i');
  for (const path of ['/login', '/profile', '/admin', '/admin/users', '/reset-password', '/book']) assert.equal(privatePattern.test(path), true);
  for (const path of ['/', '/rooms', '/contact', '/sitemap.xml']) assert.equal(privatePattern.test(path), false);
  assert.match(read('frontend/public/robots.txt'), /Sitemap: https:\/\/www.calmrestmidigama.com\/sitemap.xml/);
  assert.doesNotMatch(read('Dashbord 2/public/robots.txt'), /Disallow: \//);
});
