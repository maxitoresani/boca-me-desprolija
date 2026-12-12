export interface HistoryChapter {
  id: "club" | "barrio" | "bombonera";
  title: string;
  subtitle: string;
  image: string;
  body: string[];
  keyFact: string;
}

export interface IdolProfile {
  id: string;
  name: string;
  nickname: string;
  years: string;
  titles: string;
  quote: string;
  description: string;
  image: string;
  imageCredit: string;
}

export interface AudioQuoteItem {
  id: string;
  speaker: string;
  role: string;
  title: string;
  transcript: string;
  duration: string;
  audioUrl?: string;
  youtubeUrl?: string;
  sourceNote: string;
  approved: boolean;
}

export interface SongItem {
  id: string;
  title: string;
  artist: string;
  type: "La 12" | "Banda / Rock";
  lyricsPreview: string;
  audioUrl?: string;
  youtubeId: string;
}

export const HISTORY_CHAPTERS: HistoryChapter[] = [
  {
    id: "club",
    title: "El Club — Desde 1905 hasta la Gloria Eterna",
    subtitle: "De un banco de Plaza Solís a conquistar el mundo",
    image: "/images/hinchada-azul-oro.jpg",
    keyFact: "Único club argentino que jamás descendió en toda su historia (1905 – presente).",
    body: [
      "El 3 de abril de 1905, cinco jóvenes hijos de inmigrantes genoveses —Esteban Baglietto, Alfredo Scarpatti, Santiago Sana y los hermanos Juan y Teodoro Farenga— se reunieron en Plaza Solís para fundar el Club Atlético Boca Juniors. Empezaron jugando en potreros del barrio y cosiendo camisetas a mano con la ilusión de representar a la gente trabajadora del puerto.",
      "En 1907, tras buscar colores definitivos, Juan Brichetto —trabajador del puente del puerto— propuso adoptar los colores del primer barco que pasara por el Riachuelo. El buque sueco 'Drottning Sophia' selló para siempre el azul y oro como bandera de identidad popular.",
      "En 1925, Boca protagonizó una epopeya histórica en su gira por Europa: disputó 19 partidos entre España, Alemania y Francia (15 victorias, 1 empate, 3 derrotas) y fue bautizado como 'Campeón de Honor'. En ese viaje nació el apodo eterno de 'El Jugador Número 12' gracias a Victoriano 'Toto' Caffarena, el hincha que acompañó y asistió al plantel.",
      "En 1931 Boca fue el primer campeón del profesionalismo argentino. Luego llegaron equipos inolvidables como el tricampeón de los años 40, la consolidación de Antonio Rattín y Rojitas en los 60, y la revolución internacional de Juan Carlos 'Toto' Lorenzo: bicampeón de América en 1977 y 1978 y Campeón del Mundo 1977 frente al Borussia Mönchengladbach. En 1981 brilló Diego Armando Maradona levantando el Metropolitano.",
      "Entre 1998 y 2007, bajo la conducción de Carlos Bianchi y con ídolos como Riquelme, Palermo, Guillermo, Córdoba, Ibarra y Battaglia, Boca vivió su era dorada más imponente: tres Copas Libertadores (2000, 2001, 2007), dos Intercontinentales ante Real Madrid (2000) y Milan (2003), dos Sudamericanas y múltiples títulos locales, siendo reconocido por la IFFHS entre los mejores clubes del mundo.",
      "En el siglo XXI continuó ampliando su hegemonía local e internacional hasta alcanzar 77 estrellas oficiales y mantener intacta una marca única en la Primera División argentina: 0 descensos en toda su historia.",
    ],
  },
  {
    id: "barrio",
    title: "El Barrio de La Boca — Cuna de Inmigrantes y Pasión",
    subtitle: "Conventillos de chapa, puerto, tango y arte popular",
    image: "/images/barrio-la-boca.jpg",
    keyFact: "La República de La Boca: identidad obrera, música, pintura y fútbol en cada esquina.",
    body: [
      "En la desembocadura del Riachuelo, miles de inmigrantes italianos —principalmente genoveses, los 'xeneizes'— levantaron sus casas con chapas acanaladas y madera, pintándolas con los restos de pintura marina que sobraban en los astilleros del puerto. Así nació el paisaje inconfundible de colores vivos que hoy recorre el mundo.",
      "El maestro Benito Quinquela Martín inmortalizó ese pulso obrero en sus telas y dio vida a Caminito, convirtiendo al barrio en un museo a cielo abierto donde el tango, la cantina familiar y el fútbol conviven puerta con puerta.",
      "En La Boca, el club no es solo una cancha: es el corazón social del barrio. Cada día de partido, las veredas de Almirante Brown, Olavarría y Brandsen se tiñen de azul y oro en una fiesta popular que une generaciones.",
    ],
  },
  {
    id: "bombonera",
    title: "La Bombonera (1940) — El Templo que Late",
    subtitle: "Ingeniería única, acústica infernal y mística copera",
    image: "/images/bombonera-noche.jpg",
    keyFact: "Inaugurada el 25 de mayo de 1940 • Diseño del arquitecto esloveno Viktor Sulčič.",
    body: [
      "Ante el desafío de construir un estadio de primer nivel en apenas dos manzanas estrechas junto a las vías del ferrocarril, el arquitecto Viktor Sulčič diseñó tres bandejas superpuestas con una inclinación vertical asombrosa. Cuando la presentó, le dijeron que parecía una caja de bombones: así nació el apodo eterno de 'La Bombonera'.",
      "Inaugurada el 25 de mayo de 1940 con un triunfo 2-0 ante San Lorenzo, su arquitectura generó una acústica única en el fútbol mundial. Las tribunas quedan prácticamente encima del campo de juego y, cuando la gente salta al ritmo de La 12, el hormigón vibra al unísono.",
      "Nombrada oficialmente Estadio Alberto J. Armando, fue escenario de remontadas épicas, vueltas olímpicas memorables y noches de Copa Libertadores que quedaron grabadas en la historia grande del deporte.",
    ],
  },
];

