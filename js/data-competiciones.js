/* ===================================
   DATA-COMPETICIONES.JS
   Partidos del Oviedo con todos sus goles (los de los dos equipos, con
   minuto) para «Ligas y Copas» (primera-division.html), en competiciones
   que no son Primera (Primera va en data-primera-division.js).
   Lo que no esté aquí se saca de data-historico (solo goles del Oviedo).
   CLUB_DATA.historicoCompeticiones[competicion][temporada] = { jornadas }
   =================================== */

/* global CLUB_DATA */

CLUB_DATA.historicoCompeticiones = {
  'segunda': {
    '2024-25': {
      jornadas: [
        {
          numero: 1,
          fecha: '17 AGO',
          partidos: [
            {
              local: 'R.C. Deportivo de La Coruña',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Alberto del Moral', minuto: "5'", equipo: 'visitante', codigo: 'alberto-del-moral-saelices' },
              ],
            },
          ],
        },
        {
          numero: 2,
          fecha: '25 AGO',
          partidos: [
            {
              local: 'C.D. Castellón',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [],
            },
          ],
        },
        {
          numero: 3,
          fecha: '30 AGO',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Racing de Santander',
              golesLocal: 1,
              golesVisitante: 3,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Ilyas', minuto: "12'", equipo: 'local', codigo: 'ilyas-chaira-oihi' },
                { jugador: 'Andrés Martín', minuto: "26'", equipo: 'visitante' },
                { jugador: 'Andrés Martín', minuto: "27'", equipo: 'visitante' },
                { jugador: 'Clément Michelin', minuto: "75'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 4,
          fecha: '7 SEP',
          partidos: [
            {
              local: 'Real Sporting de Gijón',
              visitante: 'Real Oviedo',
              golesLocal: 3,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Juan Otero', minuto: "20'", equipo: 'local', tipo: 'penalti' },
                { jugador: 'Cote', minuto: "38'", equipo: 'local' },
                { jugador: 'Ilyas', minuto: "49'", equipo: 'visitante', codigo: 'ilyas-chaira-oihi' },
                { jugador: 'Víctor Campuzano', minuto: "76'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 5,
          fecha: '15 SEP',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'F.C. Cartagena',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Colombatto', minuto: "82'", equipo: 'local', codigo: 'santiago-colombatto' },
              ],
            },
          ],
        },
        {
          numero: 6,
          fecha: '21 SEP',
          partidos: [
            {
              local: 'C.D. Eldense',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Alemão', minuto: "40'", equipo: 'visitante', codigo: 'alexandre-zurawski' },
                { jugador: 'Dario Đumić', minuto: "44'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 7,
          fecha: '29 SEP',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'S.D. Eibar',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Alemão', minuto: "47'", equipo: 'local', codigo: 'alexandre-zurawski' },
              ],
            },
          ],
        },
        {
          numero: 8,
          fecha: '6 OCT',
          partidos: [
            {
              local: 'Levante U.D.',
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
          fecha: '13 OCT',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'U.D. Almería',
              golesLocal: 3,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'David Costas', minuto: "12'", equipo: 'local', codigo: 'david-costas-cordal' },
                { jugador: 'Seoane', minuto: "18'", equipo: 'local', codigo: 'jaime-seoane-valenciano' },
                { jugador: 'Luis Suárez', minuto: "24'", equipo: 'visitante' },
                { jugador: 'Luis Suárez', minuto: "67'", equipo: 'visitante' },
                { jugador: 'Alemão', minuto: "70'", equipo: 'local', codigo: 'alexandre-zurawski' },
              ],
            },
          ],
        },
        {
          numero: 10,
          fecha: '19 OCT',
          partidos: [
            {
              local: 'Málaga C.F.',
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
          fecha: '22 OCT',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Mirandés',
              golesLocal: 4,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Alemão', minuto: "41'", equipo: 'local', codigo: 'alexandre-zurawski' },
                { jugador: 'Hassan', minuto: "45+3'", equipo: 'local', codigo: 'haissem-hassan' },
                { jugador: 'Álex Cardero', minuto: "73'", equipo: 'local', codigo: 'alejandro-suarez-cardero' },
                { jugador: 'Paraschiv', minuto: "82'", equipo: 'local', codigo: 'daniel-george-paraschiv' },
                { jugador: 'Pablo Tomeo', minuto: "86'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 12,
          fecha: '26 OCT',
          partidos: [
            {
              local: 'Cádiz C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Iza Carcelén', minuto: "45'", equipo: 'local' },
                { jugador: 'Chris Ramos', minuto: "86'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 13,
          fecha: '3 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Burgos C.F.',
              golesLocal: 3,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Fer Niño', minuto: "26'", equipo: 'visitante' },
                { jugador: 'Luengo', minuto: "42'", equipo: 'local', codigo: 'oier-luengo-redondo' },
                { jugador: 'Paraschiv', minuto: "72'", equipo: 'local', codigo: 'daniel-george-paraschiv' },
                { jugador: 'Ilyas', minuto: "88'", equipo: 'local', codigo: 'ilyas-chaira-oihi' },
              ],
            },
          ],
        },
        {
          numero: 14,
          fecha: '10 NOV',
          partidos: [
            {
              local: 'Albacete Balompié',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Alemão', minuto: "30'", equipo: 'visitante', codigo: 'alexandre-zurawski' },
                { jugador: 'Alberto Quiles', minuto: "45+1'", equipo: 'local', tipo: 'penalti' },
                { jugador: 'Alemão', minuto: "58'", equipo: 'visitante', codigo: 'alexandre-zurawski' },
                { jugador: 'Javi Rueda', minuto: "62'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 15,
          fecha: '17 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Tenerife',
              golesLocal: 3,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Sibo', minuto: "9'", equipo: 'local', codigo: 'kwasi-sibo' },
                { jugador: 'Hassan', minuto: "16'", equipo: 'local', codigo: 'haissem-hassan' },
                { jugador: 'Seoane', minuto: "68'", equipo: 'local', codigo: 'jaime-seoane-valenciano' },
                { jugador: 'José León', minuto: "81'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 16,
          fecha: '24 NOV',
          partidos: [
            {
              local: 'Elche C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 4,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Nicolás Fernández', minuto: "5'", equipo: 'local', tipo: 'penalti' },
                { jugador: 'Agustín Álvarez', minuto: "45+3'", equipo: 'local' },
                { jugador: 'Nicolás Fernández', minuto: "53'", equipo: 'local' },
                { jugador: 'Nicolás Castro', minuto: "83'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 17,
          fecha: '29 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'S.D. Huesca',
              golesLocal: 0,
              golesVisitante: 3,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Sergi Enrich', minuto: "15'", equipo: 'visitante' },
                { jugador: 'Sergi Enrich', minuto: "48'", equipo: 'visitante' },
                { jugador: 'Joaquín Muñoz', minuto: "81'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 18,
          fecha: '8 DIC',
          partidos: [
            {
              local: 'Racing de Ferrol',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 5,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Santi Cazorla', minuto: "42'", equipo: 'visitante', codigo: 'santiago-cazorla-gonzalez', tipo: 'penalti' },
                { jugador: 'Lucas', minuto: "52'", equipo: 'visitante', codigo: 'lucas-ahijado-quintana' },
                { jugador: 'Portillo', minuto: "63'", equipo: 'visitante', codigo: 'francisco-portillo-soler' },
                { jugador: 'Álvaro Giménez', minuto: "87'", equipo: 'local', tipo: 'penalti' },
                { jugador: 'Alemão', minuto: "90+1'", equipo: 'visitante', codigo: 'alexandre-zurawski' },
                { jugador: 'Alemão', minuto: "90+8'", equipo: 'visitante', codigo: 'alexandre-zurawski' },
              ],
            },
          ],
        },
        {
          numero: 19,
          fecha: '14 DIC',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Granada C.F.',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Colombatto', minuto: "81'", equipo: 'local', codigo: 'santiago-colombatto', tipo: 'penalti' },
                { jugador: 'Paraschiv', minuto: "85'", equipo: 'local', codigo: 'daniel-george-paraschiv' },
              ],
            },
          ],
        },
        {
          numero: 20,
          fecha: '17 DIC',
          partidos: [
            {
              local: 'Real Zaragoza',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 3,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Adrián Liso', minuto: "21'", equipo: 'local' },
                { jugador: 'Adu Ares', minuto: "32'", equipo: 'local' },
                { jugador: 'Ilyas', minuto: "50'", equipo: 'visitante', codigo: 'ilyas-chaira-oihi' },
                { jugador: 'Alemão', minuto: "65'", equipo: 'visitante', codigo: 'alexandre-zurawski' },
                { jugador: 'Ilyas', minuto: "90+2'", equipo: 'visitante', codigo: 'ilyas-chaira-oihi' },
              ],
            },
          ],
        },
        {
          numero: 21,
          fecha: '21 DIC',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Córdoba C.F.',
              golesLocal: 2,
              golesVisitante: 3,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Nikolay Obolskii', minuto: "6'", equipo: 'visitante' },
                { jugador: 'José Martínez', minuto: "21'", equipo: 'visitante' },
                { jugador: 'Luengo', minuto: "44'", equipo: 'local', codigo: 'oier-luengo-redondo' },
                { jugador: 'Théo Zidane', minuto: "45+5'", equipo: 'visitante' },
                { jugador: 'Ilyas', minuto: "61'", equipo: 'local', codigo: 'ilyas-chaira-oihi' },
              ],
            },
          ],
        },
        {
          numero: 22,
          fecha: '11 ENE',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Sporting de Gijón',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Hassan', minuto: "48'", equipo: 'local', codigo: 'haissem-hassan' },
                { jugador: 'César Gelabert', minuto: "79'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 23,
          fecha: '17 ENE',
          partidos: [
            {
              local: 'F.C. Cartagena',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Alemão', minuto: "27'", equipo: 'visitante', codigo: 'alexandre-zurawski' },
              ],
            },
          ],
        },
        {
          numero: 24,
          fecha: '26 ENE',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Castellón',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Alemão', minuto: "90+3'", equipo: 'local', codigo: 'alexandre-zurawski' },
              ],
            },
          ],
        },
        {
          numero: 25,
          fecha: '1 FEB',
          partidos: [
            {
              local: 'U.D. Almería',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Alemão', minuto: "40'", equipo: 'visitante', codigo: 'alexandre-zurawski' },
                { jugador: 'Luis Javier Suárez', minuto: "75'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 26,
          fecha: '10 FEB',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Eldense',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [],
            },
          ],
        },
        {
          numero: 27,
          fecha: '16 FEB',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Albacete Balompié',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Nacho Vidal', minuto: "43'", equipo: 'local', codigo: 'ignacio-vidal-miralles' },
              ],
            },
          ],
        },
        {
          numero: 28,
          fecha: '22 FEB',
          partidos: [
            {
              local: 'Burgos C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Borja Sánchez', minuto: "28'", equipo: 'local' },
                { jugador: 'Alemão', minuto: "40'", equipo: 'visitante', codigo: 'alexandre-zurawski' },
                { jugador: 'Dani Calvo', minuto: "55'", equipo: 'visitante', codigo: 'daniel-pedro-calvo-san-roman' },
              ],
            },
          ],
        },
        {
          numero: 29,
          fecha: '2 MAR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'R.C. Deportivo de La Coruña',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Mario Soriano', minuto: "23'", equipo: 'visitante' },
                { jugador: 'Ilyas', minuto: "38'", equipo: 'local', codigo: 'ilyas-chaira-oihi' },
                { jugador: 'Ximo Navarro', minuto: "90+1'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 30,
          fecha: '8 MAR',
          partidos: [
            {
              local: 'C.D. Mirandés',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Joaquín Panichelli', minuto: "54'", equipo: 'local', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 31,
          fecha: '14 MAR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Elche C.F.',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Josan Ferrández', minuto: "22'", equipo: 'visitante' },
                { jugador: 'Santi Cazorla', minuto: "65'", equipo: 'local', codigo: 'santiago-cazorla-gonzalez', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 32,
          fecha: '22 MAR',
          partidos: [
            {
              local: 'Granada C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Lucas Boyé', minuto: "11'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 33,
          fecha: '30 MAR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Málaga C.F.',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Colombatto', minuto: "74'", equipo: 'local', codigo: 'santiago-colombatto' },
                { jugador: 'Dioni Villalba', minuto: "85'", equipo: 'visitante' },
                { jugador: 'Manu Molina', minuto: "90+3'", equipo: 'local', tipo: 'propia' },
              ],
            },
          ],
        },
        {
          numero: 34,
          fecha: '5 ABR',
          partidos: [
            {
              local: 'S.D. Eibar',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Alemão', minuto: "64'", equipo: 'visitante', codigo: 'alexandre-zurawski' },
                { jugador: 'Jonmi Magunagoitia', minuto: "90+5'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 35,
          fecha: '12 ABR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Racing de Ferrol',
              golesLocal: 3,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Colombatto', minuto: "54'", equipo: 'local', codigo: 'santiago-colombatto' },
                { jugador: 'Nacho Vidal', minuto: "81'", equipo: 'local', codigo: 'ignacio-vidal-miralles' },
                { jugador: 'Fede Viñas', minuto: "90'", equipo: 'local', codigo: 'federico-sebastian-vinas-barboza' },
              ],
            },
          ],
        },
        {
          numero: 36,
          fecha: '20 ABR',
          partidos: [
            {
              local: 'Córdoba C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [],
            },
          ],
        },
        {
          numero: 37,
          fecha: '26 ABR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Levante U.D.',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Ignasi Miquel', minuto: "27'", equipo: 'local', tipo: 'propia' },
              ],
            },
          ],
        },
        {
          numero: 38,
          fecha: '3 MAY',
          partidos: [
            {
              local: 'S.D. Huesca',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Santi Cazorla', minuto: "45+5'", equipo: 'visitante', codigo: 'santiago-cazorla-gonzalez' },
                { jugador: 'Hassan', minuto: "62'", equipo: 'visitante', codigo: 'haissem-hassan' },
                { jugador: 'Patrick Soko', minuto: "70'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 39,
          fecha: '11 MAY',
          partidos: [
            {
              local: 'Racing de Santander',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Dani Calvo', minuto: "37'", equipo: 'visitante', codigo: 'daniel-pedro-calvo-san-roman' },
                { jugador: 'Mario García', minuto: "71'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 40,
          fecha: '18 MAY',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Zaragoza',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Paulino', minuto: "90+1'", equipo: 'local', codigo: 'paulino-de-la-fuente-gomez' },
              ],
            },
          ],
        },
        {
          numero: 41,
          fecha: '25 MAY',
          partidos: [
            {
              local: 'C.D. Tenerife',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Nacho Vidal', minuto: "74'", equipo: 'visitante', codigo: 'ignacio-vidal-miralles' },
              ],
            },
          ],
        },
        {
          numero: 42,
          fecha: '1 JUN',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Cádiz C.F.',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Seoane', minuto: "26'", equipo: 'local', codigo: 'jaime-seoane-valenciano' },
                { jugador: 'Moussa Diakité', minuto: "31'", equipo: 'visitante' },
                { jugador: 'Nacho Vidal', minuto: "40'", equipo: 'local', codigo: 'ignacio-vidal-miralles' },
              ],
            },
          ],
        },
      ],
    },
  },
  'fase-ascenso': {
    '2024-25': {
      jornadas: [
        {
          numero: 'Semifinal (Ida)',
          fecha: '7 JUN',
          partidos: [
            {
              local: 'U.D. Almería',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Nacho Vidal', minuto: "14'", equipo: 'visitante', codigo: 'ignacio-vidal-miralles' },
                { jugador: 'Sergio Arribas', minuto: "16'", equipo: 'local' },
                { jugador: 'Nacho Vidal', minuto: "90+3'", equipo: 'visitante', codigo: 'ignacio-vidal-miralles' },
              ],
            },
          ],
        },
        {
          numero: 'Semifinal (Vuelta)',
          fecha: '11 JUN',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'U.D. Almería',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Gonzalo Melero', minuto: "24'", equipo: 'visitante', tipo: 'penalti' },
                { jugador: 'Santi Cazorla', minuto: "49'", equipo: 'local', codigo: 'santiago-cazorla-gonzalez' },
              ],
            },
          ],
        },
        {
          numero: 'Final (Ida)',
          fecha: '15 JUN',
          partidos: [
            {
              local: 'C.D. Mirandés',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Alberto Reina', minuto: "3'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 'Final (Vuelta)',
          fecha: '21 JUN',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Mirandés',
              golesLocal: 3,
              golesVisitante: 1,
              estado: 'finalizado',
              prorroga: true,
              goleadores: [
                { jugador: 'Joaquín Panichelli', minuto: "16'", equipo: 'visitante' },
                { jugador: 'Santi Cazorla', minuto: "39'", equipo: 'local', codigo: 'santiago-cazorla-gonzalez', tipo: 'penalti' },
                { jugador: 'Ilyas', minuto: "52'", equipo: 'local', codigo: 'ilyas-chaira-oihi' },
                { jugador: 'Portillo', minuto: "103'", equipo: 'local', codigo: 'francisco-portillo-soler' },
              ],
            },
          ],
        },
      ],
    },
  },
  'copa-del-rey': {
    '2024-25': {
      jornadas: [
        {
          numero: 'Primera Ronda',
          fecha: '31 OCT',
          partidos: [
            {
              local: 'Real Ávila',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              prorroga: true,
              penaltisLocal: 3,
              penaltisVisitante: 0,
              goleadores: [],
            },
          ],
        },
      ],
    },
  },
};
