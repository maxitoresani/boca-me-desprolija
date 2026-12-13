export interface FixtureMatch {
  id: string;
  competition:
    | "Liga Profesional"
    | "Copa Argentina"
    | "Copa Libertadores"
    | "Copa Sudamericana"
    | "Recopa Sudamericana";
  dateLabel: string;
  timeLabel: string;
  homeTeam: string;
  awayTeam: string;
  stadium: string;
  status: "upcoming" | "finished";
  score?: string;
  isHomeBoca: boolean;
  isoDate?: string;
}

export interface SquadPlayer {
  id: string;
  number?: number;
  name: string;
  position: "Arquero" | "Defensor" | "Volante" | "Delantero";
  roleDetail: string;
  status: "Profesional" | "Juvenil";
}

export interface TransferMove {
  id: string;
  kind: "Alta" | "Baja" | "Rumor";
  player: string;
  detail: string;
  confirmed: boolean;
  dateLabel: string;
}

export const CURRENT_MANAGER = {
  name: "Rodolfo 'Vasco' Arruabarrena",
  role: "Director Técnico — Primera División",
};

export const FIXTURE_MATCHES: FixtureMatch[] = [
  // Próximos partidos confirmados (Febrero 2027)
  {
    id: "recopa-ida-2027",
    competition: "Recopa Sudamericana",
    dateLabel: "17/02/2027",
    timeLabel: "A confirmar",
    homeTeam: "Boca Juniors",
    awayTeam: "Palmeiras",
    stadium: "La Bombonera",
    status: "upcoming",
    isHomeBoca: true,
    isoDate: "2027-02-17T21:00:00-03:00",
  },
  {
    id: "recopa-vuelta-2027",
    competition: "Recopa Sudamericana",
    dateLabel: "24/02/2027",
    timeLabel: "A confirmar",
    homeTeam: "Palmeiras",
    awayTeam: "Boca Juniors",
    stadium: "Allianz Parque (San Pablo)",
    status: "upcoming",
    isHomeBoca: false,
    isoDate: "2027-02-24T21:00:00-03:00",
  },
  // Últimos 20 partidos oficiales (Fuente: ESPN / AFA / CONMEBOL 2026)
  {
    id: "401937487",
    competition: "Liga Profesional",
    dateLabel: "06/12/2026",
    timeLabel: "22:00",
    homeTeam: "Rosario Central",
    awayTeam: "Boca Juniors",
    stadium: "Gigante de Arroyito",
    status: "finished",
    score: "2 - 0",
    isHomeBoca: false,
  },
  {
    id: "401932277",
    competition: "Copa Argentina",
    dateLabel: "02/12/2026",
    timeLabel: "20:00",
    homeTeam: "Boca Juniors",
    awayTeam: "Platense",
    stadium: "Estadio Único Madre de Ciudades",
    status: "finished",
    score: "3 - 0",
    isHomeBoca: true,
  },
  {
    id: "401936657",
    competition: "Liga Profesional",
    dateLabel: "29/11/2026",
    timeLabel: "20:30",
    homeTeam: "Boca Juniors",
    awayTeam: "Gimnasia LP",
    stadium: "La Bombonera",
    status: "finished",
    score: "1 - 0",
    isHomeBoca: true,
  },
  {
    id: "401933757",
    competition: "Liga Profesional",
    dateLabel: "25/11/2026",
    timeLabel: "21:00",
    homeTeam: "Boca Juniors",
    awayTeam: "Independiente Rivadavia",
    stadium: "La Bombonera",
    status: "finished",
    score: "2 - 0",
    isHomeBoca: true,
  },
  {
    id: "401913961",
    competition: "Copa Sudamericana",
    dateLabel: "21/11/2026",
    timeLabel: "19:30",
    homeTeam: "Atlético-MG",
    awayTeam: "Boca Juniors",
    stadium: "Metropolitano Roberto Meléndez",
    status: "finished",
    score: "0 - 2",
    isHomeBoca: false,
  },
  {
    id: "401926286",
    competition: "Copa Argentina",
    dateLabel: "14/11/2026",
    timeLabel: "19:00",
    homeTeam: "Banfield",
    awayTeam: "Boca Juniors",
    stadium: "Malvinas Argentinas (Mendoza)",
    status: "finished",
    score: "0 - 3",
    isHomeBoca: false,
  },
  {
    id: "401841669",
    competition: "Liga Profesional",
    dateLabel: "07/11/2026",
    timeLabel: "17:30",
    homeTeam: "Boca Juniors",
    awayTeam: "Defensa y Justicia",
    stadium: "La Bombonera",
    status: "finished",
    score: "1 - 0",
    isHomeBoca: true,
  },
  {
    id: "401841658",
    competition: "Liga Profesional",
    dateLabel: "01/11/2026",
    timeLabel: "15:00",
    homeTeam: "Boca Juniors",
    awayTeam: "Superclásico (Visitante)",
    stadium: "La Bombonera",
    status: "finished",
    score: "1 - 0",
    isHomeBoca: true,
  },
  {
    id: "401841636",
    competition: "Liga Profesional",
    dateLabel: "25/10/2026",
    timeLabel: "17:00",
    homeTeam: "Independiente",
    awayTeam: "Boca Juniors",
    stadium: "Libertadores de América",
    status: "finished",
    score: "0 - 1",
    isHomeBoca: false,
  },
  {
    id: "401913957",
    competition: "Copa Sudamericana",
    dateLabel: "20/10/2026",
    timeLabel: "21:30",
    homeTeam: "Vasco da Gama",
    awayTeam: "Boca Juniors",
    stadium: "Maracaná",
    status: "finished",
    score: "1 - 3",
    isHomeBoca: false,
  },
  {
    id: "401841627",
    competition: "Liga Profesional",
    dateLabel: "16/10/2026",
    timeLabel: "21:30",
    homeTeam: "Boca Juniors",
    awayTeam: "Talleres (Córdoba)",
    stadium: "La Bombonera",
    status: "finished",
    score: "2 - 1",
    isHomeBoca: true,
  },
  {
    id: "401913958",
    competition: "Copa Sudamericana",
    dateLabel: "13/10/2026",
    timeLabel: "21:30",
    homeTeam: "Boca Juniors",
    awayTeam: "Vasco da Gama",
    stadium: "La Bombonera",
    status: "finished",
    score: "0 - 1",
    isHomeBoca: true,
  },
  {
    id: "401841607",
    competition: "Liga Profesional",
    dateLabel: "09/10/2026",
    timeLabel: "19:30",
    homeTeam: "Instituto (Córdoba)",
    awayTeam: "Boca Juniors",
    stadium: "Estadio Alta Córdoba",
    status: "finished",
    score: "2 - 2",
    isHomeBoca: false,
  },
  {
    id: "401841594",
    competition: "Liga Profesional",
    dateLabel: "02/10/2026",
    timeLabel: "21:30",
    homeTeam: "Boca Juniors",
    awayTeam: "Unión (Santa Fe)",
    stadium: "La Bombonera",
    status: "finished",
    score: "3 - 0",
    isHomeBoca: true,
  },
  {
    id: "401912726",
    competition: "Copa Argentina",
    dateLabel: "27/09/2026",
    timeLabel: "17:00",
    homeTeam: "Racing Club",
    awayTeam: "Boca Juniors",
    stadium: "Gigante de Arroyito",
    status: "finished",
    score: "2 - 3",
    isHomeBoca: false,
  },
  {
    id: "401841577",
    competition: "Liga Profesional",
    dateLabel: "20/09/2026",
    timeLabel: "14:45",
    homeTeam: "San Lorenzo",
    awayTeam: "Boca Juniors",
    stadium: "Estadio Pedro Bidegain",
    status: "finished",
    score: "0 - 2",
    isHomeBoca: false,
  },
  {
    id: "401912524",
    competition: "Copa Sudamericana",
    dateLabel: "15/09/2026",
    timeLabel: "21:30",
    homeTeam: "São Paulo",
    awayTeam: "Boca Juniors",
    stadium: "Morumbí",
    status: "finished",
    score: "1 - 1",
    isHomeBoca: false,
  },
  {
    id: "401841557",
    competition: "Liga Profesional",
    dateLabel: "11/09/2026",
    timeLabel: "21:30",
    homeTeam: "Boca Juniors",
    awayTeam: "Central Córdoba (SdE)",
    stadium: "La Bombonera",
    status: "finished",
    score: "3 - 1",
    isHomeBoca: true,
  },
  {
    id: "401912542",
    competition: "Copa Sudamericana",
    dateLabel: "08/09/2026",
    timeLabel: "21:30",
    homeTeam: "Boca Juniors",
    awayTeam: "São Paulo",
    stadium: "La Bombonera",
    status: "finished",
    score: "1 - 0",
    isHomeBoca: true,
  },
  {
    id: "401841539",
    competition: "Liga Profesional",
    dateLabel: "05/09/2026",
    timeLabel: "16:30",
    homeTeam: "Gimnasia (Mendoza)",
    awayTeam: "Boca Juniors",
    stadium: "Víctor Antonio Legrotaglie",
    status: "finished",
    score: "2 - 2",
    isHomeBoca: false,
  },
];

