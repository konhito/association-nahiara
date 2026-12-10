/* eslint-disable @next/next/no-img-element -- Static, pre-optimized event photographs. */
import Link from 'next/link';
import { Baskervville } from 'next/font/google';
import { communityEvents } from '../../../lib/communityEvents.mjs';
import { dictionaries, pageLocale, withPageLocale } from '../../../lib/pageLocale';
import EventLanguages from '../EventLanguages';

const display = Baskervville({ subsets: ['latin'], weight: '400' });
const slug = 'limpieza-dia-mundial-del-suelo-2026';
const event = communityEvents.find((entry) => entry.slug === slug);

export async function generateMetadata({ searchParams }) {
  const entry = dictionaries[await pageLocale(searchParams)].eventsDirectory.community[slug];
  return {
    title: entry.title, description: entry.report,
    alternates: { canonical: `https://www.asociacionnahiara.org/events/${slug}` },
    openGraph: { title: entry.title, description: entry.report, images: [event.cover] },
  };
}

const photoDetails = [
  [1400, 787],
  [1400, 1051],
  [1400, 1051],
  [1051, 1400],
  [787, 1400],
  [787, 1400],
  [1050, 1400],
  [1400, 787],
  [1400, 787],
  [1400, 787],
  [1400, 787],
];

export default async function WorldSoilDayCleanupPage({ searchParams }) {
  const locale = await pageLocale(searchParams);
  const page = dictionaries[locale].eventsDirectory;
  const copy = page.cleanup;
  const entry = page.community[slug];
  const date = new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(event.date));
  return (
    <main lang={locale} className="bg-[#f5f1e8] text-[#13352d]">
      <article>
        <header className="bg-[#13352d] text-[#f5f1e8]">
          <div className="mx-auto max-w-6xl px-6 pb-14 pt-6 sm:px-10 md:pb-20">
            <nav className="flex flex-wrap justify-between gap-4 border-b border-[#d6b56d]/35 pb-5 text-sm" aria-label={page.events}>
              <Link className="underline underline-offset-4" href={withPageLocale("/events#activities", locale)}>← {page.events}</Link>
              <a className="underline underline-offset-4" href="#galeria">{page.gallery}</a>
            </nav>
            <div className="pt-5"><EventLanguages locale={locale} href={`/events/${slug}`} label={page.language} /></div>
            <p className="mt-10 text-sm font-semibold text-[#efd092]">
              <time dateTime={event.date}>{date}</time>
              <span className="mt-2 block">{entry.location}</span>
            </p>
            <h1 className={`${display.className} mt-4 max-w-4xl text-balance text-[clamp(2.75rem,7vw,5.5rem)] leading-none tracking-tight`}>{entry.title}</h1>
          </div>
        </header>
        <div className="mx-auto max-w-6xl px-6 sm:px-10">
          <section aria-labelledby="jornada" className="border-b border-[#cbb787] py-9 md:py-12">
            <h2 id="jornada" className={`${display.className} text-4xl leading-tight md:text-5xl`}>{copy.activity}</h2>
            <div className="mt-5 max-w-prose leading-relaxed text-[#355148]">
              <p>{copy.intro}</p>
            </div>
            <p className="mt-6 font-semibold">{copy.partners}</p>
            <ul className="mt-2 flex flex-wrap gap-x-6 gap-y-2">
              {event.collaborators.map(({ name, href }) => (
                <li key={href}><a className="underline underline-offset-4" href={href}>{name} (Instagram)</a></li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="salinas" className="border-b border-[#cbb787] py-9 md:py-12">
            <h2 id="salinas" className={`${display.className} text-4xl leading-tight md:text-5xl`}>{copy.coast}</h2>
            <div className="mt-5 max-w-prose leading-relaxed text-[#355148]">
              <div className="space-y-4">
                <p>{copy.history}</p>
                <p>{copy.habitat}</p>
              </div>
            </div>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold">
              <li><a className="underline underline-offset-4" href="https://www.gobiernodecanarias.org/boc/2005/097/006.html">{copy.protection}</a></li>
              <li><a className="underline underline-offset-4" href="https://www.fao.org/world-soil-day/es/">{copy.fao}</a></li>
            </ul>
          </section>

          <section id="galeria" className="scroll-mt-24 py-9 md:py-12" aria-labelledby="galeria-heading">
            <h2 id="galeria-heading" className={`${display.className} text-4xl leading-tight md:text-5xl`}>{copy.photos}</h2>
            <ul role="list" className="mt-7 grid grid-cols-2 items-start gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4">
              {[event.cover, ...event.gallery].map((src, index) => {
                const [width, height] = photoDetails[index];
                const caption = copy.captions[index];
                return (
                  <li key={src} className={index === 0 ? 'col-span-full' : undefined}>
                    <figure>
                      <a className="block rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4" href={src}>
                        <img className="h-auto w-full rounded-lg" src={src} width={width} height={height} alt={caption} loading={index === 0 ? 'eager' : 'lazy'} />
                      </a>
                      <figcaption className="mt-3 border-b border-[#cbb787]/65 pb-4 text-sm leading-snug">
                        {caption}
                      </figcaption>
                    </figure>
                  </li>
                );
              })}
            </ul>
          </section>
        </div>
      </article>
    </main>
  );
}
