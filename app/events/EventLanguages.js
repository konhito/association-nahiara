import Link from 'next/link';
import { languageNames, withPageLocale } from '../../lib/pageLocale';

export default function EventLanguages({ locale, href, label }) {
  return <nav aria-label={label} className="flex flex-wrap gap-x-4 gap-y-2 pb-4 text-sm">
    {Object.entries(languageNames).map(([code, name]) => (
      <Link key={code} href={withPageLocale(href, code)} lang={code} hrefLang={code}
        aria-current={code === locale ? 'page' : undefined}
        className="underline underline-offset-4 aria-[current=page]:font-bold">{name}</Link>
    ))}
  </nav>;
}
