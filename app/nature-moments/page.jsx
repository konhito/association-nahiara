import Link from 'next/link';
import { notFound } from 'next/navigation';
import { natureMomentsAvailable, natureMomentsTitle } from '../../lib/natureMoments.mjs';
import { dictionaries, pageLocale, withPageLocale } from '../../lib/pageLocale';
import NatureMoments from '../review-2027/NatureMoments';
import styles from '../review-2027/review.module.css';

export const metadata = {
  title: natureMomentsTitle,
  robots: { index: process.env.NATURE_MOMENTS_PUBLIC === 'true' },
};

export default async function NatureMomentsPage({ searchParams }) {
  if (!natureMomentsAvailable()) notFound();
  const locale = await pageLocale(searchParams);
  const copy = dictionaries[locale].eventsDirectory;

  return <>
    <nav className={styles.navigation} lang={locale} aria-label={copy.events}>
      <Link href={withPageLocale('/events', locale)}>← {copy.events}</Link>
    </nav>
    <main lang="en"><NatureMoments /></main>
  </>;
}
