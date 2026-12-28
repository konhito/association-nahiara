import Link from 'next/link';
import { natureMomentsTitle } from '../../lib/natureMoments.mjs';
import { dictionaries, pageLocale, withPageLocale } from '../../lib/pageLocale';
import NatureMoments from '../review-2027/NatureMoments';
import styles from '../review-2027/review.module.css';

export const metadata = { title: natureMomentsTitle };

export default async function NatureMomentsPage({ searchParams }) {
  const locale = await pageLocale(searchParams);
  const copy = dictionaries[locale].eventsDirectory;

  return <>
    <nav className={styles.navigation} lang={locale} aria-label={copy.events}>
      <Link href={withPageLocale('/events', locale)}>← {copy.events}</Link>
    </nav>
    <main lang="en"><NatureMoments /></main>
  </>;
}
