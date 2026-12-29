// Makes the pictures shown when a page is shared: the tool pictures and the film's first frame at 1200 x 630, with the logo in the corner.
// Run from the project folder: node film/share.mjs
import { mkdirSync, readdirSync } from 'node:fs';
import sharp from 'sharp';

const tile = await sharp(Buffer.from('<svg width="96" height="96"><rect width="96" height="96" rx="20" fill="#fff"/></svg>'))
  .composite([{ input: await sharp('src/assets/brand/logo-160.png').resize(72, 72, { fit: 'contain', background: '#0000' }).toBuffer() }]).png().toBuffer();
const save = (img, to) => img.toBuffer().then((b) => sharp(b).composite([{ input: tile, left: 30, top: 30 }]).jpeg({ quality: 86, mozjpeg: true }).toFile(to));

mkdirSync('public/share', { recursive: true });
await Promise.all([
  ...readdirSync('src/assets/tools').map((f) => save(sharp(`src/assets/tools/${f}`).resize(1200, 630), `public/share/${f.replace('.webp', '.jpg')}`)),
  save(sharp('public/media/explainer-wide.webp').extract({ left: 640, top: 250, width: 880, height: 462 }).resize(1200, 630), 'public/og.jpg'),
]);
