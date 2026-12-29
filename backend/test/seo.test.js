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
  assert.equal((xml.match(/<loc>/g) || []).length, 7);
  assert.ok(xml.includes(`https://www.calmrestmidigama.com/rooms/${id}`));
  assert.doesNotMatch(xml, /admin|profile|login|register|\/api|\/book|write-review/);
  assert.throws(() => buildSitemap([{ _id: '</loc>' }]));
  assert.throws(() => buildSitemap({ error: 'Unavailable' }));
  assert.equal((buildSitemap([]).match(/<loc>/g) || []).length, 6);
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
  assert.deepEqual(config.rewrites.find(rule => rule.source === '/sitemap.xml'), { source: '/sitemap.xml', destination: '/api/sitemap' });
  const spaPattern = new RegExp(`^${config.rewrites.find(rule => rule.destination === '/api/room-page?view=list').source}$`);
  for (const path of ['/sitemap.xml', '/robots.txt', '/api/sitemap']) assert.equal(spaPattern.test(path), false);
  assert.equal(spaPattern.test('/rooms'), true);
  const privateRule = config.headers.find(rule => rule.headers.some(header => header.key === 'X-Robots-Tag'));
  const privatePattern = new RegExp(`^${privateRule.source}$`, 'i');
  for (const path of ['/login', '/profile', '/admin', '/admin/users', '/reset-password', '/book']) assert.equal(privatePattern.test(path), true);
  for (const path of ['/', '/rooms', '/contact', '/sitemap.xml']) assert.equal(privatePattern.test(path), false);
  assert.match(read('frontend/public/robots.txt'), /Sitemap: https:\/\/www.calmrestmidigama.com\/sitemap.xml/);
  assert.doesNotMatch(read('Dashbord 2/public/robots.txt'), /Disallow: \//);
});

test('guest API rewrites forward backend resources and leave frontend functions alone', () => {
  const config = JSON.parse(read('frontend/vercel.json'));
  const rewrite = config.rewrites.find(rule => rule.source.startsWith('/api/:resource'));
  const route = new RegExp(`^${rewrite.source.replace(':resource', '').replace('/:path*', '(?:/.*)?')}$`);
  for (const path of ['/api/rooms', '/api/rooms/507f1f77bcf86cd799439011', '/api/testimonials', '/api/auth/login']) {
    assert.match(path, route);
  }
  for (const path of ['/api/sitemap', '/api/booking-redirect', '/api/room-page']) assert.doesNotMatch(path, route);
  assert.equal(rewrite.destination, 'https://hotel-managment-system-six.vercel.app/api/:resource/:path*');
});

test('room pages describe rooms in server HTML and escape stored text', async () => {
  const { roomBody, roomListBody } = await import('../../frontend/api/room-page.js');
  const { pageHead } = await import('../../frontend/seo/site.js');
  const room = { _id: '507f1f77bcf86cd799439011', name: '<img src=x onerror=alert(1)>', description: '</script><script>alert(1)</script>', bed: 'King Bed', guests: 2, size: '25', amenities: ['hotWater'], images: ['javascript:alert(1)'] };
  for (const html of [roomBody(room), roomListBody([room]), pageHead('/rooms/' + room._id, room)]) {
    assert.doesNotMatch(html, /<img src=x|<script>alert|src="javascript:/);
  }
  assert.match(roomBody(room), /Size: 25 m²/);
  assert.match(roomBody(room), /Amenities: Hot water/);
  assert.match(roomBody({ ...room, description: '' }), /up to 2 guests/);
  assert.throws(() => roomListBody([{ _id: '"><script>', name: 'x' }]));
});

test('structured data is valid JSON and llms.txt carries the main hotel facts', async () => {
  const { pages, pageHead, llmsText } = await import('../../frontend/seo/site.js');
  for (const path of pages.keys()) {
    const blocks = [...pageHead(path).matchAll(/<script[^>]*ld\+json[^>]*>([\s\S]*?)<\/script>/g)];
    assert.ok(blocks.length, path);
    for (const [, json] of blocks) assert.doesNotThrow(() => JSON.parse(json), path);
  }
  for (const fact of ['Midigama', '+94 78 590 7779', '+94 71 036 3045', 'booking.com', 'Cash only']) assert.ok(llmsText().includes(fact), fact);
});

test('both websites send strict browser security headers', () => {
  for (const file of ['frontend/vercel.json', 'Dashbord 2/vercel.json']) {
    const headers = Object.fromEntries(JSON.parse(read(file)).headers.find(rule => rule.source === '/(.*)').headers.map(({ key, value }) => [key, value]));
    assert.match(headers['Strict-Transport-Security'], /max-age=31536000/);
    assert.equal(headers['X-Frame-Options'], 'DENY');
    assert.match(headers['Content-Security-Policy'], /object-src 'none'.*frame-ancestors 'none'/);
    assert.doesNotMatch(headers['Content-Security-Policy'].match(/script-src[^;]*/)[0], /unsafe|\*/);
  }
});
