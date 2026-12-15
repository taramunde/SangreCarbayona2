/* ===================================
   DATA-PRIMERA-DIVISION.JS
   Histórico de partidos de Primera División, temporada
   a temporada (jornadas, resultados y goleadores).

   Se mantiene en su propio archivo, separado de
   data-historico.js, porque va a crecer mucho a medida
   que se vayan añadiendo más temporadas y partidos.

   Solo lo necesita primera-division.html — cárgalo ahí
   después de data-historico.js y antes de primera-division.js.
   =================================== */

CLUB_DATA.primeraDivisionHistorico = {
  '2025-26': {
    nombre: '2025/26',
    competicion: 'LaLiga EA Sports',
    jornadas: [
      {
        numero: 1,
        fecha: '15-19 AGO',
        partidos: [
          {
            local: 'Girona F.C.',
            visitante: 'Rayo Vallecano',
            golesLocal: 1,
            golesVisitante: 3,
            estado: 'finalizado',
            escudoLocal: '',
            escudoVisitante: '',
            goleadores: [
              { jugador: 'De Frutos', minuto: "18'", equipo: 'visitante' },
              { jugador: 'Álvaro García', minuto: "20'", equipo: 'visitante' },
              { jugador: 'Isi', minuto: "45'", equipo: 'visitante', tipo: 'penalti' },
              { jugador: 'Joel Roca', minuto: "57'", equipo: 'local' },
            ],
          },
          {
            local: 'Villarreal C.F.',
            visitante: 'Real Oviedo',
            golesLocal: 2,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Etta Eyong', minuto: "29'", equipo: 'local' },
              { jugador: 'Gueye', minuto: "36'", equipo: 'local' },
            ],
          },
          {
            local: 'R.C.D. Mallorca',
            visitante: 'F.C. Barcelona',
            golesLocal: 0,
            golesVisitante: 3,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Rapinha', minuto: "7'", equipo: 'visitante' },
              { jugador: 'Ferran Torres', minuto: "23'", equipo: 'visitante' },
              { jugador: 'Lamine Yamal', minuto: "90'", equipo: 'visitante' },
            ],
          },
          {
            local: 'Deportivo Alavés',
            visitante: 'Levante U.D.',
            golesLocal: 2,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Toni Martínez', minuto: "36'", equipo: 'local' },
              { jugador: 'Toljan', minuto: "68'", equipo: 'visitante' },
              { jugador: 'Tenaglia', minuto: "90'", equipo: 'local' },
            ],
          },
          {
            local: 'Valencia C.F.',
            visitante: 'Real Sociedad',
            golesLocal: 1,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Diego López', minuto: "57'", equipo: 'local' },
              { jugador: 'Take Kubo', minuto: "60'", equipo: 'visitante' },
            ],
          },
          {
            local: 'R.C. Celta de Vigo',
            visitante: 'Getafe C.F.',
            golesLocal: 0,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Adrián Liso', minuto: "47'", equipo: 'visitante' },
              { jugador: 'Uche', minuto: "72'", equipo: 'visitante' },
            ],
          },
          {
            local: 'Athletic Club',
            visitante: 'Sevilla F.C.',
            golesLocal: 3,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Nico Williams', minuto: "36'", equipo: 'local', tipo: 'penalti' },
              { jugador: 'Maroan', minuto: "43'", equipo: 'local' },
              { jugador: 'Lukebakio', minuto: "60'", equipo: 'visitante' },
              { jugador: 'Agoumé', minuto: "72'", equipo: 'visitante' },
              { jugador: 'Robert Navarro', minuto: "81'", equipo: 'local' },
            ],
          },
          {
            local: 'R.C.D. Espanyol',
            visitante: 'Club Atlético de Madrid',
            golesLocal: 2,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Julián Álvarez', minuto: "37'", equipo: 'visitante' },
              { jugador: 'Miguel Rubio', minuto: "73'", equipo: 'local' },
              { jugador: 'Pere Milla', minuto: "84'", equipo: 'local' },
            ],
          },
          {
            local: 'Elche C.F.',
            visitante: 'Real Betis',
            golesLocal: 1,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Aitor Ruibal', minuto: "21'", equipo: 'visitante' },
              { jugador: 'Germán Valera', minuto: "81'", equipo: 'local' },
            ],
          },
          {
            local: 'Real Madrid',
            visitante: 'C.A. Osasuna',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [{ jugador: 'Mbappé', minuto: "51'", equipo: 'local', tipo: 'penalti' }],
          },
        ],
      },
      {
        numero: 2,
        fecha: '22-25 AGO',
        partidos: [
          {
            local: 'Real Betis',
            visitante: 'Deportivo Alavés',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [{ jugador: 'Lo Celso', minuto: "16'", equipo: 'local' }],
          },
          {
            local: 'R.C.D. Mallorca',
            visitante: 'R.C. Celta de Vigo',
            golesLocal: 1,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Javi Rueda', minuto: "38'", equipo: 'visitante' },
              { jugador: 'Mateu Morey', minuto: "87'", equipo: 'local' },
            ],
          },
          {
            local: 'Club Atlético de Madrid',
            visitante: 'Elche C.F.',
            golesLocal: 1,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Sorloth', minuto: "8'", equipo: 'local' },
              { jugador: 'Rafa Mir', minuto: "15'", equipo: 'visitante' },
            ],
          },
          {
            local: 'Levante U.D.',
            visitante: 'F.C. Barcelona',
            golesLocal: 2,
            golesVisitante: 3,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Iván Romero', minuto: "15'", equipo: 'local' },
              { jugador: 'Morales', minuto: "45'", equipo: 'local', tipo: 'penalti' },
              { jugador: 'Pedri', minuto: "49'", equipo: 'visitante' },
              { jugador: 'Ferran Torres', minuto: "52'", equipo: 'visitante' },
              { jugador: 'Elguezábal', minuto: "90'", equipo: 'visitante', tipo: 'propia' },
            ],
          },
          {
            local: 'C.A. Osasuna',
            visitante: 'Valencia C.F.',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [{ jugador: 'Budimir', minuto: "9'", equipo: 'local' }],
          },
          {
            local: 'Real Sociedad',
            visitante: 'R.C.D. Espanyol',
            golesLocal: 2,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Pere Milla', minuto: "10'", equipo: 'visitante' },
              { jugador: 'Javi Puado', minuto: "45'", equipo: 'visitante', tipo: 'penalti' },
              { jugador: 'Barrenetxea', minuto: "61'", equipo: 'local' },
              { jugador: 'Oskarsson', minuto: "69'", equipo: 'local' },
            ],
          },
          {
            local: 'Villarreal C.F.',
            visitante: 'Girona F.C.',
            golesLocal: 5,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Pépé', minuto: "7'", equipo: 'local' },
              { jugador: 'Buchanan', minuto: "16'", equipo: 'local' },
              { jugador: 'Rafa Marín', minuto: "25'", equipo: 'local' },
              { jugador: 'Buchanan', minuto: "28'", equipo: 'local' },
              { jugador: 'Buchanan', minuto: "64'", equipo: 'local' },
            ],
          },
          {
            local: 'Real Oviedo',
            visitante: 'Real Madrid',
            golesLocal: 0,
            golesVisitante: 3,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Mbappé', minuto: "37'", equipo: 'visitante' },
              { jugador: 'Mbappé', minuto: "83'", equipo: 'visitante' },
              { jugador: 'Vinicius Jr.', minuto: "90+3'", equipo: 'visitante' },
            ],
          },
          {
            local: 'Athletic Club',
            visitante: 'Rayo Vallecano',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [{ jugador: 'Sancet', minuto: "66'", equipo: 'local' }],
          },
          {
            local: 'Sevilla F.C.',
            visitante: 'Getafe C.F.',
            golesLocal: 1,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Adrián Liso', minuto: "15'", equipo: 'visitante' },
              { jugador: 'Iglesias', minuto: "45'", equipo: 'local', tipo: 'propia' },
              { jugador: 'Adrián Liso', minuto: "51'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 3,
        fecha: '29-31 AGO',
        partidos: [
          {
            local: 'Elche C.F.',
            visitante: 'Levante U.D.',
            golesLocal: 2,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Rafa Mir', minuto: "46'", equipo: 'local' },
              { jugador: 'Mendoza', minuto: "51'", equipo: 'local' },
            ],
          },
          {
            local: 'Valencia C.F.',
            visitante: 'Getafe C.F.',
            golesLocal: 3,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Diakhaby', minuto: "30'", equipo: 'local' },
              { jugador: 'Danjuma', minuto: "54'", equipo: 'local' },
              { jugador: 'Hugo Duro', minuto: "90'", equipo: 'local' },
            ],
          },
          {
            local: 'Deportivo Alavés',
            visitante: 'Club Atlético de Madrid',
            golesLocal: 1,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Simeone', minuto: "7'", equipo: 'visitante' },
              { jugador: 'Carlos Vicente', minuto: "14'", equipo: 'local', tipo: 'penalti' },
            ],
          },
          {
            local: 'Real Oviedo',
            visitante: 'Real Sociedad',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [{ jugador: 'Dendoncker', minuto: "40'", equipo: 'local' }],
          },
          {
            local: 'Girona F.C.',
            visitante: 'Sevilla F.C.',
            golesLocal: 0,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Alfon', minuto: "30'", equipo: 'visitante' },
              { jugador: 'Isaac Romero', minuto: "55'", equipo: 'visitante' },
            ],
          },
          {
            local: 'Real Madrid',
            visitante: 'R.C.D. Mallorca',
            golesLocal: 2,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Muriqi', minuto: "18'", equipo: 'visitante' },
              { jugador: 'Arda Güler', minuto: "37'", equipo: 'local' },
              { jugador: 'Vinicius Jr.', minuto: "38'", equipo: 'local' },
            ],
          },
          {
            local: 'R.C. Celta de Vigo',
            visitante: 'Villarreal C.F.',
            golesLocal: 1,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Pépé', minuto: "53'", equipo: 'visitante' },
              { jugador: 'Borja Iglesias', minuto: "90'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 4,
        fecha: '13 SEP',
        partidos: [
          {
            local: 'Getafe C.F.',
            visitante: 'Real Oviedo',
            golesLocal: 2,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Mario Martín', minuto: "45+4'", equipo: 'local' },
              { jugador: 'Borja Mayoral', minuto: "45+9'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 5,
        fecha: '21 SEP',
        partidos: [
          {
            local: 'Elche C.F.',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'André Silva', minuto: "9'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 6,
        fecha: '25 SEP',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'F.C. Barcelona',
            golesLocal: 1,
            golesVisitante: 3,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Alberto Reina', minuto: "33'", equipo: 'local' },
              { jugador: 'Eric García', minuto: "56'", equipo: 'visitante' },
              { jugador: 'Lewandowski', minuto: "70'", equipo: 'visitante' },
              { jugador: 'Araujo', minuto: "88'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 7,
        fecha: '30 SEP',
        partidos: [
          {
            local: 'Valencia C.F.',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Danjuma', minuto: "4'", equipo: 'local' },
              { jugador: 'Ilić', minuto: "85'", equipo: 'visitante' },
              { jugador: 'Rondón', minuto: "86'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 8,
        fecha: '4 OCT',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Levante U.D.',
            golesLocal: 0,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Carlos Álvarez', minuto: "30'", equipo: 'visitante' },
              { jugador: 'Etta Eyong', minuto: "72'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 9,
        fecha: '17 OCT',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'R.C.D. Espanyol',
            golesLocal: 0,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Kike García', minuto: "70'", equipo: 'visitante' },
              { jugador: 'Pere Milla', minuto: "82'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 10,
        fecha: '25 OCT',
        partidos: [
          {
            local: 'Girona F.C.',
            visitante: 'Real Oviedo',
            golesLocal: 3,
            golesVisitante: 3,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Fede Viñas', minuto: "38'", equipo: 'visitante', tipo: 'penalti' },
              { jugador: 'Rondón', minuto: "57'", equipo: 'visitante' },
              { jugador: 'Stuani', minuto: "64'", equipo: 'local', tipo: 'penalti' },
              { jugador: 'Ounahi', minuto: "83'", equipo: 'local' },
              { jugador: 'Stuani', minuto: "90'", equipo: 'local', tipo: 'penalti' },
              { jugador: 'David Carmo', minuto: "90+7'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 11,
        fecha: '3 NOV',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'C.A. Osasuna',
            golesLocal: 0,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [],
          },
        ],
      },
      {
        numero: 12,
        fecha: '9 NOV',
        partidos: [
          {
            local: 'Athletic Club',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Nico Williams', minuto: "25'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 13,
        fecha: '23 NOV',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Rayo Vallecano',
            golesLocal: 0,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [],
          },
        ],
      },
      {
        numero: 14,
        fecha: '29 NOV',
        partidos: [
          {
            local: 'Club Atlético de Madrid',
            visitante: 'Real Oviedo',
            golesLocal: 2,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Sørloth', minuto: "16'", equipo: 'local' },
              { jugador: 'Sørloth', minuto: "26'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 15,
        fecha: '5 DIC',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'R.C.D. Mallorca',
            golesLocal: 0,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [],
          },
        ],
      },
      {
        numero: 16,
        fecha: '14 DIC',
        partidos: [
          {
            local: 'Sevilla F.C.',
            visitante: 'Real Oviedo',
            golesLocal: 4,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Akor Adams', minuto: "4'", equipo: 'local' },
              { jugador: 'Sow', minuto: "22'", equipo: 'local' },
              { jugador: 'Batista Mendy', minuto: "51'", equipo: 'local' },
              { jugador: 'Ejuke', minuto: "89'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 17,
        fecha: '20 DIC',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'R.C. Celta de Vigo',
            golesLocal: 0,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [],
          },
        ],
      },
      {
        numero: 18,
        fecha: '4 ENE',
        partidos: [
          {
            local: 'Deportivo Alavés',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Fede Viñas', minuto: "56'", equipo: 'visitante' },
              { jugador: 'Lucas Boyé', minuto: "69'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 19,
        fecha: '10 ENE',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Real Betis',
            golesLocal: 1,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Ilyas', minuto: "64'", equipo: 'local' },
              { jugador: 'Lo Celso', minuto: "83'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 20,
        fecha: '17 ENE',
        partidos: [
          {
            local: 'C.A. Osasuna',
            visitante: 'Real Oviedo',
            golesLocal: 3,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Fede Viñas', minuto: "40'", equipo: 'visitante' },
              { jugador: 'Budimir', minuto: "45'", equipo: 'local' },
              { jugador: 'Alberto Reina', minuto: "68'", equipo: 'visitante' },
              { jugador: 'Budimir', minuto: "75'", equipo: 'local' },
              { jugador: 'Víctor Muñoz', minuto: "90+2'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 21,
        fecha: '25 ENE',
        partidos: [
          {
            local: 'F.C. Barcelona',
            visitante: 'Real Oviedo',
            golesLocal: 3,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Dani Olmo', minuto: "52'", equipo: 'local' },
              { jugador: 'Raphinha', minuto: "57'", equipo: 'local' },
              { jugador: 'Lamine Yamal', minuto: "73'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 22,
        fecha: '31 ENE',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Girona F.C.',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Ilyas', minuto: "74'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 23,
        fecha: '4 MAR',
        partidos: [
          {
            local: 'Rayo Vallecano',
            visitante: 'Real Oviedo',
            golesLocal: 3,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'De Frutos', minuto: "44'", equipo: 'local' },
              { jugador: 'De Frutos', minuto: "50'", equipo: 'local', tipo: 'penalti' },
              { jugador: 'Álvaro García', minuto: "62'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 24,
        fecha: '15 FEB',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Athletic Club',
            golesLocal: 1,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Ilyas', minuto: "30'", equipo: 'local' },
              { jugador: 'Jauregizar', minuto: "58'", equipo: 'visitante' },
              { jugador: 'Sancet', minuto: "71'", equipo: 'visitante', tipo: 'penalti' },
            ],
          },
        ],
      },
      {
        numero: 25,
        fecha: '21 FEB',
        partidos: [
          {
            local: 'Real Sociedad',
            visitante: 'Real Oviedo',
            golesLocal: 3,
            golesVisitante: 3,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Fede Viñas', minuto: "50'", equipo: 'visitante' },
              { jugador: 'Fede Viñas', minuto: "52'", equipo: 'visitante' },
              { jugador: 'Óskarsson', minuto: "64'", equipo: 'local' },
              { jugador: 'Caleta-Car', minuto: "87'", equipo: 'local' },
              { jugador: 'Óskarsson', minuto: "90'", equipo: 'local' },
              { jugador: 'Bailly', minuto: "90+2'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 26,
        fecha: '28 FEB',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Club Atlético de Madrid',
            golesLocal: 0,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Julián Álvarez', minuto: "90+4'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 27,
        fecha: '9 MAR',
        partidos: [
          {
            local: 'R.C.D. Espanyol',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Alberto Reina', minuto: "8'", equipo: 'visitante' },
              { jugador: 'Kike García', minuto: "36'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 28,
        fecha: '14 MAR',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Valencia C.F.',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'David Costas', minuto: "30'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 29,
        fecha: '21 MAR',
        partidos: [
          {
            local: 'Levante U.D.',
            visitante: 'Real Oviedo',
            golesLocal: 4,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Carlos Espí', minuto: "4'", equipo: 'local' },
              { jugador: 'Carlos Espí', minuto: "25'", equipo: 'local' },
              { jugador: 'Ilyas', minuto: "44'", equipo: 'visitante' },
              { jugador: 'Fede Viñas', minuto: "45+3'", equipo: 'visitante', tipo: 'penalti' },
              { jugador: 'Iker Losada', minuto: "52'", equipo: 'local' },
              { jugador: 'Iván Romero', minuto: "90+3'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 30,
        fecha: '5 ABR',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Sevilla F.C.',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Fede Viñas', minuto: "32'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 31,
        fecha: '12 ABR',
        partidos: [
          {
            local: 'R.C. Celta de Vigo',
            visitante: 'Real Oviedo',
            golesLocal: 0,
            golesVisitante: 3,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Alberto Reina', minuto: "4'", equipo: 'visitante' },
              { jugador: 'Fede Viñas', minuto: "45'", equipo: 'visitante' },
              { jugador: 'Fede Viñas', minuto: "57'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 32,
        fecha: '26 ABR',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Elche C.F.',
            golesLocal: 1,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Pedro Bigas', minuto: "6'", equipo: 'visitante' },
              { jugador: 'Gonzalo Villar', minuto: "16'", equipo: 'visitante' },
              { jugador: 'Ilyas', minuto: "76'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 33,
        fecha: '23 ABR',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Villarreal C.F.',
            golesLocal: 1,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Pépé', minuto: "13'", equipo: 'visitante', tipo: 'penalti' },
              { jugador: 'Ilyas', minuto: "69'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 34,
        fecha: '3 MAY',
        partidos: [
          {
            local: 'Real Betis',
            visitante: 'Real Oviedo',
            golesLocal: 3,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Cucho Hernández', minuto: "22'", equipo: 'local' },
              { jugador: 'Abde', minuto: "45'", equipo: 'local' },
              { jugador: 'Cucho Hernández', minuto: "58'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 35,
        fecha: '10 MAY',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Getafe C.F.',
            golesLocal: 0,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [],
          },
        ],
      },
      {
        numero: 36,
        fecha: '14 MAY',
        partidos: [
          {
            local: 'Real Madrid',
            visitante: 'Real Oviedo',
            golesLocal: 2,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Gonzalo García', minuto: "44'", equipo: 'local' },
              { jugador: 'Bellingham', minuto: "80'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 37,
        fecha: '17 MAY',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Deportivo Alavés',
            golesLocal: 0,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Toni Martínez', minuto: "17'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 38,
        fecha: '23 MAY',
        partidos: [
          {
            local: 'R.C.D. Mallorca',
            visitante: 'Real Oviedo',
            golesLocal: 3,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Pablo Torre', minuto: "42'", equipo: 'local' },
              { jugador: 'Morlanes', minuto: "83'", equipo: 'local' },
              { jugador: 'Muriqi', minuto: "88'", equipo: 'local' },
            ],
          },
        ],
      },
    ],
  },
  '2001-02': {
    nombre: '2001/02',
    competicion: 'La Liga',
    jornadas: [
      {
        numero: 1,
        fecha: '25-27 AGO 2001',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'R.C. Celta de Vigo',
            golesLocal: 1,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Oli', minuto: "34'", equipo: 'local' },
              { jugador: 'Mostovoi', minuto: "12'", equipo: 'visitante' },
              { jugador: 'Karpin', minuto: "78'", equipo: 'visitante' },
            ],
          },
        ],
      },
    ],
  },
};
