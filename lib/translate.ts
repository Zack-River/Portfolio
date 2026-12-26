export type Lang = 'en' | 'ar';
export type Words = Record<string, string>;
export type Translate = (text: string, values?: Record<string, string | number>) => string;

/** English lines with no Arabic yet. Filled while the site runs, so they are easy to find. */
export const missing = new Set<string>();

/**
 * The English text is the key. "Home: about" is looked up whole, then as two parts.
 * `{name}` is replaced by the value called name.
 */
export const translator = (words?: Words): Translate => (text, values) => {
  let out = text;
  if (words && (words[text] || /[A-Za-z]/.test(text))) {
    const cut = text.indexOf(': ');
    const [a, b] = cut > 0 ? [words[text.slice(0, cut)], words[text.slice(cut + 2)]] : [];
    const found = words[text] ?? (a && b ? `${a}: ${b}` : undefined);
    if (found === undefined) missing.add(text);
    out = found ?? text;
  }
  return values ? out.replace(/\{(\w+)\}/g, (_, k) => String(values[k])) : out;
};

/** /about in English is /ar/about in Arabic. */
export const pathIn = (lang: Lang, path: string) => (lang === 'ar' && path.startsWith('/') ? `/ar${path === '/' ? '' : path}` : path);
/** The address without its language. */
export const barePath = (path: string) => path.replace(/^\/ar(?=\/|$)/, '').replace(/\/$/, '') || '/';
