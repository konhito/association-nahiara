import Link from 'next/link';
import { communityEvents } from '../../lib/communityEvents.mjs';
import { christmasPoster } from '../components/ChristmasFlowersAnnouncement';
import styles from './events.module.css';

const dedicatedEventPages = [
  { href: '/events/flores-de-navidad', es: 'Las Flores de la Navidad en el Mundo', en: 'Christmas Flowers Around the World', location: 'Plaza de Balos · 18 y 23 diciembre / December 2026', image: christmasPoster, poster: true },
  { href: '/dia-de-todas-las-flores', es: 'Día de Todas las Flores', en: 'Day of All Flowers', location: '21 diciembre / December 2026', image: '/events/day-of-all-flowers/poster.webp', poster: true },
  { href: '/events/circular-monday-2026', es: 'Circular Monday en Gran Canaria', en: 'Circular Monday in Gran Canaria', location: 'Gran Canaria · 23 noviembre 2026', image: '/events/circular-monday-2026/01.webp' },
  { href: '/alianzas-academicas-e-institucionales/foro-canario-cambio-climatico-2026/cronica', es: 'Foro Canario de Cambio Climático', en: 'Canary Islands Climate Change Forum', location: 'Telde · 4–5 noviembre 2026', image: '/events/foro-canario-2026/gallery/panel.webp' },
  { href: '/eventos/frankfurt-buchmesse-2025', es: 'Feria del Libro de Frankfurt', en: 'Frankfurt Book Fair', location: 'Frankfurt · 2025', image: '/Frankfurt 2025/WhatsApp Image 2026-04-26 at 14.52.38 (3).jpeg' },
  { href: '/eventos/estambul-istanbul-book-fair-2025', es: 'Feria del Libro de Estambul', en: 'Istanbul Book Fair', location: 'Estambul · 2025', image: '/Estambul 2025/WhatsApp Image 2026-04-26 at 16.36.51 10.jpeg' },
  { href: '/eventos/leo-xiv-gran-canaria', es: 'Encuentro con León XIV', en: 'Meeting with Leo XIV', location: 'Gran Canaria', image: '/leo-xiv-thumbnail.jpg' },
  { href: '/sant-jordi-2026', es: 'Sant Jordi 2026', en: 'Sant Jordi 2026', location: 'Barcelona · 2026', image: '/santjordi-pics/WhatsApp Image 2026-04-24 at 12.00.21 AM.jpeg' },
  { href: '/galeria-dibujos', es: 'Galería global de dibujos', en: 'Global drawing gallery', location: 'Comunidad internacional', image: '/Dibujos Evento 11 de Abril, Drawings April 11/Dibujo 3.jpeg' },
];

export const metadata = { title: 'Eventos y talleres | Events & Workshops', description: 'Seis jornadas comunitarias de Asociación Nahiara: flores, polinizadores, arte y solidaridad en Gran Canaria.', alternates: { canonical: 'https://asociacionnahiara.org/events' } };

export default function EventsPage() {
  return <main className={styles.page}><div className={styles.wrap}>
    <nav className={styles.nav} aria-label="Events navigation"><Link href="/">Nahiara · Inicio / Home</Link><a href="#activities">Ver actividades / View activities</a></nav>
    <header className={styles.hero}><h1>Eventos y talleres</h1><p lang="en">Events & Workshops</p><p>Arte, flores y comunidad en Gran Canaria. Seis encuentros para conocer nuestra actividad sobre el terreno.</p><p lang="en">Explore six community activities bringing families together through flowers, pollinators, drawing and solidarity.</p></header>
    <div id="activities" className={styles.grid}>{communityEvents.map(event=><Link className={styles.card} key={event.slug} href={event.archive || `/events/${event.slug}`}>
      {event.cover ? <img className={`${styles.image} ${event.poster ? styles.poster : ''}`} src={event.cover} alt={event.poster ? `Cartel / Poster: ${event.es}` : event.es} loading="lazy"/> : <div className={styles.missing}>Fotografías pendientes<br/>Photographs to follow</div>}
      <time dateTime={event.date}>{new Date(`${event.date}T12:00:00Z`).toLocaleDateString('es-ES',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'})}</time>
      <h2>{event.es}<span lang="en">{event.title}</span></h2><p>{event.location}</p>{event.poster && <small>Cartel del evento / Event poster</small>}<span className={styles.cta}>Crónica y galería / Report & gallery →</span>
    </Link>)}</div>
    <section className="mt-16" aria-labelledby="dedicated-events-heading">
      <h2 id="dedicated-events-heading">Páginas de eventos / Dedicated event pages</h2>
      <div className={styles.grid}>{dedicatedEventPages.map(event=><Link className={styles.card} key={event.href} href={event.href}>
        {event.image ? <img className={`${styles.image} ${event.poster ? styles.poster : ''}`} src={event.image} alt={`${event.es} / ${event.en}`} loading="lazy"/> : <div className={styles.missing}>{event.es}<br/><span lang="en">{event.en}</span></div>}
        <h2>{event.es}<span lang="en">{event.en}</span></h2>
        <p>{event.location}</p>
        <span className={styles.cta}>Abrir página / Open page →</span>
      </Link>)}</div>
    </section>
    <p className={styles.note}>Crónica del foro / Forum report: <Link href="/alianzas-academicas-e-institucionales/foro-canario-cambio-climatico-2026/cronica">I Foro Canario de Cambio Climático · 4–5 noviembre 2026</Link></p>
  </div></main>;
}
