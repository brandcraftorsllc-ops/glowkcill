// Cuts the manufacturer logo out of each photo in config.mjs and writes <slug>-clean.webp.
// Usage: node scripts/crop-logos/crop.mjs <folder with the original PNGs>
// TODO(client): confirm the manufacturer allows logo removal on its marketing photos before launch.
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import config from './config.mjs';

const src = process.argv[2];
if (!src) throw new Error('Pass the folder that holds the original PNGs.');
const out = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../public/assets/images');

await Promise.all(
  config.map(async (c) => {
    const file = path.join(src, c.file);
    const { width: W, height: H } = await sharp(file).metadata();
    const near = Math.round((H * c.crop) / 100);
    const far = Math.round((H * (c.cropOther || 0)) / 100);
    const atTop = c.corner.startsWith('top');
    let height = H - near - far;
    let width = Math.round(height * c.ratio);
    if (width > W) {
      width = W;
      height = Math.round(W / c.ratio);
    }
    const left = Math.round((W - width) * c.x);
    // Extra height is always taken from the logo side.
    const top = atTop ? H - far - height : far;
    const dest = path.join(out, `${c.out}-clean.webp`);
    await fs.mkdir(path.dirname(dest), { recursive: true });
    const info = await sharp(file)
      .flatten({ background: '#000' })
      .extract({ left, top, width, height })
      .webp({ quality: 84 })
      .toFile(dest);
    console.log(`${c.out}-clean.webp  ${info.width}x${info.height}  ${Math.round(info.size / 1024)}KB`);
  }),
);
