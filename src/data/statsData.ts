export interface TitleItem {
  id: string;
  name: string;
  scope: "Local" | "Internacional";
  type: "Liga" | "Copa";
  count: number;
  years: string;
  editions: string[];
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

export interface TopAppearance {
  rank: number;
  name: string;
  matches: number;
  era: string;
}

export interface TopTitlePlayer {
  rank: number;
  name: string;
  titles: number;
  era: string;
}

// Fuente oficial verificada: https://www.bocajuniors.com.ar/titulos (77 estrellas • 0 descensos)
export const PALMARES_LIST: TitleItem[] = [
  {
    id: "t1",
    name: "Ligas Nacionales (6 Amateur + 30 Profesional)",
    scope: "Local",
    type: "Liga",
    count: 36,
    years: "1919 – 2026",
    editions: [
      "1919 (Amateur)",
      "1920 (Amateur)",
      "1923 (Amateur)",
      "1924 (Amateur)",
      "1926 (Amateur)",
      "1930 (Amateur)",
      "1931 (Primera División)",
      "1934 (Primera División)",
      "1935 (Primera División)",
      "1940 (Primera División)",
      "1943 (Primera División)",
      "1944 (Primera División)",
      "1954 (Primera División)",
      "1962 (Primera División)",
      "1964 (Primera División)",
      "1965 (Primera División)",
      "1969 (Torneo Nacional)",
      "1970 (Torneo Nacional)",
      "1976 (Metropolitano)",
      "1976 (Torneo Nacional)",
      "1981 (Metropolitano)",
      "1992 (Apertura)",
      "1998 (Apertura)",
      "1999 (Clausura)",
      "2000 (Apertura)",
      "2003 (Apertura)",
      "2005 (Apertura)",
      "2006 (Clausura)",
      "2008 (Apertura)",
      "2011 (Apertura invicto)",
      "2015 (Primera División)",
      "2016–17 (Primera División)",
      "2017–18 (Superliga)",
      "2019–20 (Superliga)",
      "2022 (Liga Profesional)",
      "2026 (Liga Profesional)",
    ],
  },
  {
    id: "t2",
    name: "Copas Nacionales",
    scope: "Local",
    type: "Copa",
    count: 18,
    years: "1919 – 2026",
    editions: [
      "1919 — Copa Competencia Jockey Club",
      "1919 — Copa Carlos Ibarguren",
      "1923 — Copa Carlos Ibarguren",
      "1924 — Copa Carlos Ibarguren",
      "1925 — Copa Competencia Jockey Club",
      "1926 — Copa Estímulo",
      "1940 — Copa Carlos Ibarguren",
      "1944 — Copa Carlos Ibarguren",
      "1946 — Copa de Competencia Británica",
      "1969 — Copa Argentina",
      "2011–12 — Copa Argentina",
      "2014–15 — Copa Argentina",
      "2018 — Supercopa Argentina (disp. 2019)",
      "2020 — Copa de la Liga (Diego Maradona)",
      "2019–20 — Copa Argentina (disp. 2021)",
      "2022 — Copa de la Liga Profesional",
      "2022 — Supercopa Argentina (disp. 2023)",
      "2026 — Copa Argentina",
    ],
  },
  {
    id: "t3",
    name: "Copa Libertadores",
    scope: "Internacional",
    type: "Copa",
    count: 6,
    years: "1977, 1978, 2000, 2001, 2003, 2007",
    editions: ["1977", "1978", "2000", "2001", "2003", "2007"],
  },
  {
    id: "t4",
    name: "Copa Intercontinental",
    scope: "Internacional",
    type: "Copa",
    count: 3,
    years: "1977, 2000, 2003",
    editions: ["1977", "2000", "2003"],
  },
  {
    id: "t5",
    name: "Copa Sudamericana",
    scope: "Internacional",
    type: "Copa",
    count: 3,
    years: "2004, 2005, 2026",
    editions: ["2004", "2005", "2026"],
  },
  {
    id: "t6",
    name: "Recopa Sudamericana",
    scope: "Internacional",
    type: "Copa",
    count: 4,
    years: "1990, 2005, 2006, 2008",
    editions: ["1990", "2005", "2006", "2008"],
  },
  {
    id: "t7",
    name: "Supercopa",
    scope: "Internacional",
    type: "Copa",
    count: 1,
    years: "1989",
    editions: ["1989"],
  },
  {
    id: "t8",
    name: "Copa Master",
    scope: "Internacional",
    type: "Copa",
    count: 1,
    years: "1992",
    editions: ["1992"],
  },
  {
    id: "t9",
    name: "Copa de Oro Nicolás Leoz",
    scope: "Internacional",
    type: "Copa",
    count: 1,
    years: "1993",
    editions: ["1993"],
  },
  {
    id: "t10",
    name: "Copa Confraternidad",
    scope: "Internacional",
    type: "Copa",
    count: 2,
    years: "1945, 1946",
    editions: ["1945", "1946"],
  },
  {
    id: "t11",
    name: "Copa de Honor",
    scope: "Internacional",
    type: "Copa",
    count: 1,
    years: "1920",
    editions: ["1920"],
  },
  {
    id: "t12",
    name: "Copa Competencia",
    scope: "Internacional",
    type: "Copa",
    count: 1,
    years: "1919",
    editions: ["1919"],
  },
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
  { rank: 2, name: "Mario Fortunato", titles: 6, highlight: "4 Campeonatos de Primera División + Copas Nacionales (1930–1935)" },
  { rank: 3, name: "Juan Carlos Lorenzo", titles: 5, highlight: "2 Libertadores • 1 Intercontinental • 2 Torneos Locales" },
  { rank: 4, name: "Alfio Basile", titles: 5, highlight: "2 Recopas • 1 Sudamericana • 2 Torneos Locales" },
  { rank: 5, name: "Rodolfo Arruabarrena", titles: 5, highlight: "Liga 2015 y 2026 • Copa Argentina 2015 y 2026 • Sudamericana 2026" },
  { rank: 6, name: "Miguel Ángel Russo", titles: 4, highlight: "Libertadores 2007 • Superliga 2019/20 • Copa Maradona 2020 • Copa Arg. 2020" },
  { rank: 7, name: "Alfredo Di Stéfano", titles: 2, highlight: "Nacional 1969 • Copa Argentina 1969" },
  { rank: 8, name: "Guillermo Barros Schelotto", titles: 2, highlight: "Bicampeón Primera División (2016–17 / 2017–18)" },
  { rank: 9, name: "Julio César Falcioni", titles: 2, highlight: "Apertura 2011 (invicto) • Copa Argentina 2012" },
  { rank: 10, name: "Sebastián Battaglia", titles: 2, highlight: "Copa Argentina 2021 • Copa de la Liga 2022" },
];

export const TOP_APPEARANCES_PLAYERS: TopAppearance[] = [
  { rank: 1, name: "Roberto Mouzo", matches: 426, era: "1971–1984" },
  { rank: 2, name: "Hugo Orlando Gatti", matches: 417, era: "1976–1988" },
  { rank: 3, name: "Silvio Marzolini", matches: 408, era: "1960–1972" },
  { rank: 4, name: "Martín Palermo", matches: 404, era: "1997–2011" },
  { rank: 5, name: "Carlos Navarro Montoya", matches: 400, era: "1988–1996" },
  { rank: 6, name: "Juan Román Riquelme", matches: 388, era: "1996–2014" },
  { rank: 7, name: "Antonio Ubaldo Rattín", matches: 382, era: "1956–1970" },
  { rank: 8, name: "Ernesto Lazzatti", matches: 379, era: "1934–1947" },
  { rank: 9, name: "Rubén Suñé", matches: 377, era: "1967–1980" },
  { rank: 10, name: "Natalio Pescia", matches: 365, era: "1942–1956" },
];

export const TOP_APPEARANCES_MANAGERS: TopAppearance[] = [
  { rank: 1, name: "Carlos Bianchi", matches: 413, era: "1998–2001 / 2003–2004 / 2013–2014" },
  { rank: 2, name: "Mario Fortunato", matches: 330, era: "1930–1956" },
  { rank: 3, name: "Juan Carlos Lorenzo", matches: 289, era: "1976–1979 / 1987" },
  { rank: 4, name: "Rogelio Domínguez", matches: 195, era: "1973–1975" },
  { rank: 5, name: "Óscar Washington Tabárez", matches: 195, era: "1991–1993 / 2002" },
  { rank: 6, name: "Alfredo Garasini", matches: 142, era: "1943–1946" },
  { rank: 7, name: "Miguel Ángel Russo", matches: 137, era: "2007 / 2020–2021" },
  { rank: 8, name: "Guillermo Barros Schelotto", matches: 135, era: "2016–2018" },
  { rank: 9, name: "José D'Amico", matches: 124, era: "1960–1963 / 1968" },
  { rank: 10, name: "Bernardo Gandulla", matches: 114, era: "1957–1958" },
];

export const TOP_TITLE_PLAYERS: TopTitlePlayer[] = [
  { rank: 1, name: "Sebastián Battaglia", titles: 17, era: "1998–2013" },
  { rank: 2, name: "Guillermo Barros Schelotto", titles: 16, era: "1997–2007" },
  { rank: 3, name: "Hugo Ibarra", titles: 15, era: "1998–2010" },
  { rank: 4, name: "Roberto Abbondanzieri", titles: 14, era: "1997–2010" },
  { rank: 5, name: "Martín Palermo", titles: 13, era: "1997–2011" },
  { rank: 6, name: "José María Calvo", titles: 12, era: "2000–2011" },
  { rank: 7, name: "Juan Román Riquelme", titles: 11, era: "1996–2014" },
  { rank: 8, name: "Carlos Tevez", titles: 11, era: "2001–2021" },
  { rank: 9, name: "Rolando Schiavi", titles: 10, era: "2001–2005 / 2011–2012" },
  { rank: 10, name: "Marcelo Delgado", titles: 10, era: "2000–2003 / 2005–2006" },
];
