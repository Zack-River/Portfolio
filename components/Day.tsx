import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { JOBS, type Job } from '../data/day';
import { PROJECTS } from '../data/projects';
import { Link, useLanguage } from '../lib/i18n';
import { finish, useDone } from '../lib/progress';
import { Bubble, Panel } from './art';
import InkPanel from './InkPanel';
import { KEYS } from './Keys';
import { Mind } from './Mind';
import { Reaction } from './Reactions';
import { Scene } from './story/scenes';

const DayBoard = lazy(() => import('./story/DayBoard'));
const Payoff = lazy(() => import('./story/DayBoard').then((m) => ({ default: m.Payoff })));
const Street = lazy(() => import('./story/Street'));
const SlipCard = lazy(() => import('./SlipCard'));
const END = 'payslip';

/** Holds a place on the page and loads what belongs there just before it is seen. */
const Near: React.FC<{ className: string; children: React.ReactNode }> = ({ className, children }) => {
  const place = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const eye = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); eye.disconnect(); } }, { rootMargin: '700px 0px' });
    eye.observe(place.current!);
    return () => eye.disconnect();
  }, []);
  return <div className={className} ref={place}>{near && <Suspense fallback={null}>{children}</Suspense>}</div>;
};

/** The hours of the day. Always says where you are and what is finished. */
const Clock: React.FC = () => {
  const { t } = useLanguage();
  const done = useDone();
  const [at, setAt] = useState('');
  useEffect(() => {
    const eye = new IntersectionObserver((seen) => seen.forEach((e) => { if (e.isIntersecting) setAt(e.target.id); }), { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('.hour').forEach((x) => eye.observe(x));
    return () => eye.disconnect();
  }, []);
  return (
    <nav className="clock" aria-label={t('Hours of the day')}>
      <ol>
        {[...JOBS, { id: END, hour: '17:00' }].map((j) => (
          <li key={j.id}><a href={`#${j.id}`} className={done.includes(j.id) ? 'done' : ''} aria-current={at === j.id ? 'step' : undefined}>{j.hour}{done.includes(j.id) && <span className="sr-only"> {t('Done')}</span>}</a></li>
        ))}
      </ol>
    </nav>
  );
};

const Opening: React.FC<{ job: Job }> = ({ job }) => {
  const { t, lang } = useLanguage();
  const [start, end] = lang === 'ar' ? [0, 180] : [180, 0];
  return (
    <div className="talk">
      <p className="time"><b>{job.hour}</b></p>
      <h2>{t(job.title)}</h2>
      {job.they && <div className="them"><Scene id={job.project} /><Bubble tail={start} reach={58}>{t(job.they)}</Bubble></div>}
      <div className="me"><Bubble tail={end} reach={58}>{t(job.me)}</Bubble><div className="mood"><Reaction id={job.id} /><b>Zack</b></div></div>
    </div>
  );
};

const Onward: React.FC<{ i: number }> = ({ i }) => {
  const { t } = useLanguage();
  const next = JOBS[i + 1];
  return <a className="onward" href={`#${next?.id ?? END}`}><b>{next?.hour ?? '17:00'}</b> <span>{t(JOBS[i].next)}</span></a>;
};

const Payslip: React.FC = () => {
  const { t } = useLanguage();
  const done = useDone();
  const worked = JOBS.filter((j) => done.includes(j.id)).length;
  const found = done.includes(KEYS);
  const pay = t('Experience. Yes, I hear it too.');
  const keys = t(found ? 'Found Zack’s keys, on his own desk' : 'Zack’s keys are still missing');
  const places = PROJECTS.filter((p) => done.includes(p.id)).length;
  return (
    <section className="page hour" id={END}>
      <div className="slip">
        <div>
          <p className="time"><b>17:00</b></p>
          <h2>{t('Here is your payslip')}</h2>
          <p className="lead" role="status">{t(worked === JOBS.length ? 'Five out of five. I am a little worried about my own position.' : worked ? 'Good work. A few things are still on your desk, and nobody will tell.' : 'You walked past everything and still made it to 17:00. That is management material.')}</p>
          <ul>
            {JOBS.map((j) => (
              <li key={j.id} className={done.includes(j.id) ? 'done' : ''}>
                <span>{j.hour}</span><b>{t(j.paid)}</b>
                {done.includes(j.id) ? <em>{t('Done')}</em> : <a href={`#${j.id}`}>{t('Still on your desk')}</a>}
              </li>
            ))}
            <li className={found ? 'done' : ''}><span>17:01</span><b>{keys}</b>{found ? <em>{t('Done')}</em> : <a href="#works">{t('Keep looking')}</a>}</li>
            <li className="total"><b>{t('Paid in')}</b><em>{pay}</em></li>
          </ul>
          <Near className="keep-room"><SlipCard done={done} pay={pay} keys={keys} /></Near>
        </div>
        <div className="bonus">
          <Near className="bonus-art"><Street act="next" /></Near>
          <p>{t('There is a bonus. Every solved problem inks one place on my street: {n} of {all} so far. The rest is overtime.', { n: places, all: PROJECTS.length })}</p>
          <Link to="/story" className="btn big">{t('Do the overtime')}</Link>
        </div>
      </div>
    </section>
  );
};

/** The visitor's first day at work: one job, one joke and one real result at a time. */
const Day: React.FC = () => {
  const { t } = useLanguage();
  const done = useDone();
  const [page, posts, letter, power, meeting] = JOBS;
  const shift = (job: Job, i: number, tone: string) => (
    <section className={`page hour ${tone}`} id={job.id}>
      <div className="shift">
        <Opening job={job} />
        <Near className={`seat s${i}`}><DayBoard id={job.id} after={job.after!} /></Near>
      </div>
      <Onward i={i} />
    </section>
  );
  return (
    <div className="day">
      <Clock />
      {shift(page, 0, 'lime')}
      {shift(posts, 1, '')}
      <section className="page hour lime" id={letter.id}>
        <div className="shift">
          <Opening job={letter} />
          <div>
            <Panel className="sheet"><InkPanel onDone={() => finish(letter.id)} /></Panel>
            {done.includes(letter.id) && <Suspense fallback={null}><Payoff id="abjad">{t(letter.after!)}</Payoff></Suspense>}
          </div>
        </div>
        <Onward i={2} />
      </section>
      {shift(power, 3, 'night')}
      <Mind opening={<Opening job={meeting} />} onDone={() => finish(meeting.id)} id={meeting.id}><Onward i={4} /></Mind>
      <Payslip />
    </div>
  );
};
export default Day;