export const MAX_IDOLS: IdolProfile[] = [
  {
    id: "riquelme",
    name: "Juan Román Riquelme",
    nickname: "El Último 10",
    years: "1996–2002 / 2007–2014",
    titles: "11 títulos (3 Libertadores, 1 Intercontinental)",
    quote: "La Bombonera es el patio de mi casa.",
    description: "Pausa, pisada, pase filtrado y recitales eternos en noches de Copa.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Riquelme_2009.jpg",
    imageCredit: "Wikimedia Commons (CC)",
  },
  {
    id: "palermo",
    name: "Martín Palermo",
    nickname: "El Titán / El Optimista del Gol",
    years: "1997–2000 / 2004–2011",
    titles: "13 títulos • 236 goles oficiales",
    quote: "Una película hecha realidad en cada pelota parada.",
    description: "Máximo goleador de la historia de Boca. De Madrid al gol de cabeza de 40 metros.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Mart%C3%ADn_Palermo.jpg",
    imageCredit: "Wikimedia Commons (CC)",
  },
  {
    id: "maradona",
    name: "Diego Armando Maradona",
    nickname: "El Diego / D10S",
    years: "1981 / 1995–1997",
    titles: "Metropolitano 1981",
    quote: "La pelota no se mancha.",
    description: "El mejor de todos los tiempos eligió la azul y oro y dejó su palco eterno.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Maradona_boca_1981.jpg",
    imageCredit: "Wikimedia Commons (El Gráfico)",
  },
  {
    id: "bianchi",
    name: "Carlos Bianchi",
    nickname: "El Virrey",
    years: "1998–2001 / 2003–2004 / 2013–2014",
    titles: "9 títulos (3 Libertadores, 2 Intercontinentales)",
    quote: "Tener el celular de Dios.",
    description: "El técnico más ganador de la historia del club y dueño de la época dorada.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Carlos_Bianchi_2012.jpg",
    imageCredit: "Wikimedia Commons (CC)",
  },
  {
    id: "guillermo",
    name: "Guillermo Barros Schelotto",
    nickname: "El Mellizo",
    years: "1997–2007",
    titles: "16 títulos (4 Libertadores, 2 Intercontinentales)",
    quote: "Pícaro, ganador y pesadilla de cualquier defensa.",
    description: "Ídolo total dentro y fuera de la cancha, símbolo de la década más gloriosa.",
    image: "/images/hinchada-azul-oro.jpg",
    imageCredit: "Archivo Boca me desprolija",
  },
  {
    id: "tevez",
    name: "Carlos Tevez",
    nickname: "El Apache",
    years: "2001–2004 / 2015–2016 / 2018–2021",
    titles: "11 títulos (1 Libertadores, 1 Intercontinental)",
    quote: "De Fuerte Apache a campeón del mundo con la camiseta que ama.",
    description: "Potencia, potrero y goles decisivos para volver siempre al club de sus amores.",
    image: "/images/bombonera-noche.jpg",
    imageCredit: "Archivo Boca me desprolija",
  },
  {
    id: "battaglia",
    name: "Sebastián Battaglia",
    nickname: "El León",
    years: "1998–2003 / 2005–2013",
    titles: "17 títulos (el jugador más ganador del club)",
    quote: "Silencioso, incansable y dueño del mediocampo.",
    description: "El futbolista con más vueltas olímpicas en toda la historia de Boca Juniors.",
    image: "/images/hinchada-azul-oro.jpg",
    imageCredit: "Archivo Boca me desprolija",
  },
  {
    id: "cherro",
    name: "Roberto Cherro",
    nickname: "Cabecita de Oro",
    years: "1926–1938",
    titles: "5 títulos • 221 goles oficiales",
    quote: "El artillero que construyó la mística goleadora.",
    description: "Durante más de 70 años fue el máximo goleador histórico del club.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Roberto_Cherro.jpg",
    imageCredit: "Wikimedia Commons (El Gráfico)",
  },
];

