import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link as PlainLink, Outlet, useLocation } from 'react-router-dom';
import { PROFILE, SITE } from '../data/profile';
import { Link, NavLink, useLanguage } from '../lib/i18n';
import { barePath, pathIn } from '../lib/translate';
import { drawOnView, firstPage, useScrollProgress } from '../lib/motion';
import { play, setSound, useSound, warmUp } from '../lib/sound';
import { FocusLines } from './art';

/**
 * A bubble that points at the sound switch, once the page is drawn. It asks nothing and leaves by itself.
 * Once in a visit, and never again for someone who has used the switch.
 */
function useSoundHint(on: boolean) {
  const { pathname } = useLocation();
  const [shown, setShown] = useState(false);
  useEffect(() => {
    if (on) { setShown(false); try { localStorage.setItem('sound-found', '1'); } catch { /* not remembered */ } return; }
    try { if (localStorage.getItem('sound-found') || sessionStorage.getItem('sound-told')) return; } catch { return; }
    let leave = 0;
    const come = window.setTimeout(() => {
      // The switch is out of sight: try again on the next page
      if (window.scrollY > 40) return;
      setShown(true);
      sessionStorage.setItem('sound-told', '1');
      leave = window.setTimeout(() => setShown(false), 9000);
    }, 2400);
    return () => { clearTimeout(come); clearTimeout(leave); setShown(false); };
  }, [on, pathname]);
  return shown;
}

const SoundSwitch: React.FC = () => {
  const { t } = useLanguage();
  const on = useSound();
  const hint = useSoundHint(on);
  return (
    <button type="button" className={`sound ${hint ? 'calling' : ''}`} aria-pressed={on} onPointerEnter={warmUp} onFocus={warmUp} onClick={() => setSound(!on)}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path className="cone" d="M2 9h5l6-5v16l-6-5H2z" />
        <path d={on ? 'M16.5 8.5q3 3.5 0 7M19.5 5.5q5.5 6.5 0 13' : 'M16.5 9l6 6M22.5 9l-6 6'} />
      </svg>
      <span>{t(on ? 'Sound on' : 'Turn sound on')}</span>
      {hint && <em className="psst" aria-hidden="true">{t('Psst. This site has sound. Want to hear it?')}</em>}
    </button>
  );
};

/** The same page in the other language. */
const LanguageSwitch: React.FC = () => {
  const { lang } = useLanguage();
  const { pathname } = useLocation();
  const other = lang === 'ar' ? 'en' : 'ar';
  return (
    <PlainLink to={pathIn(other, barePath(pathname))} className="tongue" lang={other} hrefLang={other}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 1 0 0 20a10 10 0 1 0 0-20M2 12h20M12 2q-9 10 0 20M12 2q9 10 0 20" /></svg>
      {other === 'ar' ? 'العربية' : 'English'}
    </PlainLink>
  );
};

const Layout: React.FC = () => {
  const { t } = useLanguage();
  const { pathname, hash } = useLocation();
  const home = barePath(pathname) === '/';
  const root = useRef<HTMLDivElement>(null);
  const meter = useRef<HTMLDivElement>(null);
  const first = useRef(pathname);
  const moved = useRef(false);
  if (first.current !== pathname) first.current = '';
  const read = useCallback((p: number) => { if (meter.current) meter.current.style.transform = `scaleX(${p})`; }, []);
  useScrollProgress(root, read);

  useEffect(() => {
    // The browser has already gone to the right place on a page that arrived drawn
    if (firstPage.path === pathname && !moved.current) { moved.current = true; return; }
    firstPage.path = '';
    const target = hash && document.getElementById(decodeURIComponent(hash.slice(1)));
    if (target) target.scrollIntoView();
    else window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);
  useEffect(() => { if (first.current === '') play('page'); }, [pathname]);

  // One place for the stamp sound, so every button has it
  const press = (e: React.PointerEvent) => {
    const target = e.target as Element;
    if (target.closest('.sound')) return;
    if (target.closest('.btn, .tile, .next')) play('stamp');
  };

  return (
    <div className="mg" ref={root} onPointerDown={press}>
      <div className="meter" ref={meter} aria-hidden="true" />
      {first.current === '' && <div className="turn" key={pathname} aria-hidden="true" />}
      <a href="#main" className="skip">{t('Skip to content')}</a>
      <header className="top">
        <Link to="/" className="logo">Zack River</Link>
        <nav aria-label={t('Main')}>
          <NavLink to="/story">{t('Story')}</NavLink>
          <NavLink to="/projects">{t('Work')}</NavLink>
          <NavLink to="/services">{t('Services')}</NavLink>
          <NavLink to="/about">{t('About')}</NavLink>
          <NavLink to="/cv">{t('CV')}</NavLink>
          <NavLink to="/contact">{t('Contact')}</NavLink>
        </nav>
        <div className="switches"><LanguageSwitch /><SoundSwitch /></div>
      </header>
      <main id="main" tabIndex={-1}><Outlet /></main>
      {barePath(pathname) !== '/contact' && (
        <section className="last">
          <FocusLines cx={50} cy={46} inner={40} count={110} weight={1.2} seed={5} later />
          <div>
            <h2>{t(home ? 'Now we switch chairs' : 'The next panel is yours')}</h2>
            <p>{t(home ? 'You worked for me for a day. I would like to return the favour, with real coffee.' : 'Hiring, or have something to build? Write to me.')}</p>
            <div className="go">
              <Link to="/contact" className="btn big">{t('Send a message')}</Link>
              <a href={PROFILE.whatsapp} target="_blank" rel="noreferrer" className="btn big ghost">{t('WhatsApp')}</a>
            </div>
          </div>
        </section>
      )}
      <footer className="end">
        <span>{t(PROFILE.realName)}{t(', ')}{t(PROFILE.city)}</span>
        <a href={`mailto:${PROFILE.email}`}>{t('Email')}</a>
        {SITE.social.map((s) => <a key={s.name} href={s.url} target="_blank" rel="noreferrer">{t(s.name)}</a>)}
        <Link to="/cv">{t('CV')}</Link>
      </footer>
    </div>
  );
};

// There is nothing to draw while the site is being built
const useDrawing = import.meta.env.SSR ? useEffect : useLayoutEffect;

const setMeta = (selector: string, value: string) => document.querySelector(selector)?.setAttribute('content', value);

/**
 * Sets the tab title, description, canonical link and language, and draws the page as it comes into view.
 * scripts/generate-html.ts writes the same facts into the static files for search engines.
 */
export const usePage = (english: string, about: string) => {
  const { lang: language, t } = useLanguage();
  const title = t(english);
  const description = t(about);
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const url = SITE.url + (pathname === '/' ? '/' : pathname.replace(/\/$/, ''));
    document.title = title;
    setMeta('meta[name="description"]', description);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', description);
    setMeta('meta[property="og:url"]', url);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', url);
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [title, description, language, pathname]);
  useDrawing(() => drawOnView(document, firstPage.path === pathname), [title, language, pathname]);
  // Pages load after the address is read, so a link from another page to one part of this one is followed here
  const arrival = useRef(firstPage.path === pathname ? '' : hash);
  useEffect(() => { if (arrival.current) document.getElementById(decodeURIComponent(arrival.current.slice(1)))?.scrollIntoView({ behavior: 'instant' }); }, []);
};

export default Layout;
