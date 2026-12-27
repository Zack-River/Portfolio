import React, { useEffect, useState } from 'react';
import { Link, useLanguage } from '../lib/i18n';
import { playDraw } from '../lib/sound';
import { Bubble, FocusLines, Panel } from './art';
import { NAME } from './lettering';

/** The opening page. It is drawn in order: lines, ink, name, then the words. */
const Cover: React.FC = () => {
  const { lang, t } = useLanguage();
  const [drawn, setDrawn] = useState(true);

  // The first drawing is plain CSS, so it starts with the page and waits for no script
  useEffect(() => {
    let live = true;
    let lift = playDraw();
    const start = () => {
      if (!live) return;
      setDrawn(true);
      lift = playDraw();
    };
    // Turning the sound on draws the cover again
    const again = (e: Event) => {
      if (window.scrollY > window.innerHeight * 0.6) return;
      e.preventDefault();
      lift();
      setDrawn(false);
      requestAnimationFrame(() => requestAnimationFrame(start));
    };
    window.addEventListener('draw-again', again);
    return () => {
      live = false;
      lift();
      window.removeEventListener('draw-again', again);
    };
  }, []);

  return (
    <section className={`cover ${drawn ? 'drawn' : ''}`}>
      <FocusLines cx={lang === 'ar' ? 30 : 70} cy={34} inner={30} count={64} weight={1.3} className="ray r1" />
      <FocusLines cx={lang === 'ar' ? 30 : 70} cy={34} inner={30} count={64} weight={1.3} className="ray r2" />
      <Panel
        cut="cl"
        className="portrait"
        over={<Bubble kind="thought" className="b-cover">{t('What if the visitor worked here, just for one day?')}</Bubble>}
      >
        <img className="pencil" src="/art/zack-lines.webp" width="900" height="1351" loading="lazy" alt="" />
        <picture className="inked">
          <source media="(min-width: 768px)" type="image/avif" srcSet="/art/zack-ink-900.avif 900w, /art/zack-ink.avif 1400w" sizes="54vw" />
          <source media="(min-width: 768px)" srcSet="/art/zack-ink.webp" />
          <source type="image/avif" srcSet="/art/zack-phone.avif" />
          <img src="/art/zack-phone.webp" width="720" height="620" {...{ fetchpriority: 'high' }} alt={t('Zack River as a manga character, hand to mouth, thinking by a train window')} />
        </picture>
      </Panel>
      <div className="title">
        <h1>
          <span className="sr-only">{t('Zack River (Abdallah Wageeh)')}</span>
          <svg viewBox="-10 -850 3200 1820" aria-hidden="true">
            {NAME.map((d, i) => <path key={`b${i}`} className="edge" style={{ '--i': i } as React.CSSProperties} d={d} />)}
            {NAME.map((d, i) => <path key={i} className="letter" pathLength={1} style={{ '--i': i } as React.CSSProperties} d={d} />)}
          </svg>
        </h1>
        <div className="caption">
          <p><b>{t('Abdallah Wageeh, software engineer.')}</b> {t('Zack River is my pen name.')} {t('I build backend systems and full-stack products that stay clear as they grow.')}</p>
        </div>
        <div className="go">
          <a href="#ahmed-hakim" className="btn big">{t('Start your first day')}</a>
          <Link to="/projects" className="btn big ghost">{t('See the work')}</Link>
          <Link to="/cv" className="btn big ghost">{t('I only have a minute')}</Link>
        </div>
      </div>
    </section>
  );
};

export default Cover;
