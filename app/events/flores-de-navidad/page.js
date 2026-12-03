import Image from "next/image";
import Link from "next/link";
import { Baskervville } from "next/font/google";
import spanish from "../../../messages/es.json";
import { ChristmasSchedule, christmasPoster } from "../../components/ChristmasFlowersAnnouncement";

const displayFont = Baskervville({ subsets: ["latin"], weight: "400", display: "swap" });
const title = "Las Flores de la Navidad en el Mundo y sus Guardianes Polinizadores";
const description = "Exposición botánica y Árbol Botánico Iluminado en Plaza de Balos, el 18 y el 23 de diciembre de 2026.";

export const metadata = {
  title: title + " | Asociación Nahiara",
  description,
  alternates: { canonical: "https://www.asociacionnahiara.org/events/flores-de-navidad" },
  openGraph: { title, description, images: [christmasPoster] },
};

export default function ChristmasFlowersEventPage() {
  return (
    <main lang="es" className="bg-[#f5f1e8] text-[#13352d]">
      <header className="bg-[#13352d] text-[#fbf8f0]">
        <div className="mx-auto max-w-6xl px-6 pb-8 pt-6 sm:px-10 md:pb-12">
          <nav aria-label="Eventos" className="border-b border-[#d6b56d]/35 pb-5 text-sm">
            <Link href="/events" className="underline underline-offset-4">← Eventos y talleres</Link>
          </nav>
          <div className="grid items-center gap-8 pt-8 lg:grid-cols-[1.3fr_1fr] lg:gap-14 lg:pt-12">
            <div>
              <p className="font-semibold text-[#efd092]">18 y 23 de diciembre de 2026 · Plaza de Balos</p>
              <h1 className={displayFont.className + " mt-4 text-balance text-[clamp(2.25rem,5vw,4.75rem)] leading-[1.08] tracking-tight"}>
                {title}
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-[#e4dcc9]">
                Una exposición de 25 láminas botánicas de cinco continentes, un taller familiar y el encendido de El Árbol Botánico Iluminado.
              </p>
              <a href="#programa" className="mt-6 inline-block font-semibold text-[#efd092] underline underline-offset-4">
                Ver horarios y ubicación
              </a>
            </div>
            <Image
              src={christmasPoster}
              alt={spanish.christmasFlowers.posterAlt}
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
          <h2 id="programa-heading" className={displayFont.className + " mb-5 text-3xl sm:text-4xl"}>Programa en Plaza de Balos</h2>
          <ChristmasSchedule />
        </section>
        <section aria-labelledby="exposicion-heading" className="grid gap-8 pt-10 md:grid-cols-2 md:gap-12">
          <div className="space-y-4 leading-relaxed">
            <h2 id="exposicion-heading" className={displayFont.className + " text-3xl"}>Las flores y sus polinizadores</h2>
            <p>Las láminas, inspiradas en el naturalismo clásico, recorren las tradiciones del solsticio y muestran la relación de las plantas con aves, abejas, mariposas y polillas.</p>
            <p>Cuando un animal visita una flor para buscar néctar o polen, puede llevarse granos adheridos al cuerpo. Al visitar otra flor de la misma especie, puede depositarlos y contribuir a que la planta produzca semillas.</p>
            <p><a className="underline underline-offset-4" href="https://www.fs.usda.gov/managing-land/wildflowers/pollinators/what-is-pollination">Cómo funciona la polinización (Servicio Forestal de EE. UU., en inglés)</a></p>
          </div>
          <div className="space-y-4 leading-relaxed">
            <h2 className={displayFont.className + " text-3xl"}>El Árbol Botánico Iluminado</h2>
            <p>{spanish.christmasFlowers.tree}</p>
            <p><Link className="underline underline-offset-4" href="/arbol-botanico-iluminado?lang=es">Explorar el Árbol Botánico Iluminado en línea</Link></p>
            <p><a className="underline underline-offset-4" href="https://www.santaluciagc.com/santa-lucia-de-tirajana-el-hogar-de-la-navidad/">Consultar también la programación navideña del municipio</a></p>
          </div>
        </section>
      </div>
    </main>
  );
}
