/* ===================================
   DATA-GOLES-PROPIA.JS
   Goles en propia puerta de jugadores RIVALES que subieron al marcador
   del Real Oviedo.

   Para qué sirve: esos goles no son de ningún jugador del Oviedo, así
   que no aparecen en el "partidos[]" de nadie y el partido se quedaba
   sin autor del gol (p. ej. el 0-1 en El Molinón de 2022). Con esta
   lista, el nombre sale en todos los sitios donde se ven goleadores:
     - páginas de cada partido (partidos/...html) — hay que regenerar
       con `npm run subir` (o `npm run generar`),
     - buscador (buscador.html),
     - chat "Pregúntale al Carbayón".
   NO cuentan para los rankings de goleadores del Oviedo ni para las
   estadísticas de ningún jugador.

   CÓMO AÑADIR UNO — un objeto por gol (o por jugador, con "goles: 2"
   si marcó dos en propia en el mismo partido):
     {
       fecha: 'AAAA-MM-DD',          // la del partido, igual que en los datos
       jugador: 'Berrocal',          // como se le conoce (apodo)
       equipo: 'Real Sporting de Gijón', // su equipo (opcional, informativo)
       minuto: 30,                   // opcional
       goles: 1,                     // opcional, por defecto 1
       fuente: 'https://...',        // opcional: dónde se comprobó
     },
   El Oviedo no juega dos partidos el mismo día, así que la fecha basta
   para saber de qué partido es. Si la fecha no coincide con ningún
   partido, el generador lo avisa con un ⚠ al regenerar.

   PARA ENCONTRARLOS: `npm run revisar-goles` lista los partidos con
   goles del Oviedo sin autor, y en realoviedo.info (página de cada
   temporada) los goles en propia salen como "Fulano (en p.p.)".
   Guía completa paso a paso: LEEME.md, sección 20.
   =================================== */

/* global CLUB_DATA */

