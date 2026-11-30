import { readFile } from 'node:fs/promises';
import { bookingHref, bookingUrl } from '../seo/booking.js';
import { escapeHtml, pageHead } from '../seo/site.js';

export default async function handler(req, res) {
  if (!['GET', 'HEAD'].includes(req.method)) {
    res.setHeader('Allow', 'GET, HEAD');
    return res.status(405).end();
  }
  const id = req.query.id;
  const roomList = req.query.view === 'list';
  const path = roomList ? '/rooms' : '/rooms/' + id;
  const shell = await readFile('dist-ssr/shell.html', 'utf8');
  function send(status, head, body) {
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('Cache-Control', status === 200 ? 'public, max-age=0, s-maxage=60' : 'no-store');
    const html = shell.replace('<!--seo-->', () => head)
      .replace('<div id="root"></div>', () => `<div id="root"><main>${body}</main></div>`);
    return res.status(status).send(req.method === 'HEAD' ? '' : html);
  }
  const missing = () => send(404, pageHead('/404'), '<h1>Room not found</h1><a href="/rooms">View all rooms</a>');
  if (!roomList && (typeof id !== 'string' || !/^[a-f0-9]{24}$/i.test(id))) return missing();
  const base = (process.env.VITE_API_BASE_URL || 'https://hotel-managment-system-six.vercel.app/api').replace(/\/$/, '');
  try {
    const response = await fetch(base + path, { signal: AbortSignal.timeout(8000) });
    if (!roomList && response.status === 404) return missing();
    if (!response.ok) throw new Error('Room catalogue unavailable');
    const data = await response.json();
    if (roomList) {
      const links = data.map(room => {
        if (!/^[a-f0-9]{24}$/i.test(room._id)) throw new Error('Invalid room ID');
        return `<li><a href="/rooms/${room._id}">${escapeHtml(room.name)}</a></li>`;
      });
      return send(200, pageHead(path), `<h1>Rooms at Calm Rest Midigama</h1><p>Compare rooms and check your travel dates.</p><ul>${links.join('')}</ul><p><a href="${bookingUrl}" referrerpolicy="no-referrer">Book on Booking.com</a></p><a href="/location">Find the hotel</a>`);
    }
    if (data._id !== id.toLowerCase() || !data.name) throw new Error('Invalid room');
    const partnerHref = escapeHtml(bookingHref(req.query.checkIn, req.query.checkOut));
    return send(200, pageHead('/rooms/' + data._id, data), `<h1>${escapeHtml(data.name)}</h1><p>${escapeHtml(data.description || '')}</p><a href="${partnerHref}" referrerpolicy="no-referrer">Book on Booking.com</a> · <a href="/rooms">Compare rooms at Calm Rest Midigama</a>`);
  } catch {
    res.setHeader('Retry-After', '60');
    return send(503, '<title data-seo>Rooms temporarily unavailable | Calm Rest</title>', '<h1>Room information is temporarily unavailable</h1><a href="/contact">Contact Calm Rest</a>');
  }
}
