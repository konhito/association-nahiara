import Link from 'next/link';
import { communityEvents } from '../../lib/communityEvents.mjs';
import styles from './events.module.css';

const dedicatedEventPages = [
  { href: '/evento-dibuja-flor', es: 'Dibuja la flor de tu país', en: 'Draw your country’s flower', location: 'Vecindario, Gran Canaria' },
  { href: '/eventos/guardianes-de-las-flores-2026', es: 'Nahiara y los Guardianes de las Flores', en: 'Nahiara and the Guardians of the Flowers', location: 'Parque El Canario · 19 de mayo de 2026' },
  { href: '/eventos/dia-de-los-polinizadores-2026', es: 'Día de Todos los Polinizadores', en: 'Day of All Pollinators', location: 'La Blanca · 21 de junio de 2026' },
  { href: '/eventos/mercado-del-coleccionismo-2026', es: 'Mercado del Coleccionismo', en: 'Collectors’ Market', location: 'La Karpa, Vecindario · 4 de octubre de 2026' },
  { href: '/eventos/fin-de-semana-vegueta-2026', es: 'Fin de semana en Vegueta', en: 'Vegueta Weekend', location: 'Plaza de Santo Domingo · 10–11 de octubre de 2026' },
  { href: '/eventos/frankfurt-buchmesse-2025', es: 'Feria del Libro de Frankfurt', en: 'Frankfurt Book Fair', location: 'Frankfurt · 2025' },
  { href: '/eventos/estambul-istanbul-book-fair-2025', es: 'Feria del Libro de Estambul', en: 'Istanbul Book Fair', location: 'Estambul · 2025' },
  { href: '/eventos/leo-xiv-gran-canaria', es: 'Encuentro con León XIV', en: 'Meeting with Leo XIV', location: 'Gran Canaria' },
  { href: '/sant-jordi-2026', es: 'Sant Jordi 2026', en: 'Sant Jordi 2026', location: 'Barcelona · 2026' },
];

export const metadata = { title: 'Eventos y talleres | Events & Workshops', description: 'Seis jornadas comunitarias de Asociación Nahiara: flores, polinizadores, arte y solidaridad en Gran Canaria.', alternates: { canonical: 'https://asociacionnahiara.org/events' } };

export default function EventsPage() {
  return <main className={styles.page}><div className={styles.wrap}>
    <nav className={styles.nav} aria-label="Events navigation"><Link href="/">Nahiara · Inicio / Home</Link><a href="#activities">Ver actividades / View activities</a></nav>
    <header className={styles.hero}><h1>Eventos y talleres</h1><p lang="en">Events & Workshops</p><p>Arte, flores y comunidad en Gran Canaria. Seis encuentros para conocer nuestra actividad sobre el terreno.</p><p lang="en">Explore six community activities bringing families together through flowers, pollinators, drawing and solidarity.</p></header>
    <div id="activities" className={styles.grid}>{communityEvents.map(event=><Link className={styles.card} key={event.slug} href={`/events/${event.slug}`}>
      {event.cover ? <img className={`${styles.image} ${event.poster ? styles.poster : ''}`} src={event.cover} alt={event.poster ? `Cartel / Poster: ${event.es}` : event.es} loading="lazy"/> : <div className={styles.missing}>Fotografías pendientes<br/>Photographs to follow</div>}
      <time dateTime={event.date}>{new Date(`${event.date}T12:00:00Z`).toLocaleDateString('es-ES',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'})}</time>
      <h2>{event.es}<span lang="en">{event.title}</span></h2><p>{event.location}</p>{event.poster && <small>Cartel del evento / Event poster</small>}<span className={styles.cta}>Crónica y galería / Report & gallery →</span>
    </Link>)}</div>
    <section className="mt-16" aria-labelledby="dedicated-events-heading">
      <h2 id="dedicated-events-heading">Páginas de eventos / Dedicated event pages</h2>
      <div className={styles.grid}>{dedicatedEventPages.map(event=><Link className={styles.card} key={event.href} href={event.href}>
        <div className={styles.missing}>{event.es}<br/><span lang="en">{event.en}</span></div>
        <p>{event.location}</p>
        <span className={styles.cta}>Abrir página / Open page →</span>
      </Link>)}</div>
    </section>
    <p className={styles.note}>Próxima participación / Coming next: <Link href="/alianzas-academicas-e-institucionales/foro-canario-cambio-climatico-2026">I Foro Canario de Cambio Climático · 4 noviembre 2026</Link></p>
  </div></main>;
}
