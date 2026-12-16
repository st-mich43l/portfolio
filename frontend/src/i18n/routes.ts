import type { Locale } from './copy';

export const homeHref = (locale: Locale) => (locale === 'vi' ? '/vi/' : '/');
export const portfolioHref = (locale: Locale) =>
  locale === 'vi' ? '/vi/portfolio/' : '/portfolio/';
