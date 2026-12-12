export interface SafeMediaItem {
  id: string;
  title: string;
  category: "Estadio" | "Hinchada" | "Barrio" | "Arte Azul y Oro" | "Escudo";
  src: string;
  credit: string;
  license: string;
  downloadableWallpaper: boolean;
}

export const SAFE_MEDIA_REPOSITORY: SafeMediaItem[] = [
  {
    id: "bombonera-campo",
    title: "La Bombonera — Vista del Campo",
    category: "Estadio",
    src: "https://commons.wikimedia.org/wiki/Special:FilePath/Estadio_Alberto_J._Armando_field_view.jpg",
    credit: "Wikimedia Commons",
    license: "Creative Commons",
    downloadableWallpaper: true,
  },
  {
    id: "bombonera-real-1",
    title: "La Bombonera — Tribunas y Bandejas",
    category: "Estadio",
    src: "https://commons.wikimedia.org/wiki/Special:FilePath/La_Bombonera1.jpg",
    credit: "Wikimedia Commons",
    license: "Creative Commons",
    downloadableWallpaper: true,
  },
  {
    id: "bombonera-real-2",
    title: "Estadio Alberto J. Armando (Panorámica)",
    category: "Estadio",
    src: "https://commons.wikimedia.org/wiki/Special:FilePath/La_Bombonera_2.jpg",
    credit: "Wikimedia Commons",
    license: "Creative Commons",
    downloadableWallpaper: true,
  },
  {
    id: "bombonera-real-3",
    title: "La Bombonera — Postal Histórica",
    category: "Estadio",
    src: "https://commons.wikimedia.org/wiki/Special:FilePath/LA_BOMBONERA_1.jpg",
    credit: "Wikimedia Commons",
    license: "Creative Commons",
    downloadableWallpaper: true,
  },
  {
    id: "caminito-entrada",
    title: "Caminito — Entrada Emblemática",
    category: "Barrio",
    src: "https://commons.wikimedia.org/wiki/Special:FilePath/Caminito_-_Entrada.jpg",
    credit: "Wikimedia Commons",
    license: "Creative Commons",
    downloadableWallpaper: true,
  },
  {
    id: "entrada-caminito-boca",
    title: "Barrio de La Boca — Caminito",
    category: "Barrio",
    src: "https://commons.wikimedia.org/wiki/Special:FilePath/Entrada_Caminito_La_Boca.jpg",
    credit: "Wikimedia Commons",
    license: "Creative Commons",
    downloadableWallpaper: true,
  },
  {
    id: "la-boca-martin-rulsch",
    title: "La Boca, Buenos Aires (Martin Rulsch)",
    category: "Barrio",
    src: "https://commons.wikimedia.org/wiki/Special:FilePath/2018-10-19_La_Boca,_Buenos_Aires,_Argentina_(Martin_Rulsch)_10.jpg",
    credit: "Martin Rulsch / Wikimedia Commons",
    license: "CC BY-SA",
    downloadableWallpaper: true,
  },
  {
    id: "escudo-cabj",
    title: "Escudo Club Atlético Boca Juniors",
    category: "Escudo",
    src: "https://commons.wikimedia.org/wiki/Special:FilePath/Escudo_del_Club_Atl%C3%A9tico_Boca_Juniors_2012.svg",
    credit: "Wikimedia Commons",
    license: "Dominio Público / Uso institucional",
    downloadableWallpaper: true,
  },
  {
    id: "bombonera-noche",
    title: "Noche de Copa en El Templo",
    category: "Estadio",
    src: "/images/bombonera-noche.jpg",
    credit: "Arte original Boca me desprolija",
    license: "Uso libre del proyecto",
    downloadableWallpaper: true,
  },
  {
    id: "hinchada-azul-oro",
    title: "La 12 y los trapos al viento",
    category: "Hinchada",
    src: "/images/hinchada-azul-oro.jpg",
    credit: "Arte original Boca me desprolija",
    license: "Uso libre del proyecto",
    downloadableWallpaper: true,
  },
  {
    id: "tunel-bombonera",
    title: "Salida al Campo entre Papelitos",
    category: "Estadio",
    src: "/images/tunel-bombonera.jpg",
    credit: "Arte original Boca me desprolija",
    license: "Uso libre del proyecto",
    downloadableWallpaper: true,
  },
  {
    id: "onda-azul-oro",
    title: "Reflectores y Onda Azul y Oro",
    category: "Arte Azul y Oro",
    src: "/images/onda-azul-oro.jpg",
    credit: "Arte original Boca me desprolija",
    license: "Uso libre del proyecto",
    downloadableWallpaper: true,
  },
];
