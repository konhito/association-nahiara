import Link from "next/link";
import Gallery from "./Gallery";

export const metadata = {
  title: { absolute: "Crónica: I Foro Canario de Cambio Climático | Asociación Proveneya & Nahiara" },
  description: "Crónica de la participación de la Asociación Proveneya & Nahiara en el I Foro Canario de Cambio Climático.",
  openGraph: { title: "Crónica: I Foro Canario de Cambio Climático | Asociación Proveneya & Nahiara", images: [{ url: "/events/foro-canario-2026/gallery/stage.jpg", alt: "Escenario del I Foro Canario de Cambio Climático" }] },
};

const paragraphs = [
  "Tras concluir dos intensas jornadas de trabajo, aprendizaje y diálogo en la Finca La Suerte Grande (4 y 5 de noviembre de 2026), desde la Asociación Internacional en Defensa de las Flores Proveneya & Nahiara queremos expresar nuestro más sincero y profundo agradecimiento a la organización del I Foro Canario de Cambio Climático, así como a la gerencia y al equipo de las instalaciones de la Finca La Suerte Grande por su generosa acogida y atenciones.",
  "De manera muy especial, deseamos manifestar nuestro agradecimiento a las autoridades y responsables que hicieron posible este encuentro y que nos brindaron su escucha y cercanía en el terreno: al Sr. D. Mariano H. Zapata, Consejero de Transición Ecológica y Energía del Gobierno de Canarias; a la Sra. Dña. Julieta Schallenberg Rodríguez, Viceconsejera de Transición Ecológica, Lucha contra el Cambio Climático y Energía; al Sr. D. Iván González, Director General de Infraestructuras y Equipamientos de la Consejería de Educación, y a su equipo técnico de trabajo presente en el diálogo sobre la dimensión educativa del cambio climático; y de forma prioritaria, al equipo humano de Oficinas Verdes de Canarias, cuyo respaldo, profesionalidad y acompañamiento constante hicieron posible nuestra presencia en este espacio insular.",
  "Haber participado activamente en este foro nos ha dejado valiosas certezas que reafirman el rumbo de nuestra entidad:",
  "- La paradoja de la naturaleza viva frente al debate global: Mientras en los auditorios y carpas se sucedían los debates, las ponencias técnicas y las complejas tablas de descarbonización, en los setos del recinto y a escasos metros de los micrófonos, una pequeña abeja solitaria continuaba libando en una flor de Ruellia, trabajando sin descanso. He aquí la gran paradoja de la vida: los seres humanos organizamos cumbres para planificar cómo mitigar el daño ya hecho, mientras los polinizadores trabajan las veinticuatro horas del día, los 365 días del año, sosteniendo en silencio los ecosistemas y la base biológica de la que depende cualquier modelo económico o tecnológico. Esta coincidencia temporal adquiere una dimensión mayor al coincidir exactamente estas jornadas (5 y 6 de noviembre) con la celebración en Roma de la Conferencia Mundial sobre los Polinizadores de la FAO, recordando al planeta entero que la seguridad alimentaria y la estabilidad climática nacen en el trabajo silencioso de estos seres vivos.",
  "- La lección del clima en tiempo real: Minutos después de exponerse en el atril cómo la atmósfera actual genera fenómenos repentinos y concentrados, una densa nube sobre Telde descargó una tromba de agua torrencial que obligó a reorganizar de inmediato la logística y los espacios al aire libre. La naturaleza demostró, de forma palpable e instantánea, que el cambio climático no es una gráfica lejana a treinta años, sino un presente riguroso que no espera y que exige capacidad de adaptación en el suelo que pisamos.",
  "- El vacío en el relevo generacional: Durante las dinámicas de nuestra estación pedagógica, compartimos una conversación con un menor de 11 años que, al acercarse a los materiales, nos reconoció con total naturalidad que no sabía qué era un polinizador ni en qué consiste la polinización. Esta vivencia resume con absoluta claridad por qué estamos aquí: los adultos podemos debatir extensamente sobre gigavatios, combustibles sostenibles y huellas de carbono, pero si las nuevas generaciones no comprenden la fotosíntesis, el ciclo de una flor y la labor biológica que produce el aire y los alimentos, ninguna transición ecológica será duradera en el tiempo.",
  "- El valor de sembrar con el ejemplo: Comprobar cómo tanto los jóvenes como los propios adultos y miembros del equipo técnico se sentaron alrededor de nuestra mesa para descubrir nuestra herramienta pedagógica y juego de cartas didáctico, nos ratifica en que el asombro y la pedagogía STEAM son el camino más directo para reconectar a la sociedad con su entorno natural.",
  "La Asociación Internacional en Defensa de las Flores Proveneya & Nahiara mantiene su convicción firme y serena: el verdadero principio del cambio radica en la educación viva, en el aprendizaje directo y en el cuidado de la tierra desde la infancia. Con nuestros dossiers y propuestas entregadas en mano a los responsables públicos, reiteramos nuestra plena disposición y apertura para seguir colaborando estrechamente con las administraciones en la naturalización de espacios educativos, la creación de corredores de polinizadores y la divulgación científica comunitaria.",
  "Todo a su tiempo. El futuro no se espera: se siembra, se cuida y se defiende en el presente."
];
export default function CronicaPage() {
  return <main lang="es" className="min-h-screen bg-[#f5f1e8] text-[#13352d]">
    <article className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-20">
      <Link href="/alianzas-academicas-e-institucionales/foro-canario-cambio-climatico-2026" className="font-semibold underline underline-offset-4">← Volver al foro</Link>
      <header className="mt-10 max-w-4xl"><p className="font-semibold text-[#0f5b48]">4 y 5 de noviembre de 2026 · Finca La Suerte Grande</p><h1 className="mt-4 text-balance font-serif text-4xl leading-tight md:text-6xl">Crónica: I Foro Canario de Cambio Climático</h1></header>
      <div className="mt-10 max-w-3xl space-y-6 text-lg leading-8 text-[#244038]">
        {paragraphs.slice(0, 3).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        <ul className="space-y-6 pl-6 marker:text-[#0f5b48] list-disc">{paragraphs.slice(3, 7).map((paragraph) => {
          const [heading, ...rest] = paragraph.slice(2).split(": ");
          return <li key={heading}><strong className="text-[#13352d]">{heading}:</strong> {rest.join(": ")}</li>;
        })}</ul>
        {paragraphs.slice(7).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </div>
      <p className="mt-10"><a href="https://www.instagram.com/reel/DffczlptNAl/" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#0f5b48] underline underline-offset-4">Ver el reel del foro en Instagram ↗</a></p>
      <Gallery />
    </article>
  </main>;
}