export const OTHER_IDOLS: IdolProfile[] = [
  {
    id: "rattin",
    name: "Antonio Ubaldo Rattín",
    nickname: "El Rata",
    years: "1956–1970",
    titles: "5 títulos • 382 partidos",
    quote: "Capitán y caudillo eterno de la mitad de la cancha.",
    description: "Símbolo de temperamento, liderazgo y fidelidad total a una sola camiseta.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/AntonioRattin.jpg",
    imageCredit: "Wikimedia Commons (El Gráfico)",
  },
  {
    id: "rojitas",
    name: "Ángel Clemente Rojas",
    nickname: "Rojitas",
    years: "1963–1971",
    titles: "5 títulos • Gambeta inolvidable",
    quote: "El ídolo que hacía levantar a toda La Bombonera.",
    description: "Pura magia, cintura y potrero xeneize en la década del 60.",
    image: "/images/bombonera-noche.jpg",
    imageCredit: "Archivo Boca me desprolija",
  },
  {
    id: "mouzo",
    name: "Roberto Mouzo",
    nickname: "El Capitán",
    years: "1971–1984",
    titles: "6 títulos • 426 partidos (récord histórico)",
    quote: "El jugador con más presencias en la historia de Boca.",
    description: "Defensor emblema del bicampeonato de Libertadores e Intercontinental 1977.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Mouzo_boca.jpg",
    imageCredit: "Wikimedia Commons (El Gráfico)",
  },
  {
    id: "giunta",
    name: "Blas Armando Giunta",
    nickname: "Huevo, Huevo, Huevo",
    years: "1989–1993 / 1995–1997",
    titles: "4 títulos internacionales y locales",
    quote: "Entrega total en cada pelota dividida.",
    description: "Garra, corazón y conexión instantánea con la tribuna.",
    image: "/images/bombonera-noche.jpg",
    imageCredit: "Archivo Boca me desprolija",
  },
  {
    id: "cordoba",
    name: "Óscar Córdoba",
    nickname: "San Óscar",
    years: "1997–2001",
    titles: "6 títulos (2 Libertadores, 1 Intercontinental)",
    quote: "Manos gigantes en las definiciones por penales.",
    description: "Arquero histórico en las conquistas de 2000 y 2001.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Arquero_colombiano_%C3%93scar_C%C3%B3rdoba_2014-07-09_04-14.jpg",
    imageCredit: "Wikimedia Commons (CC)",
  },
  {
    id: "ibarra",
    name: "Hugo Benjamín Ibarra",
    nickname: "El Negro",
    years: "1998–2001 / 2002–2003 / 2005–2010",
    titles: "15 títulos (4 Libertadores, 1 Intercontinental)",
    quote: "El mejor lateral derecho de la era moderna.",
    description: "Proyección, marca implacable y presencia en todas las grandes finales.",
    image: "/images/hinchada-azul-oro.jpg",
    imageCredit: "Archivo Boca me desprolija",
  },
  {
    id: "bermudez",
    name: "Jorge Bermúdez",
    nickname: "El Patrón",
    years: "1997–2001",
    titles: "6 títulos (2 Libertadores, 1 Intercontinental)",
    quote: "Voz de mando en la defensa campeona de todo.",
    description: "Capitán de hierro en el ciclo dorado de Carlos Bianchi.",
    image: "/images/bombonera-noche.jpg",
    imageCredit: "Archivo Boca me desprolija",
  },
  {
    id: "gatti",
    name: "Hugo Orlando Gatti",
    nickname: "El Loco",
    years: "1976–1988",
    titles: "6 títulos (2 Libertadores, 1 Intercontinental)",
    quote: "Revolucionó el arco jugando con los pies y carisma.",
    description: "Arquero emblemático del bicampeonato de América 77-78.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Hugo_gatti_boca.jpg",
    imageCredit: "Wikimedia Commons (El Gráfico)",
  },
];

