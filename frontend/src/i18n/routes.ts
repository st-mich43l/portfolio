import { copy, type Locale } from './copy';

export const homeHref = (locale: Locale) => (locale === 'vi' ? '/vi/' : '/');
export const portfolioHref = (locale: Locale) =>
  locale === 'vi' ? '/vi/portfolio/' : '/portfolio/';
/** The founder page on the ApexVoid site; this site stays canonical. */
export const founderProfileHref = (locale: Locale) =>
  `https://apexvoid.net${portfolioHref(locale)}`;

const formatMonth = (value: string, locale: Locale) => {
  const [year, month] = value.split('-').map(Number) as [number, number];
  if (locale === 'vi') return `Tháng ${month}/${year}`;
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(Date.UTC(year, month - 1, 1));
};

/** "Oct 2024 — Present"; an entry without an end month is current. */
export const formatPeriod = (
  start: string,
  end: string | undefined,
  locale: Locale,
) =>
  `${formatMonth(start, locale)} — ${end ? formatMonth(end, locale) : copy[locale].present}`;
