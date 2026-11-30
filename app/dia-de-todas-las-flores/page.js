import Image from "next/image";
import Link from "next/link";
import Countdown from "./Countdown";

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
      <section id="manifiesto" aria-labelledby="manifesto-title" className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-12 sm:px-10 md:grid-cols-2 md:gap-14">
        <div>
          <h2 id="manifesto-title" className="font-serif text-3xl sm:text-4xl">Manifiesto fundacional</h2>
          <p lang="en" className="mt-2 font-serif text-2xl">Founding Manifesto</p>
          <a className="mt-6 inline-flex min-h-11 items-center bg-[#13352d] px-4 py-2 font-semibold text-white hover:bg-[#285547]" href={`${assets}/manifesto.pdf`}>
            Manifiesto bilingüe / <span lang="en" className="ml-1">Bilingual manifesto (PDF)</span>
          </a>
        </div>
        <Image
          src={`${assets}/poster.webp`}
          width={1264}
          height={1264}
          sizes="(min-width: 768px) 50vw, 100vw"
          className="h-auto w-full"
          alt="Cartel del Día de Todas las Flores: la Tierra en el solsticio, rodeada de flores y animales polinizadores."
        />
      </section>
      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-12 sm:px-10 md:grid-cols-2 md:gap-14 lg:py-16" aria-label="Los dos solsticios / The two solstices">
        <div>
          <h2 className="font-serif text-3xl">Dos solsticios, dos celebraciones</h2>
          <p className="mt-4 max-w-[65ch] leading-relaxed">La Asociación Internacional en Defensa de las Flores Proveneya &amp; Nahiara dedica el solsticio de diciembre a todas las flores y a su papel en la vida de la Tierra. La proclamación acompaña al Día de Todos los Polinizadores del 21 de junio.</p>
          <Link className="mt-4 inline-block font-semibold underline underline-offset-4" href="/dia-de-todos-los-polinizadores">Día de Todos los Polinizadores →</Link>
        </div>
        <div lang="en">
          <h2 className="font-serif text-3xl">Two solstices, two celebrations</h2>
          <p className="mt-4 max-w-[65ch] leading-relaxed">The International Association in Defense of Flowers Proveneya &amp; Nahiara dedicates the December solstice to all flowers and their role in sustaining life on Earth. The proclamation complements the Day of All Pollinators on June 21.</p>
          <Link className="mt-4 inline-block font-semibold underline underline-offset-4" href="/dia-de-todos-los-polinizadores">Day of All Pollinators →</Link>
        </div>
      </section>
    </main>
  );
}
