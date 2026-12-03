import shared from '../content/shared.json';
import en from '../content/en.json';
import es from '../content/es.json';
import pt from '../content/pt.json';
import it from '../content/it.json';
import fr from '../content/fr.json';

export const LANGS = ['en', 'es', 'pt', 'it', 'fr'];
export const CONTENT = { en, es, pt, it, fr };
export { shared };

export const SITE = shared.person.site;

/**
 * Canonical path for a language. English lives at the root.
 * No trailing slash: Firebase Hosting is configured with trailingSlash:false,
 * so a canonical ending in "/" would point at a URL that 301s.
 */
export const pathFor = (lang) => (lang === 'en' ? '/' : `/${lang}`);

/** Absolute URL for a language. */
export const urlFor = (lang) => (lang === 'en' ? `${SITE}/` : `${SITE}/${lang}`);

/** Where the generated PDF for a language lives. */
export const cvFor = (lang) => `/cv/CV-Pablo-Angelone-${lang.toUpperCase()}.pdf`;

function datePoint(value) {
  const match = /^(\d{4})(?:-(\d{1,2}))?$/.exec(String(value));
  return match ? { year: Number(match[1]), month: match[2] ? Number(match[2]) : null } : null;
}

function datePointLabel(point, ui) {
  return point.month ? `${ui.months[point.month - 1]} ${point.year}` : String(point.year);
}

/** Human duration for a job, e.g. "3 yrs". `to` may be "Present". */
export function duration(from, to, ui) {
  const start = datePoint(from);
  const now = new Date();
  const end = datePoint(to) ?? { year: now.getFullYear(), month: start && start.month ? now.getMonth() + 1 : null };

  if (!start || !start.month || !end.month) {
    const years = Math.max(1, end.year - (start ? start.year : end.year));
    return `${years} ${years === 1 ? ui.yr : ui.yrs}`;
  }

  const months = Math.max(1, (end.year - start.year) * 12 + (end.month - start.month) + 1);
  const years = Math.floor(months / 12);
  const rest = months % 12;
  const parts = [];
  if (years) parts.push(`${years} ${years === 1 ? ui.yr : ui.yrs}`);
  if (rest || !years) parts.push(`${rest} ${rest === 1 ? ui.mo : ui.mos}`);
  return parts.join(' ');
}

/** "2024 — 2025" / "2025 — Present", localised. */
export function range(from, to, ui) {
  const start = datePoint(from);
  const end = datePoint(to);
  return `${start ? datePointLabel(start, ui) : from} —\u00a0${end ? datePointLabel(end, ui) : ui.present}`;
}

export const waLink = (text) =>
  `https://api.whatsapp.com/send?phone=${shared.person.phoneDigits}&text=${encodeURIComponent(text)}`;
