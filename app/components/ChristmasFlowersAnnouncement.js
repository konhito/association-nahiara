import Image from "next/image";

export default function ChristmasFlowersAnnouncement() {
  return (
    <section
      lang="es"
      aria-labelledby="flores-de-navidad-heading"
      className="bg-[#1a3a2f] px-5 pt-[calc(var(--header-banner-offset)+6rem)] pb-12 text-[#fff9eb] sm:px-8 lg:pb-16"
    >
      <div className="mx-auto grid max-w-6xl items-start gap-x-12 gap-y-7 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <div className="lg:col-start-2 lg:row-start-1">
          <p className="mb-3 font-semibold text-[#f4d58c]">Próximamente</p>
          <h2 id="flores-de-navidad-heading" className="font-serif text-3xl leading-tight text-balance sm:text-4xl xl:text-5xl">
            Las flores de la Navidad en el mundo y el Árbol Botánico Iluminado
          </h2>
          <p className="mt-4 max-w-prose text-lg leading-relaxed text-pretty">
            Una experiencia cultural, botánica y comunitaria para celebrar el solsticio y la biodiversidad del planeta.
          </p>
        </div>

        <Image
          src="/events/flores-de-navidad/cartel.webp"
          alt="Cartel oficial de Las flores de la Navidad en el mundo y sus guardianes polinizadores. Flores, aves e insectos rodean un globo terráqueo."
          width={1414}
          height={2000}
          sizes="(min-width: 1024px) 440px, (min-width: 640px) 448px, calc(100vw - 40px)"
          loading="eager"
          className="mx-auto h-auto w-full max-w-md rounded-sm lg:col-start-1 lg:row-span-2 lg:row-start-1"
        />

        <div className="max-w-prose space-y-4 leading-relaxed lg:col-start-2 lg:row-start-2">
          <p>
            La Asociación Internacional en Defensa de las Flores (Proveneya &amp; Nahiara) ha creado una iniciativa cultural participativa que reúne el arte, la tradición botánica y la conciencia ambiental durante el invierno.
          </p>
          <p>
            Bajo el título «Las flores de la Navidad en el mundo y sus guardianes polinizadores», presentaremos 25 láminas de los cinco continentes, inspiradas en el naturalismo clásico. El recorrido muestra cómo la vida vegetal florece y perdura en todo el planeta, incluso mientras el hemisferio norte descansa bajo el frío. La exposición destaca el papel esencial de las aves, las abejas, las mariposas y las polillas en la continuidad de la vida.
          </p>
          <p>
            En el centro de la exposición estará el «Árbol Botánico Iluminado», una instalación escultórica realizada con luz cálida y materiales de alta calidad. Como punto de encuentro, invita a escolares y familias a llenar sus ramas de color y naturaleza mediante actividades comunitarias de dibujo botánico.
          </p>
          <p className="text-[#f4d58c]">
            Anunciaremos pronto las entidades colaboradoras, el calendario de apertura y el programa de talleres para familias.
          </p>

          <div className="rounded-md border border-[#f4d58c]/40 p-5">
            <h3 className="mb-3 font-serif text-xl">Datos de la exposición</h3>
            <dl className="space-y-3 text-sm">
              <div><dt className="font-semibold">Tipo de actividad</dt><dd>Exposición cultural e iniciativa de participación comunitaria.</dd></div>
              <div><dt className="font-semibold">Organización</dt><dd>Asociación Internacional en Defensa de las Flores (Proveneya &amp; Nahiara).</dd></div>
              <div><dt className="font-semibold">Temas</dt><dd>Botánica del solsticio, coevolución y polinizadores, arte clásico y participación ciudadana.</dd></div>
              <div><dt className="font-semibold">Acceso y programa</dt><dd>Entrada gratuita y actividades para familias. Fechas y lugar por confirmar.</dd></div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
