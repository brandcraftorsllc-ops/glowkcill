// Compresses the client's drone photos: 2400px WebP + JPG (each under 400KB) and an 800px WebP thumbnail.
// Usage: node scripts/optimize-christmas.mjs <folder with the original DJI_*.JPG>
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const src = process.argv[2];
if (!src) throw new Error('Pass the folder that holds the DJI photos.');
const out = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../public/assets/images/christmas');
const MAX = 400 * 1000;
await fs.mkdir(out, { recursive: true });

async function under(max, qualities, encode) {
  let buf;
  for (const q of qualities) {
    buf = await encode(q);
    if (buf.length < max) return buf;
  }
  throw new Error('Could not reach the size limit');
}

const files = (await fs.readdir(src)).filter((f) => /^DJI_\d+\.JPG$/i.test(f)).sort();
async function worker() {
  for (let f = files.shift(); f; f = files.shift()) {
    const name = path.parse(f).name;
    const { data, info } = await sharp(path.join(src, f)).rotate().resize({ width: 2400 }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
    const img = () => sharp(data, { raw: { width: info.width, height: info.height, channels: info.channels } });
    const webp = await under(MAX, [80, 72, 62, 52, 42, 32], (q) => img().webp({ quality: q }).toBuffer());
    const jpg = await under(MAX, [78, 68, 58, 48, 38, 28], (q) => img().jpeg({ quality: q, mozjpeg: true }).toBuffer());
    const thumb = await img().resize(800).webp({ quality: 74 }).toBuffer();
    await Promise.all([
      fs.writeFile(path.join(out, `${name}.webp`), webp),
      fs.writeFile(path.join(out, `${name}.jpg`), jpg),
      fs.writeFile(path.join(out, `${name}-800.webp`), thumb),
    ]);
    console.log(name, `${info.width}x${info.height}`, [webp, jpg, thumb].map((b) => `${Math.round(b.length / 1000)}KB`).join(' / '));
  }
}
await Promise.all([worker(), worker(), worker()]);
