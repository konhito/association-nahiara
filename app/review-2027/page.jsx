import { notFound } from 'next/navigation';
import EventsPage from '../events/page';
import NatureMoments from './NatureMoments';
import styles from './review.module.css';

export const metadata = { title: 'Association Nahiara · 2027 review', robots: { index: false, follow: false } };

export default async function ReviewPage({ searchParams }) {
  if (process.env.NODE_ENV !== 'development') notFound();
  const { view, lang } = await searchParams;
  const language = ['en', 'es', 'de'].includes(lang) ? lang : 'en';
  return <>
    <nav className={styles.navigation} aria-label="Review pages">
      <a href="/review-2027" aria-current={!view ? 'page' : undefined}>Nature moments</a>
      <a href={`?view=events&lang=${language}`} aria-current={view === 'events' ? 'page' : undefined}>Events</a>
    </nav>
    {view === 'events' ? <>
      <nav className={styles.navigation} aria-label="Event preview languages">
        {Object.entries({ es: 'Español', en: 'English', de: 'Deutsch' }).map(([code, label]) =>
          <a key={code} href={`?view=events&lang=${code}`} aria-current={language === code ? 'page' : undefined}>{label}</a>
        )}
      </nav>
      <EventsPage review searchParams={Promise.resolve({ lang: language })} />
    </>
      : <main lang="en"><NatureMoments /></main>}
  </>;
}
