import React, { createContext, useContext } from 'react';
import { Link as RouterLink, NavLink as RouterNavLink, type LinkProps, type NavLinkProps } from 'react-router-dom';
import { pathIn, translator, type Lang, type Translate } from './translate';

interface Language { lang: Lang; t: Translate; list: (items: readonly string[]) => string }

/** Keeps an English name such as ".NET 10" in one piece inside Arabic text. */
const whole = (s: string) => `\u2066${s}\u2069`;
const latin = (s: string) => !/[\u0600-\u06ff]/.test(s);

export const makeLanguage = (lang: Lang, t: Translate): Language => ({
  lang, t, list: (items) => lang === 'ar' ? items.map((x) => t(x)).map((x) => (latin(x) ? whole(x) : x)).join('، ') : items.join(', '),
});

export const LanguageContext = createContext<Language>(makeLanguage('en', translator()));
export const useLanguage = () => useContext(LanguageContext);

/** Links that stay in the current language. */
export const Link: React.FC<LinkProps & { to: string }> = ({ to, ...rest }) => <RouterLink to={pathIn(useLanguage().lang, to)} {...rest} />;
export const NavLink: React.FC<NavLinkProps & { to: string }> = ({ to, ...rest }) => <RouterNavLink to={pathIn(useLanguage().lang, to)} {...rest} />;
