import Image from 'next/image';
import Link from 'next/link';
import { Baskervville } from 'next/font/google';
import { dictionaries, pageLocale, withPageLocale } from '../../../lib/pageLocale';
import { balosPath, balosPoster, getBalosCopy } from '../../../lib/balosChristmas.mjs';

const displayFont = Baskervville({ subsets: ['latin'], weight: '400', display: 'swap' });
const base = 'https://www.asociacionnahiara.org';

export async function generateMetadata({ searchParams }) {
  const locale = await pageLocale(searchParams);
  const copy = getBalosCopy(locale);
  return {
    title: copy.title, description: copy.description,
    alternates: { canonical: base + balosPath, languages: Object.fromEntries(['es', 'en', 'de'].map(lang => [lang, `${base}${balosPath}?lang=${lang}`])) },
    openGraph: { title: copy.title, description: copy.description, url: base + balosPath, images: [{ url: balosPoster, width: 1600, height: 1600, alt: copy.posterAlt }] },
    twitter: { card: 'summary_large_image', title: copy.title, description: copy.description, images: [balosPoster] },
  };
}

export default async function BalosChristmasPage({ searchParams }) {
  const requestedLocale = await pageLocale(searchParams);
  const locale = ['es', 'en', 'de'].includes(requestedLocale) ? requestedLocale : 'en';
  const copy = getBalosCopy(locale);
  const directory = dictionaries[locale].eventsDirectory;
  const link = href => withPageLocale(href, locale);
  const date = new Intl.DateTimeFormat(locale, { dateStyle: 'full', timeZone: 'Atlantic/Canary' }).format(new Date('2026-12-23T18:00:00Z'));
  const heading = displayFont.className + ' text-3xl sm:text-4xl';
  const schema = {
    '@context': 'https://schema.org', '@type': 'Event', name: copy.title, description: copy.description,
    startDate: '2026-12-23T18:00:00+00:00', eventStatus: 'https://schema.org/EventScheduled', eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    image: [base + balosPoster], url: base + link(balosPath), inLanguage: locale,
    location: { '@type': 'Place', name: 'Plaza de Balos', address: { '@type': 'PostalAddress', addressLocality: 'Santa Lucía de Tirajana', addressRegion: 'Gran Canaria, Canarias', addressCountry: 'ES' } },
    performer: { '@type': 'MusicGroup', name: 'Dúo Purpurina' },
    subEvent: copy.slots.map(([time, name, description]) => ({ '@type': 'Event', name, description, startDate: `2026-12-23T${time}:00+00:00` })),
  };
  return <main lang={locale} className="bg-[#f5f1e8] text-[#13352d]">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
    <header className="bg-[#13352d] text-[#fbf8f0]">
      <div className="mx-auto max-w-6xl px-6 pb-12 pt-6 sm:px-10">
        <nav aria-label={directory.events} className="border-b border-[#d6b56d]/35 pb-5 text-sm"><Link href={link('/events')} className="underline underline-offset-4">← {directory.title}</Link></nav>
        <div className="grid items-center gap-8 pt-8 lg:grid-cols-[1.3fr_1fr] lg:gap-14 lg:pt-12">
          <div><p className="font-semibold text-[#efd092]"><time dateTime="2026-12-23">{date}</time></p>
            <h1 className={displayFont.className + ' mt-4 text-balance text-[clamp(2.25rem,5vw,4.5rem)] leading-[1.08] tracking-tight'}>{copy.title}</h1>
            <p className="mt-5 text-lg leading-relaxed text-[#e4dcc9]">{copy.intro}</p>
            <p className="mt-5 font-semibold text-[#efd092]">{copy.location}</p>
            <a href="#programa" className="mt-5 inline-block underline underline-offset-4">{copy.schedule} ↓</a>
          </div>
          <a href={balosPoster} aria-label={copy.posterLink}><Image src={balosPoster} alt={copy.posterAlt} width={1600} height={1600} sizes="(min-width: 1024px) 440px, (min-width: 640px) 448px, calc(100vw - 48px)" className="mx-auto h-auto w-full max-w-md rounded-xl border border-[#d6b56d]/40" priority /></a>
        </div>
      </div>
      <div className="relative h-14 w-full overflow-hidden md:h-20">
        <svg viewBox="0 0 1440 120" className="absolute inset-0 h-full w-full" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0,28 C170,88 290,114 450,90 C620,64 706,8 880,20 C1088,34 1192,108 1440,72 L1440,120 L0,120 Z" fill="#f5f1e8" />
        </svg>
      </div>
    </header>
    <div className="mx-auto max-w-6xl px-6 pb-16 sm:px-10">
      <section className="border-b border-[#cbb787] py-10" aria-labelledby="details-heading"><h2 id="details-heading" className={heading}>{copy.details}</h2>
        <dl className="mt-6 grid gap-6 sm:grid-cols-2">{[[copy.date, date], [copy.time, copy.hours], [copy.venue, copy.location], [copy.audience, copy.audienceText]].map(([label, value]) => <div key={label}><dt className="font-semibold">{label}</dt><dd className="mt-1 leading-relaxed">{value}</dd></div>)}</dl>
      </section>
      <section id="programa" aria-labelledby="schedule-heading" className="scroll-mt-6 border-b border-[#cbb787] py-10"><h2 id="schedule-heading" className={heading}>{copy.schedule}</h2><p className="mt-3 text-sm">{copy.timezone}</p>
        <ol className="mt-7 space-y-6">{copy.slots.map(([time, title, text]) => <li key={time} className="grid gap-3 rounded-lg border border-[#cbb787] p-5 sm:grid-cols-[90px_1fr] sm:gap-6"><time dateTime={`2026-12-23T${time}:00+00:00`} className="text-2xl font-semibold text-[#795722]">{time}</time><div><h3 className="text-xl font-semibold">{title}</h3><p className="mt-3 leading-relaxed">{text}</p></div></li>)}</ol>
      </section>
      <div className="grid gap-10 py-10 md:grid-cols-2 md:gap-12">
        <section className="space-y-4 leading-relaxed"><h2 className={heading}>{copy.botanicalTitle}</h2><p>{copy.botanical}</p><Link className="inline-block underline underline-offset-4" href={link('/events/flores-de-navidad')}>{copy.exhibition}</Link></section>
        <section className="space-y-4 leading-relaxed"><h2 className={heading}>{copy.treeTitle}</h2><p>{copy.tree}</p><Link className="inline-block underline underline-offset-4" href={link('/arbol-botanico-iluminado')}>{copy.explore}</Link></section>
        <section className="space-y-4 leading-relaxed"><h2 className={heading}>{copy.musicTitle}</h2><p>{copy.music}</p></section>
        <section className="space-y-4 leading-relaxed"><h2 className={heading}>{copy.visit}</h2><p>{copy.visitText}</p><a className="inline-block underline underline-offset-4" href="https://maps.app.goo.gl/TDce5hkLryivHvD16?g_st=awb">{copy.directions}</a><p>{copy.practical}</p><a className="inline-block underline underline-offset-4" href="mailto:partnerships@asociacionnahiara.org">{copy.contact}</a></section>
      </div>
      <section className="space-y-4 border-t border-[#cbb787] py-8 leading-relaxed"><h2 className={heading}>{copy.partnersTitle}</h2><p>{copy.partnersText}</p></section>
      <section className="space-y-4 border-t border-[#cbb787] pt-8 leading-relaxed"><h2 className={heading}>{copy.sourcesTitle}</h2><p>{copy.sourceText}</p><ul className="space-y-3"><li><a href={balosPoster} className="underline underline-offset-4">{copy.posterLink}</a></li><li><a href="https://ventoleradelsur.com/asociaciones-vecinales/a-v-balos/" className="underline underline-offset-4">{copy.localSource}</a></li></ul></section>
    </div>
  </main>;
}
