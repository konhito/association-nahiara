/* eslint-disable @next/next/no-img-element -- Static, pre-optimized event photographs. */
import Link from 'next/link';
import { Baskervville } from 'next/font/google';

const display = Baskervville({ subsets: ['latin'], weight: '400' });

const folder = '/events/circular-monday-2026';
const title = 'Circular Monday en Gran Canaria';
const description = 'Crónica de la participación de la Asociación Nahiara en la segunda edición de Circular Monday, con diez fotografías y un encuentro con Miguel Ángel Morcuende Hurtado.';

export const metadata = {
  title,
  description,
  alternates: { canonical: 'https://www.asociacionnahiara.org/events/circular-monday-2026' },
  openGraph: { title, description, images: [`${folder}/01.webp`] },
};

const captions = [
  ['Representación de la Asociación Nahiara junto a su presidenta, Norma Elizabeth Yanes Álvarez.', 'The Nahiara Association delegation with its president, Norma Elizabeth Yanes Álvarez.'],
  ['Apertura de la jornada por Mariano H. Zapata, consejero de Transición Ecológica y Energía.', 'Opening remarks by Mariano H. Zapata, Regional Minister for Ecological Transition and Energy.'],
  ['Presentación sobre economía circular en Canarias.', 'Presentation on the circular economy in the Canary Islands.'],
  ['Presentación de iniciativas durante la jornada.', 'A presentation showcasing initiatives at the event.'],
  ['Inicio de la mesa de debate sobre los retos de la economía circular.', 'Opening of a panel on circular economy challenges.'],
  ['Intervención durante la mesa de debate.', 'A speaker addresses the panel.'],
  ['Intercambio de experiencias durante el debate.', 'Panelists share their experiences.'],
  ['Presentación de una iniciativa de aprovechamiento de residuos.', 'A presentation on putting waste to use.'],
  ['Intervención de cierre de la segunda edición de Circular Monday.', 'Closing remarks at the second edition of Circular Monday.'],
];

