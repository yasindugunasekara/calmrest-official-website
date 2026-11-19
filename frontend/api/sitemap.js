const SITE_URL = 'https://www.calmrestmidigama.com';
const PUBLIC_PATHS = ['/', '/rooms', '/about', '/services', '/location', '/testimonials', '/contact'];

export function buildSitemap(rooms) {
  if (!Array.isArray(rooms) || rooms.some(room => !/^[a-f0-9]{24}$/i.test(room?._id))) {
    throw new Error('Invalid room catalogue');
  }
  const paths = new Set([...PUBLIC_PATHS, ...rooms.map(room => `/rooms/${room._id}`)]);
  // Paths are fixed strings or validated MongoDB IDs, so cannot contain XML markup.
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[...paths].map(path => `  <url><loc>${SITE_URL}${path}</loc></url>`).join('\n')}\n</urlset>\n`;
}

export default async function handler(req, res) {
  if (!['GET', 'HEAD'].includes(req.method)) {
    res.setHeader('Allow', 'GET, HEAD');
    return res.status(405).end();
  }
  try {
    const apiBase = (process.env.VITE_API_BASE_URL || 'https://hotel-managment-system-six.vercel.app/api').replace(/\/$/, '');
    const response = await fetch(`${apiBase}/rooms`, { signal: AbortSignal.timeout(8000) });
    if (!response.ok) throw new Error('Room catalogue unavailable');
    const xml = buildSitemap(await response.json());
    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400');
    return res.status(200).send(req.method === 'HEAD' ? '' : xml);
  } catch {
    // Do not cache an incomplete sitemap when the catalogue is unavailable.
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('Retry-After', '300');
    return res.status(503).send('Sitemap temporarily unavailable');
  }
}