export const SQUAD_PLAYERS: SquadPlayer[] = [
  // Arqueros
  { id: "arq1", name: "Álvaro Montero", position: "Arquero", roleDetail: "Arquero", status: "Profesional" },
  { id: "arq2", name: "Leandro Brey", position: "Arquero", roleDetail: "Arquero", status: "Profesional" },
  { id: "arq3", name: "Agustín Marchesín", position: "Arquero", roleDetail: "Arquero", status: "Profesional" },
  { id: "arq4", name: "Javier García", position: "Arquero", roleDetail: "Arquero", status: "Profesional" },

  // Defensores
  { id: "def1", name: "Lautaro Di Lollo", position: "Defensor", roleDetail: "Defensor central", status: "Profesional" },
  { id: "def2", name: "Lautaro Blanco", position: "Defensor", roleDetail: "Lateral izquierdo", status: "Profesional" },
  { id: "def3", name: "Nicolás Figal", position: "Defensor", roleDetail: "Defensor central", status: "Profesional" },
  { id: "def4", name: "Leandro Lozano", position: "Defensor", roleDetail: "Lateral derecho", status: "Profesional" },
  { id: "def5", name: "Dylan Gorosito", position: "Defensor", roleDetail: "Lateral derecho", status: "Juvenil" },
  { id: "def6", name: "Marco Pellegrino", position: "Defensor", roleDetail: "Defensor central", status: "Profesional" },
  { id: "def7", name: "Malcom Braida", position: "Defensor", roleDetail: "Lateral izquierdo", status: "Profesional" },
  { id: "def8", name: "Ayrton Costa", position: "Defensor", roleDetail: "Central / Lateral", status: "Profesional" },
  { id: "def9", name: "Facundo Herrera", position: "Defensor", roleDetail: "Defensor central", status: "Juvenil" },
  { id: "def10", name: "Matías Satas", position: "Defensor", roleDetail: "Defensor central", status: "Juvenil" },

  // Volantes
  { id: "vol1", name: "Leandro Paredes", position: "Volante", roleDetail: "Mediocampista central", status: "Profesional" },
  { id: "vol2", name: "Santiago Ascacíbar", position: "Volante", roleDetail: "Mediocampista central", status: "Profesional" },
  { id: "vol3", name: "Rodrigo Battaglia", position: "Volante", roleDetail: "Volante / Defensor", status: "Profesional" },
  { id: "vol4", name: "Carlos Palacios", position: "Volante", roleDetail: "Volante ofensivo", status: "Profesional" },
  { id: "vol5", name: "Tomás Belmonte", position: "Volante", roleDetail: "Mediocampista central", status: "Profesional" },
  { id: "vol6", name: "Milton Delgado", position: "Volante", roleDetail: "Mediocampista central", status: "Juvenil" },
  { id: "vol7", name: "Camilo Rey Domenech", position: "Volante", roleDetail: "Mediocampista central", status: "Juvenil" },
  { id: "vol8", name: "Tomás Aranda", position: "Volante", roleDetail: "Volante ofensivo", status: "Juvenil" },
  { id: "vol9", name: "Williams Alarcón", position: "Volante", roleDetail: "Mediocampista central", status: "Profesional" },
  { id: "vol10", name: "Juan Ramírez", position: "Volante", roleDetail: "Mediocampista central", status: "Profesional" },

  // Delanteros
  { id: "del1", name: "Miguel Merentiel", position: "Delantero", roleDetail: "Centrodelantero", status: "Profesional" },
  { id: "del2", name: "Milton Giménez", position: "Delantero", roleDetail: "Centrodelantero", status: "Profesional" },
  { id: "del3", name: "Enner Valencia", position: "Delantero", roleDetail: "Centrodelantero", status: "Profesional" },
  { id: "del4", name: "Alan Velasco", position: "Delantero", roleDetail: "Extremo / Delantero", status: "Profesional" },
  { id: "del5", name: "Sebastián Villa", position: "Delantero", roleDetail: "Extremo", status: "Profesional" },
  { id: "del6", name: "Ángel Romero", position: "Delantero", roleDetail: "Delantero", status: "Profesional" },
  { id: "del7", name: "Adam Bareiro", position: "Delantero", roleDetail: "Centrodelantero", status: "Profesional" },
  { id: "del8", name: "Leonel Flores", position: "Delantero", roleDetail: "Delantero", status: "Juvenil" },
];

export const INITIAL_TRANSFERS: TransferMove[] = [
  {
    id: "tr1",
    kind: "Rumor",
    player: "Paulo Dybala",
    detail: "Sueño de mercado para mitad de 2027 (en danza en redes)",
    confirmed: false,
    dateLabel: "Dic 2026",
  },
];