export const AUDIO_QUOTES: AudioQuoteItem[] = [
  {
    id: "aq1",
    speaker: "Diego Armando Maradona",
    role: "Ídolo Eterno",
    title: "Segurola y Habana",
    transcript: "Fragmento original con la voz del 10 hablando con el corazón azul y oro.",
    duration: "0:47",
    audioUrl: "/audio/voces/maradona-voz-1.mp3",
    youtubeUrl: "https://www.youtube.com/watch?v=uvhu-mSQGkQ&t=387s",
    sourceNote: "Voz original • Audio local MP3",
    approved: true,
  },
  {
    id: "aq7",
    speaker: "Diego Armando Maradona",
    role: "Ídolo Eterno",
    title: "Se le cayó la bombacha",
    transcript: "Fragmento original de Diego defendiendo la azul y oro.",
    duration: "0:20",
    audioUrl: "/audio/voces/maradona-voz-2.mp3",
    youtubeUrl: "https://www.youtube.com/watch?v=uvhu-mSQGkQ&t=487s",
    sourceNote: "Voz original • Audio local MP3",
    approved: true,
  },
  {
    id: "aq8",
    speaker: "Diego Armando Maradona",
    role: "Ídolo Eterno",
    title: "La pelota no se mancha",
    transcript: "Cierre inolvidable con la voz original de Maradona.",
    duration: "0:11",
    audioUrl: "/audio/voces/maradona-voz-3.mp3",
    youtubeUrl: "https://www.youtube.com/watch?v=uvhu-mSQGkQ&t=875s",
    sourceNote: "Voz original • Audio local MP3",
    approved: true,
  },
  {
    id: "aq9",
    speaker: "Diego Armando Maradona",
    role: "Ídolo Eterno",
    title: "Pensar en Boca y nada más",
    transcript: "Frase directa e inolvidable de Diego Armando Maradona.",
    duration: "0:08",
    audioUrl: "/audio/voces/maradona-voz-4.mp3",
    youtubeUrl: "https://www.youtube.com/shorts/Jto34B9NAwU",
    sourceNote: "Voz original • Audio local MP3",
    approved: true,
  },
  {
    id: "aq10",
    speaker: "Diego Armando Maradona",
    role: "Ídolo Eterno",
    title: "El beso de mamá",
    transcript: "Momento inolvidable con la voz original del 10.",
    duration: "0:07",
    audioUrl: "/audio/voces/el-beso-de-mama.mp3",
    youtubeUrl: "https://www.youtube.com/watch?v=kDIitzpyzJ8&t=38s",
    sourceNote: "Voz original • Audio local MP3",
    approved: true,
  },
  {
    id: "aq2",
    speaker: "Carlos Bianchi",
    role: "El Virrey",
    title: "Es la primera vez que perdemos",
    transcript: "La tranquilidad y grandeza del Virrey ante la derrota.",
    duration: "0:16",
    audioUrl: "/audio/voces/bianchi-primera-vez.mp3",
    youtubeUrl: "https://www.youtube.com/shorts/wbi8x5pp8is",
    sourceNote: "Voz original • Audio local MP3",
    approved: true,
  },
  {
    id: "aq3",
    speaker: "Alfio 'Coco' Basile",
    role: "DT Bicampeón",
    title: "Tenés que cerrar el estadio",
    transcript: "Tenés que cerrar el estadio... los genios hacen eso.",
    duration: "0:06",
    audioUrl: "/audio/voces/basile-cerrar-el-estadio.mp3",
    youtubeUrl: "https://www.youtube.com/watch?v=1XjdkaU1V40",
    sourceNote: "Voz original • Audio local MP3",
    approved: true,
  },
  {
    id: "aq12",
    speaker: "Alfio 'Coco' Basile",
    role: "DT Bicampeón",
    title: "Vamos al frente y ganamos, a otra cosa",
    transcript: "Vamos al frente y ganamos, a otra cosa.",
    duration: "0:23",
    audioUrl: "/audio/voces/basile-vamos-al-frente.mp3",
    youtubeUrl: "https://www.youtube.com/shorts/4ehqMAIAuFo?t=12",
    sourceNote: "Voz original • Audio local MP3",
    approved: true,
  },
  {
    id: "aq13",
    speaker: "Alfio 'Coco' Basile",
    role: "DT Bicampeón",
    title: "Boca es pura pasión",
    transcript: "Boca es pura pasión.",
    duration: "0:23",
    audioUrl: "/audio/voces/basile-pura-pasion.mp3",
    youtubeUrl: "https://www.youtube.com/shorts/_MFyqJ9XSG8",
    sourceNote: "Voz original • Audio local MP3",
    approved: true,
  },
  {
    id: "aq4",
    speaker: "Juan Román Riquelme",
    role: "El Último 10",
    title: "Seremos menos malos que los demás entonces",
    transcript: "Seremos menos malos que los demás entonces.",
    duration: "0:03",
    audioUrl: "/audio/voces/riquelme-menos-malos.mp3",
    youtubeUrl: "https://www.youtube.com/watch?v=feGC3gv8LmI&t=65s",
    sourceNote: "Voz original • Audio local MP3",
    approved: true,
  },
  {
    id: "aq11",
    speaker: "Juan Román Riquelme",
    role: "El Último 10",
    title: "Nací y voy a morir bostero",
    transcript: "He nacido bostero gracias a mi papá y me voy a morir bostero como todos ustedes.",
    duration: "0:06",
    audioUrl: "/audio/voces/riquelme-morir-bostero.mp3",
    youtubeUrl: "https://www.youtube.com/watch?v=6YAjwtz_D-c&t=22s",
    sourceNote: "Voz original • Audio local MP3",
    approved: true,
  },
  {
    id: "aq5",
    speaker: "Carlos Tevez",
    role: "El Apache",
    title: "El regreso a La Bombonera",
    transcript: "Volví porque extrañaba sentir que la camiseta te late en el pecho cada domingo.",
    duration: "0:38",
    youtubeUrl: "https://www.youtube.com/results?search_query=carlos+tevez+regreso+boca+bombonera",
    sourceNote: "Voz original • Archivo 2015",
    approved: true,
  },
  {
    id: "aq6",
    speaker: "Guillermo Barros Schelotto",
    role: "El Mellizo",
    title: "La mística de jugar con la azul y oro",
    transcript: "En Boca no alcanza con jugar bien: hay que dejar el alma hasta el último segundo.",
    duration: "0:29",
    youtubeUrl: "https://www.youtube.com/results?search_query=guillermo+barros+schelotto+frases+boca",
    sourceNote: "Voz original • Archivo",
    approved: true,
  },
  {
    id: "aq7",
    speaker: "Martín Palermo",
    role: "El Titán • 236 goles",
    title: "La despedida en La Bombonera (2011)",
    transcript: "Gracias por hacerme vivir una película que ni en mis mejores sueños imaginé.",
    duration: "0:45",
    youtubeUrl: "https://www.youtube.com/results?search_query=martin+palermo+despedida+bombonera+discurso",
    sourceNote: "Voz original • La Bombonera 2011",
    approved: true,
  },
  {
    id: "aq8",
    speaker: "Antonio Ubaldo Rattín",
    role: "El Rata • Caudillo",
    title: "El orgullo de defender la camiseta de Boca",
    transcript: "Cuando te ponés la azul y oro sabés que jugás por millones de personas.",
    duration: "0:33",
    youtubeUrl: "https://www.youtube.com/results?search_query=antonio+rattin+boca+juniors+entrevista",
    sourceNote: "Voz original • Archivo histórico",
    approved: true,
  },
];

