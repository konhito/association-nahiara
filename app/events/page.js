import Link from 'next/link';
import { communityEvents } from '../../lib/communityEvents.mjs';
import styles from './events.module.css';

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
    <p className={styles.note}>Próxima participación / Coming next: <Link href="/alianzas-academicas-e-institucionales/foro-canario-cambio-climatico-2026">I Foro Canario de Cambio Climático · 4 noviembre 2026</Link></p>
  </div></main>;
}
