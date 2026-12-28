import { readFile } from 'node:fs/promises';
import { bookingUrl } from '../seo/booking.js';
import { practical, whatsappUrl } from '../seo/facts.js';
import { roomAmenities, roomSize, roomSummary } from '../seo/rooms.js';
import { escapeHtml, pageHead } from '../seo/site.js';

// Plain HTML for search engines, AI assistants and guests whose browser has not run the app yet.
// React replaces it as soon as the page code is ready.
const isRoomId = id => typeof id === 'string' && /^[a-f0-9]{24}$/i.test(id);
const link = (href, text) => `<a class="link" href="${escapeHtml(href)}"${href.includes('booking.com') ? ' referrerpolicy="no-referrer"' : ''}>${escapeHtml(text)}</a>`;
const facts = room => [['Bed', room.bed], ['Guests', room.guests && `Up to ${room.guests}`], ['Size', roomSize(room.size)],
  ['Amenities', roomAmenities(room).join(', ')]]
  .filter(([, value]) => value).map(([name, value]) => `<li>${name}: ${escapeHtml(value)}</li>`).join('');

export function roomListBody(rooms) {
  const items = rooms.map(room => {
    if (!isRoomId(room._id)) throw new Error('Invalid room ID');
    return `<li><h2 class="title"><a href="/rooms/${room._id}">${escapeHtml(room.name)}</a></h2><p class="lead">${escapeHtml(roomSummary(room))}</p><ul>${facts(room)}</ul></li>`;
  });
  return `<h1 class="display">Rooms at Calm Rest Midigama</h1><ul class="grid gap-10">${items.join('')}</ul><p>${link(bookingUrl, 'Book on Booking.com')}</p><p>${link('/location', 'Find the hotel')}</p>`;
}

export function roomBody(room) {
  const photo = [...(room.images ?? []), room.image].find(image => /^https:\/\//.test(image ?? ''));
  return `<h1 class="display">${escapeHtml(room.name)}</h1><p class="lead">${escapeHtml(roomSummary(room))}</p>`
    + (photo ? `<img class="photo" src="${escapeHtml(photo.replace('/image/upload/', '/image/upload/f_auto,q_auto,c_limit,w_800/'))}" alt="${escapeHtml(room.name)}" width="400">` : '')
    + `<ul>${facts(room)}</ul><h2 class="title">Good to know</h2><ul>${practical.map(([name, value]) => `<li>${name}: ${escapeHtml(value)}</li>`).join('')}</ul>`
    + `<p>${link(bookingUrl, 'Book on Booking.com')}</p><p>${link(whatsappUrl, 'Ask on WhatsApp')}</p><p>${link('/rooms', 'Compare rooms at Calm Rest Midigama')}</p>`;
}

export default async function handler(req, res) {
  if (!['GET', 'HEAD'].includes(req.method)) {
    res.setHeader('Allow', 'GET, HEAD');
    return res.status(405).end();
  }
  const id = req.query.id;
  const roomList = req.query.view === 'list';
  const path = roomList ? '/rooms' : '/rooms/' + id;
  let shell;
  try {
    shell = await readFile(new URL('../dist-ssr/shell.html', import.meta.url), 'utf8');
  } catch (error) {
    console.error('Room page template unavailable:', error.code);
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('Retry-After', '60');
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    return res.status(503).send('Room information is temporarily unavailable.');
  }
  function send(status, head, body) {
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('Cache-Control', status === 200 ? 'public, max-age=0, s-maxage=60, stale-while-revalidate=86400' : 'no-store');
    const html = shell.replace('<!--seo-->', () => head)
      .replace('<div id="root"></div>', () => `<div id="root"><main id="content" class="wrap grid gap-6 py-28">${body}</main></div>`);
    return res.status(status).send(req.method === 'HEAD' ? '' : html);
  }
  const missing = () => send(404, pageHead('/404'), '<h1>Room not found</h1><a href="/rooms">View all rooms</a>');
  if (!roomList && !isRoomId(id)) return missing();
  const base = (process.env.VITE_API_BASE_URL || 'https://hotel-managment-system-six.vercel.app/api').replace(/\/$/, '');
  try {
    // The first request after a quiet period can take several seconds while the API and database start.
    const response = await fetch(base + path, { signal: AbortSignal.timeout(25000) });
    if (!roomList && response.status === 404) return missing();
    if (!response.ok) throw new Error('Room catalogue unavailable');
    const data = await response.json();
    if (roomList) {
      return send(200, pageHead(path), roomListBody(data));
    }
    if (data._id !== id.toLowerCase() || !data.name) throw new Error('Invalid room');
    return send(200, pageHead('/rooms/' + data._id, data), roomBody(data));
  } catch {
    res.setHeader('Retry-After', '60');
    return send(503, '<title data-seo>Rooms temporarily unavailable | Calm Rest</title>', '<h1>Room information is temporarily unavailable</h1><a href="/contact">Contact Calm Rest</a>');
  }
}