export default function CircularMondayPage() {
  return (
    <main lang="es" className="bg-[#f5f1e8] text-[#13352d]">
      <article>
        <header className="bg-[#13352d] text-[#f5f1e8]">
          <div className="mx-auto max-w-6xl px-6 pb-14 pt-6 sm:px-10 md:pb-20">
            <nav className="flex flex-wrap justify-between gap-4 border-b border-[#d6b56d]/35 pb-5 text-sm" aria-label="Eventos / Events">
              <Link className="underline underline-offset-4" href="/events">← Eventos / <span lang="en">Events</span></Link>
              <Link className="underline underline-offset-4" href="/alianzas-academicas-e-institucionales">Alianzas / <span lang="en">Partnerships</span></Link>
            </nav>
            <p className="mt-10 text-sm font-semibold text-[#efd092]"><time dateTime="2026-11-23">23 noviembre 2026 / <span lang="en">23 November 2026</span></time> · El Invernadero</p>
            <h1 className={`${display.className} mt-4 max-w-4xl text-balance text-[clamp(2.75rem,7vw,5.5rem)] leading-none tracking-tight`}>{title}</h1>
            <p lang="en" className="mt-4 text-lg text-[#e4dcc9]">Circular Monday in Gran Canaria</p>
          </div>
        </header>
        <div className="mx-auto max-w-6xl px-6 sm:px-10">
          <section className="grid gap-5 border-b border-[#cbb787] py-9 leading-relaxed text-[#355148] md:grid-cols-2 md:gap-12 md:py-12" aria-label="Crónica / Event report">
            <div lang="es">
              <p>La Asociación Nahiara, representada por su presidenta, Norma Elizabeth Yanes Álvarez, y su equipo, participó en la segunda edición de Circular Monday. La jornada reunió a empresas, administraciones y profesionales para compartir propuestas de reutilización de materiales, reducción de residuos y consumo responsable en Canarias.</p>
            </div>
            <div lang="en">
              <p>The Nahiara Association, represented by its president, Norma Elizabeth Yanes Álvarez, and its team, took part in the second edition of Circular Monday. Businesses, public institutions and professionals shared ways to reuse materials, reduce waste and encourage responsible consumption in the Canary Islands.</p>
            </div>
          </section>
          <section className="pt-9 md:pt-12" aria-labelledby="circular-gallery">
            <h2 id="circular-gallery" className={`${display.className} text-4xl leading-tight md:text-5xl`}>Crónica en imágenes</h2>
            <p lang="en" className="mt-2 text-[#355148]">Photo chronicle</p>
            <ol role="list" className="mt-7 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4">
              {captions.map(([es, en], index) => {
                const src = `${folder}/${String(index + 1).padStart(2, '0')}.webp`;
                return (
                  <li key={src} className={index === 0 ? 'col-span-full' : undefined}>
                    <figure>
                      <a className="block rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4" href={src} aria-label={`Abrir foto / Open photo ${index + 1}`}>
                        <img className="h-auto w-full rounded-lg" src={src} width={index === 0 ? 1599 : 899} height={index === 0 ? 899 : 1599} alt={es} loading={index === 0 ? 'eager' : 'lazy'} />
                      </a>
                      <figcaption className="mt-3 border-b border-[#cbb787]/65 pb-4 text-sm leading-snug">
                        <span className="block font-semibold">{es}</span>
                        <span lang="en" className="mt-1 block text-[#355148]">{en}</span>
                      </figcaption>
                    </figure>
                  </li>
                );
              })}
              <li className="col-span-full mt-3 rounded-xl bg-[#13352d] p-5 text-[#f5f1e8] sm:p-8 lg:p-10">
                <figure className="grid gap-7 md:grid-cols-[0.8fr_1.2fr] md:items-center lg:gap-12">
                  <a className="mx-auto block w-full max-w-sm rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4" href={`${folder}/10.webp`} aria-label="Abrir foto / Open photo 10">
                    <img className="h-auto w-full rounded-lg" width={900} height={1600} src={`${folder}/10.webp`} alt="Miguel Ángel Morcuende Hurtado con el libro de Nahiara y el juego de cartas sobre la mesa." loading="lazy" />
                  </a>
                  <figcaption>
                    <h3 className={`${display.className} text-balance text-3xl leading-tight text-[#efd092] lg:text-4xl`}>Encuentro con Miguel Ángel Morcuende Hurtado</h3>
                    <div lang="es" className="mt-4 space-y-3 leading-relaxed">
                      <p><strong>Director general del Medio Natural de la Consejería de Transición Ecológica y Energía del Gobierno de Canarias</strong> (antes Dirección General de Espacios Naturales y Biodiversidad).</p>
                      <p>Al cierre de la jornada, Morcuende, acompañado por una integrante de su equipo, examinó el libro <cite>Nahiara y los Guardianes de las Flores</cite> y el juego educativo de cartas trilingüe de la Asociación. El encuentro abrió una vía de diálogo con la dirección general responsable de los espacios naturales protegidos y la conservación de la biodiversidad autóctona, ámbitos vinculados a nuestra labor educativa sobre las flores y los polinizadores.</p>
                    </div>
                    <div lang="en" className="mt-5 space-y-3 border-t border-[#d6b56d]/35 pt-5 leading-relaxed text-[#e4dcc9]">
                      <p><strong>Director-General for the Natural Environment, Regional Ministry for Ecological Transition and Energy, Government of the Canary Islands</strong> (formerly the Directorate-General for Natural Spaces and Biodiversity).</p>
                      <p>At the close of the event, Morcuende and a member of his team reviewed the Association’s book <cite>Nahiara and the Guardians of the Flowers</cite> and its trilingual educational card game. The meeting opened a dialogue with the office responsible for protected natural areas and native biodiversity conservation, work that connects directly with our educational mission around flowers and pollinators.</p>
                    </div>
                  </figcaption>
                </figure>
              </li>
            </ol>
          </section>
          <p className="flex flex-wrap gap-x-6 gap-y-3 py-8 text-sm font-semibold underline-offset-4">
            <a className="underline" href="https://www3.gobiernodecanarias.org/noticias/la-segunda-edicion-del-circular-monday-conecta-al-ecosistema-de-economia-circular-de-canarias/">Crónica oficial / Official event report</a>
            <a className="underline" href="https://www.gobiernodecanarias.org/organigrama/ficha-altos-cargos/?ou=42162">Ficha institucional / Official role</a>
          </p>
        </div>
      </article>
    </main>
  );
}
