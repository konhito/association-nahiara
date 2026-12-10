/* eslint-disable @next/next/no-img-element -- Static, pre-optimized event photographs. */
import Link from 'next/link';
import { Baskervville } from 'next/font/google';
import { dictionaries, pageLocale, withPageLocale } from '../../../lib/pageLocale';
import EventLanguages from '../EventLanguages';

const display = Baskervville({ subsets: ['latin'], weight: '400' });

const folder = '/events/circular-monday-2026';
export async function generateMetadata({ searchParams }) {
  const { title, report: description } = dictionaries[await pageLocale(searchParams)].eventsDirectory.circular;
  return {
    title, description,
    alternates: { canonical: `https://www.asociacionnahiara.org${folder}` },
    openGraph: { title, description, images: [`${folder}/01.webp`] },
  };
}

export default async function CircularMondayPage({ searchParams }) {
  const locale = await pageLocale(searchParams);
  const page = dictionaries[locale].eventsDirectory;
  const copy = page.circular;
  const date = new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date('2026-11-23'));
  return (
    <main lang={locale} className="bg-[#f5f1e8] text-[#13352d]">
      <article>
        <header className="bg-[#13352d] text-[#f5f1e8]">
          <div className="mx-auto max-w-6xl px-6 pb-14 pt-6 sm:px-10 md:pb-20">
            <nav className="flex flex-wrap justify-between gap-4 border-b border-[#d6b56d]/35 pb-5 text-sm" aria-label={page.events}>
              <Link className="underline underline-offset-4" href={withPageLocale("/events", locale)}>← {page.events}</Link>
              <Link className="underline underline-offset-4" href={withPageLocale("/alianzas-academicas-e-institucionales", locale)}>{copy.partnerships}</Link>
            </nav>
            <div className="pt-5"><EventLanguages locale={locale} href={folder} label={page.language} /></div>
            <p className="mt-10 text-sm font-semibold text-[#efd092]"><time dateTime="2026-11-23">{date}</time> · El Invernadero</p>
            <h1 className={`${display.className} mt-4 max-w-4xl text-balance text-[clamp(2.75rem,7vw,5.5rem)] leading-none tracking-tight`}>{copy.title}</h1>
          </div>
        </header>
        <div className="mx-auto max-w-6xl px-6 sm:px-10">
          <section className="grid gap-5 border-b border-[#cbb787] py-9 leading-relaxed text-[#355148] md:grid-cols-2 md:gap-12 md:py-12" aria-label={page.report}>
            <p className="col-span-full max-w-prose">{copy.report}</p>
          </section>
          <section className="pt-9 md:pt-12" aria-labelledby="circular-gallery">
            <h2 id="circular-gallery" className={`${display.className} text-4xl leading-tight md:text-5xl`}>{copy.gallery}</h2>
            <ol role="list" className="mt-7 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4">
              {copy.captions.map((caption, index) => {
                const src = `${folder}/${String(index + 1).padStart(2, '0')}.webp`;
                return (
                  <li key={src} className={index === 0 ? 'col-span-full' : undefined}>
                    <figure>
                      <a className="block rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4" href={src} aria-label={`${page.openImage} ${index + 1}`}>
                        <img className="h-auto w-full rounded-lg" src={src} width={index === 0 ? 1599 : 899} height={index === 0 ? 899 : 1599} alt={caption} loading={index === 0 ? 'eager' : 'lazy'} />
                      </a>
                      <figcaption className="mt-3 border-b border-[#cbb787]/65 pb-4 text-sm leading-snug">
                        {caption}
                      </figcaption>
                    </figure>
                  </li>
                );
              })}
              <li className="col-span-full mt-3 rounded-xl bg-[#13352d] p-5 text-[#f5f1e8] sm:p-8 lg:p-10">
                <figure className="grid gap-7 md:grid-cols-[0.8fr_1.2fr] md:items-center lg:gap-12">
                  <a className="mx-auto block w-full max-w-sm rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4" href={`${folder}/10.webp`} aria-label={`${page.openImage} 10`}>
                    <img className="h-auto w-full rounded-lg" width={900} height={1600} src={`${folder}/10.webp`} alt={copy.closePhoto} loading="lazy" />
                  </a>
                  <figcaption>
                    <h3 className={`${display.className} text-balance text-3xl leading-tight text-[#efd092] lg:text-4xl`}>{copy.meeting}</h3>
                    <div className="mt-4 space-y-3 leading-relaxed">
                      <p><strong>{copy.position}</strong></p>
                      <p>{copy.meetingBody}</p>
                    </div>
                  </figcaption>
                </figure>
              </li>
            </ol>
          </section>
          <p className="flex flex-wrap gap-x-6 gap-y-3 py-8 text-sm font-semibold underline-offset-4">
            <a className="underline" href="https://www3.gobiernodecanarias.org/noticias/la-segunda-edicion-del-circular-monday-conecta-al-ecosistema-de-economia-circular-de-canarias/">{copy.officialReport}</a>
            <a className="underline" href="https://www.gobiernodecanarias.org/organigrama/ficha-altos-cargos/?ou=42162">{copy.officialRole}</a>
          </p>
        </div>
      </article>
    </main>
  );
}
