export type ThemeId = "azul-noche" | "claro-bostero" | "oro-bombonera";

export interface ThemeOption {
  id: ThemeId;
  label: string;
  description: string;
  swatchPrimary: string;
  swatchSecondary: string;
}

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: "azul-noche",
    label: "Azul Noche",
    description: "Azul profundo de La Bombonera con oro vibrante",
    swatchPrimary: "#030d1d",
    swatchSecondary: "#f3b200",
  },
  {
    id: "claro-bostero",
    label: "Día de Cancha",
    description: "Fondo claro luminoso con detalles azul y oro",
    swatchPrimary: "#f1f5f9",
    swatchSecondary: "#003b7a",
  },
  {
    id: "oro-bombonera",
    label: "Oro Bombonera",
    description: "Contraste nocturno con acentos dorados intensos",
    swatchPrimary: "#090c14",
    swatchSecondary: "#ffd147",
  },
];

export type ModuleKey =
  | "countdown"
  | "news"
  | "quotes"
  | "fixture"
  | "squad"
  | "stats"
  | "history"
  | "idols"
  | "audio_quotes"
  | "music"
  | "wallpapers"
  | "ai_assistant"
  | "polls"
  | "fan_ranking"
  | "prode"
  | "support";

export interface AppModule {
  key: ModuleKey;
  title: string;
  subtitle: string;
  category: "Actualidad" | "Identidad" | "Comunidad";
  tier: "free" | "freemium" | "pro";
  defaultEnabled: boolean;
  href: string;
  image: string;
  badge?: string;
}

export const MODULES: AppModule[] = [
  {
    key: "countdown",
    title: "Próximo Partido",
    subtitle: "Cuenta regresiva en vivo, estadio, árbitro y transmisión",
    category: "Actualidad",
    tier: "free",
    defaultEnabled: true,
    href: "#modulo-countdown",
    image: "/images/bombonera-noche.jpg",
    badge: "En vivo",
  },
  {
    key: "news",
    title: "Noticias Filtradas",
    subtitle: "Solo medios oficiales y fuentes aprobadas, sin humo ni clickbait",
    category: "Actualidad",
    tier: "free",
    defaultEnabled: true,
    href: "#modulo-news",
    image: "/images/hinchada-azul-oro.jpg",
    badge: "Curado",
  },
  {
    key: "quotes",
    title: "Panel de Citas",
    subtitle: "Textuales de periodistas e influencers del mundo Boca con fuente",
    category: "Actualidad",
    tier: "free",
    defaultEnabled: true,
    href: "#modulo-quotes",
    image: "/images/bombonera-noche.jpg",
  },
  {
    key: "fixture",
    title: "Fixture & Resultados",
    subtitle: "Calendario completo de Liga, Copa Argentina y copas internacionales",
    category: "Actualidad",
    tier: "free",
    defaultEnabled: true,
    href: "#modulo-fixture",
    image: "/images/hinchada-azul-oro.jpg",
  },
  {
    key: "squad",
    title: "Plantel de Primera",
    subtitle: "Arqueros, defensores, volantes y delanteros con dorsales y estado",
    category: "Actualidad",
    tier: "free",
    defaultEnabled: true,
    href: "#modulo-squad",
    image: "/images/bombonera-noche.jpg",
  },
  {
    key: "stats",
    title: "Estadísticas & Palmarés",
    subtitle: "Copas locales e internacionales, goleadores y DTs más ganadores",
    category: "Identidad",
    tier: "freemium",
    defaultEnabled: true,
    href: "#modulo-stats",
    image: "/images/hinchada-azul-oro.jpg",
    badge: "Filtros Pro",
  },
  {
    key: "history",
    title: "Historia & La Boca",
    subtitle: "El club desde 1905, el barrio y los secretos de La Bombonera",
    category: "Identidad",
    tier: "free",
    defaultEnabled: true,
    href: "#modulo-history",
    image: "/images/barrio-la-boca.jpg",
  },
  {
    key: "idols",
    title: "Máximos Ídolos",
    subtitle: "Riquelme, Palermo, Maradona, Bianchi y las leyendas eternas",
    category: "Identidad",
    tier: "free",
    defaultEnabled: true,
    href: "#modulo-idols",
    image: "/images/hinchada-azul-oro.jpg",
  },
  {
    key: "audio_quotes",
    title: "Voces Eternas (Audio)",
    subtitle: "Frases célebres de Maradona, Bianchi, Basile e ídolos para escuchar",
    category: "Identidad",
    tier: "free",
    defaultEnabled: true,
    href: "#modulo-audio-quotes",
    image: "/images/bombonera-noche.jpg",
    badge: "Nuevo",
  },
  {
    key: "music",
    title: "Música & La 12",
    subtitle: "Canciones de cancha, letras y bandas para la previa del partido",
    category: "Identidad",
    tier: "free",
    defaultEnabled: true,
    href: "#modulo-music",
    image: "/images/hinchada-azul-oro.jpg",
  },
  {
    key: "wallpapers",
    title: "Fondos de Pantalla",
    subtitle: "Galería descargable de La Bombonera, el barrio y mística azul y oro",
    category: "Identidad",
    tier: "free",
    defaultEnabled: true,
    href: "#modulo-wallpapers",
    image: "/images/barrio-la-boca.jpg",
    badge: "HD",
  },
  {
    key: "ai_assistant",
    title: "Asistente IA Bostero",
    subtitle: "Preguntale sobre historia, datos del club o cómo sumarte al proyecto",
    category: "Comunidad",
    tier: "freemium",
    defaultEnabled: true,
    href: "#modulo-ai",
    image: "/images/bombonera-noche.jpg",
    badge: "IA",
  },
  {
    key: "polls",
    title: "Encuesta Bostera",
    subtitle: "Encuestas en vivo para toda la mitad más uno (soporta múltiples activas)",
    category: "Comunidad",
    tier: "free",
    defaultEnabled: true,
    href: "#modulo-polls",
    image: "/images/hinchada-azul-oro.jpg",
  },
  {
    key: "fan_ranking",
    title: "Ranking de la Gente",
    subtitle: "Podio histórico votado por la comunidad entre ídolos y DTs",
    category: "Comunidad",
    tier: "free",
    defaultEnabled: false,
    href: "#modulo-polls",
    image: "/images/bombonera-noche.jpg",
  },
  {
    key: "prode",
    title: "Prode Xeneize",
    subtitle: "Juego de pronósticos por puntos (sin apuestas) para suscriptores",
    category: "Comunidad",
    tier: "pro",
    defaultEnabled: false,
    href: "#modulo-polls",
    image: "/images/hinchada-azul-oro.jpg",
  },
  {
    key: "support",
    title: "Sumate a la Comunidad",
    subtitle: "Suscripción anual o donación voluntaria para sostener la plataforma",
    category: "Comunidad",
    tier: "free",
    defaultEnabled: true,
    href: "#modulo-support",
    image: "/images/hinchada-azul-oro.jpg",
  },
];

