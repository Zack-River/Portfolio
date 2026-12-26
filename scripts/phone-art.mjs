import sharp from 'sharp';
/** Small copies of the character for small places. Run it after changing the art. */
// The cover as a phone shows it: only the part that is visible
const cover = () => sharp('public/art/zack-ink.webp').extract({ left: 0, top: 107, width: 1400, height: 1206 }).resize(720);
await cover().avif({ quality: 25, effort: 9 }).toFile('public/art/zack-phone.avif');
await cover().webp({ quality: 40, effort: 6 }).toFile('public/art/zack-phone.webp');
// The cover on a large screen
await sharp('public/art/zack-ink.webp').avif({ quality: 34, effort: 9 }).toFile('public/art/zack-ink.avif');
await sharp('public/art/zack-ink.webp').resize(900).avif({ quality: 32, effort: 9 }).toFile('public/art/zack-ink-900.avif');
// The About page
await sharp('public/art/zack-ink-sm.webp').resize(560).avif({ quality: 21, effort: 9 }).toFile('public/art/zack-about.avif');
