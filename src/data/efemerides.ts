export interface EfemerideItem {
  id: string;
  month: number; // 1-12
  day: number; // 1-31
  title: string;
  description: string;
  year?: number;
}

export const BOCA_EFEMERIDES: EfemerideItem[] = [
  {
    id: "ef-1212",
    month: 12,
    day: 12,
    title: "Día Internacional del Hincha de Boca",
    description:
      "Cada 12/12 celebramos el orgullo de ser parte del Jugador Número 12, la hinchada más apasionada del mundo.",
    year: 2012,
  },
  {
    id: "ef-1412",
    month: 12,
    day: 14,
    title: "Campeón del Mundo en Yokohama (vs. Milan)",
    description:
      "Boca igualó 1-1 y venció 3-1 por penales al AC Milan en Japón para levantar su tercera Copa Intercontinental.",
    year: 2003,
  },
  {
    id: "ef-0304",
    month: 4,
    day: 3,
    title: "Fundación del Club Atlético Boca Juniors",
    description:
      "Cinco jóvenes hijos de inmigrantes genoveses fundaron el club en Plaza Solís, barrio de La Boca.",
    year: 1905,
  },
  {
    id: "ef-2505",
    month: 5,
    day: 25,
    title: "Inauguración de La Bombonera",
    description:
      "Se inauguró oficialmente el Estadio Alberto J. Armando con triunfo 2-0 ante San Lorenzo.",
    year: 1940,
  },
  {
    id: "ef-2811",
    month: 11,
    day: 28,
    title: "Campeón del Mundo en Tokio (vs. Real Madrid)",
    description:
      "Con dos goles de Martín Palermo en 6 minutos y una noche histórica de Riquelme, Boca venció 2-1 al Real Madrid.",
    year: 2000,
  },
  {
    id: "ef-0108",
    month: 8,
    day: 1,
    title: "Primera Copa Intercontinental (vs. Borussia Mönchengladbach)",
    description:
      "Goleada 3-0 en Alemania para conquistar el mundo por primera vez con el Toto Lorenzo.",
    year: 1978,
  },
];

export function getTodayEfemeride(date = new Date()): EfemerideItem | null {
  const m = date.getMonth() + 1;
  const d = date.getDate();
  return BOCA_EFEMERIDES.find((e) => e.month === m && e.day === d) ?? null;
}