export const BOCA_CHICANAS: string[] = [
  "El único grande de verdad: 0 descensos en toda la historia.",
  "El verdadero Rey de Copas: vitrinas llenas y mística intacta.",
  "La mitad más uno: donde juega Boca, juega de local.",
  "1905 — Sin manchas, sin ascensos por decreto, siempre en Primera.",
  "Las estrellas del escudo no se compran ni se olvidan.",
  "Un templo que no tiembla: late.",
];

export const DEFAULT_SOCIAL_LINKS = {
  instagram: "https://www.instagram.com/bocadesprolija/",
  x: "https://x.com/BocaDesprolija",
  email: "bocamedesprolija@gmail.com",
};

export const MANIFESTO_DATA = {
  projectName: "Boca me desprolija",
  tagline: "Información precisa, mística bostera y cero humo.",
  authorName: "Maxi",
  paragraphs: [
    "Soy Maxi, hincha fanático de Boca desde la cuna (eso se lo debo a mi viejo), desde Posadas, Misiones. Pensando en todo lo que me gustaría tener a mano todos los días para seguir mi pasión —noticias sin humo, citas reales, estadísticas claras, historia, música de cancha y la cuenta regresiva para volver a vernos— decidí crear este proyecto independiente.",
    "\"Boca me desprolija\" nace a pulmón para juntar en un solo lugar la información precisa del club con la chispa, el folclore y el orgullo de ser del único grande.",
    "El acceso al sitio es gratuito para toda la mitad más uno. Si en algún momento querés dar una mano para que el proyecto siga creciendo de forma independiente y sume cada vez más herramientas para la comunidad bostera en Argentina y el mundo, siempre tenés la opción de colaborar.",
  ],
  annualPriceArs: "$18.000 ARS / año",
  annualPriceUsd: "USD $15 / año",
};
