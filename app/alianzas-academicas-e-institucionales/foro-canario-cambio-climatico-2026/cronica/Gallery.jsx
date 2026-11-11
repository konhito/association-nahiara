"use client";
import { useRef, useState } from "react";

const groups = [
  ["El foro y sus participantes", [["stage", "Presentación en el escenario del foro"], ["panel", "Mesa redonda en el escenario del foro"], ["presentation", "Ponencia ante el público"], ["audience", "Asistentes siguiendo una presentación"], ["team", "Participantes junto al equipo técnico"], ["conversation", "Conversación entre participantes del foro"], ["climate-panel", "Panel sobre cambio climático"], ["water-panel", "Presentación sobre el ciclo del agua"]]],
  ["Proyectos y carteles", [["compost", "Cartel Compostar en comunidad"], ["poster-tour", "Participantes junto a un cartel del foro"], ["suelo-fest", "Cartel del proyecto Suelo Fest"], ["marine", "Participantes junto a un cartel sobre el medio marino"], ["green-tech", "Cartel Green Tech ULPGC"], ["project", "Participantes junto a un cartel de proyecto"], ["climate-project", "Participantes junto a un cartel de proyecto"], ["educational-poster-1", "Cartel Dibuja la Flor de Tu País"], ["educational-poster-2", "Cartel Mesa de Guardianes"], ["educational-poster-3", "Cartel La Voz de los Jóvenes de Europa"], ["educational-poster-4", "Cartel El Código SAN de Tu Origen"], ["educational-poster-5", "Cartel ¿De Qué País Soy?"], ["educational-poster-6", "Cartel Dibuja Tu Polinizador"]]],
  ["Educación y participación", [["workshop", "Participantes en la mesa pedagógica"], ["materials", "Materiales educativos de la asociación sobre una mesa"], ["learning-game", "Juego y materiales didácticos sobre la mesa"], ["drawings", "Exposición de dibujos de flores"], ["activity", "Participante en una actividad alrededor de la mesa"]]],
  ["Flores y polinizadores", [["venue-flower", "Flores en primer plano junto al espacio del foro"], ["pollinator", "Flor morada de cerca en el jardín"], ["flower-closeup", "Flor morada entre la vegetación"], ["garden-venue", "Vista del jardín y el público del foro"]]],
];
const base = "/events/foro-canario-2026/gallery/";
export default function Gallery() {
  const dialog = useRef(null);
  const [selected, setSelected] = useState(null);
  function open(photo) { setSelected(photo); dialog.current.showModal(); }
  return <section className="mt-20" aria-labelledby="gallery-title">
    <h2 id="gallery-title" className="font-serif text-4xl">Galería del foro</h2>
    <p className="mt-3 max-w-2xl text-base leading-7 text-[#355148]">Un recorrido por las jornadas, los proyectos y las actividades de la asociación. Selecciona una imagen para ampliarla.</p>
    {groups.map(([title, photos]) => {
      const eventPhotos = photos.filter(([file]) => !file.startsWith("educational-poster-"));
      const posters = photos.filter(([file]) => file.startsWith("educational-poster-"));
      const grid = (items, poster = false) => <div className={`mt-6 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3`}>
        {items.map(([file, alt]) => <figure key={file}>
          <button type="button" onClick={() => open([file, alt])} aria-label={`Ampliar: ${alt}`} className="block w-full overflow-hidden rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0f5b48]">
            <picture><source srcSet={`${base}${file}.webp`} type="image/webp" /><img src={`${base}${file}.jpg`} alt={alt} loading="lazy" className={poster ? "aspect-[3/4] w-full bg-[#eae4d7] object-contain" : "aspect-[4/3] w-full object-cover"} /></picture>
          </button>
          <figcaption className="mt-3 text-sm leading-6 text-[#355148]">{alt}</figcaption>
        </figure>)}
      </div>;
      return <section key={title} className="mt-14 border-t border-[#d6c7a1] pt-8">
        <h3 className="font-serif text-3xl">{title}</h3>
        {grid(eventPhotos)}
        {posters.length > 0 && <div className="mt-12"><h4 className="text-xl font-semibold">Carteles educativos de la asociación</h4><p className="mt-2 text-sm leading-6 text-[#355148]">Abre cada cartel para verlo completo.</p>{grid(posters, true)}</div>}
      </section>;
    })}
    <dialog ref={dialog} onClick={e => { if (e.target === e.currentTarget) e.currentTarget.close(); }} className="m-auto max-h-[95vh] max-w-[95vw] rounded-xl bg-[#102a23] p-4 text-white backdrop:bg-black/80"><div className="flex justify-end"><button type="button" onClick={() => dialog.current.close()} className="px-3 py-2 font-semibold underline focus-visible:outline-2 focus-visible:outline-white">Cerrar ×</button></div>{selected && <figure><picture><source srcSet={`${base}${selected[0]}.webp`} type="image/webp" /><img src={`${base}${selected[0]}.jpg`} alt={selected[1]} className="max-h-[75vh] max-w-full object-contain" /></picture><figcaption className="mt-3">{selected[1]} · <a href={`${base}${selected[0]}.jpg`} target="_blank" rel="noreferrer" className="underline">Abrir imagen completa</a></figcaption></figure>}</dialog>
  </section>;
}
