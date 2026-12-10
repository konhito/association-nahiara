import { cookies, headers } from 'next/headers';
import en from '../messages/en.json';
import es from '../messages/es.json';
import de from '../messages/de.json';
import fr from '../messages/fr.json';
import it from '../messages/it.json';
import zh from '../messages/zh.json';

export const dictionaries = { en, es, de, fr, it, zh };
export const languageNames = { en: 'English', es: 'Español', de: 'Deutsch', fr: 'Français', it: 'Italiano', zh: '中文' };

export async function pageLocale(searchParams) {
  const requested = (await searchParams)?.lang;
  if (Object.hasOwn(dictionaries, requested)) return requested;
  const saved = (await cookies()).get('NEXT_LOCALE')?.value;
  if (Object.hasOwn(dictionaries, saved)) return saved;
  const preferred = (await headers()).get('accept-language') || '';
  return preferred.split(',').map((entry) => {
    const [tag, weight] = entry.trim().toLowerCase().split(';q=');
    return { locale: tag.split('-')[0], quality: weight === undefined ? 1 : Number(weight) };
  }).sort((a, b) => b.quality - a.quality)
    .find(({ locale, quality }) => quality > 0 && Object.hasOwn(dictionaries, locale))?.locale || 'en';
}

export function withPageLocale(href, locale) {
  const url = new URL(href, 'https://www.asociacionnahiara.org');
  url.searchParams.set('lang', locale);
  return url.pathname + url.search + url.hash;
}
