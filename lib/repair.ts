/**
 * While a new version goes live, a part of the page can be missing for a moment, or an open page can ask for a part
 * of the old version. Then the page fetches its parts again, past the browser's memory, and loads once more.
 */
const KEY = 'repaired-at';

export const repairMissingParts = () => {
  window.addEventListener('vite:preloadError', () => {
    try {
      // Only once in a while, so a part that is really gone never makes the page load forever.
      if (Date.now() - Number(sessionStorage.getItem(KEY)) < 60_000) return;
      sessionStorage.setItem(KEY, String(Date.now()));
    } catch {
      return;
    }
    const parts = [...document.querySelectorAll<HTMLElement>('script[src], link[rel="modulepreload"], link[rel="stylesheet"]')]
      .map((el) => el.getAttribute('src') ?? el.getAttribute('href')!)
      .filter((url) => new URL(url, location.href).pathname.startsWith('/assets/'));
    Promise.allSettled([...new Set(parts)].map((url) => fetch(url, { cache: 'reload' }))).then(() => location.reload());
  });
};
