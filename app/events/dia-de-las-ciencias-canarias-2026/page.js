import Image from 'next/image';
import Link from 'next/link';
import { Baskervville } from 'next/font/google';
import { communityEvents } from '../../../lib/communityEvents.mjs';
import { dictionaries, languageNames, pageLocale, withPageLocale } from '../../../lib/pageLocale';
import EventLanguages from '../EventLanguages';

const display = Baskervville({ subsets: ['latin'], weight: '400' });
const slug = 'dia-de-las-ciencias-canarias-2026';
const path = `/events/${slug}`;
const event = communityEvents.find((entry) => entry.slug === slug);

export async function generateMetadata({ searchParams }) {
  const locale = await pageLocale(searchParams);
  const { title, report: description } = dictionaries[locale].eventsDirectory.community[slug];
  const base = 'https://www.asociacionnahiara.org';
  return {
    title, description,
    alternates: {
      canonical: base + path,
      languages: Object.fromEntries(Object.keys(languageNames).map((code) => [code, base + withPageLocale(path, code)])),
    },
    openGraph: { title, description, images: [event.cover] },
  };
}

export default async function ScienceDayPage({ searchParams }) {
  const locale = await pageLocale(searchParams);
  const page = dictionaries[locale].eventsDirectory;
  const copy = page.community[slug];
  const date = new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(event.date));
  return (
    <main lang={locale} className="bg-[#f5f1e8] text-[#13352d]">
      <article>
        <header className="bg-[#13352d] text-[#f5f1e8]">
          <div className="mx-auto max-w-6xl px-6 pb-12 pt-6 sm:px-10 md:pb-16">
            <nav className="border-b border-[#d6b56d]/35 pb-5 text-sm" aria-label={page.events}>
              <Link className="underline underline-offset-4" href={withPageLocale('/events#activities', locale)}>← {page.events}</Link>
            </nav>
            <div className="pt-5"><EventLanguages locale={locale} href={path} label={page.language} /></div>
            <p className="mt-6 text-sm font-semibold text-[#efd092]"><time dateTime={event.date}>{date}</time> · {copy.location}</p>
            <h1 className={`${display.className} mt-4 max-w-4xl text-balance text-[clamp(2.75rem,7vw,5.5rem)] leading-none tracking-tight`}>{copy.title}</h1>
          </div>
        </header>
        <div className="mx-auto max-w-6xl px-6 py-9 sm:px-10 md:py-12">
          <figure className="mb-8">
            <Image src={event.cover} width={1024} height={576} alt={copy.caption} sizes="(min-width: 1152px) 1072px, 100vw" className="h-auto w-full rounded-lg" priority />
            <figcaption className="mt-3 border-b border-[#cbb787]/65 pb-4 text-sm text-[#355148]">{copy.caption}</figcaption>
          </figure>
          <div className="grid items-start gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] md:gap-14">
            <div className="max-w-prose space-y-5 text-lg leading-relaxed text-[#355148]">
              <p>{copy.report}</p>
              <p>{copy.nature}</p>
              <p>{copy.join}</p>
              <p><a className="font-semibold underline underline-offset-4" href="https://www.cienciacanaria.es/dia-ciencias-canarias/">{copy.source} →</a></p>
            </div>
            <section id="reel" aria-labelledby="reel-heading" className="mx-auto w-full max-w-sm">
              <h2 id="reel-heading" className={`${display.className} mb-3 text-2xl`}>{copy.video}</h2>
              <video
                className="aspect-[9/16] w-full rounded-lg bg-[#13352d]"
                src={`${path}/science-day-reel.mp4`}
                poster={`${path}/reel-cover.webp`}
                width={720}
                height={1280}
                controls
                playsInline
                preload="none"
                aria-labelledby="reel-heading"
              />
            </section>
          </div>
        </div>
      </article>
    </main>
  );
}
