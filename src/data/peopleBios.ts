export interface PersonBio {
  name: string;
  avatar?: string;
  role: string;
  era: string;
  bocaCareer: string;
  proCareer: string;
}

export const PEOPLE_BIOS: Record<string, PersonBio> = {
  "Juan Román Riquelme": {
    name: "Juan Román Riquelme",
    avatar: "/images/idols/riquelme.jpg",
    role: "Enganche • Máximo Ídolo",
    era: "1996–2002 / 2007–2014",
    bocaCareer:
      "Disputó 388 partidos y ganó 11 títulos, incluidas 3 Copas Libertadores (2000, 2001 y 2007) y la Intercontinental 2000 ante Real Madrid. Es considerado el máximo referente futbolístico de la era moderna xeneize.",
    proCareer:
      "Surgió en Argentinos Juniors, brilló en FC Barcelona y Villarreal CF (llevándolo a semifinales de Champions League 2006) y cerró su carrera en Argentinos. Con la Selección Argentina ganó el Mundial Sub-20 1997 y el Oro Olímpico 2008.",
  },
  "Martín Palermo": {
    name: "Martín Palermo",
    avatar: "/images/idols/palermo.jpg",
    role: "Centrodelantero • Máximo Goleador Histórico",
    era: "1997–2000 / 2004–2011",
    bocaCareer:
      "Anotó 236 goles en 404 partidos oficiales y conquistó 13 títulos (2 Libertadores y la Intercontinental 2000 con dos tantos al Real Madrid). Posee el récord absoluto de goles en la historia de Boca.",
    proCareer:
      "Debutó en Estudiantes de La Plata y jugó en España en Villarreal, Betis y Alavés antes de volver a Boca. Con la Selección Argentina marcó el recordado gol agónico ante Perú en Eliminatorias y anotó en el Mundial Sudáfrica 2010.",
  },
  "Diego Armando Maradona": {
    name: "Diego Armando Maradona",
    avatar: "/images/idols/maradona.jpg",
    role: "Enganche • Ídolo Eterno",
    era: "1981 / 1995–1997",
    bocaCareer:
      "Llegó en 1981 para cumplir su sueño y ganó el Torneo Metropolitano de ese año formando una dupla inolvidable con Brindisi. Regresó en 1995 para cerrar su carrera profesional con la camiseta azul y oro.",
    proCareer:
      "Debutó en Argentinos Juniors y revolucionó el fútbol mundial en Barcelona, Napoli (2 Scudetti y Copa UEFA) y Sevilla. Campeón del Mundo 1986 y subcampeón 1990 con la Selección Argentina.",
  },
  "Carlos Bianchi": {
    name: "Carlos Bianchi",
    avatar: "/images/idols/bianchi.jpg",
    role: "Director Técnico • El Virrey",
    era: "1998–2001 / 2003–2004 / 2013–2014",
    bocaCareer:
      "Es el DT más ganador (9 títulos) y con más partidos dirigidos (413) en la historia de Boca. Conquistó 3 Copas Libertadores (2000, 2001, 2003), 2 Intercontinentales (ante Real Madrid y Milan) y 4 torneos locales.",
    proCareer:
      "Como delantero fue goleador histórico en Vélez Sarsfield y figura en Francia (Stade de Reims y PSG). Como técnico también ganó Libertadores e Intercontinental 1994 con Vélez y dirigió a la Roma y Atlético de Madrid.",
  },
  "Guillermo Barros Schelotto": {
    name: "Guillermo Barros Schelotto",
    avatar: "/images/idols/guillermo.jpg",
    role: "Delantero y DT • El Mellizo",
    era: "1997–2007 (Jug.) / 2016–2018 (DT)",
    bocaCareer:
      "Ganó 16 títulos como jugador (4 Libertadores y 2 Intercontinentales), siendo el segundo futbolista más laureado del club. Luego dirigió al equipo entre 2016 y 2018 obteniendo un bicampeonato local.",
    proCareer:
      "Comenzó en Gimnasia y Esgrima La Plata y tras su etapa en Boca fue MVP y campeón de la MLS con Columbus Crew. Como DT ganó la Copa Sudamericana 2013 con Lanús y dirigió a LA Galaxy y la Selección de Paraguay.",
  },
  "Carlos Tevez": {
    name: "Carlos Tevez",
    avatar: "/images/idols/tevez.jpg",
    role: "Delantero • El Apache",
    era: "2001–2004 / 2015–2016 / 2018–2021",
    bocaCareer:
      "Sumó 94 goles en 279 partidos y 11 títulos en tres ciclos distintos, incluyendo la Libertadores e Intercontinental 2003 y múltiples ligas locales.",
    proCareer:
      "Brilló en Corinthians, West Ham, Manchester United (Champions League 2008), Manchester City y Juventus, además de jugar en China. Con la Selección ganó el Oro Olímpico 2004 siendo goleador.",
  },
  "Sebastián Battaglia": {
    name: "Sebastián Battaglia",
    avatar: "/images/idols/battaglia.jpg",
    role: "Mediocampista • El Más Ganador",
    era: "1998–2003 / 2005–2013",
    bocaCareer:
      "Con 17 títulos oficiales es el futbolista con más vueltas olímpicas en la historia de Boca Juniors (4 Libertadores y 2 Intercontinentales). También dirigió al primer equipo en 2021–2022 ganando Copa Argentina y Copa de la Liga.",
    proCareer:
      "Formado en las inferiores de Boca, tuvo un paso por el Villarreal CF de España (2004–2005) antes de regresar al club de la Ribera hasta su retiro. Vistió la camiseta de la Selección Argentina.",
  },
  "Roberto Cherro": {
    name: "Roberto Cherro",
    avatar: "/images/idols/cherro.jpg",
    role: "Delantero • Cabecita de Oro",
    era: "1926–1938",
    bocaCareer:
      "Marcó 221 goles en 305 partidos oficiales y fue el máximo goleador histórico de Boca durante más de 70 años. Ganó 5 títulos locales entre el amateurismo y los inicios del profesionalismo.",
    proCareer:
      "Comenzó en Sportivo Barracas y Ferro Carril Oeste antes de consagrarse en Boca. Con la Selección Argentina ganó la Medalla de Plata en los Juegos Olímpicos de Ámsterdam 1928 y disputó el Mundial 1930.",
  },
  "Antonio Ubaldo Rattín": {
    name: "Antonio Ubaldo Rattín",
    avatar: "/images/idols/rattin.jpg",
    role: "Volante Central • El Rata",
    era: "1956–1970",
    bocaCareer:
      "Jugó toda su carrera en Boca: 382 partidos oficiales y 5 campeonatos ganados. Caudillo y capitán indiscutido de la década del 60.",
    proCareer:
      "Caso emblemático de jugador de un solo club ('one-club man'). Con la Selección Argentina disputó los Mundiales de Chile 1962 e Inglaterra 1966, donde fue capitán.",
  },
  "Ángel Clemente Rojas": {
    name: "Ángel Clemente Rojas",
    avatar: "/images/idols/rojitas.jpg",
    role: "Delantero / Enganche • Rojitas",
    era: "1963–1971",
    bocaCareer:
      "Símbolo máximo de la gambeta xeneize en los años 60. Conquistó 5 títulos locales y enamoró a La Bombonera con su quiebre de cintura.",
    proCareer:
      "Además de Boca, jugó en Deportivo Municipal de Perú, Racing Club, Nueva Chicago, Lanús y Argentino de Quilmes.",
  },
  "Roberto Mouzo": {
    name: "Roberto Mouzo",
    avatar: "/images/idols/mouzo.jpg",
    role: "Defensor • Récord de Presencias",
    era: "1971–1984",
    bocaCareer:
      "Con 426 partidos oficiales es el futbolista que más veces defendió la camiseta de Boca. Ganó 6 títulos, incluidos el bicampeonato de Libertadores 1977–1978 y la Intercontinental 1977.",
    proCareer:
      "Surgió de Boca y en el tramo final de su carrera jugó en Estudiantes de Río Cuarto y Atlanta. Integró la Selección Argentina en la Copa América 1975.",
  },
  "Blas Armando Giunta": {
    name: "Blas Armando Giunta",
    avatar: "/images/idols/giunta.jpg",
    role: "Mediocampista • Garra y Corazón",
    era: "1989–1993 / 1995–1997",
    bocaCareer:
      "Ídolo popular por su entrega total. Ganó la Supercopa 1989, Recopa 1990, Copa Master 1992 y el Apertura 1992 que cortó 11 años sin ligas locales.",
    proCareer:
      "Debutó en San Lorenzo y jugó en Cipolletti, Platense, Real Murcia (España), Toluca (México), Defensores de Belgrano y Ourense. Campeón de la Copa América 1991 con Argentina.",
  },
  "Óscar Córdoba": {
    name: "Óscar Córdoba",
    avatar: "/images/idols/cordoba.jpg",
    role: "Arquero • Campeón de Todo",
    era: "1997–2001",
    bocaCareer:
      "Figura determinante en las tandas de penales de las Libertadores 2000 y 2001 y arquero titular en la Intercontinental 2000 ante Real Madrid. Ganó 6 títulos en el club.",
    proCareer:
      "Brilló en América de Cali, Perugia (Italia), Beşiktaş (Turquía) y Millonarios. Con la Selección de Colombia fue campeón invicto de la Copa América 2001.",
  },
  "Hugo Benjamín Ibarra": {
    name: "Hugo Benjamín Ibarra",
    avatar: "/images/idols/ibarra.jpg",
    role: "Lateral Derecho • El Negro",
    era: "1998–2001 / 2002–2003 / 2005–2010",
    bocaCareer:
      "Ganó 15 títulos en Boca (4 Copas Libertadores y la Intercontinental 2000), siendo uno de los laterales más laureados de Sudamérica. También fue DT campeón de la Liga 2022.",
    proCareer:
      "Comenzó en Colón de Santa Fe y jugó en Europa en Porto (Portugal), Mónaco (finalista de Champions League 2004) y Espanyol de Barcelona.",
  },
  "Hugo Ibarra": {
    name: "Hugo Ibarra",
    avatar: "/images/idols/ibarra.jpg",
    role: "Lateral Derecho • El Negro",
    era: "1998–2001 / 2002–2003 / 2005–2010",
    bocaCareer:
      "Ganó 15 títulos en Boca (4 Copas Libertadores y la Intercontinental 2000), siendo uno de los laterales más laureados de Sudamérica. También fue DT campeón de la Liga 2022.",
    proCareer:
      "Comenzó en Colón de Santa Fe y jugó en Europa en Porto (Portugal), Mónaco (finalista de Champions League 2004) y Espanyol de Barcelona.",
  },
  "Jorge Bermúdez": {
    name: "Jorge Bermúdez",
    avatar: "/images/idols/bermudez.jpg",
    role: "Marcador Central • El Patrón",
    era: "1997–2001",
    bocaCareer:
      "Capitán y líder defensivo de la era Bianchi. Conquistó 6 títulos, levantando las Libertadores 2000 y 2001 y la Intercontinental 2000 en Tokio.",
    proCareer:
      "Jugó en Deportes Quindío, América de Cali, Benfica, Olympiacos (Grecia), Newell's y Barcelona de Ecuador. Referente de la Selección de Colombia.",
  },
  "Hugo Orlando Gatti": {
    name: "Hugo Orlando Gatti",
    avatar: "/images/idols/gatti.jpg",
    role: "Arquero • El Loco",
    era: "1976–1988",
    bocaCareer:
      "Segundo jugador con más partidos en Boca (417). Ganó 6 títulos, incluida la Libertadores 1977 (atajando el penal decisivo a Cruzeiro) y la Intercontinental 1977.",
    proCareer:
      "Revolucionó el puesto jugando como líbero con los pies. Debutó en Atlanta y pasó por River, Gimnasia y Unión de Santa Fe, alcanzando el récord de 765 partidos en Primera División argentina.",
  },
  "Francisco Varallo": {
    name: "Francisco Varallo",
    avatar: "/images/idols/varallo.jpg",
    role: "Delantero • Cañoncito",
    era: "1931–1939",
    bocaCareer:
      "Anotó 194 goles en 222 partidos oficiales, siendo el tercer goleador histórico del club y pieza clave de los títulos de 1931, 1934 y 1935.",
    proCareer:
      "Inició su carrera en Gimnasia y Esgrima La Plata. Con la Selección Argentina disputó la final del primer Mundial en Uruguay 1930 y ganó el Sudamericano 1937.",
  },
  "Domingo Tarasconi": {
    name: "Domingo Tarasconi",
    avatar: "/images/idols/tarasconi.jpg",
    role: "Delantero • Goleador de los años 20",
    era: "1922–1932",
    bocaCareer:
      "Convirtió 193 goles en 236 partidos oficiales y ganó 11 títulos en la etapa amateur y el primer campeonato profesional de 1931.",
    proCareer:
      "Surgió en Atlanta y luego de Boca pasó por Newell's, General San Martín y Argentinos Juniors. Fue goleador de los Juegos Olímpicos de Ámsterdam 1928 con 11 tantos.",
  },
  "Jaime Sarlanga": {
    name: "Jaime Sarlanga",
    avatar: "/images/idols/sarlanga.jpg",
    role: "Centrodelantero • Piraña",
    era: "1940–1948",
    bocaCareer:
      "Anotó 128 goles en 220 partidos y fue el goleador del tricampeonato local de los años 40 (1940, 1943 y 1944).",
    proCareer:
      "Debutó en Tigre, pasó por Ferro Carril Oeste y tras su ciclo dorado en Boca jugó en Gimnasia y Esgrima La Plata.",
  },
  "Mario Boyé": {
    name: "Mario Boyé",
    avatar: "/images/idols/boye.jpg",
    role: "Puntero Derecho • El Atómico",
    era: "1941–1949 / 1955",
    bocaCareer:
      "Famoso por la potencia de su remate, marcó 124 goles en 228 encuentros y ganó los campeonatos de 1943 y 1944.",
    proCareer:
      "Jugó en Genoa (Italia), Racing Club (campeón 1950–1951), Millonarios de Colombia y Huracán. Ganó tres Copas América con Argentina (1945, 1946 y 1947).",
  },
  "Delfín Benítez Cáceres": {
    name: "Delfín Benítez Cáceres",
    avatar: "/images/idols/benitez-caceres.jpg",
    role: "Delantero Paraguayo • El Machetero",
    era: "1932–1939",
    bocaCareer:
      "Anotó 115 goles en 176 partidos con la azul y oro y fue bicampeón de Primera División en 1934 y 1935.",
    proCareer:
      "Comenzó en Libertad de Paraguay y también brilló en Racing Club y Ferro. Disputó el Mundial de 1930 con la Selección de Paraguay.",
  },
  "Pío Corcuera": {
    name: "Pío Corcuera",
    avatar: "/images/idols/corcuera.jpg",
    role: "Delantero • Goleador de los 40",
    era: "1941–1948",
    bocaCareer:
      "Marcó 98 goles en 187 partidos y formó parte del ataque campeón de 1943 y 1944 junto a Sarlanga y Boyé.",
    proCareer:
      "Surgió en las divisiones juveniles de Boca y tras su etapa en el club jugó en Gimnasia y Esgrima La Plata.",
  },
  "Pedro Calomino": {
    name: "Pedro Calomino",
    avatar: "/images/idols/calomino.jpg",
    role: "Wing Derecho • Primer Gran Ídolo",
    era: "1911–1924",
    bocaCareer:
      "Pionero de Boca Juniors en el amateurismo: 96 goles en 228 partidos, 9 títulos y creador popular de la bicicleta.",
    proCareer:
      "Jugó casi toda su carrera en Boca (con breves pasos por Argentino de Quilmes e Hispano Argentino). Con la Selección Argentina ganó el Sudamericano 1921.",
  },
  "Juan Carlos Lorenzo": {
    name: "Juan Carlos Lorenzo",
    avatar: "/images/idols/lorenzo.jpg",
    role: "Director Técnico • El Toto",
    era: "1976–1979 / 1987",
    bocaCareer:
      "Revolucionó al club ganando 5 títulos: bicampeón local en 1976, bicampeón de América en 1977 y 1978 y primer Campeón del Mundo en 1977.",
    proCareer:
      "Como futbolista jugó en Chacarita, Boca, Sampdoria, Atlético de Madrid y Mallorca. Como DT dirigió a la Selección Argentina en los Mundiales 1962 y 1966, además de Lazio, Roma y San Lorenzo.",
  },
  "Alfio Basile": {
    name: "Alfio Basile",
    avatar: "/images/idols/basile.jpg",
    role: "Director Técnico • El Coco",
    era: "2005–2006 / 2009–2010",
    bocaCareer:
      "En su primer ciclo ganó los 5 títulos que disputó de manera consecutiva: Apertura 2005, Clausura 2006, Sudamericana 2005 y Recopas 2005 y 2006.",
    proCareer:
      "Como defensor fue campeón del mundo con Racing en 1967 y jugó en Huracán. Como DT ganó dos Copas América con la Selección Argentina (1991 y 1993) y dirigió a Racing, San Lorenzo, Vélez y Atlético de Madrid.",
  },
  "Rodolfo Arruabarrena": {
    name: "Rodolfo Arruabarrena",
    avatar: "/images/idols/arruabarrena.jpg",
    role: "Lateral Izquierdo y DT • El Vasco",
    era: "1993–2000 (Jug.) / 2014–2016 / 2026 (DT)",
    bocaCareer:
      "Formado en el club, ganó la Libertadores 2000 marcando dos goles en la final ante Palmeiras. Como DT sumó múltiples vueltas olímpicas locales e internacionales.",
    proCareer:
      "Tuvo una extensa carrera en Europa en Villarreal (semifinalista de Champions 2006) y AEK Atenas, y cerró en Tigre. Como entrenador también dirigió en Emiratos Árabes, Qatar y Egipto.",
  },
  "Mario Fortunato": {
    name: "Mario Fortunato",
    avatar: "/images/idols/fortunato.jpg",
    role: "Director Técnico • Pionero Ganador",
    era: "1930–1936 / 1942 / 1946 / 1953–1956",
    bocaCareer:
      "Dirigió 330 partidos oficiales (segundo DT con más presencias) y ganó 4 campeonatos de Primera División (1930, 1931, 1934 y 1935).",
    proCareer:
      "Como mediocampista jugó en Huracán y Boca antes de convertirse en uno de los entrenadores más exitosos de la historia temprana del profesionalismo argentino.",
  },
  "Alfredo Di Stéfano": {
    name: "Alfredo Di Stéfano",
    avatar: "/images/idols/di-stefano.jpg",
    role: "Director Técnico • La Saeta Rubia",
    era: "1969 / 1985",
    bocaCareer:
      "En 1969 dirigió a un Boca inolvidable que ganó el Torneo Nacional (dando la vuelta olímpica en el Monumental) y la primera Copa Argentina de la historia.",
    proCareer:
      "Leyenda mundial como jugador en River, Millonarios y Real Madrid (5 Copas de Europa consecutivas). Como entrenador también fue campeón con Valencia y River.",
  },
  "Silvio Marzolini": {
    name: "Silvio Marzolini",
    avatar: "/images/idols/marzolini.jpg",
    role: "Lateral Izquierdo y DT",
    era: "1960–1972 (Jug.) / 1981 / 1995 (DT)",
    bocaCareer:
      "Disputó 408 partidos y ganó 6 títulos como jugador. Como entrenador dirigió al Boca campeón del Metropolitano 1981 con Maradona y Brindisi.",
    proCareer:
      "Debutó en Ferro Carril Oeste. Fue elegido el mejor lateral izquierdo del Mundial de Inglaterra 1966 con la Selección Argentina.",
  },
  "Carlos Navarro Montoya": {
    name: "Carlos Navarro Montoya",
    avatar: "/images/idols/navarro-montoya.jpg",
    role: "Arquero • El Mono",
    era: "1988–1996",
    bocaCareer:
      "Atajó 400 partidos oficiales en Boca (incluyendo 180 consecutivos, récord del club) y ganó 5 títulos (Supercopa 1989, Recopa 1990, Apertura 1992 y Copa de Oro 1993).",
    proCareer:
      "Surgió en Vélez y luego de Boca jugó en Extremadura, Mérida y Tenerife (España), Chacarita, Independiente, Gimnasia y Atlético Paranaense.",
  },
  "Ernesto Lazzatti": {
    name: "Ernesto Lazzatti",
    avatar: "/images/idols/lazzatti.jpg",
    role: "Volante Central • El Pibe de Oro",
    era: "1934–1947",
    bocaCareer:
      "Disputó 379 partidos con una sola camiseta (jamás fue expulsado) y ganó 5 campeonatos locales. También fue DT campeón en 1954.",
    proCareer:
      "Jugó prácticamente toda su carrera en Boca Juniors (cerrando brevemente en Danubio de Uruguay) y ganó el Sudamericano 1937 con Argentina.",
  },
  "Rubén Suñé": {
    name: "Rubén Suñé",
    avatar: "/images/idols/sune.jpg",
    role: "Volante Central • El Chapa",
    era: "1967–1972 / 1976–1980",
    bocaCareer:
      "Jugó 377 partidos y ganó 8 títulos. Autor del mítico gol de tiro libre en la final del Nacional 1976 y capitán del bicampeonato de Libertadores 1977–1978 e Intercontinental 1977.",
    proCareer:
      "Además de sus dos etapas en Boca, jugó en Huracán, Unión de Santa Fe y San Lorenzo.",
  },
  "Natalio Pescia": {
    name: "Natalio Pescia",
    avatar: "/images/idols/pescia.jpg",
    role: "Volante Izquierdo • Símbolo de la 12",
    era: "1942–1956",
    bocaCareer:
      "Disputó 365 partidos y ganó 3 campeonatos locales en Boca, club del que jamás se fue. La segunda bandeja norte de La Bombonera lleva su nombre.",
    proCareer:
      "Jugador de un solo club en toda su trayectoria profesional. Con la Selección Argentina ganó los Sudamericanos de 1945, 1946 y 1947.",
  },
  "Rogelio Domínguez": {
    name: "Rogelio Domínguez",
    avatar: "/images/idols/rogelio-dominguez.jpg",
    role: "Director Técnico",
    era: "1973–1975",
    bocaCareer:
      "Dirigió 195 partidos oficiales en Boca Juniors (cuarto entrenador con más presencias en la historia del club), promoviendo un fútbol ofensivo.",
    proCareer:
      "Como arquero brilló en Racing Club y ganó 3 Copas de Europa con el Real Madrid. Como DT también dirigió a San Lorenzo, Racing, Gimnasia y Atlético Tucumán.",
  },
  "Roberto Abbondanzieri": {
    name: "Roberto Abbondanzieri",
    avatar: "/images/idols/abbondanzieri.jpg",
    role: "Arquero • El Pato",
    era: "1997–2006 / 2009–2010",
    bocaCareer:
      "Ganó 14 títulos en Boca (3 Libertadores, 2 Intercontinentales y 2 Sudamericanas), siendo héroe en la definición por penales ante Milan en Yokohama 2003.",
    proCareer:
      "Debutó en Rosario Central, jugó en Getafe de España (donde ganó el Trofeo Zamora) e Internacional de Porto Alegre (Libertadores 2010). Fue el arquero titular de Argentina en el Mundial 2006.",
  },
  "Miguel Ángel Russo": {
    name: "Miguel Ángel Russo",
    avatar: "/images/idols/russo.jpg",
    role: "Director Técnico • Campeón de América 2007",
    era: "2007 / 2020–2021",
    bocaCareer:
      "Condujo a Boca a la sexta Copa Libertadores en 2007 (5-0 global a Grêmio) y en su segundo ciclo ganó la Superliga 2019/20 y la Copa Diego Maradona 2020.",
    proCareer:
      "Como futbolista jugó toda su carrera en Estudiantes de La Plata (418 partidos). Como entrenador dirigió a Rosario Central, Vélez, San Lorenzo, Millonarios (Colombia) y Cerro Porteño.",
  },
  "Julio César Falcioni": {
    name: "Julio César Falcioni",
    avatar: "/images/idols/falcioni.jpg",
    role: "Director Técnico",
    era: "2011–2012",
    bocaCareer:
      "Dirigió al Boca campeón invicto del Torneo Apertura 2011 (12 puntos de ventaja) y conquistó la Copa Argentina 2012, además de alcanzar la final de la Libertadores 2012.",
    proCareer:
      "Como arquero brilló en Vélez Sarsfield y América de Cali. Como DT fue campeón con Banfield en 2009 y dirigió a Independiente, Colón y Universidad Católica.",
  },
  "Óscar Washington Tabárez": {
    name: "Óscar Washington Tabárez",
    avatar: "/images/idols/tabarez.jpg",
    role: "Director Técnico • El Maestro",
    era: "1991–1993 / 2002",
    bocaCareer:
      "Dirigió 195 partidos en Boca y conquistó el Torneo Apertura 1992 que cortó 11 años sin títulos locales, además de la Copa Master 1992.",
    proCareer:
      "Histórico entrenador de la Selección de Uruguay (campeón de la Copa América 2011 y 4° puesto en el Mundial 2010), además de dirigir a Peñarol, Milan y Oviedo.",
  },
  "Alfredo Garasini": {
    name: "Alfredo Garasini",
    avatar: "/images/idols/garasini.jpg",
    role: "Delantero y Director Técnico",
    era: "1916–1928 (Jug.) / 1943–1946 (DT)",
    bocaCareer:
      "Como jugador ganó múltiples títulos en el amateurismo; como DT dirigió 142 partidos y condujo al Boca bicampeón de 1943 y 1944.",
    proCareer:
      "Leyenda integral del club en sus primeras décadas. Como futbolista también integró la Selección Argentina.",
  },
  "José D'Amico": {
    name: "José D'Amico",
    avatar: "/images/idols/damico.jpg",
    role: "Director Técnico",
    era: "1960–1963 / 1968",
    bocaCareer:
      "Dirigió 124 partidos oficiales y fue campeón del recordado Torneo 1962 (penal atajado por Roma a Delem) y subcampeón de América en 1963.",
    proCareer:
      "Dirigió a Chacarita, Racing, Ferro, Banfield y la Selección Argentina.",
  },
  "Bernardo Gandulla": {
    name: "Bernardo Gandulla",
    avatar: "/images/idols/gandulla.jpg",
    role: "Delantero y Director Técnico",
    era: "1940–1943 (Jug.) / 1957–1958 (DT)",
    bocaCareer:
      "Campeón como jugador en 1940 y 1943 (anotó en la inauguración de La Bombonera) y entrenador de 114 partidos oficiales en el club.",
    proCareer:
      "Brilló en Ferro Carril Oeste y Vasco da Gama de Brasil antes de llegar a Boca.",
  },
  "José María Calvo": {
    name: "José María Calvo",
    avatar: "/images/idols/calvo.jpg",
    role: "Defensor • El Pampa",
    era: "2000–2011",
    bocaCareer:
      "Multicampeón polifuncional de la era dorada: sumó 12 títulos oficiales con Boca entre ligas locales, Libertadores, Sudamericanas, Recopas e Intercontinental.",
    proCareer:
      "Formado en Boca Juniors, también tuvo un paso por Gimnàstic de Tarragona y Recreativo de Huelva en España antes de regresar al club.",
  },
  "Rolando Schiavi": {
    name: "Rolando Schiavi",
    avatar: "/images/idols/schiavi.jpg",
    role: "Defensor Central • El Flaco",
    era: "2001–2005 / 2011–2012",
    bocaCareer:
      "Baluarte defensivo ganador de 10 títulos en Boca, incluidas la Libertadores e Intercontinental 2003, el Apertura 2011 invicto y la Copa Argentina 2012.",
    proCareer:
      "Debutó en Argentino de Rosario, brilló en Argentinos Juniors, Hércules (España), Grêmio y Newell's Old Boys (Libertadores 2009 con Estudiantes).",
  },
  "Marcelo Delgado": {
    name: "Marcelo Delgado",
    avatar: "/images/idols/delgado.jpg",
    role: "Delantero • El Chelo",
    era: "2000–2003 / 2005–2006",
    bocaCareer:
      "Especialista en tres dedos y noches coperas: ganó 10 títulos en Boca (3 Libertadores y 2 Intercontinentales), siendo goleador de la Libertadores 2003.",
    proCareer:
      "Surgió en Rosario Central, fue figura en Racing Club y Cruz Azul (México), y disputó el Mundial de Francia 1998 con la Selección Argentina.",
  },
};

export function getPersonBio(name: string): PersonBio | null {
  return PEOPLE_BIOS[name] ?? null;
}

export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] ?? ""}${parts[parts.length - 1][0] ?? ""}`.toUpperCase();
}
