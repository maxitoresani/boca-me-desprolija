export interface FixtureMatch {
  id: string;
  competition: "Liga Profesional" | "Copa Argentina" | "Copa Libertadores";
  dateLabel: string;
  timeLabel: string;
  homeTeam: string;
  awayTeam: string;
  stadium: string;
  status: "upcoming" | "finished";
  score?: string;
  isHomeBoca: boolean;
}

export interface SquadPlayer {
  id: string;
  number: number;
  name: string;
  position: "Arquero" | "Defensor" | "Volante" | "Delantero";
  age: number;
  nationality: string;
  status: "Titular" | "Rotación" | "Juvenil";
}

export const FIXTURE_MATCHES: FixtureMatch[] = [
  {
    id: "m1",
    competition: "Liga Profesional",
    dateLabel: "Sin fecha confirmada",
    timeLabel: "A confirmar",
    homeTeam: "Boca Juniors",
    awayTeam: "Rival a confirmar",
    stadium: "La Bombonera (a confirmar)",
    status: "upcoming",
    isHomeBoca: true,
  },
  {
    id: "m3",
    competition: "Liga Profesional",
    dateLabel: "Último partido",
    timeLabel: "Final",
    homeTeam: "Boca Juniors",
    awayTeam: "Visitante",
    stadium: "La Bombonera",
    status: "finished",
    score: "2 - 0",
    isHomeBoca: true,
  },
];

export const SQUAD_PLAYERS: SquadPlayer[] = [
  { id: "p1", number: 1, name: "Sergio Romero", position: "Arquero", age: 37, nationality: "Argentina", status: "Titular" },
  { id: "p2", number: 12, name: "Leandro Brey", position: "Arquero", age: 22, nationality: "Argentina", status: "Rotación" },
  { id: "p3", number: 4, name: "Nicolás Figal", position: "Defensor", age: 30, nationality: "Argentina", status: "Titular" },
  { id: "p4", number: 6, name: "Marcos Rojo", position: "Defensor", age: 34, nationality: "Argentina", status: "Titular" },
  { id: "p5", number: 17, name: "Luis Advíncula", position: "Defensor", age: 34, nationality: "Perú", status: "Titular" },
  { id: "p6", number: 23, name: "Lautaro Blanco", position: "Defensor", age: 25, nationality: "Argentina", status: "Titular" },
  { id: "p7", number: 5, name: "Gary Medel / Medio", position: "Volante", age: 28, nationality: "Argentina", status: "Rotación" },
  { id: "p8", number: 22, name: "Kevin Zenón", position: "Volante", age: 23, nationality: "Argentina", status: "Titular" },
  { id: "p9", number: 30, name: "Tomás Belmonte", position: "Volante", age: 26, nationality: "Argentina", status: "Titular" },
  { id: "p10", number: 47, name: "Milton Delgado", position: "Volante", age: 19, nationality: "Argentina", status: "Juvenil" },
  { id: "p11", number: 10, name: "Edinson Cavani", position: "Delantero", age: 37, nationality: "Uruguay", status: "Titular" },
  { id: "p12", number: 16, name: "Miguel Merentiel", position: "Delantero", age: 28, nationality: "Uruguay", status: "Titular" },
  { id: "p13", number: 7, name: "Exequiel Zeballos", position: "Delantero", age: 22, nationality: "Argentina", status: "Rotación" },
];
