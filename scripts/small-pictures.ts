import fs from 'fs';
import os from 'os';
import path from 'path';
import { fileURLToPath } from 'url';
import sharp from 'sharp';
import sizes from '../data/imageSizes.json';

/** Runs after `vite build`. Puts a phone-sized copy of each wide picture in dist. The names match lib/pictures.ts. */
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CACHE = path.join(ROOT, 'node_modules/.cache/small-pictures');
const SMALL = 760;
const LEAST = 900;

/** A .png beside a .webp of the same name would write the same small file, so the .webp wins. */
const hasWebp = (src: string) => !src.endsWith('.webp') && src.replace(/\.\w+$/, '.webp') in sizes;
const wide = Object.entries(sizes as Record<string, number[]>).filter(([src, [width]]) => width > LEAST && !hasWebp(src)).map(([src]) => src);
const queue = [...wide];
async function work() {
  for (let src = queue.pop(); src; src = queue.pop()) {
    const from = path.join(ROOT, 'public', src);
    const name = src.replace(/\.\w+$/, `-${SMALL}.webp`);
    const { mtimeMs, size } = fs.statSync(from);
    const kept = path.join(CACHE, `${name.slice(1).replaceAll('/', '_')}.${Math.round(mtimeMs)}.${size}`);
    if (!fs.existsSync(kept)) {
      fs.mkdirSync(CACHE, { recursive: true });
      await sharp(from).resize(SMALL).webp({ quality: 62, effort: 5 }).toFile(kept);
    }
    fs.copyFileSync(kept, path.join(ROOT, 'dist', name));
  }
}
await Promise.all(Array.from({ length: Math.min(4, os.cpus().length) }, work));
console.log(`Made ${wide.length} phone-sized pictures.`);
