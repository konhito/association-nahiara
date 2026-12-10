/* eslint-disable @next/next/no-img-element -- Static, pre-optimized event photographs. */
import Link from 'next/link';
import { Baskervville } from 'next/font/google';
import { communityEvents } from '../../../lib/communityEvents.mjs';

const display = Baskervville({ subsets: ['latin'], weight: '400' });
const slug = 'limpieza-dia-mundial-del-suelo-2026';
const event = communityEvents.find((entry) => entry.slug === slug);

export const metadata = {
  title: event.es,
  description: event.reportEs,
  alternates: { canonical: `https://www.asociacionnahiara.org/events/${slug}` },
  openGraph: { title: event.es, description: event.reportEs, images: [event.cover] },
};

const photoDetails = [
  [1400, 787, 'Participantes repartidos por el litoral de Pozo Izquierdo.', 'Participants spread out along the coast at Pozo Izquierdo.'],
  [1400, 1051, 'Participantes reunidos antes de recorrer el litoral.', 'Participants gather before heading out along the coast.'],
  [1400, 1051, 'El grupo recorre el camino junto a la zona de limpieza.', 'The group follows the road beside the cleanup area.'],
  [1051, 1400, 'Participantes en el terreno junto a un contenedor azul.', 'Participants in the field beside a blue container.'],
  [787, 1400, 'Bolsas reunidas junto a un edificio.', 'Bags gathered beside a building.'],
  [787, 1400, 'Fragmentos de plástico y cordeles recogidos durante la jornada.', 'Plastic fragments and pieces of cord collected during the cleanup.'],
  [1050, 1400, 'Un participante junto a un panel interpretativo de las salinas.', 'A participant beside an information panel at the saltworks.'],
  [1400, 787, 'Participantes reunidos en una sala durante la jornada.', 'Participants gather indoors during the event.'],
  [1400, 787, 'Vista de los estanques de las Salinas de Tenefé.', 'A view across the ponds at the Salinas de Tenefé saltworks.'],
  [1400, 787, 'Dos participantes junto a los estanques de las salinas.', 'Two participants beside the salt ponds.'],
  [1400, 787, 'Litoral rocoso bajo los aerogeneradores de Pozo Izquierdo.', 'Rocky coast below the wind turbines at Pozo Izquierdo.'],
];

