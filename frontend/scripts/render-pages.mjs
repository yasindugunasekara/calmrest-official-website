import { readFile, writeFile } from 'node:fs/promises';
import { render } from '../dist-ssr/prerender.js';
import { pages, pageHead } from '../seo/site.js';

const shell = await readFile('dist/index.html', 'utf8');
await writeFile('dist-ssr/shell.html', shell);
await writeFile('dist/app.html', shell.replace('<!--seo-->', pageHead('/book')));
for (const path of [...pages.keys(), '/404']) {
  if (path === '/rooms') continue; // The room catalogue is rendered at request time.
  const html = shell.replace('<!--seo-->', () => pageHead(path))
    .replace('<div id="root"></div>', () => `<div id="root">${render(path)}</div>`);
  await writeFile(`dist/${path.slice(1) || 'index'}.html`, html);
}
