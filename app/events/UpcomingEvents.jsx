import { cookies, headers } from 'next/headers';
import EventShowcase from './EventShowcase';

const spanishSpeakingCountries = new Set('AR BO CL CO CR CU DO EC ES GQ GT HN MX NI PA PE PR PY SV UY VE'.split(' '));
const germanSpeakingCountries = new Set(['AT', 'DE', 'LI']);

export default async function UpcomingEvents({ locale, searchParams }) {
  const requested = (await searchParams)?.lang;
  const saved = (await cookies()).get('NEXT_LOCALE')?.value;
  const country = (await headers()).get('x-vercel-ip-country');
  const regionalLocale = spanishSpeakingCountries.has(country) ? 'es' : germanSpeakingCountries.has(country) ? 'de' : locale;
  const preference = requested || saved ? locale : regionalLocale;
  return <EventShowcase locale={preference} />;
}