export default function WorldSoilDayCleanupPage() {
  return (
    <main lang="es" className="bg-[#f5f1e8] text-[#13352d]">
      <article>
        <header className="bg-[#13352d] text-[#f5f1e8]">
          <div className="mx-auto max-w-6xl px-6 pb-14 pt-6 sm:px-10 md:pb-20">
            <nav className="flex flex-wrap justify-between gap-4 border-b border-[#d6b56d]/35 pb-5 text-sm" aria-label="Eventos / Events">
              <Link className="underline underline-offset-4" href="/events#activities">← Eventos / <span lang="en">Events</span></Link>
              <a className="underline underline-offset-4" href="#galeria">Galería / <span lang="en">Gallery</span></a>
            </nav>
            <p className="mt-10 text-sm font-semibold text-[#efd092]">
              <time dateTime={event.date}>5 de diciembre de 2026 / <span lang="en">5 December 2026</span></time>
              <span className="mt-2 block">{event.location}</span>
            </p>
            <h1 className={`${display.className} mt-4 max-w-4xl text-balance text-[clamp(2.75rem,7vw,5.5rem)] leading-none tracking-tight`}>{event.es}</h1>
            <p lang="en" className="mt-4 text-lg text-[#e4dcc9]">{event.title}</p>
          </div>
        </header>
        <div className="mx-auto max-w-6xl px-6 sm:px-10">
          <section aria-labelledby="jornada" className="border-b border-[#cbb787] py-9 md:py-12">
            <h2 id="jornada" className={`${display.className} text-4xl leading-tight md:text-5xl`}>La jornada</h2>
            <p lang="en" className="mt-2 text-[#355148]">The cleanup</p>
            <div className="mt-5 grid gap-5 leading-relaxed text-[#355148] md:grid-cols-2 md:gap-12">
              <p>El 5 de diciembre, la Asociación Proveneya &amp; Nahiara se unió a Fénix Canarias y Rebuscando para retirar plásticos, cordeles y otros residuos del litoral de Pozo Izquierdo y del entorno de las Salinas de Tenefé. La jornada conmemoró el Día Mundial del Suelo, que se celebra cada 5 de diciembre para dar a conocer el papel del suelo en los ecosistemas.</p>
              <p lang="en">On 5 December, the Proveneya &amp; Nahiara Association joined Fénix Canarias and Rebuscando to remove plastic, discarded cord and other litter from the coast at Pozo Izquierdo and around the Salinas de Tenefé. The cleanup marked World Soil Day, held every 5 December to raise awareness of the role soil plays in ecosystems.</p>
            </div>
            <p className="mt-6 font-semibold">Entidades colaboradoras / <span lang="en">Collaborating organisations</span></p>
            <ul className="mt-2 flex flex-wrap gap-x-6 gap-y-2">
              {event.collaborators.map(({ name, href }) => (
                <li key={href}><a className="underline underline-offset-4" href={href}>{name} (Instagram)</a></li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="salinas" className="border-b border-[#cbb787] py-9 md:py-12">
            <h2 id="salinas" className={`${display.className} text-4xl leading-tight md:text-5xl`}>Las salinas y su litoral</h2>
            <p lang="en" className="mt-2 text-[#355148]">The saltworks and the coast</p>
            <div className="mt-5 grid gap-5 leading-relaxed text-[#355148] md:grid-cols-2 md:gap-12">
              <div className="space-y-4">
                <p>Las Salinas de Tenefé se construyeron en el siglo XVIII. En sus estanques poco profundos, el sol y el viento favorecen la evaporación del agua de mar hasta que cristaliza la sal. En 2005, el Gobierno de Canarias declaró las salinas Bien de Interés Cultural en la categoría de Sitio Etnológico.</p>
                <p>En este litoral conviven el saladar, la roca volcánica y plantas adaptadas a la sal. Sus flores ofrecen alimento a los insectos polinizadores, y las zonas húmedas sirven de refugio a aves costeras. El viento y las mareas pueden llevar residuos de la orilla al mar y devolverlos a tierra. Retirarlos ayuda a cuidar ambos hábitats.</p>
              </div>
              <div lang="en" className="space-y-4">
                <p>The Salinas de Tenefé saltworks were built in the 18th century. In the shallow ponds, the sun and wind help evaporate seawater until the salt crystallises. In 2005, the Canary Islands government designated the saltworks an Asset of Cultural Interest in the Ethnological Site category.</p>
                <p>Salt marsh, volcanic rock and salt-tolerant vegetation meet along this coast. Their flowers feed pollinating insects, and wet areas provide shelter for coastal birds. Wind and tides can carry litter from shore to sea and back again. Removing it helps protect both habitats.</p>
              </div>
            </div>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold">
              <li><a className="underline underline-offset-4" href="https://www.gobiernodecanarias.org/boc/2005/097/006.html">Decreto de protección de las salinas / <span lang="en">Saltworks protection decree</span></a></li>
              <li><a className="underline underline-offset-4" href="https://www.fao.org/world-soil-day/es/">Día Mundial del Suelo / <span lang="en">World Soil Day (FAO)</span></a></li>
            </ul>
          </section>

          <section id="galeria" className="scroll-mt-24 py-9 md:py-12" aria-labelledby="galeria-heading">
            <h2 id="galeria-heading" className={`${display.className} text-4xl leading-tight md:text-5xl`}>Crónica en imágenes</h2>
            <p lang="en" className="mt-2 text-[#355148]">Photo chronicle</p>
            <ul role="list" className="mt-7 grid grid-cols-2 items-start gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4">
              {[event.cover, ...event.gallery].map((src, index) => {
                const [width, height, es, en] = photoDetails[index];
                return (
                  <li key={src} className={index === 0 ? 'col-span-full' : undefined}>
                    <figure>
                      <a className="block rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4" href={src}>
                        <img className="h-auto w-full rounded-lg" src={src} width={width} height={height} alt={es} loading={index === 0 ? 'eager' : 'lazy'} />
                      </a>
                      <figcaption className="mt-3 border-b border-[#cbb787]/65 pb-4 text-sm leading-snug">
                        <span className="block font-semibold">{es}</span>
                        <span lang="en" className="mt-1 block text-[#355148]">{en}</span>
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
