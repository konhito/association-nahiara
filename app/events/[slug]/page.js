import { readFile } from 'node:fs/promises';
import path from 'node:path';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { communityEvents } from '../../../lib/communityEvents.mjs';
import styles from '../events.module.css';

export function generateStaticParams(){return communityEvents.map(({slug})=>({slug}));}
export async function generateMetadata({params}){const {slug}=await params;const event=communityEvents.find(e=>e.slug===slug);return event ? {title:event.es,description:event.reportEs,alternates:{canonical:`https://asociacionnahiara.org/events/${slug}`}} : {};}
export default async function EventPage({params}){
  const {slug}=await params;
  const event=communityEvents.find(e=>e.slug===slug);
  if(!event) notFound();
  const gallery=event.galleryFolder ? JSON.parse(await readFile(path.join(process.cwd(),'public/events',event.galleryFolder,'sources.json'),'utf8')).map(item=>item.src) : event.gallery;
  return <main className={styles.page}><div className={styles.wrap}>
    <nav className={styles.nav} aria-label="Events navigation"><Link href="/">Nahiara · Inicio / Home</Link><Link href="/events">← Eventos / Events</Link></nav>
    <header className={styles.hero}><h1>{event.es}</h1><p lang="en">{event.title}</p><p><time dateTime={event.date}>{new Date(`${event.date}T12:00:00Z`).toLocaleDateString('es-ES',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'})}</time><br/>{event.location}</p></header>
    {event.cover && <figure><img className={styles.cover} src={event.cover} alt={event.es}/>{event.poster && <figcaption>Cartel del evento / Event poster</figcaption>}</figure>}
    <section className={styles.report} aria-label="Crónica / Report"><div lang="es"><h2>La jornada</h2><p>{event.reportEs}</p></div><div lang="en"><h2>The activity</h2><p>{event.report}</p></div></section>
    {event.collaborators && <section aria-labelledby="collaborators">
      <h2 id="collaborators">Entidades colaboradoras / Collaborating organisations</h2>
      <ul>{event.collaborators.map(({name, href}) => <li key={href}><a href={href} target="_blank" rel="noreferrer">{name} (Instagram)</a></li>)}</ul>
    </section>}
    {event.archive && <p className={styles.note}><Link href={event.archive}>Ver el archivo completo y los detalles originales / Full archive and original details →</Link></p>}
    <section><h2>{event.galleryFolder==='october-10-11-2026' ? 'Obras del 10 y 11 de octubre / Weekend artwork' : 'Galería / Gallery'}</h2>
      {gallery.length ? <div className={styles.gallery}>{gallery.map((src,i)=><figure key={src}><a href={src} target="_blank" rel="noreferrer" aria-label={`Abrir imagen / Open image ${i+1}`}><img src={src} alt={`${event.es} · ${i+1}`} loading="lazy"/></a><figcaption>{event.galleryFolder ? 'Obra / Artwork' : 'Imagen / Image'} {i+1}</figcaption></figure>)}</div> : <p className={styles.note}>Las fotografías y las obras de esta jornada se incorporarán cuando estén disponibles.<br/><span lang="en">Photographs and artworks from this activity will be added when available.</span></p>}
      {event.sourceFolder && <><p className={styles.note}>Pendientes: fotografías del puesto y de las exposiciones con pinzas.<br/><span lang="en">Booth and clothespin-display photographs are still to be added.</span></p><p><a href={event.sourceFolder} target="_blank" rel="noreferrer">Carpeta original de la Asociación / Association source folder</a></p></>}
    </section><p className={styles.note}><Link href="/events">Ver todos los eventos / Explore all events →</Link></p>
  </div></main>;
}
