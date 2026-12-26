import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import sharp from 'sharp';

/** Writes data/imageSizes.json, so pages can keep the right space for a picture before it loads. */
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const FOLDER = path.join(ROOT, 'public/projects');

const files = (fs.readdirSync(FOLDER, { recursive: true }) as string[]).filter((f) => /\.(webp|png|jpe?g|avif)$/i.test(f)).sort();
const sizes: Record<string, number[]> = {};
for (const file of files) {
  const { width, height } = await sharp(path.join(FOLDER, file)).metadata();
  sizes[`/projects/${file.split(path.sep).join('/')}`] = [width, height];
}
fs.writeFileSync(path.join(ROOT, 'data/imageSizes.json'), `{\n${Object.entries(sizes).map(([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(',\n')}\n}\n`);
console.log(`Measured ${files.length} pictures.`);