export interface SpotifyPlaylistPreset {
  id: string;
  label: string;
  url: string;
}

export const SPOTIFY_PLAYLISTS: SpotifyPlaylistPreset[] = [
  {
    id: "sp-hinchada",
    label: "Hinchada de Boca",
    url: "https://open.spotify.com/playlist/6Snzk7lVQ5StLweOnl3FVW",
  },
  {
    id: "sp-la12",
    label: "Boca Juniors - La 12",
    url: "https://open.spotify.com/playlist/18q6dlMPisPE0zytKM516g",
  },
  {
    id: "sp-teamo",
    label: "! Boca Yo Te Amo ¡",
    url: "https://open.spotify.com/playlist/39EVaNlDfiGP47acIteD38",
  },
];

export const SONGS_LIST: SongItem[] = [
  {
    id: "s1",
    title: "Señores yo soy de Boca desde la cuna",
    artist: "La Número 12",
    type: "La 12",
    lyricsPreview:
      "Señores yo soy de Boca desde la cuna, que vamo' a salir campeones no tengo duda, con un poco más de huevo la vuelta vamo' a dar...",
    youtubeId: "ZSmnIHhGdVs",
  },
  {
    id: "s2",
    title: "Boca, mi buen amigo",
    artist: "La Número 12",
    type: "La 12",
    lyricsPreview:
      "Boca, mi buen amigo, esta campaña volveremo' a estar contigo, te alentaremos de corazón, esta es tu hinchada que te quiere ver campeón...",
    youtubeId: "G6rtsU2jo8b",
  },
  {
    id: "s3",
    title: "Dale Bo (Queremos la Copa)",
    artist: "La Número 12",
    type: "La 12",
    lyricsPreview:
      "Y dale, dale, dale Bo, queremos la Copa... la 12 está loca y quiere dar la vuelta otra vez...",
    youtubeId: "FZko4Tzd2Dh",
  },
  {
    id: "s4",
    title: "Soy Bostero (Es un sentimiento)",
    artist: "La Número 12",
    type: "La 12",
    lyricsPreview:
      "Soy de Boca, es un sentimiento, no puedo parar... en las buenas y en las malas mucho más...",
    youtubeId: "ZSmnIHhGdVs",
  },
  {
    id: "s5",
    title: "El que no salta se fue a la B",
    artist: "La Número 12",
    type: "La 12",
    lyricsPreview:
      "El que no salta... ¡0 descensos en toda la historia, el único grande de verdad!",
    youtubeId: "ZSmnIHhGdVs",
  },
  {
    id: "s6",
    title: "Vals de Boca Juniors (Himno Oficial)",
    artist: "Música Popular",
    type: "Banda / Rock",
    lyricsPreview:
      "Boca Juniors, Boca Juniors, gran campeón del balompié, que despierta en nuestro pecho entusiasmo, amor y fe...",
    youtubeId: "ZSmnIHhGdVs",
  },
];
