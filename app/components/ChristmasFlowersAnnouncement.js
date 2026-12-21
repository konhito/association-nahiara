import Image from "next/image";
import Link from "next/link";
import { balosPath, getBalosCopy } from "../../lib/balosChristmas.mjs";

export const christmasPoster = "/events/flores-de-navidad/cartel-2026.webp";

export function ChristmasSchedule({ locale, copy }) {
  const date = new Intl.DateTimeFormat(locale, { dateStyle: 'full', timeZone: 'UTC' });
  const schedule = [['2026-12-18', copy.dayOne], ['2026-12-23', copy.dayTwo]];
  return (
    <div lang={locale} className="space-y-4 rounded-md border border-[#d6b56d]/50 p-5">
      <p>
        <a href="https://maps.app.goo.gl/TDce5hkLryivHvD16?g_st=awb" className="font-semibold decoration-[#d6b56d] underline-offset-4 underline">
          Plaza de Balos (Santa Lucía de Tirajana, Gran Canaria)
        </a>
      </p>
      {schedule.map(([day, label]) => <div key={day}>
        <h3 className="font-semibold"><time dateTime={day}>{date.format(new Date(day))}</time></h3>
        <p>{label}</p>
      </div>)}
      <p><Link className="font-semibold underline underline-offset-4" href={`${balosPath}?lang=${locale}`}>{getBalosCopy(locale).title} →</Link></p>
    </div>
  );
}

export default function ChristmasFlowersAnnouncement({ locale, content, schedule }) {
  return (
    <section
      lang={locale}
      aria-labelledby="flores-de-navidad-heading"
      className="bg-[#1a3a2f] px-5 pt-7 pb-12 text-[#fff9eb] sm:px-8 lg:pt-10 lg:pb-16"
    >
      <div className="mx-auto grid max-w-6xl items-start gap-x-12 gap-y-7 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <div className="lg:col-start-2 lg:row-start-1">
          <h2 id="flores-de-navidad-heading" className="font-serif text-3xl leading-tight text-balance sm:text-4xl xl:text-5xl">
            {content.title}
          </h2>
          <p className="mt-4 max-w-prose text-lg leading-relaxed text-pretty">
            {content.subtitle}
          </p>
        </div>

        <Image
          src={christmasPoster}
          alt={content.posterAlt}
          width={1414}
          height={2000}
          sizes="(min-width: 1024px) 440px, (min-width: 640px) 448px, calc(100vw - 40px)"
          className="mx-auto h-auto w-full max-w-md rounded-sm lg:col-start-1 lg:row-span-2 lg:row-start-1"
        />

        <div className="max-w-prose space-y-4 leading-relaxed lg:col-start-2 lg:row-start-2">
          <p>{content.intro}</p>
          <p>{content.exhibition}</p>
          <p>{content.tree}</p>
          <ChristmasSchedule locale={locale} copy={schedule} />

          <div className="rounded-md border border-[#f4d58c]/40 p-5">
            <h3 className="mb-3 font-serif text-xl">{content.summaryTitle}</h3>
            <dl className="space-y-3 text-sm">
              <div><dt className="font-semibold">{content.activityLabel}</dt><dd>{content.activity}</dd></div>
              <div><dt className="font-semibold">{content.organizerLabel}</dt><dd>{content.organizer}</dd></div>
              <div><dt className="font-semibold">{content.themesLabel}</dt><dd>{content.themes}</dd></div>
              <div><dt className="font-semibold">{content.accessLabel}</dt><dd>{content.access}</dd></div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
