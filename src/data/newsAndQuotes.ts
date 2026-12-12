export interface CuratedNewsItem {
  id: string;
  title: string;
  summary: string;
  source: string;
  category: "Oficial" | "Plantel" | "Institucional" | "Juveniles";
  publishedAt: string;
  url: string;
  image: string;
}

export interface JournalistQuote {
  id: string;
  author: string;
  handle: string;
  platform: "X" | "Instagram" | "YouTube" | "Radio/TV";
  quote: string;
  date: string;
  sourceUrl: string;
  verifiedSource: boolean;
}

export const CURATED_NEWS: CuratedNewsItem[] = [
  {
    id: "n1",
    title: "Entrenamiento en Ezeiza con foco en la pelota parada y definición",
    summary:
      "El plantel trabajó en el Predio de Ezeiza pensando en el próximo compromiso en La Bombonera. Regresos importantes en el mediocampo.",
    source: "Sitio Oficial CABJ",
    category: "Oficial",
    publishedAt: "Hoy • 11:30 hs",
    url: "https://www.bocajuniors.com.ar",
    image: "/images/bombonera-noche.jpg",
  },
  {
    id: "n2",
    title: "La Reserva sigue firme en lo más alto y suma minutos de los pibes del club",
    summary:
      "Boca Predio sigue nutriendo a la Primera con juveniles que ya piden pista en el once titular.",
    source: "Boca Predio Oficial",
    category: "Juveniles",
    publishedAt: "Ayer • 18:15 hs",
    url: "https://www.bocajuniors.com.ar",
    image: "/images/hinchada-azul-oro.jpg",
  },
  {
    id: "n3",
    title: "Obras de puesta en valor en los alrededores del Templo y el Barrio",
    summary:
      "Mejoras en accesos, iluminación y espacios para socios en La Bombonera de cara a la próxima fecha.",
    source: "Fuente Aprobada • Prensa",
    category: "Institucional",
    publishedAt: "Hace 2 días",
    url: "https://www.bocajuniors.com.ar",
    image: "/images/barrio-la-boca.jpg",
  },
];

export const JOURNALIST_QUOTES: JournalistQuote[] = [
  {
    id: "q1",
    author: "Tato Aguilera",
    handle: "@Tato_Aguilera",
    platform: "X",
    quote:
      "El cuerpo técnico probó un mediocampo con mucha dinámica y tenencia. En La Bombonera la idea es salir a presionar alto desde el minuto cero.",
    date: "Hoy • 14:10",
    sourceUrl: "https://x.com",
    verifiedSource: true,
  },
  {
    id: "q2",
    author: "Augusto César",
    handle: "@Augustocesar22",
    platform: "Radio/TV",
    quote:
      "Boca recupera piezas clave para el domingo. El plantel sabe que de local no se puede regalar ni un centímetro.",
    date: "Hoy • 12:45",
    sourceUrl: "https://x.com",
    verifiedSource: true,
  },
  {
    id: "q3",
    author: "Cadena Xeneize",
    handle: "@CadenaXeneize",
    platform: "YouTube",
    quote:
      "La estadística marca una racha fuertísima en casa. Cuando La Bombonera empuja, el equipo responde con otra marcha.",
    date: "Ayer • 21:00",
    sourceUrl: "https://youtube.com",
    verifiedSource: true,
  },
  {
    id: "q4",
    author: "La Número 12",
    handle: "@lanumero12comar",
    platform: "Instagram",
    quote:
      "Se agotan las generales y plateas para el próximo partido. Otra fiesta asegurada en Brandsen 805.",
    date: "Ayer • 19:20",
    sourceUrl: "https://instagram.com",
    verifiedSource: true,
  },
];
