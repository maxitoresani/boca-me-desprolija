export interface EfemerideItem {
  id: string;
  month: number; // 1-12
  day: number; // 1-31
  title: string;
  description: string;
  year?: number;
  scoreOrMilestone?: string;
  context: string;
  coach?: string;
  lineup?: string[];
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
    scoreOrMilestone: "12/12/2012 — Movilización mundial en el Obelisco y todo el planeta",
    context:
      "El 12 de diciembre de 2012 (12/12/12) cientos de miles de hinchas xeneizes se autoconvocaron de manera espontánea en el Obelisco porteño y en plazas de todo el país y el mundo para rendir homenaje al 'Jugador Número 12', apodo nacido en la gira europea de 1925 por Victoriano 'Toto' Caffarena. Desde entonces, el club oficializó la fecha como el Día del Hincha de Boca.",
    lineup: [
      "Protagonista: El Jugador Número 12 (hinchada de Boca en todo el mundo)",
      "Origen del apodo: Victoriano 'Toto' Caffarena (Gira Europea 1925)",
      "Sede central histórica: Obelisco de Buenos Aires y La Bombonera",
    ],
  },
  {
    id: "ef-1412",
    month: 12,
    day: 14,
    title: "Campeón del Mundo en Yokohama (vs. Milan)",
    description:
      "Boca igualó 1-1 y venció 3-1 por penales al AC Milan en Japón para levantar su tercera Copa Intercontinental.",
    year: 2003,
    scoreOrMilestone: "Boca Juniors 1 (3) – (1) 1 AC Milan • Estadio Internacional de Yokohama",
    context:
      "Tras ganar la Copa Libertadores 2003 ante Santos, el Boca de Carlos Bianchi enfrentó al AC Milan campeón de Europa de Carlo Ancelotti. Tomasson abrió el marcador para los italianos, Matías Donnet empató cinco minutos después y en los penales Roberto Abbondanzieri atajó dos disparos (a Pirlo y Costacurta) antes de que Raúl Cascini sellara el 3-1 definitivo.",
    coach: "Carlos Bianchi (DT) • Carlos Ischia y Julio Santella (Cuerpo Técnico)",
    lineup: [
      "1. Roberto Abbondanzieri",
      "14. Luis Amaranto Perea • 2. Rolando Schiavi • 6. Nicolás Burdisso • 3. Clemente Rodríguez",
      "8. Diego Cagna (C) • 5. Raúl Cascini • 22. Sebastián Battaglia • 18. Matías Donnet",
      "7. Guillermo Barros Schelotto (10. Carlos Tevez) • 9. Iarley",
    ],
  },
  {
    id: "ef-0304",
    month: 4,
    day: 3,
    title: "Fundación del Club Atlético Boca Juniors",
    description:
      "Cinco jóvenes hijos de inmigrantes genoveses fundaron el club en Plaza Solís, barrio de La Boca.",
    year: 1905,
    scoreOrMilestone: "3 de abril de 1905 — Nacimiento del Único Grande",
    context:
      "Esteban Baglietto, Alfredo Scarpatti, Santiago Sana y los hermanos Juan y Teodoro Farenga se reunieron en un banco de Plaza Solís (luego pasaron a la casa de Baglietto en Ministro Brin 1232) para dar forma a un club que representara al barrio obrero de La Boca. En 1907 adoptaron los colores azul y oro del buque sueco 'Drottning Sophia'.",
    lineup: [
      "Fundadores: Esteban Baglietto (primer presidente), Alfredo Scarpatti, Santiago Sana, Juan Farenga y Teodoro Farenga",
      "Lugar: Plaza Solís, La Boca, Buenos Aires",
    ],
  },
  {
    id: "ef-2505",
    month: 5,
    day: 25,
    title: "Inauguración de La Bombonera",
    description:
      "Se inauguró oficialmente el Estadio Alberto J. Armando con triunfo 2-0 ante San Lorenzo.",
    year: 1940,
    scoreOrMilestone: "Boca Juniors 2 – 0 San Lorenzo • Primer partido en Brandsen 805",
    context:
      "Diseñada por el arquitecto esloveno Viktor Sulčič junto al ingeniero José Luis Delpini y Raúl Bes, La Bombonera resolvió el desafío de construir un estadio monumental en dos manzanas estrechas mediante tres bandejas empinadas. Ese 25 de mayo de 1940 Ricardo Alarcón convirtió el primer gol oficial del templo xeneize.",
    coach: "Enrique Sobral (DT) • Camilo Cichero (Presidente impulsor de la obra)",
    lineup: [
      "Claudio Vacca; Segundo Ibáñez, Víctor Valussi; Arcadio López, Ernesto Lazzatti, Pedro Arico Suárez;",
      "Domingo Gelpi, Luis Carniglia, Jaime Sarlanga, Bernardo Gandulla, Ricardo Alarcón.",
    ],
  },
  {
    id: "ef-2811",
    month: 11,
    day: 28,
    title: "Campeón del Mundo en Tokio (vs. Real Madrid)",
    description:
      "Con dos goles de Martín Palermo en 6 minutos y una noche histórica de Riquelme, Boca venció 2-1 al Real Madrid.",
    year: 2000,
    scoreOrMilestone: "Boca Juniors 2 – 1 Real Madrid • Estadio Nacional de Tokio",
    context:
      "Frente al Real Madrid de los 'Galácticos' (Figo, Raúl, Roberto Carlos, Casillas), Boca salió sin complejos desde el primer minuto. Martín Palermo marcó a los 3' y a los 6' tras sendas asistencias de Marcelo Delgado y Juan Román Riquelme, quien manejó la pelota con maestría ante la presión merengue para conquistar la segunda Copa Intercontinental.",
    coach: "Carlos Bianchi (DT) • Carlos Ischia y Julio Santella (Cuerpo Técnico)",
    lineup: [
      "1. Óscar Córdoba",
      "4. Hugo Ibarra • 2. Jorge Bermúdez (C) • 13. Cristian Traverso • 6. Aníbal Matellán",
      "22. Sebastián Battaglia • 5. Mauricio Serna • 18. José Basualdo • 10. Juan Román Riquelme",
      "16. Marcelo Delgado (7. Guillermo Barros Schelotto) • 9. Martín Palermo",
    ],
  },
  {
    id: "ef-0108",
    month: 8,
    day: 1,
    title: "Primera Copa Intercontinental (vs. Borussia Mönchengladbach)",
    description:
      "Goleada 3-0 en Alemania para conquistar el mundo por primera vez con el Toto Lorenzo.",
    year: 1978,
    scoreOrMilestone: "Borussia Mönchengladbach 0 – 3 Boca Juniors (Global 5-2) • Karlsruhe",
    context:
      "Correspondiente a la edición 1977 (disputada en 1978), tras igualar 2-2 en La Bombonera, Boca viajó a Alemania obligado a ganar de visitante. Con un primer tiempo perfecto de Darío Felman, Ernesto Mastrángelo y Carlos Salinas —y la conducción táctica de Juan Carlos Lorenzo— goleó 3-0 y levantó la primera estrella mundial del club.",
    coach: "Juan Carlos 'Toto' Lorenzo (DT)",
    lineup: [
      "Hugo Orlando Gatti; Vicente Pernía, José Luis Tesare, Miguel Ángel Bordón, José María Suárez;",
      "Carlos Salinas, Rubén Suñé (C), Mario Zanabria; Ernesto Mastrángelo, José Luis Saldaño (Carlos Veglio), Darío Felman.",
    ],
  },
];

export function getTodayEfemeride(date = new Date()): EfemerideItem | null {
  const m = date.getMonth() + 1;
  const d = date.getDate();
  return BOCA_EFEMERIDES.find((e) => e.month === m && e.day === d) ?? null;
}
