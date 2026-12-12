export interface PollOption {
  id: string;
  label: string;
  votes: number;
}

export interface CommunityPoll {
  id: string;
  question: string;
  subscribersOnly: boolean;
  closed: boolean;
  createdAt: string;
  options: PollOption[];
  voterIds: string[];
}

export interface CommunityRankings {
  idols: PollOption[];
  dts: PollOption[];
  idolVoterIds: string[];
  dtVoterIds: string[];
}

export interface ProdePrediction {
  userId: string;
  displayName: string;
  bocaGoals: number;
  rivalGoals: number;
  points?: number;
  updatedAt: string;
}

export interface ProdeMatch {
  id: string;
  rival: string;
  competition: string;
  isoDate: string;
  status: "open" | "closed" | "scored";
  realBocaGoals?: number;
  realRivalGoals?: number;
  predictions: ProdePrediction[];
}

export const DEFAULT_POLL: CommunityPoll = {
  id: "poll-inicial-bmd",
  question: "¿Cuál fue la noche más inolvidable de nuestra historia?",
  subscribersOnly: false,
  closed: false,
  createdAt: "2026-12-12T00:00:00.000Z",
  options: [
    { id: "opt1", label: "Madrid 2000 (2-1 al Real Madrid)", votes: 0 },
    { id: "opt2", label: "Yokohama 2003 (Penales vs. Milan)", votes: 0 },
    { id: "opt3", label: "Palmeiras 2000 / 2001 (La Bombonera y Morumbí)", votes: 0 },
    { id: "opt4", label: "Copa Libertadores 2007 (Recital de Román)", votes: 0 },
  ],
  voterIds: [],
};

export const DEFAULT_RANKINGS: CommunityRankings = {
  idols: [
    { id: "r1", label: "Juan Román Riquelme", votes: 0 },
    { id: "r2", label: "Martín Palermo", votes: 0 },
    { id: "r3", label: "Diego Armando Maradona", votes: 0 },
    { id: "r4", label: "Guillermo Barros Schelotto", votes: 0 },
  ],
  dts: [
    { id: "d1", label: "Carlos Bianchi", votes: 0 },
    { id: "d2", label: "Juan Carlos 'Toto' Lorenzo", votes: 0 },
    { id: "d3", label: "Alfio 'Coco' Basile", votes: 0 },
    { id: "d4", label: "Guillermo Barros Schelotto", votes: 0 },
  ],
  idolVoterIds: [],
  dtVoterIds: [],
};

export function computeProdePoints(
  predBoca: number,
  predRival: number,
  realBoca: number,
  realRival: number
): number {
  if (predBoca === realBoca && predRival === realRival) return 3;
  const predDiff = Math.sign(predBoca - predRival);
  const realDiff = Math.sign(realBoca - realRival);
  return predDiff === realDiff ? 1 : 0;
}
