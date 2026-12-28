import { cookies, headers } from 'next/headers';
import styles from './events.module.css';

const copy = {
  es: [
    'PRÓXIMOS EVENTOS 2027',
    '🦖🌸 LA CÁPSULA DEL TIEMPO',
    'Expedición científica y taller ambiental',
    '280 millones de años sosteniendo la vida en la Tierra. Mucho antes de los dinosaurios, ya había guardianes cuidando de las primeras flores.',
    'Descubre a los primeros guardianes de las flores: reliquias fósiles, taller creativo y un compromiso con el futuro.',
    '⏳ PRÓXIMAMENTE — muy pronto anunciaremos fecha y lugar.',
  ],
  en: [
    'UPCOMING EVENTS 2027',
    '🦖🌸 THE TIME CAPSULE',
    'Scientific expedition and environmental workshop',
    '280 million years sustaining life on Earth. Long before the dinosaurs, guardians were already caring for the first flowers.',
    'Discover the first guardians of the flowers: fossil relics, a creative workshop and a commitment to the future.',
    '⏳ COMING SOON — date and venue to be announced very soon.',
  ],
  de: [
    'KOMMENDE VERANSTALTUNGEN 2027',
    '🦖🌸 DIE ZEITKAPSEL',
    'Wissenschaftliche Expedition und Umwelt-Workshop',
    '280 Millionen Jahre Leben auf der Erde. Lange vor den Dinosauriern hüteten bereits Wächter die ersten Blumen.',
    'Entdecke die ersten Wächter der Blumen: fossile Relikte, ein kreativer Workshop und ein Versprechen an die Zukunft.',
    '⏳ DEMNÄCHST — Datum und Ort geben wir sehr bald bekannt.',
  ],
};

const spanishSpeakingCountries = new Set('AR BO CL CO CR CU DO EC ES GQ GT HN MX NI PA PE PR PY SV UY VE'.split(' '));
const germanSpeakingCountries = new Set(['AT', 'DE', 'LI']);

export default async function UpcomingEvents({ locale, searchParams }) {
  const requested = (await searchParams)?.lang;
  const saved = (await cookies()).get('NEXT_LOCALE')?.value;
  const country = (await headers()).get('x-vercel-ip-country');
  const regionalLocale = spanishSpeakingCountries.has(country) ? 'es' : germanSpeakingCountries.has(country) ? 'de' : locale;
  const preference = requested || saved ? locale : regionalLocale;
  const language = Object.hasOwn(copy, preference) ? preference : 'en';
  const [section, title, subtitle, introduction, details, status] = copy[language];

  return (
    <section id="upcoming-events-2027" className={styles.upcoming} lang={language} aria-labelledby="upcoming-events-heading">
      <h2 id="upcoming-events-heading">{section}</h2>
      <article className={styles.upcomingEvent}>
        <video controls playsInline preload="none" width="360" height="640" poster="/events/time-capsule/poster.webp" aria-label={title}>
          <source src="/events/time-capsule/promo.mp4" type="video/mp4" />
        </video>
        <h3>{title}</h3>
        <p><strong>{subtitle}</strong></p>
        <p>{introduction}</p>
        <p>{details}</p>
        <p><strong>{status}</strong></p>
      </article>
    </section>
  );
}
