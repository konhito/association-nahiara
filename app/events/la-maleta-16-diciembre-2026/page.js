import Link from 'next/link';
import { pageLocale, withPageLocale } from '../../../lib/pageLocale';
import styles from '../editorial-event.module.css';

const source = 'https://juancarlossaavedra.com/programa-la-maleta-del-16-de-diciembre-de-2026/';
const copy = {
  es: { back: 'Todos los eventos', eyebrow: 'Radio · Cultura · Entrevistas', title: 'La Maleta · 16 de diciembre de 2026', lede: 'El programa completo de Juan Carlos Saavedra en La Radio Canaria, con todas sus entrevistas y la participación de la Asociación Internacional para la Defensa de las Flores.', date: '16 de diciembre de 2026', guide: 'Programa completo', guideText: 'Guía por capítulos del audio original en español. La estructura y los textos de cada bloque permiten presentar el contenido en cualquiera de los idiomas del sitio.', listen: 'Escuchar el programa', legal: 'El reproductor oficial de iVoox puede no estar disponible en todos los países. Conservamos el enlace a la publicación original y la guía completa de contenidos.', source: 'Abrir la publicación original', images: 'Imágenes del programa' },
  en: { back: 'All events', eyebrow: 'Radio · Culture · Interviews', title: 'La Maleta · 16 December 2026', lede: 'The complete programme by Juan Carlos Saavedra on La Radio Canaria, including every interview and the participation of the International Association for the Defense of Flowers.', date: '16 December 2026', guide: 'Complete programme', guideText: 'A chapter guide to the original Spanish audio. Its structured sections and localized descriptions make the programme accessible across the site’s languages.', listen: 'Listen to the programme', legal: 'The official iVoox player may be unavailable in some countries. The original publication and complete content guide remain available here.', source: 'Open the original publication', images: 'Programme images' },
  de: { back: 'Alle Veranstaltungen', eyebrow: 'Radio · Kultur · Interviews', title: 'La Maleta · 16. Dezember 2026', lede: 'Die vollständige Sendung von Juan Carlos Saavedra auf La Radio Canaria mit allen Interviews und dem Beitrag der Internationalen Vereinigung zur Verteidigung der Blumen.', date: '16. Dezember 2026', guide: 'Vollständiges Programm', guideText: 'Kapitelübersicht zum spanischen Originalton mit lokalisierten Beschreibungen.', listen: 'Sendung anhören', legal: 'Der offizielle iVoox-Player ist möglicherweise nicht in allen Ländern verfügbar.', source: 'Originalbeitrag öffnen', images: 'Bilder der Sendung' },
};

const chapters = [
  ['01:44', 'Cristina Arribas', 'Postcard Natures: Artifices of the Tourist Postcard — with art historian Carmelo Vega, on the realities constructed by tourist postcards.'],
  ['15:20', 'Laura García Morales', 'Gran Canaria, Gateway to the Stars — the contribution of the Maspalomas Space Station to the space race.'],
  ['27:34', 'Matías González González', 'The work of the International Association for the Defense of Flowers Proveneya & Nahiara.'],
  ['37:41', 'Daniel Martín · Juan Alberto Crespo', 'A reflection from Daniel Martín, followed by the mystery of the “Iluminado de Candelaria.”'],
  ['50:49', 'La punta y el tacón', 'The programme closes with one of the songs most listened to in Canarian schools.'],
];
const images = [
  ['/events/la-maleta-2026-12-16/cristina-arribas.jpg', 'Cristina Arribas'],
  ['/events/la-maleta-2026-12-16/naturalezas-postales.png', 'Naturalezas Postales'],
  ['/events/la-maleta-2026-12-16/laura-garcia-morales.jpg', 'Laura García Morales'],
  ['/events/la-maleta-2026-12-16/matias-gonzalez.jpeg', 'Matías González González'],
  ['/events/la-maleta-2026-12-16/iluminado-candelaria.jpg', 'Iluminado de Candelaria'],
];

export const metadata = { title: 'La Maleta · 16 December 2026', description: 'Complete chapter guide and media for La Maleta on La Radio Canaria, including the International Association for the Defense of Flowers.', alternates: { canonical: 'https://asociacionnahiara.org/events/la-maleta-16-diciembre-2026' }, openGraph: { images: ['/events/la-maleta-2026-12-16/matias-gonzalez.jpeg'] } };

export default async function Page({ searchParams }) {
  const locale = await pageLocale(searchParams); const t = copy[locale] || copy.en; const link = (href) => withPageLocale(href, locale);
  return <main className={styles.page} lang={locale}>
    <header className={`${styles.hero} ${styles.botanicalHero}`}><div className={styles.heroInner}><Link className={styles.back} href={link('/events')}>← {t.back}</Link><p className={styles.eyebrow}>{t.eyebrow}</p><h1>{t.title}</h1><p className={styles.lede}>{t.lede}</p><div className={styles.facts}><span>{t.date}</span><span>La Radio Canaria</span><span>Juan Carlos Saavedra</span></div></div>
      <div className={styles.heroWave} aria-hidden="true"><svg viewBox="0 0 1440 120" preserveAspectRatio="none"><path d="M0,28 C170,88 290,114 450,90 C620,64 706,8 880,20 C1088,34 1192,108 1440,72 L1440,120 L0,120 Z" /></svg></div>
    </header>
    <div className={styles.main}>
      <section className={styles.section}><h2>{t.guide}</h2><p>{t.guideText}</p><div className={styles.programme}>{chapters.map(([time,name,text])=><article className={styles.chapter} key={time}><time>{time}</time><h3>{name}</h3><p>{text}</p></article>)}</div></section>
      <section className={styles.section}><h2>{t.listen}</h2><iframe className={styles.player} title="La Maleta — 16 December 2026" src="https://www.ivoox.com/player_ej_185452589_6_1.html?c1=1c1f2f" allow="autoplay" loading="lazy"/><p className={styles.note}>{t.legal}</p><a className={styles.source} href={source} target="_blank" rel="noreferrer">{t.source} ↗</a></section>
      <section className={styles.section}><h2>{t.images}</h2><div className={styles.gallery}>{images.map(([src,caption])=><figure key={src}><img src={src} alt={caption}/><figcaption>{caption}</figcaption></figure>)}</div></section>
    </div>
  </main>;
}

