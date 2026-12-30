export interface TriviaQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  fact: string;
}

export const BOCA_TRIVIA_QUESTIONS: TriviaQuestion[] = [
  {
    id: "fundacion-1905",
    question: "¿En qué año y plaza se fundó el Club Atlético Boca Juniors?",
    options: ["1905 en Plaza Solís", "1901 en Plaza de Mayo", "1908 en Parque Lezama", "1905 en Plaza Constitución"],
    correctIndex: 0,
    fact: "Fue fundado el 3 de abril de 1905 por cinco jóvenes inmigrantes genoveses en Plaza Solís, La Boca.",
  },
  {
    id: "libertadores-count",
    question: "¿Cuántas Copas Libertadores ganó Boca Juniors en su historia?",
    options: ["4", "5", "6", "7"],
    correctIndex: 2,
    fact: "Boca conquistó 6 Copas Libertadores: 1977, 1978, 2000, 2001, 2003 y 2007.",
  },
  {
    id: "max-goleador",
    question: "¿Quién es el máximo goleador histórico oficial de Boca Juniors?",
    options: ["Roberto Cherro", "Martín Palermo", "Francisco Varallo", "Juan Román Riquelme"],
    correctIndex: 1,
    fact: "Martín Palermo convirtió 236 goles oficiales con la camiseta azul y oro en 404 partidos.",
  },
  {
    id: "intercontinentales",
    question: "¿Contra qué rivales ganó Boca sus 3 Copas Intercontinentales?",
    options: [
      "Borussia Mönchengladbach, Real Madrid y Milan",
      "Liverpool, Bayern Múnich y Milan",
      "Real Madrid, Juventus y Porto",
      "Ajax, Real Madrid y Bayern Múnich",
    ],
    correctIndex: 0,
    fact: "En 1977 ante Borussia Mönchengladbach (2-2 y 3-0), en 2000 ante Real Madrid (2-1) y en 2003 ante Milan (1-1 y penales).",
  },
  {
    id: "bombonera-1940",
    question: "¿En qué año se inauguró oficialmente La Bombonera?",
    options: ["1925", "1938", "1940", "1945"],
    correctIndex: 2,
    fact: "Se inauguró el 25 de mayo de 1940 con un triunfo 2-0 ante San Lorenzo (goles de Alarcón y Gandulla).",
  },
  {
    id: "max-presencias",
    question: "¿Qué jugador disputó más partidos oficiales con la camiseta de Boca?",
    options: ["Hugo Orlando Gatti", "Silvio Marzolini", "Roberto Mouzo", "Carlos Navarro Montoya"],
    correctIndex: 2,
    fact: "Roberto Mouzo jugó 426 partidos oficiales entre 1971 y 1984, récord absoluto del club.",
  },
  {
    id: "dt-ganador",
    question: "¿Quién es el director técnico más ganador en la historia de Boca Juniors?",
    options: ["Juan Carlos Lorenzo", "Carlos Bianchi", "Mario Fortunato", "Alfio Basile"],
    correctIndex: 1,
    fact: "Carlos Bianchi sumó 9 títulos oficiales con Boca, incluyendo 3 Libertadores y 2 Intercontinentales.",
  },
  {
    id: "cero-descensos",
    question: "¿Cuántas veces descendió Boca Juniors a la segunda división en toda su historia?",
    options: ["Nunca (0 descensos)", "1 vez en 1912", "1 vez en 1984", "2 veces"],
    correctIndex: 0,
    fact: "Boca Juniors es el único club grande del fútbol argentino que jamás descendió de Primera División.",
  },
  {
    id: "maradona-1981",
    question: "¿Qué título ganó Diego Armando Maradona en su primera etapa en Boca?",
    options: ["Copa Libertadores 1978", "Metropolitano 1981", "Nacional 1976", "Apertura 1992"],
    correctIndex: 1,
    fact: "En 1981, Diego brilló y conquistó el Torneo Metropolitano con Boca bajo la conducción de Silvio Marzolini.",
  },
  {
    id: "bianchi-invicto",
    question: "¿De cuántos partidos fue el récord invicto del Boca de Carlos Bianchi en 1998–1999?",
    options: ["32 partidos", "36 partidos", "40 partidos", "44 partidos"],
    correctIndex: 2,
    fact: "Boca estuvo 40 partidos invicto en Primera División entre mayo de 1998 y junio de 1999.",
  },
  {
    id: "riquelme-topo-gigio",
    question: "¿En qué año hizo Juan Román Riquelme el histórico festejo del 'Topo Gigio' ante River?",
    options: ["1999", "2000", "2001", "2003"],
    correctIndex: 2,
    fact: "Fue el 8 de abril de 2001 en La Bombonera, en la victoria 3-0 frente a River Plate.",
  },
  {
    id: "max-titulos-jugador",
    question: "¿Quién es el futbolista con más títulos ganados en la historia de Boca Juniors?",
    options: ["Guillermo Barros Schelotto", "Sebastián Battaglia", "Roberto Abbondanzieri", "Hugo Ibarra"],
    correctIndex: 1,
    fact: "Sebastián Battaglia lidera la tabla histórica con 17 títulos oficiales ganados como jugador de Boca.",
  },
];
