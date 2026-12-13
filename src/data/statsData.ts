export interface TitleItem {
  id: string;
  name: string;
  scope: "Local" | "Internacional";
  type: "Liga" | "Copa";
  count: number;
  years: string;
}

export interface TopScorer {
  rank: number;
  name: string;
  goals: number;
  matches: number;
  era: string;
}

export interface TopManager {
  rank: number;
  name: string;
  titles: number;
  highlight: string;
}

// Fuente oficial verificada: https://www.bocajuniors.com.ar/titulos (77 estrellas • 0 descensos)
export const PALMARES_LIST: TitleItem[] = [
  { id: "t1", name: "Ligas Nacionales (6 Amateur + 30 Profesional)", scope: "Local", type: "Liga", count: 36, years: "1919 – 2026" },
  { id: "t2", name: "Copas Nacionales", scope: "Local", type: "Copa", count: 18, years: "1919 – 2026" },
  { id: "t3", name: "Copa Libertadores", scope: "Internacional", type: "Copa", count: 6, years: "1977, 1978, 2000, 2001, 2003, 2007" },
  { id: "t4", name: "Copa Intercontinental", scope: "Internacional", type: "Copa", count: 3, years: "1977, 2000, 2003" },
  { id: "t5", name: "Copa Sudamericana", scope: "Internacional", type: "Copa", count: 3, years: "2004, 2005, 2026" },
  { id: "t6", name: "Recopa Sudamericana", scope: "Internacional", type: "Copa", count: 4, years: "1990, 2005, 2006, 2008" },
  { id: "t7", name: "Supercopa", scope: "Internacional", type: "Copa", count: 1, years: "1989" },
  { id: "t8", name: "Copa Master", scope: "Internacional", type: "Copa", count: 1, years: "1992" },
  { id: "t9", name: "Copa de Oro Nicolás Leoz", scope: "Internacional", type: "Copa", count: 1, years: "1993" },
  { id: "t10", name: "Copa Confraternidad", scope: "Internacional", type: "Copa", count: 2, years: "1945, 1946" },
  { id: "t11", name: "Copa de Honor", scope: "Internacional", type: "Copa", count: 1, years: "1920" },
  { id: "t12", name: "Copa Competencia", scope: "Internacional", type: "Copa", count: 1, years: "1919" },
];

export const TOP_SCORERS: TopScorer[] = [
  { rank: 1, name: "Martín Palermo", goals: 236, matches: 404, era: "1997–2000 / 2004–2011" },
  { rank: 2, name: "Roberto Cherro", goals: 221, matches: 305, era: "1926–1938" },
  { rank: 3, name: "Francisco Varallo", goals: 194, matches: 222, era: "1931–1939" },
  { rank: 4, name: "Domingo Tarasconi", goals: 193, matches: 236, era: "1922–1932" },
  { rank: 5, name: "Jaime Sarlanga", goals: 128, matches: 220, era: "1940–1948" },
  { rank: 6, name: "Mario Boyé", goals: 124, matches: 228, era: "1941–1949 / 1955" },
  { rank: 7, name: "Delfín Benítez Cáceres", goals: 115, matches: 176, era: "1932–1939" },
  { rank: 8, name: "Pío Corcuera", goals: 98, matches: 187, era: "1941–1948" },
  { rank: 9, name: "Pedro Calomino", goals: 96, matches: 228, era: "1911–1924" },
  { rank: 10, name: "Carlos Tevez", goals: 94, matches: 279, era: "2001–2004 / 2015–2021" },
];

export const TOP_MANAGERS: TopManager[] = [
  { rank: 1, name: "Carlos Bianchi", titles: 9, highlight: "3 Libertadores • 2 Intercontinentales • 4 Torneos Locales" },
  { rank: 2, name: "Juan Carlos Lorenzo", titles: 5, highlight: "2 Libertadores • 1 Intercontinental • 2 Torneos Locales" },
  { rank: 3, name: "Alfio Basile", titles: 5, highlight: "2 Recopas • 1 Sudamericana • 2 Torneos Locales" },
  { rank: 4, name: "Rodolfo Arruabarrena", titles: 5, highlight: "Liga 2015 y 2026 • Copa Argentina 2015 y 2026 • Sudamericana 2026" },
  { rank: 5, name: "Mario Fortunato", titles: 4, highlight: "4 Campeonatos de Primera División (1930–1935)" },
  { rank: 6, name: "Alfredo Di Stéfano", titles: 2, highlight: "Nacional 1969 • Copa Argentina 1969" },
  { rank: 7, name: "Guillermo Barros Schelotto", titles: 2, highlight: "Bicampeón Primera División (2016–17 / 2017–18)" },
];
