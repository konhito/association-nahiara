import styles from './events.module.css';

const copy = {
  es: [
    'PRÓXIMOS EVENTOS 2027',
    '🦖🌸 LA CÁPSULA DEL TIEMPO',
    'Expedición científica y taller ambiental',
    '280 millones de años sosteniendo la vida en la Tierra. Mucho antes de los dinosaurios, ya había guardianes cuidando de las primeras flores.',
    'Descubre a los primeros guardianes de las flores: reliquias fósiles, taller creativo y un compromiso con el futuro.',
    '⏳ PRÓXIMAMENTE — muy pronto anunciaremos fecha y lugar.',
  ],
  en: [
    'UPCOMING EVENTS 2027',
    '🦖🌸 THE TIME CAPSULE',
    'Scientific expedition and environmental workshop',
    '280 million years sustaining life on Earth. Long before the dinosaurs, guardians were already caring for the first flowers.',
    'Discover the first guardians of the flowers: fossil relics, a creative workshop and a commitment to the future.',
    '⏳ COMING SOON — date and venue to be announced very soon.',
  ],
  de: [
    'KOMMENDE VERANSTALTUNGEN 2027',
    '🦖🌸 DIE ZEITKAPSEL',
    'Wissenschaftliche Expedition und Umwelt-Workshop',
    '280 Millionen Jahre Leben auf der Erde. Lange vor den Dinosauriern hüteten bereits Wächter die ersten Blumen.',
    'Entdecke die ersten Wächter der Blumen: fossile Relikte, ein kreativer Workshop und ein Versprechen an die Zukunft.',
    '⏳ DEMNÄCHST — Datum und Ort geben wir sehr bald bekannt.',
  ],
};


const additional = {
  en: [
    ['POLLINATORS IN THE ICE AGE', 'Flowers and pollinators that survived the ice.', 'Pollination did not stop: it took refuge.', 'COMING SOON'],
    ['POLLINATORS IN THE EOCENE ERA', 'The forest that kept its pollinators in amber.', 'Some 36 million years ago, they can already be seen working together, with pollen stuck to their bodies.', 'COMING SOON'],
  ],
  es: [
    ['LOS POLINIZADORES EN LA ERA DE LA GLACIACIÓN', 'Flores y polinizadores que sobrevivieron al hielo.', 'La polinización no se detuvo: se refugió.', 'PRÓXIMAMENTE'],
    ['LOS POLINIZADORES EN LA ERA DEL EOCENO', 'El bosque que guardó a sus polinizadores en ámbar.', 'Hace unos 36 millones de años ya se les puede ver trabajando juntos, con el polen pegado al cuerpo.', 'PRÓXIMAMENTE'],
  ],
  de: [
    ['BESTÄUBER IN DER EISZEIT', 'Blumen und Bestäuber, die das Eis überlebten.', 'Die Bestäubung hörte nicht auf: Sie fand Zuflucht.', 'DEMNÄCHST'],
    ['BESTÄUBER IM EOZÄN', 'Der Wald, der seine Bestäuber in Bernstein bewahrte.', 'Vor rund 36 Millionen Jahren sieht man sie bereits gemeinsam arbeiten, mit Pollen an ihren Körpern.', 'DEMNÄCHST'],
  ],
};

export default function EventShowcase({ locale }) {
  const language = Object.hasOwn(copy, locale) ? locale : 'en';
  const [heading, ...capsule] = copy[language];
  const events = [capsule, ...additional[language]];
  return (
    <section id="upcoming-events-2027" className={styles.upcoming} lang={language} aria-labelledby="upcoming-events-heading">
      <h2 id="upcoming-events-heading">{heading}</h2>
      <div className={styles.promos}>
        {['time-capsule', 'ice-age', 'eocene'].map((slug, i) => {
          const [title, ...lines] = events[i];
          const base = '/events/' + slug;
          return <article key={slug} className={styles.upcomingEvent}>
            <video controls playsInline preload="none" width="960" height="540" poster={base + '/poster.webp'} aria-label={title} src={base + '/promo.mp4'} />
            <h3>{title}</h3>
            {lines.map((line, j) => <p key={line}>{j === lines.length - 1 || !j ? <strong>{line}</strong> : line}</p>)}
          </article>;
        })}
      </div>
    </section>
  );
}