CLUB_DATA.golesEnPropia = [
  // ── 1983/84 ───────────────────────────────────────────────
  {
    fecha: '1984-05-12',
    jugador: 'Juanito',
    equipo: 'Castilla C.F.',
    minuto: 75,
    // Fuente: resumen de la temporada del usuario («goles p.p.:
    // "JUANITO" (CASTILLA)»); el acta de BDFutbol se lo da a Boro.
  },
  // ── 1985/86 ───────────────────────────────────────────────
  {
    fecha: '1985-09-18',
    jugador: 'Miguel',
    equipo: 'Sporting de Gijón Atlético',
    minuto: 42,
    // Fuente: acta de BDFutbol y resumen de la temporada del usuario
    // («goles p.p. (COPA): Miguel (Sporting At.)»).
  },
  // ── 1986/87 ───────────────────────────────────────────────
  {
    fecha: '1987-02-15',
    jugador: 'Adriano Cano',
    equipo: 'C.D. Logroñés',
    minuto: 40,
    // Fuente: acta de BDFutbol y resumen de la temporada del usuario
    // («goles p.p.: Adriano (C.D. Logroñés)»).
  },
  // ── 1987/88 ───────────────────────────────────────────────
  {
    fecha: '1988-02-07',
    jugador: 'Julio Suárez',
    equipo: 'C.D. Tenerife',
    minuto: 28,
    // Fuente: resumen de la temporada del usuario («goles p.p.: Julio
    // (Tenerife)») y ficha retrospectiva de Deportes con Historia.
  },
  // ── 1988/89 ───────────────────────────────────────────────
  {
    fecha: '1989-05-07',
    jugador: 'Benito Sánchez',
    equipo: 'Elche C.F.',
    minuto: 88,
    // Fuente: resumen de la temporada del usuario («goles p.p.: Sánchez
    // (Elche)») y acta de BDFutbol (minuto 88; la ficha dice 89).
  },
  // ── 1990/91 ───────────────────────────────────────────────
  {
    fecha: '1991-04-28',
    jugador: 'Francis',
    equipo: 'C.D. Tenerife',
    minuto: 27,
    // Fuente: resumen de la temporada del usuario («goles p.p.: Francis»).
  },
  // ── 1991/92 ───────────────────────────────────────────────
  {
    fecha: '1992-04-12',
    jugador: 'César Esteban',
    equipo: 'Real Valladolid',
    minuto: 35,
    fuente: 'https://archive.org/stream/marca-1992/MARCA%201992/MARCA%284%29abril1992/MARCA_19920413_djvu.txt',
  },
  // ── 1992/93 ───────────────────────────────────────────────
  {
    fecha: '1993-03-14',
    jugador: 'Ayarza',
    equipo: 'Rayo Vallecano',
    minuto: 58,
    fuente: 'https://www.bdfutbol.com/es/p/p.php?id=18855',
  },
  // ── 1995/96 ───────────────────────────────────────────────
  {
    fecha: '1995-12-03',
    jugador: 'Bango',
    equipo: 'Real Sporting de Gijón',
    minuto: 89,
    fuente: 'https://www.bdfutbol.com/es/p/p.php?id=19961',
  },
  // ── 1997/98 ───────────────────────────────────────────────
  {
    fecha: '1998-03-15',
    jugador: 'Nikiforov',
    equipo: 'Real Sporting de Gijón',
    minuto: 16,
    fuente: 'https://www.bdfutbol.com/es/p/p.php?id=21086',
  },
  {
    fecha: '1998-04-04',
    jugador: 'Bogarde',
    equipo: 'F.C. Barcelona',
    minuto: 69,
    fuente: 'https://www.bdfutbol.com/es/p/p.php?id=21110',
  },
  // ── 1998/99 ───────────────────────────────────────────────
  {
    fecha: '1998-11-08',
    jugador: 'Pellegrino',
    equipo: 'F.C. Barcelona',
    minuto: 89,
    fuente: 'https://www.bdfutbol.com/es/p/p.php?id=21286',
  },
  {
    fecha: '1998-11-15',
    jugador: 'Lasa',
    equipo: 'Athletic Club',
    minuto: 54,
    fuente: 'https://www.bdfutbol.com/es/p/p.php?id=21291',
  },
  // ── 2000/01 ───────────────────────────────────────────────
  {
    fecha: '2000-11-01',
    jugador: 'Keller',
    equipo: 'Rayo Vallecano',
    minuto: 89,
    fuente: 'https://www.bdfutbol.com/es/p/p.php?id=22077',
  },

  // ── 2001/02 ───────────────────────────────────────────────
  {
    fecha: '2001-09-16',
    jugador: 'Quique',
    equipo: 'Real Jaén C.F.',
    minuto: 52,
    fuente: 'https://www.bdfutbol.com/es/p/p.php?id=109640',
  },

  // ── 2002/03 ───────────────────────────────────────────────
  {
    fecha: '2002-11-10',
    jugador: 'Rubén',
    equipo: 'Terrassa F.C.',
    minuto: 7,
    fuente: 'https://www.bdfutbol.com/es/p/p.php?id=110206',
  },
  {
    fecha: '2003-03-02',
    jugador: 'Vojvoda',
    equipo: 'S.D. Compostela',
    minuto: 72,
    fuente: 'https://www.bdfutbol.com/es/p/p.php?id=110369',
  },
  {
    fecha: '2003-04-12',
    jugador: 'Jubera',
    equipo: 'Terrassa F.C.',
    minuto: 74,
    fuente: 'https://www.bdfutbol.com/es/p/p.php?id=110431',
  },

  // ── 2003/04 ───────────────────────────────────────────────
  {
    fecha: '2004-01-04',
    jugador: 'Tuero',
    equipo: 'C.D. Universidad de Oviedo',
    minuto: 17,
    fuente: 'https://www.bdfutbol.com/es/c/partido.html?id=1031&l=Oviedo&v=Universidad+de+Oviedo&d=04%2F01%2F2004',
  },

  // ── 2004/05 ───────────────────────────────────────────────
  {
    fecha: '2005-04-24',
    jugador: 'Chus',
    equipo: 'Real Avilés Industrial C.F.',
    minuto: 79,
    fuente: 'ficha del partido (Tercera División, jornada 33)',
  },

  // ── 2006/07 ───────────────────────────────────────────────
  {
    fecha: '2006-11-05',
    jugador: 'Cuerda',
    equipo: 'Real Valladolid B',
    fuente: 'https://realoviedo.info/06-07.html',
  },

  // ── 2007/08 ───────────────────────────────────────────────
  {
    fecha: '2007-09-23',
    jugador: 'Valero',
    equipo: 'Real Avilés Industrial C.F.',
    fuente: 'https://realoviedo.info/07-08.html',
  },
  {
    fecha: '2008-03-19',
    jugador: 'Tito',
    equipo: 'C.D. Llanes',
    fuente: 'https://realoviedo.info/07-08.html',
  },

  // ── 2008/09 ───────────────────────────────────────────────
  {
    fecha: '2008-08-26',
    jugador: 'Basualdo',
    equipo: 'Pontevedra C.F.',
    fuente: 'https://realoviedo.info/08-09.html',
  },
  {
    fecha: '2009-04-12',
    jugador: 'Adrián',
    equipo: 'U.P. de Langreo',
    fuente: 'https://realoviedo.info/08-09.html',
  },

  // ── 2010/11 ───────────────────────────────────────────────
  {
    fecha: '2010-10-10',
    jugador: 'Txitxo',
    equipo: 'Peña Sport F.C.',
    fuente: 'https://realoviedo.info/10-11.html',
  },
  {
    fecha: '2011-05-15',
    jugador: 'M. Landeira',
    equipo: 'Real Unión Club',
    fuente: 'https://realoviedo.info/10-11.html',
  },

  // ── 2011/12 ───────────────────────────────────────────────
  {
    fecha: '2011-08-21',
    jugador: 'Azcárate',
    equipo: 'C.D. Leganés',
    fuente: 'https://realoviedo.info/11-12.html',
  },
  {
    fecha: '2012-01-29',
    jugador: 'Héctor',
    equipo: 'R.C. Celta de Vigo B',
    fuente: 'https://realoviedo.info/11-12.html',
  },

  // ── 2013/14 ───────────────────────────────────────────────
  {
    fecha: '2013-10-06',
    jugador: 'Espolita',
    equipo: 'Club Marino de Luanco',
    minuto: 88,
    fuente: 'https://realoviedo.info/13-14.html',
  },

  // ── 2014/15 ───────────────────────────────────────────────
  {
    fecha: '2014-10-19',
    jugador: 'Soto',
    equipo: 'R.C. Celta de Vigo B',
    minuto: 86,
    fuente: 'https://realoviedo.info/14-15.html',
  },
  {
    fecha: '2015-04-26',
    jugador: 'Conde',
    equipo: 'C.D. Tropezón',
    minuto: 85,
    fuente: 'https://realoviedo.info/14-15.html',
  },

  // ── 2015/16 ───────────────────────────────────────────────
  {
    fecha: '2015-12-13',
    jugador: 'Gaffoor',
    equipo: 'C.D. Mirandés',
    minuto: 64,
    fuente: 'https://realoviedo.info/15-16.html',
  },
  {
    fecha: '2016-01-03',
    jugador: 'Insúa',
    equipo: 'C.D. Leganés',
    minuto: 83,
    fuente: 'https://realoviedo.info/15-16.html',
  },
  {
    fecha: '2016-02-28',
    jugador: 'José Ángel',
    equipo: 'Elche C.F.',
    minuto: 86,
    fuente: 'https://www.laliga.com/en-GB/match/temporada-2015-2016-laliga-1-2-3-real-oviedo-elche-c-f-27',
  },

  // ── 2016/17 ───────────────────────────────────────────────
  {
    fecha: '2016-10-02',
    jugador: 'Callens',
    equipo: 'C.D. Numancia',
    fuente: 'https://fbref.com/en/matches/5a55f3ff/Oviedo-Numancia-October-2-2016-Segunda-Division',
  },

  // ── 2017/18 ───────────────────────────────────────────────
  {
    fecha: '2017-10-22',
    jugador: 'Sergi Guardiola',
    equipo: 'Córdoba C.F.',
    minuto: 59,
    fuente: 'https://www.laliga.com/en-GB/match/temporada-2017-2018-laliga-1-2-3-real-oviedo-cordoba-cf-11',
  },
  {
    // Sí: el mismo Dani Calvo que luego fue capitán del Oviedo.
    fecha: '2017-11-25',
    jugador: 'Dani Calvo',
    equipo: 'C.D. Numancia',
    minuto: 57,
    fuente: 'https://www.laliga.com/partido/temporada-2017-2018-laliga-1-2-3-real-oviedo-cd-numancia-16',
  },
  {
    // Disparo de Saúl Berjón al poste que rebota en el portero (acta).
    fecha: '2018-01-20',
    jugador: 'René Román',
    equipo: 'U.D. Almería',
    minuto: 71,
    fuente: 'https://www.bdfutbol.com/es/p/p.php?id=129970',
  },

  // ── 2018/19 ───────────────────────────────────────────────
  {
    fecha: '2018-10-20',
    jugador: 'Unai García',
    equipo: 'C.A. Osasuna',
    minuto: 62,
    fuente: 'https://www.laliga.com/partido/temporada-2018-2019-laliga-1-2-3-real-oviedo-c-a-osasuna-10',
  },

  // ── 2019/20 ───────────────────────────────────────────────
  {
    fecha: '2019-08-18',
    jugador: 'Somma',
    equipo: 'R.C. Deportivo de La Coruña',
    minuto: 69,
    fuente:
      'https://www.worldfootball.net/report/segunda-division-2019-2020-deportivo-la-coruna-real-oviedo/liveticker/',
  },

  // ── 2020/21 ───────────────────────────────────────────────
  {
    fecha: '2020-10-28',
    jugador: 'Bobadilla',
    equipo: 'U.D. Logroñés',
    fuente: 'https://aws.fbref.com/en/matches/09f4d761/Oviedo-UD-Logrones-October-28-2020-Segunda-Division',
  },
  {
    fecha: '2021-02-22',
    jugador: 'Rubén Pulido',
    equipo: 'C.F. Fuenlabrada',
    fuente: 'https://www.fbref.com/en/matches/32f7b5c6/Fuenlabrada-Oviedo-February-22-2021-Segunda-Division',
  },

  // ── 2021/22 ───────────────────────────────────────────────
  {
    fecha: '2021-09-12',
    jugador: 'David Andújar',
    equipo: 'F.C. Cartagena',
    minuto: 57,
    fuente: 'https://www.laliga.com/en-GB/match/temporada-2021-2022-laliga-smartbank-real-oviedo-fc-cartagena-5',
  },
  {
    fecha: '2022-01-29',
    jugador: 'Babić',
    equipo: 'U.D. Almería',
    fuente: 'https://www.udalmeriasad.com/en/news/2-0-roll-on-the-month-of-february',
  },
  {
    fecha: '2022-04-16',
    jugador: 'Berrocal',
    equipo: 'Real Sporting de Gijón',
  },

  // ── 2022/23 ───────────────────────────────────────────────
  {
    fecha: '2023-05-27',
    jugador: 'Sergio Postigo',
    equipo: 'Levante U.D.',
    minuto: 59,
    fuente: 'https://www.worldfootball.net/report/segunda-division-2022-2023-levante-ud-real-oviedo/liveticker/',
  },

  // ── 2023/24 ───────────────────────────────────────────────
  {
    fecha: '2023-12-10',
    jugador: 'Álvaro Mantilla',
    equipo: 'Racing de Santander',
    minuto: 18,
    fuente: 'https://www.transfermarkt.mx/real-racing-club-_real-oviedo/index/spielbericht/4116603',
  },

  // ── 2024/25 ───────────────────────────────────────────────
  {
    fecha: '2025-03-30',
    jugador: 'Manu Molina',
    equipo: 'Málaga C.F.',
    minuto: 93,
    fuente: 'https://www.malagacf.com/en/matches/season-2024-2025-laliga-hypermotion-33-real-oviedo-vs-malaga-cf',
  },
  {
    fecha: '2025-04-26',
    jugador: 'Ignasi Miquel',
    equipo: 'Levante U.D.',
    minuto: 27,
    fuente: 'https://www.laliga.com/partido/temporada-2024-2025-laliga-hypermotion-real-oviedo-levante-ud-37',
  },

  // ── 2026/27 ───────────────────────────────────────────────
  {
    fecha: '2026-10-24',
    jugador: 'Jorge Pulido',
    equipo: 'U.D. Almería',
    minuto: 90,
    fuente: 'https://www.laliga.com/partido/temporada-2026-2027-laliga-hypermotion-ud-almeria-real-oviedo-11',
  },
];
