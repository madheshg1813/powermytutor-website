// Draws the eight tool pictures: node pictures.mjs <folder to write to>. Runs beside the film folder, like render.mjs (see README).
import { launchHeadlessBrowser } from './repo/core/render/browser.mjs';
import { startStaticServer } from './repo/core/render/server.mjs';
import fs from 'node:fs';
const out = process.argv[2] ?? 'pictures'; fs.mkdirSync(out, { recursive: true });
const s = await startStaticServer({}), b = await launchHeadlessBrowser(), p = await b.newPage({ viewport: { width: 1520, height: 880 } });
p.on('pageerror', (e) => console.log('ERR', e.message)); p.on('console', (m) => m.type() === 'error' && console.log('LOG', m.text().slice(0, 300)));
await p.goto(`${s.baseUrl}/film/pictures.html`); await p.waitForFunction(() => window.READY, null, { timeout: 25000 });
for (const id of await p.evaluate(() => window.IDS)) { await p.evaluate((i) => window.draw(i), id); await p.screenshot({ path: `${out}/${id}.png` }); }
await b.close(); process.exit(0);
