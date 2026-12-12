export interface SafeMediaItem {
  id: string;
  title: string;
  category: "Estadio" | "Hinchada" | "Barrio" | "Arte Azul y Oro";
  src: string;
  credit: string;
  license: string;
  downloadableWallpaper: boolean;
}

export const SAFE_MEDIA_REPOSITORY: SafeMediaItem[] = [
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
    id: "barrio-la-boca",
    title: "Atardecer en el Barrio de La Boca",
    category: "Barrio",
    src: "/images/barrio-la-boca.jpg",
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
  {
    id: "noche-lluvia-cancha",
    title: "Previa Bajo la Lluvia",
    category: "Estadio",
    src: "/images/noche-lluvia-cancha.jpg",
    credit: "Arte original Boca me desprolija",
    license: "Uso libre del proyecto",
    downloadableWallpaper: true,
  },
];
