/**
 * Run after a deploy, with `npm run announce`. Tells Bing, Yandex and the others in IndexNow which pages changed today.
 * Google does not take part: it reads the sitemap. The key is public by design, and the file of the same name proves the site is ours.
 * Give a date to announce every page changed since then: `npm run announce 2026-12-27`.
 */
const SITE = 'https://www.zackriver.com';
const KEY = '6a46c1b2423e4b1b81bf40af4b47aee4';
const since = process.argv[2] ?? new Date().toISOString().slice(0, 10);

const map = await (await fetch(`${SITE}/sitemap.xml`)).text();
const urlList = [...map.matchAll(/<loc>([^<]+)<\/loc><lastmod>([^<]+)</g)].filter(([, , day]) => day >= since).map(([, url]) => url);
const proof = await (await fetch(`${SITE}/${KEY}.txt`)).text();
if (proof.trim() !== KEY) throw new Error('The key file is not on the live site yet. Deploy first.');
if (!urlList.length) { console.log(`No page changed since ${since}.`); process.exit(); }
const answer = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(SITE).host, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList }),
});
console.log(`Announced ${urlList.length} pages: ${answer.status} ${answer.statusText}`);
if (!answer.ok) process.exit(1);

export {};
