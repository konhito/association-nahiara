import { readFile } from 'node:fs/promises';
import path from 'node:path';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { communityEvents } from '../../../lib/communityEvents.mjs';
import EventLanguages from '../EventLanguages';
import { dictionaries, pageLocale, withPageLocale } from '../../../lib/pageLocale';
import styles from '../events.module.css';

export function generateStaticParams(){return communityEvents.filter(event=>!event.dedicatedPage).map(({slug})=>({slug}));}
export async function generateMetadata({ params, searchParams }) {
  const { slug } = await params;
  const entry = dictionaries[await pageLocale(searchParams)].eventsDirectory.community[slug];
  return entry ? { title: entry.title, description: entry.report, alternates: { canonical: `https://asociacionnahiara.org/events/${slug}` } } : {};
}

export default async function EventPage({ params, searchParams }) {
  const { slug } = await params;
  const event = communityEvents.find((item) => item.slug === slug);
  if (!event) notFound();
  const locale = await pageLocale(searchParams);
  const copy = dictionaries[locale].eventsDirectory;
  const entry = copy.community[slug];
  const date = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  const gallery = event.galleryFolder ? JSON.parse(await readFile(path.join(process.cwd(), 'public/events', event.galleryFolder, 'sources.json'), 'utf8')).map((item) => item.src) : event.gallery;

  return <main className={styles.page} lang={locale}><div className={styles.wrap}>
    <nav className={styles.nav} aria-label={copy.events}><Link href={withPageLocale('/', locale)}>Nahiara · {copy.home}</Link><Link href={withPageLocale('/events', locale)}>← {copy.events}</Link></nav>
    <EventLanguages locale={locale} href={`/events/${slug}`} label={copy.language} />
    <header className={styles.hero}><h1>{entry.title}</h1><p><time dateTime={event.date}>{date.format(new Date(event.date))}</time><br/>{entry.location}</p></header>
    {event.cover && <figure><img className={styles.cover} src={event.cover} alt={entry.title}/>{event.poster && <figcaption>{copy.poster}</figcaption>}</figure>}
    <section className={styles.report} aria-label={copy.report}><div><h2>{copy.report}</h2><p>{entry.report}</p></div></section>
    {event.archive && <p className={styles.note}><Link href={withPageLocale(event.archive, locale)}>{copy.archive} →</Link></p>}
    <section><h2>{event.galleryFolder === 'october-10-11-2026' ? copy.weekend : copy.gallery}</h2>
      {gallery.length ? <div className={styles.gallery}>{gallery.map((src, i) => <figure key={src}>
        <a href={src} target="_blank" rel="noreferrer" aria-label={`${copy.openImage} ${i + 1}`}><img src={src} alt="" loading="lazy"/></a>
        <figcaption>{event.galleryFolder ? copy.artwork : copy.image} {i + 1}</figcaption>
      </figure>)}</div> : <p className={styles.note}>{copy.mediaPending}</p>}
      {event.sourceFolder && <><p className={styles.note}>{copy.boothPending}</p><p><a href={event.sourceFolder} target="_blank" rel="noreferrer">{copy.source}</a></p></>}
    </section><p className={styles.note}><Link href={withPageLocale('/events', locale)}>{copy.all} →</Link></p>
  </div></main>;
}
