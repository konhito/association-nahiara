import Image from "next/image";
import Link from "next/link";
import { Baskervville } from "next/font/google";
import { dictionaries, pageLocale, withPageLocale } from "../../../lib/pageLocale";
import EventLanguages from "../EventLanguages";
import { ChristmasSchedule, christmasPoster } from "../../components/ChristmasFlowersAnnouncement";

const displayFont = Baskervville({ subsets: ["latin"], weight: "400", display: "swap" });
const path = '/events/flores-de-navidad';

export async function generateMetadata({ searchParams }) {
  const { title, description } = dictionaries[await pageLocale(searchParams)].eventsDirectory.christmas;
  return {
    title: title + " | Asociación Nahiara", description,
    alternates: { canonical: `https://www.asociacionnahiara.org${path}` },
    openGraph: { title, description, images: [christmasPoster] },
  };
}

export default async function ChristmasFlowersEventPage({ searchParams }) {
  const locale = await pageLocale(searchParams);
  const { eventsDirectory, christmasFlowers } = dictionaries[locale];
  const copy = eventsDirectory.christmas;
  return (
    <main lang={locale} className="bg-[#f5f1e8] text-[#13352d]">
      <header className="bg-[#13352d] text-[#fbf8f0]">
        <div className="mx-auto max-w-6xl px-6 pb-8 pt-6 sm:px-10 md:pb-12">
          <nav aria-label={eventsDirectory.events} className="border-b border-[#d6b56d]/35 pb-5 text-sm">
            <Link href={withPageLocale("/events", locale)} className="underline underline-offset-4">← {eventsDirectory.title}</Link>
          </nav>
          <div className="pt-5"><EventLanguages locale={locale} href={path} label={eventsDirectory.language} /></div>
          <div className="grid items-center gap-8 pt-8 lg:grid-cols-[1.3fr_1fr] lg:gap-14 lg:pt-12">
            <div>
              <p className="font-semibold text-[#efd092]">{copy.date}</p>
              <h1 className={displayFont.className + " mt-4 text-balance text-[clamp(2.25rem,5vw,4.75rem)] leading-[1.08] tracking-tight"}>
                {copy.title}
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-[#e4dcc9]">
                {copy.intro}
              </p>
              <a href="#programa" className="mt-6 inline-block font-semibold text-[#efd092] underline underline-offset-4">
                {copy.scheduleLink}
              </a>
            </div>
            <Image
              src={christmasPoster}
              alt={christmasFlowers.posterAlt}
              width={1414}
              height={2000}
              sizes="(min-width: 1024px) 380px, (min-width: 640px) 384px, calc(100vw - 48px)"
              className="mx-auto h-auto w-full max-w-sm rounded-xl border border-[#d6b56d]/40"
              priority
            />
          </div>
        </div>
        <div className="relative h-14 w-full overflow-hidden md:h-20">
          <svg viewBox="0 0 1440 120" className="absolute inset-0 h-full w-full" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0,28 C170,88 290,114 450,90 C620,64 706,8 880,20 C1088,34 1192,108 1440,72 L1440,120 L0,120 Z" fill="#f5f1e8" />
          </svg>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-6 pb-16 sm:px-10">
        <section id="programa" aria-labelledby="programa-heading" className="scroll-mt-6 border-b border-[#cbb787] py-10">
          <h2 id="programa-heading" className={displayFont.className + " mb-5 text-3xl sm:text-4xl"}>{copy.scheduleTitle}</h2>
          <ChristmasSchedule locale={locale} copy={copy} />
        </section>
        <section aria-labelledby="exposicion-heading" className="grid gap-8 pt-10 md:grid-cols-2 md:gap-12">
          <div className="space-y-4 leading-relaxed">
            <h2 id="exposicion-heading" className={displayFont.className + " text-3xl"}>{copy.pollinators}</h2>
            <p>{copy.plates}</p>
            <p>{copy.how}</p>
            <p><a className="underline underline-offset-4" href="https://www.fs.usda.gov/managing-land/wildflowers/pollinators/what-is-pollination">{copy.forest}</a></p>
          </div>
          <div className="space-y-4 leading-relaxed">
            <h2 className={displayFont.className + " text-3xl"}>{copy.tree}</h2>
            <p>{christmasFlowers.tree}</p>
            <p><Link className="underline underline-offset-4" href={withPageLocale("/arbol-botanico-iluminado", locale)}>{copy.explore}</Link></p>
            <p><a className="underline underline-offset-4" href="https://www.santaluciagc.com/santa-lucia-de-tirajana-el-hogar-de-la-navidad/">{copy.municipal}</a></p>
          </div>
        </section>
      </div>
    </main>
  );
}
