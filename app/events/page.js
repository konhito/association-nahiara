import UpcomingEvents from './UpcomingEvents';
import Link from 'next/link';
import Image from 'next/image';
import { communityEvents } from '../../lib/communityEvents.mjs';
import { christmasPoster } from '../components/ChristmasFlowersAnnouncement';
import { dictionaries, pageLocale, withPageLocale } from '../../lib/pageLocale';
import { natureMomentsAvailable, natureMomentsLabel, natureMomentsPath } from '../../lib/natureMoments.mjs';
import styles from './events.module.css';
import { balosPath, balosPoster, getBalosCopy } from '../../lib/balosChristmas.mjs';

const dedicatedEventPages = [
  { href: '/events/familias-peludos-schamann-2026', date: '2026-12-20', image: '/events/familias-peludos-schamann-2026/poster.jpeg', poster: true, title: 'Las flores de Navidad llegan a Schamann', location: '20 December 2026 · Parque del Canódromo, Schamann' },
  { href: '/events/la-maleta-16-diciembre-2026', date: '2026-12-16', image: '/events/la-maleta-2026-12-16/matias-gonzalez.jpeg', title: 'La Maleta · 16 December 2026', location: 'La Radio Canaria · Complete programme' },
  { href: '/events/flores-de-navidad', date: '2026-12-18', image: christmasPoster, poster: true },
  { href: '/dia-de-todas-las-flores', date: '2026-12-21', image: '/events/day-of-all-flowers/poster.jpeg', poster: true },
  { href: '/events/circular-monday-2026', date: '2026-11-23', image: '/events/circular-monday-2026/01.webp' },
  { href: '/alianzas-academicas-e-institucionales/foro-canario-cambio-climatico-2026/cronica', date: '2026-11-04', image: '/events/foro-canario-2026/gallery/panel.webp' },
  { href: '/eventos/frankfurt-buchmesse-2025', date: '2025-10', image: '/Frankfurt 2025/WhatsApp Image 2026-04-26 at 14.52.38 (3).jpeg' },
  { href: '/eventos/estambul-istanbul-book-fair-2025', date: '2025-12', image: '/Estambul 2025/WhatsApp Image 2026-04-26 at 16.36.51 10.jpeg' },
  { href: '/eventos/leo-xiv-gran-canaria', image: '/leo-xiv-thumbnail.jpg' },
  { href: '/sant-jordi-2026', date: '2026-04-23', image: '/santjordi-pics/WhatsApp Image 2026-04-24 at 12.00.21 AM.jpeg' },
  { href: '/galeria-dibujos', image: '/Dibujos Evento 11 de Abril, Drawings April 11/Dibujo 3.jpeg' },
];

export async function generateMetadata({ searchParams }) {
  const copy = dictionaries[await pageLocale(searchParams)].eventsDirectory;
  return { title: copy.title, description: copy.description, alternates: { canonical: 'https://asociacionnahiara.org/events' } };
}

export default async function EventsPage({ searchParams, review = false }) {
  const locale = await pageLocale(searchParams);
  const copy = dictionaries[locale].eventsDirectory;
  const balos = getBalosCopy(locale);
  const date = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  const link = (href) => withPageLocale(href, locale);
  const communityCards = communityEvents.toReversed().map(renderCommunity);
  const dedicatedCards = dedicatedEventPages.map(renderDedicated);
  const historyCards = [
    ...communityEvents.map((event) => ({ date: event.date, card: renderCommunity(event) })),
    ...dedicatedEventPages.filter((event) => event.date).map((event) => ({ date: event.date, card: renderDedicated(event) })),
  ].sort((a, b) => b.date.localeCompare(a.date));
  const history = { en: 'Event history', es: 'Historial de eventos', de: 'Vergangene Veranstaltungen' };
  return <main className={styles.page} lang={locale}><div className={styles.wrap}>
    <nav className={styles.nav} aria-label={copy.events}><Link href={link('/')}>Nahiara · {copy.home}</Link><a href="#activities">{copy.view}</a></nav>
    <header className={styles.hero}><h1>{copy.title}</h1><p>{copy.description}</p></header>
    {natureMomentsAvailable() && (
      <Link className={styles.natureLink} href={link(natureMomentsPath)}>
        {natureMomentsLabel(locale)} <span aria-hidden="true">→</span>
      </Link>
    )}
    <UpcomingEvents locale={locale} searchParams={searchParams} />
    {review && <h2 id="activities" className={styles.historyTitle}>{history[locale] || history.en}</h2>}
    {review && <h3 className={styles.historyYear}>2026</h3>}
    <section aria-labelledby="balos-event-heading" className="mb-12">
      <Link className={styles.card} href={link(balosPath)}>
        <div className="grid gap-6 md:grid-cols-[minmax(0,320px)_1fr] md:items-center">
          <Image className={`${styles.image} ${styles.poster}`} src={balosPoster} alt={balos.posterAlt} width={1600} height={1600} sizes="(min-width: 768px) 320px, calc(100vw - 48px)" priority />
          <div><time dateTime="2026-12-23">{date.format(new Date('2026-12-23T18:00:00Z'))}</time>
            <h2 id="balos-event-heading">{balos.title}</h2><p>{balos.location}</p><p>{balos.hours}</p><p>{balos.description}</p>
            <span className={styles.cta}>{copy.open} →</span>
          </div>
        </div>
      </Link>
    </section>
    {review ? <>
      <div className={styles.grid}>
        {historyCards.filter(({ date }) => date.startsWith('2026')).map(({ card }) => card)}
      </div>
      <h3 className={styles.historyYear}>2025</h3>
      <div className={styles.grid}>
        {historyCards.filter(({ date }) => date.startsWith('2025')).map(({ card }) => card)}
      </div>
      <section className="mt-16" aria-labelledby="review-features-heading">
        <h2 id="review-features-heading">{copy.dedicated}</h2>
        <div className={styles.grid}>{dedicatedEventPages.filter((event) => !event.date).map(renderDedicated)}</div>
      </section>
    </> : <>
      <div id="activities" className={styles.grid}>{communityCards}</div>
      <section className="mt-16" aria-labelledby="dedicated-events-heading">
        <h2 id="dedicated-events-heading">{copy.dedicated}</h2>
        <div className={styles.grid}>{dedicatedCards}</div>
      </section>
    </>}
  </div></main>;

  function renderCommunity(event) {
      const entry = copy.community[event.slug];
      return <Link className={styles.card} key={event.slug} href={link(event.archive || `/events/${event.slug}`)}>
        {event.cover ? <img className={`${styles.image} ${event.poster ? styles.poster : ''}`} src={event.cover} alt="" loading="lazy"/> : <div className={styles.missing}>{copy.pending}</div>}
        <time dateTime={event.date}>{date.format(new Date(event.date))}</time>
        <h2>{entry.title}</h2><p>{entry.location}</p>{event.poster && <small>{copy.poster}</small>}
        <span className={styles.cta}>{copy.reportGallery} →</span>
      </Link>;
  }

  function renderDedicated(event) {
    const entry = copy.features[event.href] || event;
    return <Link className={styles.card} key={event.href} href={link(event.href)}>
          <img className={`${styles.image} ${event.poster ? styles.poster : ''}`} src={event.image} alt="" loading="lazy"/>
          <h2>{entry.title}</h2><p>{entry.location}</p>
          <span className={styles.cta}>{copy.open} →</span>
        </Link>;
  }
}
