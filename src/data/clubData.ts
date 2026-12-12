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
