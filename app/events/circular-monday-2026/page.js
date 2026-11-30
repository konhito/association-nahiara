/* eslint-disable @next/next/no-img-element -- Static, pre-optimized event photographs. */
import Link from 'next/link';
import styles from '../events.module.css';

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
    <main className={styles.page}>
      <article className={styles.wrap}>
        <nav className={styles.nav} aria-label="Eventos / Events">
          <Link href="/events">← Eventos / Events</Link>
          <Link href="/alianzas-academicas-e-institucionales">Alianzas / Partnerships</Link>
        </nav>
        <header className={styles.hero}>
          <h1>{title}</h1>
          <p lang="en">Circular Monday in Gran Canaria</p>
          <p><time dateTime="2026-11-23">23 noviembre 2026 / 23 November 2026</time> · El Invernadero</p>
        </header>
        <section className={styles.report} aria-label="Crónica / Event report">
          <div lang="es">
            <p>La Asociación Nahiara, representada por su presidenta, Norma Elizabeth Yanes Álvarez, y su equipo, participó en la segunda edición de Circular Monday. La jornada reunió a empresas, administraciones y profesionales para compartir propuestas de reutilización de materiales, reducción de residuos y consumo responsable en Canarias.</p>
          </div>
          <div lang="en">
            <p>The Nahiara Association, represented by its president, Norma Elizabeth Yanes Álvarez, and its team, took part in the second edition of Circular Monday. Businesses, public institutions and professionals shared ways to reuse materials, reduce waste and encourage responsible consumption in the Canary Islands.</p>
          </div>
        </section>
        <section aria-labelledby="circular-gallery">
          <h2 id="circular-gallery">Galería / Photo chronicle</h2>
          <ol role="list" className={styles.gallery}>
            {captions.map(([es, en], index) => {
              const src = `${folder}/${String(index + 1).padStart(2, '0')}.webp`;
              return (
                <li key={src}>
                  <figure>
                    <a href={src} aria-label={`Abrir foto / Open photo ${index + 1}`}>
                      <img src={src} alt={es} loading="lazy" />
                    </a>
                    <figcaption><span lang="es">{es}</span><br /><span lang="en">{en}</span></figcaption>
                  </figure>
                </li>
              );
            })}
            <li className="col-span-full bg-[#e3e8df] p-5 md:p-8">
              <figure className="grid gap-6 md:grid-cols-2 md:items-center">
                <a href={`${folder}/10.webp`} aria-label="Abrir foto / Open photo 10">
                  <img src={`${folder}/10.webp`} alt="Miguel Ángel Morcuende Hurtado con el libro de Nahiara y el juego de cartas sobre la mesa." loading="lazy" style={{ height: 'auto', maxHeight: 720 }} />
                </a>
                <figcaption>
                  <h3 className="font-serif text-2xl font-semibold">Encuentro con Miguel Ángel Morcuende Hurtado</h3>
                  <div lang="es" className="mt-3 space-y-3">
                    <p><strong>Director general del Medio Natural de la Consejería de Transición Ecológica y Energía del Gobierno de Canarias</strong> (antes Dirección General de Espacios Naturales y Biodiversidad).</p>
                    <p>Al cierre de la jornada, Morcuende, acompañado por una integrante de su equipo, examinó el libro <cite>Nahiara y los Guardianes de las Flores</cite> y el juego educativo de cartas trilingüe de la Asociación. El encuentro abrió una vía de diálogo con la dirección general responsable de los espacios naturales protegidos y la conservación de la biodiversidad autóctona, ámbitos vinculados a nuestra labor educativa sobre las flores y los polinizadores.</p>
                  </div>
                  <div lang="en" className="mt-5 space-y-3">
                    <p><strong>Director-General for the Natural Environment, Regional Ministry for Ecological Transition and Energy, Government of the Canary Islands</strong> (formerly the Directorate-General for Natural Spaces and Biodiversity).</p>
                    <p>At the close of the event, Morcuende and a member of his team reviewed the Association’s book <cite>Nahiara and the Guardians of the Flowers</cite> and its trilingual educational card game. The meeting opened a dialogue with the office responsible for protected natural areas and native biodiversity conservation, work that connects directly with our educational mission around flowers and pollinators.</p>
                  </div>
                </figcaption>
              </figure>
            </li>
          </ol>
        </section>
        <p className={styles.note}>
          <a className="underline" href="https://www3.gobiernodecanarias.org/noticias/la-segunda-edicion-del-circular-monday-conecta-al-ecosistema-de-economia-circular-de-canarias/">Crónica oficial / Official event report</a>
          {' · '}
          <a className="underline" href="https://www.gobiernodecanarias.org/organigrama/ficha-altos-cargos/?ou=42162">Ficha institucional / Official role</a>
        </p>
      </article>
    </main>
  );
}
