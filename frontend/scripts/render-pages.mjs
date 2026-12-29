import { readFile, writeFile } from 'node:fs/promises';
import { render, setRoomSnapshot } from '../dist-ssr/prerender.js';
import { llmsText, pages, pageHead } from '../seo/site.js';

// Rooms known now are sent with every page. The live list replaces them, so a failure here only means a slower first view.
async function loadRooms() {
  const base = (process.env.VITE_API_BASE_URL?.startsWith('https://') ? process.env.VITE_API_BASE_URL : 'https://hotel-managment-system-six.vercel.app/api').replace(/\/$/, '');
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      const response = await fetch(base + '/rooms', { signal: AbortSignal.timeout(25000) });
      const rooms = await response.json();
      if (!response.ok || !Array.isArray(rooms) || !rooms.length) throw new Error('No rooms in the response');
      return rooms.map(({ _id, name, category, images, image, description, bed, guests, size, amenities, features }) =>
        ({ _id, name, category, images, image, description, bed, guests, size, amenities, features }));
    } catch (error) {
      console.warn(`Rooms not available for prerendering (attempt ${attempt}): ${error.message}`);
    }
  }
  return null;
}

const rooms = await loadRooms();
setRoomSnapshot(rooms);
const data = rooms ? `<script type="application/json" id="room-data">${JSON.stringify(rooms).replace(/</g, '\\u003c')}</script>` : '';
const shell = (await readFile('dist/index.html', 'utf8')).replace('<div id="root"></div>', () => '<div id="root"></div>' + data);
await writeFile('dist-ssr/shell.html', shell);
await writeFile('dist/app.html', shell.replace('<!--seo-->', pageHead('/book')));
await writeFile('dist/llms.txt', llmsText());
for (const path of [...pages.keys(), '/404']) {
  if (path === '/rooms') continue; // The room catalogue is rendered at request time.
  const html = shell.replace('<!--seo-->', () => pageHead(path))
    .replace('<div id="root"></div>', () => `<div id="root">${render(path)}</div>`);
  await writeFile(`dist/${path.slice(1) || 'index'}.html`, html);
}
