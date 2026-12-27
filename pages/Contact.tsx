import React, { useState } from 'react';
import { useLanguage } from '../lib/i18n';
import { PAGES } from '../data/pages';
import { useSearchParams } from 'react-router-dom';
import { PROFILE, SITE } from '../data/profile';
import { SERVICES } from '../data/services';
import { play } from '../lib/sound';
import { FocusLines, Sfx } from '../components/art';
import { usePage } from '../components/Layout';

const TOPICS = [...SERVICES.map((s) => s.title), 'Online consultation ($10 an hour)', 'A job or a role', 'Something else'];
const FIELDS = ['name', 'email', 'service', 'message'] as const;
type Field = (typeof FIELDS)[number];

const check = (v: Record<Field, string>): Partial<Record<Field, string>> => ({
  ...(v.name.length < 2 && { name: 'Write your name, so I know who I am answering.' }),
  ...(!/^\S+@\S+\.\S+$/.test(v.email) && { email: 'Write an email address I can answer, like name@example.com.' }),
  ...(v.message.length < 10 && { message: 'Add a little more: at least 10 characters.' }),
});

const Contact: React.FC = () => {
  const { t } = useLanguage();
  usePage(...PAGES['/contact']);
  const [params] = useSearchParams();
  const asked = params.get('service') ?? '';
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle');

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const v = Object.fromEntries(FIELDS.map((f) => [f, String(data.get(f) ?? '').trim()])) as Record<Field, string>;
    const wrong = check(v);
    setErrors(wrong);
    const firstWrong = FIELDS.find((f) => wrong[f]);
    if (firstWrong) {
      play('stop');
      (form.elements.namedItem(firstWrong) as HTMLElement).focus();
      return;
    }
    setState('sending');
    try {
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
      if (!templateId || !publicKey) throw new Error('EmailJS keys are missing. See .env.example.');
      const { default: emailjs } = await import('@emailjs/browser');
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_luknsgi',
        templateId,
        { from_name: v.name, from_email: v.email, service: v.service, message: v.message, reply_to: v.email },
        publicKey,
      );
      form.reset();
      setState('sent');
      play('done');
    } catch (error) {
      console.error(error);
      setState('failed');
      play('stop');
    }
  };

  const field = (name: Field) => ({
    id: name,
    name,
    'aria-invalid': !!errors[name],
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
    onChange: () => errors[name] && setErrors(({ [name]: _, ...rest }) => rest),
  });
  const problem = (name: Field) => errors[name] && <p className="problem" id={`${name}-error`}>{t(errors[name]!)}</p>;

  return (
    <>
      <section className="head">
        <h1>{t('Write to me')}</h1>
        <p className="lead">{t('Tell me what you are building, or which role you have in mind.')}</p>
      </section>
      <section className="page letter">
        {state === 'sent' ? (
          <div className="sent" role="status">
            <FocusLines cx={50} cy={50} inner={46} count={80} weight={1.1} seed={3} />
            <div>
              <h2>{t('It arrived')}</h2>
              <p>{t('Thank you. I will answer by email.')}</p>
              <button type="button" className="btn" onClick={() => setState('idle')}>{t('Write another')}</button>
            </div>
            <Sfx>وصل!</Sfx>
          </div>
        ) : (
          <form onSubmit={submit} noValidate>
            <div className="pair">
              <div><label htmlFor="name">{t('Your name')}</label><input type="text" autoComplete="name" maxLength={50} required {...field('name')} />{problem('name')}</div>
              <div><label htmlFor="email">{t('Your email')}</label><input type="email" autoComplete="email" required {...field('email')} />{problem('email')}</div>
            </div>
            <div>
              <label htmlFor="service">{t('What is it about?')}</label>
              <select defaultValue={TOPICS.includes(asked) ? asked : 'Something else'} {...field('service')}>{TOPICS.map((x) => <option key={x} value={x}>{t(x)}</option>)}</select>
            </div>
            <div><label htmlFor="message">{t('Your message')}</label><textarea rows={7} required {...field('message')} />{problem('message')}</div>
            <button type="submit" className="btn big" disabled={state === 'sending'}>{t(state === 'sending' ? 'Sending' : 'Send the message')}</button>
            {state === 'failed' && (
              <p className="problem" role="alert">{t('The message did not go through. Your text is still here. You can also write to')} <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>.</p>
            )}
          </form>
        )}
        <dl className="specs">
          <div><dt>{t('Email')}</dt><dd><a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a></dd></div>
          <div><dt>{t('Phone')}</dt><dd><a href={`tel:${PROFILE.phone.replace(/ /g, '')}`} dir="ltr">{PROFILE.phone}</a></dd></div>
          <div><dt>{t('WhatsApp')}</dt><dd><a href={PROFILE.whatsapp} target="_blank" rel="noreferrer">{t('Open a chat')}</a></dd></div>
          <div><dt>{t('Where')}</dt><dd>{t(PROFILE.city)}{t('. I work remotely.')}</dd></div>
          <div><dt>{t('Elsewhere')}</dt><dd className="links">{SITE.social.map((s) => <a key={s.name} href={s.url} target="_blank" rel="me noreferrer">{t(s.name)}</a>)}</dd></div>
        </dl>
      </section>
    </>
  );
};

export default Contact;
