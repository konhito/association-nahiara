import Image from "next/image";
import Link from "next/link";
import { Baskervville } from "next/font/google";
import { ArrowUpRight, FileText } from "lucide-react";
import Countdown from "./Countdown";

const display = Baskervville({ subsets: ["latin"], weight: "400" });
const assets = "/events/day-of-all-flowers";
const route = "/dia-de-todas-las-flores";
const title = "Día de Todas las Flores";
const description = "Manifiesto fundacional y cuenta regresiva para la proclamación del Día de Todas las Flores por la Asociación Proveneya & Nahiara en el solsticio de diciembre de 2026.";

export const metadata = {
  title,
  description,
  alternates: { canonical: route },
  openGraph: { title, description, images: [`${assets}/poster.webp`] },
};

export default function DayOfAllFlowersPage() {
  return (
    <main lang="es" className="bg-[#f5f1e8] text-[#13352d]">
      <Countdown />
      <section id="manifiesto" aria-labelledby="manifesto-title" className="mx-auto grid max-w-6xl scroll-mt-56 items-center gap-10 px-6 py-14 sm:px-10 md:grid-cols-[1.15fr_0.85fr] md:scroll-mt-40 lg:gap-20 lg:py-24">
        <div>
          <h2 id="manifesto-title" className={`${display.className} text-balance text-5xl leading-none tracking-tight lg:text-6xl`}>Manifiesto fundacional</h2>
          <p lang="en" className="mt-3 text-lg text-[#355148]">Founding Manifesto</p>
          <blockquote className="mt-7 border-y border-[#cbb787] py-5">
            <p className={`${display.className} text-pretty text-2xl italic leading-snug lg:text-3xl`}>«Hay un día en que la Tierra respira al completo.»</p>
            <p lang="en" className="mt-2 text-sm leading-relaxed text-[#355148]">“There is a day when the Earth breathes as a whole.”</p>
          </blockquote>
          <p className="mt-6 max-w-[55ch] leading-relaxed text-[#355148]">La Asociación Internacional en Defensa de las Flores Proveneya &amp; Nahiara dedica el solsticio de diciembre a todas las flores y a su papel en la vida de la Tierra.</p>
          <p lang="en" className="mt-3 max-w-[55ch] leading-relaxed text-[#355148]">The International Association in Defense of Flowers Proveneya &amp; Nahiara dedicates the December solstice to all flowers and their role in sustaining life on Earth.</p>
          <a className="mt-7 inline-flex min-h-12 items-center gap-3 rounded-full bg-[#13352d] px-5 py-3 text-sm font-semibold text-white hover:bg-[#285547] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#13352d]" href={`${assets}/manifesto.pdf`}>
            <FileText size={17} aria-hidden="true" className="shrink-0" />
            <span>Leer manifiesto / <span lang="en">Read manifesto</span></span>
            <ArrowUpRight size={16} aria-hidden="true" className="shrink-0" />
          </a>
          <p className="mt-2 text-sm text-[#355148]">PDF · Español / <span lang="en">English</span></p>
        </div>
        <figure className="mx-auto w-full max-w-md">
          <div className="rounded-xl border border-[#cbb787] bg-[#ebe2cd] p-2 sm:p-3">
            <Image
              src={`${assets}/poster.webp`}
              width={1264}
              height={1264}
              sizes="(min-width: 768px) 40vw, (min-width: 500px) 448px, 100vw"
              className="h-auto w-full rounded-md"
              alt="Cartel del Día de Todas las Flores: la Tierra en el solsticio, rodeada de flores y animales polinizadores."
            />
          </div>
          <figcaption className="mt-3 text-center text-sm text-[#355148]">Cartel oficial / <span lang="en">Official poster</span></figcaption>
        </figure>
      </section>
      <section className="bg-[#13352d] text-[#f5f1e8]" aria-labelledby="solstices-title">
        <div className="mx-auto max-w-6xl px-6 py-12 sm:px-10 lg:py-16">
          <h2 id="solstices-title" className={`${display.className} text-balance text-4xl leading-tight lg:text-5xl`}>Dos solsticios, dos celebraciones</h2>
          <p lang="en" className="mt-2 text-[#e4dcc9]">Two solstices, two celebrations</p>
          <div className="mt-8 grid divide-y divide-[#d6b56d]/35 border-y border-[#d6b56d]/35 sm:grid-cols-2 sm:divide-x sm:divide-y-0">
            <div className="py-5 sm:pr-6">
              <p className="text-sm font-medium text-[#efd092]">21 de junio / <span lang="en">21 June</span></p>
              <Link href="/dia-de-todos-los-polinizadores" className="mt-2 inline-flex items-center gap-2 text-lg font-semibold underline decoration-[#d6b56d]/65 underline-offset-4 hover:text-[#efd092]">
                Día de Todos los Polinizadores <ArrowUpRight size={17} aria-hidden="true" className="shrink-0" />
              </Link>
              <p lang="en" className="mt-1 text-sm text-[#e4dcc9]">Day of All Pollinators</p>
            </div>
            <div className="py-5 sm:pl-6">
              <p className="text-sm font-medium text-[#efd092]">21 de diciembre / <span lang="en">21 December</span></p>
              <p className="mt-2 text-lg font-semibold">Día de Todas las Flores</p>
              <p lang="en" className="mt-1 text-sm text-[#e4dcc9]">Day of All Flowers</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
