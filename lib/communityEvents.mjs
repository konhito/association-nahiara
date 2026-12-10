export const communityEvents = [
  { slug: 'draw-your-countrys-flower', date: '2026-04-11', title: 'Draw your country’s flower', es: 'Dibuja la flor de tu país', location: 'Vecindario, Gran Canaria', cover: '/Photographs and videos of the April 11 event/WhatsApp Image 2026-04-12 at 10.15.04 (2).jpeg', report: 'Families and children took part in a community drawing workshop celebrating the flowers of their countries.', reportEs: 'Familias y niños participaron en un taller de dibujo comunitario dedicado a las flores de sus países.', archive: '/evento-dibuja-flor', gallery: ['Dibujo 10.jpeg', 'Dibujo 11.jpeg', 'Dibujo 12.jpeg', 'Dibujo 13.jpeg', 'Dibujo 14.jpeg'].map(name => `/Dibujos Evento 11 de Abril, Drawings April 11/${name}`) },
  { slug: 'flower-and-pollinator', date: '2026-05-19', title: 'Draw your country’s flower and its pollinator', es: 'Dibuja la flor de tu país y su polinizador', location: 'Parque El Canario, Gran Canaria', cover: '/guardianes-flores-2026/poster.jpeg', poster: true, report: 'At Parque El Canario, participants drew flowers and their pollinators. The event archive brings together the workshop photographs and completed drawings.', reportEs: 'En el Parque El Canario, las personas participantes dibujaron flores y sus polinizadores. La crónica de la jornada reúne las fotografías del taller y los dibujos realizados.', archive: '/eventos/guardianes-de-las-flores-2026', gallery: Array.from({ length: 14 }, (_, i) => `/guardianes-flores-2026/photo-${String(i + 1).padStart(2, '0')}.jpeg`) },
  { slug: 'world-pollinators-day', date: '2026-06-21', title: 'World Pollinators Day · Association declaration', es: 'Día de los Polinizadores · Declaración de la Asociación', location: 'La Blanca, Gran Canaria', cover: '/events/dia-de-los-polinizadores-2026/photos/event-day-01.jpeg', report: 'The Association declared its Day of All Pollinators on 21 June. The gathering brought families together around flowers, pollinators and a collective mural.', reportEs: 'La Asociación declaró su Día de Todos los Polinizadores el 21 de junio. La jornada reunió a familias en torno a las flores, los polinizadores y un mural colectivo.', archive: '/eventos/dia-de-los-polinizadores-2026', gallery: Array.from({length:6},(_,i)=>`/events/dia-de-los-polinizadores-2026/photos/event-day-${String(i+1).padStart(2,'0')}.jpeg`) },
  { slug: 'solidarity-drawing-la-karpa', date: '2026-10-04', title: 'Solidarity drawing at Mercado del Coleccionismo', es: 'Dibujo solidario en el Mercado del Coleccionismo', location: 'La Karpa, Vecindario, Gran Canaria', cover: '/events/mercado-del-coleccionismo-2026/poster.jpeg', poster: true, report: 'The Association held a solidarity drawing activity at Mercado del Coleccionismo, raising funds for earthquake victims in Venezuela and Colombia. The gallery presents the completed artworks shared by the Association.', reportEs: 'La Asociación realizó una actividad de dibujo solidario en el Mercado del Coleccionismo para recaudar fondos para las víctimas de terremotos en Venezuela y Colombia. La galería recoge las láminas compartidas por la Asociación.', archive: '/eventos/mercado-del-coleccionismo-2026', sourceFolder: 'https://drive.google.com/drive/folders/1ZKcOOoBlzIuWPEsbQWt7YOE4yqE6hrZv', galleryFolder: 'october-04-2026' },
  { slug: 'santo-domingo-market', date: '2026-10-10', title: 'Second-hand clothing and flower market', es: 'Mercadillo de ropa de segunda mano y arreglos florales', location: 'Plaza de Santo Domingo, Vegueta, Las Palmas de Gran Canaria', cover: '/events/vegueta-weekend-2026/flower-market.jpeg', poster: true, report: 'The Association participated in the flea market at Plaza de Santo Domingo with second-hand clothing and floral arrangements. Artworks from the October 10–11 weekend are presented together; individual works have not been assigned to a specific day.', reportEs: 'La Asociación participó en el mercadillo de Plaza de Santo Domingo con ropa de segunda mano y arreglos florales. Las obras del fin de semana del 10 y 11 de octubre se presentan juntas, sin atribuir cada lámina a un día concreto.', archive: '/eventos/fin-de-semana-vegueta-2026#flower-market', sourceFolder: 'https://drive.google.com/drive/folders/1Rh7nmu4LzqWPJxQe4ep_43MUkdIO0MX2', galleryFolder: 'october-10-11-2026' },
  { slug: 'patas-por-vegueta', date: '2026-10-11', title: 'Patas por Vegueta', es: 'Patas por Vegueta', location: 'Plaza de Santo Domingo, Vegueta, Las Palmas de Gran Canaria', cover: '/events/vegueta-weekend-2026/de-patas-vegueta.png', poster: true, report: 'Drawing workshops brought flowers and animal protection together at Patas por Vegueta. The shared gallery contains artworks from October 10 and 11; the source folder does not separate the two days.', reportEs: 'Los talleres de dibujo unieron las flores y la protección animal en Patas por Vegueta. La galería compartida contiene obras del 10 y 11 de octubre; la carpeta original no separa ambos días.', archive: '/eventos/fin-de-semana-vegueta-2026#de-patas', sourceFolder: 'https://drive.google.com/drive/folders/1Rh7nmu4LzqWPJxQe4ep_43MUkdIO0MX2', galleryFolder: 'october-10-11-2026' },
  {
    slug: 'limpieza-dia-mundial-del-suelo-2026',
    dedicatedPage: true,
    date: '2026-12-05',
    title: 'World Soil Day coastal cleanup',
    es: 'Limpieza costera por el Día Mundial del Suelo',
    location: 'Pozo Izquierdo / Salinas de Tenefé, Santa Lucía de Tirajana, Gran Canaria',
    cover: '/events/limpieza-dia-mundial-del-suelo-2026/01.webp',
    report: 'On World Soil Day, the Association joined Fénix Canarias and Rebuscando to remove plastic and other waste from the coast around Pozo Izquierdo and the Salinas de Tenefé, an 18th-century saltworks protected as a site of cultural interest. Wind and tides carry litter across this coastline. Removing it helps protect coastal soils, native flowers and their pollinators, as well as marine life.',
    reportEs: 'Con motivo del Día Mundial del Suelo, la Asociación se unió a Fénix Canarias y Rebuscando para retirar plásticos y otros residuos del litoral de Pozo Izquierdo y del entorno de las Salinas de Tenefé, unas salinas del siglo XVIII declaradas Bien de Interés Cultural. El viento y las mareas arrastran residuos por esta costa. Retirarlos contribuye a proteger el suelo, las flores autóctonas y sus polinizadores, además de la vida marina.',
    collaborators: [
      { name: 'Fénix Canarias', href: 'https://www.instagram.com/fenixcanarias/' },
      { name: 'Rebuscando', href: 'https://www.instagram.com/re.buscando/' },
    ],
    gallery: Array.from({ length: 10 }, (_, i) => `/events/limpieza-dia-mundial-del-suelo-2026/${String(i + 2).padStart(2, '0')}.webp`),
  },
  {
    slug: 'dia-de-las-ciencias-canarias-2026',
    dedicatedPage: true,
    date: '2026-12-10',
    title: 'Science Day in the Canary Islands',
    es: 'Día de las Ciencias Canarias',
    location: 'Islas Canarias',
    cover: '/events/dia-de-las-ciencias-canarias-2026/costa-gran-canaria.webp',
    gallery: [],
  },
];

export const eventsLabels = { en: 'Events', es: 'Eventos', fr: 'Événements', de: 'Veranstaltungen', it: 'Eventi', zh: '活动' };
