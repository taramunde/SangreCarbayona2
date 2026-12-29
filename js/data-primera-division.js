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
  '2000-01': {
    nombre: '2000/01',
    competicion: 'Primera División',
    jornadas: [
      {
        numero: 1,
        fecha: '10 SEP',
        partidos: [
          {
            local: 'C.D. Numancia',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Delgado', minuto: "86'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 2,
        fecha: '17 SEP',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'U.D. Las Palmas',
            golesLocal: 2,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Jarni', minuto: "38'", equipo: 'visitante', tipo: 'penalti' },
              { jugador: 'Losada', minuto: "61'", equipo: 'local', codigo: 'roberto-losada-rodriguez' },
              { jugador: 'Pablo Lago', minuto: "70'", equipo: 'visitante' },
              { jugador: 'Danjou', minuto: "89'", equipo: 'local', codigo: 'frederic-danjou' },
            ],
          },
        ],
      },
      {
        numero: 3,
        fecha: '24 SEP',
        partidos: [
          {
            local: 'Villarreal C.F.',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Arruabarrena', minuto: "13'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 4,
        fecha: '1 OCT',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Real Zaragoza',
            golesLocal: 2,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Losada', minuto: "16'", equipo: 'local', codigo: 'roberto-losada-rodriguez' },
              { jugador: 'Iván Ania', minuto: "41'", equipo: 'local', codigo: 'ivan-ania-cadavieco' },
              { jugador: 'Pablo', minuto: "82'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 5,
        fecha: '15 OCT',
        partidos: [
          {
            local: 'C.A. Osasuna',
            visitante: 'Real Oviedo',
            golesLocal: 0,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [],
          },
        ],
      },
      {
        numero: 6,
        fecha: '22 OCT',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'R.C. Celta de Vigo',
            golesLocal: 3,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Losada', minuto: "14'", equipo: 'local', codigo: 'roberto-losada-rodriguez' },
              { jugador: 'Oli', minuto: "43'", equipo: 'local', codigo: 'oliverio-jesus-alvarez-gonzalez' },
              { jugador: 'Giovanella', minuto: "70'", equipo: 'visitante' },
              { jugador: 'Oli', minuto: "89'", equipo: 'local', codigo: 'oliverio-jesus-alvarez-gonzalez' },
            ],
          },
        ],
      },
      {
        numero: 7,
        fecha: '29 OCT',
        partidos: [
          {
            local: 'R.C.D. Espanyol',
            visitante: 'Real Oviedo',
            golesLocal: 2,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Sergio', minuto: "18'", equipo: 'local' },
              { jugador: 'Tamudo', minuto: "58'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 8,
        fecha: '1 NOV',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Rayo Vallecano',
            golesLocal: 4,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Bolo', minuto: "30'", equipo: 'visitante' },
              { jugador: 'Tomić', minuto: "37'", equipo: 'local', codigo: 'dorde-tomic' },
              { jugador: 'Oli', minuto: "44'", equipo: 'local', codigo: 'oliverio-jesus-alvarez-gonzalez' },
              { jugador: 'Iván Ania', minuto: "63'", equipo: 'local', codigo: 'ivan-ania-cadavieco' },
              { jugador: 'Keller', minuto: "89'", equipo: 'local', tipo: 'propia' },
            ],
          },
        ],
      },
      {
        numero: 9,
        fecha: '5 NOV',
        partidos: [
          {
            local: 'Deportivo Alavés',
            visitante: 'Real Oviedo',
            golesLocal: 4,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Javi Moreno', minuto: "22'", equipo: 'local', tipo: 'penalti' },
              { jugador: 'Geli', minuto: "35'", equipo: 'local' },
              { jugador: 'Martinović', minuto: "84'", equipo: 'local', codigo: 'milan-martinovic', tipo: 'propia' },
              { jugador: 'Jordi Cruyff', minuto: "89'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 10,
        fecha: '12 NOV',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Real Sociedad',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Oli', minuto: "56'", equipo: 'local', codigo: 'oliverio-jesus-alvarez-gonzalez' },
            ],
          },
        ],
      },
      {
        numero: 11,
        fecha: '19 NOV',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Real Valladolid',
            golesLocal: 4,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Oli', minuto: "39'", equipo: 'local', codigo: 'oliverio-jesus-alvarez-gonzalez' },
              { jugador: 'Rubén Reyes', minuto: "58'", equipo: 'local', codigo: 'ruben-reyes-diaz' },
              { jugador: 'Losada', minuto: "75'", equipo: 'local', codigo: 'roberto-losada-rodriguez' },
              { jugador: 'Pachón', minuto: "86'", equipo: 'visitante' },
              { jugador: 'Möller', minuto: "89'", equipo: 'local', codigo: 'peter-moller-nielsen' },
            ],
          },
        ],
      },
      {
        numero: 12,
        fecha: '26 NOV',
        partidos: [
          {
            local: 'Valencia C.F.',
            visitante: 'Real Oviedo',
            golesLocal: 2,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Mendieta', minuto: "49'", equipo: 'local', tipo: 'penalti' },
              { jugador: 'Kily González', minuto: "63'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 13,
        fecha: '3 DIC',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Málaga C.F.',
            golesLocal: 3,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Darío Silva', minuto: "3'", equipo: 'visitante' },
              { jugador: 'Oli', minuto: "9'", equipo: 'local', codigo: 'oliverio-jesus-alvarez-gonzalez' },
              { jugador: 'Bravo', minuto: "30'", equipo: 'visitante' },
              { jugador: 'Onopko', minuto: "87'", equipo: 'local', codigo: 'viktor-savelyevich-onopko' },
              { jugador: 'Tomić', minuto: "89'", equipo: 'local', codigo: 'dorde-tomic' },
            ],
          },
        ],
      },
      {
        numero: 14,
        fecha: '10 DIC',
        partidos: [
          {
            local: 'Athletic Club',
            visitante: 'Real Oviedo',
            golesLocal: 4,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Yeste', minuto: "47'", equipo: 'local' },
              { jugador: 'Yeste', minuto: "57'", equipo: 'local' },
              { jugador: 'Javi González', minuto: "63'", equipo: 'local' },
              { jugador: 'Julen Guerrero', minuto: "92'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 15,
        fecha: '17 DIC',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Racing de Santander',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Tomić', minuto: "34'", equipo: 'local', codigo: 'dorde-tomic' },
            ],
          },
        ],
      },
      {
        numero: 16,
        fecha: '20 DIC',
        partidos: [
          {
            local: 'R.C. Deportivo de La Coruña',
            visitante: 'Real Oviedo',
            golesLocal: 3,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Djalminha', minuto: "10'", equipo: 'local' },
              { jugador: 'Makaay', minuto: "52'", equipo: 'local' },
              { jugador: 'Djalminha', minuto: "73'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 17,
        fecha: '7 ENE',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'F.C. Barcelona',
            golesLocal: 2,
            golesVisitante: 3,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Kluivert', minuto: "8'", equipo: 'visitante' },
              { jugador: 'Rivaldo', minuto: "13'", equipo: 'visitante' },
              { jugador: 'Kluivert', minuto: "56'", equipo: 'visitante' },
              { jugador: 'Onopko', minuto: "65'", equipo: 'local', codigo: 'viktor-savelyevich-onopko' },
              { jugador: 'Iván Ania', minuto: "67'", equipo: 'local', codigo: 'ivan-ania-cadavieco' },
            ],
          },
        ],
      },
      {
        numero: 18,
        fecha: '14 ENE',
        partidos: [
          {
            local: 'Real Madrid',
            visitante: 'Real Oviedo',
            golesLocal: 4,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Figo', minuto: "14'", equipo: 'local' },
              { jugador: 'Morientes', minuto: "55'", equipo: 'local' },
              { jugador: 'Munitis', minuto: "69'", equipo: 'local' },
              { jugador: 'McManaman', minuto: "86'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 19,
        fecha: '21 ENE',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'R.C.D. Mallorca',
            golesLocal: 1,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: "Eto'o", minuto: "17'", equipo: 'visitante' },
              { jugador: 'Möller', minuto: "81'", equipo: 'local', codigo: 'peter-moller-nielsen' },
            ],
          },
        ],
      },
      {
        numero: 20,
        fecha: '28 ENE',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'C.D. Numancia',
            golesLocal: 3,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Geni', minuto: "37'", equipo: 'local', codigo: 'eugenio-suarez-santos' },
              { jugador: 'Iván Ania', minuto: "51'", equipo: 'local', codigo: 'ivan-ania-cadavieco' },
              { jugador: 'Oli', minuto: "80'", equipo: 'local', codigo: 'oliverio-jesus-alvarez-gonzalez' },
            ],
          },
        ],
      },
      {
        numero: 21,
        fecha: '4 FEB',
        partidos: [
          {
            local: 'U.D. Las Palmas',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Oulare', minuto: "73'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 22,
        fecha: '11 FEB',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Villarreal C.F.',
            golesLocal: 1,
            golesVisitante: 3,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Tomić', minuto: "44'", equipo: 'local', codigo: 'dorde-tomic', tipo: 'penalti' },
              { jugador: 'Palermo', minuto: "59'", equipo: 'visitante' },
              { jugador: 'Unai', minuto: "62'", equipo: 'visitante' },
              { jugador: 'Jorge López', minuto: "70'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 23,
        fecha: '18 FEB',
        partidos: [
          {
            local: 'Real Zaragoza',
            visitante: 'Real Oviedo',
            golesLocal: 5,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'José Ignacio', minuto: "6'", equipo: 'local' },
              { jugador: 'Esnáider', minuto: "23'", equipo: 'local', tipo: 'penalti' },
              { jugador: 'Danjou', minuto: "32'", equipo: 'visitante', codigo: 'frederic-danjou' },
              { jugador: 'Vellisca', minuto: "38'", equipo: 'local' },
              { jugador: 'Esnáider', minuto: "44'", equipo: 'local' },
              { jugador: 'Acuña', minuto: "61'", equipo: 'local' },
              { jugador: 'Jaime', minuto: "69'", equipo: 'visitante', codigo: 'jaime-jordan-de-urries-fernandez' },
            ],
          },
        ],
      },
      {
        numero: 24,
        fecha: '25 FEB',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'C.A. Osasuna',
            golesLocal: 2,
            golesVisitante: 3,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Oli', minuto: "14'", equipo: 'local', codigo: 'oliverio-jesus-alvarez-gonzalez' },
              { jugador: 'Tomić', minuto: "44'", equipo: 'local', codigo: 'dorde-tomic', tipo: 'penalti' },
              { jugador: 'Àlex Fernández', minuto: "53'", equipo: 'visitante' },
              { jugador: 'Àlex Fernández', minuto: "69'", equipo: 'visitante', tipo: 'penalti' },
              { jugador: 'Iván Rosado', minuto: "71'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 25,
        fecha: '4 MAR',
        partidos: [
          {
            local: 'R.C. Celta de Vigo',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Catanha', minuto: "58'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 26,
        fecha: '11 MAR',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'R.C.D. Espanyol',
            golesLocal: 2,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Oli', minuto: "20'", equipo: 'local', codigo: 'oliverio-jesus-alvarez-gonzalez' },
              { jugador: 'Sergio', minuto: "49'", equipo: 'visitante' },
              { jugador: 'Tomić', minuto: "58'", equipo: 'local', codigo: 'dorde-tomic' },
              { jugador: 'Tamudo', minuto: "64'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 27,
        fecha: '18 MAR',
        partidos: [
          {
            local: 'Rayo Vallecano',
            visitante: 'Real Oviedo',
            golesLocal: 0,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Danjou', minuto: "6'", equipo: 'visitante', codigo: 'frederic-danjou' },
              { jugador: 'Oli', minuto: "65'", equipo: 'visitante', codigo: 'oliverio-jesus-alvarez-gonzalez' },
            ],
          },
        ],
      },
      {
        numero: 28,
        fecha: '1 ABR',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Deportivo Alavés',
            golesLocal: 3,
            golesVisitante: 3,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Iván Alonso', minuto: "26'", equipo: 'visitante' },
              { jugador: 'Onopko', minuto: "28'", equipo: 'local', codigo: 'viktor-savelyevich-onopko' },
              { jugador: 'Oli', minuto: "36'", equipo: 'local', codigo: 'oliverio-jesus-alvarez-gonzalez' },
              { jugador: 'Iván Alonso', minuto: "52'", equipo: 'visitante' },
              { jugador: 'Oli', minuto: "74'", equipo: 'local', codigo: 'oliverio-jesus-alvarez-gonzalez' },
              { jugador: 'Contra', minuto: "80'", equipo: 'visitante', tipo: 'penalti' },
            ],
          },
        ],
      },
      {
        numero: 29,
        fecha: '8 ABR',
        partidos: [
          {
            local: 'Real Sociedad',
            visitante: 'Real Oviedo',
            golesLocal: 3,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Jankauskas', minuto: "55'", equipo: 'local' },
              { jugador: 'Tayfun', minuto: "59'", equipo: 'local' },
              { jugador: 'Jankauskas', minuto: "84'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 30,
        fecha: '15 ABR',
        partidos: [
          {
            local: 'Real Valladolid',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Pachón', minuto: "76'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 31,
        fecha: '22 ABR',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Valencia C.F.',
            golesLocal: 0,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [],
          },
        ],
      },
      {
        numero: 32,
        fecha: '29 ABR',
        partidos: [
          {
            local: 'Málaga C.F.',
            visitante: 'Real Oviedo',
            golesLocal: 2,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Juanchi González', minuto: "24'", equipo: 'visitante', codigo: 'juan-antonio-gonzalez-crespo' },
              { jugador: 'Darío Silva', minuto: "27'", equipo: 'local' },
              { jugador: 'Canabal', minuto: "78'", equipo: 'local' },
              { jugador: 'Paunović', minuto: "85'", equipo: 'visitante', codigo: 'veljko-paunovic' },
            ],
          },
        ],
      },
      {
        numero: 33,
        fecha: '6 MAY',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Athletic Club',
            golesLocal: 5,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Paunović', minuto: "11'", equipo: 'local', codigo: 'veljko-paunovic' },
              { jugador: 'Oli', minuto: "21'", equipo: 'local', codigo: 'oliverio-jesus-alvarez-gonzalez' },
              { jugador: 'Danjou', minuto: "26'", equipo: 'local', codigo: 'frederic-danjou' },
              { jugador: 'Oli', minuto: "49'", equipo: 'local', codigo: 'oliverio-jesus-alvarez-gonzalez' },
              { jugador: 'Paunović', minuto: "54'", equipo: 'local', codigo: 'veljko-paunovic' },
            ],
          },
        ],
      },
      {
        numero: 34,
        fecha: '13 MAY',
        partidos: [
          {
            local: 'Racing de Santander',
            visitante: 'Real Oviedo',
            golesLocal: 2,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Magallanes', minuto: "4'", equipo: 'local' },
              { jugador: 'Magallanes', minuto: "89'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 35,
        fecha: '20 MAY',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'R.C. Deportivo de La Coruña',
            golesLocal: 2,
            golesVisitante: 3,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Tristán', minuto: "16'", equipo: 'visitante' },
              { jugador: 'Tristán', minuto: "21'", equipo: 'visitante' },
              { jugador: 'Jaime', minuto: "54'", equipo: 'local', codigo: 'jaime-jordan-de-urries-fernandez' },
              { jugador: 'Tristán', minuto: "58'", equipo: 'visitante' },
              { jugador: 'Paunović', minuto: "70'", equipo: 'local', codigo: 'veljko-paunovic' },
            ],
          },
        ],
      },
      {
        numero: 36,
        fecha: '27 MAY',
        partidos: [
          {
            local: 'F.C. Barcelona',
            visitante: 'Real Oviedo',
            golesLocal: 0,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Jaime', minuto: "47'", equipo: 'visitante', codigo: 'jaime-jordan-de-urries-fernandez' },
            ],
          },
        ],
      },
      {
        numero: 37,
        fecha: '10 JUN',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Real Madrid',
            golesLocal: 1,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Jaime', minuto: "11'", equipo: 'local', codigo: 'jaime-jordan-de-urries-fernandez' },
              { jugador: 'Solari', minuto: "27'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 38,
        fecha: '17 JUN',
        partidos: [
          {
            local: 'R.C.D. Mallorca',
            visitante: 'Real Oviedo',
            golesLocal: 4,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Engonga', minuto: "37'", equipo: 'local', tipo: 'penalti' },
              { jugador: "Eto'o", minuto: "58'", equipo: 'local' },
              { jugador: 'Oli', minuto: "59'", equipo: 'visitante', codigo: 'oliverio-jesus-alvarez-gonzalez' },
              { jugador: 'Ibagaza', minuto: "63'", equipo: 'local' },
              { jugador: 'Iván Ania', minuto: "77'", equipo: 'visitante', codigo: 'ivan-ania-cadavieco' },
              { jugador: 'Álvaro Novo', minuto: "89'", equipo: 'local' },
            ],
          },
        ],
      },
    ],
  },
  '1999-00': {
    nombre: '1999/00',
    competicion: 'Primera División',
    jornadas: [
      {
        numero: 1,
        fecha: '22 AGO',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'R.C. Celta de Vigo',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Danjou', minuto: "56'", equipo: 'local', codigo: 'frederic-danjou' },
            ],
          },
        ],
      },
      {
        numero: 2,
        fecha: '29 AGO',
        partidos: [
          {
            local: 'Real Zaragoza',
            visitante: 'Real Oviedo',
            golesLocal: 4,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Jamelli', minuto: "5'", equipo: 'local' },
              { jugador: 'Vellisca', minuto: "66'", equipo: 'local' },
              { jugador: 'Marcos Vales', minuto: "70'", equipo: 'local' },
              { jugador: 'Milošević', minuto: "89'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 3,
        fecha: '12 SEP',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Racing de Santander',
            golesLocal: 1,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Salva', minuto: "7'", equipo: 'visitante', tipo: 'penalti' },
              { jugador: 'Salva', minuto: "44'", equipo: 'visitante', tipo: 'penalti' },
              { jugador: 'Dely Valdés', minuto: "76'", equipo: 'local', codigo: 'julio-cesar-dely-valdes' },
            ],
          },
        ],
      },
      {
        numero: 4,
        fecha: '18 SEP',
        partidos: [
          {
            local: 'R.C.D. Espanyol',
            visitante: 'Real Oviedo',
            golesLocal: 2,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Dely Valdés', minuto: "10'", equipo: 'visitante', codigo: 'julio-cesar-dely-valdes' },
              { jugador: 'Tamudo', minuto: "57'", equipo: 'local' },
              { jugador: 'Benítez', minuto: "65'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 5,
        fecha: '26 SEP',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Deportivo Alavés',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Losada', minuto: "40'", equipo: 'local', codigo: 'roberto-losada-rodriguez' },
            ],
          },
        ],
      },
      {
        numero: 6,
        fecha: '3 OCT',
        partidos: [
          {
            local: 'Real Betis',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Finidi', minuto: "33'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 7,
        fecha: '13 OCT',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Real Valladolid',
            golesLocal: 1,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Dely Valdés', minuto: "15'", equipo: 'local', codigo: 'julio-cesar-dely-valdes' },
              { jugador: 'Rodrigo', minuto: "68'", equipo: 'visitante', tipo: 'penalti' },
            ],
          },
        ],
      },
      {
        numero: 8,
        fecha: '16 OCT',
        partidos: [
          {
            local: 'Real Madrid',
            visitante: 'Real Oviedo',
            golesLocal: 2,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Morientes', minuto: "11'", equipo: 'local' },
              { jugador: 'Losada', minuto: "26'", equipo: 'visitante', codigo: 'roberto-losada-rodriguez' },
              { jugador: 'Sávio', minuto: "28'", equipo: 'local' },
              { jugador: 'Pompei', minuto: "84'", equipo: 'visitante', codigo: 'roberto-fabian-pompei' },
            ],
          },
        ],
      },
      {
        numero: 9,
        fecha: '24 OCT',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'C.D. Numancia',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Losada', minuto: "60'", equipo: 'local', codigo: 'roberto-losada-rodriguez' },
            ],
          },
        ],
      },
      {
        numero: 10,
        fecha: '31 OCT',
        partidos: [
          {
            local: 'Athletic Club',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Dubovský', minuto: "13'", equipo: 'visitante', codigo: 'peter-dubovsky' },
              { jugador: 'Ezquerro', minuto: "20'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 11,
        fecha: '7 NOV',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'R.C. Deportivo de La Coruña',
            golesLocal: 0,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Djalminha', minuto: "60'", equipo: 'visitante', tipo: 'penalti' },
            ],
          },
        ],
      },
      {
        numero: 12,
        fecha: '21 NOV',
        partidos: [
          {
            local: 'Málaga C.F.',
            visitante: 'Real Oviedo',
            golesLocal: 4,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Catanha', minuto: "9'", equipo: 'local' },
              { jugador: 'Catanha', minuto: "42'", equipo: 'local' },
              { jugador: 'Movilla', minuto: "57'", equipo: 'local' },
              { jugador: 'Catanha', minuto: "59'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 13,
        fecha: '28 NOV',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Valencia C.F.',
            golesLocal: 0,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [],
          },
        ],
      },
      {
        numero: 14,
        fecha: '4 DIC',
        partidos: [
          {
            local: 'F.C. Barcelona',
            visitante: 'Real Oviedo',
            golesLocal: 3,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Cocu', minuto: "16'", equipo: 'local' },
              { jugador: 'Cocu', minuto: "26'", equipo: 'local' },
              { jugador: 'Kluivert', minuto: "27'", equipo: 'local' },
              { jugador: 'Losada', minuto: "73'", equipo: 'visitante', codigo: 'roberto-losada-rodriguez' },
              { jugador: 'Juanchi González', minuto: "89'", equipo: 'visitante', codigo: 'juan-antonio-gonzalez-crespo' },
            ],
          },
        ],
      },
      {
        numero: 15,
        fecha: '12 DIC',
        partidos: [
          {
            local: 'R.C.D. Mallorca',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Dely Valdés', minuto: "62'", equipo: 'visitante', codigo: 'julio-cesar-dely-valdes' },
              { jugador: 'Tristán', minuto: "68'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 16,
        fecha: '19 DIC',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Sevilla F.C.',
            golesLocal: 4,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Juan Carlos', minuto: "27'", equipo: 'visitante' },
              { jugador: 'Onopko', minuto: "32'", equipo: 'local', codigo: 'viktor-savelyevich-onopko' },
              { jugador: 'Iván Iglesias', minuto: "58'", equipo: 'local', codigo: 'ivan-iglesias-corteguera' },
              { jugador: 'Juan Carlos', minuto: "70'", equipo: 'visitante' },
              { jugador: 'Dely Valdés', minuto: "72'", equipo: 'local', codigo: 'julio-cesar-dely-valdes' },
              { jugador: 'Jaime', minuto: "89'", equipo: 'local', codigo: 'jaime-jordan-de-urries-fernandez' },
            ],
          },
        ],
      },
      {
        numero: 17,
        fecha: '22 DIC',
        partidos: [
          {
            local: 'Club Atlético de Madrid',
            visitante: 'Real Oviedo',
            golesLocal: 5,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Valerón', minuto: "2'", equipo: 'local' },
              { jugador: 'Ayala', minuto: "9'", equipo: 'local' },
              { jugador: 'Hasselbaink', minuto: "43'", equipo: 'local' },
              { jugador: 'Correa', minuto: "61'", equipo: 'local' },
              { jugador: 'Hasselbaink', minuto: "69'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 18,
        fecha: '5 ENE',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Rayo Vallecano',
            golesLocal: 2,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Losada', minuto: "7'", equipo: 'local', codigo: 'roberto-losada-rodriguez' },
              { jugador: 'Iván Iglesias', minuto: "89'", equipo: 'local', codigo: 'ivan-iglesias-corteguera' },
            ],
          },
        ],
      },
      {
        numero: 19,
        fecha: '9 ENE',
        partidos: [
          {
            local: 'Real Sociedad',
            visitante: 'Real Oviedo',
            golesLocal: 0,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [],
          },
        ],
      },
      {
        numero: 20,
        fecha: '16 ENE',
        partidos: [
          {
            local: 'R.C. Celta de Vigo',
            visitante: 'Real Oviedo',
            golesLocal: 5,
            golesVisitante: 3,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Turdó', minuto: "1'", equipo: 'local' },
              { jugador: 'Mostovoi', minuto: "15'", equipo: 'local' },
              { jugador: 'Turdó', minuto: "23'", equipo: 'local' },
              { jugador: 'Dely Valdés', minuto: "34'", equipo: 'visitante', codigo: 'julio-cesar-dely-valdes' },
              { jugador: 'Bango', minuto: "37'", equipo: 'visitante', codigo: 'ricardo-gonzalez-bango' },
              { jugador: 'Revivo', minuto: "38'", equipo: 'local' },
              { jugador: 'Turdó', minuto: "46'", equipo: 'local' },
              { jugador: 'Dely Valdés', minuto: "66'", equipo: 'visitante', codigo: 'julio-cesar-dely-valdes' },
            ],
          },
        ],
      },
      {
        numero: 21,
        fecha: '23 ENE',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Real Zaragoza',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Dely Valdés', minuto: "64'", equipo: 'local', codigo: 'julio-cesar-dely-valdes', tipo: 'penalti' },
            ],
          },
        ],
      },
      {
        numero: 22,
        fecha: '30 ENE',
        partidos: [
          {
            local: 'Racing de Santander',
            visitante: 'Real Oviedo',
            golesLocal: 3,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Munitis', minuto: "18'", equipo: 'local' },
              { jugador: 'Vivar Dorado', minuto: "20'", equipo: 'local' },
              { jugador: 'Espina', minuto: "59'", equipo: 'local' },
              { jugador: 'Amieva', minuto: "88'", equipo: 'visitante', codigo: 'daniel-amieva-villa' },
            ],
          },
        ],
      },
      {
        numero: 23,
        fecha: '6 FEB',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'R.C.D. Espanyol',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Rubén Suárez', minuto: "76'", equipo: 'local', codigo: 'ruben-suarez-del-rio' },
            ],
          },
        ],
      },
      {
        numero: 24,
        fecha: '13 FEB',
        partidos: [
          {
            local: 'Deportivo Alavés',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Desio', minuto: "25'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 25,
        fecha: '20 FEB',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Real Betis',
            golesLocal: 1,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Alfonso', minuto: "19'", equipo: 'visitante' },
              { jugador: 'Rubén Suárez', minuto: "82'", equipo: 'local', codigo: 'ruben-suarez-del-rio' },
            ],
          },
        ],
      },
      {
        numero: 26,
        fecha: '27 FEB',
        partidos: [
          {
            local: 'Real Valladolid',
            visitante: 'Real Oviedo',
            golesLocal: 2,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Shōji Jō', minuto: "35'", equipo: 'local' },
              { jugador: 'Shōji Jō', minuto: "70'", equipo: 'local' },
              { jugador: 'Bango', minuto: "84'", equipo: 'visitante', codigo: 'ricardo-gonzalez-bango' },
            ],
          },
        ],
      },
      {
        numero: 27,
        fecha: '4 MAR',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Real Madrid',
            golesLocal: 1,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Raúl', minuto: "75'", equipo: 'visitante' },
              { jugador: 'Juanchi González', minuto: "83'", equipo: 'local', codigo: 'juan-antonio-gonzalez-crespo' },
            ],
          },
        ],
      },
      {
        numero: 28,
        fecha: '12 MAR',
        partidos: [
          {
            local: 'C.D. Numancia',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Dely Valdés', minuto: "5'", equipo: 'visitante', codigo: 'julio-cesar-dely-valdes' },
              { jugador: 'Delgado', minuto: "80'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 29,
        fecha: '19 MAR',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Athletic Club',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Bango', minuto: "27'", equipo: 'local', codigo: 'ricardo-gonzalez-bango' },
            ],
          },
        ],
      },
      {
        numero: 30,
        fecha: '26 MAR',
        partidos: [
          {
            local: 'R.C. Deportivo de La Coruña',
            visitante: 'Real Oviedo',
            golesLocal: 3,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Makaay', minuto: "8'", equipo: 'local' },
              { jugador: 'Makaay', minuto: "26'", equipo: 'local' },
              { jugador: 'Danjou', minuto: "68'", equipo: 'visitante', codigo: 'frederic-danjou' },
              { jugador: 'Donato', minuto: "74'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 31,
        fecha: '2 ABR',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Málaga C.F.',
            golesLocal: 2,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Boris', minuto: "7'", equipo: 'local', codigo: 'sergio-boris-gonzalez-monteagudo' },
              { jugador: 'Catanha', minuto: "27'", equipo: 'visitante' },
              { jugador: 'Rubén Suárez', minuto: "33'", equipo: 'local', codigo: 'ruben-suarez-del-rio' },
              { jugador: 'Catanha', minuto: "59'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 32,
        fecha: '9 ABR',
        partidos: [
          {
            local: 'Valencia C.F.',
            visitante: 'Real Oviedo',
            golesLocal: 6,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Claudio López', minuto: "18'", equipo: 'local' },
              { jugador: 'Danjou', minuto: "31'", equipo: 'local', codigo: 'frederic-danjou', tipo: 'propia' },
              { jugador: 'Claudio López', minuto: "50'", equipo: 'local' },
              { jugador: 'Angulo', minuto: "57'", equipo: 'local' },
              { jugador: 'Farinós', minuto: "60'", equipo: 'local', tipo: 'penalti' },
              { jugador: 'Onopko', minuto: "65'", equipo: 'visitante', codigo: 'viktor-savelyevich-onopko' },
              { jugador: 'Òscar', minuto: "82'", equipo: 'local' },
              { jugador: 'Pompei', minuto: "84'", equipo: 'visitante', codigo: 'roberto-fabian-pompei' },
            ],
          },
        ],
      },
      {
        numero: 33,
        fecha: '15 ABR',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'F.C. Barcelona',
            golesLocal: 3,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Dely Valdés', minuto: "32'", equipo: 'local', codigo: 'julio-cesar-dely-valdes' },
              { jugador: 'Pompei', minuto: "55'", equipo: 'local', codigo: 'roberto-fabian-pompei' },
              { jugador: 'Dely Valdés', minuto: "80'", equipo: 'local', codigo: 'julio-cesar-dely-valdes' },
            ],
          },
        ],
      },
      {
        numero: 34,
        fecha: '23 ABR',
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
        numero: 35,
        fecha: '30 ABR',
        partidos: [
          {
            local: 'Sevilla F.C.',
            visitante: 'Real Oviedo',
            golesLocal: 2,
            golesVisitante: 3,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Paulo Bento', minuto: "25'", equipo: 'visitante', codigo: 'paulo-jorge-gomes-bento' },
              { jugador: 'Pompei', minuto: "51'", equipo: 'visitante', codigo: 'roberto-fabian-pompei' },
              { jugador: 'Losada', minuto: "73'", equipo: 'visitante', codigo: 'roberto-losada-rodriguez' },
              { jugador: 'Loren', minuto: "75'", equipo: 'local' },
              { jugador: 'Nico Olivera', minuto: "78'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 36,
        fecha: '7 MAY',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Club Atlético de Madrid',
            golesLocal: 2,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Losada', minuto: "25'", equipo: 'local', codigo: 'roberto-losada-rodriguez' },
              { jugador: 'Paulo Bento', minuto: "63'", equipo: 'local', codigo: 'paulo-jorge-gomes-bento', tipo: 'penalti' },
              { jugador: 'Capdevila', minuto: "72'", equipo: 'visitante' },
              { jugador: 'Hasselbaink', minuto: "77'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 37,
        fecha: '14 MAY',
        partidos: [
          {
            local: 'Rayo Vallecano',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Canabal', minuto: "16'", equipo: 'local' },
              { jugador: 'Dubovský', minuto: "40'", equipo: 'visitante', codigo: 'peter-dubovsky' },
              { jugador: 'Iván Ania', minuto: "80'", equipo: 'visitante', codigo: 'ivan-ania-cadavieco' },
            ],
          },
        ],
      },
      {
        numero: 38,
        fecha: '20 MAY',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Real Sociedad',
            golesLocal: 0,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Barkero', minuto: "70'", equipo: 'visitante' },
            ],
          },
        ],
      },
    ],
  },
  '1998-99': {
    nombre: '1998/99',
    competicion: 'Primera División',
    jornadas: [
      {
        numero: 1,
        fecha: '30 AGO',
        partidos: [
          {
            local: 'Real Sociedad',
            visitante: 'Real Oviedo',
            golesLocal: 3,
            golesVisitante: 3,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Dubovský', minuto: "11'", equipo: 'visitante', codigo: 'peter-dubovsky' },
              { jugador: 'Sá Pinto', minuto: "32'", equipo: 'local' },
              { jugador: 'Dely Valdés', minuto: "36'", equipo: 'visitante', codigo: 'julio-cesar-dely-valdes' },
              { jugador: 'Pikabea', minuto: "47'", equipo: 'local' },
              { jugador: 'Aldeondo', minuto: "80'", equipo: 'local' },
              { jugador: 'Manel', minuto: "89'", equipo: 'visitante', codigo: 'jose-manuel-menendez-erimia' },
            ],
          },
        ],
      },
      {
        numero: 2,
        fecha: '13 SEP',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Deportivo Alavés',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'César', minuto: "34'", equipo: 'local', codigo: 'cesar-martin-villar' },
            ],
          },
        ],
      },
      {
        numero: 3,
        fecha: '20 SEP',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'C.D. Tenerife',
            golesLocal: 0,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Alexis Suárez', minuto: "28'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 4,
        fecha: '27 SEP',
        partidos: [
          {
            local: 'R.C.D. Mallorca',
            visitante: 'Real Oviedo',
            golesLocal: 0,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [],
          },
        ],
      },
      {
        numero: 5,
        fecha: '4 OCT',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Club Atlético de Madrid',
            golesLocal: 3,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Iván Iglesias', minuto: "31'", equipo: 'local', codigo: 'ivan-iglesias-corteguera' },
              { jugador: 'Iván Iglesias', minuto: "70'", equipo: 'local', codigo: 'ivan-iglesias-corteguera' },
              { jugador: 'Dely Valdés', minuto: "83'", equipo: 'local', codigo: 'julio-cesar-dely-valdes' },
              { jugador: 'Juninho', minuto: "89'", equipo: 'visitante', tipo: 'penalti' },
            ],
          },
        ],
      },
      {
        numero: 6,
        fecha: '18 OCT',
        partidos: [
          {
            local: 'R.C. Deportivo de La Coruña',
            visitante: 'Real Oviedo',
            golesLocal: 4,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Paulo Bento', minuto: "1'", equipo: 'local', codigo: 'paulo-jorge-gomes-bento', tipo: 'propia' },
              { jugador: 'Ziani', minuto: "13'", equipo: 'local' },
              { jugador: 'Ziani', minuto: "21'", equipo: 'local' },
              { jugador: 'Fran', minuto: "68'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 7,
        fecha: '25 OCT',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Villarreal C.F.',
            golesLocal: 0,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [],
          },
        ],
      },
      {
        numero: 8,
        fecha: '1 NOV',
        partidos: [
          {
            local: 'Real Valladolid',
            visitante: 'Real Oviedo',
            golesLocal: 2,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Caminero', minuto: "55'", equipo: 'local' },
              { jugador: 'Peternac', minuto: "63'", equipo: 'local' },
              { jugador: 'Dely Valdés', minuto: "70'", equipo: 'visitante', codigo: 'julio-cesar-dely-valdes' },
            ],
          },
        ],
      },
      {
        numero: 9,
        fecha: '8 NOV',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'F.C. Barcelona',
            golesLocal: 2,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Rivaldo', minuto: "35'", equipo: 'visitante' },
              { jugador: 'Fabio Pinto', minuto: "85'", equipo: 'local', codigo: 'fabio-pinto' },
              { jugador: 'Pellegrino', minuto: "89'", equipo: 'local', tipo: 'propia' },
            ],
          },
        ],
      },
      {
        numero: 10,
        fecha: '15 NOV',
        partidos: [
          {
            local: 'Athletic Club',
            visitante: 'Real Oviedo',
            golesLocal: 3,
            golesVisitante: 5,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Urrutia', minuto: "9'", equipo: 'local' },
              { jugador: 'Lacruz', minuto: "16'", equipo: 'local' },
              { jugador: 'César', minuto: "24'", equipo: 'visitante', codigo: 'cesar-martin-villar' },
              { jugador: 'Lasa', minuto: "54'", equipo: 'visitante', tipo: 'propia' },
              { jugador: 'Iván Iglesias', minuto: "62'", equipo: 'visitante', codigo: 'ivan-iglesias-corteguera' },
              { jugador: 'Dely Valdés', minuto: "75'", equipo: 'visitante', codigo: 'julio-cesar-dely-valdes' },
              { jugador: 'Ezquerro', minuto: "82'", equipo: 'local' },
              { jugador: 'Iván Ania', minuto: "90'", equipo: 'visitante', codigo: 'ivan-ania-cadavieco', tipo: 'penalti' },
            ],
          },
        ],
      },
      {
        numero: 11,
        fecha: '21 NOV',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Real Betis',
            golesLocal: 0,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Oli', minuto: "33'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 12,
        fecha: '29 NOV',
        partidos: [
          {
            local: 'Real Zaragoza',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Milošević', minuto: "7'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 13,
        fecha: '6 DIC',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Racing de Santander',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Dely Valdés', minuto: "3'", equipo: 'local', codigo: 'julio-cesar-dely-valdes' },
            ],
          },
        ],
      },
      {
        numero: 14,
        fecha: '13 DIC',
        partidos: [
          {
            local: 'C.F. Extremadura',
            visitante: 'Real Oviedo',
            golesLocal: 0,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Dely Valdés', minuto: "32'", equipo: 'visitante', codigo: 'julio-cesar-dely-valdes' },
            ],
          },
        ],
      },
      {
        numero: 15,
        fecha: '20 DIC',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Real Madrid',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Dely Valdés', minuto: "75'", equipo: 'local', codigo: 'julio-cesar-dely-valdes' },
            ],
          },
        ],
      },
      {
        numero: 16,
        fecha: '3 ENE',
        partidos: [
          {
            local: 'R.C. Celta de Vigo',
            visitante: 'Real Oviedo',
            golesLocal: 6,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Revivo', minuto: "25'", equipo: 'local' },
              { jugador: 'Karpin', minuto: "32'", equipo: 'local' },
              { jugador: 'Penev', minuto: "39'", equipo: 'local' },
              { jugador: 'Juan Sánchez', minuto: "62'", equipo: 'local' },
              { jugador: 'Penev', minuto: "74'", equipo: 'local' },
              { jugador: 'Pompei', minuto: "82'", equipo: 'visitante', codigo: 'roberto-fabian-pompei' },
              { jugador: 'Revivo', minuto: "83'", equipo: 'local' },
              { jugador: 'Möller', minuto: "89'", equipo: 'visitante', codigo: 'peter-moller-nielsen' },
            ],
          },
        ],
      },
      {
        numero: 17,
        fecha: '10 ENE',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Valencia C.F.',
            golesLocal: 2,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Dely Valdés', minuto: "8'", equipo: 'local', codigo: 'julio-cesar-dely-valdes' },
              { jugador: 'Joyce Moreno', minuto: "21'", equipo: 'visitante', codigo: 'joyce-renato-moreno-venecia', tipo: 'propia' },
              { jugador: 'Dely Valdés', minuto: "33'", equipo: 'local', codigo: 'julio-cesar-dely-valdes' },
              { jugador: 'Milla', minuto: "89'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 18,
        fecha: '17 ENE',
        partidos: [
          {
            local: 'U.D. Salamanca',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Pavličić', minuto: "84'", equipo: 'local' },
              { jugador: 'Nadj', minuto: "86'", equipo: 'visitante', codigo: 'albert-nadj' },
            ],
          },
        ],
      },
      {
        numero: 19,
        fecha: '24 ENE',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'R.C.D. Espanyol',
            golesLocal: 1,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Posse', minuto: "38'", equipo: 'visitante' },
              { jugador: 'Dely Valdés', minuto: "89'", equipo: 'local', codigo: 'julio-cesar-dely-valdes' },
            ],
          },
        ],
      },
      {
        numero: 20,
        fecha: '30 ENE',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Real Sociedad',
            golesLocal: 2,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Iván Ania', minuto: "49'", equipo: 'local', codigo: 'ivan-ania-cadavieco' },
              { jugador: 'Dely Valdés', minuto: "65'", equipo: 'local', codigo: 'julio-cesar-dely-valdes', tipo: 'penalti' },
              { jugador: 'Idiakez', minuto: "85'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 21,
        fecha: '7 FEB',
        partidos: [
          {
            local: 'Deportivo Alavés',
            visitante: 'Real Oviedo',
            golesLocal: 2,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Gerard', minuto: "33'", equipo: 'local' },
              { jugador: 'Desio', minuto: "59'", equipo: 'local' },
              { jugador: 'César', minuto: "68'", equipo: 'visitante', codigo: 'cesar-martin-villar' },
              { jugador: 'César', minuto: "89'", equipo: 'visitante', codigo: 'cesar-martin-villar' },
            ],
          },
        ],
      },
      {
        numero: 22,
        fecha: '14 FEB',
        partidos: [
          {
            local: 'C.D. Tenerife',
            visitante: 'Real Oviedo',
            golesLocal: 0,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Pompei', minuto: "8'", equipo: 'visitante', codigo: 'roberto-fabian-pompei' },
              { jugador: 'Dely Valdés', minuto: "52'", equipo: 'visitante', codigo: 'julio-cesar-dely-valdes', tipo: 'penalti' },
            ],
          },
        ],
      },
      {
        numero: 23,
        fecha: '21 FEB',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'R.C.D. Mallorca',
            golesLocal: 1,
            golesVisitante: 3,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Dani', minuto: "1'", equipo: 'visitante' },
              { jugador: 'Pompei', minuto: "5'", equipo: 'local', codigo: 'roberto-fabian-pompei' },
              { jugador: 'Paunović', minuto: "66'", equipo: 'visitante' },
              { jugador: 'Dani', minuto: "85'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 24,
        fecha: '27 FEB',
        partidos: [
          {
            local: 'Club Atlético de Madrid',
            visitante: 'Real Oviedo',
            golesLocal: 0,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [],
          },
        ],
      },
      {
        numero: 25,
        fecha: '6 MAR',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'R.C. Deportivo de La Coruña',
            golesLocal: 1,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Djalminha', minuto: "22'", equipo: 'visitante' },
              { jugador: 'Dely Valdés', minuto: "46'", equipo: 'local', codigo: 'julio-cesar-dely-valdes' },
              { jugador: 'Fran', minuto: "83'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 26,
        fecha: '14 MAR',
        partidos: [
          {
            local: 'Villarreal C.F.',
            visitante: 'Real Oviedo',
            golesLocal: 0,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [],
          },
        ],
      },
      {
        numero: 27,
        fecha: '21 MAR',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Real Valladolid',
            golesLocal: 0,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [],
          },
        ],
      },
      {
        numero: 28,
        fecha: '4 ABR',
        partidos: [
          {
            local: 'F.C. Barcelona',
            visitante: 'Real Oviedo',
            golesLocal: 3,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Rivaldo', minuto: "23'", equipo: 'local' },
              { jugador: 'Dely Valdés', minuto: "26'", equipo: 'visitante', codigo: 'julio-cesar-dely-valdes' },
              { jugador: 'Rivaldo', minuto: "32'", equipo: 'local', tipo: 'penalti' },
              { jugador: 'Rivaldo', minuto: "86'", equipo: 'local', tipo: 'penalti' },
            ],
          },
        ],
      },
      {
        numero: 29,
        fecha: '11 ABR',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Athletic Club',
            golesLocal: 0,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [],
          },
        ],
      },
      {
        numero: 30,
        fecha: '18 ABR',
        partidos: [
          {
            local: 'Real Betis',
            visitante: 'Real Oviedo',
            golesLocal: 5,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Finidi', minuto: "2'", equipo: 'local' },
              { jugador: 'Filipescu', minuto: "32'", equipo: 'local' },
              { jugador: 'Finidi', minuto: "46'", equipo: 'local' },
              { jugador: 'Denilson', minuto: "52'", equipo: 'local' },
              { jugador: 'Oli', minuto: "71'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 31,
        fecha: '25 ABR',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Real Zaragoza',
            golesLocal: 1,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Bango', minuto: "80'", equipo: 'visitante', codigo: 'ricardo-gonzalez-bango', tipo: 'propia' },
              { jugador: 'Milošević', minuto: "83'", equipo: 'visitante' },
              { jugador: 'Dely Valdés', minuto: "89'", equipo: 'local', codigo: 'julio-cesar-dely-valdes' },
            ],
          },
        ],
      },
      {
        numero: 32,
        fecha: '2 MAY',
        partidos: [
          {
            local: 'Racing de Santander',
            visitante: 'Real Oviedo',
            golesLocal: 0,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [],
          },
        ],
      },
      {
        numero: 33,
        fecha: '9 MAY',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'C.F. Extremadura',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Dubovský', minuto: "88'", equipo: 'local', codigo: 'peter-dubovsky' },
            ],
          },
        ],
      },
      {
        numero: 34,
        fecha: '16 MAY',
        partidos: [
          {
            local: 'Real Madrid',
            visitante: 'Real Oviedo',
            golesLocal: 2,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Dely Valdés', minuto: "6'", equipo: 'visitante', codigo: 'julio-cesar-dely-valdes' },
              { jugador: 'Morientes', minuto: "37'", equipo: 'local' },
              { jugador: 'Morientes', minuto: "64'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 35,
        fecha: '23 MAY',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'R.C. Celta de Vigo',
            golesLocal: 1,
            golesVisitante: 3,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Penev', minuto: "33'", equipo: 'visitante' },
              { jugador: 'Dubovský', minuto: "49'", equipo: 'local', codigo: 'peter-dubovsky' },
              { jugador: 'Penev', minuto: "66'", equipo: 'visitante', tipo: 'penalti' },
              { jugador: 'Jordi Cruyff', minuto: "87'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 36,
        fecha: '29 MAY',
        partidos: [
          {
            local: 'Valencia C.F.',
            visitante: 'Real Oviedo',
            golesLocal: 3,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Mendieta', minuto: "43'", equipo: 'local', tipo: 'penalti' },
              { jugador: 'Claudio López', minuto: "59'", equipo: 'local' },
              { jugador: 'Claudio López', minuto: "76'", equipo: 'local', tipo: 'penalti' },
            ],
          },
        ],
      },
      {
        numero: 37,
        fecha: '13 JUN',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'U.D. Salamanca',
            golesLocal: 3,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Barbarà', minuto: "6'", equipo: 'visitante' },
              { jugador: 'Dely Valdés', minuto: "25'", equipo: 'local', codigo: 'julio-cesar-dely-valdes', tipo: 'penalti' },
              { jugador: 'Zegarra', minuto: "28'", equipo: 'visitante' },
              { jugador: 'Dely Valdés', minuto: "46'", equipo: 'local', codigo: 'julio-cesar-dely-valdes' },
              { jugador: 'Dely Valdés', minuto: "89'", equipo: 'local', codigo: 'julio-cesar-dely-valdes' },
            ],
          },
        ],
      },
      {
        numero: 38,
        fecha: '20 JUN',
        partidos: [
          {
            local: 'R.C.D. Espanyol',
            visitante: 'Real Oviedo',
            golesLocal: 2,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Jaime', minuto: "29'", equipo: 'visitante', codigo: 'jaime-jordan-de-urries-fernandez' },
              { jugador: 'Darío Silva', minuto: "49'", equipo: 'local' },
              { jugador: 'Gâlcă', minuto: "73'", equipo: 'local', tipo: 'penalti' },
            ],
          },
        ],
      },
    ],
  },
  '1997-98': {
    nombre: '1997/98',
    competicion: 'Primera División',
    jornadas: [
      {
        numero: 1,
        fecha: '31 AGO',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'C.P. Mérida',
            golesLocal: 2,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Dely Valdés', minuto: "5'", equipo: 'local', codigo: 'julio-cesar-dely-valdes' },
              { jugador: 'Pompei', minuto: "41'", equipo: 'local', codigo: 'roberto-fabian-pompei' },
            ],
          },
        ],
      },
      {
        numero: 2,
        fecha: '7 SEP',
        partidos: [
          {
            local: 'Real Zaragoza',
            visitante: 'Real Oviedo',
            golesLocal: 3,
            golesVisitante: 3,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Pompei', minuto: "12'", equipo: 'visitante', codigo: 'roberto-fabian-pompei' },
              { jugador: 'Pompei', minuto: "26'", equipo: 'visitante', codigo: 'roberto-fabian-pompei' },
              { jugador: 'Kily González', minuto: "52'", equipo: 'local' },
              { jugador: 'Garitano', minuto: "64'", equipo: 'local', tipo: 'penalti' },
              { jugador: 'Juanchi González', minuto: "70'", equipo: 'visitante', codigo: 'juan-antonio-gonzalez-crespo', tipo: 'penalti' },
              { jugador: 'Yordi', minuto: "77'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 3,
        fecha: '14 SEP',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'R.C.D. Espanyol',
            golesLocal: 1,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Ouédec', minuto: "24'", equipo: 'visitante' },
              { jugador: 'Juanchi González', minuto: "44'", equipo: 'local', codigo: 'juan-antonio-gonzalez-crespo' },
            ],
          },
        ],
      },
      {
        numero: 4,
        fecha: '28 SEP',
        partidos: [
          {
            local: 'Real Betis',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Juanchi González', minuto: "11'", equipo: 'visitante', codigo: 'juan-antonio-gonzalez-crespo' },
              { jugador: 'Oli', minuto: "38'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 5,
        fecha: '5 OCT',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Club Atlético de Madrid',
            golesLocal: 0,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Caminero', minuto: "14'", equipo: 'visitante' },
              { jugador: 'Vieri', minuto: "43'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 6,
        fecha: '15 OCT',
        partidos: [
          {
            local: 'U.D. Salamanca',
            visitante: 'Real Oviedo',
            golesLocal: 0,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Dely Valdés', minuto: "44'", equipo: 'visitante', codigo: 'julio-cesar-dely-valdes' },
              { jugador: 'Juanchi González', minuto: "89'", equipo: 'visitante', codigo: 'juan-antonio-gonzalez-crespo' },
            ],
          },
        ],
      },
      {
        numero: 7,
        fecha: '19 OCT',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Real Sociedad',
            golesLocal: 0,
            golesVisitante: 5,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'De Paula', minuto: "5'", equipo: 'visitante' },
              { jugador: 'Idiakez', minuto: "27'", equipo: 'visitante' },
              { jugador: 'De Paula', minuto: "51'", equipo: 'visitante' },
              { jugador: 'De Pedro', minuto: "71'", equipo: 'visitante', tipo: 'penalti' },
              { jugador: 'Kovačević', minuto: "79'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 8,
        fecha: '26 OCT',
        partidos: [
          {
            local: 'Valencia C.F.',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Romário', minuto: "7'", equipo: 'local' },
              { jugador: 'Dely Valdés', minuto: "82'", equipo: 'visitante', codigo: 'julio-cesar-dely-valdes' },
            ],
          },
        ],
      },
      {
        numero: 9,
        fecha: '2 NOV',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'R.C. Deportivo de La Coruña',
            golesLocal: 1,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Rivas', minuto: "53'", equipo: 'local', codigo: 'antonio-rivas-martinez' },
              { jugador: 'Madar', minuto: "89'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 10,
        fecha: '9 NOV',
        partidos: [
          {
            local: 'Real Sporting de Gijón',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Bango', minuto: "10'", equipo: 'local' },
              { jugador: 'Juanchi González', minuto: "18'", equipo: 'visitante', codigo: 'juan-antonio-gonzalez-crespo' },
              { jugador: 'Dely Valdés', minuto: "53'", equipo: 'visitante', codigo: 'julio-cesar-dely-valdes' },
            ],
          },
        ],
      },
      {
        numero: 11,
        fecha: '12 NOV',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'C.D. Tenerife',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Juanchi González', minuto: "56'", equipo: 'local', codigo: 'juan-antonio-gonzalez-crespo' },
            ],
          },
        ],
      },
      {
        numero: 12,
        fecha: '16 NOV',
        partidos: [
          {
            local: 'R.C.D. Mallorca',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Pompei', minuto: "50'", equipo: 'visitante', codigo: 'roberto-fabian-pompei' },
              { jugador: 'Mena', minuto: "55'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 13,
        fecha: '22 NOV',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'F.C. Barcelona',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Pompei', minuto: "67'", equipo: 'local', codigo: 'roberto-fabian-pompei', tipo: 'penalti' },
            ],
          },
        ],
      },
      {
        numero: 14,
        fecha: '30 NOV',
        partidos: [
          {
            local: 'Racing de Santander',
            visitante: 'Real Oviedo',
            golesLocal: 0,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [],
          },
        ],
      },
      {
        numero: 15,
        fecha: '6 DIC',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Real Madrid',
            golesLocal: 1,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Raúl', minuto: "47'", equipo: 'visitante' },
              { jugador: 'Juanchi González', minuto: "88'", equipo: 'local', codigo: 'juan-antonio-gonzalez-crespo' },
            ],
          },
        ],
      },
      {
        numero: 16,
        fecha: '14 DIC',
        partidos: [
          {
            local: 'Real Valladolid',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Peternac', minuto: "36'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 17,
        fecha: '17 DIC',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Athletic Club',
            golesLocal: 1,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Urzaiz', minuto: "20'", equipo: 'visitante' },
              { jugador: 'César', minuto: "83'", equipo: 'local', codigo: 'cesar-martin-villar' },
              { jugador: 'Urzaiz', minuto: "86'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 18,
        fecha: '21 DIC',
        partidos: [
          {
            local: 'R.C. Celta de Vigo',
            visitante: 'Real Oviedo',
            golesLocal: 3,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Cadete', minuto: "64'", equipo: 'local' },
              { jugador: 'Revivo', minuto: "83'", equipo: 'local' },
              { jugador: 'Karpin', minuto: "89'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 19,
        fecha: '4 ENE',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'S.D. Compostela',
            golesLocal: 1,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Penev', minuto: "28'", equipo: 'visitante', tipo: 'penalti' },
              { jugador: 'Dely Valdés', minuto: "64'", equipo: 'local', codigo: 'julio-cesar-dely-valdes' },
            ],
          },
        ],
      },
      {
        numero: 20,
        fecha: '11 ENE',
        partidos: [
          {
            local: 'C.P. Mérida',
            visitante: 'Real Oviedo',
            golesLocal: 2,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Pompei', minuto: "33'", equipo: 'visitante', codigo: 'roberto-fabian-pompei' },
              { jugador: 'Sabas', minuto: "40'", equipo: 'local' },
              { jugador: 'Sabas', minuto: "43'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 21,
        fecha: '17 ENE',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Real Zaragoza',
            golesLocal: 3,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Pompei', minuto: "8'", equipo: 'local', codigo: 'roberto-fabian-pompei' },
              { jugador: 'Dubovský', minuto: "41'", equipo: 'local', codigo: 'peter-dubovsky' },
              { jugador: 'Pompei', minuto: "50'", equipo: 'local', codigo: 'roberto-fabian-pompei', tipo: 'penalti' },
            ],
          },
        ],
      },
      {
        numero: 22,
        fecha: '25 ENE',
        partidos: [
          {
            local: 'R.C.D. Espanyol',
            visitante: 'Real Oviedo',
            golesLocal: 0,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [],
          },
        ],
      },
      {
        numero: 23,
        fecha: '31 ENE',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Real Betis',
            golesLocal: 0,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [],
          },
        ],
      },
      {
        numero: 24,
        fecha: '9 FEB',
        partidos: [
          {
            local: 'Club Atlético de Madrid',
            visitante: 'Real Oviedo',
            golesLocal: 4,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'José Mari', minuto: "25'", equipo: 'local' },
              { jugador: 'Vieri', minuto: "35'", equipo: 'local' },
              { jugador: 'Vieri', minuto: "66'", equipo: 'local' },
              { jugador: 'Dely Valdés', minuto: "83'", equipo: 'visitante', codigo: 'julio-cesar-dely-valdes' },
              { jugador: 'Paunović', minuto: "86'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 25,
        fecha: '15 FEB',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'U.D. Salamanca',
            golesLocal: 2,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Juanchi González', minuto: "14'", equipo: 'local', codigo: 'juan-antonio-gonzalez-crespo' },
              { jugador: 'Pompei', minuto: "89'", equipo: 'local', codigo: 'roberto-fabian-pompei' },
            ],
          },
        ],
      },
      {
        numero: 26,
        fecha: '22 FEB',
        partidos: [
          {
            local: 'Real Sociedad',
            visitante: 'Real Oviedo',
            golesLocal: 2,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Dely Valdés', minuto: "28'", equipo: 'visitante', codigo: 'julio-cesar-dely-valdes' },
              { jugador: 'Craioveanu', minuto: "33'", equipo: 'local' },
              { jugador: 'Kovačević', minuto: "76'", equipo: 'local' },
              { jugador: 'Iván Iglesias', minuto: "85'", equipo: 'visitante', codigo: 'ivan-iglesias-corteguera' },
            ],
          },
        ],
      },
      {
        numero: 27,
        fecha: '1 MAR',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Valencia C.F.',
            golesLocal: 0,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [],
          },
        ],
      },
      {
        numero: 28,
        fecha: '8 MAR',
        partidos: [
          {
            local: 'R.C. Deportivo de La Coruña',
            visitante: 'Real Oviedo',
            golesLocal: 2,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Abreu', minuto: "31'", equipo: 'local' },
              { jugador: 'Juanchi González', minuto: "65'", equipo: 'visitante', codigo: 'juan-antonio-gonzalez-crespo' },
              { jugador: 'Djalminha', minuto: "83'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 29,
        fecha: '15 MAR',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Real Sporting de Gijón',
            golesLocal: 2,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Kaiku', minuto: "8'", equipo: 'visitante' },
              { jugador: 'Nikiforov', minuto: "16'", equipo: 'local', tipo: 'propia' },
              { jugador: 'Dely Valdés', minuto: "81'", equipo: 'local', codigo: 'julio-cesar-dely-valdes' },
            ],
          },
        ],
      },
      {
        numero: 30,
        fecha: '22 MAR',
        partidos: [
          {
            local: 'C.D. Tenerife',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Kodro', minuto: "37'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 31,
        fecha: '29 MAR',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'R.C.D. Mallorca',
            golesLocal: 0,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Amato', minuto: "29'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 32,
        fecha: '4 ABR',
        partidos: [
          {
            local: 'F.C. Barcelona',
            visitante: 'Real Oviedo',
            golesLocal: 2,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Luis Enrique', minuto: "31'", equipo: 'local' },
              { jugador: 'Bogarde', minuto: "41'", equipo: 'local' },
              { jugador: 'Bogarde', minuto: "69'", equipo: 'visitante', tipo: 'propia' },
            ],
          },
        ],
      },
      {
        numero: 33,
        fecha: '12 ABR',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Racing de Santander',
            golesLocal: 0,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Alberto', minuto: "80'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 34,
        fecha: '19 ABR',
        partidos: [
          {
            local: 'Real Madrid',
            visitante: 'Real Oviedo',
            golesLocal: 5,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Morientes', minuto: "15'", equipo: 'local' },
              { jugador: 'Raúl', minuto: "40'", equipo: 'local' },
              { jugador: 'Sanchis', minuto: "51'", equipo: 'local' },
              { jugador: 'Dely Valdés', minuto: "62'", equipo: 'visitante', codigo: 'julio-cesar-dely-valdes' },
              { jugador: 'Morientes', minuto: "73'", equipo: 'local' },
              { jugador: 'Raúl', minuto: "83'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 35,
        fecha: '26 ABR',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Real Valladolid',
            golesLocal: 0,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Víctor', minuto: "54'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 36,
        fecha: '3 MAY',
        partidos: [
          {
            local: 'Athletic Club',
            visitante: 'Real Oviedo',
            golesLocal: 3,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Ziganda', minuto: "44'", equipo: 'local' },
              { jugador: 'Urzaiz', minuto: "70'", equipo: 'local' },
              { jugador: 'Lasa', minuto: "93'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 37,
        fecha: '10 MAY',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'R.C. Celta de Vigo',
            golesLocal: 3,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Dubovský', minuto: "8'", equipo: 'local', codigo: 'peter-dubovsky' },
              { jugador: 'Iván Iglesias', minuto: "56'", equipo: 'local', codigo: 'ivan-iglesias-corteguera' },
              { jugador: 'Moisés', minuto: "87'", equipo: 'visitante' },
              { jugador: 'Losada', minuto: "89'", equipo: 'local', codigo: 'roberto-losada-rodriguez' },
            ],
          },
        ],
      },
      {
        numero: 38,
        fecha: '15 MAY',
        partidos: [
          {
            local: 'S.D. Compostela',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Penev', minuto: "20'", equipo: 'local' },
            ],
          },
        ],
      },
    ],
  },
  '1996-97': {
    nombre: '1996/97',
    competicion: 'Primera División',
    jornadas: [
      {
        numero: 1,
        fecha: '1 SEP',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'F.C. Barcelona',
            golesLocal: 2,
            golesVisitante: 4,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Stoichkov', minuto: "47'", equipo: 'visitante' },
              { jugador: 'Stoichkov', minuto: "50'", equipo: 'visitante' },
              { jugador: 'Oli', minuto: "66'", equipo: 'local', codigo: 'oliverio-jesus-alvarez-gonzalez' },
              { jugador: 'Luis Enrique', minuto: "76'", equipo: 'visitante' },
              { jugador: 'Toni Velamazán', minuto: "87'", equipo: 'local', codigo: 'antonio-velamazan-tejedor' },
              { jugador: 'Luis Enrique', minuto: "89'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 2,
        fecha: '8 SEP',
        partidos: [
          {
            local: 'Real Valladolid',
            visitante: 'Real Oviedo',
            golesLocal: 0,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Toni Velamazán', minuto: "89'", equipo: 'visitante', codigo: 'antonio-velamazan-tejedor' },
            ],
          },
        ],
      },
      {
        numero: 3,
        fecha: '15 SEP',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Athletic Club',
            golesLocal: 2,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Oli', minuto: "61'", equipo: 'local', codigo: 'oliverio-jesus-alvarez-gonzalez' },
              { jugador: 'Paulo Bento', minuto: "83'", equipo: 'local', codigo: 'paulo-jorge-gomes-bento' },
            ],
          },
        ],
      },
      {
        numero: 4,
        fecha: '22 SEP',
        partidos: [
          {
            local: 'C.F. Extremadura',
            visitante: 'Real Oviedo',
            golesLocal: 0,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Oli', minuto: "11'", equipo: 'visitante', codigo: 'oliverio-jesus-alvarez-gonzalez' },
              { jugador: 'Paulo Bento', minuto: "33'", equipo: 'visitante', codigo: 'paulo-jorge-gomes-bento' },
            ],
          },
        ],
      },
      {
        numero: 5,
        fecha: '29 SEP',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Real Madrid',
            golesLocal: 2,
            golesVisitante: 3,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Šuker', minuto: "14'", equipo: 'visitante' },
              { jugador: 'Mijatović', minuto: "15'", equipo: 'visitante' },
              { jugador: 'Víctor', minuto: "43'", equipo: 'visitante' },
              { jugador: 'Dubovský', minuto: "63'", equipo: 'local', codigo: 'peter-dubovsky', tipo: 'penalti' },
              { jugador: 'Gamboa', minuto: "84'", equipo: 'local', codigo: 'fernando-andres-gamboa' },
            ],
          },
        ],
      },
      {
        numero: 6,
        fecha: '2 OCT',
        partidos: [
          {
            local: 'R.C. Celta de Vigo',
            visitante: 'Real Oviedo',
            golesLocal: 3,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Gudelj', minuto: "16'", equipo: 'local' },
              { jugador: 'Gudelj', minuto: "27'", equipo: 'local' },
              { jugador: 'Oli', minuto: "47'", equipo: 'visitante', codigo: 'oliverio-jesus-alvarez-gonzalez' },
              { jugador: 'Del Solar', minuto: "63'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 7,
        fecha: '13 OCT',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'R.C. Deportivo de La Coruña',
            golesLocal: 0,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Donato', minuto: "89'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 8,
        fecha: '19 OCT',
        partidos: [
          {
            local: 'Hércules C.F.',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Oli', minuto: "44'", equipo: 'visitante', codigo: 'oliverio-jesus-alvarez-gonzalez' },
              { jugador: 'Pavličić', minuto: "65'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 9,
        fecha: '23 OCT',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Real Betis',
            golesLocal: 1,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Manel', minuto: "9'", equipo: 'local', codigo: 'jose-manuel-menendez-erimia' },
              { jugador: 'Kowalczyk', minuto: "27'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 10,
        fecha: '27 OCT',
        partidos: [
          {
            local: 'Rayo Vallecano',
            visitante: 'Real Oviedo',
            golesLocal: 2,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Guilherme', minuto: "8'", equipo: 'local' },
              { jugador: 'Oli', minuto: "24'", equipo: 'visitante', codigo: 'oliverio-jesus-alvarez-gonzalez' },
              { jugador: 'Ezequiel Castillo', minuto: "41'", equipo: 'local' },
              { jugador: 'Iván Ania', minuto: "85'", equipo: 'visitante', codigo: 'ivan-ania-cadavieco' },
            ],
          },
        ],
      },
      {
        numero: 11,
        fecha: '3 NOV',
        partidos: [
          {
            local: 'Club Atlético de Madrid',
            visitante: 'Real Oviedo',
            golesLocal: 3,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Caminero', minuto: "35'", equipo: 'local' },
              { jugador: 'Esnáider', minuto: "72'", equipo: 'local' },
              { jugador: 'Esnáider', minuto: "86'", equipo: 'local', tipo: 'penalti' },
            ],
          },
        ],
      },
      {
        numero: 12,
        fecha: '10 NOV',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'R.C.D. Espanyol',
            golesLocal: 3,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Lardín', minuto: "6'", equipo: 'visitante' },
              { jugador: 'Dubovský', minuto: "30'", equipo: 'local', codigo: 'peter-dubovsky' },
              { jugador: 'Oli', minuto: "77'", equipo: 'local', codigo: 'oliverio-jesus-alvarez-gonzalez' },
              { jugador: 'Oli', minuto: "89'", equipo: 'local', codigo: 'oliverio-jesus-alvarez-gonzalez', tipo: 'penalti' },
            ],
          },
        ],
      },
      {
        numero: 13,
        fecha: '17 NOV',
        partidos: [
          {
            local: 'Racing de Santander',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Beschastnykh', minuto: "77'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 14,
        fecha: '24 NOV',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Real Sociedad',
            golesLocal: 0,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [],
          },
        ],
      },
      {
        numero: 15,
        fecha: '1 DIC',
        partidos: [
          {
            local: 'Real Zaragoza',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Poyet', minuto: "34'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 16,
        fecha: '8 DIC',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'C.D. Tenerife',
            golesLocal: 1,
            golesVisitante: 3,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Oli', minuto: "16'", equipo: 'local', codigo: 'oliverio-jesus-alvarez-gonzalez' },
              { jugador: 'Juanele', minuto: "25'", equipo: 'visitante' },
              { jugador: 'Juanele', minuto: "35'", equipo: 'visitante' },
              { jugador: 'Pablo Paz', minuto: "86'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 17,
        fecha: '22 DIC',
        partidos: [
          {
            local: 'S.D. Compostela',
            visitante: 'Real Oviedo',
            golesLocal: 0,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Dubovský', minuto: "15'", equipo: 'visitante', codigo: 'peter-dubovsky' },
              { jugador: 'Maqueda', minuto: "24'", equipo: 'visitante', codigo: 'pablo-jose-maqueda-andres' },
            ],
          },
        ],
      },
      {
        numero: 18,
        fecha: '5 ENE',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'C.D. Logroñés',
            golesLocal: 2,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Maqueda', minuto: "24'", equipo: 'local', codigo: 'pablo-jose-maqueda-andres' },
              { jugador: 'Oli', minuto: "47'", equipo: 'local', codigo: 'oliverio-jesus-alvarez-gonzalez' },
              { jugador: 'Rubén Sosa', minuto: "89'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 19,
        fecha: '12 ENE',
        partidos: [
          {
            local: 'Sevilla F.C.',
            visitante: 'Real Oviedo',
            golesLocal: 2,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Prosinečki', minuto: "32'", equipo: 'local', tipo: 'penalti' },
              { jugador: 'Dubovský', minuto: "44'", equipo: 'visitante', codigo: 'peter-dubovsky', tipo: 'penalti' },
              { jugador: 'Prosinečki', minuto: "89'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 20,
        fecha: '19 ENE',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Valencia C.F.',
            golesLocal: 3,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Maqueda', minuto: "18'", equipo: 'local', codigo: 'pablo-jose-maqueda-andres' },
              { jugador: 'Rivas', minuto: "58'", equipo: 'local', codigo: 'antonio-rivas-martinez' },
              { jugador: 'Maqueda', minuto: "67'", equipo: 'local', codigo: 'pablo-jose-maqueda-andres' },
            ],
          },
        ],
      },
      {
        numero: 21,
        fecha: '26 ENE',
        partidos: [
          {
            local: 'Real Sporting de Gijón',
            visitante: 'Real Oviedo',
            golesLocal: 0,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [],
          },
        ],
      },
      {
        numero: 22,
        fecha: '2 FEB',
        partidos: [
          {
            local: 'F.C. Barcelona',
            visitante: 'Real Oviedo',
            golesLocal: 2,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Pizzi', minuto: "60'", equipo: 'local' },
              { jugador: 'Ronaldo', minuto: "67'", equipo: 'local' },
              { jugador: 'Oli', minuto: "75'", equipo: 'visitante', codigo: 'oliverio-jesus-alvarez-gonzalez' },
              { jugador: 'Oli', minuto: "89'", equipo: 'visitante', codigo: 'oliverio-jesus-alvarez-gonzalez' },
            ],
          },
        ],
      },
      {
        numero: 23,
        fecha: '9 FEB',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Real Valladolid',
            golesLocal: 1,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Soto', minuto: "17'", equipo: 'visitante' },
              { jugador: 'Maqueda', minuto: "59'", equipo: 'local', codigo: 'pablo-jose-maqueda-andres' },
            ],
          },
        ],
      },
      {
        numero: 24,
        fecha: '16 FEB',
        partidos: [
          {
            local: 'Athletic Club',
            visitante: 'Real Oviedo',
            golesLocal: 3,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Gamboa', minuto: "21'", equipo: 'visitante', codigo: 'fernando-andres-gamboa' },
              { jugador: 'Urzaiz', minuto: "49'", equipo: 'local' },
              { jugador: 'Urzaiz', minuto: "67'", equipo: 'local' },
              { jugador: 'Iván Ania', minuto: "78'", equipo: 'visitante', codigo: 'ivan-ania-cadavieco' },
              { jugador: 'Urzaiz', minuto: "85'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 25,
        fecha: '19 FEB',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'C.F. Extremadura',
            golesLocal: 0,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [],
          },
        ],
      },
      {
        numero: 26,
        fecha: '23 FEB',
        partidos: [
          {
            local: 'Real Madrid',
            visitante: 'Real Oviedo',
            golesLocal: 6,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Šuker', minuto: "3'", equipo: 'local', tipo: 'penalti' },
              { jugador: 'Mijatović', minuto: "56'", equipo: 'local' },
              { jugador: 'Šuker', minuto: "59'", equipo: 'local' },
              { jugador: 'Šuker', minuto: "61'", equipo: 'local' },
              { jugador: 'Raúl', minuto: "66'", equipo: 'local' },
              { jugador: 'Toni Velamazán', minuto: "87'", equipo: 'visitante', codigo: 'antonio-velamazan-tejedor' },
              { jugador: 'Víctor', minuto: "89'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 27,
        fecha: '2 MAR',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'R.C. Celta de Vigo',
            golesLocal: 2,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Mostovoi', minuto: "2'", equipo: 'visitante' },
              { jugador: 'Oli', minuto: "49'", equipo: 'local', codigo: 'oliverio-jesus-alvarez-gonzalez' },
              { jugador: 'Maqueda', minuto: "53'", equipo: 'local', codigo: 'pablo-jose-maqueda-andres' },
            ],
          },
        ],
      },
      {
        numero: 28,
        fecha: '9 MAR',
        partidos: [
          {
            local: 'R.C. Deportivo de La Coruña',
            visitante: 'Real Oviedo',
            golesLocal: 3,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Renaldo', minuto: "35'", equipo: 'local' },
              { jugador: 'Martins', minuto: "42'", equipo: 'local' },
              { jugador: 'Renaldo', minuto: "79'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 29,
        fecha: '16 MAR',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Hércules C.F.',
            golesLocal: 2,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Oli', minuto: "40'", equipo: 'local', codigo: 'oliverio-jesus-alvarez-gonzalez' },
              { jugador: 'Iván Iglesias', minuto: "44'", equipo: 'local', codigo: 'ivan-iglesias-corteguera' },
            ],
          },
        ],
      },
      {
        numero: 30,
        fecha: '22 MAR',
        partidos: [
          {
            local: 'Real Betis',
            visitante: 'Real Oviedo',
            golesLocal: 4,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Pier', minuto: "21'", equipo: 'local' },
              { jugador: 'Alfonso', minuto: "52'", equipo: 'local' },
              { jugador: 'Bjelica', minuto: "87'", equipo: 'local' },
              { jugador: 'Finidi', minuto: "89'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 31,
        fecha: '30 MAR',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Rayo Vallecano',
            golesLocal: 0,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Ezequiel Castillo', minuto: "43'", equipo: 'visitante' },
              { jugador: 'Guilherme', minuto: "77'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 32,
        fecha: '5 ABR',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Club Atlético de Madrid',
            golesLocal: 4,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Oli', minuto: "3'", equipo: 'local', codigo: 'oliverio-jesus-alvarez-gonzalez' },
              { jugador: 'Oli', minuto: "21'", equipo: 'local', codigo: 'oliverio-jesus-alvarez-gonzalez', tipo: 'penalti' },
              { jugador: 'Iván Iglesias', minuto: "25'", equipo: 'local', codigo: 'ivan-iglesias-corteguera' },
              { jugador: 'Iván Iglesias', minuto: "44'", equipo: 'local', codigo: 'ivan-iglesias-corteguera' },
              { jugador: 'Esnáider', minuto: "48'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 33,
        fecha: '14 ABR',
        partidos: [
          {
            local: 'R.C.D. Espanyol',
            visitante: 'Real Oviedo',
            golesLocal: 2,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Tamudo', minuto: "48'", equipo: 'local' },
              { jugador: 'Lardín', minuto: "61'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 34,
        fecha: '17 ABR',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Racing de Santander',
            golesLocal: 1,
            golesVisitante: 5,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Beschastnykh', minuto: "17'", equipo: 'visitante' },
              { jugador: 'Iván Iglesias', minuto: "32'", equipo: 'local', codigo: 'ivan-iglesias-corteguera' },
              { jugador: 'Zalazar', minuto: "33'", equipo: 'visitante' },
              { jugador: 'Merino', minuto: "49'", equipo: 'visitante' },
              { jugador: 'Correa', minuto: "85'", equipo: 'visitante' },
              { jugador: 'Correa', minuto: "89'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 35,
        fecha: '20 ABR',
        partidos: [
          {
            local: 'Real Sociedad',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Craioveanu', minuto: "24'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 36,
        fecha: '4 MAY',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Real Zaragoza',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Oli', minuto: "74'", equipo: 'local', codigo: 'oliverio-jesus-alvarez-gonzalez' },
            ],
          },
        ],
      },
      {
        numero: 37,
        fecha: '11 MAY',
        partidos: [
          {
            local: 'C.D. Tenerife',
            visitante: 'Real Oviedo',
            golesLocal: 2,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Pinilla', minuto: "5'", equipo: 'local' },
              { jugador: 'Oli', minuto: "32'", equipo: 'visitante', codigo: 'oliverio-jesus-alvarez-gonzalez' },
              { jugador: 'Oli', minuto: "63'", equipo: 'visitante', codigo: 'oliverio-jesus-alvarez-gonzalez' },
              { jugador: 'Jokanović', minuto: "80'", equipo: 'local', tipo: 'penalti' },
            ],
          },
        ],
      },
      {
        numero: 38,
        fecha: '18 MAY',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'S.D. Compostela',
            golesLocal: 2,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Iván Ania', minuto: "4'", equipo: 'local', codigo: 'ivan-ania-cadavieco' },
              { jugador: 'Stojkovski', minuto: "39'", equipo: 'local', codigo: 'dimitrija-stojkovski' },
              { jugador: 'Ohen', minuto: "64'", equipo: 'visitante' },
              { jugador: 'Manuel', minuto: "81'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 39,
        fecha: '25 MAY',
        partidos: [
          {
            local: 'C.D. Logroñés',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Canals', minuto: "53'", equipo: 'local' },
              { jugador: 'Borrelli', minuto: "54'", equipo: 'visitante', codigo: 'juan-jose-borrelli' },
            ],
          },
        ],
      },
      {
        numero: 40,
        fecha: '1 JUN',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Sevilla F.C.',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Maqueda', minuto: "89'", equipo: 'local', codigo: 'pablo-jose-maqueda-andres' },
            ],
          },
        ],
      },
      {
        numero: 41,
        fecha: '15 JUN',
        partidos: [
          {
            local: 'Valencia C.F.',
            visitante: 'Real Oviedo',
            golesLocal: 2,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Leandro', minuto: "12'", equipo: 'local' },
              { jugador: 'Oli', minuto: "33'", equipo: 'visitante', codigo: 'oliverio-jesus-alvarez-gonzalez' },
              { jugador: 'Karpin', minuto: "70'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 42,
        fecha: '22 JUN',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Real Sporting de Gijón',
            golesLocal: 0,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [],
          },
        ],
      },
    ],
  },
  '1995-96': {
    nombre: '1995/96',
    competicion: 'Primera División',
    jornadas: [
      {
        numero: 1,
        fecha: '3 SEP',
        partidos: [
          {
            local: 'Real Zaragoza',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Aguado', minuto: "14'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 2,
        fecha: '10 SEP',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Rayo Vallecano',
            golesLocal: 2,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Pedro Alberto', minuto: "19'", equipo: 'local', codigo: 'pedro-alberto-cano-arenas' },
              { jugador: 'Oli', minuto: "56'", equipo: 'local', codigo: 'oliverio-jesus-alvarez-gonzalez' },
            ],
          },
        ],
      },
      {
        numero: 3,
        fecha: '17 SEP',
        partidos: [
          {
            local: 'Real Madrid',
            visitante: 'Real Oviedo',
            golesLocal: 2,
            golesVisitante: 3,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Zamorano', minuto: "2'", equipo: 'local' },
              { jugador: 'Oli', minuto: "9'", equipo: 'visitante', codigo: 'oliverio-jesus-alvarez-gonzalez' },
              { jugador: 'Zamorano', minuto: "29'", equipo: 'local' },
              { jugador: 'Oli', minuto: "43'", equipo: 'visitante', codigo: 'oliverio-jesus-alvarez-gonzalez' },
              { jugador: 'Rivas', minuto: "47'", equipo: 'visitante', codigo: 'antonio-rivas-martinez' },
            ],
          },
        ],
      },
      {
        numero: 4,
        fecha: '24 SEP',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Athletic Club',
            golesLocal: 0,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [],
          },
        ],
      },
      {
        numero: 5,
        fecha: '1 OCT',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Real Betis',
            golesLocal: 0,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Menéndez', minuto: "21'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 6,
        fecha: '4 OCT',
        partidos: [
          {
            local: 'F.C. Barcelona',
            visitante: 'Real Oviedo',
            golesLocal: 4,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Bakero', minuto: "15'", equipo: 'local' },
              { jugador: 'Bakero', minuto: "31'", equipo: 'local' },
              { jugador: 'Bakero', minuto: "36'", equipo: 'local' },
              { jugador: 'Oli', minuto: "59'", equipo: 'visitante', codigo: 'oliverio-jesus-alvarez-gonzalez' },
              { jugador: 'Hagi', minuto: "88'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 7,
        fecha: '8 OCT',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Valencia C.F.',
            golesLocal: 0,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Fernando', minuto: "78'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 8,
        fecha: '15 OCT',
        partidos: [
          {
            local: 'S.D. Compostela',
            visitante: 'Real Oviedo',
            golesLocal: 4,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Christensen', minuto: "11'", equipo: 'local' },
              { jugador: 'José Ramón', minuto: "43'", equipo: 'local' },
              { jugador: 'Dubovský', minuto: "64'", equipo: 'visitante', codigo: 'peter-dubovsky' },
              { jugador: 'Christensen', minuto: "72'", equipo: 'local' },
              { jugador: 'José Ramón', minuto: "89'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 9,
        fecha: '22 OCT',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'U.D. Salamanca',
            golesLocal: 2,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Carlos', minuto: "40'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo' },
              { jugador: 'Barbarà', minuto: "53'", equipo: 'visitante' },
              { jugador: 'Del Solar', minuto: "62'", equipo: 'visitante' },
              { jugador: 'Dubovský', minuto: "69'", equipo: 'local', codigo: 'peter-dubovsky', tipo: 'penalti' },
            ],
          },
        ],
      },
      {
        numero: 10,
        fecha: '29 OCT',
        partidos: [
          {
            local: 'C.D. Tenerife',
            visitante: 'Real Oviedo',
            golesLocal: 3,
            golesVisitante: 3,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Julio Llorente', minuto: "14'", equipo: 'local' },
              { jugador: 'Manel', minuto: "54'", equipo: 'visitante', codigo: 'jose-manuel-menendez-erimia' },
              { jugador: 'Oli', minuto: "68'", equipo: 'visitante', codigo: 'oliverio-jesus-alvarez-gonzalez' },
              { jugador: 'Felipe', minuto: "74'", equipo: 'local' },
              { jugador: 'Julio Llorente', minuto: "77'", equipo: 'local' },
              { jugador: 'Dubovský', minuto: "89'", equipo: 'visitante', codigo: 'peter-dubovsky', tipo: 'penalti' },
            ],
          },
        ],
      },
      {
        numero: 11,
        fecha: '5 NOV',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Albacete Balompié',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Dubovský', minuto: "66'", equipo: 'local', codigo: 'peter-dubovsky' },
            ],
          },
        ],
      },
      {
        numero: 12,
        fecha: '12 NOV',
        partidos: [
          {
            local: 'Real Sociedad',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Pürk', minuto: "44'", equipo: 'local' },
              { jugador: 'Oli', minuto: "70'", equipo: 'visitante', codigo: 'oliverio-jesus-alvarez-gonzalez' },
            ],
          },
        ],
      },
      {
        numero: 13,
        fecha: '19 NOV',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Racing de Santander',
            golesLocal: 2,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Popov', minuto: "44'", equipo: 'visitante' },
              { jugador: 'Dubovský', minuto: "80'", equipo: 'local', codigo: 'peter-dubovsky', tipo: 'penalti' },
              { jugador: 'Oli', minuto: "89'", equipo: 'local', codigo: 'oliverio-jesus-alvarez-gonzalez' },
            ],
          },
        ],
      },
      {
        numero: 14,
        fecha: '26 NOV',
        partidos: [
          {
            local: 'Club Atlético de Madrid',
            visitante: 'Real Oviedo',
            golesLocal: 3,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Vizcaíno', minuto: "21'", equipo: 'local' },
              { jugador: 'Simeone', minuto: "60'", equipo: 'local' },
              { jugador: 'López', minuto: "87'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 15,
        fecha: '3 DIC',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Real Sporting de Gijón',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Bango', minuto: "89'", equipo: 'local', tipo: 'propia' },
            ],
          },
        ],
      },
      {
        numero: 16,
        fecha: '10 DIC',
        partidos: [
          {
            local: 'Sevilla F.C.',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Oli', minuto: "14'", equipo: 'visitante', codigo: 'oliverio-jesus-alvarez-gonzalez' },
              { jugador: 'Jeličić', minuto: "72'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 17,
        fecha: '17 DIC',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'R.C.D. Espanyol',
            golesLocal: 1,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Răducioiu', minuto: "28'", equipo: 'visitante', tipo: 'penalti' },
              { jugador: 'Carlos', minuto: "44'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo' },
              { jugador: 'Bogdanović', minuto: "84'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 18,
        fecha: '20 DIC',
        partidos: [
          {
            local: 'R.C. Celta de Vigo',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Gudelj', minuto: "89'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 19,
        fecha: '3 ENE',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'R.C. Deportivo de La Coruña',
            golesLocal: 0,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Begiristain', minuto: "75'", equipo: 'visitante' },
              { jugador: 'Fran', minuto: "89'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 20,
        fecha: '7 ENE',
        partidos: [
          {
            local: 'Real Valladolid',
            visitante: 'Real Oviedo',
            golesLocal: 2,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Losada', minuto: "14'", equipo: 'visitante', codigo: 'roberto-losada-rodriguez' },
              { jugador: 'Losada', minuto: "26'", equipo: 'visitante', codigo: 'roberto-losada-rodriguez' },
              { jugador: 'Fernando', minuto: "34'", equipo: 'local' },
              { jugador: 'Iván Campo', minuto: "42'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 21,
        fecha: '14 ENE',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'C.P. Mérida',
            golesLocal: 0,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [],
          },
        ],
      },
      {
        numero: 22,
        fecha: '21 ENE',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Real Zaragoza',
            golesLocal: 1,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Aragón', minuto: "12'", equipo: 'visitante' },
              { jugador: 'Berto', minuto: "44'", equipo: 'local', codigo: 'alberto-martinez-diaz' },
            ],
          },
        ],
      },
      {
        numero: 23,
        fecha: '24 ENE',
        partidos: [
          {
            local: 'Rayo Vallecano',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Armando', minuto: "6'", equipo: 'visitante', codigo: 'armando-alvarez-alvarez' },
              { jugador: 'Guilherme', minuto: "50'", equipo: 'local' },
              { jugador: 'Oli', minuto: "68'", equipo: 'visitante', codigo: 'oliverio-jesus-alvarez-gonzalez' },
            ],
          },
        ],
      },
      {
        numero: 24,
        fecha: '28 ENE',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Real Madrid',
            golesLocal: 1,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Raúl', minuto: "7'", equipo: 'visitante' },
              { jugador: 'Carlos', minuto: "37'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo' },
              { jugador: 'Raúl', minuto: "83'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 25,
        fecha: '4 FEB',
        partidos: [
          {
            local: 'Athletic Club',
            visitante: 'Real Oviedo',
            golesLocal: 0,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Suárez', minuto: "37'", equipo: 'visitante', codigo: 'roberto-suarez-alvarez' },
            ],
          },
        ],
      },
      {
        numero: 26,
        fecha: '11 FEB',
        partidos: [
          {
            local: 'Real Betis',
            visitante: 'Real Oviedo',
            golesLocal: 2,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Pier', minuto: "44'", equipo: 'local' },
              { jugador: 'Losada', minuto: "64'", equipo: 'visitante', codigo: 'roberto-losada-rodriguez' },
              { jugador: 'Alexis', minuto: "87'", equipo: 'local', tipo: 'penalti' },
            ],
          },
        ],
      },
      {
        numero: 27,
        fecha: '18 FEB',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'F.C. Barcelona',
            golesLocal: 1,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Bakero', minuto: "1'", equipo: 'visitante' },
              { jugador: 'Oli', minuto: "27'", equipo: 'local', codigo: 'oliverio-jesus-alvarez-gonzalez' },
              { jugador: 'Amor', minuto: "81'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 28,
        fecha: '25 FEB',
        partidos: [
          {
            local: 'Valencia C.F.',
            visitante: 'Real Oviedo',
            golesLocal: 3,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Poyatos', minuto: "13'", equipo: 'local' },
              { jugador: 'César', minuto: "32'", equipo: 'visitante', codigo: 'cesar-martin-villar' },
              { jugador: 'Mijatović', minuto: "53'", equipo: 'local' },
              { jugador: 'Arroyo', minuto: "88'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 29,
        fecha: '3 MAR',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'S.D. Compostela',
            golesLocal: 3,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Christiansen', minuto: "4'", equipo: 'local', codigo: 'thomas-christiansen-tarin' },
              { jugador: 'Ohen', minuto: "14'", equipo: 'visitante' },
              { jugador: 'Christiansen', minuto: "69'", equipo: 'local', codigo: 'thomas-christiansen-tarin' },
              { jugador: 'Carlos', minuto: "89'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo' },
            ],
          },
        ],
      },
      {
        numero: 30,
        fecha: '10 MAR',
        partidos: [
          {
            local: 'U.D. Salamanca',
            visitante: 'Real Oviedo',
            golesLocal: 0,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Carlos', minuto: "88'", equipo: 'visitante', codigo: 'carlos-antonio-munoz-cobo' },
            ],
          },
        ],
      },
      {
        numero: 31,
        fecha: '17 MAR',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'C.D. Tenerife',
            golesLocal: 1,
            golesVisitante: 3,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Juanele', minuto: "44'", equipo: 'visitante' },
              { jugador: 'Pizzi', minuto: "61'", equipo: 'visitante' },
              { jugador: 'Oli', minuto: "71'", equipo: 'local', codigo: 'oliverio-jesus-alvarez-gonzalez', tipo: 'penalti' },
              { jugador: 'Pinilla', minuto: "73'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 32,
        fecha: '24 MAR',
        partidos: [
          {
            local: 'Albacete Balompié',
            visitante: 'Real Oviedo',
            golesLocal: 0,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Dubovský', minuto: "62'", equipo: 'visitante', codigo: 'peter-dubovsky' },
            ],
          },
        ],
      },
      {
        numero: 33,
        fecha: '28 MAR',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Real Sociedad',
            golesLocal: 0,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [],
          },
        ],
      },
      {
        numero: 34,
        fecha: '31 MAR',
        partidos: [
          {
            local: 'Racing de Santander',
            visitante: 'Real Oviedo',
            golesLocal: 0,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [],
          },
        ],
      },
      {
        numero: 35,
        fecha: '6 ABR',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Club Atlético de Madrid',
            golesLocal: 1,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Caminero', minuto: "32'", equipo: 'visitante' },
              { jugador: 'Carlos', minuto: "59'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo' },
            ],
          },
        ],
      },
      {
        numero: 36,
        fecha: '14 ABR',
        partidos: [
          {
            local: 'Real Sporting de Gijón',
            visitante: 'Real Oviedo',
            golesLocal: 0,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Carlos', minuto: "47'", equipo: 'visitante', codigo: 'carlos-antonio-munoz-cobo' },
            ],
          },
        ],
      },
      {
        numero: 37,
        fecha: '21 ABR',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Sevilla F.C.',
            golesLocal: 2,
            golesVisitante: 3,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Onopko', minuto: "16'", equipo: 'local', codigo: 'viktor-savelyevich-onopko' },
              { jugador: 'Rafa Paz', minuto: "47'", equipo: 'visitante' },
              { jugador: 'Dubovský', minuto: "64'", equipo: 'local', codigo: 'peter-dubovsky' },
              { jugador: 'Rafa Paz', minuto: "67'", equipo: 'visitante' },
              { jugador: 'Monchu', minuto: "69'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 39,
        fecha: '5 MAY',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'R.C. Celta de Vigo',
            golesLocal: 1,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Gudelj', minuto: "9'", equipo: 'visitante' },
              { jugador: 'Christiansen', minuto: "72'", equipo: 'local', codigo: 'thomas-christiansen-tarin', tipo: 'penalti' },
            ],
          },
        ],
      },
      {
        numero: 38,
        fecha: '8 MAY',
        partidos: [
          {
            local: 'R.C.D. Espanyol',
            visitante: 'Real Oviedo',
            golesLocal: 5,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Urzaiz', minuto: "17'", equipo: 'local' },
              { jugador: 'Lardín', minuto: "22'", equipo: 'local' },
              { jugador: 'Bogdanović', minuto: "52'", equipo: 'local' },
              { jugador: 'Lardín', minuto: "75'", equipo: 'local' },
              { jugador: 'Torres Mestre', minuto: "80'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 40,
        fecha: '12 MAY',
        partidos: [
          {
            local: 'R.C. Deportivo de La Coruña',
            visitante: 'Real Oviedo',
            golesLocal: 0,
            golesVisitante: 4,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Carlos', minuto: "14'", equipo: 'visitante', codigo: 'carlos-antonio-munoz-cobo' },
              { jugador: 'Jerkan', minuto: "68'", equipo: 'visitante', codigo: 'nikola-jerkan' },
              { jugador: 'Carlos', minuto: "71'", equipo: 'visitante', codigo: 'carlos-antonio-munoz-cobo' },
              { jugador: 'Iván Ania', minuto: "84'", equipo: 'visitante', codigo: 'ivan-ania-cadavieco' },
            ],
          },
        ],
      },
      {
        numero: 41,
        fecha: '19 MAY',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Real Valladolid',
            golesLocal: 3,
            golesVisitante: 8,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Christiansen', minuto: "6'", equipo: 'local', codigo: 'thomas-christiansen-tarin', tipo: 'penalti' },
              { jugador: 'Peternac', minuto: "27'", equipo: 'visitante', tipo: 'penalti' },
              { jugador: 'Christiansen', minuto: "39'", equipo: 'local', codigo: 'thomas-christiansen-tarin', tipo: 'penalti' },
              { jugador: 'Peternac', minuto: "49'", equipo: 'visitante', tipo: 'penalti' },
              { jugador: 'Quevedo', minuto: "59'", equipo: 'visitante' },
              { jugador: 'Peternac', minuto: "67'", equipo: 'visitante', tipo: 'penalti' },
              { jugador: 'Peternac', minuto: "71'", equipo: 'visitante' },
              { jugador: 'Peternac', minuto: "84'", equipo: 'visitante', tipo: 'penalti' },
              { jugador: 'Carlos', minuto: "87'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo' },
              { jugador: 'Quevedo', minuto: "88'", equipo: 'visitante' },
              { jugador: 'Quevedo', minuto: "89'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 42,
        fecha: '26 MAY',
        partidos: [
          {
            local: 'C.P. Mérida',
            visitante: 'Real Oviedo',
            golesLocal: 3,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Quique Martín', minuto: "12'", equipo: 'local' },
              { jugador: 'Correa', minuto: "47'", equipo: 'local' },
              { jugador: 'Quique Martín', minuto: "57'", equipo: 'local' },
              { jugador: 'Chechu', minuto: "77'", equipo: 'visitante', codigo: 'jose-tome-martinez' },
            ],
          },
        ],
      },
    ],
  },
  '1994-95': {
    nombre: '1994/95',
    competicion: 'Primera División',
    jornadas: [
      {
        numero: 1,
        fecha: '4 SEP',
        partidos: [
          {
            local: 'R.C.D. Espanyol',
            visitante: 'Real Oviedo',
            golesLocal: 4,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Răducioiu', minuto: "45'", equipo: 'local' },
              { jugador: 'Lardín', minuto: "53'", equipo: 'local' },
              { jugador: 'Lardín', minuto: "60'", equipo: 'local' },
              { jugador: 'Carlos', minuto: "71'", equipo: 'visitante', codigo: 'carlos-antonio-munoz-cobo', tipo: 'penalti' },
              { jugador: 'Rivas', minuto: "74'", equipo: 'visitante', codigo: 'antonio-rivas-martinez' },
              { jugador: 'Francisco', minuto: "85'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 2,
        fecha: '11 SEP',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'S.D. Compostela',
            golesLocal: 2,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Carlos', minuto: "10'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo' },
              { jugador: 'Carlos', minuto: "28'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo' },
              { jugador: 'Christensen', minuto: "38'", equipo: 'visitante' },
              { jugador: 'Suárez', minuto: "59'", equipo: 'visitante', codigo: 'roberto-suarez-alvarez', tipo: 'propia' },
            ],
          },
        ],
      },
      {
        numero: 3,
        fecha: '18 SEP',
        partidos: [
          {
            local: 'Real Zaragoza',
            visitante: 'Real Oviedo',
            golesLocal: 2,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Esnáider', minuto: "20'", equipo: 'local' },
              { jugador: 'Esnáider', minuto: "27'", equipo: 'local' },
              { jugador: 'Carlos', minuto: "69'", equipo: 'visitante', codigo: 'carlos-antonio-munoz-cobo' },
            ],
          },
        ],
      },
      {
        numero: 4,
        fecha: '25 SEP',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Club Atlético de Madrid',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Armando', minuto: "73'", equipo: 'local', codigo: 'armando-alvarez-alvarez' },
            ],
          },
        ],
      },
      {
        numero: 5,
        fecha: '1 OCT',
        partidos: [
          {
            local: 'Valencia C.F.',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Fernando', minuto: "78'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 6,
        fecha: '9 OCT',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'C.D. Tenerife',
            golesLocal: 1,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Carlos', minuto: "32'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo' },
              { jugador: 'Felipe', minuto: "38'", equipo: 'visitante' },
              { jugador: 'Chano', minuto: "43'", equipo: 'visitante', tipo: 'penalti' },
            ],
          },
        ],
      },
      {
        numero: 7,
        fecha: '16 OCT',
        partidos: [
          {
            local: 'Real Sociedad',
            visitante: 'Real Oviedo',
            golesLocal: 3,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Loren', minuto: "7'", equipo: 'local' },
              { jugador: 'Carlos', minuto: "35'", equipo: 'visitante', codigo: 'carlos-antonio-munoz-cobo' },
              { jugador: 'Kodro', minuto: "47'", equipo: 'local' },
              { jugador: 'Kodro', minuto: "62'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 8,
        fecha: '23 OCT',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Sevilla F.C.',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Prosinečki', minuto: "10'", equipo: 'local', codigo: 'robert-prosinecki' },
            ],
          },
        ],
      },
      {
        numero: 9,
        fecha: '30 OCT',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Real Valladolid',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Janković', minuto: "60'", equipo: 'local', codigo: 'janko-jankovic' },
            ],
          },
        ],
      },
      {
        numero: 10,
        fecha: '6 NOV',
        partidos: [
          {
            local: 'F.C. Barcelona',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Stoichkov', minuto: "35'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 11,
        fecha: '19 NOV',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'R.C. Deportivo de La Coruña',
            golesLocal: 2,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Cristóbal', minuto: "3'", equipo: 'local', codigo: 'cristobal-parralo-aguilera' },
              { jugador: 'Rivas', minuto: "89'", equipo: 'local', codigo: 'antonio-rivas-martinez' },
            ],
          },
        ],
      },
      {
        numero: 12,
        fecha: '27 NOV',
        partidos: [
          {
            local: 'R.C. Celta de Vigo',
            visitante: 'Real Oviedo',
            golesLocal: 0,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [],
          },
        ],
      },
      {
        numero: 13,
        fecha: '4 DIC',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Real Betis',
            golesLocal: 0,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [],
          },
        ],
      },
      {
        numero: 14,
        fecha: '11 DIC',
        partidos: [
          {
            local: 'Real Madrid',
            visitante: 'Real Oviedo',
            golesLocal: 2,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Raúl', minuto: "56'", equipo: 'local' },
              { jugador: 'Laudrup', minuto: "59'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 15,
        fecha: '21 DIC',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'C.D. Logroñés',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Carlos', minuto: "55'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo' },
            ],
          },
        ],
      },
      {
        numero: 16,
        fecha: '8 ENE',
        partidos: [
          {
            local: 'Albacete Balompié',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Bjelica', minuto: "42'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 17,
        fecha: '15 ENE',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Athletic Club',
            golesLocal: 1,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Carlos', minuto: "4'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo' },
              { jugador: 'Julen Guerrero', minuto: "57'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 18,
        fecha: '22 ENE',
        partidos: [
          {
            local: 'Real Sporting de Gijón',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Pier', minuto: "38'", equipo: 'local' },
              { jugador: 'Carlos', minuto: "72'", equipo: 'visitante', codigo: 'carlos-antonio-munoz-cobo' },
            ],
          },
        ],
      },
      {
        numero: 19,
        fecha: '29 ENE',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Racing de Santander',
            golesLocal: 3,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Oli', minuto: "10'", equipo: 'local', codigo: 'oliverio-jesus-alvarez-gonzalez' },
              { jugador: 'Oli', minuto: "56'", equipo: 'local', codigo: 'oliverio-jesus-alvarez-gonzalez' },
              { jugador: 'Oli', minuto: "60'", equipo: 'local', codigo: 'oliverio-jesus-alvarez-gonzalez' },
              { jugador: 'Billabona', minuto: "83'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 20,
        fecha: '5 FEB',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'R.C.D. Espanyol',
            golesLocal: 3,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Jokanović', minuto: "38'", equipo: 'local', codigo: 'slavisa-jokanovic-jankovic', tipo: 'penalti' },
              { jugador: 'Jokanović', minuto: "40'", equipo: 'local', codigo: 'slavisa-jokanovic-jankovic', tipo: 'penalti' },
              { jugador: 'Jokanović', minuto: "56'", equipo: 'local', codigo: 'slavisa-jokanovic-jankovic' },
            ],
          },
        ],
      },
      {
        numero: 21,
        fecha: '12 FEB',
        partidos: [
          {
            local: 'S.D. Compostela',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Carlos', minuto: "42'", equipo: 'visitante', codigo: 'carlos-antonio-munoz-cobo' },
              { jugador: 'Christensen', minuto: "87'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 22,
        fecha: '19 FEB',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Real Zaragoza',
            golesLocal: 2,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Manel', minuto: "49'", equipo: 'local', codigo: 'jose-manuel-menendez-erimia' },
              { jugador: 'Poyet', minuto: "61'", equipo: 'visitante' },
              { jugador: 'Prosinečki', minuto: "89'", equipo: 'local', codigo: 'robert-prosinecki' },
            ],
          },
        ],
      },
      {
        numero: 23,
        fecha: '26 FEB',
        partidos: [
          {
            local: 'Club Atlético de Madrid',
            visitante: 'Real Oviedo',
            golesLocal: 3,
            golesVisitante: 3,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Geli', minuto: "28'", equipo: 'local' },
              { jugador: 'Oli', minuto: "32'", equipo: 'visitante', codigo: 'oliverio-jesus-alvarez-gonzalez' },
              { jugador: 'Carlos', minuto: "51'", equipo: 'visitante', codigo: 'carlos-antonio-munoz-cobo' },
              { jugador: 'Simeone', minuto: "54'", equipo: 'local' },
              { jugador: 'Prosinečki', minuto: "72'", equipo: 'visitante', codigo: 'robert-prosinecki', tipo: 'penalti' },
              { jugador: 'Vizcaíno', minuto: "89'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 24,
        fecha: '4 MAR',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Valencia C.F.',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Jokanović', minuto: "30'", equipo: 'local', codigo: 'slavisa-jokanovic-jankovic' },
            ],
          },
        ],
      },
      {
        numero: 25,
        fecha: '12 MAR',
        partidos: [
          {
            local: 'C.D. Tenerife',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Oli', minuto: "43'", equipo: 'visitante', codigo: 'oliverio-jesus-alvarez-gonzalez' },
              { jugador: 'Pizzi', minuto: "77'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 26,
        fecha: '19 MAR',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Real Sociedad',
            golesLocal: 3,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Oli', minuto: "19'", equipo: 'local', codigo: 'oliverio-jesus-alvarez-gonzalez' },
              { jugador: 'Maqueda', minuto: "23'", equipo: 'local', codigo: 'pablo-jose-maqueda-andres' },
              { jugador: 'Jokanović', minuto: "74'", equipo: 'local', codigo: 'slavisa-jokanovic-jankovic' },
            ],
          },
        ],
      },
      {
        numero: 27,
        fecha: '2 ABR',
        partidos: [
          {
            local: 'Sevilla F.C.',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Šuker', minuto: "38'", equipo: 'local', tipo: 'penalti' },
              { jugador: 'Carlos', minuto: "89'", equipo: 'visitante', codigo: 'carlos-antonio-munoz-cobo' },
            ],
          },
        ],
      },
      {
        numero: 28,
        fecha: '9 ABR',
        partidos: [
          {
            local: 'Real Valladolid',
            visitante: 'Real Oviedo',
            golesLocal: 2,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Nilson', minuto: "17'", equipo: 'local' },
              { jugador: 'Oli', minuto: "65'", equipo: 'visitante', codigo: 'oliverio-jesus-alvarez-gonzalez' },
              { jugador: 'Urban', minuto: "73'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 29,
        fecha: '16 ABR',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'F.C. Barcelona',
            golesLocal: 0,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [],
          },
        ],
      },
      {
        numero: 30,
        fecha: '23 ABR',
        partidos: [
          {
            local: 'R.C. Deportivo de La Coruña',
            visitante: 'Real Oviedo',
            golesLocal: 2,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Julio Salinas', minuto: "35'", equipo: 'local' },
              { jugador: 'Bebeto', minuto: "39'", equipo: 'local' },
              { jugador: 'Oli', minuto: "48'", equipo: 'visitante', codigo: 'oliverio-jesus-alvarez-gonzalez' },
              { jugador: 'Prosinečki', minuto: "85'", equipo: 'visitante', codigo: 'robert-prosinecki' },
            ],
          },
        ],
      },
      {
        numero: 31,
        fecha: '30 ABR',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'R.C. Celta de Vigo',
            golesLocal: 2,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Gil', minuto: "36'", equipo: 'visitante' },
              { jugador: 'Rivas', minuto: "56'", equipo: 'local', codigo: 'antonio-rivas-martinez' },
              { jugador: 'Maqueda', minuto: "80'", equipo: 'local', codigo: 'pablo-jose-maqueda-andres' },
              { jugador: 'Vilanova', minuto: "87'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 32,
        fecha: '7 MAY',
        partidos: [
          {
            local: 'Real Betis',
            visitante: 'Real Oviedo',
            golesLocal: 0,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [],
          },
        ],
      },
      {
        numero: 33,
        fecha: '14 MAY',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Real Madrid',
            golesLocal: 3,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Rivas', minuto: "6'", equipo: 'local', codigo: 'antonio-rivas-martinez' },
              { jugador: 'Hierro', minuto: "42'", equipo: 'visitante', tipo: 'penalti' },
              { jugador: 'Rivas', minuto: "51'", equipo: 'local', codigo: 'antonio-rivas-martinez' },
              { jugador: 'Luis Enrique', minuto: "60'", equipo: 'visitante' },
              { jugador: 'Carlos', minuto: "88'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo' },
            ],
          },
        ],
      },
      {
        numero: 34,
        fecha: '21 MAY',
        partidos: [
          {
            local: 'C.D. Logroñés',
            visitante: 'Real Oviedo',
            golesLocal: 0,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Carlos', minuto: "53'", equipo: 'visitante', codigo: 'carlos-antonio-munoz-cobo' },
              { jugador: 'Armando', minuto: "67'", equipo: 'visitante', codigo: 'armando-alvarez-alvarez' },
            ],
          },
        ],
      },
      {
        numero: 35,
        fecha: '27 MAY',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Albacete Balompié',
            golesLocal: 1,
            golesVisitante: 3,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Prosinečki', minuto: "44'", equipo: 'local', codigo: 'robert-prosinecki', tipo: 'penalti' },
              { jugador: 'Morientes', minuto: "50'", equipo: 'visitante' },
              { jugador: 'Zalazar', minuto: "57'", equipo: 'visitante', tipo: 'penalti' },
              { jugador: 'Santi Denia', minuto: "85'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 36,
        fecha: '4 JUN',
        partidos: [
          {
            local: 'Athletic Club',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Julen Guerrero', minuto: "86'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 37,
        fecha: '11 JUN',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Real Sporting de Gijón',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Oli', minuto: "57'", equipo: 'local', codigo: 'oliverio-jesus-alvarez-gonzalez' },
            ],
          },
        ],
      },
      {
        numero: 38,
        fecha: '18 JUN',
        partidos: [
          {
            local: 'Racing de Santander',
            visitante: 'Real Oviedo',
            golesLocal: 2,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Popov', minuto: "36'", equipo: 'local' },
              { jugador: 'Radchenko', minuto: "85'", equipo: 'local' },
            ],
          },
        ],
      },
    ],
  },
  '1993-94': {
    nombre: '1993/94',
    competicion: 'Primera División',
    jornadas: [
      {
        numero: 1,
        fecha: '5 SEP',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Valencia C.F.',
            golesLocal: 0,
            golesVisitante: 3,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Mijatović', minuto: "22'", equipo: 'visitante' },
              { jugador: 'Mijatović', minuto: "41'", equipo: 'visitante' },
              { jugador: 'Fernando', minuto: "66'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 2,
        fecha: '12 SEP',
        partidos: [
          {
            local: 'R.C. Celta de Vigo',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Carreras', minuto: "25'", equipo: 'visitante', codigo: 'luis-carreras-ferrer' },
              { jugador: 'Berges', minuto: "41'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 3,
        fecha: '19 SEP',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Real Sporting de Gijón',
            golesLocal: 0,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Juanele', minuto: "78'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 4,
        fecha: '26 SEP',
        partidos: [
          {
            local: 'Real Madrid',
            visitante: 'Real Oviedo',
            golesLocal: 0,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Janković', minuto: "77'", equipo: 'visitante', codigo: 'janko-jankovic' },
            ],
          },
        ],
      },
      {
        numero: 5,
        fecha: '3 OCT',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Sevilla F.C.',
            golesLocal: 0,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Šuker', minuto: "44'", equipo: 'visitante' },
              { jugador: 'Šuker', minuto: "89'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 6,
        fecha: '6 OCT',
        partidos: [
          {
            local: 'Real Sociedad',
            visitante: 'Real Oviedo',
            golesLocal: 2,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Jokanović', minuto: "35'", equipo: 'visitante', codigo: 'slavisa-jokanovic-jankovic' },
              { jugador: 'Kodro', minuto: "43'", equipo: 'local' },
              { jugador: 'Jokanović', minuto: "69'", equipo: 'visitante', codigo: 'slavisa-jokanovic-jankovic' },
              { jugador: 'Kodro', minuto: "83'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 7,
        fecha: '17 OCT',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Albacete Balompié',
            golesLocal: 1,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Jokanović', minuto: "77'", equipo: 'local', codigo: 'slavisa-jokanovic-jankovic' },
              { jugador: 'Sala', minuto: "79'", equipo: 'visitante', tipo: 'penalti' },
            ],
          },
        ],
      },
      {
        numero: 8,
        fecha: '24 OCT',
        partidos: [
          {
            local: 'F.C. Barcelona',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Bakero', minuto: "45'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 9,
        fecha: '31 OCT',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Real Zaragoza',
            golesLocal: 2,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Carlos', minuto: "51'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo' },
              { jugador: 'Carlos', minuto: "72'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo' },
              { jugador: 'Pardeza', minuto: "88'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 10,
        fecha: '7 NOV',
        partidos: [
          {
            local: 'C.A. Osasuna',
            visitante: 'Real Oviedo',
            golesLocal: 2,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Ziober', minuto: "79'", equipo: 'local' },
              { jugador: 'Sánchez Jara', minuto: "85'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 11,
        fecha: '10 NOV',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Real Valladolid',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Carlos', minuto: "60'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo' },
            ],
          },
        ],
      },
      {
        numero: 12,
        fecha: '20 NOV',
        partidos: [
          {
            local: 'R.C. Deportivo de La Coruña',
            visitante: 'Real Oviedo',
            golesLocal: 4,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Fran', minuto: "2'", equipo: 'local' },
              { jugador: 'Donato', minuto: "9'", equipo: 'local', tipo: 'penalti' },
              { jugador: 'Bebeto', minuto: "23'", equipo: 'local' },
              { jugador: 'Fran', minuto: "37'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 13,
        fecha: '28 NOV',
        partidos: [
          {
            local: 'Athletic Club',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Rivas', minuto: "67'", equipo: 'visitante', codigo: 'antonio-rivas-martinez' },
              { jugador: 'Julen Guerrero', minuto: "71'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 14,
        fecha: '4 DIC',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Club Atlético de Madrid',
            golesLocal: 1,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Janković', minuto: "35'", equipo: 'local', codigo: 'janko-jankovic' },
              { jugador: 'Pedro', minuto: "44'", equipo: 'visitante', tipo: 'penalti' },
            ],
          },
        ],
      },
      {
        numero: 15,
        fecha: '12 DIC',
        partidos: [
          {
            local: 'Racing de Santander',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Carlos', minuto: "20'", equipo: 'visitante', codigo: 'carlos-antonio-munoz-cobo' },
              { jugador: 'Quique Setién', minuto: "61'", equipo: 'local', tipo: 'penalti' },
              { jugador: 'Jokanović', minuto: "89'", equipo: 'visitante', codigo: 'slavisa-jokanovic-jankovic' },
            ],
          },
        ],
      },
      {
        numero: 16,
        fecha: '19 DIC',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'C.D. Tenerife',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Janković', minuto: "8'", equipo: 'local', codigo: 'janko-jankovic' },
            ],
          },
        ],
      },
      {
        numero: 17,
        fecha: '2 ENE',
        partidos: [
          {
            local: 'U.E. Lleida',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Carlos', minuto: "8'", equipo: 'visitante', codigo: 'carlos-antonio-munoz-cobo' },
              { jugador: 'Rubio', minuto: "72'", equipo: 'local', tipo: 'penalti' },
            ],
          },
        ],
      },
      {
        numero: 18,
        fecha: '9 ENE',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Rayo Vallecano',
            golesLocal: 5,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Andrades', minuto: "30'", equipo: 'local', codigo: 'juan-antonio-andrades-gutierrez' },
              { jugador: 'Carlos', minuto: "57'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo' },
              { jugador: 'Carlos', minuto: "59'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo' },
              { jugador: 'Carlos', minuto: "88'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo' },
              { jugador: 'Maqueda', minuto: "89'", equipo: 'local', codigo: 'pablo-jose-maqueda-andres' },
            ],
          },
        ],
      },
      {
        numero: 19,
        fecha: '16 ENE',
        partidos: [
          {
            local: 'C.D. Logroñés',
            visitante: 'Real Oviedo',
            golesLocal: 2,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Maqueda', minuto: "18'", equipo: 'visitante', codigo: 'pablo-jose-maqueda-andres' },
              { jugador: 'Jokanović', minuto: "31'", equipo: 'visitante', codigo: 'slavisa-jokanovic-jankovic' },
              { jugador: 'Juanma', minuto: "60'", equipo: 'local' },
              { jugador: 'Lewandowski', minuto: "83'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 20,
        fecha: '23 ENE',
        partidos: [
          {
            local: 'Valencia C.F.',
            visitante: 'Real Oviedo',
            golesLocal: 2,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Fernando', minuto: "19'", equipo: 'local' },
              { jugador: 'Penev', minuto: "30'", equipo: 'local', tipo: 'penalti' },
              { jugador: 'Jokanović', minuto: "59'", equipo: 'visitante', codigo: 'slavisa-jokanovic-jankovic' },
              { jugador: 'Carlos', minuto: "70'", equipo: 'visitante', codigo: 'carlos-antonio-munoz-cobo' },
            ],
          },
        ],
      },
      {
        numero: 21,
        fecha: '30 ENE',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'R.C. Celta de Vigo',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Pedro Alberto', minuto: "7'", equipo: 'local', codigo: 'pedro-alberto-cano-arenas' },
            ],
          },
        ],
      },
      {
        numero: 22,
        fecha: '6 FEB',
        partidos: [
          {
            local: 'Real Sporting de Gijón',
            visitante: 'Real Oviedo',
            golesLocal: 0,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [],
          },
        ],
      },
      {
        numero: 23,
        fecha: '13 FEB',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Real Madrid',
            golesLocal: 0,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Hierro', minuto: "45'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 24,
        fecha: '20 FEB',
        partidos: [
          {
            local: 'Sevilla F.C.',
            visitante: 'Real Oviedo',
            golesLocal: 2,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Monchu', minuto: "2'", equipo: 'local' },
              { jugador: 'Marcos', minuto: "66'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 25,
        fecha: '23 FEB',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Real Sociedad',
            golesLocal: 2,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Carlos', minuto: "19'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo' },
              { jugador: 'Kodro', minuto: "36'", equipo: 'visitante', tipo: 'penalti' },
              { jugador: 'Carlos', minuto: "48'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo' },
            ],
          },
        ],
      },
      {
        numero: 26,
        fecha: '27 FEB',
        partidos: [
          {
            local: 'Albacete Balompié',
            visitante: 'Real Oviedo',
            golesLocal: 5,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Nilson', minuto: "1'", equipo: 'local' },
              { jugador: 'Nilson', minuto: "13'", equipo: 'local' },
              { jugador: 'Dos Santos', minuto: "40'", equipo: 'local' },
              { jugador: 'Nilson', minuto: "53'", equipo: 'local' },
              { jugador: 'Menéndez', minuto: "75'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 27,
        fecha: '6 MAR',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'F.C. Barcelona',
            golesLocal: 1,
            golesVisitante: 3,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Koeman', minuto: "10'", equipo: 'visitante' },
              { jugador: 'Stoichkov', minuto: "48'", equipo: 'visitante' },
              { jugador: 'Janković', minuto: "57'", equipo: 'local', codigo: 'janko-jankovic' },
              { jugador: 'Iván Iglesias', minuto: "85'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 28,
        fecha: '13 MAR',
        partidos: [
          {
            local: 'Real Zaragoza',
            visitante: 'Real Oviedo',
            golesLocal: 2,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Carlos', minuto: "32'", equipo: 'visitante', codigo: 'carlos-antonio-munoz-cobo' },
              { jugador: 'Nayim', minuto: "46'", equipo: 'local' },
              { jugador: 'Gay', minuto: "74'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 29,
        fecha: '20 MAR',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'C.A. Osasuna',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Armando', minuto: "60'", equipo: 'local', codigo: 'armando-alvarez-alvarez' },
            ],
          },
        ],
      },
      {
        numero: 30,
        fecha: '27 MAR',
        partidos: [
          {
            local: 'Real Valladolid',
            visitante: 'Real Oviedo',
            golesLocal: 0,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [],
          },
        ],
      },
      {
        numero: 31,
        fecha: '3 ABR',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'R.C. Deportivo de La Coruña',
            golesLocal: 2,
            golesVisitante: 5,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Carlos', minuto: "12'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo' },
              { jugador: 'Nando', minuto: "27'", equipo: 'visitante' },
              { jugador: 'Bebeto', minuto: "45'", equipo: 'visitante' },
              { jugador: 'Nando', minuto: "47'", equipo: 'visitante' },
              { jugador: 'Janković', minuto: "55'", equipo: 'local', codigo: 'janko-jankovic' },
              { jugador: 'Bebeto', minuto: "74'", equipo: 'visitante' },
              { jugador: 'Claudio', minuto: "83'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 32,
        fecha: '6 ABR',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Athletic Club',
            golesLocal: 3,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Carlos', minuto: "17'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo', tipo: 'penalti' },
              { jugador: 'Carlos', minuto: "53'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo' },
              { jugador: 'Sietes', minuto: "59'", equipo: 'local', codigo: 'jose-manuel-suarez-rivas' },
            ],
          },
        ],
      },
      {
        numero: 33,
        fecha: '10 ABR',
        partidos: [
          {
            local: 'Club Atlético de Madrid',
            visitante: 'Real Oviedo',
            golesLocal: 0,
            golesVisitante: 3,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Janković', minuto: "35'", equipo: 'visitante', codigo: 'janko-jankovic' },
              { jugador: 'Carlos', minuto: "67'", equipo: 'visitante', codigo: 'carlos-antonio-munoz-cobo' },
              { jugador: 'Sietes', minuto: "89'", equipo: 'visitante', codigo: 'jose-manuel-suarez-rivas' },
            ],
          },
        ],
      },
      {
        numero: 34,
        fecha: '17 ABR',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Racing de Santander',
            golesLocal: 3,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Carlos', minuto: "32'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo' },
              { jugador: 'Jokanović', minuto: "69'", equipo: 'local', codigo: 'slavisa-jokanovic-jankovic' },
              { jugador: 'Carlos', minuto: "76'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo' },
            ],
          },
        ],
      },
      {
        numero: 35,
        fecha: '24 ABR',
        partidos: [
          {
            local: 'C.D. Tenerife',
            visitante: 'Real Oviedo',
            golesLocal: 2,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Latorre', minuto: "5'", equipo: 'local' },
              { jugador: 'Pinilla', minuto: "19'", equipo: 'local' },
              { jugador: 'Carlos', minuto: "31'", equipo: 'visitante', codigo: 'carlos-antonio-munoz-cobo' },
              { jugador: 'Carlos', minuto: "83'", equipo: 'visitante', codigo: 'carlos-antonio-munoz-cobo', tipo: 'penalti' },
            ],
          },
        ],
      },
      {
        numero: 36,
        fecha: '1 MAY',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'U.E. Lleida',
            golesLocal: 0,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [],
          },
        ],
      },
      {
        numero: 37,
        fecha: '8 MAY',
        partidos: [
          {
            local: 'Rayo Vallecano',
            visitante: 'Real Oviedo',
            golesLocal: 0,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [],
          },
        ],
      },
      {
        numero: 38,
        fecha: '15 MAY',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'C.D. Logroñés',
            golesLocal: 1,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Janković', minuto: "35'", equipo: 'local', codigo: 'janko-jankovic' },
              { jugador: 'Salenko', minuto: "56'", equipo: 'visitante' },
              { jugador: 'Salenko', minuto: "82'", equipo: 'visitante' },
            ],
          },
        ],
      },
    ],
  },
  '1992-93': {
    nombre: '1992/93',
    competicion: 'Primera División',
    jornadas: [
      {
        numero: 1,
        fecha: '6 SEP',
        partidos: [
          {
            local: 'C.D. Logroñés',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Linde', minuto: "12'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 2,
        fecha: '13 SEP',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Athletic Club',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Lăcătuș', minuto: "19'", equipo: 'local', codigo: 'marius-mihai-lacatus' },
            ],
          },
        ],
      },
      {
        numero: 3,
        fecha: '20 SEP',
        partidos: [
          {
            local: 'Real Zaragoza',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Gay', minuto: "68'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 4,
        fecha: '27 SEP',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'R.C.D. Espanyol',
            golesLocal: 2,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Fonseca', minuto: "46'", equipo: 'visitante' },
              { jugador: 'Carlos', minuto: "50'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo', tipo: 'penalti' },
              { jugador: 'Janković', minuto: "54'", equipo: 'local', codigo: 'janko-jankovic' },
              { jugador: 'Escaich', minuto: "84'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 5,
        fecha: '4 OCT',
        partidos: [
          {
            local: 'Cádiz C.F.',
            visitante: 'Real Oviedo',
            golesLocal: 0,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Carlos', minuto: "57'", equipo: 'visitante', codigo: 'carlos-antonio-munoz-cobo' },
              { jugador: 'Carlos', minuto: "63'", equipo: 'visitante', codigo: 'carlos-antonio-munoz-cobo', tipo: 'penalti' },
            ],
          },
        ],
      },
      {
        numero: 6,
        fecha: '7 OCT',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Club Atlético de Madrid',
            golesLocal: 1,
            golesVisitante: 4,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Donato', minuto: "44'", equipo: 'visitante' },
              { jugador: 'Futre', minuto: "51'", equipo: 'visitante' },
              { jugador: 'Janković', minuto: "65'", equipo: 'local', codigo: 'janko-jankovic', tipo: 'penalti' },
              { jugador: 'Moya', minuto: "72'", equipo: 'visitante' },
              { jugador: 'Moya', minuto: "84'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 7,
        fecha: '18 OCT',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Rayo Vallecano',
            golesLocal: 1,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Polster', minuto: "51'", equipo: 'visitante' },
              { jugador: 'Janković', minuto: "89'", equipo: 'local', codigo: 'janko-jankovic' },
            ],
          },
        ],
      },
      {
        numero: 8,
        fecha: '25 OCT',
        partidos: [
          {
            local: 'R.C. Celta de Vigo',
            visitante: 'Real Oviedo',
            golesLocal: 0,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [],
          },
        ],
      },
      {
        numero: 9,
        fecha: '1 NOV',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Sevilla F.C.',
            golesLocal: 1,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Bango', minuto: "11'", equipo: 'visitante' },
              { jugador: 'Paco', minuto: "22'", equipo: 'local', codigo: 'francisco-fernandez-gomez' },
            ],
          },
        ],
      },
      {
        numero: 10,
        fecha: '8 NOV',
        partidos: [
          {
            local: 'C.A. Osasuna',
            visitante: 'Real Oviedo',
            golesLocal: 2,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Spasić', minuto: "2'", equipo: 'local' },
              { jugador: 'Cristóbal', minuto: "34'", equipo: 'visitante', codigo: 'cristobal-parralo-aguilera' },
              { jugador: 'Merino', minuto: "41'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 11,
        fecha: '22 NOV',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Real Sociedad',
            golesLocal: 2,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Kodro', minuto: "28'", equipo: 'visitante' },
              { jugador: 'Lăcătuș', minuto: "42'", equipo: 'local', codigo: 'marius-mihai-lacatus' },
              { jugador: 'Imanol', minuto: "48'", equipo: 'visitante' },
              { jugador: 'Carlos', minuto: "89'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo' },
            ],
          },
        ],
      },
      {
        numero: 12,
        fecha: '29 NOV',
        partidos: [
          {
            local: 'Real Madrid',
            visitante: 'Real Oviedo',
            golesLocal: 3,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Berto', minuto: "22'", equipo: 'visitante', codigo: 'alberto-martinez-diaz' },
              { jugador: 'Hierro', minuto: "30'", equipo: 'local' },
              { jugador: 'Martín Vázquez', minuto: "48'", equipo: 'local' },
              { jugador: 'Carlos', minuto: "66'", equipo: 'visitante', codigo: 'carlos-antonio-munoz-cobo' },
              { jugador: 'Milla', minuto: "79'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 13,
        fecha: '6 DIC',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'C.D. Tenerife',
            golesLocal: 1,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Mata', minuto: "27'", equipo: 'visitante' },
              { jugador: 'Janković', minuto: "62'", equipo: 'local', codigo: 'janko-jankovic' },
              { jugador: 'Pier', minuto: "89'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 14,
        fecha: '3 MAR',
        partidos: [
          {
            local: 'F.C. Barcelona',
            visitante: 'Real Oviedo',
            golesLocal: 2,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Eusebio', minuto: "12'", equipo: 'local' },
              { jugador: 'Amor', minuto: "76'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 15,
        fecha: '20 DIC',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Real Burgos C.F.',
            golesLocal: 3,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Janković', minuto: "8'", equipo: 'local', codigo: 'janko-jankovic' },
              { jugador: 'Pirri', minuto: "50'", equipo: 'local', codigo: 'francisco-javier-mori-cuesta' },
              { jugador: 'Viñals', minuto: "74'", equipo: 'local', codigo: 'jordi-vinals-martori' },
            ],
          },
        ],
      },
      {
        numero: 16,
        fecha: '3 ENE',
        partidos: [
          {
            local: 'Real Sporting de Gijón',
            visitante: 'Real Oviedo',
            golesLocal: 0,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Lăcătuș', minuto: "9'", equipo: 'visitante', codigo: 'marius-mihai-lacatus' },
            ],
          },
        ],
      },
      {
        numero: 17,
        fecha: '10 ENE',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Albacete Balompié',
            golesLocal: 0,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [],
          },
        ],
      },
      {
        numero: 18,
        fecha: '17 ENE',
        partidos: [
          {
            local: 'R.C. Deportivo de La Coruña',
            visitante: 'Real Oviedo',
            golesLocal: 2,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Bebeto', minuto: "43'", equipo: 'local', tipo: 'penalti' },
              { jugador: 'Claudio', minuto: "49'", equipo: 'local' },
              { jugador: 'Janković', minuto: "89'", equipo: 'visitante', codigo: 'janko-jankovic' },
            ],
          },
        ],
      },
      {
        numero: 19,
        fecha: '24 ENE',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Valencia C.F.',
            golesLocal: 0,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Penev', minuto: "22'", equipo: 'visitante', tipo: 'penalti' },
            ],
          },
        ],
      },
      {
        numero: 20,
        fecha: '31 ENE',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'C.D. Logroñés',
            golesLocal: 0,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [],
          },
        ],
      },
      {
        numero: 21,
        fecha: '7 FEB',
        partidos: [
          {
            local: 'Athletic Club',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Carlos García', minuto: "84'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 22,
        fecha: '14 FEB',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Real Zaragoza',
            golesLocal: 4,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Carlos', minuto: "13'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo' },
              { jugador: 'Carlos', minuto: "27'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo', tipo: 'penalti' },
              { jugador: 'Janković', minuto: "78'", equipo: 'local', codigo: 'janko-jankovic' },
              { jugador: 'Pardeza', minuto: "82'", equipo: 'visitante' },
              { jugador: 'Janković', minuto: "89'", equipo: 'local', codigo: 'janko-jankovic' },
            ],
          },
        ],
      },
      {
        numero: 23,
        fecha: '21 FEB',
        partidos: [
          {
            local: 'R.C.D. Espanyol',
            visitante: 'Real Oviedo',
            golesLocal: 2,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Lluís', minuto: "28'", equipo: 'local' },
              { jugador: 'Escaich', minuto: "85'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 24,
        fecha: '11 MAR',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Cádiz C.F.',
            golesLocal: 2,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Rivas', minuto: "4'", equipo: 'local', codigo: 'antonio-rivas-martinez' },
              { jugador: 'Oliva', minuto: "21'", equipo: 'visitante', tipo: 'penalti' },
              { jugador: 'Carlos', minuto: "45'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo' },
            ],
          },
        ],
      },
      {
        numero: 25,
        fecha: '7 MAR',
        partidos: [
          {
            local: 'Club Atlético de Madrid',
            visitante: 'Real Oviedo',
            golesLocal: 2,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Schuster', minuto: "5'", equipo: 'local' },
              { jugador: 'Luis García', minuto: "63'", equipo: 'local' },
              { jugador: 'Janković', minuto: "88'", equipo: 'visitante', codigo: 'janko-jankovic' },
            ],
          },
        ],
      },
      {
        numero: 26,
        fecha: '14 MAR',
        partidos: [
          {
            local: 'Rayo Vallecano',
            visitante: 'Real Oviedo',
            golesLocal: 2,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Rivas', minuto: "38'", equipo: 'visitante', codigo: 'antonio-rivas-martinez' },
              { jugador: 'Miguel', minuto: "51'", equipo: 'local' },
              { jugador: 'Polster', minuto: "54'", equipo: 'local' },
              { jugador: 'Ayarza', minuto: "58'", equipo: 'visitante', tipo: 'propia' },
            ],
          },
        ],
      },
      {
        numero: 27,
        fecha: '21 MAR',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'R.C. Celta de Vigo',
            golesLocal: 3,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Janković', minuto: "2'", equipo: 'local', codigo: 'janko-jankovic' },
              { jugador: 'Rivas', minuto: "66'", equipo: 'local', codigo: 'antonio-rivas-martinez' },
              { jugador: 'Carlos', minuto: "83'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo' },
              { jugador: 'Gudelj', minuto: "86'", equipo: 'visitante', tipo: 'penalti' },
            ],
          },
        ],
      },
      {
        numero: 28,
        fecha: '4 ABR',
        partidos: [
          {
            local: 'Sevilla F.C.',
            visitante: 'Real Oviedo',
            golesLocal: 0,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Carlos', minuto: "79'", equipo: 'visitante', codigo: 'carlos-antonio-munoz-cobo', tipo: 'penalti' },
            ],
          },
        ],
      },
      {
        numero: 29,
        fecha: '11 ABR',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'C.A. Osasuna',
            golesLocal: 1,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Sánchez Jara', minuto: "21'", equipo: 'visitante' },
              { jugador: 'Larrainzar', minuto: "44'", equipo: 'visitante' },
              { jugador: 'Janković', minuto: "72'", equipo: 'local', codigo: 'janko-jankovic' },
            ],
          },
        ],
      },
      {
        numero: 30,
        fecha: '18 ABR',
        partidos: [
          {
            local: 'Real Sociedad',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Oceano', minuto: "65'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 31,
        fecha: '1 MAY',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Real Madrid',
            golesLocal: 0,
            golesVisitante: 4,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Butragueño', minuto: "2'", equipo: 'visitante' },
              { jugador: 'Hierro', minuto: "36'", equipo: 'visitante' },
              { jugador: 'Zamorano', minuto: "63'", equipo: 'visitante' },
              { jugador: 'Zamorano', minuto: "89'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 32,
        fecha: '9 MAY',
        partidos: [
          {
            local: 'C.D. Tenerife',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Carlos', minuto: "48'", equipo: 'visitante', codigo: 'carlos-antonio-munoz-cobo' },
              { jugador: 'Janković', minuto: "62'", equipo: 'visitante', codigo: 'janko-jankovic', tipo: 'penalti' },
              { jugador: 'Pizzi', minuto: "84'", equipo: 'local', tipo: 'penalti' },
            ],
          },
        ],
      },
      {
        numero: 33,
        fecha: '15 MAY',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'F.C. Barcelona',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Carlos', minuto: "38'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo' },
            ],
          },
        ],
      },
      {
        numero: 34,
        fecha: '23 MAY',
        partidos: [
          {
            local: 'Real Burgos C.F.',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Janković', minuto: "55'", equipo: 'visitante', codigo: 'janko-jankovic' },
              { jugador: 'Fenoll', minuto: "82'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 35,
        fecha: '29 MAY',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Real Sporting de Gijón',
            golesLocal: 2,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Abelardo', minuto: "16'", equipo: 'visitante' },
              { jugador: 'Carlos', minuto: "47'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo' },
              { jugador: 'Carlos', minuto: "53'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo' },
            ],
          },
        ],
      },
      {
        numero: 36,
        fecha: '6 JUN',
        partidos: [
          {
            local: 'Albacete Balompié',
            visitante: 'Real Oviedo',
            golesLocal: 2,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Chesa', minuto: "24'", equipo: 'local' },
              { jugador: 'Zalazar', minuto: "36'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 37,
        fecha: '13 JUN',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'R.C. Deportivo de La Coruña',
            golesLocal: 3,
            golesVisitante: 3,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Carlos', minuto: "15'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo' },
              { jugador: 'Gorriarán', minuto: "27'", equipo: 'visitante', codigo: 'antonio-gorriaran-laza', tipo: 'propia' },
              { jugador: 'Bebeto', minuto: "41'", equipo: 'visitante' },
              { jugador: 'Viñals', minuto: "60'", equipo: 'local', codigo: 'jordi-vinals-martori' },
              { jugador: 'Carlos', minuto: "71'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo' },
              { jugador: 'Bebeto', minuto: "72'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 38,
        fecha: '20 JUN',
        partidos: [
          {
            local: 'Valencia C.F.',
            visitante: 'Real Oviedo',
            golesLocal: 3,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Ibáñez', minuto: "52'", equipo: 'local' },
              { jugador: 'Tomás', minuto: "59'", equipo: 'local' },
              { jugador: 'Juan Sánchez', minuto: "89'", equipo: 'local' },
            ],
          },
        ],
      },
    ],
  },
  '1991-92': {
    nombre: '1991/92',
    competicion: 'Primera División',
    jornadas: [
      {
        numero: 1,
        fecha: '1 SEP',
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
        numero: 2,
        fecha: '8 SEP',
        partidos: [
          {
            local: 'R.C.D. Espanyol',
            visitante: 'Real Oviedo',
            golesLocal: 0,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Carlos', minuto: "77'", equipo: 'visitante', codigo: 'carlos-antonio-munoz-cobo' },
            ],
          },
        ],
      },
      {
        numero: 3,
        fecha: '14 SEP',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Real Sociedad',
            golesLocal: 2,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Bango', minuto: "13'", equipo: 'local', codigo: 'ricardo-gonzalez-bango' },
              { jugador: 'Carlos', minuto: "48'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo' },
            ],
          },
        ],
      },
      {
        numero: 4,
        fecha: '28 SEP',
        partidos: [
          {
            local: 'Real Zaragoza',
            visitante: 'Real Oviedo',
            golesLocal: 3,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Poyet', minuto: "12'", equipo: 'local' },
              { jugador: 'Pardeza', minuto: "24'", equipo: 'local', tipo: 'penalti' },
              { jugador: 'Rivas', minuto: "42'", equipo: 'visitante', codigo: 'antonio-rivas-martinez' },
              { jugador: 'Berto', minuto: "61'", equipo: 'visitante', codigo: 'alberto-martinez-diaz' },
              { jugador: 'Pardeza', minuto: "66'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 5,
        fecha: '6 OCT',
        partidos: [
          {
            local: 'F.C. Barcelona',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Viñals', minuto: "29'", equipo: 'visitante', codigo: 'jordi-vinals-martori' },
              { jugador: 'Carlos', minuto: "41'", equipo: 'visitante', codigo: 'carlos-antonio-munoz-cobo' },
              { jugador: 'Julio Salinas', minuto: "43'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 6,
        fecha: '19 OCT',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Club Atlético de Madrid',
            golesLocal: 0,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Vizcaíno', minuto: "53'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 7,
        fecha: '27 OCT',
        partidos: [
          {
            local: 'C.A. Osasuna',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Urban', minuto: "78'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 8,
        fecha: '3 NOV',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Valencia C.F.',
            golesLocal: 2,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Lăcătuș', minuto: "55'", equipo: 'local', codigo: 'marius-mihai-lacatus' },
              { jugador: 'Lăcătuș', minuto: "60'", equipo: 'local', codigo: 'marius-mihai-lacatus' },
              { jugador: 'Tomás', minuto: "77'", equipo: 'visitante' },
              { jugador: 'Voro', minuto: "89'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 9,
        fecha: '10 NOV',
        partidos: [
          {
            local: 'C.D. Tenerife',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Pizzi', minuto: "39'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 10,
        fecha: '17 NOV',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Cádiz C.F.',
            golesLocal: 2,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Carlos', minuto: "4'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo' },
              { jugador: 'Viñals', minuto: "79'", equipo: 'local', codigo: 'jordi-vinals-martori' },
              { jugador: 'Gorriarán', minuto: "89'", equipo: 'visitante', codigo: 'antonio-gorriaran-laza', tipo: 'propia' },
            ],
          },
        ],
      },
      {
        numero: 11,
        fecha: '24 NOV',
        partidos: [
          {
            local: 'Real Valladolid',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Rivas', minuto: "15'", equipo: 'visitante', codigo: 'antonio-rivas-martinez' },
              { jugador: 'Valderrama', minuto: "42'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 12,
        fecha: '1 DIC',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Athletic Club',
            golesLocal: 1,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Carlos', minuto: "22'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo' },
              { jugador: 'Garitano', minuto: "45+1'", equipo: 'visitante', tipo: 'penalti' },
            ],
          },
        ],
      },
      {
        numero: 13,
        fecha: '8 DIC',
        partidos: [
          {
            local: 'Sevilla F.C.',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Šuker', minuto: "45'", equipo: 'local' },
              { jugador: 'Bango', minuto: "83'", equipo: 'visitante', codigo: 'ricardo-gonzalez-bango' },
            ],
          },
        ],
      },
      {
        numero: 14,
        fecha: '15 DIC',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Real Sporting de Gijón',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Bango', minuto: "25'", equipo: 'local', codigo: 'ricardo-gonzalez-bango', tipo: 'penalti' },
            ],
          },
        ],
      },
      {
        numero: 15,
        fecha: '22 DIC',
        partidos: [
          {
            local: 'Real Madrid',
            visitante: 'Real Oviedo',
            golesLocal: 0,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [],
          },
        ],
      },
      {
        numero: 16,
        fecha: '5 ENE',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'C.D. Logroñés',
            golesLocal: 2,
            golesVisitante: 3,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Rubén da Silva', minuto: "16'", equipo: 'visitante' },
              { jugador: 'Polster', minuto: "46'", equipo: 'visitante', tipo: 'penalti' },
              { jugador: 'Polster', minuto: "61'", equipo: 'visitante' },
              { jugador: 'Sarriugarte', minuto: "70'", equipo: 'local', codigo: 'felix-angel-sarriugarte-montoya' },
              { jugador: 'Gorriarán', minuto: "74'", equipo: 'local', codigo: 'antonio-gorriaran-laza' },
            ],
          },
        ],
      },
      {
        numero: 17,
        fecha: '12 ENE',
        partidos: [
          {
            local: 'R.C. Deportivo de La Coruña',
            visitante: 'Real Oviedo',
            golesLocal: 0,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [],
          },
        ],
      },
      {
        numero: 18,
        fecha: '19 ENE',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Albacete Balompié',
            golesLocal: 0,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Chesa', minuto: "19'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 19,
        fecha: '26 ENE',
        partidos: [
          {
            local: 'Real Burgos C.F.',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Loren', minuto: "70'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 20,
        fecha: '2 FEB',
        partidos: [
          {
            local: 'R.C.D. Mallorca',
            visitante: 'Real Oviedo',
            golesLocal: 2,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Stošić', minuto: "8'", equipo: 'local' },
              { jugador: 'Bango', minuto: "42'", equipo: 'visitante', codigo: 'ricardo-gonzalez-bango' },
              { jugador: 'Hassan Nader', minuto: "89'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 21,
        fecha: '9 FEB',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'R.C.D. Espanyol',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Carlos', minuto: "58'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo' },
            ],
          },
        ],
      },
      {
        numero: 22,
        fecha: '16 FEB',
        partidos: [
          {
            local: 'Real Sociedad',
            visitante: 'Real Oviedo',
            golesLocal: 2,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Kodro', minuto: "10'", equipo: 'local', tipo: 'penalti' },
              { jugador: 'Viñals', minuto: "33'", equipo: 'visitante', codigo: 'jordi-vinals-martori' },
              { jugador: 'Uría', minuto: "85'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 23,
        fecha: '23 FEB',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Real Zaragoza',
            golesLocal: 2,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Janković', minuto: "30'", equipo: 'local', codigo: 'janko-jankovic' },
              { jugador: 'Darío Franco', minuto: "79'", equipo: 'visitante' },
              { jugador: 'Viñals', minuto: "85'", equipo: 'local', codigo: 'jordi-vinals-martori' },
            ],
          },
        ],
      },
      {
        numero: 24,
        fecha: '29 FEB',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'F.C. Barcelona',
            golesLocal: 0,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Stoichkov', minuto: "57'", equipo: 'visitante' },
              { jugador: 'Laudrup', minuto: "68'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 25,
        fecha: '8 MAR',
        partidos: [
          {
            local: 'Club Atlético de Madrid',
            visitante: 'Real Oviedo',
            golesLocal: 3,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Andrés', minuto: "5'", equipo: 'local', codigo: 'andres-de-la-rosa-bolanos', tipo: 'propia' },
              { jugador: 'Aguilera', minuto: "31'", equipo: 'local' },
              { jugador: 'Vizcaíno', minuto: "43'", equipo: 'local' },
              { jugador: 'Carlos', minuto: "86'", equipo: 'visitante', codigo: 'carlos-antonio-munoz-cobo' },
            ],
          },
        ],
      },
      {
        numero: 26,
        fecha: '15 MAR',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'C.A. Osasuna',
            golesLocal: 3,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Janković', minuto: "3'", equipo: 'local', codigo: 'janko-jankovic' },
              { jugador: 'Martín González', minuto: "32'", equipo: 'visitante' },
              { jugador: 'Bango', minuto: "51'", equipo: 'local', codigo: 'ricardo-gonzalez-bango' },
              { jugador: 'Sarriugarte', minuto: "81'", equipo: 'local', codigo: 'felix-angel-sarriugarte-montoya' },
            ],
          },
        ],
      },
      {
        numero: 27,
        fecha: '22 MAR',
        partidos: [
          {
            local: 'Valencia C.F.',
            visitante: 'Real Oviedo',
            golesLocal: 6,
            golesVisitante: 3,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Voro', minuto: "9'", equipo: 'local' },
              { jugador: 'Eloy', minuto: "16'", equipo: 'local' },
              { jugador: 'Leonardo', minuto: "22'", equipo: 'local' },
              { jugador: 'Sarriugarte', minuto: "34'", equipo: 'visitante', codigo: 'felix-angel-sarriugarte-montoya' },
              { jugador: 'Penev', minuto: "46'", equipo: 'local' },
              { jugador: 'Bango', minuto: "58'", equipo: 'visitante', codigo: 'ricardo-gonzalez-bango' },
              { jugador: 'Penev', minuto: "60'", equipo: 'local' },
              { jugador: 'Bango', minuto: "61'", equipo: 'visitante', codigo: 'ricardo-gonzalez-bango' },
              { jugador: 'Eloy', minuto: "77'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 28,
        fecha: '29 MAR',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'C.D. Tenerife',
            golesLocal: 2,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Viñals', minuto: "25'", equipo: 'local', codigo: 'jordi-vinals-martori' },
              { jugador: 'Sarriugarte', minuto: "65'", equipo: 'local', codigo: 'felix-angel-sarriugarte-montoya' },
            ],
          },
        ],
      },
      {
        numero: 29,
        fecha: '5 ABR',
        partidos: [
          {
            local: 'Cádiz C.F.',
            visitante: 'Real Oviedo',
            golesLocal: 3,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Tilico', minuto: "32'", equipo: 'local' },
              { jugador: 'Tilico', minuto: "48'", equipo: 'local' },
              { jugador: 'Janković', minuto: "70'", equipo: 'visitante', codigo: 'janko-jankovic' },
              { jugador: 'Kiko', minuto: "85'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 30,
        fecha: '12 ABR',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Real Valladolid',
            golesLocal: 2,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'César Esteban', minuto: "35'", equipo: 'local', tipo: 'propia' },
              { jugador: 'Carlos', minuto: "70'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo', tipo: 'penalti' },
              { jugador: 'Aragón', minuto: "83'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 31,
        fecha: '19 ABR',
        partidos: [
          {
            local: 'Athletic Club',
            visitante: 'Real Oviedo',
            golesLocal: 0,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [],
          },
        ],
      },
      {
        numero: 32,
        fecha: '26 ABR',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Sevilla F.C.',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Paco', minuto: "80'", equipo: 'local', codigo: 'francisco-fernandez-gomez' },
            ],
          },
        ],
      },
      {
        numero: 33,
        fecha: '3 MAY',
        partidos: [
          {
            local: 'Real Sporting de Gijón',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Monchu', minuto: "3'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 34,
        fecha: '9 MAY',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Real Madrid',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Lăcătuș', minuto: "89'", equipo: 'local', codigo: 'marius-mihai-lacatus' },
            ],
          },
        ],
      },
      {
        numero: 35,
        fecha: '17 MAY',
        partidos: [
          {
            local: 'C.D. Logroñés',
            visitante: 'Real Oviedo',
            golesLocal: 2,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Quique Setién', minuto: "58'", equipo: 'local' },
              { jugador: 'Polster', minuto: "89'", equipo: 'local', tipo: 'penalti' },
            ],
          },
        ],
      },
      {
        numero: 36,
        fecha: '24 MAY',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'R.C. Deportivo de La Coruña',
            golesLocal: 2,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'López Rekarte', minuto: "17'", equipo: 'visitante' },
              { jugador: 'Lăcătuș', minuto: "19'", equipo: 'local', codigo: 'marius-mihai-lacatus' },
              { jugador: 'Bango', minuto: "62'", equipo: 'local', codigo: 'ricardo-gonzalez-bango' },
            ],
          },
        ],
      },
      {
        numero: 37,
        fecha: '31 MAY',
        partidos: [
          {
            local: 'Albacete Balompié',
            visitante: 'Real Oviedo',
            golesLocal: 2,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Antonio', minuto: "30'", equipo: 'local' },
              { jugador: 'Zalazar', minuto: "46'", equipo: 'local', tipo: 'penalti' },
            ],
          },
        ],
      },
      {
        numero: 38,
        fecha: '7 JUN',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Real Burgos C.F.',
            golesLocal: 3,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Viñals', minuto: "16'", equipo: 'local', codigo: 'jordi-vinals-martori' },
              { jugador: 'Sarriugarte', minuto: "23'", equipo: 'local', codigo: 'felix-angel-sarriugarte-montoya' },
              { jugador: 'Balint', minuto: "25'", equipo: 'visitante' },
              { jugador: 'Sarriugarte', minuto: "75'", equipo: 'local', codigo: 'felix-angel-sarriugarte-montoya' },
            ],
          },
        ],
      },
    ],
  },
  '1990-91': {
    nombre: '1990/91',
    competicion: 'Primera División',
    jornadas: [
      {
        numero: 1,
        fecha: '2 SEP',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Sevilla F.C.',
            golesLocal: 0,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [],
          },
        ],
      },
      {
        numero: 2,
        fecha: '9 SEP',
        partidos: [
          {
            local: 'R.C.D. Mallorca',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Guillermo', minuto: "46'", equipo: 'local' },
              { jugador: 'Sarriugarte', minuto: "64'", equipo: 'visitante', codigo: 'felix-angel-sarriugarte-montoya' },
            ],
          },
        ],
      },
      {
        numero: 3,
        fecha: '16 SEP',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Real Zaragoza',
            golesLocal: 2,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Bango', minuto: "38'", equipo: 'local', codigo: 'ricardo-gonzalez-bango' },
              { jugador: 'Carlos', minuto: "41'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo' },
              { jugador: 'Pardeza', minuto: "69'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 4,
        fecha: '23 SEP',
        partidos: [
          {
            local: 'Cádiz C.F.',
            visitante: 'Real Oviedo',
            golesLocal: 2,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Marcelo', minuto: "2'", equipo: 'local' },
              { jugador: 'Carlos', minuto: "25'", equipo: 'visitante', codigo: 'carlos-antonio-munoz-cobo' },
              { jugador: 'Husillos', minuto: "73'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 5,
        fecha: '29 SEP',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Real Sociedad',
            golesLocal: 2,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Lasa', minuto: "7'", equipo: 'visitante' },
              { jugador: 'Bango', minuto: "76'", equipo: 'local', codigo: 'ricardo-gonzalez-bango' },
              { jugador: 'Bango', minuto: "88'", equipo: 'local', codigo: 'ricardo-gonzalez-bango' },
            ],
          },
        ],
      },
      {
        numero: 6,
        fecha: '7 OCT',
        partidos: [
          {
            local: 'C.D. Logroñés',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Cristóbal', minuto: "62'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 7,
        fecha: '14 OCT',
        partidos: [
          {
            local: 'Real Burgos C.F.',
            visitante: 'Real Oviedo',
            golesLocal: 4,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Jurić', minuto: "36'", equipo: 'local' },
              { jugador: 'Balint', minuto: "60'", equipo: 'local', tipo: 'penalti' },
              { jugador: 'Ayúcar', minuto: "78'", equipo: 'local' },
              { jugador: 'Ayúcar', minuto: "86'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 8,
        fecha: '21 OCT',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Real Madrid',
            golesLocal: 0,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [],
          },
        ],
      },
      {
        numero: 9,
        fecha: '28 OCT',
        partidos: [
          {
            local: 'R.C.D. Espanyol',
            visitante: 'Real Oviedo',
            golesLocal: 5,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Mendiondo', minuto: "77'", equipo: 'local' },
              { jugador: 'Ogris', minuto: "80'", equipo: 'local' },
              { jugador: 'Gabino', minuto: "84'", equipo: 'local' },
              { jugador: 'Wuttke', minuto: "87'", equipo: 'local' },
              { jugador: 'Ogris', minuto: "89'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 10,
        fecha: '3 NOV',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Valencia C.F.',
            golesLocal: 2,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Berto', minuto: "34'", equipo: 'local', codigo: 'alberto-martinez-diaz' },
              { jugador: 'Janković', minuto: "64'", equipo: 'local', codigo: 'janko-jankovic' },
              { jugador: 'Robert', minuto: "88'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 11,
        fecha: '18 NOV',
        partidos: [
          {
            local: 'Real Betis',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Ureña', minuto: "46'", equipo: 'local' },
              { jugador: 'Carlos', minuto: "57'", equipo: 'visitante', codigo: 'carlos-antonio-munoz-cobo' },
            ],
          },
        ],
      },
      {
        numero: 12,
        fecha: '25 NOV',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Real Valladolid',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Fermín', minuto: "78'", equipo: 'local', codigo: 'fermin-oscar-alvarez-alvarez' },
            ],
          },
        ],
      },
      {
        numero: 13,
        fecha: '2 DIC',
        partidos: [
          {
            local: 'C.D. Tenerife',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Elcacho', minuto: "12'", equipo: 'visitante', codigo: 'luis-elcacho-roda' },
              { jugador: 'Eduardo Ramos', minuto: "31'", equipo: 'local' },
              { jugador: 'Sarriugarte', minuto: "89'", equipo: 'visitante', codigo: 'felix-angel-sarriugarte-montoya' },
            ],
          },
        ],
      },
      {
        numero: 14,
        fecha: '27 FEB',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Athletic Club',
            golesLocal: 1,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Loren', minuto: "43'", equipo: 'visitante' },
              { jugador: 'Bango', minuto: "63'", equipo: 'local', codigo: 'ricardo-gonzalez-bango' },
            ],
          },
        ],
      },
      {
        numero: 15,
        fecha: '16 DIC',
        partidos: [
          {
            local: 'C.A. Osasuna',
            visitante: 'Real Oviedo',
            golesLocal: 0,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [],
          },
        ],
      },
      {
        numero: 16,
        fecha: '30 DIC',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Real Sporting de Gijón',
            golesLocal: 0,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [],
          },
        ],
      },
      {
        numero: 17,
        fecha: '6 ENE',
        partidos: [
          {
            local: 'Club Atlético de Madrid',
            visitante: 'Real Oviedo',
            golesLocal: 0,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [],
          },
        ],
      },
      {
        numero: 18,
        fecha: '13 ENE',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'F.C. Barcelona',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Bango', minuto: "5'", equipo: 'local', codigo: 'ricardo-gonzalez-bango' },
            ],
          },
        ],
      },
      {
        numero: 19,
        fecha: '20 ENE',
        partidos: [
          {
            local: 'C.D. Castellón',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Raúl', minuto: "60'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 20,
        fecha: '27 ENE',
        partidos: [
          {
            local: 'Sevilla F.C.',
            visitante: 'Real Oviedo',
            golesLocal: 3,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Ramón', minuto: "53'", equipo: 'local' },
              { jugador: 'Zamorano', minuto: "81'", equipo: 'local' },
              { jugador: 'Polster', minuto: "85'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 21,
        fecha: '3 FEB',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'R.C.D. Mallorca',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Carlos', minuto: "32'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo' },
            ],
          },
        ],
      },
      {
        numero: 22,
        fecha: '10 FEB',
        partidos: [
          {
            local: 'Real Zaragoza',
            visitante: 'Real Oviedo',
            golesLocal: 0,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Bango', minuto: "43'", equipo: 'visitante', codigo: 'ricardo-gonzalez-bango', tipo: 'penalti' },
            ],
          },
        ],
      },
      {
        numero: 23,
        fecha: '24 FEB',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Cádiz C.F.',
            golesLocal: 1,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'José', minuto: "59'", equipo: 'visitante' },
              { jugador: 'Carlos', minuto: "62'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo' },
            ],
          },
        ],
      },
      {
        numero: 24,
        fecha: '3 MAR',
        partidos: [
          {
            local: 'Real Sociedad',
            visitante: 'Real Oviedo',
            golesLocal: 3,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Aldridge', minuto: "14'", equipo: 'local' },
              { jugador: 'Atkinson', minuto: "19'", equipo: 'local' },
              { jugador: 'Bango', minuto: "26'", equipo: 'visitante', codigo: 'ricardo-gonzalez-bango' },
              { jugador: 'Atkinson', minuto: "65'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 25,
        fecha: '10 MAR',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'C.D. Logroñés',
            golesLocal: 0,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [],
          },
        ],
      },
      {
        numero: 26,
        fecha: '17 MAR',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Real Burgos C.F.',
            golesLocal: 1,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Alejandro', minuto: "20'", equipo: 'visitante' },
              { jugador: 'Bango', minuto: "85'", equipo: 'local', codigo: 'ricardo-gonzalez-bango', tipo: 'penalti' },
            ],
          },
        ],
      },
      {
        numero: 27,
        fecha: '24 MAR',
        partidos: [
          {
            local: 'Real Madrid',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Carlos', minuto: "46'", equipo: 'visitante', codigo: 'carlos-antonio-munoz-cobo' },
              { jugador: 'Butragueño', minuto: "51'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 28,
        fecha: '31 MAR',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'R.C.D. Espanyol',
            golesLocal: 4,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Bango', minuto: "29'", equipo: 'local', codigo: 'ricardo-gonzalez-bango' },
              { jugador: 'Gay', minuto: "47'", equipo: 'visitante' },
              { jugador: 'Bango', minuto: "50'", equipo: 'local', codigo: 'ricardo-gonzalez-bango' },
              { jugador: 'Sarriugarte', minuto: "83'", equipo: 'local', codigo: 'felix-angel-sarriugarte-montoya' },
              { jugador: 'Carlos', minuto: "85'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo' },
            ],
          },
        ],
      },
      {
        numero: 29,
        fecha: '7 ABR',
        partidos: [
          {
            local: 'Valencia C.F.',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Camarasa', minuto: "39'", equipo: 'local' },
              { jugador: 'Carlos', minuto: "50'", equipo: 'visitante', codigo: 'carlos-antonio-munoz-cobo' },
            ],
          },
        ],
      },
      {
        numero: 30,
        fecha: '14 ABR',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Real Betis',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Bango', minuto: "22'", equipo: 'local', codigo: 'ricardo-gonzalez-bango' },
            ],
          },
        ],
      },
      {
        numero: 31,
        fecha: '21 ABR',
        partidos: [
          {
            local: 'Real Valladolid',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Alberto', minuto: "77'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 32,
        fecha: '28 ABR',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'C.D. Tenerife',
            golesLocal: 3,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Francis', minuto: "27'", equipo: 'local', tipo: 'propia' },
              { jugador: 'Janković', minuto: "29'", equipo: 'local', codigo: 'janko-jankovic' },
              { jugador: 'Felipe', minuto: "70'", equipo: 'visitante' },
              { jugador: 'Elcacho', minuto: "80'", equipo: 'local', codigo: 'luis-elcacho-roda' },
            ],
          },
        ],
      },
      {
        numero: 33,
        fecha: '5 MAY',
        partidos: [
          {
            local: 'Athletic Club',
            visitante: 'Real Oviedo',
            golesLocal: 2,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Carlos', minuto: "55'", equipo: 'visitante', codigo: 'carlos-antonio-munoz-cobo' },
              { jugador: 'Iturrino', minuto: "69'", equipo: 'local' },
              { jugador: 'Andrinúa', minuto: "89'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 34,
        fecha: '12 MAY',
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
        numero: 35,
        fecha: '19 MAY',
        partidos: [
          {
            local: 'Real Sporting de Gijón',
            visitante: 'Real Oviedo',
            golesLocal: 0,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [],
          },
        ],
      },
      {
        numero: 36,
        fecha: '26 MAY',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Club Atlético de Madrid',
            golesLocal: 3,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Sarriugarte', minuto: "47'", equipo: 'local', codigo: 'felix-angel-sarriugarte-montoya' },
              { jugador: 'Carlos', minuto: "61'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo' },
              { jugador: 'Carlos', minuto: "82'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo' },
            ],
          },
        ],
      },
      {
        numero: 37,
        fecha: '2 JUN',
        partidos: [
          {
            local: 'F.C. Barcelona',
            visitante: 'Real Oviedo',
            golesLocal: 0,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [],
          },
        ],
      },
      {
        numero: 38,
        fecha: '9 JUN',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'C.D. Castellón',
            golesLocal: 3,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Carlos', minuto: "5'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo' },
              { jugador: 'Berto', minuto: "47'", equipo: 'local', codigo: 'alberto-martinez-diaz' },
              { jugador: 'Rivas', minuto: "64'", equipo: 'local', codigo: 'antonio-rivas-martinez' },
            ],
          },
        ],
      },
    ],
  },
  '1989-90': {
    nombre: '1989/90',
    competicion: 'Primera División',
    jornadas: [
      {
        numero: 1,
        fecha: '3 SEP',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'C.D. Castellón',
            golesLocal: 1,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Moisés', minuto: "35'", equipo: 'visitante' },
              { jugador: 'Viñals', minuto: "73'", equipo: 'local', codigo: 'jordi-vinals-martori' },
            ],
          },
        ],
      },
      {
        numero: 2,
        fecha: '10 SEP',
        partidos: [
          {
            local: 'R.C.D. Mallorca',
            visitante: 'Real Oviedo',
            golesLocal: 2,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Carlos', minuto: "1'", equipo: 'visitante', codigo: 'carlos-antonio-munoz-cobo' },
              { jugador: 'Claudio', minuto: "42'", equipo: 'local' },
              { jugador: 'Vulić', minuto: "51'", equipo: 'local' },
              { jugador: 'Bango', minuto: "61'", equipo: 'visitante', codigo: 'ricardo-gonzalez-bango' },
            ],
          },
        ],
      },
      {
        numero: 3,
        fecha: '16 SEP',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'F.C. Barcelona',
            golesLocal: 2,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Sarriugarte', minuto: "17'", equipo: 'local', codigo: 'felix-angel-sarriugarte-montoya' },
              { jugador: 'Gorriarán', minuto: "39'", equipo: 'local', codigo: 'antonio-gorriaran-laza' },
            ],
          },
        ],
      },
      {
        numero: 4,
        fecha: '24 SEP',
        partidos: [
          {
            local: 'Rayo Vallecano',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Juanito', minuto: "14'", equipo: 'local' },
              { jugador: 'Carlos', minuto: "73'", equipo: 'visitante', codigo: 'carlos-antonio-munoz-cobo' },
            ],
          },
        ],
      },
      {
        numero: 5,
        fecha: '1 OCT',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Real Sociedad',
            golesLocal: 5,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Bango', minuto: "1'", equipo: 'local', codigo: 'ricardo-gonzalez-bango' },
              { jugador: 'Carlos', minuto: "40'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo' },
              { jugador: 'Viñals', minuto: "51'", equipo: 'local', codigo: 'jordi-vinals-martori' },
              { jugador: 'Carlos', minuto: "57'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo' },
              { jugador: 'Bango', minuto: "73'", equipo: 'local', codigo: 'ricardo-gonzalez-bango' },
            ],
          },
        ],
      },
      {
        numero: 6,
        fecha: '8 OCT',
        partidos: [
          {
            local: 'C.D. Tenerife',
            visitante: 'Real Oviedo',
            golesLocal: 2,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Rommel', minuto: "27'", equipo: 'local' },
              { jugador: 'Bango', minuto: "65'", equipo: 'visitante', codigo: 'ricardo-gonzalez-bango', tipo: 'penalti' },
              { jugador: 'Quique Estebaranz', minuto: "89'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 7,
        fecha: '15 OCT',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'R.C. Celta de Vigo',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Sarriugarte', minuto: "63'", equipo: 'local', codigo: 'felix-angel-sarriugarte-montoya' },
            ],
          },
        ],
      },
      {
        numero: 8,
        fecha: '22 OCT',
        partidos: [
          {
            local: 'C.D. Logroñés',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Quique Setién', minuto: "52'", equipo: 'local' },
              { jugador: 'Hicks', minuto: "74'", equipo: 'visitante', codigo: 'ramon-angel-maria-hicks-caceres' },
            ],
          },
        ],
      },
      {
        numero: 9,
        fecha: '29 OCT',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Club Atlético de Madrid',
            golesLocal: 3,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Bango', minuto: "30'", equipo: 'local', codigo: 'ricardo-gonzalez-bango' },
              { jugador: 'Carlos', minuto: "60'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo' },
              { jugador: 'Sarriugarte', minuto: "86'", equipo: 'local', codigo: 'felix-angel-sarriugarte-montoya' },
            ],
          },
        ],
      },
      {
        numero: 10,
        fecha: '5 NOV',
        partidos: [
          {
            local: 'Real Sporting de Gijón',
            visitante: 'Real Oviedo',
            golesLocal: 0,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [],
          },
        ],
      },
      {
        numero: 11,
        fecha: '12 NOV',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Valencia C.F.',
            golesLocal: 0,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [],
          },
        ],
      },
      {
        numero: 12,
        fecha: '19 NOV',
        partidos: [
          {
            local: 'Cádiz C.F.',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Sánchez Pose', minuto: "22'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 13,
        fecha: '26 NOV',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'C.D. Málaga',
            golesLocal: 0,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [],
          },
        ],
      },
      {
        numero: 14,
        fecha: '3 DIC',
        partidos: [
          {
            local: 'Sevilla F.C.',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Zúñiga', minuto: "28'", equipo: 'visitante', codigo: 'jose-miguel-zuniga-martiarena' },
              { jugador: 'Polster', minuto: "44'", equipo: 'local' },
              { jugador: 'Carlos', minuto: "61'", equipo: 'visitante', codigo: 'carlos-antonio-munoz-cobo' },
            ],
          },
        ],
      },
      {
        numero: 15,
        fecha: '10 DIC',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Athletic Club',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Sarriugarte', minuto: "11'", equipo: 'local', codigo: 'felix-angel-sarriugarte-montoya' },
            ],
          },
        ],
      },
      {
        numero: 16,
        fecha: '16 DIC',
        partidos: [
          {
            local: 'Real Zaragoza',
            visitante: 'Real Oviedo',
            golesLocal: 2,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Vizcaíno', minuto: "25'", equipo: 'local' },
              { jugador: 'Juanito', minuto: "71'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 17,
        fecha: '30 DIC',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Real Valladolid',
            golesLocal: 0,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [],
          },
        ],
      },
      {
        numero: 18,
        fecha: '7 ENE',
        partidos: [
          {
            local: 'C.A. Osasuna',
            visitante: 'Real Oviedo',
            golesLocal: 4,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Ibáñez', minuto: "3'", equipo: 'local' },
              { jugador: 'Urban', minuto: "27'", equipo: 'local' },
              { jugador: 'Martín Domínguez', minuto: "33'", equipo: 'local', tipo: 'penalti' },
              { jugador: 'Arozarena', minuto: "77'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 19,
        fecha: '13 ENE',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Real Madrid',
            golesLocal: 0,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Butragueño', minuto: "9'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 20,
        fecha: '21 ENE',
        partidos: [
          {
            local: 'C.D. Castellón',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Luis Manuel', minuto: "27'", equipo: 'local', codigo: 'luis-manuel-arias-vega', tipo: 'propia' },
              { jugador: 'Gračan', minuto: "85'", equipo: 'visitante', codigo: 'nenad-gracan-stanisic' },
            ],
          },
        ],
      },
      {
        numero: 21,
        fecha: '28 ENE',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'R.C.D. Mallorca',
            golesLocal: 0,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Calderón', minuto: "13'", equipo: 'visitante' },
              { jugador: 'Claudio', minuto: "88'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 22,
        fecha: '31 ENE',
        partidos: [
          {
            local: 'F.C. Barcelona',
            visitante: 'Real Oviedo',
            golesLocal: 0,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [],
          },
        ],
      },
      {
        numero: 23,
        fecha: '4 FEB',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Rayo Vallecano',
            golesLocal: 3,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Sabas', minuto: "10'", equipo: 'visitante' },
              { jugador: 'Carlos', minuto: "48'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo', tipo: 'penalti' },
              { jugador: 'Rodri', minuto: "56'", equipo: 'visitante' },
              { jugador: 'Viñals', minuto: "81'", equipo: 'local', codigo: 'jordi-vinals-martori' },
              { jugador: 'Juliá', minuto: "85'", equipo: 'local', codigo: 'francisco-javier-julia-fontane' },
            ],
          },
        ],
      },
      {
        numero: 24,
        fecha: '11 FEB',
        partidos: [
          {
            local: 'Real Sociedad',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Carlos', minuto: "46'", equipo: 'visitante', codigo: 'carlos-antonio-munoz-cobo' },
              { jugador: 'Aldridge', minuto: "59'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 25,
        fecha: '14 FEB',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'C.D. Tenerife',
            golesLocal: 2,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Carlos', minuto: "23'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo' },
              { jugador: 'Hicks', minuto: "37'", equipo: 'local', codigo: 'ramon-angel-maria-hicks-caceres' },
              { jugador: 'Francis', minuto: "42'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 26,
        fecha: '18 FEB',
        partidos: [
          {
            local: 'R.C. Celta de Vigo',
            visitante: 'Real Oviedo',
            golesLocal: 0,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Viñals', minuto: "24'", equipo: 'visitante', codigo: 'jordi-vinals-martori' },
            ],
          },
        ],
      },
      {
        numero: 27,
        fecha: '25 FEB',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'C.D. Logroñés',
            golesLocal: 0,
            golesVisitante: 4,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Quique Setién', minuto: "14'", equipo: 'visitante' },
              { jugador: 'Alzamendi', minuto: "52'", equipo: 'visitante' },
              { jugador: 'Alzamendi', minuto: "73'", equipo: 'visitante' },
              { jugador: 'Rosagro', minuto: "85'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 28,
        fecha: '4 MAR',
        partidos: [
          {
            local: 'Club Atlético de Madrid',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Manolo', minuto: "10'", equipo: 'local' },
              { jugador: 'Juliá', minuto: "43'", equipo: 'visitante', codigo: 'francisco-javier-julia-fontane' },
            ],
          },
        ],
      },
      {
        numero: 29,
        fecha: '11 MAR',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Real Sporting de Gijón',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Hicks', minuto: "51'", equipo: 'local', codigo: 'ramon-angel-maria-hicks-caceres' },
            ],
          },
        ],
      },
      {
        numero: 30,
        fecha: '18 MAR',
        partidos: [
          {
            local: 'Valencia C.F.',
            visitante: 'Real Oviedo',
            golesLocal: 3,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Penev', minuto: "54'", equipo: 'local', tipo: 'penalti' },
              { jugador: 'Fenoll', minuto: "80'", equipo: 'local' },
              { jugador: 'Toni', minuto: "88'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 31,
        fecha: '25 MAR',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Cádiz C.F.',
            golesLocal: 4,
            golesVisitante: 3,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Viñals', minuto: "10'", equipo: 'local', codigo: 'jordi-vinals-martori' },
              { jugador: 'Canillas', minuto: "12'", equipo: 'visitante' },
              { jugador: 'Viñals', minuto: "14'", equipo: 'local', codigo: 'jordi-vinals-martori' },
              { jugador: 'Hicks', minuto: "23'", equipo: 'local', codigo: 'ramon-angel-maria-hicks-caceres' },
              { jugador: 'Hicks', minuto: "46'", equipo: 'local', codigo: 'ramon-angel-maria-hicks-caceres' },
              { jugador: 'Husillos', minuto: "72'", equipo: 'visitante' },
              { jugador: 'Husillos', minuto: "83'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 32,
        fecha: '1 ABR',
        partidos: [
          {
            local: 'C.D. Málaga',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Paquito', minuto: "60'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 33,
        fecha: '8 ABR',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Sevilla F.C.',
            golesLocal: 0,
            golesVisitante: 3,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Polster', minuto: "28'", equipo: 'visitante' },
              { jugador: 'Zúñiga', minuto: "70'", equipo: 'visitante' },
              { jugador: 'Gorriarán', minuto: "82'", equipo: 'visitante', codigo: 'antonio-gorriaran-laza', tipo: 'propia' },
            ],
          },
        ],
      },
      {
        numero: 34,
        fecha: '15 ABR',
        partidos: [
          {
            local: 'Athletic Club',
            visitante: 'Real Oviedo',
            golesLocal: 0,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [],
          },
        ],
      },
      {
        numero: 35,
        fecha: '22 ABR',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Real Zaragoza',
            golesLocal: 2,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Villarroya', minuto: "2'", equipo: 'visitante' },
              { jugador: 'Carlos', minuto: "6'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo' },
              { jugador: 'Sarriugarte', minuto: "9'", equipo: 'local', codigo: 'felix-angel-sarriugarte-montoya' },
              { jugador: 'Higuera', minuto: "58'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 36,
        fecha: '25 ABR',
        partidos: [
          {
            local: 'Real Valladolid',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Carlos', minuto: "5'", equipo: 'visitante', codigo: 'carlos-antonio-munoz-cobo' },
              { jugador: 'Janković', minuto: "76'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 37,
        fecha: '29 ABR',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'C.A. Osasuna',
            golesLocal: 2,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Carlos', minuto: "3'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo' },
              { jugador: 'Carlos', minuto: "48'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo' },
            ],
          },
        ],
      },
      {
        numero: 38,
        fecha: '5 MAY',
        partidos: [
          {
            local: 'Real Madrid',
            visitante: 'Real Oviedo',
            golesLocal: 5,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Viñals', minuto: "5'", equipo: 'visitante', codigo: 'jordi-vinals-martori' },
              { jugador: 'Parra', minuto: "15'", equipo: 'local' },
              { jugador: 'Hugo Sánchez', minuto: "36'", equipo: 'local', tipo: 'penalti' },
              { jugador: 'Hugo Sánchez', minuto: "46'", equipo: 'local' },
              { jugador: 'Carlos', minuto: "57'", equipo: 'visitante', codigo: 'carlos-antonio-munoz-cobo', tipo: 'penalti' },
              { jugador: 'Hugo Sánchez', minuto: "64'", equipo: 'local' },
              { jugador: 'Aldana', minuto: "81'", equipo: 'local' },
            ],
          },
        ],
      },
    ],
  },
  '1988-89': {
    nombre: '1988/89',
    competicion: 'Primera División',
    jornadas: [
      {
        numero: 1,
        fecha: '3 SEP',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Real Sociedad',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Berto', minuto: "85'", equipo: 'local', codigo: 'alberto-martinez-diaz' },
            ],
          },
        ],
      },
      {
        numero: 2,
        fecha: '11 SEP',
        partidos: [
          {
            local: 'Sevilla F.C.',
            visitante: 'Real Oviedo',
            golesLocal: 2,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Hicks', minuto: "1'", equipo: 'visitante', codigo: 'ramon-angel-maria-hicks-caceres' },
              { jugador: 'Polster', minuto: "60'", equipo: 'local', tipo: 'penalti' },
              { jugador: 'Ramón', minuto: "76'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 3,
        fecha: '18 SEP',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Real Betis',
            golesLocal: 0,
            golesVisitante: 3,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Valentín', minuto: "43'", equipo: 'visitante' },
              { jugador: 'Rodríguez', minuto: "53'", equipo: 'visitante' },
              { jugador: 'Calderé', minuto: "89'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 4,
        fecha: '25 SEP',
        partidos: [
          {
            local: 'Club Atlético de Madrid',
            visitante: 'Real Oviedo',
            golesLocal: 2,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Hicks', minuto: "59'", equipo: 'visitante', codigo: 'ramon-angel-maria-hicks-caceres' },
              { jugador: 'Donato', minuto: "63'", equipo: 'local' },
              { jugador: 'Tomás', minuto: "71'", equipo: 'visitante', codigo: 'tomas-gonzalez-rivera' },
              { jugador: 'Baltazar', minuto: "82'", equipo: 'local', tipo: 'penalti' },
            ],
          },
        ],
      },
      {
        numero: 5,
        fecha: '2 OCT',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Real Madrid',
            golesLocal: 1,
            golesVisitante: 3,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Butragueño', minuto: "20'", equipo: 'visitante' },
              { jugador: 'Butragueño', minuto: "50'", equipo: 'visitante' },
              { jugador: 'Míchel', minuto: "61'", equipo: 'visitante' },
              { jugador: 'Gorriarán', minuto: "85'", equipo: 'local', codigo: 'antonio-gorriaran-laza' },
            ],
          },
        ],
      },
      {
        numero: 6,
        fecha: '9 OCT',
        partidos: [
          {
            local: 'Cádiz C.F.',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Gorriarán', minuto: "11'", equipo: 'local', codigo: 'antonio-gorriaran-laza', tipo: 'propia' },
              { jugador: 'De La Torre', minuto: "34'", equipo: 'visitante', codigo: 'jose-manuel-de-la-torre-menchaca' },
            ],
          },
        ],
      },
      {
        numero: 7,
        fecha: '16 OCT',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Real Zaragoza',
            golesLocal: 1,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Higuera', minuto: "20'", equipo: 'visitante' },
              { jugador: 'Juliá', minuto: "76'", equipo: 'local', codigo: 'francisco-javier-julia-fontane' },
            ],
          },
        ],
      },
      {
        numero: 8,
        fecha: '23 OCT',
        partidos: [
          {
            local: 'C.D. Málaga',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Tomás', minuto: "22'", equipo: 'visitante', codigo: 'tomas-gonzalez-rivera' },
              { jugador: 'Esteban Vigo', minuto: "38'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 9,
        fecha: '30 OCT',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Real Valladolid',
            golesLocal: 0,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Fonseca', minuto: "65'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 10,
        fecha: '6 NOV',
        partidos: [
          {
            local: 'R.C.D. Espanyol',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Orejuela', minuto: "3'", equipo: 'local' },
              { jugador: 'Berto', minuto: "44'", equipo: 'visitante', codigo: 'alberto-martinez-diaz' },
              { jugador: 'Juliá', minuto: "49'", equipo: 'visitante', codigo: 'francisco-javier-julia-fontane' },
            ],
          },
        ],
      },
      {
        numero: 11,
        fecha: '20 NOV',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'F.C. Barcelona',
            golesLocal: 1,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Bango', minuto: "13'", equipo: 'local', codigo: 'ricardo-gonzalez-bango' },
              { jugador: 'Lineker', minuto: "26'", equipo: 'visitante' },
              { jugador: 'Julio Salinas', minuto: "45'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 12,
        fecha: '27 NOV',
        partidos: [
          {
            local: 'Elche C.F.',
            visitante: 'Real Oviedo',
            golesLocal: 0,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Gorriarán', minuto: "12'", equipo: 'visitante', codigo: 'antonio-gorriaran-laza', tipo: 'penalti' },
            ],
          },
        ],
      },
      {
        numero: 13,
        fecha: '30 NOV',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Real Murcia',
            golesLocal: 2,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Tomás', minuto: "23'", equipo: 'local', codigo: 'tomas-gonzalez-rivera' },
              { jugador: 'Juliá', minuto: "55'", equipo: 'local', codigo: 'francisco-javier-julia-fontane' },
            ],
          },
        ],
      },
      {
        numero: 14,
        fecha: '4 DIC',
        partidos: [
          {
            local: 'Valencia C.F.',
            visitante: 'Real Oviedo',
            golesLocal: 0,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'José', minuto: "32'", equipo: 'visitante', codigo: 'jose-manuel-alvarez-fernandez' },
            ],
          },
        ],
      },
      {
        numero: 15,
        fecha: '11 DIC',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'R.C. Celta de Vigo',
            golesLocal: 4,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'De La Torre', minuto: "45'", equipo: 'local', codigo: 'jose-manuel-de-la-torre-menchaca' },
              { jugador: 'De La Torre', minuto: "53'", equipo: 'local', codigo: 'jose-manuel-de-la-torre-menchaca' },
              { jugador: 'Berto', minuto: "55'", equipo: 'local', codigo: 'alberto-martinez-diaz' },
              { jugador: 'Hicks', minuto: "63'", equipo: 'local', codigo: 'ramon-angel-maria-hicks-caceres' },
            ],
          },
        ],
      },
      {
        numero: 16,
        fecha: '11 ENE',
        partidos: [
          {
            local: 'C.A. Osasuna',
            visitante: 'Real Oviedo',
            golesLocal: 3,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Ziganda', minuto: "27'", equipo: 'local' },
              { jugador: 'Ziganda', minuto: "47'", equipo: 'local' },
              { jugador: 'Ziganda', minuto: "68'", equipo: 'local' },
              { jugador: 'De La Torre', minuto: "78'", equipo: 'visitante', codigo: 'jose-manuel-de-la-torre-menchaca' },
            ],
          },
        ],
      },
      {
        numero: 17,
        fecha: '31 DIC',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'C.D. Logroñés',
            golesLocal: 1,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Berto', minuto: "35'", equipo: 'local', codigo: 'alberto-martinez-diaz' },
              { jugador: 'Sarabia', minuto: "61'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 18,
        fecha: '8 ENE',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Real Sporting de Gijón',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Tomás', minuto: "81'", equipo: 'local', codigo: 'tomas-gonzalez-rivera' },
            ],
          },
        ],
      },
      {
        numero: 19,
        fecha: '15 ENE',
        partidos: [
          {
            local: 'Athletic Club',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Urtubi', minuto: "26'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 20,
        fecha: '29 ENE',
        partidos: [
          {
            local: 'Real Sociedad',
            visitante: 'Real Oviedo',
            golesLocal: 0,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [],
          },
        ],
      },
      {
        numero: 21,
        fecha: '12 FEB',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Sevilla F.C.',
            golesLocal: 0,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [],
          },
        ],
      },
      {
        numero: 22,
        fecha: '19 FEB',
        partidos: [
          {
            local: 'Real Betis',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Valentín', minuto: "38'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 23,
        fecha: '25 FEB',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Club Atlético de Madrid',
            golesLocal: 5,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Baltazar', minuto: "4'", equipo: 'visitante' },
              { jugador: 'De La Torre', minuto: "14'", equipo: 'local', codigo: 'jose-manuel-de-la-torre-menchaca' },
              { jugador: 'Hicks', minuto: "67'", equipo: 'local', codigo: 'ramon-angel-maria-hicks-caceres' },
              { jugador: 'Vargas', minuto: "79'", equipo: 'local', codigo: 'ernesto-vargas-rodriguez' },
              { jugador: 'Tomás', minuto: "81'", equipo: 'local', codigo: 'tomas-gonzalez-rivera' },
              { jugador: 'Manolo', minuto: "88'", equipo: 'visitante' },
              { jugador: 'Juliá', minuto: "89'", equipo: 'local', codigo: 'francisco-javier-julia-fontane' },
            ],
          },
        ],
      },
      {
        numero: 24,
        fecha: '5 MAR',
        partidos: [
          {
            local: 'Real Madrid',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Cristóbal', minuto: "60'", equipo: 'local', codigo: 'cristobal-parralo-aguilera', tipo: 'propia' },
            ],
          },
        ],
      },
      {
        numero: 25,
        fecha: '12 MAR',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Cádiz C.F.',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Cristóbal', minuto: "42'", equipo: 'local', codigo: 'cristobal-parralo-aguilera' },
            ],
          },
        ],
      },
      {
        numero: 26,
        fecha: '26 MAR',
        partidos: [
          {
            local: 'Real Zaragoza',
            visitante: 'Real Oviedo',
            golesLocal: 3,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Crespín', minuto: "52'", equipo: 'local' },
              { jugador: 'Bango', minuto: "57'", equipo: 'visitante', codigo: 'ricardo-gonzalez-bango' },
              { jugador: 'Vizcaíno', minuto: "76'", equipo: 'local' },
              { jugador: 'Crespín', minuto: "86'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 27,
        fecha: '2 ABR',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'C.D. Málaga',
            golesLocal: 2,
            golesVisitante: 3,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Berto', minuto: "13'", equipo: 'local', codigo: 'alberto-martinez-diaz' },
              { jugador: 'Emilio Pérez', minuto: "29'", equipo: 'visitante' },
              { jugador: 'Emilio Pérez', minuto: "38'", equipo: 'visitante' },
              { jugador: 'Paquito', minuto: "69'", equipo: 'visitante' },
              { jugador: 'De La Torre', minuto: "89'", equipo: 'local', codigo: 'jose-manuel-de-la-torre-menchaca', tipo: 'penalti' },
            ],
          },
        ],
      },
      {
        numero: 28,
        fecha: '9 ABR',
        partidos: [
          {
            local: 'Real Valladolid',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Janković', minuto: "32'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 29,
        fecha: '16 ABR',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'R.C.D. Espanyol',
            golesLocal: 0,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Pineda', minuto: "29'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 30,
        fecha: '30 ABR',
        partidos: [
          {
            local: 'F.C. Barcelona',
            visitante: 'Real Oviedo',
            golesLocal: 7,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Julio Salinas', minuto: "10'", equipo: 'local' },
              { jugador: 'Begiristain', minuto: "25'", equipo: 'local' },
              { jugador: 'Julio Salinas', minuto: "44'", equipo: 'local' },
              { jugador: 'Tomás', minuto: "52'", equipo: 'visitante', codigo: 'tomas-gonzalez-rivera' },
              { jugador: 'Julio Salinas', minuto: "62'", equipo: 'local' },
              { jugador: 'Robert', minuto: "74'", equipo: 'local' },
              { jugador: 'Begiristain', minuto: "83'", equipo: 'local' },
              { jugador: 'Eusebio', minuto: "89'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 31,
        fecha: '7 MAY',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Elche C.F.',
            golesLocal: 3,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Cristóbal', minuto: "64'", equipo: 'local', codigo: 'cristobal-parralo-aguilera' },
              { jugador: 'Benito Sánchez', minuto: "88'", equipo: 'local', tipo: 'propia' },
              { jugador: 'Vargas', minuto: "89'", equipo: 'local', codigo: 'ernesto-vargas-rodriguez' },
            ],
          },
        ],
      },
      {
        numero: 32,
        fecha: '14 MAY',
        partidos: [
          {
            local: 'Real Murcia',
            visitante: 'Real Oviedo',
            golesLocal: 0,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [],
          },
        ],
      },
      {
        numero: 33,
        fecha: '21 MAY',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Valencia C.F.',
            golesLocal: 0,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [],
          },
        ],
      },
      {
        numero: 34,
        fecha: '28 MAY',
        partidos: [
          {
            local: 'R.C. Celta de Vigo',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Tomás', minuto: "20'", equipo: 'visitante', codigo: 'tomas-gonzalez-rivera' },
              { jugador: 'Amarildo', minuto: "51'", equipo: 'local' },
              { jugador: 'Berto', minuto: "64'", equipo: 'visitante', codigo: 'alberto-martinez-diaz' },
            ],
          },
        ],
      },
      {
        numero: 35,
        fecha: '4 JUN',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'C.A. Osasuna',
            golesLocal: 3,
            golesVisitante: 2,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'De La Torre', minuto: "4'", equipo: 'local', codigo: 'jose-manuel-de-la-torre-menchaca' },
              { jugador: 'José', minuto: "45'", equipo: 'local', codigo: 'jose-manuel-alvarez-fernandez' },
              { jugador: 'Cristóbal', minuto: "62'", equipo: 'local', codigo: 'cristobal-parralo-aguilera' },
              { jugador: 'Milinković', minuto: "68'", equipo: 'visitante' },
              { jugador: 'Sánchez', minuto: "72'", equipo: 'visitante' },
            ],
          },
        ],
      },
      {
        numero: 36,
        fecha: '11 JUN',
        partidos: [
          {
            local: 'C.D. Logroñés',
            visitante: 'Real Oviedo',
            golesLocal: 1,
            golesVisitante: 1,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'De La Torre', minuto: "12'", equipo: 'visitante', codigo: 'jose-manuel-de-la-torre-menchaca' },
              { jugador: 'Sarabia', minuto: "63'", equipo: 'local' },
            ],
          },
        ],
      },
      {
        numero: 37,
        fecha: '17 JUN',
        partidos: [
          {
            local: 'Real Sporting de Gijón',
            visitante: 'Real Oviedo',
            golesLocal: 0,
            golesVisitante: 0,
            estado: 'finalizado',
            goleadores: [],
          },
        ],
      },
      {
        numero: 38,
        fecha: '25 JUN',
        partidos: [
          {
            local: 'Real Oviedo',
            visitante: 'Athletic Club',
            golesLocal: 0,
            golesVisitante: 3,
            estado: 'finalizado',
            goleadores: [
              { jugador: 'Sarriugarte', minuto: "23'", equipo: 'visitante' },
              { jugador: 'Mendiguren', minuto: "51'", equipo: 'visitante' },
              { jugador: 'Txirri', minuto: "89'", equipo: 'visitante' },
            ],
          },
        ],
      },
    ],
  },
};
