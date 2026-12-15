import contenido from "./bocaContenido.json";

export interface JsonIdolItem {
  id: string;
  nombre: string;
  apodo: string;
  categoria: string;
  posicion_o_rol: string;
  periodos_en_boca: string;
  imagen_archivo: string;
  image: string;
  estadisticas: {
    partidos: number;
    goles: number | null;
    titulos_en_boca: number;
  };
  resena_corta: string;
  biografia_completa: string;
  momento_iconico: string;
}

const IDOL_IMAGE_MAP: Record<string, string> = {
  "01_juan_roman_riquelme.jpg": "/images/idols/riquelme.jpg",
  "02_martin_palermo.jpg": "/images/idols/palermo.jpg",
  "03_diego_maradona.jpg": "/images/idols/maradona.jpg",
  "04_guillermo_barros_schelotto.jpg": "/images/idols/guillermo.jpg",
  "05_carlos_tevez.jpg": "/images/idols/tevez.jpg",
  "06_sebastian_battaglia.jpg": "/images/idols/battaglia.jpg",
  "07_carlos_bianchi.jpg": "/images/idols/bianchi.jpg",
  "08_roberto_cherro.jpg": "/images/idols/cherro.jpg",
  "09_antonio_rattin.jpg": "/images/idols/rattin.jpg",
  "10_angel_clemente_rojas.jpg": "/images/idols/rojitas.jpg",
  "11_roberto_mouzo.jpg": "/images/idols/mouzo.jpg",
  "12_blas_giunta.jpg": "/images/idols/giunta.jpg",
  "13_oscar_cordoba.jpg": "/images/idols/cordoba.jpg",
  "14_hugo_ibarra.jpg": "/images/idols/ibarra.jpg",
  "15_jorge_bermudez.jpg": "/images/idols/bermudez.jpg",
  "16_hugo_orlando_gatti.jpg": "/images/idols/gatti.jpg",
};

function mapIdol(raw: (typeof contenido.maximos_idolos)[number]): JsonIdolItem {
  return {
    ...raw,
    image: IDOL_IMAGE_MAP[raw.imagen_archivo] || "/images/hinchada-azul-oro.jpg",
  };
}

export const MAXIMOS_IDOLOS_LIST: JsonIdolItem[] = contenido.maximos_idolos.map(mapIdol);
export const IDOLOS_LIST: JsonIdolItem[] = contenido.idolos.map(mapIdol);
