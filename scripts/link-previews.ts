import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import sharp from 'sharp';
import { PROJECTS } from '../data/projects';

/** Runs after `vite build`. One 1200 by 630 JPEG for each project, the size and format every app can show in a link preview. */
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'dist/previews');
fs.mkdirSync(OUT, { recursive: true });
await Promise.all(PROJECTS.map((p) => sharp(path.join(ROOT, 'public', p.cover)).resize(1200, 630, { fit: 'cover', position: 'top' }).flatten({ background: '#fff' }).jpeg({ quality: 80, mozjpeg: true }).toFile(path.join(OUT, `${p.id}.jpg`))));
console.log(`Made ${PROJECTS.length} link previews.`);
