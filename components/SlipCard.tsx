import React, { useState } from 'react';
import { JOBS } from '../data/day';
import { useLanguage } from '../lib/i18n';
import { play } from '../lib/sound';

const W = 1080;
const H = 1350;
/** A coffee cup with steam, 200 units wide. */
const CUP = 'M30 70H140V120Q140 160 100 160H70Q30 160 30 120ZM140 84h18q22 0 22 20t-22 20h-20M58 52q-14-16 0-30M86 52q-14-16 0-30M114 52q-14-16 0-30M16 174h140';

/** The payslip as a picture to keep. It is drawn in the browser, so the name never leaves the device. */
const SlipCard: React.FC<{ done: readonly string[]; pay: string; keys: string }> = ({ done, pay, keys }) => {
  const { t, lang } = useLanguage();
  const [name, setName] = useState('');
  const [news, setNews] = useState('');

  const draw = async () => {
    const style = getComputedStyle(document.querySelector('.mg')!);
    const [title, text, ink, paper, spot] = ['--title', '--text', '--ink', '--paper', '--spot'].map((v) => style.getPropertyValue(v).trim());
    const rtl = lang === 'ar';
    const who = name.trim() || t('The new colleague');
    // A device may lack one of the stand-in fonts. That is no reason to lose the payslip.
    const ready = (font: string, words: string) => document.fonts.load(font, words).catch(() => []);
    await Promise.all([ready(`400 90px ${title}`, t('Payslip') + who), ready(`700 34px ${text}`, who)]);
    const canvas = document.createElement('canvas');
    canvas.width = W; canvas.height = H;
    const c = canvas.getContext('2d')!;
    /** Mirrors a position for Arabic. */
    const at = (x: number) => (rtl ? W - x : x);
    const box = (x: number, y: number, w: number, h: number, color: string) => { c.fillStyle = color; c.fillRect(rtl ? W - x - w : x, y, w, h); };
    const write = (words: string, x: number, y: number, size: number, room: number, font = `700 # ${text}`, color = ink, side: 'start' | 'center' | 'end' = 'start', halo = false) => {
      let s = size;
      do { c.font = font.replace('#', `${s}px`); s -= 2; } while (c.measureText(words).width > room && s > 16);
      c.direction = rtl ? 'rtl' : 'ltr';
      c.textAlign = side;
      if (halo) { c.lineWidth = 22; c.lineJoin = 'round'; c.strokeStyle = spot; c.strokeText(words, at(x), y); }
      c.fillStyle = color;
      c.fillText(words, at(x), y);
    };
    box(0, 0, W, H, paper);
    box(0, 0, W, 440, spot);
    c.fillStyle = ink;
    for (let i = 0; i < 70; i++) {
      const a = (i / 70) * Math.PI * 2 + Math.sin(i * 7) * 0.03;
      const r = 330 + ((i * 53) % 90);
      const w = 0.006 + ((i * 31) % 10) * 0.0012;
      const p = (angle: number, d: number): [number, number] => [at(820) + Math.cos(angle) * d, 220 + Math.sin(angle) * d];
      c.save(); c.beginPath(); c.rect(0, 0, W, 440); c.clip();
      c.beginPath(); c.moveTo(...p(a, r)); c.lineTo(...p(a - w, 1300)); c.lineTo(...p(a + w, 1300)); c.fill(); c.restore();
    }
    c.save();
    c.translate(at(850) - 120, 48); c.scale(1.2, 1.2); c.lineWidth = 9; c.lineJoin = 'round'; c.lineCap = 'round';
    const cup = new Path2D(CUP);
    c.fillStyle = paper; c.fill(cup); c.strokeStyle = ink; c.stroke(cup);
    c.restore();
    write(t('Payslip'), 60, 190, 120, 520, `400 # ${title}`, ink, 'start', true);
    write(who, 60, 290, 58, 510, undefined, ink, 'start', true);
    write(t('One working day with Zack River'), 60, 350, 32, 510, `500 # ${text}`, ink, 'start', true);
    box(0, 434, W, 12, ink);
    const rows = [...JOBS.map((j) => ({ id: j.id, hour: j.hour, line: t(j.paid) })), { id: 'day-keys', hour: '17:01', line: keys }];
    rows.forEach((r, i) => {
      const y = 536 + i * 98;
      const ok = done.includes(r.id);
      write(r.hour, 60, y, 32, 120, `500 # ${text}`);
      write(r.line, 180, y, 36, 610);
      if (ok) box(850, y - 42, 170, 60, spot);
      write(t(ok ? 'Done' : 'Not today'), 935, y, 32, 150, undefined, ink, 'center');
      box(60, y + 34, W - 120, 3, ink);
    });
    box(0, 1108, W, 120, ink);
    write(t('Paid in'), 60, 1182, 40, 240, undefined, spot);
    write(pay, 1020, 1182, 40, 700, undefined, spot, 'end');
    write(t('Valid nowhere. Worth keeping.'), 60, 1302, 32, 560, `500 # ${text}`);
    write('zackriver.com', 1020, 1302, 36, 380, undefined, ink, 'end');
    // The stamp, a little crooked, as stamps are
    c.save();
    c.translate(at(850), 388); c.rotate(rtl ? 0.14 : -0.14);
    c.globalAlpha = 0.9; c.lineWidth = 12; c.strokeStyle = ink; c.fillStyle = spot;
    c.fillRect(-170, -62, 340, 124); c.strokeRect(-170, -62, 340, 124);
    c.fillStyle = ink; c.font = `400 84px ${title}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(t('PAID'), 0, 6);
    c.restore();
    c.lineWidth = 16; c.strokeStyle = ink; c.strokeRect(8, 8, W - 16, H - 16);
    return new Promise<Blob>((ok, no) => canvas.toBlob((b) => (b ? ok(b) : no(new Error('No picture'))), 'image/png'));
  };

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const file = new File([await draw()], 'payslip-zack-river.png', { type: 'image/png' });
      if (window.matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file] });
      } else {
        const link = document.createElement('a');
        link.href = URL.createObjectURL(file);
        link.download = file.name;
        link.click();
        setTimeout(() => URL.revokeObjectURL(link.href), 10000);
      }
      play('done');
      setNews(t('Signed and stamped. Show it to your boss.'));
    } catch (x) {
      // Closing the share sheet is not a fault
      if ((x as Error).name !== 'AbortError') setNews(t('The printer is sulking again. Please try once more.'));
    }
  };

  return (
    <form className="keep" onSubmit={save}>
      <label htmlFor="slip-name">{t('Name on the payslip')}</label>
      <input id="slip-name" value={name} onChange={(e) => setName(e.target.value)} maxLength={40} autoComplete="given-name" placeholder={t('The new colleague')} />
      <button type="submit" className="btn">{t('Keep my payslip')}</button>
      <p role="status">{news || t('It is a picture made on your device. Your name is not sent anywhere.')}</p>
    </form>
  );
};
export default SlipCard;
