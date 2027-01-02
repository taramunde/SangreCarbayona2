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
    '2026-27': {
      jornadas: [
        {
          numero: 1,
          fecha: '15 AGO',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Granada C.F.',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [],
            },
          ],
        },
        {
          numero: 2,
          fecha: '22 AGO',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Leganés',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Ismaël Gharbi', minuto: "19'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 3,
          fecha: '29 AGO',
          partidos: [
            {
              local: 'Albacete Balompié',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Pablo Sáenz', minuto: "42'", equipo: 'visitante', codigo: 'pablo-saenz-ezquerra' },
              ],
            },
          ],
        },
        {
          numero: 4,
          fecha: '6 SEP',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Burgos C.F.',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [],
            },
          ],
        },
        {
          numero: 5,
          fecha: '13 SEP',
          partidos: [
            {
              local: 'Real Valladolid',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 3,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Carlos Domínguez', minuto: "25'", equipo: 'visitante', codigo: 'carlos-dominguez-caceres' },
                { jugador: 'Dani Calvo', minuto: "53'", equipo: 'visitante', codigo: 'daniel-pedro-calvo-san-roman' },
                { jugador: 'Pablo Sáenz', minuto: "56'", equipo: 'visitante', codigo: 'pablo-saenz-ezquerra' },
              ],
            },
          ],
        },
        {
          numero: 6,
          fecha: '20 SEP',
          partidos: [
            {
              local: 'C.E. Sabadell',
              visitante: 'Real Oviedo',
              golesLocal: 3,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Gastón Vallés', minuto: "23'", equipo: 'local' },
                { jugador: 'Óscar Sanz', minuto: "44'", equipo: 'local' },
                { jugador: 'Estanis', minuto: "67'", equipo: 'visitante', codigo: 'estanislau-pedrola-fortuny' },
                { jugador: 'Ángel Baena', minuto: "78'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 7,
          fecha: '27 SEP',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Sporting de Gijón',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Chris Ramos', minuto: "8'", equipo: 'local', codigo: 'christopher-ramos-de-la-flor' },
                { jugador: 'Enzo Pérez', minuto: "82'", equipo: 'local', codigo: 'enzo-perez-miranda' },
              ],
            },
          ],
        },
        {
          numero: 8,
          fecha: '2 OCT',
          partidos: [
            {
              local: 'C.D. Eldense',
              visitante: 'Real Oviedo',
              golesLocal: 4,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Alberto Reina', minuto: "1'", equipo: 'visitante', codigo: 'alberto-reina-campos' },
                { jugador: 'Roberto López', minuto: "56'", equipo: 'local', tipo: 'penalti' },
                { jugador: 'Fidel Chaves', minuto: "68'", equipo: 'local', tipo: 'penalti' },
                { jugador: 'Aingeru Olabarrieta', minuto: "90+1'", equipo: 'local' },
                { jugador: 'Jorge Rastrojo', minuto: "90+5'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 9,
          fecha: '12 OCT',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'S.D. Eibar',
              golesLocal: 3,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Goti', minuto: "3'", equipo: 'local', codigo: 'mikel-goti-lopez' },
                { jugador: 'Carlos Domínguez', minuto: "45'", equipo: 'local', codigo: 'carlos-dominguez-caceres' },
                { jugador: 'Iván Gil', minuto: "74'", equipo: 'visitante' },
                { jugador: 'Carlos Domínguez', minuto: "85'", equipo: 'local', codigo: 'carlos-dominguez-caceres' },
              ],
            },
          ],
        },
        {
          numero: 10,
          fecha: '18 OCT',
          partidos: [
            {
              local: 'A.D. Ceuta F.C.',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Samu', minuto: "23'", equipo: 'visitante', codigo: 'samuel-rodriguez-de-la-riva' },
                { jugador: 'Carlos Domínguez', minuto: "61'", equipo: 'visitante', codigo: 'carlos-dominguez-caceres' },
                { jugador: 'Álex Camacho', minuto: "83'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 11,
          fecha: '24 OCT',
          partidos: [
            {
              local: 'U.D. Almería',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Sergio Arribas', minuto: "16'", equipo: 'local' },
                { jugador: 'Miguel de la Fuente', minuto: "27'", equipo: 'local' },
                { jugador: 'Jacobo González', minuto: "87'", equipo: 'visitante', codigo: 'jacobo-gonzalez-rodriganez' },
                { jugador: 'Jorge Pulido', minuto: "90'", equipo: 'visitante', tipo: 'propia' },
              ],
            },
          ],
        },
        {
          numero: 12,
          fecha: '2 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'U.D. Las Palmas',
              golesLocal: 2,
              golesVisitante: 3,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Manu Fuster', minuto: "21'", equipo: 'visitante' },
                { jugador: 'Jesé Rodríguez', minuto: "26'", equipo: 'visitante', tipo: 'penalti' },
                { jugador: 'Taisei Miyashiro', minuto: "54'", equipo: 'visitante' },
                { jugador: 'Carlos Domínguez', minuto: "62'", equipo: 'local', codigo: 'carlos-dominguez-caceres' },
                { jugador: 'Goti', minuto: "80'", equipo: 'local', codigo: 'mikel-goti-lopez' },
              ],
            },
          ],
        },
        {
          numero: 13,
          fecha: '7 NOV',
          partidos: [
            {
              local: 'Cádiz C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Estanis', minuto: "22'", equipo: 'visitante', codigo: 'estanislau-pedrola-fortuny' },
                { jugador: 'Ilyas', minuto: "38'", equipo: 'visitante', codigo: 'ilyas-chaira-oihi' },
                { jugador: 'Urko Izeta', minuto: "83'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 14,
          fecha: '14 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Girona F.C.',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Alberto Reina', minuto: "47'", equipo: 'local', codigo: 'alberto-reina-campos' },
                { jugador: 'Abel Ruiz', minuto: "59'", equipo: 'visitante' },
                { jugador: 'Oleksandr Pyshchur', minuto: "64'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 15,
          fecha: '22 NOV',
          partidos: [
            {
              local: 'Córdoba C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 3,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Daniel Budesca', minuto: "13'", equipo: 'local' },
                { jugador: 'Diego Bri', minuto: "59'", equipo: 'local' },
                { jugador: 'Kevin Medina', minuto: "90'", equipo: 'local', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 16,
          fecha: '30 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'R.C. Celta Fortuna',
              golesLocal: 2,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Ișfan', minuto: "22'", equipo: 'local', codigo: 'alexandru-mihai-isfan' },
                { jugador: 'Ișfan', minuto: "67'", equipo: 'local', codigo: 'alexandru-mihai-isfan' },
                { jugador: 'Álvaro Marín', minuto: "75'", equipo: 'visitante', tipo: 'penalti' },
                { jugador: 'Alexis Olmedo', minuto: "89'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 17,
          fecha: '5 DIC',
          partidos: [
            {
              local: 'F.C. Andorra',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Hugo López', minuto: "23'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 18,
          fecha: '12 DIC',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Sociedad B',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Carlos Fernández', minuto: "43'", equipo: 'local', codigo: 'carlos-fernandez-luna' },
                { jugador: 'Ilyas', minuto: "81'", equipo: 'local', codigo: 'ilyas-chaira-oihi' },
                { jugador: 'Arkaitz Mariezkurrena', minuto: "89'", equipo: 'visitante' },
              ],
            },
          ],
        },
      ],
    },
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
    '2023-24': {
      jornadas: [
        {
          numero: 1,
          fecha: '14 AGO',
          partidos: [
            {
              local: 'C.D. Tenerife',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Enric Gallego', minuto: "18'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 2,
          fecha: '20 AGO',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Racing de Ferrol',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Josep Señé', minuto: "32'", equipo: 'visitante', tipo: 'penalti' },
                { jugador: 'Camarasa', minuto: "47'", equipo: 'local', codigo: 'victor-camarasa-ferrando' },
              ],
            },
          ],
        },
        {
          numero: 3,
          fecha: '26 AGO',
          partidos: [
            {
              local: 'Burgos C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Fer Niño', minuto: "14'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 4,
          fecha: '2 SEP',
          partidos: [
            {
              local: 'Levante U.D.',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Borja Bastón', minuto: "47'", equipo: 'visitante', codigo: 'borja-gonzalez-tomas' },
                { jugador: 'Mohamed Bouldini', minuto: "63'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 5,
          fecha: '9 SEP',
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
          numero: 6,
          fecha: '18 SEP',
          partidos: [
            {
              local: 'F.C. Andorra',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Julen Lobete', minuto: "81'", equipo: 'local', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 7,
          fecha: '24 SEP',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Valladolid',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Marcos André', minuto: "90+2'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 8,
          fecha: '1 OCT',
          partidos: [
            {
              local: 'C.D. Eldense',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 3,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Abel Bretones', minuto: "6'", equipo: 'visitante', codigo: 'abel-bretones-cruz' },
                { jugador: 'Paulino', minuto: "14'", equipo: 'visitante', codigo: 'paulino-de-la-fuente-gomez' },
                { jugador: 'Borja Bastón', minuto: "25'", equipo: 'visitante', codigo: 'borja-gonzalez-tomas' },
                { jugador: 'Eddie Salcedo', minuto: "80'", equipo: 'local', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 9,
          fecha: '4 OCT',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'S.D. Huesca',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Sebas Moyano', minuto: "82'", equipo: 'local', codigo: 'francisco-sebastian-moyano-jimenez' },
              ],
            },
          ],
        },
        {
          numero: 10,
          fecha: '7 OCT',
          partidos: [
            {
              local: 'C.D. Leganés',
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
          fecha: '13 OCT',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Albacete Balompié',
              golesLocal: 3,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Paulino', minuto: "48'", equipo: 'local', codigo: 'paulino-de-la-fuente-gomez' },
                { jugador: 'Borja Bastón', minuto: "53'", equipo: 'local', codigo: 'borja-gonzalez-tomas' },
                { jugador: 'Paulino', minuto: "63'", equipo: 'local', codigo: 'paulino-de-la-fuente-gomez' },
              ],
            },
          ],
        },
        {
          numero: 12,
          fecha: '21 OCT',
          partidos: [
            {
              local: 'S.D. Amorebieta',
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
          fecha: '29 OCT',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'A.D. Alcorcón',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Seoane', minuto: "45'", equipo: 'local', codigo: 'jaime-seoane-valenciano' },
                { jugador: 'Camarasa', minuto: "90'", equipo: 'local', codigo: 'victor-camarasa-ferrando' },
              ],
            },
          ],
        },
        {
          numero: 14,
          fecha: '6 NOV',
          partidos: [
            {
              local: 'Real Zaragoza',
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
          fecha: '13 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'F.C. Cartagena',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Iván Calero', minuto: "2'", equipo: 'visitante' },
                { jugador: 'Paulino', minuto: "90+8'", equipo: 'local', codigo: 'paulino-de-la-fuente-gomez', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 16,
          fecha: '19 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'S.D. Eibar',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Jon Bautista', minuto: "42'", equipo: 'visitante' },
                { jugador: 'Borja Bastón', minuto: "49'", equipo: 'local', codigo: 'borja-gonzalez-tomas' },
                { jugador: 'Colombatto', minuto: "89'", equipo: 'local', codigo: 'santiago-colombatto', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 17,
          fecha: '26 NOV',
          partidos: [
            {
              local: 'C.D. Mirandés',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Javier Martón', minuto: "27'", equipo: 'local' },
                { jugador: 'Borja Bastón', minuto: "86'", equipo: 'visitante', codigo: 'borja-gonzalez-tomas' },
                { jugador: 'Ilyas Chaira', minuto: "90'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 18,
          fecha: '1 DIC',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'R.C.D. Espanyol',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Masca', minuto: "31'", equipo: 'local', codigo: 'francisco-fumaca-mascarenhas-costa-pessoa' },
                { jugador: 'Colombatto', minuto: "90+1'", equipo: 'local', codigo: 'santiago-colombatto' },
              ],
            },
          ],
        },
        {
          numero: 19,
          fecha: '10 DIC',
          partidos: [
            {
              local: 'Racing de Santander',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Álvaro Mantilla', minuto: "18'", equipo: 'visitante', tipo: 'propia' },
                { jugador: 'Peque Fernández', minuto: "31'", equipo: 'local' },
                { jugador: 'Dani Calvo', minuto: "44'", equipo: 'visitante', codigo: 'daniel-pedro-calvo-san-roman' },
                { jugador: 'Peque Fernández', minuto: "79'", equipo: 'local', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 20,
          fecha: '15 DIC',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Elche C.F.',
              golesLocal: 3,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Óscar Plano', minuto: "4'", equipo: 'visitante' },
                { jugador: 'Masca', minuto: "31'", equipo: 'local', codigo: 'francisco-fumaca-mascarenhas-costa-pessoa' },
                { jugador: 'Nicolás Fernández Mercau', minuto: "40'", equipo: 'visitante' },
                { jugador: 'Borja Bastón', minuto: "68'", equipo: 'local', codigo: 'borja-gonzalez-tomas' },
                { jugador: 'Sebas Moyano', minuto: "89'", equipo: 'local', codigo: 'francisco-sebastian-moyano-jimenez' },
              ],
            },
          ],
        },
        {
          numero: 21,
          fecha: '21 DIC',
          partidos: [
            {
              local: 'Villarreal C.F. B',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Álex Forés', minuto: "9'", equipo: 'local' },
                { jugador: 'Álex Cardero', minuto: "90+3'", equipo: 'visitante', codigo: 'alejandro-suarez-cardero' },
              ],
            },
          ],
        },
        {
          numero: 22,
          fecha: '13 ENE',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'S.D. Amorebieta',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Sebas Moyano', minuto: "3'", equipo: 'local', codigo: 'francisco-sebastian-moyano-jimenez' },
                { jugador: 'Eneko Jauregi', minuto: "32'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 23,
          fecha: '20 ENE',
          partidos: [
            {
              local: 'Racing de Ferrol',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 3,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Iker Losada', minuto: "48'", equipo: 'local' },
                { jugador: 'Masca', minuto: "57'", equipo: 'visitante', codigo: 'francisco-fumaca-mascarenhas-costa-pessoa' },
                { jugador: 'Sebas Moyano', minuto: "70'", equipo: 'visitante', codigo: 'francisco-sebastian-moyano-jimenez' },
                { jugador: 'Alemão', minuto: "90+14'", equipo: 'visitante', codigo: 'alexandre-zurawski' },
              ],
            },
          ],
        },
        {
          numero: 24,
          fecha: '27 ENE',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Leganés',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Paulino', minuto: "89'", equipo: 'local', codigo: 'paulino-de-la-fuente-gomez' },
              ],
            },
          ],
        },
        {
          numero: 25,
          fecha: '4 FEB',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Eldense',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Iván Chapela', minuto: "23'", equipo: 'visitante' },
                { jugador: 'Borja Bastón', minuto: "71'", equipo: 'local', codigo: 'borja-gonzalez-tomas', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 26,
          fecha: '10 FEB',
          partidos: [
            {
              local: 'Real Sporting de Gijón',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Nacho Méndez', minuto: "2'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 27,
          fecha: '17 FEB',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Burgos C.F.',
              golesLocal: 5,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Sebas Moyano', minuto: "14'", equipo: 'local', codigo: 'francisco-sebastian-moyano-jimenez' },
                { jugador: 'Seoane', minuto: "42'", equipo: 'local', codigo: 'jaime-seoane-valenciano' },
                { jugador: 'Sebas Moyano', minuto: "45'", equipo: 'local', codigo: 'francisco-sebastian-moyano-jimenez' },
                { jugador: 'Sebas Moyano', minuto: "51'", equipo: 'local', codigo: 'francisco-sebastian-moyano-jimenez' },
                { jugador: 'Borja Bastón', minuto: "89'", equipo: 'local', codigo: 'borja-gonzalez-tomas', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 28,
          fecha: '23 FEB',
          partidos: [
            {
              local: 'Real Valladolid',
              visitante: 'Real Oviedo',
              golesLocal: 3,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Monchu', minuto: "18'", equipo: 'local' },
                { jugador: 'Amath Ndiaye', minuto: "48'", equipo: 'local' },
                { jugador: 'Amath Ndiaye', minuto: "50'", equipo: 'local' },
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
              visitante: 'Levante U.D.',
              golesLocal: 3,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Adrián de la Fuente', minuto: "44'", equipo: 'visitante' },
                { jugador: 'Luengo', minuto: "54'", equipo: 'local', codigo: 'oier-luengo-redondo' },
                { jugador: 'Masca', minuto: "59'", equipo: 'local', codigo: 'francisco-fumaca-mascarenhas-costa-pessoa' },
                { jugador: 'Carlos Álvarez', minuto: "76'", equipo: 'visitante' },
                { jugador: 'Dani Calvo', minuto: "81'", equipo: 'local', codigo: 'daniel-pedro-calvo-san-roman' },
              ],
            },
          ],
        },
        {
          numero: 30,
          fecha: '9 MAR',
          partidos: [
            {
              local: 'Albacete Balompié',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Sebas Moyano', minuto: "53'", equipo: 'visitante', codigo: 'francisco-sebastian-moyano-jimenez' },
                { jugador: 'Carlos Isaac', minuto: "64'", equipo: 'local' },
                { jugador: 'Seoane', minuto: "88'", equipo: 'visitante', codigo: 'jaime-seoane-valenciano' },
              ],
            },
          ],
        },
        {
          numero: 31,
          fecha: '16 MAR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Racing de Santander',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Peque Fernández', minuto: "45+1'", equipo: 'visitante' },
                { jugador: 'Alemão', minuto: "72'", equipo: 'local', codigo: 'alexandre-zurawski' },
              ],
            },
          ],
        },
        {
          numero: 32,
          fecha: '23 MAR',
          partidos: [
            {
              local: 'A.D. Alcorcón',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Pedro Mosquera', minuto: "78'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 33,
          fecha: '31 MAR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Villarreal C.F. B',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Alemão', minuto: "5'", equipo: 'local', codigo: 'alexandre-zurawski' },
                { jugador: 'Javi Ontiveros', minuto: "41'", equipo: 'visitante', tipo: 'penalti' },
                { jugador: 'Alemão', minuto: "45+1'", equipo: 'local', codigo: 'alexandre-zurawski' },
              ],
            },
          ],
        },
        {
          numero: 34,
          fecha: '5 ABR',
          partidos: [
            {
              local: 'Elche C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Colombatto', minuto: "14'", equipo: 'visitante', codigo: 'santiago-colombatto' },
                { jugador: 'Paulino', minuto: "90+3'", equipo: 'visitante', codigo: 'paulino-de-la-fuente-gomez' },
              ],
            },
          ],
        },
        {
          numero: 35,
          fecha: '14 ABR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Mirandés',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Seoane', minuto: "43'", equipo: 'local', codigo: 'jaime-seoane-valenciano' },
                { jugador: 'Gabri Martínez', minuto: "86'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 36,
          fecha: '22 ABR',
          partidos: [
            {
              local: 'F.C. Cartagena',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Andy Rodríguez', minuto: "56'", equipo: 'local' },
                { jugador: 'Jairo Izquierdo', minuto: "59'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 37,
          fecha: '28 ABR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Tenerife',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Jérémy Mellot', minuto: "35'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 38,
          fecha: '4 MAY',
          partidos: [
            {
              local: 'S.D. Huesca',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Paulino', minuto: "50'", equipo: 'visitante', codigo: 'paulino-de-la-fuente-gomez' },
                { jugador: 'Borja Sánchez', minuto: "90+4'", equipo: 'visitante', codigo: 'borja-sanchez-laborde' },
              ],
            },
          ],
        },
        {
          numero: 39,
          fecha: '12 MAY',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Zaragoza',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Alemão', minuto: "86'", equipo: 'local', codigo: 'alexandre-zurawski' },
              ],
            },
          ],
        },
        {
          numero: 40,
          fecha: '20 MAY',
          partidos: [
            {
              local: 'R.C.D. Espanyol',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Luengo', minuto: "23'", equipo: 'visitante', codigo: 'oier-luengo-redondo' },
                { jugador: 'Martin Braithwaite', minuto: "32'", equipo: 'local', tipo: 'penalti' },
                { jugador: 'Leandro Cabrera', minuto: "63'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 41,
          fecha: '26 MAY',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'F.C. Andorra',
              golesLocal: 3,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Masca', minuto: "46'", equipo: 'local', codigo: 'francisco-fumaca-mascarenhas-costa-pessoa' },
                { jugador: 'Paulino', minuto: "74'", equipo: 'local', codigo: 'paulino-de-la-fuente-gomez' },
                { jugador: 'Paulino', minuto: "89'", equipo: 'local', codigo: 'paulino-de-la-fuente-gomez' },
              ],
            },
          ],
        },
        {
          numero: 42,
          fecha: '2 JUN',
          partidos: [
            {
              local: 'S.D. Eibar',
              visitante: 'Real Oviedo',
              golesLocal: 4,
              golesVisitante: 3,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Borja Sánchez', minuto: "5'", equipo: 'visitante', codigo: 'borja-sanchez-laborde' },
                { jugador: 'Ager Aketxe', minuto: "25'", equipo: 'local', tipo: 'penalti' },
                { jugador: 'Sergio León', minuto: "39'", equipo: 'local' },
                { jugador: 'Borja Bastón', minuto: "81'", equipo: 'visitante', codigo: 'borja-gonzalez-tomas' },
                { jugador: 'José Corpas', minuto: "83'", equipo: 'local' },
                { jugador: 'Juan Diego Molina Martínez «Stoichkov»', minuto: "90'", equipo: 'local' },
                { jugador: 'Borja Bastón', minuto: "90+7'", equipo: 'visitante', codigo: 'borja-gonzalez-tomas' },
              ],
            },
          ],
        },
      ],
    },
    '2022-23': {
      jornadas: [
        {
          numero: 1,
          fecha: '15 AGO',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'F.C. Andorra',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Pau Casadesús', minuto: "90+5'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 2,
          fecha: '21 AGO',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Leganés',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Borja Bastón', minuto: "80'", equipo: 'local', codigo: 'borja-gonzalez-tomas', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 3,
          fecha: '28 AGO',
          partidos: [
            {
              local: 'Racing de Santander',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Borja Bastón', minuto: "53'", equipo: 'visitante', codigo: 'borja-gonzalez-tomas', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 4,
          fecha: '5 SEP',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Levante U.D.',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Sergi Enrich', minuto: "16'", equipo: 'local', codigo: 'sergi-enrich-ametller' },
                { jugador: 'Vicente Iborra', minuto: "51'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 5,
          fecha: '10 SEP',
          partidos: [
            {
              local: 'Burgos C.F.',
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
          fecha: '17 SEP',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'U.D. Ibiza',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Ekain Zenitagoia', minuto: "67'", equipo: 'visitante', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 7,
          fecha: '25 SEP',
          partidos: [
            {
              local: 'C.D. Lugo',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [],
            },
          ],
        },
        {
          numero: 8,
          fecha: '2 OCT',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'F.C. Cartagena',
              golesLocal: 1,
              golesVisitante: 3,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Armando Sadiku', minuto: "10'", equipo: 'visitante' },
                { jugador: 'Pedro Alcalá', minuto: "33'", equipo: 'visitante' },
                { jugador: 'Pedro Alcalá', minuto: "80'", equipo: 'visitante' },
                { jugador: 'Borja Bastón', minuto: "90+4'", equipo: 'local', codigo: 'borja-gonzalez-tomas' },
              ],
            },
          ],
        },
        {
          numero: 9,
          fecha: '9 OCT',
          partidos: [
            {
              local: 'Real Zaragoza',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Iván Azón', minuto: "3'", equipo: 'local' },
                { jugador: 'Montoro', minuto: "49'", equipo: 'visitante', codigo: 'angel-montoro-sanchez' },
              ],
            },
          ],
        },
        {
          numero: 10,
          fecha: '12 OCT',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'S.D. Huesca',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'José Ángel Carrillo', minuto: "55'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 11,
          fecha: '15 OCT',
          partidos: [
            {
              local: 'Albacete Balompié',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Andy Kawaya', minuto: "82'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 12,
          fecha: '24 OCT',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Málaga C.F.',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Borja Bastón', minuto: "45+5'", equipo: 'local', codigo: 'borja-gonzalez-tomas', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 13,
          fecha: '29 OCT',
          partidos: [
            {
              local: 'Deportivo Alavés',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Abdelkabir Abqar', minuto: "16'", equipo: 'local' },
                { jugador: 'Borja Bastón', minuto: "71'", equipo: 'visitante', codigo: 'borja-gonzalez-tomas' },
                { jugador: 'Salva Sevilla', minuto: "90+9'", equipo: 'local', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 14,
          fecha: '2 NOV',
          partidos: [
            {
              local: 'Villarreal C.F. B',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Obeng', minuto: "52'", equipo: 'visitante', codigo: 'samuel-obeng-gyabaa' },
                { jugador: 'Juan Carlos Arana', minuto: "62'", equipo: 'local' },
                { jugador: 'Mamadou Fall Mbacke', minuto: "90+2'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 15,
          fecha: '6 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Granada C.F.',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Sergi Enrich', minuto: "80'", equipo: 'local', codigo: 'sergi-enrich-ametller' },
              ],
            },
          ],
        },
        {
          numero: 16,
          fecha: '19 NOV',
          partidos: [
            {
              local: 'S.D. Ponferradina',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Borja Bastón', minuto: "57'", equipo: 'visitante', codigo: 'borja-gonzalez-tomas' },
                { jugador: 'Derik Lacerda', minuto: "90+3'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 17,
          fecha: '26 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Mirandés',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Borja Bastón', minuto: "22'", equipo: 'local', codigo: 'borja-gonzalez-tomas' },
              ],
            },
          ],
        },
        {
          numero: 18,
          fecha: '30 NOV',
          partidos: [
            {
              local: 'C.D. Tenerife',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'David Costas', minuto: "52'", equipo: 'visitante', codigo: 'david-costas-cordal' },
              ],
            },
          ],
        },
        {
          numero: 19,
          fecha: '6 DIC',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'U.D. Las Palmas',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [],
            },
          ],
        },
        {
          numero: 20,
          fecha: '11 DIC',
          partidos: [
            {
              local: 'S.D. Eibar',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Peru Nolaskoain', minuto: "69'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 21,
          fecha: '17 DIC',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Sporting de Gijón',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Borja Bastón', minuto: "74'", equipo: 'local', codigo: 'borja-gonzalez-tomas', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 22,
          fecha: '7 ENE',
          partidos: [
            {
              local: 'F.C. Andorra',
              visitante: 'Real Oviedo',
              golesLocal: 3,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Christos Albanis', minuto: "19'", equipo: 'local' },
                { jugador: 'Christos Albanis', minuto: "45+1'", equipo: 'local' },
                { jugador: 'Dani Calvo', minuto: "75'", equipo: 'visitante', codigo: 'daniel-pedro-calvo-san-roman' },
                { jugador: 'Sinan Bakış', minuto: "90+4'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 23,
          fecha: '13 ENE',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Deportivo Alavés',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Rodri Tarín', minuto: "79'", equipo: 'local', codigo: 'rodrigo-tarin-higon' },
              ],
            },
          ],
        },
        {
          numero: 24,
          fecha: '22 ENE',
          partidos: [
            {
              local: 'S.D. Huesca',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Koba Leïn', minuto: "39'", equipo: 'visitante', codigo: 'koba-lein-koindredi', tipo: 'penalti' },
                { jugador: 'Jorge Pulido', minuto: "42'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 25,
          fecha: '28 ENE',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Villarreal C.F. B',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Fer Niño', minuto: "8'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 26,
          fecha: '3 FEB',
          partidos: [
            {
              local: 'Málaga C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Manu Vallejo', minuto: "58'", equipo: 'visitante', codigo: 'manuel-javier-vallejo-galvan' },
              ],
            },
          ],
        },
        {
          numero: 27,
          fecha: '12 FEB',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Burgos C.F.',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Miguel Atienza', minuto: "51'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 28,
          fecha: '17 FEB',
          partidos: [
            {
              local: 'F.C. Cartagena',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Iván Martos', minuto: "9'", equipo: 'local' },
                { jugador: 'Damián Musto', minuto: "38'", equipo: 'local' },
                { jugador: 'Leo Sequeira', minuto: "80'", equipo: 'visitante', codigo: 'leonardo-exequiel-sequeira' },
              ],
            },
          ],
        },
        {
          numero: 29,
          fecha: '26 FEB',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Albacete Balompié',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Jimmy', minuto: "29'", equipo: 'local', codigo: 'jaime-suarez-juesas' },
                { jugador: 'Álvaro Rodríguez', minuto: "65'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 30,
          fecha: '4 MAR',
          partidos: [
            {
              local: 'C.D. Mirandés',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Raúl García de Haro', minuto: "45'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 31,
          fecha: '10 MAR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Tenerife',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [],
            },
          ],
        },
        {
          numero: 32,
          fecha: '18 MAR',
          partidos: [
            {
              local: 'C.D. Leganés',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Luismi', minuto: "76'", equipo: 'visitante', codigo: 'luis-miguel-sanchez-benitez' },
              ],
            },
          ],
        },
        {
          numero: 33,
          fecha: '26 MAR',
          partidos: [
            {
              local: 'Granada C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Ricard Sánchez', minuto: "89'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 34,
          fecha: '1 ABR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'S.D. Eibar',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Yanis Rahmani', minuto: "56'", equipo: 'visitante' },
                { jugador: 'Sergi Enrich', minuto: "59'", equipo: 'local', codigo: 'sergi-enrich-ametller' },
              ],
            },
          ],
        },
        {
          numero: 35,
          fecha: '9 ABR',
          partidos: [
            {
              local: 'U.D. Las Palmas',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Borja Sánchez', minuto: "72'", equipo: 'visitante', codigo: 'borja-sanchez-laborde' },
              ],
            },
          ],
        },
        {
          numero: 36,
          fecha: '15 ABR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Lugo',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Sergi Enrich', minuto: "6'", equipo: 'local', codigo: 'sergi-enrich-ametller' },
                { jugador: 'Xavi Torres', minuto: "33'", equipo: 'visitante', tipo: 'penalti' },
                { jugador: 'Manu Vallejo', minuto: "63'", equipo: 'local', codigo: 'manuel-javier-vallejo-galvan' },
              ],
            },
          ],
        },
        {
          numero: 37,
          fecha: '22 ABR',
          partidos: [
            {
              local: 'U.D. Ibiza',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Sergi Enrich', minuto: "17'", equipo: 'visitante', codigo: 'sergi-enrich-ametller' },
                { jugador: 'Fausto Grillo', minuto: "32'", equipo: 'local' },
                { jugador: 'Sergi Enrich', minuto: "55'", equipo: 'visitante', codigo: 'sergi-enrich-ametller' },
              ],
            },
          ],
        },
        {
          numero: 38,
          fecha: '30 ABR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'S.D. Ponferradina',
              golesLocal: 3,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'José Naranjo', minuto: "11'", equipo: 'visitante', tipo: 'penalti' },
                { jugador: 'Abel Bretones', minuto: "31'", equipo: 'visitante', tipo: 'propia' },
                { jugador: 'Viti', minuto: "49'", equipo: 'local', codigo: 'victor-alvarez-rozada' },
                { jugador: 'Manu Vallejo', minuto: "59'", equipo: 'local', codigo: 'manuel-javier-vallejo-galvan', tipo: 'penalti' },
                { jugador: 'Manu Vallejo', minuto: "64'", equipo: 'local', codigo: 'manuel-javier-vallejo-galvan' },
              ],
            },
          ],
        },
        {
          numero: 39,
          fecha: '7 MAY',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Zaragoza',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Viti', minuto: "38'", equipo: 'local', codigo: 'victor-alvarez-rozada' },
                { jugador: 'Sergio Bermejo', minuto: "57'", equipo: 'visitante' },
                { jugador: 'Masca', minuto: "90+2'", equipo: 'local', codigo: 'francisco-fumaca-mascarenhas-costa-pessoa' },
              ],
            },
          ],
        },
        {
          numero: 40,
          fecha: '13 MAY',
          partidos: [
            {
              local: 'Real Sporting de Gijón',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Sergi Enrich', minuto: "45'", equipo: 'visitante', codigo: 'sergi-enrich-ametller' },
                { jugador: 'Uroš Đurđević', minuto: "51'", equipo: 'local', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 41,
          fecha: '21 MAY',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Racing de Santander',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Dani Calvo', minuto: "21'", equipo: 'local', codigo: 'daniel-pedro-calvo-san-roman' },
              ],
            },
          ],
        },
        {
          numero: 42,
          fecha: '27 MAY',
          partidos: [
            {
              local: 'Levante U.D.',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Sergio Postigo', minuto: "59'", equipo: 'visitante', tipo: 'propia' },
                { jugador: 'Jorge de Frutos', minuto: "65'", equipo: 'local' },
                { jugador: 'Wesley Moraes', minuto: "90+4'", equipo: 'local' },
              ],
            },
          ],
        },
      ],
    },
    '2021-22': {
      jornadas: [
        {
          numero: 1,
          fecha: '15 AGO',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Lugo',
              golesLocal: 2,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Viti', minuto: "30'", equipo: 'local', codigo: 'victor-alvarez-rozada' },
                { jugador: 'Obeng', minuto: "33'", equipo: 'local', codigo: 'samuel-obeng-gyabaa' },
                { jugador: 'José Ángel Carrillo', minuto: "78'", equipo: 'visitante' },
                { jugador: 'Joselu Moreno', minuto: "89'", equipo: 'visitante', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 2,
          fecha: '20 AGO',
          partidos: [
            {
              local: 'U.D. Almería',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'José Carlos Lazo', minuto: "5'", equipo: 'local' },
                { jugador: 'Obeng', minuto: "15'", equipo: 'visitante', codigo: 'samuel-obeng-gyabaa' },
                { jugador: 'Lucas Robertone', minuto: "45+2'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 3,
          fecha: '28 AGO',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Tenerife',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [],
            },
          ],
        },
        {
          numero: 4,
          fecha: '6 SEP',
          partidos: [
            {
              local: 'S.D. Huesca',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Borja Bastón', minuto: "12'", equipo: 'visitante', codigo: 'borja-gonzalez-tomas' },
                { jugador: 'Dani Escriche', minuto: "63'", equipo: 'local' },
                { jugador: 'Obeng', minuto: "80'", equipo: 'visitante', codigo: 'samuel-obeng-gyabaa' },
              ],
            },
          ],
        },
        {
          numero: 5,
          fecha: '12 SEP',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'F.C. Cartagena',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Borja Bastón', minuto: "45+3'", equipo: 'local', codigo: 'borja-gonzalez-tomas', tipo: 'penalti' },
                { jugador: 'David Andújar', minuto: "57'", equipo: 'local', tipo: 'propia' },
              ],
            },
          ],
        },
        {
          numero: 6,
          fecha: '18 SEP',
          partidos: [
            {
              local: 'U.D. Ibiza',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Javi Lara', minuto: "36'", equipo: 'local' },
                { jugador: 'Brugman', minuto: "72'", equipo: 'visitante', codigo: 'gaston-brugman-duarte' },
              ],
            },
          ],
        },
        {
          numero: 7,
          fecha: '26 SEP',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Girona F.C.',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [],
            },
          ],
        },
        {
          numero: 8,
          fecha: '2 OCT',
          partidos: [
            {
              local: 'Real Zaragoza',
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
          fecha: '9 OCT',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Sporting de Gijón',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Lucas', minuto: "29'", equipo: 'local', codigo: 'lucas-ahijado-quintana' },
                { jugador: 'Uroš Đurđević', minuto: "83'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 10,
          fecha: '17 OCT',
          partidos: [
            {
              local: 'Real Sociedad B',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Jon Olasagasti', minuto: "56'", equipo: 'local' },
                { jugador: 'Borja Bastón', minuto: "64'", equipo: 'visitante', codigo: 'borja-gonzalez-tomas' },
              ],
            },
          ],
        },
        {
          numero: 11,
          fecha: '21 OCT',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Burgos C.F.',
              golesLocal: 1,
              golesVisitante: 3,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Guillermo Fernández', minuto: "30'", equipo: 'visitante' },
                { jugador: 'Borja Bastón', minuto: "57'", equipo: 'local', codigo: 'borja-gonzalez-tomas', tipo: 'penalti' },
                { jugador: 'Guillermo Fernández', minuto: "65'", equipo: 'visitante' },
                { jugador: 'Claudio Medina', minuto: "85'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 12,
          fecha: '24 OCT',
          partidos: [
            {
              local: 'S.D. Ponferradina',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Obeng', minuto: "13'", equipo: 'visitante', codigo: 'samuel-obeng-gyabaa' },
                { jugador: 'José Antonio Ríos Reina', minuto: "56'", equipo: 'local' },
                { jugador: 'Borja Bastón', minuto: "81'", equipo: 'visitante', codigo: 'borja-gonzalez-tomas' },
              ],
            },
          ],
        },
        {
          numero: 13,
          fecha: '31 OCT',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Málaga C.F.',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Borja Bastón', minuto: "20'", equipo: 'local', codigo: 'borja-gonzalez-tomas' },
                { jugador: 'Genaro Rodríguez', minuto: "74'", equipo: 'visitante' },
                { jugador: 'Borja Bastón', minuto: "90'", equipo: 'local', codigo: 'borja-gonzalez-tomas' },
              ],
            },
          ],
        },
        {
          numero: 14,
          fecha: '3 NOV',
          partidos: [
            {
              local: 'S.D. Eibar',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Xabier Etxeita', minuto: "90+4'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 15,
          fecha: '6 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'U.D. Las Palmas',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Borja Bastón', minuto: "21'", equipo: 'local', codigo: 'borja-gonzalez-tomas', tipo: 'penalti' },
                { jugador: 'Kirian Rodríguez', minuto: "72'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 16,
          fecha: '14 NOV',
          partidos: [
            {
              local: 'C.D. Leganés',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [],
            },
          ],
        },
        {
          numero: 17,
          fecha: '20 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'S.D. Amorebieta',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Viti', minuto: "25'", equipo: 'local', codigo: 'victor-alvarez-rozada' },
                { jugador: 'Borja Sánchez', minuto: "31'", equipo: 'local', codigo: 'borja-sanchez-laborde' },
              ],
            },
          ],
        },
        {
          numero: 18,
          fecha: '26 NOV',
          partidos: [
            {
              local: 'C.D. Mirandés',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Sergio Camello', minuto: "53'", equipo: 'local' },
                { jugador: 'Matheus Aiás', minuto: "61'", equipo: 'visitante', codigo: 'matheus-aias-barrozo-rodrigues' },
              ],
            },
          ],
        },
        {
          numero: 19,
          fecha: '5 DIC',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'A.D. Alcorcón',
              golesLocal: 3,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Brugman', minuto: "47'", equipo: 'local', codigo: 'gaston-brugman-duarte' },
                { jugador: 'Borja Bastón', minuto: "65'", equipo: 'local', codigo: 'borja-gonzalez-tomas' },
                { jugador: 'Borja Bastón', minuto: "68'", equipo: 'local', codigo: 'borja-gonzalez-tomas' },
                { jugador: 'Raúl Asencio', minuto: "90+1'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 20,
          fecha: '12 DIC',
          partidos: [
            {
              local: 'Real Valladolid',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Shon Weissman', minuto: "7'", equipo: 'local' },
                { jugador: 'Borja Bastón', minuto: "29'", equipo: 'visitante', codigo: 'borja-gonzalez-tomas' },
                { jugador: 'Nacho Martínez', minuto: "45+1'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 21,
          fecha: '19 DIC',
          partidos: [
            {
              local: 'C.F. Fuenlabrada',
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
          fecha: '31 DIC',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'S.D. Ponferradina',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Borja Sánchez', minuto: "62'", equipo: 'local', codigo: 'borja-sanchez-laborde' },
                { jugador: 'Pombo', minuto: "75'", equipo: 'local', codigo: 'jorge-marcos-pombo-escobar', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 23,
          fecha: '10 ENE',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'S.D. Eibar',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'David Costas', minuto: "19'", equipo: 'local', codigo: 'david-costas-cordal' },
                { jugador: 'Álvaro Tejero', minuto: "87'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 24,
          fecha: '21 ENE',
          partidos: [
            {
              local: 'C.D. Tenerife',
              visitante: 'Real Oviedo',
              golesLocal: 4,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Víctor Mollejo', minuto: "6'", equipo: 'local' },
                { jugador: 'Elady Zorrilla', minuto: "14'", equipo: 'local' },
                { jugador: 'Míchel Herrero', minuto: "79'", equipo: 'local' },
                { jugador: 'Rubén Díez', minuto: "88'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 25,
          fecha: '29 ENE',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'U.D. Almería',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Borja Bastón', minuto: "24'", equipo: 'local', codigo: 'borja-gonzalez-tomas' },
                { jugador: 'Srđan Babić', minuto: "67'", equipo: 'local', tipo: 'propia' },
              ],
            },
          ],
        },
        {
          numero: 26,
          fecha: '6 FEB',
          partidos: [
            {
              local: 'S.D. Amorebieta',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Borja Bastón', minuto: "4'", equipo: 'visitante', codigo: 'borja-gonzalez-tomas' },
                { jugador: 'Gorka Guruzeta', minuto: "9'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 27,
          fecha: '13 FEB',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'S.D. Huesca',
              golesLocal: 3,
              golesVisitante: 3,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Borja Bastón', minuto: "4'", equipo: 'local', codigo: 'borja-gonzalez-tomas' },
                { jugador: 'Obeng', minuto: "23'", equipo: 'local', codigo: 'samuel-obeng-gyabaa' },
                { jugador: 'Carlos Isaac', minuto: "28'", equipo: 'local', codigo: 'carlos-isaac-munoz-obejero' },
                { jugador: 'Darío Poveda', minuto: "36'", equipo: 'visitante' },
                { jugador: 'Jaime Seoane', minuto: "57'", equipo: 'visitante' },
                { jugador: 'Ignasi Miquel', minuto: "73'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 28,
          fecha: '20 FEB',
          partidos: [
            {
              local: 'Burgos C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Borja Bastón', minuto: "60'", equipo: 'visitante', codigo: 'borja-gonzalez-tomas', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 29,
          fecha: '26 FEB',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Sociedad B',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Germán Valera', minuto: "87'", equipo: 'visitante', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 30,
          fecha: '6 MAR',
          partidos: [
            {
              local: 'Girona F.C.',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Álex Baena', minuto: "9'", equipo: 'local' },
                { jugador: 'Cristhian Stuani', minuto: "71'", equipo: 'local' },
                { jugador: 'Borja Sánchez', minuto: "73'", equipo: 'visitante', codigo: 'borja-sanchez-laborde' },
              ],
            },
          ],
        },
        {
          numero: 31,
          fecha: '13 MAR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Valladolid',
              golesLocal: 3,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Javi Mier', minuto: "54'", equipo: 'local', codigo: 'javier-mier-martinez' },
                { jugador: 'Borja Bastón', minuto: "58'", equipo: 'local', codigo: 'borja-gonzalez-tomas' },
                { jugador: 'Joni Montiel', minuto: "90+2'", equipo: 'local', codigo: 'jonathan-montiel-caballero' },
              ],
            },
          ],
        },
        {
          numero: 32,
          fecha: '19 MAR',
          partidos: [
            {
              local: 'C.D. Lugo',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Alberto Rodríguez', minuto: "56'", equipo: 'local' },
                { jugador: 'Borja Bastón', minuto: "90+2'", equipo: 'visitante', codigo: 'borja-gonzalez-tomas', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 33,
          fecha: '26 MAR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.F. Fuenlabrada',
              golesLocal: 3,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Dani Calvo', minuto: "44'", equipo: 'local', codigo: 'daniel-pedro-calvo-san-roman' },
                { jugador: 'Obeng', minuto: "50'", equipo: 'local', codigo: 'samuel-obeng-gyabaa' },
                { jugador: 'Javi Mier', minuto: "69'", equipo: 'local', codigo: 'javier-mier-martinez' },
              ],
            },
          ],
        },
        {
          numero: 34,
          fecha: '3 ABR',
          partidos: [
            {
              local: 'F.C. Cartagena',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Luismi', minuto: "8'", equipo: 'visitante', codigo: 'luis-miguel-sanchez-benitez' },
                { jugador: 'Rubén Castro', minuto: "41'", equipo: 'local', tipo: 'penalti' },
                { jugador: 'Joni Montiel', minuto: "70'", equipo: 'visitante', codigo: 'jonathan-montiel-caballero' },
              ],
            },
          ],
        },
        {
          numero: 35,
          fecha: '10 ABR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Leganés',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Borja Bastón', minuto: "54'", equipo: 'local', codigo: 'borja-gonzalez-tomas' },
              ],
            },
          ],
        },
        {
          numero: 36,
          fecha: '16 ABR',
          partidos: [
            {
              local: 'Real Sporting de Gijón',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Juan Berrocal', minuto: "78'", equipo: 'visitante', tipo: 'propia' },
              ],
            },
          ],
        },
        {
          numero: 37,
          fecha: '24 ABR',
          partidos: [
            {
              local: 'A.D. Alcorcón',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Óscar Rivas', minuto: "64'", equipo: 'local' },
                { jugador: 'Matheus Aiás', minuto: "82'", equipo: 'visitante', codigo: 'matheus-aias-barrozo-rodrigues' },
                { jugador: 'Hugo Rama', minuto: "90'", equipo: 'visitante', codigo: 'hugo-jose-rama-calvino' },
              ],
            },
          ],
        },
        {
          numero: 38,
          fecha: '30 ABR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Mirandés',
              golesLocal: 3,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Obeng', minuto: "14'", equipo: 'local', codigo: 'samuel-obeng-gyabaa' },
                { jugador: 'Borja Bastón', minuto: "57'", equipo: 'local', codigo: 'borja-gonzalez-tomas', tipo: 'penalti' },
                { jugador: 'Joni Montiel', minuto: "77'", equipo: 'local', codigo: 'jonathan-montiel-caballero' },
              ],
            },
          ],
        },
        {
          numero: 39,
          fecha: '7 MAY',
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
          numero: 40,
          fecha: '16 MAY',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Zaragoza',
              golesLocal: 3,
              golesVisitante: 3,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Borja Bastón', minuto: "14'", equipo: 'local', codigo: 'borja-gonzalez-tomas', tipo: 'penalti' },
                { jugador: 'Sergio Bermejo', minuto: "17'", equipo: 'visitante' },
                { jugador: 'Jair Amador', minuto: "20'", equipo: 'visitante' },
                { jugador: 'Obeng', minuto: "26'", equipo: 'local', codigo: 'samuel-obeng-gyabaa' },
                { jugador: 'Sergio Bermejo', minuto: "33'", equipo: 'visitante' },
                { jugador: 'Brugman', minuto: "48'", equipo: 'local', codigo: 'gaston-brugman-duarte' },
              ],
            },
          ],
        },
        {
          numero: 41,
          fecha: '21 MAY',
          partidos: [
            {
              local: 'U.D. Las Palmas',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Borja Sánchez', minuto: "7'", equipo: 'visitante', codigo: 'borja-sanchez-laborde' },
                { jugador: 'Alberto Moleiro', minuto: "26'", equipo: 'local' },
                { jugador: 'Jonathan Viera', minuto: "62'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 42,
          fecha: '29 MAY',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'U.D. Ibiza',
              golesLocal: 3,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Borja Sánchez', minuto: "18'", equipo: 'local', codigo: 'borja-sanchez-laborde' },
                { jugador: 'Alejandro Claverías', minuto: "52'", equipo: 'visitante' },
                { jugador: 'Borja Bastón', minuto: "57'", equipo: 'local', codigo: 'borja-gonzalez-tomas' },
                { jugador: 'Davo', minuto: "70'", equipo: 'visitante' },
                { jugador: 'Borja Bastón', minuto: "90+5'", equipo: 'local', codigo: 'borja-gonzalez-tomas', tipo: 'penalti' },
              ],
            },
          ],
        },
      ],
    },
    '2020-21': {
      jornadas: [
        {
          numero: 1,
          fecha: '13 SEP',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'F.C. Cartagena',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [],
            },
          ],
        },
        {
          numero: 2,
          fecha: '19 SEP',
          partidos: [
            {
              local: 'C.D. Mirandés',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Iván Martín', minuto: "57'", equipo: 'local' },
                { jugador: 'Sangalli', minuto: "90+1'", equipo: 'visitante', codigo: 'marco-sangalli-fuentes' },
              ],
            },
          ],
        },
        {
          numero: 3,
          fecha: '27 SEP',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'R.C.D. Espanyol',
              golesLocal: 0,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Raúl de Tomás', minuto: "64'", equipo: 'visitante', tipo: 'penalti' },
                { jugador: 'Raúl de Tomás', minuto: "68'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 4,
          fecha: '3 OCT',
          partidos: [
            {
              local: 'Albacete Balompié',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Arribas', minuto: "10'", equipo: 'visitante', codigo: 'alejandro-arribas-garrido' },
                { jugador: 'Pape Diamanka', minuto: "55'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 5,
          fecha: '11 OCT',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Sporting de Gijón',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Tejera', minuto: "37'", equipo: 'local', codigo: 'sergio-tejera-rodriguez', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 6,
          fecha: '18 OCT',
          partidos: [
            {
              local: 'Girona F.C.',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Monchu', minuto: "66'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 7,
          fecha: '22 OCT',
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
          numero: 8,
          fecha: '25 OCT',
          partidos: [
            {
              local: 'C.D. Leganés',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Gaku Shibasaki', minuto: "61'", equipo: 'local' },
                { jugador: 'Borja Bastón', minuto: "86'", equipo: 'local' },
                { jugador: 'Obeng', minuto: "90+3'", equipo: 'visitante', codigo: 'samuel-obeng-gyabaa' },
              ],
            },
          ],
        },
        {
          numero: 9,
          fecha: '28 OCT',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'U.D. Logroñés',
              golesLocal: 2,
              golesVisitante: 3,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Pablo Bobadilla', minuto: "5'", equipo: 'local', tipo: 'propia' },
                { jugador: 'Leo Ruiz', minuto: "47'", equipo: 'visitante' },
                { jugador: 'Leo Ruiz', minuto: "50'", equipo: 'visitante' },
                { jugador: 'Obeng', minuto: "57'", equipo: 'local', codigo: 'samuel-obeng-gyabaa' },
                { jugador: 'Roni', minuto: "71'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 10,
          fecha: '31 OCT',
          partidos: [
            {
              local: 'U.D. Las Palmas',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Nahuel', minuto: "19'", equipo: 'visitante', codigo: 'matias-nahuel-leiva-esquivel' },
                { jugador: 'Nahuel', minuto: "21'", equipo: 'visitante', codigo: 'matias-nahuel-leiva-esquivel' },
                { jugador: 'Álex Suárez', minuto: "88'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 11,
          fecha: '8 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Castellón',
              golesLocal: 4,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Sangalli', minuto: "10'", equipo: 'local', codigo: 'marco-sangalli-fuentes' },
                { jugador: 'Borja Sánchez', minuto: "46'", equipo: 'local', codigo: 'borja-sanchez-laborde' },
                { jugador: 'Edgar', minuto: "53'", equipo: 'local', codigo: 'edgar-gonzalez-estrada' },
                { jugador: 'Edgar', minuto: "84'", equipo: 'local', codigo: 'edgar-gonzalez-estrada' },
              ],
            },
          ],
        },
        {
          numero: 12,
          fecha: '13 NOV',
          partidos: [
            {
              local: 'Real Zaragoza',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Christian Fernández', minuto: "26'", equipo: 'local', tipo: 'propia' },
                { jugador: 'Borja Sánchez', minuto: "44'", equipo: 'visitante', codigo: 'borja-sanchez-laborde' },
                { jugador: 'Blanco Leschuk', minuto: "49'", equipo: 'visitante', codigo: 'gustavo-ezequiel-blanco-leschuk' },
              ],
            },
          ],
        },
        {
          numero: 13,
          fecha: '21 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.F. Fuenlabrada',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Nahuel', minuto: "42'", equipo: 'local', codigo: 'matias-nahuel-leiva-esquivel' },
                { jugador: 'Aboubakary Kanté', minuto: "54'", equipo: 'visitante', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 14,
          fecha: '24 NOV',
          partidos: [
            {
              local: 'C.D. Lugo',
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
          fecha: '30 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'U.D. Almería',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'José Corpas', minuto: "26'", equipo: 'visitante', tipo: 'penalti' },
                { jugador: 'Blanco Leschuk', minuto: "65'", equipo: 'local', codigo: 'gustavo-ezequiel-blanco-leschuk' },
                { jugador: 'José Corpas', minuto: "79'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 16,
          fecha: '3 DIC',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'A.D. Alcorcón',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Hugo Fraile', minuto: "88'", equipo: 'visitante', tipo: 'penalti' },
                { jugador: 'Sangalli', minuto: "90+1'", equipo: 'local', codigo: 'marco-sangalli-fuentes' },
              ],
            },
          ],
        },
        {
          numero: 17,
          fecha: '6 DIC',
          partidos: [
            {
              local: 'C.E. Sabadell',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Sangalli', minuto: "65'", equipo: 'visitante', codigo: 'marco-sangalli-fuentes' },
              ],
            },
          ],
        },
        {
          numero: 18,
          fecha: '11 DIC',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Tenerife',
              golesLocal: 4,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Blanco Leschuk', minuto: "4'", equipo: 'local', codigo: 'gustavo-ezequiel-blanco-leschuk' },
                { jugador: 'Blanco Leschuk', minuto: "8'", equipo: 'local', codigo: 'gustavo-ezequiel-blanco-leschuk' },
                { jugador: 'Álex Bermejo', minuto: "16'", equipo: 'visitante' },
                { jugador: 'Carlos Ruiz', minuto: "64'", equipo: 'visitante' },
                { jugador: 'Rodri Ríos', minuto: "66'", equipo: 'local', codigo: 'rodrigo-rios-lozano' },
                { jugador: 'Borja Sánchez', minuto: "79'", equipo: 'local', codigo: 'borja-sanchez-laborde' },
              ],
            },
          ],
        },
        {
          numero: 19,
          fecha: '18 DIC',
          partidos: [
            {
              local: 'S.D. Ponferradina',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Yuri', minuto: "15'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 20,
          fecha: '3 ENE',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'R.C.D. Mallorca',
              golesLocal: 2,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Lago Junior', minuto: "15'", equipo: 'visitante' },
                { jugador: 'Joan Sastre', minuto: "20'", equipo: 'visitante' },
                { jugador: 'Javi Mier', minuto: "44'", equipo: 'local', codigo: 'javier-mier-martinez' },
                { jugador: 'Arribas', minuto: "68'", equipo: 'local', codigo: 'alejandro-arribas-garrido' },
              ],
            },
          ],
        },
        {
          numero: 21,
          fecha: '9 ENE',
          partidos: [
            {
              local: 'Málaga C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Yanis Rahmani', minuto: "13'", equipo: 'local' },
                { jugador: 'Nahuel', minuto: "51'", equipo: 'visitante', codigo: 'matias-nahuel-leiva-esquivel' },
              ],
            },
          ],
        },
        {
          numero: 22,
          fecha: '24 ENE',
          partidos: [
            {
              local: 'U.D. Logroñés',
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
          fecha: '30 ENE',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Albacete Balompié',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Roman Zozulya', minuto: "58'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 24,
          fecha: '6 FEB',
          partidos: [
            {
              local: 'F.C. Cartagena',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Rubén Castro', minuto: "33'", equipo: 'local' },
                { jugador: 'Berto Cayarga', minuto: "71'", equipo: 'local' },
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
              visitante: 'C.D. Lugo',
              golesLocal: 3,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'José Luis Rodríguez', minuto: "13'", equipo: 'visitante' },
                { jugador: 'Tejera', minuto: "28'", equipo: 'local', codigo: 'sergio-tejera-rodriguez', tipo: 'penalti' },
                { jugador: 'Bolaño', minuto: "63'", equipo: 'local', codigo: 'christian-fernandez-salas' },
                { jugador: 'Juanjo Nieto', minuto: "88'", equipo: 'local', codigo: 'juan-jose-nieto-zarzoso' },
              ],
            },
          ],
        },
        {
          numero: 26,
          fecha: '22 FEB',
          partidos: [
            {
              local: 'C.F. Fuenlabrada',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Sangalli', minuto: "15'", equipo: 'visitante', codigo: 'marco-sangalli-fuentes' },
                { jugador: 'Adrián Diéguez', minuto: "70'", equipo: 'local' },
                { jugador: 'Rubén Pulido', minuto: "87'", equipo: 'visitante', tipo: 'propia' },
                { jugador: 'Borja Garcés', minuto: "88'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 27,
          fecha: '28 FEB',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Zaragoza',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Rodri Ríos', minuto: "53'", equipo: 'local', codigo: 'rodrigo-rios-lozano' },
              ],
            },
          ],
        },
        {
          numero: 28,
          fecha: '5 MAR',
          partidos: [
            {
              local: 'R.C.D. Espanyol',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Óscar Melendo', minuto: "9'", equipo: 'local' },
                { jugador: 'Nahuel', minuto: "67'", equipo: 'visitante', codigo: 'matias-nahuel-leiva-esquivel' },
              ],
            },
          ],
        },
        {
          numero: 29,
          fecha: '14 MAR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Leganés',
              golesLocal: 1,
              golesVisitante: 3,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Javi Hernández', minuto: "12'", equipo: 'visitante' },
                { jugador: 'Javi Hernández', minuto: "48'", equipo: 'visitante' },
                { jugador: 'Tejera', minuto: "53'", equipo: 'local', codigo: 'sergio-tejera-rodriguez', tipo: 'penalti' },
                { jugador: 'Kevin Bua', minuto: "90+5'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 30,
          fecha: '20 MAR',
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
          numero: 31,
          fecha: '27 MAR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'S.D. Ponferradina',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Sergio Aguza', minuto: "2'", equipo: 'visitante' },
                { jugador: 'Edgar', minuto: "40'", equipo: 'local', codigo: 'edgar-gonzalez-estrada' },
              ],
            },
          ],
        },
        {
          numero: 32,
          fecha: '30 MAR',
          partidos: [
            {
              local: 'A.D. Alcorcón',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Kelechi Nwakali', minuto: "1'", equipo: 'local' },
                { jugador: 'Blanco Leschuk', minuto: "84'", equipo: 'visitante', codigo: 'gustavo-ezequiel-blanco-leschuk' },
              ],
            },
          ],
        },
        {
          numero: 33,
          fecha: '3 ABR',
          partidos: [
            {
              local: 'C.D. Castellón',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Alejandro Arribas', minuto: "66'", equipo: 'local', tipo: 'propia' },
              ],
            },
          ],
        },
        {
          numero: 34,
          fecha: '10 ABR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'U.D. Las Palmas',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [],
            },
          ],
        },
        {
          numero: 35,
          fecha: '17 ABR',
          partidos: [
            {
              local: 'Real Sporting de Gijón',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Johannesson', minuto: "6'", equipo: 'visitante', codigo: 'diego-johannesson-pando' },
              ],
            },
          ],
        },
        {
          numero: 36,
          fecha: '25 ABR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Girona F.C.',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Yoel Bárcenas', minuto: "63'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 37,
          fecha: '1 MAY',
          partidos: [
            {
              local: 'U.D. Almería',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Umar Sadiq', minuto: "22'", equipo: 'local', tipo: 'penalti' },
                { jugador: 'Umar Sadiq', minuto: "30'", equipo: 'local' },
                { jugador: 'Obeng', minuto: "54'", equipo: 'visitante', codigo: 'samuel-obeng-gyabaa' },
                { jugador: 'Grippo', minuto: "83'", equipo: 'visitante', codigo: 'simone-damiano-grippo' },
              ],
            },
          ],
        },
        {
          numero: 38,
          fecha: '9 MAY',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.E. Sabadell',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Rodri Ríos', minuto: "16'", equipo: 'local', codigo: 'rodrigo-rios-lozano' },
                { jugador: 'Óscar Rubio', minuto: "38'", equipo: 'visitante' },
                { jugador: 'Nahuel', minuto: "39'", equipo: 'local', codigo: 'matias-nahuel-leiva-esquivel' },
              ],
            },
          ],
        },
        {
          numero: 39,
          fecha: '17 MAY',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Málaga C.F.',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Lucas', minuto: "61'", equipo: 'local', codigo: 'lucas-ahijado-quintana' },
              ],
            },
          ],
        },
        {
          numero: 40,
          fecha: '20 MAY',
          partidos: [
            {
              local: 'Rayo Vallecano',
              visitante: 'Real Oviedo',
              golesLocal: 4,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Santi Comesaña', minuto: "8'", equipo: 'local' },
                { jugador: 'Blanco Leschuk', minuto: "27'", equipo: 'visitante', codigo: 'gustavo-ezequiel-blanco-leschuk' },
                { jugador: 'Isi Palazón', minuto: "38'", equipo: 'local' },
                { jugador: 'Yacine Qasmi', minuto: "45+2'", equipo: 'local', tipo: 'penalti' },
                { jugador: 'Lucas Ahijado', minuto: "70'", equipo: 'local', tipo: 'propia' },
              ],
            },
          ],
        },
        {
          numero: 41,
          fecha: '24 MAY',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Mirandés',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Tejera', minuto: "4'", equipo: 'local', codigo: 'sergio-tejera-rodriguez' },
                { jugador: 'Naïs Djouahra', minuto: "54'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 42,
          fecha: '29 MAY',
          partidos: [
            {
              local: 'C.D. Tenerife',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Borja Sánchez', minuto: "7'", equipo: 'visitante', codigo: 'borja-sanchez-laborde' },
                { jugador: 'Fran Sol', minuto: "51'", equipo: 'local', tipo: 'penalti' },
                { jugador: 'Suso Santana', minuto: "77'", equipo: 'local', tipo: 'penalti' },
                { jugador: 'Blanco Leschuk', minuto: "90+3'", equipo: 'visitante', codigo: 'gustavo-ezequiel-blanco-leschuk' },
              ],
            },
          ],
        },
      ],
    },
    '2019-20': {
      jornadas: [
        {
          numero: 1,
          fecha: '18 AGO',
          partidos: [
            {
              local: 'R.C. Deportivo de La Coruña',
              visitante: 'Real Oviedo',
              golesLocal: 3,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Mamadou Koné', minuto: "20'", equipo: 'local' },
                { jugador: 'Ager Aketxe', minuto: "56'", equipo: 'local' },
                { jugador: 'Michele Somma', minuto: "69'", equipo: 'visitante', tipo: 'propia' },
                { jugador: 'Obeng', minuto: "78'", equipo: 'visitante', codigo: 'samuel-obeng-gyabaa' },
                { jugador: 'Christian Santos', minuto: "88'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 2,
          fecha: '24 AGO',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Lugo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Ortuño', minuto: "5'", equipo: 'local', codigo: 'alfredo-ortuno-martinez' },
                { jugador: 'Cristian Herrera', minuto: "90+1'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 3,
          fecha: '31 AGO',
          partidos: [
            {
              local: 'C.F. Fuenlabrada',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Jeisson Martínez', minuto: "28'", equipo: 'local' },
                { jugador: 'Ortuño', minuto: "42'", equipo: 'visitante', codigo: 'alfredo-ortuno-martinez' },
                { jugador: 'Anderson Cruz', minuto: "89'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 4,
          fecha: '8 SEP',
          partidos: [
            {
              local: 'C.D. Mirandés',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Ortuño', minuto: "10'", equipo: 'visitante', codigo: 'alfredo-ortuno-martinez' },
                { jugador: 'Martín Merquelanz', minuto: "34'", equipo: 'local' },
                { jugador: 'Mario Barco', minuto: "89'", equipo: 'local' },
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
              visitante: 'Elche C.F.',
              golesLocal: 0,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Yacine Qasmi', minuto: "14'", equipo: 'visitante' },
                { jugador: 'Yacine Qasmi', minuto: "52'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 6,
          fecha: '19 SEP',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Extremadura U.D.',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Kike Márquez', minuto: "70'", equipo: 'visitante' },
                { jugador: 'Ortuño', minuto: "85'", equipo: 'local', codigo: 'alfredo-ortuno-martinez' },
              ],
            },
          ],
        },
        {
          numero: 7,
          fecha: '22 SEP',
          partidos: [
            {
              local: 'S.D. Ponferradina',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Ortuño', minuto: "54'", equipo: 'visitante', codigo: 'alfredo-ortuno-martinez' },
                { jugador: 'Yuri de Souza', minuto: "60'", equipo: 'local' },
                { jugador: 'Pablo Valcarce', minuto: "64'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 8,
          fecha: '29 SEP',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Zaragoza',
              golesLocal: 2,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Ortuño', minuto: "1'", equipo: 'local', codigo: 'alfredo-ortuno-martinez' },
                { jugador: 'Luis Suárez', minuto: "37'", equipo: 'visitante', tipo: 'penalti' },
                { jugador: 'Ortuño', minuto: "55'", equipo: 'local', codigo: 'alfredo-ortuno-martinez', tipo: 'penalti' },
                { jugador: 'Luis Suárez', minuto: "66'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 9,
          fecha: '2 OCT',
          partidos: [
            {
              local: 'C.D. Tenerife',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Yoel Bárcenas', minuto: "25'", equipo: 'visitante', codigo: 'edgar-yoel-barcenas-herrera' },
              ],
            },
          ],
        },
        {
          numero: 10,
          fecha: '6 OCT',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Numancia',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Yoel Bárcenas', minuto: "16'", equipo: 'local', codigo: 'edgar-yoel-barcenas-herrera' },
                { jugador: 'Carlos Gutiérrez', minuto: "90+1'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 11,
          fecha: '13 OCT',
          partidos: [
            {
              local: 'Albacete Balompié',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Dani Ojeda', minuto: "32'", equipo: 'local' },
                { jugador: 'Sangalli', minuto: "75'", equipo: 'visitante', codigo: 'marco-sangalli-fuentes' },
                { jugador: 'Borja Sánchez', minuto: "89'", equipo: 'visitante', codigo: 'borja-sanchez-laborde' },
              ],
            },
          ],
        },
        {
          numero: 12,
          fecha: '20 OCT',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Girona F.C.',
              golesLocal: 4,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Ortuño', minuto: "8'", equipo: 'local', codigo: 'alfredo-ortuno-martinez' },
                { jugador: 'Ortuño', minuto: "34'", equipo: 'local', codigo: 'alfredo-ortuno-martinez' },
                { jugador: 'Cristhian Stuani', minuto: "44'", equipo: 'visitante' },
                { jugador: 'Borja Sánchez', minuto: "56'", equipo: 'local', codigo: 'borja-sanchez-laborde' },
                { jugador: 'Marc Gual', minuto: "84'", equipo: 'visitante' },
                { jugador: 'Yoel Bárcenas', minuto: "90+1'", equipo: 'local', codigo: 'edgar-yoel-barcenas-herrera' },
              ],
            },
          ],
        },
        {
          numero: 13,
          fecha: '26 OCT',
          partidos: [
            {
              local: 'Málaga C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Antoñín Cortés', minuto: "54'", equipo: 'local' },
                { jugador: 'Adrián González', minuto: "63'", equipo: 'local', tipo: 'penalti' },
                { jugador: 'Ibra', minuto: "83'", equipo: 'visitante', codigo: 'ibrahima-balde' },
              ],
            },
          ],
        },
        {
          numero: 14,
          fecha: '1 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'U.D. Almería',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [],
            },
          ],
        },
        {
          numero: 15,
          fecha: '9 NOV',
          partidos: [
            {
              local: 'S.D. Huesca',
              visitante: 'Real Oviedo',
              golesLocal: 3,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Dani Raba', minuto: "15'", equipo: 'local' },
                { jugador: 'Mikel Rico', minuto: "19'", equipo: 'local' },
                { jugador: 'Bolaño', minuto: "31'", equipo: 'visitante', codigo: 'christian-fernandez-salas' },
                { jugador: 'Mikel Rico', minuto: "87'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 16,
          fecha: '17 NOV',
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
          fecha: '24 NOV',
          partidos: [
            {
              local: 'U.D. Las Palmas',
              visitante: 'Real Oviedo',
              golesLocal: 3,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Juan José Narváez', minuto: "3'", equipo: 'local' },
                { jugador: 'Jonathan Viera', minuto: "39'", equipo: 'local' },
                { jugador: 'Jonathan Viera', minuto: "76'", equipo: 'local' },
                { jugador: 'Yoel Bárcenas', minuto: "86'", equipo: 'visitante', codigo: 'edgar-yoel-barcenas-herrera' },
              ],
            },
          ],
        },
        {
          numero: 18,
          fecha: '1 DIC',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Rayo Vallecano',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Juanjo Nieto', minuto: "1'", equipo: 'local', codigo: 'juan-jose-nieto-zarzoso' },
                { jugador: 'Adrián Embarba', minuto: "10'", equipo: 'visitante' },
                { jugador: 'Ortuño', minuto: "82'", equipo: 'local', codigo: 'alfredo-ortuno-martinez', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 19,
          fecha: '6 DIC',
          partidos: [
            {
              local: 'A.D. Alcorcón',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 3,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Borja Sánchez', minuto: "13'", equipo: 'visitante', codigo: 'borja-sanchez-laborde' },
                { jugador: 'Yoel Bárcenas', minuto: "15'", equipo: 'visitante', codigo: 'edgar-yoel-barcenas-herrera' },
                { jugador: 'Richard Boateng', minuto: "21'", equipo: 'local' },
                { jugador: 'Yoel Bárcenas', minuto: "74'", equipo: 'visitante', codigo: 'edgar-yoel-barcenas-herrera' },
              ],
            },
          ],
        },
        {
          numero: 20,
          fecha: '15 DIC',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Cádiz C.F.',
              golesLocal: 0,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Álex Fernández', minuto: "32'", equipo: 'visitante' },
                { jugador: 'David Querol', minuto: "67'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 21,
          fecha: '21 DIC',
          partidos: [
            {
              local: 'Racing de Santander',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Juanjo Nieto', minuto: "15'", equipo: 'visitante', codigo: 'juan-jose-nieto-zarzoso' },
                { jugador: 'Jordi Figueras', minuto: "39'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 22,
          fecha: '5 ENE',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Málaga C.F.',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Sangalli', minuto: "26'", equipo: 'local', codigo: 'marco-sangalli-fuentes' },
                { jugador: 'Armando Sadiku', minuto: "67'", equipo: 'visitante', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 23,
          fecha: '16 ENE',
          partidos: [
            {
              local: 'U.D. Almería',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Darwin Núñez', minuto: "62'", equipo: 'local', tipo: 'penalti' },
                { jugador: 'Darwin Núñez', minuto: "73'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 24,
          fecha: '19 ENE',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'S.D. Huesca',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Eugeni Valderrama', minuto: "55'", equipo: 'visitante' },
                { jugador: 'Ibra', minuto: "90+7'", equipo: 'local', codigo: 'ibrahima-balde' },
              ],
            },
          ],
        },
        {
          numero: 25,
          fecha: '26 ENE',
          partidos: [
            {
              local: 'Girona F.C.',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Cristhian Stuani', minuto: "53'", equipo: 'local' },
                { jugador: 'Tejera', minuto: "66'", equipo: 'visitante', codigo: 'sergio-tejera-rodriguez' },
              ],
            },
          ],
        },
        {
          numero: 26,
          fecha: '2 FEB',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Albacete Balompié',
              golesLocal: 3,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Tejera', minuto: "40'", equipo: 'local', codigo: 'sergio-tejera-rodriguez' },
                { jugador: 'Pedro Sánchez', minuto: "45'", equipo: 'visitante', tipo: 'penalti' },
                { jugador: 'Ibra', minuto: "57'", equipo: 'local', codigo: 'ibrahima-balde' },
                { jugador: 'Ibra', minuto: "86'", equipo: 'local', codigo: 'ibrahima-balde' },
              ],
            },
          ],
        },
        {
          numero: 27,
          fecha: '9 FEB',
          partidos: [
            {
              local: 'Rayo Vallecano',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Rodri Ríos', minuto: "27'", equipo: 'visitante', codigo: 'rodrigo-rios-lozano' },
                { jugador: 'Leonardo Ulloa', minuto: "74'", equipo: 'local', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 28,
          fecha: '15 FEB',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'A.D. Alcorcón',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Stoichkov', minuto: "2'", equipo: 'visitante' },
                { jugador: 'Stoichkov', minuto: "38'", equipo: 'visitante', tipo: 'penalti' },
                { jugador: 'Ortuño', minuto: "68'", equipo: 'local', codigo: 'alfredo-ortuno-martinez', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 29,
          fecha: '23 FEB',
          partidos: [
            {
              local: 'C.D. Lugo',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Moctar El Hacen', minuto: "14'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 30,
          fecha: '1 MAR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Tenerife',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Rodri Ríos', minuto: "89'", equipo: 'local', codigo: 'rodrigo-rios-lozano', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 31,
          fecha: '7 MAR',
          partidos: [
            {
              local: 'Extremadura U.D.',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Rodri Ríos', minuto: "16'", equipo: 'visitante', codigo: 'rodrigo-rios-lozano' },
                { jugador: 'Sangalli', minuto: "64'", equipo: 'visitante', codigo: 'marco-sangalli-fuentes' },
                { jugador: 'Emmanuel Lomotey', minuto: "90+2'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 32,
          fecha: '12 JUN',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'S.D. Ponferradina',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [],
            },
          ],
        },
        {
          numero: 33,
          fecha: '17 JUN',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'R.C. Deportivo de La Coruña',
              golesLocal: 2,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Luismi', minuto: "26'", equipo: 'local', codigo: 'luis-miguel-sanchez-benitez' },
                { jugador: 'Yoel Bárcenas', minuto: "45+1'", equipo: 'local', codigo: 'edgar-yoel-barcenas-herrera' },
                { jugador: 'Sabin Merino', minuto: "45+3'", equipo: 'visitante' },
                { jugador: 'Peru Nolaskoain', minuto: "59'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 34,
          fecha: '22 JUN',
          partidos: [
            {
              local: 'Real Sporting de Gijón',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Borja Sánchez', minuto: "70'", equipo: 'visitante', codigo: 'borja-sanchez-laborde' },
              ],
            },
          ],
        },
        {
          numero: 35,
          fecha: '25 JUN',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.F. Fuenlabrada',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [],
            },
          ],
        },
        {
          numero: 36,
          fecha: '28 JUN',
          partidos: [
            {
              local: 'C.D. Numancia',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Higinio Marín', minuto: "23'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 37,
          fecha: '1 JUL',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Mirandés',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Ortuño', minuto: "40'", equipo: 'local', codigo: 'alfredo-ortuno-martinez', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 38,
          fecha: '4 JUL',
          partidos: [
            {
              local: 'Cádiz C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Antony «Choco» Lozano', minuto: "44'", equipo: 'local' },
                { jugador: 'Antony «Choco» Lozano', minuto: "51'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 39,
          fecha: '8 JUL',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'U.D. Las Palmas',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Ortuño', minuto: "36'", equipo: 'local', codigo: 'alfredo-ortuno-martinez' },
                { jugador: 'Sangalli', minuto: "50'", equipo: 'local', codigo: 'marco-sangalli-fuentes' },
                { jugador: 'Rubén Castro', minuto: "68'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 40,
          fecha: '12 JUL',
          partidos: [
            {
              local: 'Real Zaragoza',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 4,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Obeng', minuto: "14'", equipo: 'visitante', codigo: 'samuel-obeng-gyabaa' },
                { jugador: 'Sangalli', minuto: "44'", equipo: 'visitante', codigo: 'marco-sangalli-fuentes' },
                { jugador: 'Yoel Bárcenas', minuto: "79'", equipo: 'visitante', codigo: 'edgar-yoel-barcenas-herrera' },
                { jugador: 'Ortuño', minuto: "90+1'", equipo: 'visitante', codigo: 'alfredo-ortuno-martinez' },
                { jugador: 'Miguel Linares', minuto: "90+4'", equipo: 'local' },
                { jugador: 'Shinji Kagawa', minuto: "90+7'", equipo: 'local', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 41,
          fecha: '17 JUL',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Racing de Santander',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Obeng', minuto: "7'", equipo: 'local', codigo: 'samuel-obeng-gyabaa' },
              ],
            },
          ],
        },
        {
          numero: 42,
          fecha: '20 JUL',
          partidos: [
            {
              local: 'Elche C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Jonathas de Jesús', minuto: "23'", equipo: 'local' },
                { jugador: 'Lolo González', minuto: "40'", equipo: 'visitante', codigo: 'emmanuel-gonzalez-rodriguez' },
                { jugador: 'Pere Milla', minuto: "80'", equipo: 'local' },
              ],
            },
          ],
        },
      ],
    },
    '2018-19': {
      jornadas: [
        {
          numero: 1,
          fecha: '19 AGO',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Extremadura U.D.',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Toché', minuto: "10'", equipo: 'local', codigo: 'jose-verdu-nicolas' },
                { jugador: 'Álex Barrera', minuto: "74'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 2,
          fecha: '25 AGO',
          partidos: [
            {
              local: 'Córdoba C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 4,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Saúl Berjón', minuto: "6'", equipo: 'visitante', codigo: 'saul-berjon-perez' },
                { jugador: 'Yoel Bárcenas', minuto: "33'", equipo: 'visitante', codigo: 'edgar-yoel-barcenas-herrera' },
                { jugador: 'Alejandro Alfaro', minuto: "51'", equipo: 'local' },
                { jugador: 'Saúl Berjón', minuto: "56'", equipo: 'visitante', codigo: 'saul-berjon-perez' },
                { jugador: 'Federico Piovaccari', minuto: "72'", equipo: 'local' },
                { jugador: 'Yoel Bárcenas', minuto: "80'", equipo: 'visitante', codigo: 'edgar-yoel-barcenas-herrera' },
              ],
            },
          ],
        },
        {
          numero: 3,
          fecha: '1 SEP',
          partidos: [
            {
              local: 'Cádiz C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Álex Fernández', minuto: "77'", equipo: 'local', tipo: 'penalti' },
                { jugador: 'Tejera', minuto: "90+4'", equipo: 'visitante', codigo: 'sergio-tejera-rodriguez' },
              ],
            },
          ],
        },
        {
          numero: 4,
          fecha: '8 SEP',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Zaragoza',
              golesLocal: 0,
              golesVisitante: 4,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Álvaro Vázquez', minuto: "15'", equipo: 'visitante' },
                { jugador: 'Diogo Verdasca', minuto: "53'", equipo: 'visitante' },
                { jugador: 'James Igbekeme', minuto: "77'", equipo: 'visitante' },
                { jugador: 'Alberto Soro', minuto: "86'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 5,
          fecha: '16 SEP',
          partidos: [
            {
              local: 'C.D. Lugo',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Joselu', minuto: "6'", equipo: 'visitante', codigo: 'jose-luis-moreno-barroso' },
                { jugador: 'Javi Muñoz', minuto: "55'", equipo: 'visitante', codigo: 'javier-munoz-jimenez' },
              ],
            },
          ],
        },
        {
          numero: 6,
          fecha: '23 SEP',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Elche C.F.',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Manuel Sánchez', minuto: "5'", equipo: 'visitante' },
                { jugador: 'Joselu', minuto: "23'", equipo: 'local', codigo: 'jose-luis-moreno-barroso' },
              ],
            },
          ],
        },
        {
          numero: 7,
          fecha: '30 SEP',
          partidos: [
            {
              local: 'A.D. Alcorcón',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Albert Dorca', minuto: "25'", equipo: 'local' },
                { jugador: 'Juan Muñoz', minuto: "58'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 8,
          fecha: '7 OCT',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Albacete Balompié',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Ramón Folch', minuto: "10'", equipo: 'local', codigo: 'ramon-folch-frigola' },
              ],
            },
          ],
        },
        {
          numero: 9,
          fecha: '14 OCT',
          partidos: [
            {
              local: 'C.F. Rayo Majadahonda',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Luso Delgado', minuto: "90'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 10,
          fecha: '20 OCT',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.A. Osasuna',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Unai García', minuto: "2'", equipo: 'visitante' },
                { jugador: 'Unai García', minuto: "61'", equipo: 'local', tipo: 'propia' },
                { jugador: 'Saúl Berjón', minuto: "90'", equipo: 'local', codigo: 'saul-berjon-perez' },
              ],
            },
          ],
        },
        {
          numero: 11,
          fecha: '28 OCT',
          partidos: [
            {
              local: 'Gimnàstic de Tarragona',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Luis Suárez', minuto: "21'", equipo: 'local' },
                { jugador: 'Ibra', minuto: "64'", equipo: 'visitante', codigo: 'ibrahima-balde' },
                { jugador: 'Raúl Albentosa', minuto: "90+2'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 12,
          fecha: '4 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'R.C.D. Mallorca',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Ibra', minuto: "9'", equipo: 'local', codigo: 'ibrahima-balde' },
                { jugador: 'Lago Junior', minuto: "52'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 13,
          fecha: '10 NOV',
          partidos: [
            {
              local: 'R.C. Deportivo de La Coruña',
              visitante: 'Real Oviedo',
              golesLocal: 4,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Domingos Duarte', minuto: "21'", equipo: 'local' },
                { jugador: 'Quique González', minuto: "65'", equipo: 'local' },
                { jugador: 'Carlos Fernández', minuto: "73'", equipo: 'local' },
                { jugador: 'Quique González', minuto: "75'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 14,
          fecha: '17 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Sporting de Gijón',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Ibra', minuto: "6'", equipo: 'local', codigo: 'ibrahima-balde' },
                { jugador: 'Alanís', minuto: "14'", equipo: 'local', codigo: 'oswaldo-alanis-pantoja' },
                { jugador: 'Carlos Carmona', minuto: "73'", equipo: 'visitante', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 15,
          fecha: '25 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.F. Reus Deportiu',
              golesLocal: 3,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Mossa', minuto: "46'", equipo: 'local', codigo: 'jose-maria-angresola-jimenez' },
                { jugador: 'Yoel Bárcenas', minuto: "51'", equipo: 'local', codigo: 'edgar-yoel-barcenas-herrera' },
                { jugador: 'Joselu', minuto: "67'", equipo: 'local', codigo: 'jose-luis-moreno-barroso' },
              ],
            },
          ],
        },
        {
          numero: 16,
          fecha: '2 DIC',
          partidos: [
            {
              local: 'U.D. Las Palmas',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [],
            },
          ],
        },
        {
          numero: 17,
          fecha: '8 DIC',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'U.D. Almería',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Mossa', minuto: "2'", equipo: 'local', codigo: 'jose-maria-angresola-jimenez' },
                { jugador: 'José Corpas', minuto: "14'", equipo: 'visitante' },
                { jugador: 'Juan Carlos Real', minuto: "18'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 18,
          fecha: '15 DIC',
          partidos: [
            {
              local: 'Granada C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Adrián Ramos', minuto: "83'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 19,
          fecha: '22 DIC',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Málaga C.F.',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [],
            },
          ],
        },
        {
          numero: 20,
          fecha: '7 ENE',
          partidos: [
            {
              local: 'C.D. Numancia',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 3,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Javi Hernández', minuto: "3'", equipo: 'visitante', codigo: 'javier-hernandez-carrera' },
                { jugador: 'Yaw Yeboah', minuto: "50'", equipo: 'local' },
                { jugador: 'Carlos Hernández', minuto: "52'", equipo: 'visitante', codigo: 'carlos-hernandez-alarcon' },
                { jugador: 'Pape Diamanka', minuto: "54'", equipo: 'local' },
                { jugador: 'Bolaño', minuto: "90'", equipo: 'visitante', codigo: 'christian-fernandez-salas' },
              ],
            },
          ],
        },
        {
          numero: 21,
          fecha: '12 ENE',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Tenerife',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Yoel Bárcenas', minuto: "22'", equipo: 'local', codigo: 'edgar-yoel-barcenas-herrera' },
              ],
            },
          ],
        },
        {
          numero: 22,
          fecha: '20 ENE',
          partidos: [
            {
              local: 'Extremadura U.D.',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Joselu', minuto: "34'", equipo: 'visitante', codigo: 'jose-luis-moreno-barroso' },
                { jugador: 'Yoel Bárcenas', minuto: "54'", equipo: 'visitante', codigo: 'edgar-yoel-barcenas-herrera' },
              ],
            },
          ],
        },
        {
          numero: 23,
          fecha: '25 ENE',
          partidos: [
            {
              local: 'Real Zaragoza',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Álvaro Vázquez', minuto: "76'", equipo: 'local' },
                { jugador: 'Álvaro Vázquez', minuto: "89'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 24,
          fecha: '3 FEB',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Cádiz C.F.',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Carlos Hernández', minuto: "12'", equipo: 'local', codigo: 'carlos-hernandez-alarcon' },
                { jugador: 'Darwin Machís', minuto: "41'", equipo: 'visitante' },
                { jugador: 'Johannesson', minuto: "43'", equipo: 'local', codigo: 'diego-johannesson-pando' },
              ],
            },
          ],
        },
        {
          numero: 25,
          fecha: '9 FEB',
          partidos: [
            {
              local: 'Elche C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Joselu', minuto: "53'", equipo: 'visitante', codigo: 'jose-luis-moreno-barroso' },
                { jugador: 'Nino', minuto: "70'", equipo: 'local' },
                { jugador: 'Toché', minuto: "90'", equipo: 'visitante', codigo: 'jose-verdu-nicolas', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 26,
          fecha: '16 FEB',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'A.D. Alcorcón',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Tejera', minuto: "80'", equipo: 'local', codigo: 'sergio-tejera-rodriguez' },
              ],
            },
          ],
        },
        {
          numero: 27,
          fecha: '23 FEB',
          partidos: [
            {
              local: 'Albacete Balompié',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [],
            },
          ],
        },
        {
          numero: 28,
          fecha: '3 MAR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Lugo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Tejera', minuto: "31'", equipo: 'local', codigo: 'sergio-tejera-rodriguez' },
                { jugador: 'Miguel Vieira', minuto: "90'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 29,
          fecha: '9 MAR',
          partidos: [
            {
              local: 'R.C.D. Mallorca',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Pervis Estupiñán', minuto: "68'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 30,
          fecha: '17 MAR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Gimnàstic de Tarragona',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Joselu', minuto: "53'", equipo: 'local', codigo: 'jose-luis-moreno-barroso' },
                { jugador: 'Bolaño', minuto: "79'", equipo: 'local', codigo: 'christian-fernandez-salas' },
              ],
            },
          ],
        },
        {
          numero: 31,
          fecha: '24 MAR',
          partidos: [
            {
              local: 'Real Sporting de Gijón',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Christian Fernández', minuto: "32'", equipo: 'local', tipo: 'propia' },
              ],
            },
          ],
        },
        {
          numero: 32,
          fecha: '31 MAR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'R.C. Deportivo de La Coruña',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Yoel Bárcenas', minuto: "11'", equipo: 'local', codigo: 'edgar-yoel-barcenas-herrera' },
                { jugador: 'Quique González', minuto: "53'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 33,
          fecha: '6 ABR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'U.D. Las Palmas',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Ibra', minuto: "80'", equipo: 'local', codigo: 'ibrahima-balde' },
                { jugador: 'Rafa Mir', minuto: "90'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 34,
          fecha: '',
          partidos: [
            {
              local: 'C.F. Reus Deportiu',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'adjudicado',
              nota: 'Por exclusión de la competición del Reus Dep.',
              notaEn: 'Awarded: Reus Deportiu were excluded from the competition',
              goleadores: [],
            },
          ],
        },
        {
          numero: 35,
          fecha: '21 ABR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Córdoba C.F.',
              golesLocal: 3,
              golesVisitante: 3,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Ibra', minuto: "2'", equipo: 'local', codigo: 'ibrahima-balde' },
                { jugador: 'Saúl Berjón', minuto: "9'", equipo: 'local', codigo: 'saul-berjon-perez' },
                { jugador: 'Federico Piovaccari', minuto: "39'", equipo: 'visitante' },
                { jugador: 'Alejandro Alfaro', minuto: "68'", equipo: 'visitante' },
                { jugador: 'Joselu', minuto: "83'", equipo: 'local', codigo: 'jose-luis-moreno-barroso' },
                { jugador: 'Andrés Martín', minuto: "87'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 36,
          fecha: '27 ABR',
          partidos: [
            {
              local: 'U.D. Almería',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Tejera', minuto: "49'", equipo: 'visitante', codigo: 'sergio-tejera-rodriguez' },
              ],
            },
          ],
        },
        {
          numero: 37,
          fecha: '5 MAY',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Granada C.F.',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Fede Vico', minuto: "50'", equipo: 'visitante' },
                { jugador: 'Ibra', minuto: "87'", equipo: 'local', codigo: 'ibrahima-balde' },
              ],
            },
          ],
        },
        {
          numero: 38,
          fecha: '13 MAY',
          partidos: [
            {
              local: 'Málaga C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 3,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Adrián González', minuto: "16'", equipo: 'local', tipo: 'penalti' },
                { jugador: 'Javier Ontiveros', minuto: "45+1'", equipo: 'local' },
                { jugador: 'Miguel Cifuentes', minuto: "80'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 39,
          fecha: '19 MAY',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Numancia',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Carlos Hernández', minuto: "47'", equipo: 'local', codigo: 'carlos-hernandez-alarcon' },
              ],
            },
          ],
        },
        {
          numero: 40,
          fecha: '26 MAY',
          partidos: [
            {
              local: 'C.D. Tenerife',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Suso Santana', minuto: "41'", equipo: 'local', tipo: 'penalti' },
                { jugador: 'Carlos Ruiz', minuto: "65'", equipo: 'local' },
                { jugador: 'Joselu', minuto: "76'", equipo: 'visitante', codigo: 'jose-luis-moreno-barroso', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 41,
          fecha: '4 JUN',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.F. Rayo Majadahonda',
              golesLocal: 4,
              golesVisitante: 3,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Francisco Varela', minuto: "26'", equipo: 'visitante' },
                { jugador: 'Johannesson', minuto: "42'", equipo: 'local', codigo: 'diego-johannesson-pando' },
                { jugador: 'Héctor Hernández', minuto: "68'", equipo: 'visitante' },
                { jugador: 'Dani Romera', minuto: "71'", equipo: 'visitante' },
                { jugador: 'Carlos Hernández', minuto: "80'", equipo: 'local', codigo: 'carlos-hernandez-alarcon' },
                { jugador: 'Joselu', minuto: "86'", equipo: 'local', codigo: 'jose-luis-moreno-barroso' },
                { jugador: 'Joselu', minuto: "90+5'", equipo: 'local', codigo: 'jose-luis-moreno-barroso' },
              ],
            },
          ],
        },
        {
          numero: 42,
          fecha: '8 JUN',
          partidos: [
            {
              local: 'C.A. Osasuna',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Xisco Jiménez', minuto: "68'", equipo: 'local' },
              ],
            },
          ],
        },
      ],
    },
    '2017-18': {
      jornadas: [
        {
          numero: 1,
          fecha: '20 AGO',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Rayo Vallecano',
              golesLocal: 2,
              golesVisitante: 3,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Saúl Berjón', minuto: "11'", equipo: 'local', codigo: 'saul-berjon-perez' },
                { jugador: 'Antonio Amaya', minuto: "15'", equipo: 'visitante' },
                { jugador: 'Adrián Embarba', minuto: "39'", equipo: 'visitante' },
                { jugador: 'Diego Aguirre', minuto: "59'", equipo: 'visitante' },
                { jugador: 'Saúl Berjón', minuto: "73'", equipo: 'local', codigo: 'saul-berjon-perez' },
              ],
            },
          ],
        },
        {
          numero: 2,
          fecha: '26 AGO',
          partidos: [
            {
              local: 'U.D. Almería',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Saúl Berjón', minuto: "54'", equipo: 'visitante', codigo: 'saul-berjon-perez' },
                { jugador: 'José Ángel Pozo', minuto: "57'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 3,
          fecha: '3 SEP',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.F. Reus Deportiu',
              golesLocal: 3,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Toché', minuto: "26'", equipo: 'local', codigo: 'jose-verdu-nicolas' },
                { jugador: 'Toché', minuto: "48'", equipo: 'local', codigo: 'jose-verdu-nicolas' },
                { jugador: 'David Rocha', minuto: "87'", equipo: 'local', codigo: 'david-mateos-rocha' },
              ],
            },
          ],
        },
        {
          numero: 4,
          fecha: '9 SEP',
          partidos: [
            {
              local: 'Real Sporting de Gijón',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Carlos Carmona', minuto: "14'", equipo: 'local' },
                { jugador: 'Toché', minuto: "85'", equipo: 'visitante', codigo: 'jose-verdu-nicolas' },
              ],
            },
          ],
        },
        {
          numero: 5,
          fecha: '17 SEP',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Cádiz C.F.',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Toché', minuto: "64'", equipo: 'local', codigo: 'jose-verdu-nicolas' },
              ],
            },
          ],
        },
        {
          numero: 6,
          fecha: '24 SEP',
          partidos: [
            {
              local: 'Albacete Balompié',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Bolaño', minuto: "66'", equipo: 'visitante', codigo: 'christian-fernandez-salas' },
                { jugador: 'Jérémie Bela', minuto: "72'", equipo: 'local' },
                { jugador: 'Quim Araujo', minuto: "76'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 7,
          fecha: '2 OCT',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Zaragoza',
              golesLocal: 2,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Aarón Ñíguez', minuto: "5'", equipo: 'local', codigo: 'aaron-niguez-esclapez' },
                { jugador: 'Toché', minuto: "28'", equipo: 'local', codigo: 'jose-verdu-nicolas' },
                { jugador: 'Mikel González', minuto: "30'", equipo: 'visitante' },
                { jugador: 'Alberto Zapater', minuto: "38'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 8,
          fecha: '8 OCT',
          partidos: [
            {
              local: 'F.C. Barcelona B',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'José Arnáiz', minuto: "39'", equipo: 'local' },
                { jugador: 'Carlos Hernández', minuto: "54'", equipo: 'visitante', codigo: 'carlos-hernandez-alarcon' },
              ],
            },
          ],
        },
        {
          numero: 9,
          fecha: '11 OCT',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Tenerife',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Saúl Berjón', minuto: "19'", equipo: 'local', codigo: 'saul-berjon-perez' },
                { jugador: 'Juan Villar', minuto: "66'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 10,
          fecha: '14 OCT',
          partidos: [
            {
              local: 'Granada C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Christian Fernández', minuto: "4'", equipo: 'local', tipo: 'propia' },
                { jugador: 'Joselu Moreno', minuto: "46'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 11,
          fecha: '22 OCT',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Córdoba C.F.',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Sergi Guardiola', minuto: "58'", equipo: 'local', tipo: 'propia' },
                { jugador: 'Johannesson', minuto: "90+4'", equipo: 'local', codigo: 'diego-johannesson-pando' },
              ],
            },
          ],
        },
        {
          numero: 12,
          fecha: '29 OCT',
          partidos: [
            {
              local: 'A.D. Alcorcón',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Álvaro Giménez', minuto: "41'", equipo: 'local' },
                { jugador: 'Laureano Sanabria «Laure»', minuto: "59'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 13,
          fecha: '5 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Lugo',
              golesLocal: 3,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Cristian Herrera', minuto: "11'", equipo: 'visitante' },
                { jugador: 'Saúl Berjón', minuto: "51'", equipo: 'local', codigo: 'saul-berjon-perez', tipo: 'penalti' },
                { jugador: 'Linares', minuto: "55'", equipo: 'local', codigo: 'miguel-linares-colera' },
                { jugador: 'Ramón Azeez', minuto: "60'", equipo: 'visitante' },
                { jugador: 'Aarón Ñíguez', minuto: "71'", equipo: 'local', codigo: 'aaron-niguez-esclapez' },
              ],
            },
          ],
        },
        {
          numero: 14,
          fecha: '12 NOV',
          partidos: [
            {
              local: 'Gimnàstic de Tarragona',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Manu Barreiro', minuto: "39'", equipo: 'local', tipo: 'penalti' },
                { jugador: 'Carlos Hernández', minuto: "71'", equipo: 'visitante', codigo: 'carlos-hernandez-alarcon' },
                { jugador: 'Aarón Ñíguez', minuto: "89'", equipo: 'visitante', codigo: 'aaron-niguez-esclapez', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 15,
          fecha: '18 NOV',
          partidos: [
            {
              local: 'Real Valladolid',
              visitante: 'Real Oviedo',
              golesLocal: 3,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'David Rodríguez «Deivid»', minuto: "4'", equipo: 'local' },
                { jugador: 'Jaime Mata', minuto: "76'", equipo: 'local' },
                { jugador: 'Linares', minuto: "86'", equipo: 'visitante', codigo: 'miguel-linares-colera' },
                { jugador: 'Míchel Herrero', minuto: "89'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 16,
          fecha: '25 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Numancia',
              golesLocal: 3,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Carlos Hernández', minuto: "14'", equipo: 'local', codigo: 'carlos-hernandez-alarcon' },
                { jugador: 'Higinio Marín', minuto: "31'", equipo: 'visitante' },
                { jugador: 'Dani Calvo', minuto: "56'", equipo: 'local', tipo: 'propia' },
                { jugador: 'Linares', minuto: "65'", equipo: 'local', codigo: 'miguel-linares-colera' },
              ],
            },
          ],
        },
        {
          numero: 17,
          fecha: '2 DIC',
          partidos: [
            {
              local: 'Lorca F.C.',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'David Rocha', minuto: "13'", equipo: 'visitante', codigo: 'david-mateos-rocha' },
                { jugador: 'Linares', minuto: "26'", equipo: 'visitante', codigo: 'miguel-linares-colera' },
              ],
            },
          ],
        },
        {
          numero: 18,
          fecha: '10 DIC',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.A. Osasuna',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Johannesson', minuto: "9'", equipo: 'local', codigo: 'diego-johannesson-pando' },
              ],
            },
          ],
        },
        {
          numero: 19,
          fecha: '17 DIC',
          partidos: [
            {
              local: 'Sevilla Atlético',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'David Rocha', minuto: "37'", equipo: 'visitante', codigo: 'david-mateos-rocha' },
              ],
            },
          ],
        },
        {
          numero: 20,
          fecha: '23 DIC',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Cultural y Deportiva Leonesa',
              golesLocal: 3,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Aarón Ñíguez', minuto: "10'", equipo: 'local', codigo: 'aaron-niguez-esclapez' },
                { jugador: 'Carlos Hernández', minuto: "54'", equipo: 'local', codigo: 'carlos-hernandez-alarcon' },
                { jugador: 'Cotugno', minuto: "87'", equipo: 'local', codigo: 'guillermo-gaston-cotugno-lima' },
              ],
            },
          ],
        },
        {
          numero: 21,
          fecha: '7 ENE',
          partidos: [
            {
              local: 'S.D. Huesca',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Álex Gallar', minuto: "30'", equipo: 'local' },
                { jugador: 'Aarón Ñíguez', minuto: "70'", equipo: 'visitante', codigo: 'aaron-niguez-esclapez' },
              ],
            },
          ],
        },
        {
          numero: 22,
          fecha: '12 ENE',
          partidos: [
            {
              local: 'Rayo Vallecano',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Alejandro «Chori» Domínguez', minuto: "23'", equipo: 'local' },
                { jugador: 'Bolaño', minuto: "39'", equipo: 'visitante', codigo: 'christian-fernandez-salas' },
                { jugador: 'Carlos Hernández', minuto: "48'", equipo: 'visitante', codigo: 'carlos-hernandez-alarcon' },
                { jugador: 'Óscar Trejo', minuto: "83'", equipo: 'local', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 23,
          fecha: '20 ENE',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'U.D. Almería',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Fidel Chaves', minuto: "53'", equipo: 'visitante' },
                { jugador: 'Toché', minuto: "60'", equipo: 'local', codigo: 'jose-verdu-nicolas' },
                { jugador: 'René Román', minuto: "71'", equipo: 'local', tipo: 'propia' },
              ],
            },
          ],
        },
        {
          numero: 24,
          fecha: '27 ENE',
          partidos: [
            {
              local: 'C.F. Reus Deportiu',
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
          fecha: '4 FEB',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Sporting de Gijón',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Jony Rodríguez', minuto: "20'", equipo: 'visitante' },
                { jugador: 'Mossa', minuto: "31'", equipo: 'local', codigo: 'jose-maria-angresola-jimenez' },
                { jugador: 'Mossa', minuto: "46'", equipo: 'local', codigo: 'jose-maria-angresola-jimenez' },
              ],
            },
          ],
        },
        {
          numero: 26,
          fecha: '10 FEB',
          partidos: [
            {
              local: 'Cádiz C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Linares', minuto: "55'", equipo: 'visitante', codigo: 'miguel-linares-colera' },
                { jugador: 'Alberto Perea', minuto: "73'", equipo: 'local' },
                { jugador: 'Servando Sánchez', minuto: "80'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 27,
          fecha: '17 FEB',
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
          numero: 28,
          fecha: '25 FEB',
          partidos: [
            {
              local: 'Real Zaragoza',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Borja Iglesias', minuto: "68'", equipo: 'local' },
                { jugador: 'Juan Forlín', minuto: "72'", equipo: 'local', tipo: 'propia' },
                { jugador: 'Carlos Hernández', minuto: "89'", equipo: 'visitante', codigo: 'carlos-hernandez-alarcon' },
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
              visitante: 'F.C. Barcelona B',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [],
            },
          ],
        },
        {
          numero: 30,
          fecha: '9 MAR',
          partidos: [
            {
              local: 'C.D. Tenerife',
              visitante: 'Real Oviedo',
              golesLocal: 3,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Samuele Longo', minuto: "18'", equipo: 'local' },
                { jugador: 'Álex Mula', minuto: "38'", equipo: 'local' },
                { jugador: 'Forlín', minuto: "63'", equipo: 'visitante', codigo: 'juan-daniel-forlin' },
                { jugador: 'Álex Mula', minuto: "72'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 31,
          fecha: '18 MAR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Granada C.F.',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Pierre Kunde', minuto: "39'", equipo: 'visitante' },
                { jugador: 'Forlín', minuto: "44'", equipo: 'local', codigo: 'juan-daniel-forlin' },
                { jugador: 'Steven', minuto: "62'", equipo: 'local', codigo: 'steven-nicanor-prieto-morales' },
              ],
            },
          ],
        },
        {
          numero: 32,
          fecha: '24 MAR',
          partidos: [
            {
              local: 'Córdoba C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Fabbrini', minuto: "26'", equipo: 'visitante', codigo: 'diego-fabbrini' },
                { jugador: 'Aythami Artiles', minuto: "87'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 33,
          fecha: '31 MAR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'A.D. Alcorcón',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Jonathan Pereira', minuto: "90+3'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 34,
          fecha: '8 ABR',
          partidos: [
            {
              local: 'C.D. Lugo',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Johannesson', minuto: "82'", equipo: 'visitante', codigo: 'diego-johannesson-pando' },
              ],
            },
          ],
        },
        {
          numero: 35,
          fecha: '15 ABR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Gimnàstic de Tarragona',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Saúl Berjón', minuto: "36'", equipo: 'local', codigo: 'saul-berjon-perez' },
              ],
            },
          ],
        },
        {
          numero: 36,
          fecha: '20 ABR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Valladolid',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Jaime Mata', minuto: "60'", equipo: 'visitante' },
                { jugador: 'Ramón Folch', minuto: "62'", equipo: 'visitante', tipo: 'propia' },
                { jugador: 'Linares', minuto: "87'", equipo: 'local', codigo: 'miguel-linares-colera' },
              ],
            },
          ],
        },
        {
          numero: 37,
          fecha: '29 ABR',
          partidos: [
            {
              local: 'C.D. Numancia',
              visitante: 'Real Oviedo',
              golesLocal: 3,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Guillermo Fernández', minuto: "34'", equipo: 'local' },
                { jugador: 'Pablo Valcarce', minuto: "37'", equipo: 'local' },
                { jugador: 'Pablo Valcarce', minuto: "53'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 38,
          fecha: '6 MAY',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Lorca F.C.',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Linares', minuto: "35'", equipo: 'local', codigo: 'miguel-linares-colera' },
                { jugador: 'Linares', minuto: "74'", equipo: 'local', codigo: 'miguel-linares-colera' },
              ],
            },
          ],
        },
        {
          numero: 39,
          fecha: '12 MAY',
          partidos: [
            {
              local: 'C.A. Osasuna',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Linares', minuto: "16'", equipo: 'visitante', codigo: 'miguel-linares-colera' },
                { jugador: 'Fran Mérida', minuto: "59'", equipo: 'local', tipo: 'penalti' },
                { jugador: 'David Rodríguez', minuto: "83'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 40,
          fecha: '19 MAY',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Sevilla Atlético',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Ramón Folch', minuto: "4'", equipo: 'local', codigo: 'ramon-folch-frigola' },
                { jugador: 'Bolaño', minuto: "56'", equipo: 'local', codigo: 'christian-fernandez-salas' },
                { jugador: 'Ramón Folch', minuto: "62'", equipo: 'visitante', tipo: 'propia' },
              ],
            },
          ],
        },
        {
          numero: 41,
          fecha: '27 MAY',
          partidos: [
            {
              local: 'Cultural y Deportiva Leonesa',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Josep Señé', minuto: "45+5'", equipo: 'local', tipo: 'penalti' },
                { jugador: 'Rodri Ríos', minuto: "90+5'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 42,
          fecha: '2 JUN',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'S.D. Huesca',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Johannesson', minuto: "26'", equipo: 'local', codigo: 'diego-johannesson-pando' },
                { jugador: 'Linares', minuto: "72'", equipo: 'local', codigo: 'miguel-linares-colera' },
                { jugador: 'Jair Amador', minuto: "81'", equipo: 'visitante' },
              ],
            },
          ],
        },
      ],
    },
    '2016-17': {
      jornadas: [
        {
          numero: 1,
          fecha: '21 AGO',
          partidos: [
            {
              local: 'Real Valladolid',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'José Arnáiz', minuto: "16'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 2,
          fecha: '27 AGO',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'U.D. Almería',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Nando', minuto: "53'", equipo: 'local', codigo: 'fernando-garcia-puchades' },
                { jugador: 'Toché', minuto: "86'", equipo: 'local', codigo: 'jose-verdu-nicolas' },
              ],
            },
          ],
        },
        {
          numero: 3,
          fecha: '4 SEP',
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
          numero: 4,
          fecha: '11 SEP',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Mirandés',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [],
            },
          ],
        },
        {
          numero: 5,
          fecha: '18 SEP',
          partidos: [
            {
              local: 'Getafe C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Lucas Torró', minuto: "10'", equipo: 'visitante', codigo: 'lucas-torro-marset' },
                { jugador: 'Paul Anton', minuto: "50'", equipo: 'local' },
                { jugador: 'Jorge Molina', minuto: "84'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 6,
          fecha: '22 SEP',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.F. Reus Deportiu',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Alfredo Máyor', minuto: "90+5'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 7,
          fecha: '25 SEP',
          partidos: [
            {
              local: 'Cádiz C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Toché', minuto: "14'", equipo: 'visitante', codigo: 'jose-verdu-nicolas' },
                { jugador: 'Linares', minuto: "21'", equipo: 'visitante', codigo: 'miguel-linares-colera' },
              ],
            },
          ],
        },
        {
          numero: 8,
          fecha: '2 OCT',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Numancia',
              golesLocal: 2,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Paco Regalón', minuto: "11'", equipo: 'visitante' },
                { jugador: 'Toché', minuto: "19'", equipo: 'local', codigo: 'jose-verdu-nicolas' },
                { jugador: 'Manu del Moral', minuto: "62'", equipo: 'visitante' },
                { jugador: 'Alexander Callens', minuto: "67'", equipo: 'local', tipo: 'propia' },
              ],
            },
          ],
        },
        {
          numero: 9,
          fecha: '9 OCT',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Rayo Vallecano',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Linares', minuto: "35'", equipo: 'local', codigo: 'miguel-linares-colera' },
                { jugador: 'Toché', minuto: "71'", equipo: 'local', codigo: 'jose-verdu-nicolas', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 10,
          fecha: '15 OCT',
          partidos: [
            {
              local: 'Girona F.C.',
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
          fecha: '23 OCT',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Tenerife',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Linares', minuto: "31'", equipo: 'local', codigo: 'miguel-linares-colera' },
                { jugador: 'Linares', minuto: "86'", equipo: 'local', codigo: 'miguel-linares-colera' },
              ],
            },
          ],
        },
        {
          numero: 12,
          fecha: '30 OCT',
          partidos: [
            {
              local: 'U.C.A.M. Murcia',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Verdés', minuto: "34'", equipo: 'visitante', codigo: 'hector-verdes-ortega' },
              ],
            },
          ],
        },
        {
          numero: 13,
          fecha: '6 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Lugo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Fernando Seoane', minuto: "11'", equipo: 'visitante' },
                { jugador: 'Verdés', minuto: "87'", equipo: 'local', codigo: 'hector-verdes-ortega' },
              ],
            },
          ],
        },
        {
          numero: 14,
          fecha: '12 NOV',
          partidos: [
            {
              local: 'S.D. Huesca',
              visitante: 'Real Oviedo',
              golesLocal: 4,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'David Ferreiro', minuto: "31'", equipo: 'local' },
                { jugador: 'Gonzalo Melero', minuto: "38'", equipo: 'local' },
                { jugador: 'Borja Lázaro', minuto: "44'", equipo: 'local' },
                { jugador: 'David Ferreiro', minuto: "84'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 15,
          fecha: '19 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Levante U.D.',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Michu', minuto: "60'", equipo: 'local', codigo: 'miguel-perez-cuesta' },
                { jugador: 'Jonathan Pereira', minuto: "73'", equipo: 'local', codigo: 'jonathan-pereira-rodriguez' },
              ],
            },
          ],
        },
        {
          numero: 16,
          fecha: '26 NOV',
          partidos: [
            {
              local: 'A.D. Alcorcón',
              visitante: 'Real Oviedo',
              golesLocal: 5,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'David Navarro', minuto: "15'", equipo: 'local' },
                { jugador: 'Dani Toribio', minuto: "40'", equipo: 'local' },
                { jugador: 'David Rodríguez', minuto: "58'", equipo: 'local' },
                { jugador: 'David Rodríguez', minuto: "68'", equipo: 'local' },
                { jugador: 'Jonathan Pereira', minuto: "69'", equipo: 'visitante', codigo: 'jonathan-pereira-rodriguez' },
                { jugador: 'Óscar Plano', minuto: "83'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 17,
          fecha: '4 DIC',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Gimnàstic de Tarragona',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Toché', minuto: "18'", equipo: 'local', codigo: 'jose-verdu-nicolas' },
              ],
            },
          ],
        },
        {
          numero: 18,
          fecha: '11 DIC',
          partidos: [
            {
              local: 'Real Zaragoza',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Ángel Rodríguez', minuto: "17'", equipo: 'local' },
                { jugador: 'Ángel Rodríguez', minuto: "50'", equipo: 'local', tipo: 'penalti' },
                { jugador: 'Varela', minuto: "85'", equipo: 'visitante', codigo: 'francisco-miguel-varela-martin' },
              ],
            },
          ],
        },
        {
          numero: 19,
          fecha: '17 DIC',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Córdoba C.F.',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Javi Galán', minuto: "21'", equipo: 'visitante' },
                { jugador: 'Borja Domínguez', minuto: "47'", equipo: 'visitante' },
                { jugador: 'Linares', minuto: "88'", equipo: 'local', codigo: 'miguel-linares-colera' },
              ],
            },
          ],
        },
        {
          numero: 20,
          fecha: '8 ENE',
          partidos: [
            {
              local: 'Sevilla Atlético',
              visitante: 'Real Oviedo',
              golesLocal: 5,
              golesVisitante: 3,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Ivi López', minuto: "11'", equipo: 'local', tipo: 'penalti' },
                { jugador: 'Héctor Verdés', minuto: "30'", equipo: 'local', tipo: 'propia' },
                { jugador: 'Fede San Emeterio', minuto: "38'", equipo: 'local' },
                { jugador: 'Toché', minuto: "75'", equipo: 'visitante', codigo: 'jose-verdu-nicolas', tipo: 'penalti' },
                { jugador: 'David Carmona', minuto: "77'", equipo: 'local' },
                { jugador: 'Alejandro Pozo', minuto: "83'", equipo: 'local' },
                { jugador: 'Toché', minuto: "85'", equipo: 'visitante', codigo: 'jose-verdu-nicolas' },
                { jugador: 'Linares', minuto: "88'", equipo: 'visitante', codigo: 'miguel-linares-colera' },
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
              visitante: 'Elche C.F.',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Toché', minuto: "50'", equipo: 'local', codigo: 'jose-verdu-nicolas' },
                { jugador: 'Susaeta', minuto: "59'", equipo: 'local', codigo: 'nestor-susaeta-jaurrieta' },
                { jugador: 'Nino', minuto: "75'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 22,
          fecha: '21 ENE',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Valladolid',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Toché', minuto: "15'", equipo: 'local', codigo: 'jose-verdu-nicolas' },
              ],
            },
          ],
        },
        {
          numero: 23,
          fecha: '29 ENE',
          partidos: [
            {
              local: 'U.D. Almería',
              visitante: 'Real Oviedo',
              golesLocal: 3,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Borja Fernández', minuto: "47'", equipo: 'local' },
                { jugador: 'Quique González', minuto: "80'", equipo: 'local' },
                { jugador: 'Gaspar Panadero', minuto: "86'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 24,
          fecha: '5 FEB',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'R.C.D. Mallorca',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Toché', minuto: "8'", equipo: 'local', codigo: 'jose-verdu-nicolas' },
                { jugador: 'Antonio Raíllo', minuto: "40'", equipo: 'visitante' },
                { jugador: 'David Costas', minuto: "71'", equipo: 'local', codigo: 'david-costas-cordal' },
              ],
            },
          ],
        },
        {
          numero: 25,
          fecha: '12 FEB',
          partidos: [
            {
              local: 'C.D. Mirandés',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Saúl Berjón', minuto: "21'", equipo: 'visitante', codigo: 'saul-berjon-perez' },
                { jugador: 'David Costas', minuto: "63'", equipo: 'visitante', codigo: 'david-costas-cordal' },
              ],
            },
          ],
        },
        {
          numero: 26,
          fecha: '19 FEB',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Getafe C.F.',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Toché', minuto: "17'", equipo: 'local', codigo: 'jose-verdu-nicolas' },
                { jugador: 'Chuli', minuto: "47'", equipo: 'visitante' },
                { jugador: 'Jon Erice', minuto: "89'", equipo: 'local', codigo: 'jon-erice-dominguez' },
              ],
            },
          ],
        },
        {
          numero: 27,
          fecha: '24 FEB',
          partidos: [
            {
              local: 'C.F. Reus Deportiu',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Ramón Folch', minuto: "28'", equipo: 'local' },
                { jugador: 'Borja', minuto: "67'", equipo: 'visitante', codigo: 'borja-dominguez-dominguez' },
              ],
            },
          ],
        },
        {
          numero: 28,
          fecha: '4 MAR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Cádiz C.F.',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Salvi Sánchez', minuto: "22'", equipo: 'visitante' },
                { jugador: 'Linares', minuto: "42'", equipo: 'local', codigo: 'miguel-linares-colera' },
                { jugador: 'Bolaño', minuto: "50'", equipo: 'local', codigo: 'christian-fernandez-salas' },
              ],
            },
          ],
        },
        {
          numero: 29,
          fecha: '11 MAR',
          partidos: [
            {
              local: 'C.D. Numancia',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [],
            },
          ],
        },
        {
          numero: 30,
          fecha: '19 MAR',
          partidos: [
            {
              local: 'Rayo Vallecano',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Patrick Ebert', minuto: "12'", equipo: 'local', tipo: 'penalti' },
                { jugador: 'Javi Guerra', minuto: "59'", equipo: 'local' },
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
              visitante: 'Girona F.C.',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Toché', minuto: "46'", equipo: 'local', codigo: 'jose-verdu-nicolas' },
                { jugador: 'Toché', minuto: "55'", equipo: 'local', codigo: 'jose-verdu-nicolas' },
              ],
            },
          ],
        },
        {
          numero: 32,
          fecha: '2 ABR',
          partidos: [
            {
              local: 'C.D. Tenerife',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Aitor Sanz', minuto: "17'", equipo: 'local', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 33,
          fecha: '9 ABR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'U.C.A.M. Murcia',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Toché', minuto: "2'", equipo: 'local', codigo: 'jose-verdu-nicolas' },
                { jugador: 'Borja', minuto: "89'", equipo: 'local', codigo: 'borja-dominguez-dominguez' },
              ],
            },
          ],
        },
        {
          numero: 34,
          fecha: '16 ABR',
          partidos: [
            {
              local: 'C.D. Lugo',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Toché', minuto: "6'", equipo: 'visitante', codigo: 'jose-verdu-nicolas' },
                { jugador: 'Joselu Moreno', minuto: "40'", equipo: 'local' },
                { jugador: 'Joselu Moreno', minuto: "60'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 35,
          fecha: '21 ABR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'S.D. Huesca',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'David Costas', minuto: "29'", equipo: 'local', codigo: 'david-costas-cordal' },
                { jugador: 'Carlos David', minuto: "68'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 36,
          fecha: '29 ABR',
          partidos: [
            {
              local: 'Levante U.D.',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Sergio Postigo', minuto: "55'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 37,
          fecha: '5 MAY',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'A.D. Alcorcón',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Álvaro Giménez', minuto: "69'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 38,
          fecha: '13 MAY',
          partidos: [
            {
              local: 'Gimnàstic de Tarragona',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Carlitos', minuto: "18'", equipo: 'visitante', codigo: 'carlos-maria-de-pena-bonino' },
                { jugador: 'Toché', minuto: "24'", equipo: 'visitante', codigo: 'jose-verdu-nicolas' },
                { jugador: 'Sergio Tejera', minuto: "59'", equipo: 'local' },
                { jugador: 'Sergio Tejera', minuto: "81'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 39,
          fecha: '20 MAY',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Zaragoza',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [],
            },
          ],
        },
        {
          numero: 40,
          fecha: '28 MAY',
          partidos: [
            {
              local: 'Córdoba C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 4,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Federico Piovaccari', minuto: "1'", equipo: 'local' },
                { jugador: 'Federico Piovaccari', minuto: "11'", equipo: 'local' },
                { jugador: 'Alejandro Alfaro', minuto: "35'", equipo: 'local' },
                { jugador: 'Javi Lara', minuto: "52'", equipo: 'local' },
                { jugador: 'Saúl Berjón', minuto: "69'", equipo: 'visitante', codigo: 'saul-berjon-perez' },
                { jugador: 'Linares', minuto: "90+4'", equipo: 'visitante', codigo: 'miguel-linares-colera', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 41,
          fecha: '4 JUN',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Sevilla Atlético',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Bolaño', minuto: "37'", equipo: 'local', codigo: 'christian-fernandez-salas' },
              ],
            },
          ],
        },
        {
          numero: 42,
          fecha: '10 JUN',
          partidos: [
            {
              local: 'Elche C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Toché', minuto: "65'", equipo: 'visitante', codigo: 'jose-verdu-nicolas' },
                { jugador: 'Nando', minuto: "74'", equipo: 'visitante', codigo: 'fernando-garcia-puchades' },
              ],
            },
          ],
        },
      ],
    },
    '2015-16': {
      jornadas: [
        {
          numero: 1,
          fecha: '23 AGO',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Lugo',
              golesLocal: 2,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Carlos Pita', minuto: "14'", equipo: 'visitante' },
                { jugador: 'Jonathan Vila', minuto: "18'", equipo: 'local', codigo: 'jonathan-vila-pereira' },
                { jugador: 'Pablo Caballero', minuto: "57'", equipo: 'visitante' },
                { jugador: 'Linares', minuto: "70'", equipo: 'local', codigo: 'miguel-linares-colera' },
              ],
            },
          ],
        },
        {
          numero: 2,
          fecha: '30 AGO',
          partidos: [
            {
              local: 'Deportivo Alavés',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'José Fernández', minuto: "5'", equipo: 'local', tipo: 'propia' },
                { jugador: 'Sergio Pelegrín', minuto: "16'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 3,
          fecha: '6 SEP',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Albacete Balompié',
              golesLocal: 3,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Susaeta', minuto: "19'", equipo: 'local', codigo: 'nestor-susaeta-jaurrieta' },
                { jugador: 'Borja Valle', minuto: "28'", equipo: 'local', codigo: 'borja-valle-balonga' },
                { jugador: 'Rubén Cruz', minuto: "42'", equipo: 'visitante' },
                { jugador: 'Linares', minuto: "88'", equipo: 'local', codigo: 'miguel-linares-colera' },
              ],
            },
          ],
        },
        {
          numero: 4,
          fecha: '13 SEP',
          partidos: [
            {
              local: 'C.D. Tenerife',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Linares', minuto: "7'", equipo: 'visitante', codigo: 'miguel-linares-colera' },
                { jugador: 'Borja Valle', minuto: "52'", equipo: 'visitante', codigo: 'borja-valle-balonga' },
              ],
            },
          ],
        },
        {
          numero: 5,
          fecha: '19 SEP',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Girona F.C.',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Borja Valle', minuto: "28'", equipo: 'local', codigo: 'borja-valle-balonga' },
                { jugador: 'Álex Granell', minuto: "38'", equipo: 'visitante', tipo: 'penalti' },
                { jugador: 'Jaime Mata', minuto: "66'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 6,
          fecha: '27 SEP',
          partidos: [
            {
              local: 'Elche C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Armando Lozano', minuto: "26'", equipo: 'local' },
                { jugador: 'Susaeta', minuto: "88'", equipo: 'visitante', codigo: 'nestor-susaeta-jaurrieta' },
              ],
            },
          ],
        },
        {
          numero: 7,
          fecha: '4 OCT',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'R.C.D. Mallorca',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Javi Ros', minuto: "6'", equipo: 'visitante' },
                { jugador: 'Toché', minuto: "41'", equipo: 'local', codigo: 'jose-verdu-nicolas' },
              ],
            },
          ],
        },
        {
          numero: 8,
          fecha: '11 OCT',
          partidos: [
            {
              local: 'Real Valladolid',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 3,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Linares', minuto: "12'", equipo: 'visitante', codigo: 'miguel-linares-colera' },
                { jugador: 'Juan Villar', minuto: "15'", equipo: 'local' },
                { jugador: 'Toché', minuto: "19'", equipo: 'visitante', codigo: 'jose-verdu-nicolas' },
                { jugador: 'Ángel García', minuto: "61'", equipo: 'local' },
                { jugador: 'Susaeta', minuto: "78'", equipo: 'visitante', codigo: 'nestor-susaeta-jaurrieta' },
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
              visitante: 'A.D. Alcorcón',
              golesLocal: 3,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Toché', minuto: "9'", equipo: 'local', codigo: 'jose-verdu-nicolas' },
                { jugador: 'Toché', minuto: "65'", equipo: 'local', codigo: 'jose-verdu-nicolas' },
                { jugador: 'Fernando Román', minuto: "73'", equipo: 'visitante' },
                { jugador: 'Christian Rivera', minuto: "80'", equipo: 'local', codigo: 'christian-rivera-hernandez' },
                { jugador: 'David Rodríguez', minuto: "90+3'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 10,
          fecha: '25 OCT',
          partidos: [
            {
              local: 'S.D. Ponferradina',
              visitante: 'Real Oviedo',
              golesLocal: 4,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Susaeta', minuto: "24'", equipo: 'visitante', codigo: 'nestor-susaeta-jaurrieta', tipo: 'penalti' },
                { jugador: 'Jesús Berrocal', minuto: "33'", equipo: 'local' },
                { jugador: 'Yuri', minuto: "40'", equipo: 'local' },
                { jugador: 'David Caiado', minuto: "81'", equipo: 'local' },
                { jugador: 'Susaeta', minuto: "84'", equipo: 'visitante', codigo: 'nestor-susaeta-jaurrieta', tipo: 'penalti' },
                { jugador: 'David Caiado', minuto: "89'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 11,
          fecha: '1 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Bilbao Athletic',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [],
            },
          ],
        },
        {
          numero: 12,
          fecha: '8 NOV',
          partidos: [
            {
              local: 'C.D. Numancia',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Álex Alegría', minuto: "84'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 13,
          fecha: '15 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Gimnàstic de Tarragona',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Koné', minuto: "21'", equipo: 'local', codigo: 'mamadou-kone' },
                { jugador: 'Susaeta', minuto: "37'", equipo: 'local', codigo: 'nestor-susaeta-jaurrieta' },
              ],
            },
          ],
        },
        {
          numero: 14,
          fecha: '21 NOV',
          partidos: [
            {
              local: 'S.D. Huesca',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Susaeta', minuto: "88'", equipo: 'visitante', codigo: 'nestor-susaeta-jaurrieta', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 15,
          fecha: '29 NOV',
          partidos: [
            {
              local: 'Córdoba C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Fidel Chaves', minuto: "5'", equipo: 'local' },
                { jugador: 'Nando García', minuto: "15'", equipo: 'local' },
                { jugador: 'Toché', minuto: "36'", equipo: 'visitante', codigo: 'jose-verdu-nicolas' },
              ],
            },
          ],
        },
        {
          numero: 16,
          fecha: '6 DIC',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'U.E. Llagostera',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Linares', minuto: "2'", equipo: 'local', codigo: 'miguel-linares-colera' },
                { jugador: 'David Querol', minuto: "19'", equipo: 'visitante' },
                { jugador: 'Koné', minuto: "24'", equipo: 'local', codigo: 'mamadou-kone' },
              ],
            },
          ],
        },
        {
          numero: 17,
          fecha: '13 DIC',
          partidos: [
            {
              local: 'C.D. Mirandés',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Álex Ortiz', minuto: "22'", equipo: 'local' },
                { jugador: 'Gaffoor', minuto: "64'", equipo: 'visitante', tipo: 'propia' },
                { jugador: 'Toché', minuto: "68'", equipo: 'visitante', codigo: 'jose-verdu-nicolas' },
              ],
            },
          ],
        },
        {
          numero: 18,
          fecha: '20 DIC',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'U.D. Almería',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Toché', minuto: "11'", equipo: 'local', codigo: 'jose-verdu-nicolas' },
              ],
            },
          ],
        },
        {
          numero: 19,
          fecha: '3 ENE',
          partidos: [
            {
              local: 'C.D. Leganés',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Omar Ramos', minuto: "36'", equipo: 'local' },
                { jugador: 'Pablo Insua', minuto: "83'", equipo: 'visitante', tipo: 'propia' },
              ],
            },
          ],
        },
        {
          numero: 20,
          fecha: '10 ENE',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Zaragoza',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Toché', minuto: "43'", equipo: 'local', codigo: 'jose-verdu-nicolas' },
              ],
            },
          ],
        },
        {
          numero: 21,
          fecha: '16 ENE',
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
          numero: 22,
          fecha: '23 ENE',
          partidos: [
            {
              local: 'C.D. Lugo',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Borja Valle', minuto: "2'", equipo: 'visitante', codigo: 'borja-valle-balonga' },
                { jugador: 'Toché', minuto: "8'", equipo: 'visitante', codigo: 'jose-verdu-nicolas' },
                { jugador: 'Carlos Hernández', minuto: "37'", equipo: 'local' },
                { jugador: 'Jonathan Pereira', minuto: "43'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 23,
          fecha: '30 ENE',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Deportivo Alavés',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Borja Valle', minuto: "11'", equipo: 'local', codigo: 'borja-valle-balonga' },
                { jugador: 'Gaizka Toquero', minuto: "46'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 24,
          fecha: '6 FEB',
          partidos: [
            {
              local: 'Albacete Balompié',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Adrià Carmona', minuto: "11'", equipo: 'local' },
                { jugador: 'Antoñito', minuto: "14'", equipo: 'local' },
                { jugador: 'Toché', minuto: "72'", equipo: 'visitante', codigo: 'jose-verdu-nicolas' },
                { jugador: 'Toché', minuto: "90+1'", equipo: 'visitante', codigo: 'jose-verdu-nicolas' },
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
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Toché', minuto: "23'", equipo: 'local', codigo: 'jose-verdu-nicolas' },
              ],
            },
          ],
        },
        {
          numero: 26,
          fecha: '21 FEB',
          partidos: [
            {
              local: 'Girona F.C.',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Susaeta', minuto: "58'", equipo: 'visitante', codigo: 'nestor-susaeta-jaurrieta', tipo: 'penalti' },
                { jugador: 'Pedro Alcalá', minuto: "76'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 27,
          fecha: '28 FEB',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Elche C.F.',
              golesLocal: 3,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Koné', minuto: "76'", equipo: 'local', codigo: 'mamadou-kone' },
                { jugador: 'José Ángel', minuto: "86'", equipo: 'local', tipo: 'propia' },
                { jugador: 'Hervías', minuto: "89'", equipo: 'local', codigo: 'pablo-hervias-ruiz' },
              ],
            },
          ],
        },
        {
          numero: 28,
          fecha: '5 MAR',
          partidos: [
            {
              local: 'R.C.D. Mallorca',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'David Fernández', minuto: "49'", equipo: 'local', tipo: 'propia' },
              ],
            },
          ],
        },
        {
          numero: 29,
          fecha: '12 MAR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Valladolid',
              golesLocal: 2,
              golesVisitante: 4,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Juan Villar', minuto: "14'", equipo: 'visitante' },
                { jugador: 'Koné', minuto: "21'", equipo: 'local', codigo: 'mamadou-kone' },
                { jugador: 'Juan Villar', minuto: "23'", equipo: 'visitante' },
                { jugador: 'Roger Martí', minuto: "30'", equipo: 'visitante' },
                { jugador: 'Juan Villar', minuto: "51'", equipo: 'visitante' },
                { jugador: 'Koné', minuto: "65'", equipo: 'local', codigo: 'mamadou-kone' },
              ],
            },
          ],
        },
        {
          numero: 30,
          fecha: '19 MAR',
          partidos: [
            {
              local: 'A.D. Alcorcón',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'David Rodríguez', minuto: "70'", equipo: 'local', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 31,
          fecha: '26 MAR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'S.D. Ponferradina',
              golesLocal: 3,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Toché', minuto: "16'", equipo: 'local', codigo: 'jose-verdu-nicolas' },
                { jugador: 'David Fernández', minuto: "35'", equipo: 'local', codigo: 'david-fernandez-cortazar' },
                { jugador: 'Toché', minuto: "67'", equipo: 'local', codigo: 'jose-verdu-nicolas' },
              ],
            },
          ],
        },
        {
          numero: 32,
          fecha: '4 ABR',
          partidos: [
            {
              local: 'Bilbao Athletic',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Toché', minuto: "17'", equipo: 'visitante', codigo: 'jose-verdu-nicolas' },
                { jugador: 'Óscar Gil', minuto: "35'", equipo: 'local' },
                { jugador: 'Aitor Seguín', minuto: "76'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 33,
          fecha: '10 ABR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Numancia',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Toché', minuto: "82'", equipo: 'local', codigo: 'jose-verdu-nicolas' },
              ],
            },
          ],
        },
        {
          numero: 34,
          fecha: '17 ABR',
          partidos: [
            {
              local: 'Gimnàstic de Tarragona',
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
          fecha: '23 ABR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'S.D. Huesca',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Fran Mérida', minuto: "47'", equipo: 'visitante' },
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
              visitante: 'Córdoba C.F.',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Josete', minuto: "11'", equipo: 'local', codigo: 'jose-antonio-malagon-rubio' },
              ],
            },
          ],
        },
        {
          numero: 37,
          fecha: '7 MAY',
          partidos: [
            {
              local: 'U.E. Llagostera',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Natalio Lorenzo', minuto: "17'", equipo: 'local' },
                { jugador: 'Natalio Lorenzo', minuto: "81'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 38,
          fecha: '14 MAY',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Mirandés',
              golesLocal: 4,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Jon Erice', minuto: "5'", equipo: 'local', codigo: 'jon-erice-dominguez' },
                { jugador: 'Toché', minuto: "51'", equipo: 'local', codigo: 'jose-verdu-nicolas' },
                { jugador: 'Borja Valle', minuto: "57'", equipo: 'local', codigo: 'borja-valle-balonga' },
                { jugador: 'Susaeta', minuto: "76'", equipo: 'local', codigo: 'nestor-susaeta-jaurrieta', tipo: 'penalti' },
                { jugador: 'Marco Sangalli', minuto: "90+2'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 39,
          fecha: '22 MAY',
          partidos: [
            {
              local: 'U.D. Almería',
              visitante: 'Real Oviedo',
              golesLocal: 3,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Linares', minuto: "58'", equipo: 'visitante', codigo: 'miguel-linares-colera' },
                { jugador: 'Quique González', minuto: "67'", equipo: 'local' },
                { jugador: 'Kalu Uche', minuto: "76'", equipo: 'local' },
                { jugador: 'Chuli', minuto: "88'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 40,
          fecha: '26 MAY',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Leganés',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Gabriel Appelt Pires', minuto: "60'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 41,
          fecha: '29 MAY',
          partidos: [
            {
              local: 'Real Zaragoza',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Alberto Guitián', minuto: "21'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 42,
          fecha: '4 JUN',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.A. Osasuna',
              golesLocal: 0,
              golesVisitante: 5,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Kenan Kodro', minuto: "36'", equipo: 'visitante' },
                { jugador: 'Roberto Torres', minuto: "51'", equipo: 'visitante', tipo: 'penalti' },
                { jugador: 'Roberto Torres', minuto: "76'", equipo: 'visitante' },
                { jugador: 'Oier Sanjurjo', minuto: "86'", equipo: 'visitante' },
                { jugador: 'Urko Vera', minuto: "90+2'", equipo: 'visitante' },
              ],
            },
          ],
        },
      ],
    },
    '2002-03': {
      jornadas: [
        {
          numero: 1,
          fecha: '1 SEP',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Murcia',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Ismael', minuto: "48'", equipo: 'visitante', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 2,
          fecha: '14 SEP',
          partidos: [
            {
              local: 'C.D. Tenerife',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Oli', minuto: "41'", equipo: 'visitante', codigo: 'oliverio-jesus-alvarez-gonzalez' },
                { jugador: 'Barata', minuto: "52'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 3,
          fecha: '21 SEP',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Racing de Ferrol',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Oli', minuto: "50'", equipo: 'local', codigo: 'oliverio-jesus-alvarez-gonzalez' },
                { jugador: 'Olivares', minuto: "51'", equipo: 'visitante' },
                { jugador: 'Dutil', minuto: "87'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 4,
          fecha: '28 SEP',
          partidos: [
            {
              local: 'S.D. Compostela',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Idiákez', minuto: "62'", equipo: 'visitante', codigo: 'inigo-idiakez-barkaiztegi' },
              ],
            },
          ],
        },
        {
          numero: 5,
          fecha: '5 OCT',
          partidos: [
            {
              local: 'U.D. Las Palmas',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Orlando', minuto: "27'", equipo: 'local' },
                { jugador: 'Pedro Vega', minuto: "85'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 6,
          fecha: '13 OCT',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Getafe C.F.',
              golesLocal: 3,
              golesVisitante: 4,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Luis López', minuto: "19'", equipo: 'visitante' },
                { jugador: 'Mario', minuto: "25'", equipo: 'visitante' },
                { jugador: 'Engonga', minuto: "29'", equipo: 'local', codigo: 'vicente-engonga-mate', tipo: 'penalti' },
                { jugador: 'Losada', minuto: "43'", equipo: 'local', codigo: 'roberto-losada-rodriguez' },
                { jugador: 'Oli', minuto: "45'", equipo: 'local', codigo: 'oliverio-jesus-alvarez-gonzalez' },
                { jugador: 'Ibán Pérez', minuto: "58'", equipo: 'visitante', tipo: 'propia' },
                { jugador: 'Paredes', minuto: "87'", equipo: 'visitante', tipo: 'propia' },
              ],
            },
          ],
        },
        {
          numero: 7,
          fecha: '20 OCT',
          partidos: [
            {
              local: 'Real Zaragoza',
              visitante: 'Real Oviedo',
              golesLocal: 3,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Galletti', minuto: "49'", equipo: 'local' },
                { jugador: 'Aragón', minuto: "58'", equipo: 'local' },
                { jugador: 'Corona', minuto: "59'", equipo: 'local' },
                { jugador: 'Oli', minuto: "79'", equipo: 'visitante', codigo: 'oliverio-jesus-alvarez-gonzalez' },
              ],
            },
          ],
        },
        {
          numero: 8,
          fecha: '27 OCT',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'U.D. Almería',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Oli', minuto: "4'", equipo: 'local', codigo: 'oliverio-jesus-alvarez-gonzalez' },
                { jugador: 'Juanlu', minuto: "67'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 9,
          fecha: '2 NOV',
          partidos: [
            {
              local: 'S.D. Eibar',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Fran', minuto: "33'", equipo: 'visitante', codigo: 'francisco-jose-figueroa-alonso' },
                { jugador: 'Jorge Sánchez', minuto: "38'", equipo: 'local' },
                { jugador: 'Álex', minuto: "43'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 10,
          fecha: '10 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Terrassa F.C.',
              golesLocal: 2,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Rubén', minuto: "7'", equipo: 'local', tipo: 'propia' },
                { jugador: 'Babangida', minuto: "81'", equipo: 'visitante' },
                { jugador: 'Juanjo', minuto: "86'", equipo: 'visitante' },
                { jugador: 'Geni', minuto: "90'", equipo: 'local', codigo: 'eugenio-suarez-santos', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 11,
          fecha: '17 NOV',
          partidos: [
            {
              local: 'C.D. Badajoz',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Raúl', minuto: "62'", equipo: 'visitante', codigo: 'raul-garcia-lozano' },
              ],
            },
          ],
        },
        {
          numero: 12,
          fecha: '24 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Numancia',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Geni', minuto: "19'", equipo: 'local', codigo: 'eugenio-suarez-santos', tipo: 'penalti' },
                { jugador: 'Núñez', minuto: "79'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 13,
          fecha: '1 DIC',
          partidos: [
            {
              local: 'Elche C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Serrano', minuto: "17'", equipo: 'local' },
                { jugador: 'Raúl', minuto: "20'", equipo: 'visitante', codigo: 'raul-garcia-lozano' },
                { jugador: 'Ivars', minuto: "90'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 14,
          fecha: '7 DIC',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Xerez C.D.',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Sergio', minuto: "27'", equipo: 'local', codigo: 'sergio-alejandro-diaz' },
                { jugador: 'Pendín', minuto: "51'", equipo: 'visitante' },
                { jugador: 'Mena', minuto: "81'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 15,
          fecha: '15 DIC',
          partidos: [
            {
              local: 'Real Sporting de Gijón',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Lozano', minuto: "14'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 16,
          fecha: '21 DIC',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Leganés',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Villa', minuto: "8'", equipo: 'visitante' },
                { jugador: 'Pablo Díaz', minuto: "74'", equipo: 'local', codigo: 'pablo-diaz-vazquez' },
              ],
            },
          ],
        },
        {
          numero: 17,
          fecha: '5 ENE',
          partidos: [
            {
              local: 'Albacete Balompié',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Oli', minuto: "83'", equipo: 'visitante', codigo: 'oliverio-jesus-alvarez-gonzalez' },
              ],
            },
          ],
        },
        {
          numero: 18,
          fecha: '11 ENE',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Club Polideportivo Ejido',
              golesLocal: 0,
              golesVisitante: 3,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Sabino', minuto: "52'", equipo: 'visitante' },
                { jugador: 'Luis Gil', minuto: "59'", equipo: 'visitante' },
                { jugador: 'Sierra', minuto: "86'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 19,
          fecha: '19 ENE',
          partidos: [
            {
              local: 'U.D. Salamanca',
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
          fecha: '26 ENE',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Córdoba C.F.',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Rubén Suárez', minuto: "56'", equipo: 'local', codigo: 'ruben-suarez-del-rio' },
              ],
            },
          ],
        },
        {
          numero: 21,
          fecha: '1 FEB',
          partidos: [
            {
              local: 'Levante U.D.',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Mijatović', minuto: "18'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 22,
          fecha: '9 FEB',
          partidos: [
            {
              local: 'Real Murcia',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Idiákez', minuto: "76'", equipo: 'visitante', codigo: 'inigo-idiakez-barkaiztegi' },
              ],
            },
          ],
        },
        {
          numero: 23,
          fecha: '15 FEB',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Tenerife',
              golesLocal: 0,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Iván Ania', minuto: "15'", equipo: 'visitante' },
                { jugador: 'Jesús Vázquez', minuto: "41'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 24,
          fecha: '23 FEB',
          partidos: [
            {
              local: 'Racing de Ferrol',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Losada', minuto: "41'", equipo: 'visitante', codigo: 'roberto-losada-rodriguez' },
                { jugador: 'Uche', minuto: "75'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 25,
          fecha: '2 MAR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'S.D. Compostela',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Juanito', minuto: "30'", equipo: 'visitante' },
                { jugador: 'Vojvoda', minuto: "72'", equipo: 'local', tipo: 'propia' },
              ],
            },
          ],
        },
        {
          numero: 26,
          fecha: '9 MAR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'U.D. Las Palmas',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [],
            },
          ],
        },
        {
          numero: 27,
          fecha: '16 MAR',
          partidos: [
            {
              local: 'Getafe C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Nano Rivas', minuto: "16'", equipo: 'local' },
                { jugador: 'Losada', minuto: "73'", equipo: 'visitante', codigo: 'roberto-losada-rodriguez' },
              ],
            },
          ],
        },
        {
          numero: 28,
          fecha: '23 MAR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Zaragoza',
              golesLocal: 0,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Cani', minuto: "15'", equipo: 'visitante' },
                { jugador: 'Galletti', minuto: "90'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 29,
          fecha: '30 MAR',
          partidos: [
            {
              local: 'U.D. Almería',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Ortiz', minuto: "31'", equipo: 'local' },
                { jugador: 'Yago', minuto: "40'", equipo: 'visitante', codigo: 'yago-yao-alonso-fueyo-sako' },
              ],
            },
          ],
        },
        {
          numero: 30,
          fecha: '6 ABR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'S.D. Eibar',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Aitor Tornavaca', minuto: "30'", equipo: 'visitante' },
                { jugador: 'Aitor Tornavaca', minuto: "59'", equipo: 'visitante' },
                { jugador: 'Fran', minuto: "69'", equipo: 'local', codigo: 'francisco-jose-figueroa-alonso' },
              ],
            },
          ],
        },
        {
          numero: 31,
          fecha: '12 ABR',
          partidos: [
            {
              local: 'Terrassa F.C.',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Babangida', minuto: "59'", equipo: 'local' },
                { jugador: 'Jubera', minuto: "74'", equipo: 'visitante', tipo: 'propia' },
                { jugador: 'Sarasúa', minuto: "77'", equipo: 'visitante', codigo: 'koldo-sarasua-gamazo' },
                { jugador: 'Héctor', minuto: "86'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 32,
          fecha: '20 ABR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Badajoz',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Geni', minuto: "46'", equipo: 'local', codigo: 'eugenio-suarez-santos' },
                { jugador: 'Geni', minuto: "75'", equipo: 'local', codigo: 'eugenio-suarez-santos' },
                { jugador: 'Leandro', minuto: "83'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 33,
          fecha: '27 ABR',
          partidos: [
            {
              local: 'C.D. Numancia',
              visitante: 'Real Oviedo',
              golesLocal: 4,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Pacheta', minuto: "26'", equipo: 'local' },
                { jugador: 'Idiákez', minuto: "49'", equipo: 'visitante', codigo: 'inigo-idiakez-barkaiztegi' },
                { jugador: 'Ojeda', minuto: "60'", equipo: 'local' },
                { jugador: 'Fagiani', minuto: "64'", equipo: 'local', tipo: 'penalti' },
                { jugador: 'Oli', minuto: "79'", equipo: 'visitante', codigo: 'oliverio-jesus-alvarez-gonzalez' },
                { jugador: 'Aranda', minuto: "90'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 34,
          fecha: '4 MAY',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Elche C.F.',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Meca', minuto: "1'", equipo: 'visitante' },
                { jugador: 'Pablo Díaz', minuto: "22'", equipo: 'local', codigo: 'pablo-diaz-vazquez' },
                { jugador: 'Sergio', minuto: "66'", equipo: 'local', codigo: 'sergio-alejandro-diaz' },
              ],
            },
          ],
        },
        {
          numero: 35,
          fecha: '10 MAY',
          partidos: [
            {
              local: 'Xerez C.D.',
              visitante: 'Real Oviedo',
              golesLocal: 4,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Zárate', minuto: "34'", equipo: 'local' },
                { jugador: 'Canito', minuto: "67'", equipo: 'local' },
                { jugador: 'Pineda', minuto: "73'", equipo: 'local', tipo: 'penalti' },
                { jugador: 'Mena', minuto: "79'", equipo: 'local' },
                { jugador: 'Idiákez', minuto: "90'", equipo: 'visitante', codigo: 'inigo-idiakez-barkaiztegi', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 36,
          fecha: '18 MAY',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Sporting de Gijón',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Geni', minuto: "29'", equipo: 'local', codigo: 'eugenio-suarez-santos', tipo: 'penalti' },
                { jugador: 'David Villa', minuto: "32'", equipo: 'visitante', tipo: 'penalti' },
                { jugador: 'Oli', minuto: "56'", equipo: 'local', codigo: 'oliverio-jesus-alvarez-gonzalez' },
              ],
            },
          ],
        },
        {
          numero: 37,
          fecha: '25 MAY',
          partidos: [
            {
              local: 'C.D. Leganés',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Geni', minuto: "48'", equipo: 'visitante', codigo: 'eugenio-suarez-santos' },
              ],
            },
          ],
        },
        {
          numero: 38,
          fecha: '31 MAY',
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
          numero: 39,
          fecha: '8 JUN',
          partidos: [
            {
              local: 'Club Polideportivo Ejido',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Poschner', minuto: "42'", equipo: 'local', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 40,
          fecha: '15 JUN',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'U.D. Salamanca',
              golesLocal: 0,
              golesVisitante: 3,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Nan Ribera', minuto: "25'", equipo: 'visitante' },
                { jugador: 'Cacá', minuto: "77'", equipo: 'visitante' },
                { jugador: 'Pepe Domingo', minuto: "88'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 41,
          fecha: '21 JUN',
          partidos: [
            {
              local: 'Córdoba C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Moisés', minuto: "50'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 42,
          fecha: '28 JUN',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Levante U.D.',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Sérvulo', minuto: "39'", equipo: 'visitante' },
                { jugador: 'Congo', minuto: "56'", equipo: 'visitante' },
                { jugador: 'Raúl', minuto: "70'", equipo: 'local', codigo: 'raul-garcia-lozano' },
              ],
            },
          ],
        },
      ],
    },
    '2001-02': {
      jornadas: [
        {
          numero: 1,
          fecha: '26 AGO',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.F. Extremadura',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Manuel', minuto: "64'", equipo: 'visitante' },
                { jugador: 'Iván Ania', minuto: "68'", equipo: 'local', codigo: 'ivan-ania-cadavieco' },
              ],
            },
          ],
        },
        {
          numero: 2,
          fecha: '2 SEP',
          partidos: [
            {
              local: 'Racing de Santander',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Vivar Dorado', minuto: "42'", equipo: 'local' },
                { jugador: 'Geni', minuto: "87'", equipo: 'visitante', codigo: 'eugenio-suarez-santos' },
              ],
            },
          ],
        },
        {
          numero: 3,
          fecha: '9 SEP',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Burgos C.F.',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Oli', minuto: "24'", equipo: 'local', codigo: 'oliverio-jesus-alvarez-gonzalez' },
                { jugador: 'Rubén Suárez', minuto: "50'", equipo: 'local', codigo: 'ruben-suarez-del-rio' },
              ],
            },
          ],
        },
        {
          numero: 4,
          fecha: '16 SEP',
          partidos: [
            {
              local: 'Real Jaén C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 3,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Rueda', minuto: "4'", equipo: 'local' },
                { jugador: 'Rubén Suárez', minuto: "39'", equipo: 'visitante', codigo: 'ruben-suarez-del-rio' },
                { jugador: 'Quique', minuto: "52'", equipo: 'visitante', tipo: 'propia' },
                { jugador: 'Geni', minuto: "80'", equipo: 'visitante', codigo: 'eugenio-suarez-santos' },
              ],
            },
          ],
        },
        {
          numero: 5,
          fecha: '23 SEP',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'S.D. Eibar',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Rubén Suárez', minuto: "83'", equipo: 'local', codigo: 'ruben-suarez-del-rio' },
              ],
            },
          ],
        },
        {
          numero: 6,
          fecha: '30 SEP',
          partidos: [
            {
              local: 'Racing de Ferrol',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Jaime', minuto: "47'", equipo: 'visitante', codigo: 'jaime-jordan-de-urries-fernandez' },
                { jugador: 'Jaime', minuto: "53'", equipo: 'visitante', codigo: 'jaime-jordan-de-urries-fernandez' },
              ],
            },
          ],
        },
        {
          numero: 7,
          fecha: '3 OCT',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Leganés',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [],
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
          fecha: '14 OCT',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'U.D. Salamanca',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [],
            },
          ],
        },
        {
          numero: 10,
          fecha: '21 OCT',
          partidos: [
            {
              local: 'R.C. Recreativo de Huelva',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Rubén Suárez', minuto: "62'", equipo: 'visitante', codigo: 'ruben-suarez-del-rio' },
                { jugador: 'Óscar Pérez', minuto: "86'", equipo: 'visitante', codigo: 'oscar-perez-bovela' },
              ],
            },
          ],
        },
        {
          numero: 11,
          fecha: '28 OCT',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Sporting de Gijón',
              golesLocal: 0,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Lozano', minuto: "7'", equipo: 'visitante' },
                { jugador: 'Villa', minuto: "60'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 12,
          fecha: '4 NOV',
          partidos: [
            {
              local: 'C.D. Badajoz',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Pepín', minuto: "57'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 13,
          fecha: '7 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Numancia',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [],
            },
          ],
        },
        {
          numero: 14,
          fecha: '11 NOV',
          partidos: [
            {
              local: 'Albacete Balompié',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'José Vegar', minuto: "73'", equipo: 'local' },
                { jugador: 'Geni', minuto: "89'", equipo: 'visitante', codigo: 'eugenio-suarez-santos' },
              ],
            },
          ],
        },
        {
          numero: 15,
          fecha: '18 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Córdoba C.F.',
              golesLocal: 3,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Geni', minuto: "38'", equipo: 'local', codigo: 'eugenio-suarez-santos' },
                { jugador: 'Alfonso Sánchez', minuto: "44'", equipo: 'visitante' },
                { jugador: 'Óscar Álvarez', minuto: "49'", equipo: 'local', codigo: 'oscar-alvarez-sanjuan' },
                { jugador: 'Pablo Díaz', minuto: "89'", equipo: 'local', codigo: 'pablo-diaz-vazquez' },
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
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Ivars', minuto: "77'", equipo: 'local' },
                { jugador: 'Nino', minuto: "89'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 17,
          fecha: '2 DIC',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Murcia',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Jaime', minuto: "28'", equipo: 'local', codigo: 'jaime-jordan-de-urries-fernandez' },
                { jugador: 'Santamaría', minuto: "66'", equipo: 'local', codigo: 'sergio-santamaria-gonzalez' },
              ],
            },
          ],
        },
        {
          numero: 18,
          fecha: '9 DIC',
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
          numero: 19,
          fecha: '16 DIC',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Club Polideportivo Ejido',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Arpón', minuto: "71'", equipo: 'visitante' },
                { jugador: 'Pablo Díaz', minuto: "89'", equipo: 'local', codigo: 'pablo-diaz-vazquez' },
              ],
            },
          ],
        },
        {
          numero: 20,
          fecha: '23 DIC',
          partidos: [
            {
              local: 'Gimnàstic de Tarragona',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Ángel Cuéllar', minuto: "65'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 21,
          fecha: '5 ENE',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Xerez C.D.',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Onopko', minuto: "50'", equipo: 'local', codigo: 'viktor-savelyevich-onopko', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 22,
          fecha: '13 ENE',
          partidos: [
            {
              local: 'C.F. Extremadura',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Jesús Vázquez', minuto: "3'", equipo: 'local' },
                { jugador: 'Geni', minuto: "55'", equipo: 'visitante', codigo: 'eugenio-suarez-santos' },
              ],
            },
          ],
        },
        {
          numero: 23,
          fecha: '20 ENE',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Racing de Santander',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [],
            },
          ],
        },
        {
          numero: 24,
          fecha: '27 ENE',
          partidos: [
            {
              local: 'Burgos C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Jaime', minuto: "1'", equipo: 'visitante', codigo: 'jaime-jordan-de-urries-fernandez' },
                { jugador: 'Pendín', minuto: "57'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 25,
          fecha: '2 FEB',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Jaén C.F.',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [],
            },
          ],
        },
        {
          numero: 26,
          fecha: '6 FEB',
          partidos: [
            {
              local: 'S.D. Eibar',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Geni', minuto: "7'", equipo: 'visitante', codigo: 'eugenio-suarez-santos' },
                { jugador: 'Aldeondo', minuto: "60'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 27,
          fecha: '9 FEB',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Racing de Ferrol',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Delporte', minuto: "29'", equipo: 'visitante' },
                { jugador: 'Geni', minuto: "48'", equipo: 'local', codigo: 'eugenio-suarez-santos' },
                { jugador: 'Tomić', minuto: "84'", equipo: 'local', codigo: 'dorde-tomic' },
              ],
            },
          ],
        },
        {
          numero: 28,
          fecha: '16 FEB',
          partidos: [
            {
              local: 'C.D. Leganés',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 3,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Jaime', minuto: "10'", equipo: 'visitante', codigo: 'jaime-jordan-de-urries-fernandez' },
                { jugador: 'Jaime', minuto: "12'", equipo: 'visitante', codigo: 'jaime-jordan-de-urries-fernandez' },
                { jugador: 'Miguel Ángel', minuto: "71'", equipo: 'local' },
                { jugador: 'Geni', minuto: "80'", equipo: 'visitante', codigo: 'eugenio-suarez-santos', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 29,
          fecha: '24 FEB',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Levante U.D.',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Fúriga', minuto: "19'", equipo: 'visitante' },
                { jugador: 'Rubén Reyes', minuto: "61'", equipo: 'local', codigo: 'ruben-reyes-diaz' },
              ],
            },
          ],
        },
        {
          numero: 30,
          fecha: '3 MAR',
          partidos: [
            {
              local: 'U.D. Salamanca',
              visitante: 'Real Oviedo',
              golesLocal: 3,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Makukula', minuto: "52'", equipo: 'local' },
                { jugador: 'Gurrutxaga', minuto: "80'", equipo: 'local', tipo: 'propia' },
                { jugador: 'Robert', minuto: "90'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 31,
          fecha: '10 MAR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'R.C. Recreativo de Huelva',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Raúl Molina', minuto: "52'", equipo: 'visitante' },
                { jugador: 'Santamaría', minuto: "71'", equipo: 'local', codigo: 'sergio-santamaria-gonzalez' },
              ],
            },
          ],
        },
        {
          numero: 32,
          fecha: '17 MAR',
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
          numero: 33,
          fecha: '24 MAR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Badajoz',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Oli', minuto: "31'", equipo: 'local', codigo: 'oliverio-jesus-alvarez-gonzalez' },
              ],
            },
          ],
        },
        {
          numero: 34,
          fecha: '30 MAR',
          partidos: [
            {
              local: 'C.D. Numancia',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Aranda', minuto: "31'", equipo: 'local' },
                { jugador: 'Geni', minuto: "46'", equipo: 'visitante', codigo: 'eugenio-suarez-santos' },
                { jugador: 'Jaime', minuto: "53'", equipo: 'visitante', codigo: 'jaime-jordan-de-urries-fernandez' },
              ],
            },
          ],
        },
        {
          numero: 35,
          fecha: '7 ABR',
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
          numero: 36,
          fecha: '14 ABR',
          partidos: [
            {
              local: 'Córdoba C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Oli', minuto: "85'", equipo: 'visitante', codigo: 'oliverio-jesus-alvarez-gonzalez' },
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
              visitante: 'Elche C.F.',
              golesLocal: 3,
              golesVisitante: 6,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Meca', minuto: "2'", equipo: 'visitante' },
                { jugador: 'Benja', minuto: "24'", equipo: 'visitante' },
                { jugador: 'Meca', minuto: "34'", equipo: 'visitante' },
                { jugador: 'Serrano', minuto: "47'", equipo: 'visitante' },
                { jugador: 'Meca', minuto: "68'", equipo: 'visitante' },
                { jugador: 'Amieva', minuto: "73'", equipo: 'local', codigo: 'daniel-amieva-villa' },
                { jugador: 'Oli', minuto: "74'", equipo: 'local', codigo: 'oliverio-jesus-alvarez-gonzalez' },
                { jugador: 'Oli', minuto: "79'", equipo: 'local', codigo: 'oliverio-jesus-alvarez-gonzalez' },
                { jugador: 'Moreno', minuto: "88'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 38,
          fecha: '28 ABR',
          partidos: [
            {
              local: 'Real Murcia',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Aguilar', minuto: "45'", equipo: 'local', tipo: 'penalti' },
                { jugador: 'Javi Paredes', minuto: "47'", equipo: 'visitante', codigo: 'javier-paredes-arango' },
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
              visitante: 'Club Atlético de Madrid',
              golesLocal: 2,
              golesVisitante: 3,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Correa', minuto: "7'", equipo: 'visitante' },
                { jugador: 'Tomić', minuto: "27'", equipo: 'local', codigo: 'dorde-tomic' },
                { jugador: 'Carreras', minuto: "86'", equipo: 'visitante' },
                { jugador: 'Correa', minuto: "89'", equipo: 'visitante' },
                { jugador: 'Geni', minuto: "90'", equipo: 'local', codigo: 'eugenio-suarez-santos', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 40,
          fecha: '12 MAY',
          partidos: [
            {
              local: 'Club Polideportivo Ejido',
              visitante: 'Real Oviedo',
              golesLocal: 3,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Arpón', minuto: "22'", equipo: 'local' },
                { jugador: 'Arturo', minuto: "51'", equipo: 'local' },
                { jugador: 'Ángel Rodríguez', minuto: "81'", equipo: 'local' },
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
              visitante: 'Gimnàstic de Tarragona',
              golesLocal: 0,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Cuéllar', minuto: "19'", equipo: 'visitante' },
                { jugador: 'Dani Marín', minuto: "90'", equipo: 'visitante', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 42,
          fecha: '25 MAY',
          partidos: [
            {
              local: 'Xerez C.D.',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Óscar Pérez', minuto: "16'", equipo: 'visitante', codigo: 'oscar-perez-bovela', tipo: 'penalti' },
                { jugador: 'Mena', minuto: "67'", equipo: 'local' },
                { jugador: 'Mena', minuto: "81'", equipo: 'local' },
              ],
            },
          ],
        },
      ],
    },
    '1987-88': {
      jornadas: [
        {
          numero: 1,
          fecha: '29 AGO',
          partidos: [
            {
              local: 'Castilla C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [],
            },
          ],
        },
        {
          numero: 2,
          fecha: '6 SEP',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Tenerife',
              golesLocal: 3,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Elcacho', minuto: "20'", equipo: 'local', codigo: 'luis-elcacho-roda' },
                { jugador: 'Carlos', minuto: "46'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo' },
                { jugador: 'Berto', minuto: "89'", equipo: 'local', codigo: 'alberto-martinez-diaz' },
              ],
            },
          ],
        },
        {
          numero: 3,
          fecha: '13 SEP',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Elche C.F.',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Juliá', minuto: "82'", equipo: 'local', codigo: 'francisco-javier-julia-fontane' },
              ],
            },
          ],
        },
        {
          numero: 4,
          fecha: '20 SEP',
          partidos: [
            {
              local: 'C.D. Málaga',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Juanito', minuto: "16'", equipo: 'local' },
                { jugador: 'Carlos', minuto: "49'", equipo: 'visitante', codigo: 'carlos-antonio-munoz-cobo' },
                { jugador: 'Juliá', minuto: "55'", equipo: 'visitante', codigo: 'francisco-javier-julia-fontane' },
                { jugador: 'Rivas', minuto: "81'", equipo: 'local', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 5,
          fecha: '27 SEP',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Burgos C.F.',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Hevia', minuto: "19'", equipo: 'local', codigo: 'jesus-hevia-alvarez' },
              ],
            },
          ],
        },
        {
          numero: 6,
          fecha: '4 OCT',
          partidos: [
            {
              local: 'Racing de Santander',
              visitante: 'Real Oviedo',
              golesLocal: 4,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Carlos', minuto: "7'", equipo: 'visitante', codigo: 'carlos-antonio-munoz-cobo' },
                { jugador: 'Benito', minuto: "18'", equipo: 'local' },
                { jugador: 'Mauri', minuto: "35'", equipo: 'local' },
                { jugador: 'Aitor Martínez', minuto: "50'", equipo: 'local' },
                { jugador: 'Benito', minuto: "70'", equipo: 'local' },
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
              visitante: 'Barcelona Atlético',
              golesLocal: 1,
              golesVisitante: 3,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Albesa', minuto: "9'", equipo: 'visitante' },
                { jugador: 'Amor', minuto: "34'", equipo: 'visitante' },
                { jugador: 'Tocornal', minuto: "48'", equipo: 'local', codigo: 'fernando-tocornal-linares' },
                { jugador: 'Campuzano', minuto: "65'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 8,
          fecha: '25 OCT',
          partidos: [
            {
              local: 'C.D. Castellón',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Viña', minuto: "86'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 9,
          fecha: '1 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Bilbao Athletic',
              golesLocal: 2,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Carlos', minuto: "46'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo', tipo: 'penalti' },
                { jugador: 'Garitano', minuto: "55'", equipo: 'visitante', tipo: 'penalti' },
                { jugador: 'Berto', minuto: "58'", equipo: 'local', codigo: 'alberto-martinez-diaz' },
                { jugador: 'Garitano', minuto: "78'", equipo: 'visitante', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 10,
          fecha: '8 NOV',
          partidos: [
            {
              local: 'Sestao Sport Club',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Hicks', minuto: "35'", equipo: 'visitante', codigo: 'ramon-angel-maria-hicks-caceres' },
                { jugador: 'Sañudo', minuto: "42'", equipo: 'visitante', codigo: 'juan-antonio-sanudo-herrero' },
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
              visitante: 'R.C. Recreativo de Huelva',
              golesLocal: 5,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Hicks', minuto: "22'", equipo: 'local', codigo: 'ramon-angel-maria-hicks-caceres' },
                { jugador: 'Luzardo', minuto: "30'", equipo: 'visitante' },
                { jugador: 'Juliá', minuto: "48'", equipo: 'local', codigo: 'francisco-javier-julia-fontane', tipo: 'penalti' },
                { jugador: 'Herrero', minuto: "51'", equipo: 'local', codigo: 'enrique-herrero-cuartango' },
                { jugador: 'Tirado', minuto: "54'", equipo: 'visitante' },
                { jugador: 'Juliá', minuto: "76'", equipo: 'local', codigo: 'francisco-javier-julia-fontane' },
                { jugador: 'Juliá', minuto: "90'", equipo: 'local', codigo: 'francisco-javier-julia-fontane' },
              ],
            },
          ],
        },
        {
          numero: 12,
          fecha: '29 NOV',
          partidos: [
            {
              local: 'Xerez C.D.',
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
          numero: 13,
          fecha: '6 DIC',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Hércules C.F.',
              golesLocal: 4,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Tocornal', minuto: "14'", equipo: 'local', codigo: 'fernando-tocornal-linares' },
                { jugador: 'Carlos', minuto: "19'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo' },
                { jugador: 'Carlos', minuto: "73'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo' },
                { jugador: 'Carlos', minuto: "85'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 14,
          fecha: '13 DIC',
          partidos: [
            {
              local: 'Granada C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 4,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Juliá', minuto: "12'", equipo: 'visitante', codigo: 'francisco-javier-julia-fontane' },
                { jugador: 'Carlos', minuto: "19'", equipo: 'visitante', codigo: 'carlos-antonio-munoz-cobo' },
                { jugador: 'Ramón', minuto: "41'", equipo: 'local', tipo: 'penalti' },
                { jugador: 'Hicks', minuto: "49'", equipo: 'visitante', codigo: 'ramon-angel-maria-hicks-caceres' },
                { jugador: 'Carlos', minuto: "51'", equipo: 'visitante', codigo: 'carlos-antonio-munoz-cobo', tipo: 'penalti' },
                { jugador: 'Manolo', minuto: "86'", equipo: 'local', tipo: 'penalti' },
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
              visitante: 'R.C. Deportivo de La Coruña',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Donowa', minuto: "71'", equipo: 'visitante' },
                { jugador: 'Tocornal', minuto: "85'", equipo: 'local', codigo: 'fernando-tocornal-linares' },
              ],
            },
          ],
        },
        {
          numero: 16,
          fecha: '3 ENE',
          partidos: [
            {
              local: 'Rayo Vallecano',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Hicks', minuto: "42'", equipo: 'visitante', codigo: 'ramon-angel-maria-hicks-caceres' },
                { jugador: 'Sañudo', minuto: "52'", equipo: 'visitante', codigo: 'juan-antonio-sanudo-herrero' },
                { jugador: 'Azcona', minuto: "82'", equipo: 'local' },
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
              visitante: 'U.E. Figueres',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Juliá', minuto: "71'", equipo: 'local', codigo: 'francisco-javier-julia-fontane' },
              ],
            },
          ],
        },
        {
          numero: 18,
          fecha: '17 ENE',
          partidos: [
            {
              local: 'Cartagena F.C.',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Lucas', minuto: "24'", equipo: 'local' },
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
              visitante: 'U.E. Lleida',
              golesLocal: 3,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Tomás', minuto: "1'", equipo: 'local', codigo: 'tomas-gonzalez-rivera' },
                { jugador: 'Carlos', minuto: "35'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo', tipo: 'penalti' },
                { jugador: 'Carlos', minuto: "73'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo' },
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
              visitante: 'Castilla C.F.',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Aragón', minuto: "34'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 21,
          fecha: '7 FEB',
          partidos: [
            {
              local: 'C.D. Tenerife',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 3,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Hicks', minuto: "19'", equipo: 'visitante', codigo: 'ramon-angel-maria-hicks-caceres' },
                { jugador: 'Julio Suárez', minuto: "28'", equipo: 'visitante', tipo: 'propia' },
                { jugador: 'Carlos', minuto: "71'", equipo: 'visitante', codigo: 'carlos-antonio-munoz-cobo' },
                { jugador: 'Chalo', minuto: "88'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 22,
          fecha: '10 FEB',
          partidos: [
            {
              local: 'Elche C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Sixto', minuto: "70'", equipo: 'local', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 23,
          fecha: '14 FEB',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Málaga',
              golesLocal: 3,
              golesVisitante: 3,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Hicks', minuto: "14'", equipo: 'local', codigo: 'ramon-angel-maria-hicks-caceres' },
                { jugador: 'Juanito', minuto: "21'", equipo: 'visitante' },
                { jugador: 'Juliá', minuto: "24'", equipo: 'local', codigo: 'francisco-javier-julia-fontane' },
                { jugador: 'Husillos', minuto: "43'", equipo: 'visitante' },
                { jugador: 'Conde', minuto: "49'", equipo: 'local', codigo: 'carlos-conde-guardino' },
                { jugador: 'José Luis', minuto: "58'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 24,
          fecha: '21 FEB',
          partidos: [
            {
              local: 'Real Burgos C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Carlos', minuto: "92'", equipo: 'visitante', codigo: 'carlos-antonio-munoz-cobo', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 25,
          fecha: '28 FEB',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Racing de Santander',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Carlos', minuto: "30'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo' },
              ],
            },
          ],
        },
        {
          numero: 26,
          fecha: '6 MAR',
          partidos: [
            {
              local: 'Barcelona Atlético',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Milla', minuto: "87'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 27,
          fecha: '9 MAR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Castellón',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Hicks', minuto: "43'", equipo: 'local', codigo: 'ramon-angel-maria-hicks-caceres' },
                { jugador: 'Carlos', minuto: "65'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo' },
              ],
            },
          ],
        },
        {
          numero: 28,
          fecha: '13 MAR',
          partidos: [
            {
              local: 'Bilbao Athletic',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Jabo', minuto: "13'", equipo: 'local' },
                { jugador: 'Uribarrena', minuto: "62'", equipo: 'local' },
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
              visitante: 'Sestao Sport Club',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Ibáñez', minuto: "83'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 30,
          fecha: '27 MAR',
          partidos: [
            {
              local: 'R.C. Recreativo de Huelva',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Alzugaray', minuto: "9'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 31,
          fecha: '3 ABR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Xerez C.D.',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Luis Manuel', minuto: "68'", equipo: 'local', codigo: 'luis-manuel-arias-vega' },
              ],
            },
          ],
        },
        {
          numero: 32,
          fecha: '10 ABR',
          partidos: [
            {
              local: 'Hércules C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Radmanović', minuto: "85'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 33,
          fecha: '17 ABR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Granada C.F.',
              golesLocal: 3,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Blanco', minuto: "55'", equipo: 'local', codigo: 'vicente-blanco-brazales' },
                { jugador: 'Escudero', minuto: "64'", equipo: 'visitante' },
                { jugador: 'Carlos', minuto: "85'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo' },
                { jugador: 'Hicks', minuto: "89'", equipo: 'local', codigo: 'ramon-angel-maria-hicks-caceres' },
              ],
            },
          ],
        },
        {
          numero: 34,
          fecha: '24 ABR',
          partidos: [
            {
              local: 'R.C. Deportivo de La Coruña',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Vicente', minuto: "33'", equipo: 'local' },
                { jugador: 'Carlos', minuto: "53'", equipo: 'visitante', codigo: 'carlos-antonio-munoz-cobo' },
                { jugador: 'Carlos', minuto: "69'", equipo: 'visitante', codigo: 'carlos-antonio-munoz-cobo' },
                { jugador: 'Portela', minuto: "82'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 35,
          fecha: '1 MAY',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Rayo Vallecano',
              golesLocal: 3,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Carlos', minuto: "44'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo' },
                { jugador: 'Carlos', minuto: "60'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo' },
                { jugador: 'Carlos', minuto: "82'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo' },
              ],
            },
          ],
        },
        {
          numero: 36,
          fecha: '8 MAY',
          partidos: [
            {
              local: 'U.E. Figueres',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Sañudo', minuto: "10'", equipo: 'visitante', codigo: 'juan-antonio-sanudo-herrero' },
                { jugador: 'García Pitarch', minuto: "28'", equipo: 'local' },
                { jugador: 'Carlos', minuto: "74'", equipo: 'visitante', codigo: 'carlos-antonio-munoz-cobo' },
                { jugador: 'García Pitarch', minuto: "86'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 37,
          fecha: '15 MAY',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Cartagena F.C.',
              golesLocal: 3,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Carlos', minuto: "15'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo' },
                { jugador: 'Carlos', minuto: "19'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo' },
                { jugador: 'Bango', minuto: "62'", equipo: 'local', codigo: 'ricardo-gonzalez-bango' },
              ],
            },
          ],
        },
        {
          numero: 38,
          fecha: '22 MAY',
          partidos: [
            {
              local: 'U.E. Lleida',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Planelles', minuto: "3'", equipo: 'local' },
              ],
            },
          ],
        },
      ],
    },
    '1986-87': {
      jornadas: [
        {
          numero: 1,
          fecha: '31 AGO',
          partidos: [
            {
              local: 'Bilbao Athletic',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Herrero', minuto: "26'", equipo: 'visitante', codigo: 'enrique-herrero-cuartango' },
                { jugador: 'De Diego', minuto: "32'", equipo: 'local' },
                { jugador: 'De Diego', minuto: "47'", equipo: 'local' },
                { jugador: 'Hevia', minuto: "64'", equipo: 'visitante', codigo: 'jesus-hevia-alvarez' },
              ],
            },
          ],
        },
        {
          numero: 2,
          fecha: '6 SEP',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Sestao Sport Club',
              golesLocal: 0,
              golesVisitante: 3,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Sergio', minuto: "6'", equipo: 'visitante', tipo: 'penalti' },
                { jugador: 'Txelis', minuto: "66'", equipo: 'visitante' },
                { jugador: 'Aspiazu', minuto: "88'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 3,
          fecha: '10 SEP',
          partidos: [
            {
              local: 'Barcelona Atlético',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Corbalán', minuto: "30'", equipo: 'local' },
                { jugador: 'Ramírez', minuto: "78'", equipo: 'visitante', codigo: 'andres-ramirez-gandullo' },
              ],
            },
          ],
        },
        {
          numero: 4,
          fecha: '14 SEP',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Castellón',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Elcacho', minuto: "18'", equipo: 'local', codigo: 'luis-elcacho-roda' },
                { jugador: 'Manchado', minuto: "60'", equipo: 'visitante' },
                { jugador: 'Hevia', minuto: "79'", equipo: 'local', codigo: 'jesus-hevia-alvarez' },
              ],
            },
          ],
        },
        {
          numero: 5,
          fecha: '21 SEP',
          partidos: [
            {
              local: 'Cartagena F.C.',
              visitante: 'Real Oviedo',
              golesLocal: 3,
              golesVisitante: 3,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Tomás', minuto: "6'", equipo: 'visitante', codigo: 'tomas-gonzalez-rivera' },
                { jugador: 'Loren', minuto: "8'", equipo: 'local' },
                { jugador: 'Blanco', minuto: "10'", equipo: 'visitante', codigo: 'vicente-blanco-brazales' },
                { jugador: 'Andrés Fernández', minuto: "48'", equipo: 'local', tipo: 'penalti' },
                { jugador: 'Loren', minuto: "52'", equipo: 'local' },
                { jugador: 'Ramírez', minuto: "77'", equipo: 'visitante', codigo: 'andres-ramirez-gandullo' },
              ],
            },
          ],
        },
        {
          numero: 6,
          fecha: '28 SEP',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Castilla C.F.',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Gorriarán', minuto: "78'", equipo: 'local', codigo: 'antonio-gorriaran-laza', tipo: 'penalti' },
                { jugador: 'Pinki', minuto: "88'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 7,
          fecha: '4 OCT',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'R.C. Deportivo de La Coruña',
              golesLocal: 3,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Ramírez', minuto: "1'", equipo: 'local', codigo: 'andres-ramirez-gandullo' },
                { jugador: 'Hevia', minuto: "47'", equipo: 'local', codigo: 'jesus-hevia-alvarez' },
                { jugador: 'Vicente', minuto: "48'", equipo: 'visitante' },
                { jugador: 'Tomás', minuto: "89'", equipo: 'local', codigo: 'tomas-gonzalez-rivera' },
              ],
            },
          ],
        },
        {
          numero: 8,
          fecha: '8 OCT',
          partidos: [
            {
              local: 'Hércules C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 4,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Mestre', minuto: "3'", equipo: 'local' },
                { jugador: 'Reces', minuto: "42'", equipo: 'local' },
                { jugador: 'Latorre', minuto: "53'", equipo: 'local' },
                { jugador: 'Corchado', minuto: "69'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 9,
          fecha: '12 OCT',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'R.C. Recreativo de Huelva',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Márquez', minuto: "20'", equipo: 'visitante' },
                { jugador: 'Hevia', minuto: "56'", equipo: 'local', codigo: 'jesus-hevia-alvarez' },
                { jugador: 'Tomás', minuto: "70'", equipo: 'local', codigo: 'tomas-gonzalez-rivera' },
              ],
            },
          ],
        },
        {
          numero: 10,
          fecha: '19 OCT',
          partidos: [
            {
              local: 'C.D. Logroñés',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Campbell', minuto: "48'", equipo: 'local' },
                { jugador: 'Latapia', minuto: "90'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 11,
          fecha: '26 OCT',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Málaga',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Herrera', minuto: "1'", equipo: 'local', codigo: 'juan-carlos-lopez-perez' },
              ],
            },
          ],
        },
        {
          numero: 12,
          fecha: '2 NOV',
          partidos: [
            {
              local: 'U.E. Figueres',
              visitante: 'Real Oviedo',
              golesLocal: 3,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Valdo', minuto: "27'", equipo: 'local' },
                { jugador: 'Valdo', minuto: "58'", equipo: 'local' },
                { jugador: 'Blanco', minuto: "66'", equipo: 'visitante', codigo: 'vicente-blanco-brazales' },
                { jugador: 'Bayona', minuto: "88'", equipo: 'local', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 13,
          fecha: '9 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Valencia C.F.',
              golesLocal: 0,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Arroyo', minuto: "60'", equipo: 'visitante' },
                { jugador: 'Fernando', minuto: "80'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 14,
          fecha: '16 NOV',
          partidos: [
            {
              local: 'R.C. Celta de Vigo',
              visitante: 'Real Oviedo',
              golesLocal: 3,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Camilo', minuto: "5'", equipo: 'local' },
                { jugador: 'Pichi Lucas', minuto: "45'", equipo: 'local' },
                { jugador: 'Pichi Lucas', minuto: "51'", equipo: 'local' },
                { jugador: 'García Barrero', minuto: "79'", equipo: 'visitante', codigo: 'santiago-garcia-barrero' },
              ],
            },
          ],
        },
        {
          numero: 15,
          fecha: '23 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Xerez C.D.',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Botubot', minuto: "57'", equipo: 'visitante' },
                { jugador: 'Ramírez', minuto: "77'", equipo: 'local', codigo: 'andres-ramirez-gandullo' },
              ],
            },
          ],
        },
        {
          numero: 16,
          fecha: '7 DIC',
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
          numero: 17,
          fecha: '14 DIC',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Elche C.F.',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [],
            },
          ],
        },
        {
          numero: 18,
          fecha: '17 DIC',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Bilbao Athletic',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [],
            },
          ],
        },
        {
          numero: 19,
          fecha: '21 DIC',
          partidos: [
            {
              local: 'Sestao Sport Club',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Mendilibar', minuto: "40'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 20,
          fecha: '28 DIC',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Barcelona Atlético',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Sergi', minuto: "7'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 21,
          fecha: '4 ENE',
          partidos: [
            {
              local: 'C.D. Castellón',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Tomás', minuto: "22'", equipo: 'visitante', codigo: 'tomas-gonzalez-rivera' },
                { jugador: 'Fontana', minuto: "47'", equipo: 'local' },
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
              visitante: 'Cartagena F.C.',
              golesLocal: 4,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Tomás', minuto: "26'", equipo: 'local', codigo: 'tomas-gonzalez-rivera' },
                { jugador: 'Hevia', minuto: "47'", equipo: 'local', codigo: 'jesus-hevia-alvarez' },
                { jugador: 'Juliá', minuto: "53'", equipo: 'local', codigo: 'francisco-javier-julia-fontane' },
                { jugador: 'Thompson', minuto: "83'", equipo: 'local', codigo: 'keith-anthony-thompson-oconer' },
              ],
            },
          ],
        },
        {
          numero: 23,
          fecha: '17 ENE',
          partidos: [
            {
              local: 'Castilla C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Salmerón', minuto: "89'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 24,
          fecha: '25 ENE',
          partidos: [
            {
              local: 'R.C. Deportivo de La Coruña',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Verón', minuto: "29'", equipo: 'local', tipo: 'penalti' },
                { jugador: 'Thompson', minuto: "69'", equipo: 'visitante', codigo: 'keith-anthony-thompson-oconer' },
              ],
            },
          ],
        },
        {
          numero: 25,
          fecha: '1 FEB',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Hércules C.F.',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Mestre', minuto: "50'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 26,
          fecha: '8 FEB',
          partidos: [
            {
              local: 'R.C. Recreativo de Huelva',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Herrero', minuto: "36'", equipo: 'local', codigo: 'enrique-herrero-cuartango', tipo: 'propia' },
                { jugador: 'Alzugaray', minuto: "85'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 27,
          fecha: '15 FEB',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Logroñés',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Adriano Cano', minuto: "40'", equipo: 'local', tipo: 'propia' },
                { jugador: 'Hevia', minuto: "55'", equipo: 'local', codigo: 'jesus-hevia-alvarez' },
                { jugador: 'Adolfo Muñoz', minuto: "81'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 28,
          fecha: '22 FEB',
          partidos: [
            {
              local: 'C.D. Málaga',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 3,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Gorriarán', minuto: "37'", equipo: 'visitante', codigo: 'antonio-gorriaran-laza' },
                { jugador: 'Hevia', minuto: "47'", equipo: 'visitante', codigo: 'jesus-hevia-alvarez' },
                { jugador: 'Husillos', minuto: "49'", equipo: 'local' },
                { jugador: 'Marcucci', minuto: "53'", equipo: 'visitante', codigo: 'daniel-marcelo-marcucci-marin' },
                { jugador: 'Jose Hurtado', minuto: "57'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 29,
          fecha: '1 MAR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'U.E. Figueres',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Marcucci', minuto: "18'", equipo: 'local', codigo: 'daniel-marcelo-marcucci-marin' },
              ],
            },
          ],
        },
        {
          numero: 30,
          fecha: '8 MAR',
          partidos: [
            {
              local: 'Valencia C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 4,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Voro', minuto: "19'", equipo: 'local' },
                { jugador: 'Alcañiz', minuto: "31'", equipo: 'local' },
                { jugador: 'García Barrero', minuto: "53'", equipo: 'visitante', codigo: 'santiago-garcia-barrero' },
                { jugador: 'Subirats', minuto: "60'", equipo: 'local' },
                { jugador: 'Fernando', minuto: "72'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 31,
          fecha: '15 MAR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'R.C. Celta de Vigo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Juliá', minuto: "80'", equipo: 'local', codigo: 'francisco-javier-julia-fontane' },
              ],
            },
          ],
        },
        {
          numero: 32,
          fecha: '22 MAR',
          partidos: [
            {
              local: 'Xerez C.D.',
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
          fecha: '25 MAR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Rayo Vallecano',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Perdomo', minuto: "31'", equipo: 'visitante' },
                { jugador: 'Juliá', minuto: "42'", equipo: 'local', codigo: 'francisco-javier-julia-fontane' },
              ],
            },
          ],
        },
        {
          numero: 34,
          fecha: '5 ABR',
          partidos: [
            {
              local: 'Elche C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Lasaosa', minuto: "46'", equipo: 'local' },
                { jugador: 'Boria', minuto: "86'", equipo: 'local' },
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
              visitante: 'Castilla C.F.',
              golesLocal: 3,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Hevia', minuto: "3'", equipo: 'local', codigo: 'jesus-hevia-alvarez' },
                { jugador: 'Marcucci', minuto: "11'", equipo: 'local', codigo: 'daniel-marcelo-marcucci-marin' },
                { jugador: 'Berto', minuto: "14'", equipo: 'local', codigo: 'alberto-martinez-diaz' },
                { jugador: 'Maqueda', minuto: "19'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 36,
          fecha: '19 ABR',
          partidos: [
            {
              local: 'Barcelona Atlético',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Julio', minuto: "15'", equipo: 'local' },
                { jugador: 'Villarroya', minuto: "57'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 37,
          fecha: '3 MAY',
          partidos: [
            {
              local: 'Xerez C.D.',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Tomás', minuto: "86'", equipo: 'visitante', codigo: 'tomas-gonzalez-rivera' },
                { jugador: 'Ruiz-Mateos', minuto: "91'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 38,
          fecha: '10 MAY',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'U.E. Figueres',
              golesLocal: 0,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Forcadell', minuto: "75'", equipo: 'visitante' },
                { jugador: 'Paco Martínez', minuto: "78'", equipo: 'visitante', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 39,
          fecha: '17 MAY',
          partidos: [
            {
              local: 'Cartagena F.C.',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Huertas', minuto: "84'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 40,
          fecha: '23 MAY',
          partidos: [
            {
              local: 'Castilla C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 5,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Aragón', minuto: "12'", equipo: 'local' },
                { jugador: 'Losada', minuto: "15'", equipo: 'local', tipo: 'penalti' },
                { jugador: 'Marcucci', minuto: "51'", equipo: 'visitante', codigo: 'daniel-marcelo-marcucci-marin' },
                { jugador: 'Juliá', minuto: "54'", equipo: 'visitante', codigo: 'francisco-javier-julia-fontane' },
                { jugador: 'Marcucci', minuto: "73'", equipo: 'visitante', codigo: 'daniel-marcelo-marcucci-marin' },
                { jugador: 'Juanito', minuto: "80'", equipo: 'visitante', codigo: 'juan-antonio-felipe-gallego' },
                { jugador: 'Berto', minuto: "86'", equipo: 'visitante', codigo: 'alberto-martinez-diaz' },
              ],
            },
          ],
        },
        {
          numero: 41,
          fecha: '31 MAY',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Barcelona Atlético',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'García Barrero', minuto: "6'", equipo: 'local', codigo: 'santiago-garcia-barrero' },
                { jugador: 'Thompson', minuto: "15'", equipo: 'local', codigo: 'keith-anthony-thompson-oconer' },
                { jugador: 'Gonzalo', minuto: "83'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 42,
          fecha: '7 JUN',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Xerez C.D.',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Moreno', minuto: "15'", equipo: 'visitante' },
                { jugador: 'Juliá', minuto: "29'", equipo: 'local', codigo: 'francisco-javier-julia-fontane' },
                { jugador: 'Marcucci', minuto: "42'", equipo: 'local', codigo: 'daniel-marcelo-marcucci-marin' },
              ],
            },
          ],
        },
        {
          numero: 43,
          fecha: '13 JUN',
          partidos: [
            {
              local: 'U.E. Figueres',
              visitante: 'Real Oviedo',
              golesLocal: 3,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Bayona', minuto: "22'", equipo: 'local' },
                { jugador: 'Valentín', minuto: "60'", equipo: 'local' },
                { jugador: 'Luis Manuel', minuto: "89'", equipo: 'local', codigo: 'luis-manuel-arias-vega', tipo: 'propia' },
              ],
            },
          ],
        },
        {
          numero: 44,
          fecha: '21 JUN',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Cartagena F.C.',
              golesLocal: 4,
              golesVisitante: 4,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Juliá', minuto: "11'", equipo: 'local', codigo: 'francisco-javier-julia-fontane', tipo: 'penalti' },
                { jugador: 'Juliá', minuto: "48'", equipo: 'local', codigo: 'francisco-javier-julia-fontane' },
                { jugador: 'Andrés Fernández', minuto: "50'", equipo: 'visitante', tipo: 'penalti' },
                { jugador: 'Loren', minuto: "55'", equipo: 'visitante' },
                { jugador: 'Herrera', minuto: "56'", equipo: 'local', codigo: 'juan-carlos-lopez-perez' },
                { jugador: 'Santís', minuto: "60'", equipo: 'visitante' },
                { jugador: 'Thompson', minuto: "65'", equipo: 'local', codigo: 'keith-anthony-thompson-oconer' },
                { jugador: 'Santís', minuto: "80'", equipo: 'visitante' },
              ],
            },
          ],
        },
      ],
    },
    '1985-86': {
      jornadas: [
        {
          numero: 1,
          fecha: '1 SEP',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Tenerife',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Leiva', minuto: "5'", equipo: 'local', codigo: 'antonio-leiva-galisteo' },
                { jugador: 'Julio Suárez', minuto: "12'", equipo: 'visitante' },
                { jugador: 'Juliá', minuto: "43'", equipo: 'local', codigo: 'francisco-javier-julia-fontane' },
              ],
            },
          ],
        },
        {
          numero: 2,
          fecha: '8 SEP',
          partidos: [
            {
              local: 'Real Murcia',
              visitante: 'Real Oviedo',
              golesLocal: 5,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Tocornal', minuto: "55'", equipo: 'local' },
                { jugador: 'Delgado', minuto: "62'", equipo: 'local' },
                { jugador: 'Tocornal', minuto: "64'", equipo: 'local' },
                { jugador: 'Tocornal', minuto: "72'", equipo: 'local' },
                { jugador: 'Víctor', minuto: "77'", equipo: 'local' },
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
              visitante: 'C.D. Castellón',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Alcañiz', minuto: "72'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 4,
          fecha: '22 SEP',
          partidos: [
            {
              local: 'Barcelona Atlético',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Manolo', minuto: "53'", equipo: 'local', tipo: 'penalti' },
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
              visitante: 'C.D. Málaga',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'García Barrero', minuto: "74'", equipo: 'local', codigo: 'santiago-garcia-barrero' },
              ],
            },
          ],
        },
        {
          numero: 6,
          fecha: '6 OCT',
          partidos: [
            {
              local: 'Deportivo Aragón',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Roberto', minuto: "70'", equipo: 'local' },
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
              visitante: 'Atlético Madrileño',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Tomás', minuto: "3'", equipo: 'local', codigo: 'tomas-gonzalez-rivera' },
              ],
            },
          ],
        },
        {
          numero: 8,
          fecha: '20 OCT',
          partidos: [
            {
              local: 'Sestao Sport Club',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Herrera', minuto: "17'", equipo: 'visitante', codigo: 'juan-carlos-lopez-perez' },
                { jugador: 'Herrera', minuto: "24'", equipo: 'visitante', codigo: 'juan-carlos-lopez-perez' },
              ],
            },
          ],
        },
        {
          numero: 9,
          fecha: '27 OCT',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'R.C.D. Mallorca',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Magdaleno', minuto: "15'", equipo: 'visitante' },
                { jugador: 'Thompson', minuto: "69'", equipo: 'local', codigo: 'keith-anthony-thompson-oconer' },
                { jugador: 'Magdaleno', minuto: "80'", equipo: 'visitante', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 10,
          fecha: '3 NOV',
          partidos: [
            {
              local: 'C.D. Logroñés',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Comas', minuto: "74'", equipo: 'local' },
                { jugador: 'Rus', minuto: "90'", equipo: 'local' },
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
              visitante: 'Bilbao Athletic',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Herrero', minuto: "45'", equipo: 'visitante', codigo: 'enrique-herrero-cuartango', tipo: 'propia' },
                { jugador: 'Tomás', minuto: "91'", equipo: 'local', codigo: 'tomas-gonzalez-rivera' },
              ],
            },
          ],
        },
        {
          numero: 12,
          fecha: '17 NOV',
          partidos: [
            {
              local: 'C.E. Sabadell',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Blanco', minuto: "43'", equipo: 'visitante', codigo: 'vicente-blanco-brazales' },
              ],
            },
          ],
        },
        {
          numero: 13,
          fecha: '24 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Elche C.F.',
              golesLocal: 3,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Herrera', minuto: "4'", equipo: 'local', codigo: 'juan-carlos-lopez-perez' },
                { jugador: 'Blanco', minuto: "28'", equipo: 'local', codigo: 'vicente-blanco-brazales', tipo: 'penalti' },
                { jugador: 'Thompson', minuto: "42'", equipo: 'local', codigo: 'keith-anthony-thompson-oconer' },
              ],
            },
          ],
        },
        {
          numero: 14,
          fecha: '1 DIC',
          partidos: [
            {
              local: 'Cartagena F.C.',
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
          fecha: '8 DIC',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'R.C. Recreativo de Huelva',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Alzugaray', minuto: "53'", equipo: 'visitante' },
                { jugador: 'Thompson', minuto: "76'", equipo: 'local', codigo: 'keith-anthony-thompson-oconer' },
              ],
            },
          ],
        },
        {
          numero: 16,
          fecha: '15 DIC',
          partidos: [
            {
              local: 'Rayo Vallecano',
              visitante: 'Real Oviedo',
              golesLocal: 3,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Capón', minuto: "20'", equipo: 'local' },
                { jugador: 'Mendizábal', minuto: "26'", equipo: 'local', tipo: 'penalti' },
                { jugador: 'Soto', minuto: "34'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 17,
          fecha: '22 DIC',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Castilla C.F.',
              golesLocal: 3,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Thompson', minuto: "54'", equipo: 'local', codigo: 'keith-anthony-thompson-oconer' },
                { jugador: 'Juliá', minuto: "64'", equipo: 'local', codigo: 'francisco-javier-julia-fontane' },
                { jugador: 'Blanco', minuto: "90'", equipo: 'local', codigo: 'vicente-blanco-brazales', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 18,
          fecha: '29 DIC',
          partidos: [
            {
              local: 'R.C. Deportivo de La Coruña',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'José Luis', minuto: "11'", equipo: 'local' },
                { jugador: 'Blanco', minuto: "17'", equipo: 'visitante', codigo: 'vicente-blanco-brazales' },
                { jugador: 'Verón', minuto: "45'", equipo: 'local' },
                { jugador: 'Tomás', minuto: "53'", equipo: 'visitante', codigo: 'tomas-gonzalez-rivera' },
              ],
            },
          ],
        },
        {
          numero: 19,
          fecha: '5 ENE',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Albacete Balompié',
              golesLocal: 5,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Muñoz', minuto: "38'", equipo: 'local', codigo: 'fernando-munoz-rodriguez' },
                { jugador: 'García Barrero', minuto: "57'", equipo: 'local', codigo: 'santiago-garcia-barrero' },
                { jugador: 'García Barrero', minuto: "67'", equipo: 'local', codigo: 'santiago-garcia-barrero' },
                { jugador: 'Juliá', minuto: "74'", equipo: 'local', codigo: 'francisco-javier-julia-fontane' },
                { jugador: 'Cazaurang', minuto: "78'", equipo: 'visitante' },
                { jugador: 'Joaquín', minuto: "85'", equipo: 'local', codigo: 'joaquin-alonso-vazquez' },
              ],
            },
          ],
        },
        {
          numero: 20,
          fecha: '13 ENE',
          partidos: [
            {
              local: 'C.D. Tenerife',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Blanco', minuto: "23'", equipo: 'visitante', codigo: 'vicente-blanco-brazales' },
                { jugador: 'Toño', minuto: "30'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 21,
          fecha: '19 ENE',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Murcia',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Moyano', minuto: "10'", equipo: 'visitante' },
                { jugador: 'Tomás', minuto: "46'", equipo: 'local', codigo: 'tomas-gonzalez-rivera' },
              ],
            },
          ],
        },
        {
          numero: 22,
          fecha: '26 ENE',
          partidos: [
            {
              local: 'C.D. Castellón',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Ibeas', minuto: "32'", equipo: 'local' },
                { jugador: 'Alcañiz', minuto: "72'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 23,
          fecha: '2 FEB',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Barcelona Atlético',
              golesLocal: 3,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Herrera', minuto: "39'", equipo: 'local', codigo: 'juan-carlos-lopez-perez' },
                { jugador: 'Manolo', minuto: "77'", equipo: 'visitante' },
                { jugador: 'Blanco', minuto: "86'", equipo: 'local', codigo: 'vicente-blanco-brazales' },
                { jugador: 'Muñoz', minuto: "86'", equipo: 'local', codigo: 'fernando-munoz-rodriguez' },
              ],
            },
          ],
        },
        {
          numero: 24,
          fecha: '9 FEB',
          partidos: [
            {
              local: 'C.D. Málaga',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Husillos', minuto: "12'", equipo: 'local' },
                { jugador: 'Blanco', minuto: "32'", equipo: 'visitante', codigo: 'vicente-blanco-brazales', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 25,
          fecha: '16 FEB',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Deportivo Aragón',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Herrera', minuto: "3'", equipo: 'local', codigo: 'juan-carlos-lopez-perez' },
              ],
            },
          ],
        },
        {
          numero: 26,
          fecha: '23 FEB',
          partidos: [
            {
              local: 'Atlético Madrileño',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 3,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Tomás', minuto: "18'", equipo: 'visitante', codigo: 'tomas-gonzalez-rivera' },
                { jugador: 'Ramírez', minuto: "56'", equipo: 'visitante', codigo: 'andres-ramirez-gandullo' },
                { jugador: 'García Barrero', minuto: "80'", equipo: 'visitante', codigo: 'santiago-garcia-barrero' },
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
              visitante: 'Sestao Sport Club',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Blanco', minuto: "54'", equipo: 'local', codigo: 'vicente-blanco-brazales', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 28,
          fecha: '9 MAR',
          partidos: [
            {
              local: 'R.C.D. Mallorca',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Mantilla', minuto: "62'", equipo: 'local' },
                { jugador: 'Magdaleno', minuto: "80'", equipo: 'local' },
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
              visitante: 'C.D. Logroñés',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Albis', minuto: "49'", equipo: 'visitante' },
                { jugador: 'Blanco', minuto: "70'", equipo: 'local', codigo: 'vicente-blanco-brazales', tipo: 'penalti' },
                { jugador: 'Berto', minuto: "85'", equipo: 'local', codigo: 'alberto-martinez-diaz' },
              ],
            },
          ],
        },
        {
          numero: 30,
          fecha: '23 MAR',
          partidos: [
            {
              local: 'Bilbao Athletic',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'De Diego', minuto: "13'", equipo: 'local' },
                { jugador: 'Tomás', minuto: "49'", equipo: 'visitante', codigo: 'tomas-gonzalez-rivera' },
                { jugador: 'Ayarza', minuto: "69'", equipo: 'local' },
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
              visitante: 'C.E. Sabadell',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [],
            },
          ],
        },
        {
          numero: 32,
          fecha: '6 ABR',
          partidos: [
            {
              local: 'Elche C.F.',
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
          fecha: '13 ABR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Cartagena F.C.',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Thompson', minuto: "31'", equipo: 'local', codigo: 'keith-anthony-thompson-oconer' },
                { jugador: 'Herrera', minuto: "34'", equipo: 'local', codigo: 'juan-carlos-lopez-perez' },
              ],
            },
          ],
        },
        {
          numero: 34,
          fecha: '20 ABR',
          partidos: [
            {
              local: 'R.C. Recreativo de Huelva',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Higinio', minuto: "43'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 35,
          fecha: '27 ABR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Rayo Vallecano',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'García Barrero', minuto: "51'", equipo: 'local', codigo: 'santiago-garcia-barrero' },
                { jugador: 'Trobbiani', minuto: "71'", equipo: 'visitante' },
                { jugador: 'Herrero', minuto: "89'", equipo: 'local', codigo: 'enrique-herrero-cuartango' },
              ],
            },
          ],
        },
        {
          numero: 36,
          fecha: '4 MAY',
          partidos: [
            {
              local: 'Castilla C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 3,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'De las Heras', minuto: "13'", equipo: 'local' },
                { jugador: 'Juliá', minuto: "40'", equipo: 'visitante', codigo: 'francisco-javier-julia-fontane' },
                { jugador: 'Juliá', minuto: "60'", equipo: 'visitante', codigo: 'francisco-javier-julia-fontane' },
                { jugador: 'Mel', minuto: "67'", equipo: 'local' },
                { jugador: 'Segundo', minuto: "82'", equipo: 'visitante', codigo: 'segundo-garcia-cordero' },
              ],
            },
          ],
        },
        {
          numero: 37,
          fecha: '11 MAY',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'R.C. Deportivo de La Coruña',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Blanco', minuto: "72'", equipo: 'local', codigo: 'vicente-blanco-brazales', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 38,
          fecha: '18 MAY',
          partidos: [
            {
              local: 'Albacete Balompié',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [],
            },
          ],
        },
      ],
    },
    '1984-85': {
      jornadas: [
        {
          numero: 1,
          fecha: '2 SEP',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Bilbao Athletic',
              golesLocal: 2,
              golesVisitante: 3,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Agiriano', minuto: "31'", equipo: 'visitante' },
                { jugador: 'Lope Acosta', minuto: "35'", equipo: 'local', codigo: 'cristobal-lope-acosta-lorenzo' },
                { jugador: 'Elgezabal', minuto: "69'", equipo: 'visitante' },
                { jugador: 'Blanco', minuto: "74'", equipo: 'local', codigo: 'vicente-blanco-brazales', tipo: 'penalti' },
                { jugador: 'Joseba Aguirre', minuto: "81'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 2,
          fecha: '9 SEP',
          partidos: [
            {
              local: 'R.C. Recreativo de Huelva',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Gabi', minuto: "23'", equipo: 'local' },
                { jugador: 'Nené Ballina', minuto: "65'", equipo: 'visitante', codigo: 'jose-antonio-ballina-aviles' },
                { jugador: 'Nené Ballina', minuto: "85'", equipo: 'visitante', codigo: 'jose-antonio-ballina-aviles' },
                { jugador: 'Vázquez', minuto: "90'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 3,
          fecha: '1 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Castilla C.F.',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [],
            },
          ],
        },
        {
          numero: 4,
          fecha: '23 SEP',
          partidos: [
            {
              local: 'C.D. Castellón',
              visitante: 'Real Oviedo',
              golesLocal: 5,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Ibeas', minuto: "34'", equipo: 'local' },
                { jugador: 'Mestre', minuto: "35'", equipo: 'local' },
                { jugador: 'Mestre', minuto: "39'", equipo: 'local', tipo: 'penalti' },
                { jugador: 'Ibeas', minuto: "54'", equipo: 'local' },
                { jugador: 'Muñoz', minuto: "60'", equipo: 'visitante', codigo: 'fernando-munoz-rodriguez' },
                { jugador: 'Botella', minuto: "70'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 5,
          fecha: '30 SEP',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Logroñés',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Camaño', minuto: "4'", equipo: 'local', codigo: 'alejandro-gustavo-camano-tolosa' },
                { jugador: 'Chechu', minuto: "5'", equipo: 'visitante' },
                { jugador: 'Blanco', minuto: "77'", equipo: 'local', codigo: 'vicente-blanco-brazales' },
              ],
            },
          ],
        },
        {
          numero: 6,
          fecha: '7 OCT',
          partidos: [
            {
              local: 'R.C.D. Mallorca',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Higuera', minuto: "42'", equipo: 'local' },
                { jugador: 'Riado', minuto: "50'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 7,
          fecha: '14 OCT',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'U.D. Las Palmas',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Farias', minuto: "24'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 8,
          fecha: '21 OCT',
          partidos: [
            {
              local: 'C.F. Lorca Deportiva',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Cabral', minuto: "40'", equipo: 'local', tipo: 'penalti' },
                { jugador: 'Urrecho', minuto: "80'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 9,
          fecha: '28 OCT',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Cádiz C.F.',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Mejías', minuto: "19'", equipo: 'visitante' },
                { jugador: 'Santi', minuto: "32'", equipo: 'local', codigo: 'santiago-llorente-galvez' },
              ],
            },
          ],
        },
        {
          numero: 10,
          fecha: '4 NOV',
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
          numero: 11,
          fecha: '11 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.F. Calvo Sotelo',
              golesLocal: 4,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Lope Acosta', minuto: "13'", equipo: 'local', codigo: 'cristobal-lope-acosta-lorenzo' },
                { jugador: 'Blanco', minuto: "19'", equipo: 'local', codigo: 'vicente-blanco-brazales' },
                { jugador: 'Hevia', minuto: "60'", equipo: 'local', codigo: 'jesus-hevia-alvarez' },
                { jugador: 'García Barrero', minuto: "65'", equipo: 'local', codigo: 'santiago-garcia-barrero' },
              ],
            },
          ],
        },
        {
          numero: 12,
          fecha: '18 NOV',
          partidos: [
            {
              local: 'Cartagena F.C.',
              visitante: 'Real Oviedo',
              golesLocal: 3,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'García Barrero', minuto: "7'", equipo: 'visitante', codigo: 'santiago-garcia-barrero' },
                { jugador: 'Pedro González', minuto: "39'", equipo: 'local' },
                { jugador: 'Blanco', minuto: "55'", equipo: 'visitante', codigo: 'vicente-blanco-brazales' },
                { jugador: 'Andrés Fernández', minuto: "73'", equipo: 'local' },
                { jugador: 'Andrés Fernández', minuto: "83'", equipo: 'local', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 13,
          fecha: '25 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Granada C.F.',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Lope Acosta', minuto: "19'", equipo: 'local', codigo: 'cristobal-lope-acosta-lorenzo' },
              ],
            },
          ],
        },
        {
          numero: 14,
          fecha: '2 DIC',
          partidos: [
            {
              local: 'Atlético Madrileño',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Lope Acosta', minuto: "26'", equipo: 'visitante', codigo: 'cristobal-lope-acosta-lorenzo' },
                { jugador: 'Miguelín', minuto: "60'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 15,
          fecha: '8 DIC',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.E. Sabadell',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Manolo', minuto: "20'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 16,
          fecha: '16 DIC',
          partidos: [
            {
              local: 'Barcelona Atlético',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Juanito', minuto: "23'", equipo: 'visitante', codigo: 'juan-antonio-felipe-gallego' },
                { jugador: 'Pedraza', minuto: "25'", equipo: 'local', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 17,
          fecha: '22 DIC',
          partidos: [
            {
              local: 'C.D. Tenerife',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'García Barrero', minuto: "11'", equipo: 'visitante', codigo: 'santiago-garcia-barrero' },
                { jugador: 'Luis', minuto: "73'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 18,
          fecha: '30 DIC',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'U.D. Salamanca',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Juanito', minuto: "67'", equipo: 'local', codigo: 'juan-antonio-felipe-gallego' },
              ],
            },
          ],
        },
        {
          numero: 19,
          fecha: '6 ENE',
          partidos: [
            {
              local: 'R.C. Deportivo de La Coruña',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'García', minuto: "30'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 20,
          fecha: '14 ENE',
          partidos: [
            {
              local: 'Bilbao Athletic',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Txirri', minuto: "50'", equipo: 'local' },
                { jugador: 'Segundo', minuto: "65'", equipo: 'visitante', codigo: 'segundo-garcia-cordero' },
              ],
            },
          ],
        },
        {
          numero: 21,
          fecha: '20 ENE',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'R.C. Recreativo de Huelva',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Herrero', minuto: "57'", equipo: 'local', codigo: 'enrique-herrero-cuartango' },
              ],
            },
          ],
        },
        {
          numero: 22,
          fecha: '26 ENE',
          partidos: [
            {
              local: 'Castilla C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Eizmendi', minuto: "47'", equipo: 'visitante', codigo: 'jose-ramon-eizmendi-urdangarin' },
                { jugador: 'Lope Acosta', minuto: "60'", equipo: 'visitante', codigo: 'cristobal-lope-acosta-lorenzo' },
              ],
            },
          ],
        },
        {
          numero: 23,
          fecha: '3 FEB',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Castellón',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Herrero', minuto: "17'", equipo: 'local', codigo: 'enrique-herrero-cuartango' },
              ],
            },
          ],
        },
        {
          numero: 24,
          fecha: '10 FEB',
          partidos: [
            {
              local: 'C.D. Logroñés',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Chechu', minuto: "13'", equipo: 'local' },
                { jugador: 'Lotina', minuto: "36'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 25,
          fecha: '17 FEB',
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
          numero: 26,
          fecha: '23 FEB',
          partidos: [
            {
              local: 'U.D. Las Palmas',
              visitante: 'Real Oviedo',
              golesLocal: 4,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Contreras', minuto: "32'", equipo: 'local' },
                { jugador: 'García Barrero', minuto: "35'", equipo: 'visitante', codigo: 'santiago-garcia-barrero' },
                { jugador: 'Santís', minuto: "61'", equipo: 'local' },
                { jugador: 'Santís', minuto: "75'", equipo: 'local' },
                { jugador: 'Santi', minuto: "78'", equipo: 'visitante', codigo: 'santiago-llorente-galvez' },
                { jugador: 'Contreras', minuto: "83'", equipo: 'local', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 27,
          fecha: '3 MAR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.F. Lorca Deportiva',
              golesLocal: 8,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Muñoz', minuto: "8'", equipo: 'local', codigo: 'fernando-munoz-rodriguez' },
                { jugador: 'Lope Acosta', minuto: "21'", equipo: 'local', codigo: 'cristobal-lope-acosta-lorenzo' },
                { jugador: 'Salamanca', minuto: "43'", equipo: 'local', codigo: 'eliseo-salamanca-franco' },
                { jugador: 'Lope Acosta', minuto: "50'", equipo: 'local', codigo: 'cristobal-lope-acosta-lorenzo' },
                { jugador: 'Lope Acosta', minuto: "58'", equipo: 'local', codigo: 'cristobal-lope-acosta-lorenzo' },
                { jugador: 'Berto', minuto: "75'", equipo: 'local', codigo: 'alberto-martinez-diaz' },
                { jugador: 'Santi', minuto: "79'", equipo: 'local', codigo: 'santiago-llorente-galvez' },
                { jugador: 'Paco', minuto: "87'", equipo: 'local', codigo: 'francisco-fernandez-gomez' },
              ],
            },
          ],
        },
        {
          numero: 28,
          fecha: '10 MAR',
          partidos: [
            {
              local: 'Cádiz C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Salvador Mejías', minuto: "41'", equipo: 'local' },
                { jugador: 'Cárdeno', minuto: "68'", equipo: 'visitante', codigo: 'jose-luis-garcia-cardeno' },
              ],
            },
          ],
        },
        {
          numero: 29,
          fecha: '17 MAR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'R.C. Celta de Vigo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Berto', minuto: "59'", equipo: 'local', codigo: 'alberto-martinez-diaz', tipo: 'penalti' },
                { jugador: 'Cortés', minuto: "87'", equipo: 'visitante', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 30,
          fecha: '24 MAR',
          partidos: [
            {
              local: 'C.F. Calvo Sotelo',
              visitante: 'Real Oviedo',
              golesLocal: 3,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Juanito', minuto: "8'", equipo: 'visitante', codigo: 'juan-antonio-felipe-gallego' },
                { jugador: 'Villacreces', minuto: "19'", equipo: 'local', tipo: 'penalti' },
                { jugador: 'Rueda', minuto: "54'", equipo: 'local' },
                { jugador: 'Camacho', minuto: "63'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 31,
          fecha: '31 MAR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Cartagena F.C.',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Pedro González', minuto: "7'", equipo: 'visitante' },
                { jugador: 'Prados', minuto: "77'", equipo: 'local', codigo: 'jose-luis-prados-ramirez' },
              ],
            },
          ],
        },
        {
          numero: 32,
          fecha: '7 ABR',
          partidos: [
            {
              local: 'Granada C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Berto', minuto: "1'", equipo: 'visitante', codigo: 'alberto-martinez-diaz' },
                { jugador: 'Julio', minuto: "68'", equipo: 'local' },
                { jugador: 'Merayo', minuto: "75'", equipo: 'local', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 33,
          fecha: '13 ABR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Atlético Madrileño',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Antelo', minuto: "6'", equipo: 'visitante' },
                { jugador: 'Blanco', minuto: "60'", equipo: 'local', codigo: 'vicente-blanco-brazales', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 34,
          fecha: '21 ABR',
          partidos: [
            {
              local: 'C.E. Sabadell',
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
          fecha: '28 ABR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Barcelona Atlético',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Lope Acosta', minuto: "40'", equipo: 'local', codigo: 'cristobal-lope-acosta-lorenzo' },
              ],
            },
          ],
        },
        {
          numero: 36,
          fecha: '5 MAY',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Tenerife',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Lope Acosta', minuto: "35'", equipo: 'local', codigo: 'cristobal-lope-acosta-lorenzo' },
                { jugador: 'José Antonio', minuto: "69'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 37,
          fecha: '12 MAY',
          partidos: [
            {
              local: 'U.D. Salamanca',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'García Barrero', minuto: "62'", equipo: 'visitante', codigo: 'santiago-garcia-barrero' },
                { jugador: 'Luis García', minuto: "63'", equipo: 'local' },
                { jugador: 'Luis García', minuto: "70'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 38,
          fecha: '19 MAY',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'R.C. Deportivo de La Coruña',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Herrera', minuto: "72'", equipo: 'local', codigo: 'juan-carlos-lopez-perez' },
                { jugador: 'Moreno', minuto: "85'", equipo: 'visitante' },
              ],
            },
          ],
        },
      ],
    },
    '1983-84': {
      jornadas: [
        {
          numero: 1,
          fecha: '4 SEP',
          partidos: [
            {
              local: 'C.D. Castellón',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Rivas', minuto: "2'", equipo: 'visitante', codigo: 'jose-luis-fontan-rivas' },
                { jugador: 'Boro', minuto: "28'", equipo: 'visitante', codigo: 'salvador-alegre-mena', tipo: 'penalti' },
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
              visitante: 'Algeciras C.F.',
              golesLocal: 3,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Vili', minuto: "45'", equipo: 'local', codigo: 'evilasio-sanchez-ibarguen' },
                { jugador: 'Cárdeno', minuto: "69'", equipo: 'local', codigo: 'jose-luis-garcia-cardeno' },
                { jugador: 'Quique', minuto: "73'", equipo: 'local', codigo: 'enrique-yague-nieto' },
              ],
            },
          ],
        },
        {
          numero: 3,
          fecha: '18 SEP',
          partidos: [
            {
              local: 'Elche C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Nando', minuto: "23'", equipo: 'local' },
                { jugador: 'Salamanca', minuto: "35'", equipo: 'visitante', codigo: 'eliseo-salamanca-franco' },
                { jugador: 'Anquela', minuto: "60'", equipo: 'local' },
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
              visitante: 'Linares C.F.',
              golesLocal: 3,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Víctor', minuto: "26'", equipo: 'visitante' },
                { jugador: 'Rivas', minuto: "35'", equipo: 'local', codigo: 'jose-luis-fontan-rivas' },
                { jugador: 'Merayo', minuto: "79'", equipo: 'local', codigo: 'carlos-merayo-delgado' },
                { jugador: 'Braojos', minuto: "85'", equipo: 'local', codigo: 'pedro-pablo-braojos-de-santiago' },
              ],
            },
          ],
        },
        {
          numero: 5,
          fecha: '2 OCT',
          partidos: [
            {
              local: 'Granada C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 3,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Vitoria', minuto: "20'", equipo: 'local', tipo: 'penalti' },
                { jugador: 'Vitoria', minuto: "36'", equipo: 'local' },
                { jugador: 'Merayo', minuto: "70'", equipo: 'local' },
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
              visitante: 'Barcelona Atlético',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Salamanca', minuto: "21'", equipo: 'local', codigo: 'eliseo-salamanca-franco' },
              ],
            },
          ],
        },
        {
          numero: 7,
          fecha: '16 OCT',
          partidos: [
            {
              local: 'Atlético Madrileño',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Fontán', minuto: "40'", equipo: 'local' },
                { jugador: 'Boro', minuto: "64'", equipo: 'visitante', codigo: 'salvador-alegre-mena' },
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
              visitante: 'Racing de Santander',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Quique Setién', minuto: "21'", equipo: 'visitante' },
                { jugador: 'Salamanca', minuto: "26'", equipo: 'local', codigo: 'eliseo-salamanca-franco' },
              ],
            },
          ],
        },
        {
          numero: 9,
          fecha: '30 OCT',
          partidos: [
            {
              local: 'R.C. Deportivo de La Coruña',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Moreno', minuto: "55'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 10,
          fecha: '6 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Cartagena F.C.',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Pantoja', minuto: "44'", equipo: 'local', codigo: 'antonio-pantoja-castaneda' },
              ],
            },
          ],
        },
        {
          numero: 11,
          fecha: '13 NOV',
          partidos: [
            {
              local: 'Bilbao Athletic',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Julio Salinas', minuto: "31'", equipo: 'local' },
                { jugador: 'Cárdeno', minuto: "40'", equipo: 'visitante', codigo: 'jose-luis-garcia-cardeno' },
                { jugador: 'Salamanca', minuto: "86'", equipo: 'visitante', codigo: 'eliseo-salamanca-franco' },
                { jugador: 'Arrien', minuto: "87'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 12,
          fecha: '20 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Hércules C.F.',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Rivas', minuto: "11'", equipo: 'local', codigo: 'jose-luis-fontan-rivas' },
              ],
            },
          ],
        },
        {
          numero: 13,
          fecha: '27 NOV',
          partidos: [
            {
              local: 'Rayo Vallecano',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Mate', minuto: "17'", equipo: 'local' },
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
              visitante: 'C.D. Tenerife',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Lasaosa', minuto: "44'", equipo: 'visitante' },
                { jugador: 'Merayo', minuto: "65'", equipo: 'local', codigo: 'carlos-merayo-delgado' },
                { jugador: 'Uría', minuto: "87'", equipo: 'local', codigo: 'francisco-javier-alvarez-uria' },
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
              visitante: 'Palencia C.F.',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Camuel', minuto: "23'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 16,
          fecha: '17 DIC',
          partidos: [
            {
              local: 'U.D. Las Palmas',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [],
            },
          ],
        },
        {
          numero: 17,
          fecha: '31 DIC',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Castilla C.F.',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Rivas', minuto: "13'", equipo: 'local', codigo: 'jose-luis-fontan-rivas' },
                { jugador: 'Villacreces', minuto: "75'", equipo: 'local', codigo: 'jose-villacreces-lopez', tipo: 'penalti' },
                { jugador: 'Butragueño', minuto: "90'", equipo: 'visitante', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 18,
          fecha: '8 ENE',
          partidos: [
            {
              local: 'R.C. Recreativo de Huelva',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 3,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Salamanca', minuto: "12'", equipo: 'visitante', codigo: 'eliseo-salamanca-franco' },
                { jugador: 'Uría', minuto: "48'", equipo: 'visitante', codigo: 'francisco-javier-alvarez-uria' },
                { jugador: 'Braojos', minuto: "88'", equipo: 'visitante', codigo: 'pedro-pablo-braojos-de-santiago' },
              ],
            },
          ],
        },
        {
          numero: 19,
          fecha: '15 ENE',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'R.C. Celta de Vigo',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Mercader', minuto: "18'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 20,
          fecha: '22 ENE',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Castellón',
              golesLocal: 2,
              golesVisitante: 4,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Ibeas', minuto: "15'", equipo: 'visitante' },
                { jugador: 'Ibeas', minuto: "40'", equipo: 'visitante' },
                { jugador: 'Uría', minuto: "48'", equipo: 'local', codigo: 'francisco-javier-alvarez-uria', tipo: 'penalti' },
                { jugador: 'Uría', minuto: "65'", equipo: 'local', codigo: 'francisco-javier-alvarez-uria', tipo: 'penalti' },
                { jugador: 'Mestre', minuto: "78'", equipo: 'visitante', tipo: 'penalti' },
                { jugador: 'Fontana', minuto: "88'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 21,
          fecha: '29 ENE',
          partidos: [
            {
              local: 'Algeciras C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Joaquín Muñoz', minuto: "5'", equipo: 'local' },
                { jugador: 'Villacreces', minuto: "16'", equipo: 'visitante', codigo: 'jose-villacreces-lopez' },
                { jugador: 'Cárdeno', minuto: "26'", equipo: 'visitante', codigo: 'jose-luis-garcia-cardeno' },
                { jugador: 'Joaquín Muñoz', minuto: "44'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 22,
          fecha: '5 FEB',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Elche C.F.',
              golesLocal: 3,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Quesada', minuto: "18'", equipo: 'visitante' },
                { jugador: 'Prados', minuto: "59'", equipo: 'local', codigo: 'jose-luis-prados-ramirez' },
                { jugador: 'Salamanca', minuto: "60'", equipo: 'local', codigo: 'eliseo-salamanca-franco' },
                { jugador: 'Nery', minuto: "70'", equipo: 'visitante' },
                { jugador: 'Salamanca', minuto: "80'", equipo: 'local', codigo: 'eliseo-salamanca-franco' },
              ],
            },
          ],
        },
        {
          numero: 23,
          fecha: '12 FEB',
          partidos: [
            {
              local: 'Linares C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Álvarez', minuto: "6'", equipo: 'local' },
                { jugador: 'Salamanca', minuto: "37'", equipo: 'visitante', codigo: 'eliseo-salamanca-franco' },
                { jugador: 'Merayo', minuto: "49'", equipo: 'visitante', codigo: 'carlos-merayo-delgado' },
                { jugador: 'Javi', minuto: "64'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 24,
          fecha: '19 FEB',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Granada C.F.',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Prados', minuto: "60'", equipo: 'local', codigo: 'jose-luis-prados-ramirez' },
                { jugador: 'Rivas', minuto: "65'", equipo: 'local', codigo: 'jose-luis-fontan-rivas' },
                { jugador: 'Kostić', minuto: "87'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 25,
          fecha: '25 FEB',
          partidos: [
            {
              local: 'Barcelona Atlético',
              visitante: 'Real Oviedo',
              golesLocal: 3,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Carlos', minuto: "7'", equipo: 'local' },
                { jugador: 'Pedraza', minuto: "61'", equipo: 'local', tipo: 'penalti' },
                { jugador: 'Carlos', minuto: "74'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 26,
          fecha: '4 MAR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Atlético Madrileño',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [],
            },
          ],
        },
        {
          numero: 27,
          fecha: '11 MAR',
          partidos: [
            {
              local: 'Racing de Santander',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Salamanca', minuto: "53'", equipo: 'visitante', codigo: 'eliseo-salamanca-franco' },
                { jugador: 'Bernal', minuto: "61'", equipo: 'local' },
                { jugador: 'Quique Setién', minuto: "68'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 28,
          fecha: '18 MAR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'R.C. Deportivo de La Coruña',
              golesLocal: 1,
              golesVisitante: 3,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Braojos', minuto: "32'", equipo: 'local', codigo: 'pedro-pablo-braojos-de-santiago' },
                { jugador: 'Traba', minuto: "36'", equipo: 'visitante' },
                { jugador: 'Vicente', minuto: "73'", equipo: 'visitante' },
                { jugador: 'Traba', minuto: "78'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 29,
          fecha: '25 MAR',
          partidos: [
            {
              local: 'Cartagena F.C.',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Rivas', minuto: "61'", equipo: 'visitante', codigo: 'jose-luis-fontan-rivas' },
              ],
            },
          ],
        },
        {
          numero: 30,
          fecha: '1 ABR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Bilbao Athletic',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Braojos', minuto: "44'", equipo: 'local', codigo: 'pedro-pablo-braojos-de-santiago' },
                { jugador: 'Sarriugarte', minuto: "62'", equipo: 'visitante' },
                { jugador: 'Sarriugarte', minuto: "75'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 31,
          fecha: '8 ABR',
          partidos: [
            {
              local: 'Hércules C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 3,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Sanabria', minuto: "10'", equipo: 'local' },
                { jugador: 'Fabregat', minuto: "54'", equipo: 'local' },
                { jugador: 'Sanabria', minuto: "73'", equipo: 'local' },
                { jugador: 'Uría', minuto: "84'", equipo: 'visitante', codigo: 'francisco-javier-alvarez-uria' },
              ],
            },
          ],
        },
        {
          numero: 32,
          fecha: '15 ABR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Rayo Vallecano',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Villacreces', minuto: "3'", equipo: 'local', codigo: 'jose-villacreces-lopez' },
                { jugador: 'Flores', minuto: "89'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 33,
          fecha: '22 ABR',
          partidos: [
            {
              local: 'C.D. Tenerife',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Rubén Cano', minuto: "35'", equipo: 'local', tipo: 'penalti' },
                { jugador: 'David Amaral', minuto: "47'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 34,
          fecha: '29 ABR',
          partidos: [
            {
              local: 'Palencia C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Vili', minuto: "10'", equipo: 'visitante', codigo: 'evilasio-sanchez-ibarguen' },
                { jugador: 'Ruisánchez', minuto: "12'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 35,
          fecha: '6 MAY',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'U.D. Las Palmas',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Uría', minuto: "75'", equipo: 'local', codigo: 'francisco-javier-alvarez-uria' },
              ],
            },
          ],
        },
        {
          numero: 36,
          fecha: '12 MAY',
          partidos: [
            {
              local: 'Castilla C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 3,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Cholo', minuto: "1'", equipo: 'local' },
                { jugador: 'José Manuel', minuto: "3'", equipo: 'local' },
                { jugador: 'Ortiz', minuto: "37'", equipo: 'local' },
                { jugador: 'Juanito', minuto: "75'", equipo: 'visitante', tipo: 'propia' },
                { jugador: 'Lonardi', minuto: "77'", equipo: 'visitante', codigo: 'daniel-lujan-lonardi-tarquini' },
              ],
            },
          ],
        },
        {
          numero: 37,
          fecha: '20 MAY',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'R.C. Recreativo de Huelva',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Maraver', minuto: "38'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 38,
          fecha: '27 MAY',
          partidos: [
            {
              local: 'R.C. Celta de Vigo',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Mercader', minuto: "4'", equipo: 'local' },
              ],
            },
          ],
        },
      ],
    },
  },
  'segunda-b': {
    '2014-15': {
      jornadas: [
        {
          numero: 1,
          fecha: '24 AGO',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Sporting de Gijón B',
              golesLocal: 3,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Generelo', minuto: "40'", equipo: 'local', codigo: 'david-generelo-miranda' },
                { jugador: 'Linares', minuto: "60'", equipo: 'local', codigo: 'miguel-linares-colera' },
                { jugador: 'Alberto Guitián', minuto: "65'", equipo: 'visitante' },
                { jugador: 'Linares', minuto: "79'", equipo: 'local', codigo: 'miguel-linares-colera' },
              ],
            },
          ],
        },
        {
          numero: 2,
          fecha: '30 AGO',
          partidos: [
            {
              local: 'Real Avilés C.F.',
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
          fecha: '7 SEP',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Burgos C.F.',
              golesLocal: 3,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Susaeta', minuto: "32'", equipo: 'local', codigo: 'nestor-susaeta-jaurrieta', tipo: 'penalti' },
                { jugador: 'Carlos Quesada', minuto: "42'", equipo: 'visitante' },
                { jugador: 'Diego Cervero', minuto: "73'", equipo: 'local', codigo: 'diego-cervero-otero', tipo: 'penalti' },
                { jugador: 'Sergio García', minuto: "78'", equipo: 'local', codigo: 'sergio-garcia-de-la-iglesia' },
              ],
            },
          ],
        },
        {
          numero: 4,
          fecha: '14 SEP',
          partidos: [
            {
              local: 'Cultural y Deportiva Leonesa',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 3,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Linares', minuto: "23'", equipo: 'visitante', codigo: 'miguel-linares-colera' },
                { jugador: 'Isaac Aketxe', minuto: "34'", equipo: 'local', tipo: 'penalti' },
                { jugador: 'Generelo', minuto: "43'", equipo: 'visitante', codigo: 'david-generelo-miranda' },
                { jugador: 'Omgba', minuto: "90'", equipo: 'visitante', codigo: 'emmanuel-franck-omgba-opono-edoa' },
              ],
            },
          ],
        },
        {
          numero: 5,
          fecha: '21 SEP',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Guijuelo',
              golesLocal: 4,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Generelo', minuto: "5'", equipo: 'local', codigo: 'david-generelo-miranda' },
                { jugador: 'Linares', minuto: "38'", equipo: 'local', codigo: 'miguel-linares-colera' },
                { jugador: 'Linares', minuto: "62'", equipo: 'local', codigo: 'miguel-linares-colera' },
                { jugador: 'Susaeta', minuto: "75'", equipo: 'local', codigo: 'nestor-susaeta-jaurrieta' },
              ],
            },
          ],
        },
        {
          numero: 6,
          fecha: '28 SEP',
          partidos: [
            {
              local: 'Real Valladolid B',
              visitante: 'Real Oviedo',
              golesLocal: 4,
              golesVisitante: 3,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Brian Oliván', minuto: "23'", equipo: 'local' },
                { jugador: 'Guille Andrés', minuto: "29'", equipo: 'local' },
                { jugador: 'Linares', minuto: "38'", equipo: 'visitante', codigo: 'miguel-linares-colera' },
                { jugador: 'Diego Cervero', minuto: "44'", equipo: 'visitante', codigo: 'diego-cervero-otero' },
                { jugador: 'Dani Vega', minuto: "76'", equipo: 'local' },
                { jugador: 'Josep Señé', minuto: "85'", equipo: 'visitante', codigo: 'josep-sene-escudero' },
                { jugador: 'Toni Villa', minuto: "87'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 7,
          fecha: '5 OCT',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'U.D. Logroñés',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Linares', minuto: "55'", equipo: 'local', codigo: 'miguel-linares-colera' },
              ],
            },
          ],
        },
        {
          numero: 8,
          fecha: '12 OCT',
          partidos: [
            {
              local: 'Racing de Ferrol',
              visitante: 'Real Oviedo',
              golesLocal: 4,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Pablo Rey', minuto: "23'", equipo: 'local' },
                { jugador: 'Antonio López', minuto: "44'", equipo: 'local' },
                { jugador: 'Marcos Álvarez', minuto: "78'", equipo: 'local' },
                { jugador: 'Iván Forte', minuto: "89'", equipo: 'local' },
                { jugador: 'Diego Cervero', minuto: "89'", equipo: 'visitante', codigo: 'diego-cervero-otero' },
              ],
            },
          ],
        },
        {
          numero: 9,
          fecha: '19 OCT',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'R.C. Celta de Vigo B',
              golesLocal: 5,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Linares', minuto: "20'", equipo: 'local', codigo: 'miguel-linares-colera' },
                { jugador: 'Linares', minuto: "49'", equipo: 'local', codigo: 'miguel-linares-colera' },
                { jugador: 'Linares', minuto: "72'", equipo: 'local', codigo: 'miguel-linares-colera' },
                { jugador: 'Borja Iglesias', minuto: "73'", equipo: 'visitante' },
                { jugador: 'David Soto', minuto: "86'", equipo: 'local', tipo: 'propia' },
                { jugador: 'Omgba', minuto: "89'", equipo: 'local', codigo: 'emmanuel-franck-omgba-opono-edoa' },
              ],
            },
          ],
        },
        {
          numero: 10,
          fecha: '26 OCT',
          partidos: [
            {
              local: 'Club Marino de Luanco',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 3,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Linares', minuto: "19'", equipo: 'visitante', codigo: 'miguel-linares-colera' },
                { jugador: 'Susaeta', minuto: "29'", equipo: 'visitante', codigo: 'nestor-susaeta-jaurrieta', tipo: 'penalti' },
                { jugador: 'Linares', minuto: "79'", equipo: 'visitante', codigo: 'miguel-linares-colera' },
              ],
            },
          ],
        },
        {
          numero: 11,
          fecha: '2 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Lealtad de Villaviciosa',
              golesLocal: 4,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Linares', minuto: "9'", equipo: 'local', codigo: 'miguel-linares-colera' },
                { jugador: 'Linares', minuto: "31'", equipo: 'local', codigo: 'miguel-linares-colera' },
                { jugador: 'Linares', minuto: "82'", equipo: 'local', codigo: 'miguel-linares-colera' },
                { jugador: 'Omgba', minuto: "89'", equipo: 'local', codigo: 'emmanuel-franck-omgba-opono-edoa' },
              ],
            },
          ],
        },
        {
          numero: 12,
          fecha: '9 NOV',
          partidos: [
            {
              local: 'U.P. de Langreo',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Juan Carlos Ortiz', minuto: "48'", equipo: 'local' },
                { jugador: 'Robert Martínez', minuto: "60'", equipo: 'local' },
                { jugador: 'Diego Cervero', minuto: "87'", equipo: 'visitante', codigo: 'diego-cervero-otero' },
              ],
            },
          ],
        },
        {
          numero: 13,
          fecha: '16 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Murcia',
              golesLocal: 4,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Linares', minuto: "13'", equipo: 'local', codigo: 'miguel-linares-colera' },
                { jugador: 'Linares', minuto: "17'", equipo: 'local', codigo: 'miguel-linares-colera' },
                { jugador: 'Sergio García', minuto: "44'", equipo: 'local', codigo: 'sergio-garcia-de-la-iglesia' },
                { jugador: 'Armando Ortiz', minuto: "68'", equipo: 'visitante' },
                { jugador: 'Linares', minuto: "82'", equipo: 'local', codigo: 'miguel-linares-colera' },
              ],
            },
          ],
        },
        {
          numero: 14,
          fecha: '23 NOV',
          partidos: [
            {
              local: 'Atlético Astorga F.C.',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Linares', minuto: "3'", equipo: 'visitante', codigo: 'miguel-linares-colera' },
              ],
            },
          ],
        },
        {
          numero: 15,
          fecha: '30 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Zamora C.F.',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Manu Gavilán', minuto: "33'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 16,
          fecha: '7 DIC',
          partidos: [
            {
              local: 'C.D. Tropezón',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 2,
              estado: 'finalizado',
              nota: 'Sergio Egea, sancionado, lo vio desde la grada; en el banquillo, su segundo Carlos María Rodríguez',
              notaEn: 'Sergio Egea was suspended and watched from the stands; his assistant Carlos María Rodríguez was on the bench',
              goleadores: [
                { jugador: 'Borja Valle', minuto: "39'", equipo: 'visitante', codigo: 'borja-valle-balonga' },
                { jugador: 'Linares', minuto: "77'", equipo: 'visitante', codigo: 'miguel-linares-colera' },
              ],
            },
          ],
        },
        {
          numero: 17,
          fecha: '13 DIC',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'S.D. Compostela',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              nota: 'Sergio Egea, sancionado, lo vio desde la grada; en el banquillo, su segundo Carlos María Rodríguez',
              notaEn: 'Sergio Egea was suspended and watched from the stands; his assistant Carlos María Rodríguez was on the bench',
              goleadores: [
                { jugador: 'Jonathan Vila', minuto: "22'", equipo: 'local', codigo: 'jonathan-vila-pereira' },
              ],
            },
          ],
        },
        {
          numero: 18,
          fecha: '20 DIC',
          partidos: [
            {
              local: 'U.D. Somozas',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 3,
              estado: 'finalizado',
              nota: 'Sergio Egea, sancionado, lo vio desde la grada; en el banquillo, su segundo Carlos María Rodríguez',
              notaEn: 'Sergio Egea was suspended and watched from the stands; his assistant Carlos María Rodríguez was on the bench',
              goleadores: [
                { jugador: 'Omgba', minuto: "3'", equipo: 'visitante', codigo: 'emmanuel-franck-omgba-opono-edoa' },
                { jugador: 'Susaeta', minuto: "12'", equipo: 'visitante', codigo: 'nestor-susaeta-jaurrieta' },
                { jugador: 'Luis Ángel', minuto: "23'", equipo: 'local', tipo: 'penalti' },
                { jugador: 'Luis Ángel', minuto: "50'", equipo: 'local' },
                { jugador: 'Susaeta', minuto: "72'", equipo: 'visitante', codigo: 'nestor-susaeta-jaurrieta', tipo: 'penalti' },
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
              visitante: 'Coruxo F.C.',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Linares', minuto: "35'", equipo: 'local', codigo: 'miguel-linares-colera' },
                { jugador: 'Josep Señé', minuto: "84'", equipo: 'local', codigo: 'josep-sene-escudero' },
              ],
            },
          ],
        },
        {
          numero: 20,
          fecha: '11 ENE',
          partidos: [
            {
              local: 'Real Sporting de Gijón B',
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
          fecha: '18 ENE',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Avilés C.F.',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Omgba', minuto: "16'", equipo: 'local', codigo: 'emmanuel-franck-omgba-opono-edoa' },
              ],
            },
          ],
        },
        {
          numero: 22,
          fecha: '25 ENE',
          partidos: [
            {
              local: 'Burgos C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Susaeta', minuto: "8'", equipo: 'visitante', codigo: 'nestor-susaeta-jaurrieta' },
                { jugador: 'Sergio García', minuto: "44'", equipo: 'visitante', codigo: 'sergio-garcia-de-la-iglesia' },
              ],
            },
          ],
        },
        {
          numero: 23,
          fecha: '1 FEB',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Cultural y Deportiva Leonesa',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Diego Peláez', minuto: "11'", equipo: 'visitante' },
                { jugador: 'Borja Valle', minuto: "44'", equipo: 'local', codigo: 'borja-valle-balonga' },
              ],
            },
          ],
        },
        {
          numero: 24,
          fecha: '8 FEB',
          partidos: [
            {
              local: 'C.D. Guijuelo',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 5,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Linares', minuto: "23'", equipo: 'visitante', codigo: 'miguel-linares-colera' },
                { jugador: 'Borja Valle', minuto: "28'", equipo: 'visitante', codigo: 'borja-valle-balonga' },
                { jugador: 'Linares', minuto: "31'", equipo: 'visitante', codigo: 'miguel-linares-colera', tipo: 'penalti' },
                { jugador: 'Dioni', minuto: "75'", equipo: 'visitante', codigo: 'dionisio-emanuel-villalba-rojano' },
                { jugador: 'Dioni', minuto: "78'", equipo: 'visitante', codigo: 'dionisio-emanuel-villalba-rojano' },
                { jugador: 'Nierga', minuto: "84'", equipo: 'local' },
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
              visitante: 'Real Valladolid B',
              golesLocal: 4,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Linares', minuto: "27'", equipo: 'local', codigo: 'miguel-linares-colera' },
                { jugador: 'Jorge Hernández', minuto: "29'", equipo: 'visitante' },
                { jugador: 'Borja Valle', minuto: "53'", equipo: 'local', codigo: 'borja-valle-balonga' },
                { jugador: 'Borja Valle', minuto: "55'", equipo: 'local', codigo: 'borja-valle-balonga' },
                { jugador: 'Omgba', minuto: "74'", equipo: 'local', codigo: 'emmanuel-franck-omgba-opono-edoa' },
              ],
            },
          ],
        },
        {
          numero: 26,
          fecha: '22 FEB',
          partidos: [
            {
              local: 'U.D. Logroñés',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Chevi', minuto: "11'", equipo: 'local' },
                { jugador: 'Dioni', minuto: "68'", equipo: 'visitante', codigo: 'dionisio-emanuel-villalba-rojano' },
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
              visitante: 'Racing de Ferrol',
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
              local: 'R.C. Celta de Vigo B',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 4,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Redondo', minuto: "12'", equipo: 'visitante', codigo: 'manuel-redondo-garcia' },
                { jugador: 'Linares', minuto: "48'", equipo: 'visitante', codigo: 'miguel-linares-colera' },
                { jugador: 'Borja Iglesias', minuto: "50'", equipo: 'local' },
                { jugador: 'Borja Valle', minuto: "68'", equipo: 'visitante', codigo: 'borja-valle-balonga' },
                { jugador: 'Sergio García', minuto: "77'", equipo: 'visitante', codigo: 'sergio-garcia-de-la-iglesia' },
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
              visitante: 'Club Marino de Luanco',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Linares', minuto: "65'", equipo: 'local', codigo: 'miguel-linares-colera' },
                { jugador: 'Redondo', minuto: "73'", equipo: 'local', codigo: 'manuel-redondo-garcia' },
              ],
            },
          ],
        },
        {
          numero: 30,
          fecha: '21 MAR',
          partidos: [
            {
              local: 'C.D. Lealtad de Villaviciosa',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Susaeta', minuto: "2'", equipo: 'visitante', codigo: 'nestor-susaeta-jaurrieta' },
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
              visitante: 'U.P. de Langreo',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [],
            },
          ],
        },
        {
          numero: 32,
          fecha: '4 ABR',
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
          fecha: '12 ABR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Atlético Astorga F.C.',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Linares', minuto: "56'", equipo: 'local', codigo: 'miguel-linares-colera' },
                { jugador: 'Linares', minuto: "88'", equipo: 'local', codigo: 'miguel-linares-colera', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 34,
          fecha: '19 ABR',
          partidos: [
            {
              local: 'Zamora C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 4,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Sergio García', minuto: "26'", equipo: 'visitante', codigo: 'sergio-garcia-de-la-iglesia' },
                { jugador: 'Borja Valle', minuto: "37'", equipo: 'visitante', codigo: 'borja-valle-balonga' },
                { jugador: 'Borja Valle', minuto: "56'", equipo: 'visitante', codigo: 'borja-valle-balonga' },
                { jugador: 'Dioni', minuto: "85'", equipo: 'visitante', codigo: 'dionisio-emanuel-villalba-rojano' },
                { jugador: 'Manu Gavilán', minuto: "89'", equipo: 'local' },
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
              visitante: 'C.D. Tropezón',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Cote', minuto: "83'", equipo: 'visitante' },
                { jugador: 'Conde', minuto: "85'", equipo: 'local', tipo: 'propia' },
                { jugador: 'Juan Fresno', minuto: "88'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 36,
          fecha: '3 MAY',
          partidos: [
            {
              local: 'S.D. Compostela',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Álvaro Lemos', minuto: "1'", equipo: 'local' },
                { jugador: 'Diego Cervero', minuto: "80'", equipo: 'visitante', codigo: 'diego-cervero-otero' },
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
              visitante: 'U.D. Somozas',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Edy', minuto: "27'", equipo: 'visitante', tipo: 'penalti' },
                { jugador: 'Omgba', minuto: "44'", equipo: 'local', codigo: 'emmanuel-franck-omgba-opono-edoa' },
                { jugador: 'Jon Erice', minuto: "66'", equipo: 'local', codigo: 'jon-erice-dominguez' },
              ],
            },
          ],
        },
        {
          numero: 38,
          fecha: '16 MAY',
          partidos: [
            {
              local: 'Coruxo F.C.',
              visitante: 'Real Oviedo',
              golesLocal: 3,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Susaeta', minuto: "25'", equipo: 'visitante', codigo: 'nestor-susaeta-jaurrieta', tipo: 'penalti' },
                { jugador: 'Rafa Mella', minuto: "36'", equipo: 'local' },
                { jugador: 'Rubén Rivera', minuto: "59'", equipo: 'local' },
                { jugador: 'Ben Fisk', minuto: "66'", equipo: 'local' },
                { jugador: 'Borja Valle', minuto: "89'", equipo: 'visitante', codigo: 'borja-valle-balonga' },
              ],
            },
          ],
        },
      ],
    },
    '2013-14': {
      jornadas: [
        {
          numero: 1,
          fecha: '24 AGO',
          partidos: [
            {
              local: 'Burgos C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Diego Cervero', minuto: "6'", equipo: 'visitante', codigo: 'diego-cervero-otero' },
                { jugador: 'Diego Cervero', minuto: "9'", equipo: 'visitante', codigo: 'diego-cervero-otero', tipo: 'penalti' },
                { jugador: 'Cerrajería', minuto: "67'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 2,
          fecha: '31 AGO',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'S.D. Noja',
              golesLocal: 2,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Pardo', minuto: "29'", equipo: 'local', codigo: 'jose-antonio-pardo-lucas' },
                { jugador: 'Diego Cervero', minuto: "38'", equipo: 'local', codigo: 'diego-cervero-otero' },
                { jugador: 'Nacho Rodríguez', minuto: "44'", equipo: 'visitante' },
                { jugador: 'Abel Suárez', minuto: "72'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 3,
          fecha: '8 SEP',
          partidos: [
            {
              local: 'C.D. Tropezón',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Susaeta', minuto: "32'", equipo: 'visitante', codigo: 'nestor-susaeta-jaurrieta' },
                { jugador: 'Jon Erice', minuto: "44'", equipo: 'visitante', codigo: 'jon-erice-dominguez' },
                { jugador: 'Dorronsoro', minuto: "46'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 4,
          fecha: '15 SEP',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'U.D. Logroñés',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Gil', minuto: "40'", equipo: 'visitante' },
                { jugador: 'David Fernández', minuto: "56'", equipo: 'local', codigo: 'david-fernandez-cortazar' },
                { jugador: 'Pardo', minuto: "62'", equipo: 'local', codigo: 'jose-antonio-pardo-lucas' },
              ],
            },
          ],
        },
        {
          numero: 5,
          fecha: '22 SEP',
          partidos: [
            {
              local: 'C.D. Ourense',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Borja Valle', minuto: "4'", equipo: 'local' },
                { jugador: 'Eneko', minuto: "26'", equipo: 'visitante', codigo: 'eneko-fernandez-de-garayalde-jimenez' },
                { jugador: 'Iker Alegre', minuto: "64'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 6,
          fecha: '29 SEP',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Coruxo F.C.',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Antúnez', minuto: "29'", equipo: 'visitante', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 7,
          fecha: '6 OCT',
          partidos: [
            {
              local: 'Club Marino de Luanco',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Diego Cervero', minuto: "3'", equipo: 'visitante', codigo: 'diego-cervero-otero', tipo: 'penalti' },
                { jugador: 'Chus Hevia', minuto: "47'", equipo: 'local', tipo: 'penalti' },
                { jugador: 'Espolita', minuto: "88'", equipo: 'visitante', tipo: 'propia' },
              ],
            },
          ],
        },
        {
          numero: 8,
          fecha: '13 OCT',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Avilés C.F.',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Diego Cervero', minuto: "11'", equipo: 'local', codigo: 'diego-cervero-otero' },
                { jugador: 'Diego Cervero', minuto: "42'", equipo: 'local', codigo: 'diego-cervero-otero' },
              ],
            },
          ],
        },
        {
          numero: 9,
          fecha: '20 OCT',
          partidos: [
            {
              local: 'C.D. Guijuelo',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Susaeta', minuto: "29'", equipo: 'visitante', codigo: 'nestor-susaeta-jaurrieta' },
                { jugador: 'Javi Ballesteros', minuto: "73'", equipo: 'local' },
                { jugador: 'Antonio Pino', minuto: "80'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 10,
          fecha: '26 OCT',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Zamora C.F.',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [],
            },
          ],
        },
        {
          numero: 11,
          fecha: '30 OCT',
          partidos: [
            {
              local: 'Cultural y Deportiva Leonesa',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 3,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Iván Rubio', minuto: "2'", equipo: 'visitante', codigo: 'ivan-rubio-caudin' },
                { jugador: 'Diego Torres', minuto: "45'", equipo: 'local', tipo: 'penalti' },
                { jugador: 'Eneko', minuto: "48'", equipo: 'visitante', codigo: 'eneko-fernandez-de-garayalde-jimenez' },
                { jugador: 'Alain', minuto: "71'", equipo: 'visitante', codigo: 'alain-arroyo-martinez-de-la-cuadra' },
              ],
            },
          ],
        },
        {
          numero: 12,
          fecha: '3 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Racing de Santander',
              golesLocal: 2,
              golesVisitante: 3,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Ander Lafuente', minuto: "8'", equipo: 'visitante' },
                { jugador: 'Andreu Guerao', minuto: "14'", equipo: 'visitante' },
                { jugador: 'Diego Cervero', minuto: "66'", equipo: 'local', codigo: 'diego-cervero-otero', tipo: 'penalti' },
                { jugador: 'Nieto', minuto: "80'", equipo: 'visitante' },
                { jugador: 'Alain', minuto: "89'", equipo: 'local', codigo: 'alain-arroyo-martinez-de-la-cuadra' },
              ],
            },
          ],
        },
        {
          numero: 13,
          fecha: '10 NOV',
          partidos: [
            {
              local: 'S.D. Logroñés',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Annunziata', minuto: "70'", equipo: 'visitante', codigo: 'xavier-fernandez-annunziata' },
                { jugador: 'Laencina', minuto: "72'", equipo: 'local' },
                { jugador: 'Salva Rivas', minuto: "73'", equipo: 'visitante', codigo: 'salvador-gonzalez-rivas' },
              ],
            },
          ],
        },
        {
          numero: 14,
          fecha: '17 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'S.D. Compostela',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Joselu', minuto: "23'", equipo: 'visitante' },
                { jugador: 'Sergio García', minuto: "26'", equipo: 'local', codigo: 'sergio-garcia-de-la-iglesia' },
              ],
            },
          ],
        },
        {
          numero: 15,
          fecha: '24 NOV',
          partidos: [
            {
              local: 'R.C. Celta de Vigo B',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Alain', minuto: "7'", equipo: 'visitante', codigo: 'alain-arroyo-martinez-de-la-cuadra' },
                { jugador: 'Borja Iglesias', minuto: "13'", equipo: 'local' },
                { jugador: 'Javi Hernández', minuto: "56'", equipo: 'visitante', codigo: 'francisco-javier-hernandez-garcia' },
                { jugador: 'Aitor García', minuto: "83'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 16,
          fecha: '16 ENE',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Racing de Ferrol',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              nota: 'Suspendido al descanso (1-0) el 1 de diciembre de 2013 por un petardo junto al túnel; la segunda parte se jugó el 16 de enero de 2014 a puerta cerrada',
              notaEn: 'Suspended at half-time (1-0) on 1 December 2013 after a firecracker exploded by the tunnel; the second half was played behind closed doors on 16 January 2014',
              goleadores: [
                { jugador: 'Diego Cervero', minuto: "15'", equipo: 'local', codigo: 'diego-cervero-otero' },
                { jugador: 'Jorge Rodríguez', minuto: "62'", equipo: 'visitante' },
                { jugador: 'Pablo Rey', minuto: "80'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 17,
          fecha: '8 DIC',
          partidos: [
            {
              local: 'Real Sporting de Gijón B',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Pablo Pérez', minuto: "44'", equipo: 'local' },
                { jugador: 'Susaeta', minuto: "71'", equipo: 'visitante', codigo: 'nestor-susaeta-jaurrieta' },
                { jugador: 'Juan Mera', minuto: "89'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 18,
          fecha: '15 DIC',
          partidos: [
            {
              local: 'Caudal Deportivo',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Alain', minuto: "44'", equipo: 'visitante', codigo: 'alain-arroyo-martinez-de-la-cuadra' },
              ],
            },
          ],
        },
        {
          numero: 20,
          fecha: '5 ENE',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Burgos C.F.',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Diego Cervero', minuto: "38'", equipo: 'local', codigo: 'diego-cervero-otero' },
              ],
            },
          ],
        },
        {
          numero: 21,
          fecha: '12 ENE',
          partidos: [
            {
              local: 'S.D. Noja',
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
          fecha: '19 ENE',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Tropezón',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Diego Cervero', minuto: "31'", equipo: 'local', codigo: 'diego-cervero-otero', tipo: 'penalti' },
                { jugador: 'Adrián León', minuto: "39'", equipo: 'visitante' },
                { jugador: 'Javi Hernández', minuto: "78'", equipo: 'local', codigo: 'francisco-javier-hernandez-garcia' },
              ],
            },
          ],
        },
        {
          numero: 23,
          fecha: '26 ENE',
          partidos: [
            {
              local: 'U.D. Logroñés',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 4,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Adrien Goñi', minuto: "55'", equipo: 'local' },
                { jugador: 'Javi Hernández', minuto: "66'", equipo: 'visitante', codigo: 'francisco-javier-hernandez-garcia' },
                { jugador: 'Josep Señé', minuto: "71'", equipo: 'visitante', codigo: 'josep-sene-escudero' },
                { jugador: 'Sergio García', minuto: "87'", equipo: 'visitante', codigo: 'sergio-garcia-de-la-iglesia' },
                { jugador: 'Sergio García', minuto: "88'", equipo: 'visitante', codigo: 'sergio-garcia-de-la-iglesia' },
              ],
            },
          ],
        },
        {
          numero: 24,
          fecha: '2 FEB',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Ourense',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Capi', minuto: "61'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 25,
          fecha: '2 ABR',
          partidos: [
            {
              local: 'Coruxo F.C.',
              visitante: 'Real Oviedo',
              golesLocal: 3,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Diego Cervero', minuto: "2'", equipo: 'visitante', codigo: 'diego-cervero-otero' },
                { jugador: 'Alberto García', minuto: "6'", equipo: 'local' },
                { jugador: 'Mateo Míguez', minuto: "38'", equipo: 'local' },
                { jugador: 'Rafa Mella', minuto: "50'", equipo: 'local' },
                { jugador: 'Josep Señé', minuto: "52'", equipo: 'visitante', codigo: 'josep-sene-escudero' },
              ],
            },
          ],
        },
        {
          numero: 26,
          fecha: '16 FEB',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Club Marino de Luanco',
              golesLocal: 2,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Salva Rivas', minuto: "13'", equipo: 'local', codigo: 'salvador-gonzalez-rivas' },
                { jugador: 'Sergio García', minuto: "52'", equipo: 'local', codigo: 'sergio-garcia-de-la-iglesia' },
                { jugador: 'Dani Pevida', minuto: "68'", equipo: 'visitante' },
                { jugador: 'Omar Hernández', minuto: "84'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 27,
          fecha: '23 FEB',
          partidos: [
            {
              local: 'Real Avilés C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Ito', minuto: "3'", equipo: 'local' },
                { jugador: 'Alain', minuto: "18'", equipo: 'visitante', codigo: 'alain-arroyo-martinez-de-la-cuadra' },
                { jugador: 'Josep Señé', minuto: "79'", equipo: 'visitante', codigo: 'josep-sene-escudero' },
              ],
            },
          ],
        },
        {
          numero: 28,
          fecha: '2 MAR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Guijuelo',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Alba', minuto: "54'", equipo: 'local', codigo: 'david-alba-garcia-baquero' },
                { jugador: 'Sergio García', minuto: "84'", equipo: 'local', codigo: 'sergio-garcia-de-la-iglesia' },
              ],
            },
          ],
        },
        {
          numero: 29,
          fecha: '9 MAR',
          partidos: [
            {
              local: 'Zamora C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Rubén Sánchez', minuto: "60'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 30,
          fecha: '16 MAR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Cultural y Deportiva Leonesa',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              nota: 'Roberto Robles, sancionado, lo vio desde la grada (también el técnico visitante, Luis Cembranos)',
              notaEn: 'Roberto Robles was suspended and watched from the stands (as did the visiting coach, Luis Cembranos)',
              goleadores: [],
            },
          ],
        },
        {
          numero: 31,
          fecha: '23 MAR',
          partidos: [
            {
              local: 'Racing de Santander',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Miguélez', minuto: "50'", equipo: 'local' },
                { jugador: 'Mamadou Koné', minuto: "58'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 32,
          fecha: '29 MAR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'S.D. Logroñés',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Alain', minuto: "23'", equipo: 'local', codigo: 'alain-arroyo-martinez-de-la-cuadra' },
              ],
            },
          ],
        },
        {
          numero: 33,
          fecha: '5 ABR',
          partidos: [
            {
              local: 'S.D. Compostela',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Susaeta', minuto: "32'", equipo: 'visitante', codigo: 'nestor-susaeta-jaurrieta' },
                { jugador: 'Joselu', minuto: "71'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 34,
          fecha: '13 ABR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'R.C. Celta de Vigo B',
              golesLocal: 5,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Susaeta', minuto: "28'", equipo: 'local', codigo: 'nestor-susaeta-jaurrieta' },
                { jugador: 'Susaeta', minuto: "39'", equipo: 'local', codigo: 'nestor-susaeta-jaurrieta' },
                { jugador: 'Josep Señé', minuto: "62'", equipo: 'local', codigo: 'josep-sene-escudero' },
                { jugador: 'Susaeta', minuto: "69'", equipo: 'local', codigo: 'nestor-susaeta-jaurrieta', tipo: 'penalti' },
                { jugador: 'Borja Iglesias', minuto: "70'", equipo: 'visitante' },
                { jugador: 'Sergio Díaz', minuto: "89'", equipo: 'local', codigo: 'sergio-diaz-castilla' },
              ],
            },
          ],
        },
        {
          numero: 35,
          fecha: '20 ABR',
          partidos: [
            {
              local: 'Racing de Ferrol',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Susaeta', minuto: "68'", equipo: 'visitante', codigo: 'nestor-susaeta-jaurrieta', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 36,
          fecha: '27 ABR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Sporting de Gijón B',
              golesLocal: 1,
              golesVisitante: 4,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Jony', minuto: "10'", equipo: 'visitante' },
                { jugador: 'Yacine Qasmi', minuto: "55'", equipo: 'visitante' },
                { jugador: 'Dani Ndi', minuto: "57'", equipo: 'visitante' },
                { jugador: 'Sergio García', minuto: "63'", equipo: 'local', codigo: 'sergio-garcia-de-la-iglesia' },
                { jugador: 'Pablo Pérez', minuto: "89'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 37,
          fecha: '4 MAY',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Caudal Deportivo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Abraham Albarrán', minuto: "48'", equipo: 'visitante' },
                { jugador: 'Diego Cervero', minuto: "50'", equipo: 'local', codigo: 'diego-cervero-otero' },
              ],
            },
          ],
        },
      ],
    },
    '2012-13': {
      jornadas: [
        {
          numero: 1,
          fecha: '25 AGO',
          partidos: [
            {
              local: 'Real Avilés C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Manu Busto', minuto: "6'", equipo: 'visitante', codigo: 'manuel-adolfo-busto-loza' },
                { jugador: 'Manu Busto', minuto: "18'", equipo: 'visitante', codigo: 'manuel-adolfo-busto-loza' },
              ],
            },
          ],
        },
        {
          numero: 2,
          fecha: '2 SEP',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.F. Fuenlabrada',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Manu Busto', minuto: "86'", equipo: 'local', codigo: 'manuel-adolfo-busto-loza' },
              ],
            },
          ],
        },
        {
          numero: 3,
          fecha: '9 SEP',
          partidos: [
            {
              local: 'U.D. San Sebastián de Los Reyes',
              visitante: 'Real Oviedo',
              golesLocal: 3,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Ismael', minuto: "24'", equipo: 'local' },
                { jugador: 'Diego Cervero', minuto: "28'", equipo: 'visitante', codigo: 'diego-cervero-otero' },
                { jugador: 'Gibanel', minuto: "30'", equipo: 'local' },
                { jugador: 'Cerrajería', minuto: "44'", equipo: 'visitante', codigo: 'galder-cerrajeria-lopez' },
                { jugador: 'Javi Vicente', minuto: "74'", equipo: 'local', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 4,
          fecha: '16 SEP',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'R.S.D. Alcalá',
              golesLocal: 3,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Aitor Sanz', minuto: "33'", equipo: 'local', codigo: 'aitor-sanz-martin' },
                { jugador: 'Manu Busto', minuto: "73'", equipo: 'local', codigo: 'manuel-adolfo-busto-loza' },
                { jugador: 'Casares', minuto: "89'", equipo: 'local', codigo: 'francisco-javier-casares-garcia' },
              ],
            },
          ],
        },
        {
          numero: 5,
          fecha: '23 SEP',
          partidos: [
            {
              local: 'U.D. Salamanca',
              visitante: 'Real Oviedo',
              golesLocal: 3,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Iker Alegre', minuto: "10'", equipo: 'visitante', codigo: 'iker-alegre-sancho' },
                { jugador: 'Igor de Souza', minuto: "27'", equipo: 'local', tipo: 'penalti' },
                { jugador: 'De Lucas', minuto: "46'", equipo: 'local' },
                { jugador: 'De Lucas', minuto: "58'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 6,
          fecha: '30 SEP',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Marino',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [],
            },
          ],
        },
        {
          numero: 7,
          fecha: '7 OCT',
          partidos: [
            {
              local: 'Rayo Vallecano B',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Cerrajería', minuto: "89'", equipo: 'visitante', codigo: 'galder-cerrajeria-lopez' },
              ],
            },
          ],
        },
        {
          numero: 8,
          fecha: '14 OCT',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Ourense',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Manu Busto', minuto: "51'", equipo: 'local', codigo: 'manuel-adolfo-busto-loza' },
                { jugador: 'Jona', minuto: "72'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 9,
          fecha: '21 OCT',
          partidos: [
            {
              local: 'Caudal Deportivo',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Javi Sánchez', minuto: "2'", equipo: 'local' },
                { jugador: 'Diego Cervero', minuto: "86'", equipo: 'visitante', codigo: 'diego-cervero-otero' },
                { jugador: 'Nacho Méndez', minuto: "89'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 10,
          fecha: '28 OCT',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Leganés',
              golesLocal: 3,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Josep Señé', minuto: "37'", equipo: 'local', codigo: 'josep-sene-escudero' },
                { jugador: 'Diego Cervero', minuto: "54'", equipo: 'local', codigo: 'diego-cervero-otero' },
                { jugador: 'Óscar Martínez', minuto: "88'", equipo: 'local', codigo: 'oscar-martinez-cid' },
              ],
            },
          ],
        },
        {
          numero: 11,
          fecha: '4 NOV',
          partidos: [
            {
              local: 'Zamora C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Rubiato', minuto: "37'", equipo: 'local' },
                { jugador: 'Diego Cervero', minuto: "55'", equipo: 'visitante', codigo: 'diego-cervero-otero' },
                { jugador: 'Diego Cervero', minuto: "60'", equipo: 'visitante', codigo: 'diego-cervero-otero', tipo: 'penalti' },
                { jugador: 'Rubiato', minuto: "75'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 12,
          fecha: '11 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Madrid C',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Iker Alegre', minuto: "60'", equipo: 'local', codigo: 'iker-alegre-sancho' },
              ],
            },
          ],
        },
        {
          numero: 13,
          fecha: '18 NOV',
          partidos: [
            {
              local: 'Club Atlético de Madrid B',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Desconocido', minuto: '', equipo: 'local' },
                { jugador: 'Aquino', minuto: '', equipo: 'visitante', codigo: 'daniel-aquino-pintos' },
              ],
            },
          ],
        },
        {
          numero: 14,
          fecha: '25 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Guijuelo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Cerrajería', minuto: "37'", equipo: 'local', codigo: 'galder-cerrajeria-lopez' },
                { jugador: 'Salamanca', minuto: "89'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 15,
          fecha: '2 DIC',
          partidos: [
            {
              local: 'C.D. Tenerife',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Suso Santana', minuto: "79'", equipo: 'local' },
                { jugador: 'Diego Cervero', minuto: "84'", equipo: 'visitante', codigo: 'diego-cervero-otero' },
              ],
            },
          ],
        },
        {
          numero: 16,
          fecha: '9 DIC',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Getafe C.F. B',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Diego Cervero', minuto: "78'", equipo: 'local', codigo: 'diego-cervero-otero' },
              ],
            },
          ],
        },
        {
          numero: 17,
          fecha: '16 DIC',
          partidos: [
            {
              local: 'Coruxo F.C.',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Diego Cervero', minuto: "52'", equipo: 'visitante', codigo: 'diego-cervero-otero' },
                { jugador: 'Samuel', minuto: "56'", equipo: 'local' },
                { jugador: 'Diego Cervero', minuto: "65'", equipo: 'visitante', codigo: 'diego-cervero-otero' },
              ],
            },
          ],
        },
        {
          numero: 18,
          fecha: '22 DIC',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Club Marino de Luanco',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Diego Cervero', minuto: "70'", equipo: 'local', codigo: 'diego-cervero-otero' },
              ],
            },
          ],
        },
        {
          numero: 19,
          fecha: '6 ENE',
          partidos: [
            {
              local: 'Real Sporting de Gijón B',
              visitante: 'Real Oviedo',
              golesLocal: 4,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Diego Cervero', minuto: "24'", equipo: 'visitante', codigo: 'diego-cervero-otero' },
                { jugador: 'Guerrero', minuto: "51'", equipo: 'local' },
                { jugador: 'Guerrero', minuto: "54'", equipo: 'local' },
                { jugador: 'Guerrero', minuto: "73'", equipo: 'local', tipo: 'penalti' },
                { jugador: 'Guerrero', minuto: "81'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 20,
          fecha: '13 ENE',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Avilés C.F.',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Casares', minuto: "33'", equipo: 'local', codigo: 'francisco-javier-casares-garcia' },
                { jugador: 'Manu Busto', minuto: "81'", equipo: 'local', codigo: 'manuel-adolfo-busto-loza' },
              ],
            },
          ],
        },
        {
          numero: 21,
          fecha: '20 ENE',
          partidos: [
            {
              local: 'C.F. Fuenlabrada',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Diego Cervero', minuto: "54'", equipo: 'visitante', codigo: 'diego-cervero-otero', tipo: 'penalti' },
                { jugador: 'David Fernández', minuto: "62'", equipo: 'visitante', codigo: 'david-fernandez-cortazar' },
              ],
            },
          ],
        },
        {
          numero: 22,
          fecha: '27 ENE',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'U.D. San Sebastián de Los Reyes',
              golesLocal: 4,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Cerrajería', minuto: "7'", equipo: 'local', codigo: 'galder-cerrajeria-lopez' },
                { jugador: 'Álvaro Cuello', minuto: "31'", equipo: 'local', codigo: 'alvaro-garcia-cuello' },
                { jugador: 'Baquero', minuto: "71'", equipo: 'local', codigo: 'pedro-jesus-lopez-baquero' },
                { jugador: 'Javi Cantero', minuto: "84'", equipo: 'local', codigo: 'javier-cantero-de-la-puente' },
              ],
            },
          ],
        },
        {
          numero: 23,
          fecha: '3 FEB',
          partidos: [
            {
              local: 'R.S.D. Alcalá',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Xavi Moré', minuto: "31'", equipo: 'visitante', codigo: 'xavier-more-roca', tipo: 'penalti' },
                { jugador: 'Rubiato', minuto: "56'", equipo: 'local' },
                { jugador: 'Montero', minuto: "60'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 24,
          fecha: '10 FEB',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'U.D. Salamanca',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [],
            },
          ],
        },
        {
          numero: 25,
          fecha: '17 FEB',
          partidos: [
            {
              local: 'C.D. Marino',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Balduino', minuto: "19'", equipo: 'local' },
                { jugador: 'Balduino', minuto: "36'", equipo: 'local', tipo: 'penalti' },
                { jugador: 'Héctor Simón', minuto: "46'", equipo: 'visitante', codigo: 'hector-simon-escudero' },
              ],
            },
          ],
        },
        {
          numero: 26,
          fecha: '24 FEB',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Rayo Vallecano B',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Gabri', minuto: "22'", equipo: 'visitante' },
                { jugador: 'Pepe Díaz', minuto: "62'", equipo: 'local', codigo: 'jose-diaz-sanchez' },
                { jugador: 'Xavi Moré', minuto: "89'", equipo: 'local', codigo: 'xavier-more-roca', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 27,
          fecha: '3 MAR',
          partidos: [
            {
              local: 'C.D. Ourense',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [],
            },
          ],
        },
        {
          numero: 28,
          fecha: '10 MAR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Caudal Deportivo',
              golesLocal: 2,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Diego Cervero', minuto: "22'", equipo: 'local', codigo: 'diego-cervero-otero' },
                { jugador: 'Borja Navarro', minuto: "34'", equipo: 'visitante' },
                { jugador: 'Diego Cervero', minuto: "54'", equipo: 'local', codigo: 'diego-cervero-otero', tipo: 'penalti' },
                { jugador: 'Javi Sánchez', minuto: "57'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 29,
          fecha: '17 MAR',
          partidos: [
            {
              local: 'C.D. Leganés',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Carlos Martínez', minuto: "78'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 30,
          fecha: '23 MAR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Zamora C.F.',
              golesLocal: 3,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Sergio García', minuto: "3'", equipo: 'visitante' },
                { jugador: 'Sergio García', minuto: "43'", equipo: 'visitante' },
                { jugador: 'Manu Busto', minuto: "59'", equipo: 'local', codigo: 'manuel-adolfo-busto-loza' },
                { jugador: 'Diego Cervero', minuto: "60'", equipo: 'local', codigo: 'diego-cervero-otero' },
                { jugador: 'Diego Cervero', minuto: "78'", equipo: 'local', codigo: 'diego-cervero-otero' },
              ],
            },
          ],
        },
        {
          numero: 31,
          fecha: '28 MAR',
          partidos: [
            {
              local: 'Real Madrid C',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Burgui', minuto: "50'", equipo: 'local' },
                { jugador: 'Diego Cervero', minuto: "85'", equipo: 'visitante', codigo: 'diego-cervero-otero', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 32,
          fecha: '7 ABR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Club Atlético de Madrid B',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Josep Señé', minuto: "84'", equipo: 'local', codigo: 'josep-sene-escudero' },
                { jugador: 'Diego Cervero', minuto: "86'", equipo: 'local', codigo: 'diego-cervero-otero' },
              ],
            },
          ],
        },
        {
          numero: 33,
          fecha: '14 ABR',
          partidos: [
            {
              local: 'C.D. Guijuelo',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [],
            },
          ],
        },
        {
          numero: 34,
          fecha: '21 ABR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Tenerife',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Diego Cervero', minuto: "26'", equipo: 'local', codigo: 'diego-cervero-otero' },
                { jugador: 'Luismi Loro', minuto: "73'", equipo: 'visitante' },
                { jugador: 'Alberto Jiménez', minuto: "77'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 35,
          fecha: '27 ABR',
          partidos: [
            {
              local: 'Getafe C.F. B',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 3,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Diego Cervero', minuto: "60'", equipo: 'visitante', codigo: 'diego-cervero-otero' },
                { jugador: 'Diego Cervero', minuto: "69'", equipo: 'visitante', codigo: 'diego-cervero-otero', tipo: 'penalti' },
                { jugador: 'Diego Cervero', minuto: "88'", equipo: 'visitante', codigo: 'diego-cervero-otero' },
              ],
            },
          ],
        },
        {
          numero: 36,
          fecha: '5 MAY',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Coruxo F.C.',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [],
            },
          ],
        },
        {
          numero: 37,
          fecha: '12 MAY',
          partidos: [
            {
              local: 'Club Marino de Luanco',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Espolita', minuto: "37'", equipo: 'local' },
                { jugador: 'Álvaro Cuello', minuto: "49'", equipo: 'visitante', codigo: 'alvaro-garcia-cuello' },
                { jugador: 'Xavi Moré', minuto: "68'", equipo: 'visitante', codigo: 'xavier-more-roca' },
              ],
            },
          ],
        },
        {
          numero: 38,
          fecha: '19 MAY',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Sporting de Gijón B',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Casares', minuto: "67'", equipo: 'local', codigo: 'francisco-javier-casares-garcia' },
              ],
            },
          ],
        },
      ],
    },
    '2011-12': {
      jornadas: [
        {
          numero: 1,
          fecha: '21 AGO',
          partidos: [
            {
              local: 'C.D. Leganés',
              visitante: 'Real Oviedo',
              golesLocal: 3,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Víctor Fernández', minuto: "18'", equipo: 'local', tipo: 'penalti' },
                { jugador: 'Víctor Fernández', minuto: "21'", equipo: 'local' },
                { jugador: 'Óscar Martínez', minuto: "27'", equipo: 'visitante', codigo: 'oscar-martinez-cid' },
                { jugador: 'Azcárate', minuto: "69'", equipo: 'visitante', tipo: 'propia' },
                { jugador: 'Víctor Fernández', minuto: "70'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 2,
          fecha: '28 AGO',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Toledo',
              golesLocal: 0,
              golesVisitante: 3,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'David Sanz', minuto: "9'", equipo: 'visitante' },
                { jugador: 'Javi Fernández', minuto: "36'", equipo: 'visitante' },
                { jugador: 'Dani Alonso', minuto: "89'", equipo: 'visitante', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 3,
          fecha: '4 SEP',
          partidos: [
            {
              local: 'R.C. Celta de Vigo B',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Jota Peleteiro', minuto: "2'", equipo: 'local' },
                { jugador: 'Manteca', minuto: "54'", equipo: 'local' },
                { jugador: 'Borja Rubiato', minuto: "59'", equipo: 'visitante', codigo: 'borja-rubiato-martinez' },
                { jugador: 'Óscar Martínez', minuto: "87'", equipo: 'visitante', codigo: 'oscar-martinez-cid' },
              ],
            },
          ],
        },
        {
          numero: 4,
          fecha: '11 SEP',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Lugo',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Manu', minuto: "42'", equipo: 'visitante', tipo: 'penalti' },
                { jugador: 'Xavi Moré', minuto: "86'", equipo: 'local', codigo: 'xavier-more-roca' },
                { jugador: 'Monti', minuto: "88'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 5,
          fecha: '18 SEP',
          partidos: [
            {
              local: 'Club Atlético de Madrid B',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 3,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Kader', minuto: "12'", equipo: 'local' },
                { jugador: 'Manu Busto', minuto: "59'", equipo: 'visitante', codigo: 'manuel-adolfo-busto-loza' },
                { jugador: 'Xavi Moré', minuto: "70'", equipo: 'visitante', codigo: 'xavier-more-roca' },
                { jugador: 'Xavi Moré', minuto: "74'", equipo: 'visitante', codigo: 'xavier-more-roca' },
                { jugador: 'Gerard Oliva', minuto: "81'", equipo: 'local' },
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
              visitante: 'La Roda C.F.',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Manu Busto', minuto: "30'", equipo: 'local', codigo: 'manuel-adolfo-busto-loza', tipo: 'penalti' },
                { jugador: 'Jesús García', minuto: "77'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 7,
          fecha: '2 OCT',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Club Marino de Luanco',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Manu Busto', minuto: "33'", equipo: 'local', codigo: 'manuel-adolfo-busto-loza' },
              ],
            },
          ],
        },
        {
          numero: 8,
          fecha: '9 OCT',
          partidos: [
            {
              local: 'R.S.D. Alcalá',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Gorka', minuto: "77'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 9,
          fecha: '16 OCT',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'U.D. Vecindario',
              golesLocal: 3,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Juanma', minuto: "61'", equipo: 'local', codigo: 'juan-manuel-marrero-monzon' },
                { jugador: 'Manu Busto', minuto: "64'", equipo: 'local', codigo: 'manuel-adolfo-busto-loza' },
                { jugador: 'Pelayo', minuto: "68'", equipo: 'local', codigo: 'pelayo-novo-garcia' },
              ],
            },
          ],
        },
        {
          numero: 10,
          fecha: '23 OCT',
          partidos: [
            {
              local: 'Real Sporting de Gijón B',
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
          fecha: '30 OCT',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'U.B. Conquense',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Manu Busto', minuto: "38'", equipo: 'local', codigo: 'manuel-adolfo-busto-loza' },
              ],
            },
          ],
        },
        {
          numero: 12,
          fecha: '6 NOV',
          partidos: [
            {
              local: 'Albacete Balompié',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Manu Busto', minuto: "12'", equipo: 'visitante', codigo: 'manuel-adolfo-busto-loza', tipo: 'penalti' },
                { jugador: 'Aitor Sanz', minuto: "29'", equipo: 'visitante', codigo: 'aitor-sanz-martin' },
                { jugador: 'David Torres', minuto: "77'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 13,
          fecha: '13 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Coruxo F.C.',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Juanma', minuto: "41'", equipo: 'local', codigo: 'juan-manuel-marrero-monzon' },
                { jugador: 'Martins', minuto: "49'", equipo: 'local', codigo: 'matar-diop-martins' },
              ],
            },
          ],
        },
        {
          numero: 14,
          fecha: '20 NOV',
          partidos: [
            {
              local: 'Getafe C.F. B',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Javi Flores', minuto: "57'", equipo: 'local' },
                { jugador: 'Aitor Sanz', minuto: "64'", equipo: 'visitante', codigo: 'aitor-sanz-martin' },
              ],
            },
          ],
        },
        {
          numero: 15,
          fecha: '27 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Montañeros C.F.',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Pelayo', minuto: "48'", equipo: 'local', codigo: 'pelayo-novo-garcia' },
                { jugador: 'Quique Cubas', minuto: "57'", equipo: 'visitante' },
                { jugador: 'Pelayo', minuto: "89'", equipo: 'local', codigo: 'pelayo-novo-garcia' },
              ],
            },
          ],
        },
        {
          numero: 16,
          fecha: '4 DIC',
          partidos: [
            {
              local: 'Real Madrid Castilla',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 3,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Óscar Martínez', minuto: "4'", equipo: 'visitante', codigo: 'oscar-martinez-cid' },
                { jugador: 'Borja Rubiato', minuto: "42'", equipo: 'visitante', codigo: 'borja-rubiato-martinez' },
                { jugador: 'Manu Busto', minuto: "67'", equipo: 'visitante', codigo: 'manuel-adolfo-busto-loza' },
                { jugador: 'Víctor Merchán', minuto: "72'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 17,
          fecha: '11 DIC',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Tenerife',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Nano', minuto: "44'", equipo: 'local', codigo: 'mariano-gonzalez-maroto' },
              ],
            },
          ],
        },
        {
          numero: 18,
          fecha: '18 DIC',
          partidos: [
            {
              local: 'Rayo Vallecano B',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Rober', minuto: "5'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 19,
          fecha: '8 ENE',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'U.D. San Sebastián de Los Reyes',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Pelayo', minuto: "49'", equipo: 'local', codigo: 'pelayo-novo-garcia' },
                { jugador: 'Pelayo', minuto: "51'", equipo: 'local', codigo: 'pelayo-novo-garcia' },
              ],
            },
          ],
        },
        {
          numero: 20,
          fecha: '15 ENE',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Leganés',
              golesLocal: 5,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Manu Busto', minuto: "7'", equipo: 'local', codigo: 'manuel-adolfo-busto-loza' },
                { jugador: 'Nano', minuto: "22'", equipo: 'local', codigo: 'mariano-gonzalez-maroto' },
                { jugador: 'Manu Busto', minuto: "47'", equipo: 'local', codigo: 'manuel-adolfo-busto-loza' },
                { jugador: 'Álvaro Cuello', minuto: "50'", equipo: 'local', codigo: 'alvaro-garcia-cuello' },
                { jugador: 'Pelayo', minuto: "60'", equipo: 'local', codigo: 'pelayo-novo-garcia' },
              ],
            },
          ],
        },
        {
          numero: 21,
          fecha: '22 ENE',
          partidos: [
            {
              local: 'C.D. Toledo',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Dani Alonso', minuto: "17'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 22,
          fecha: '29 ENE',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'R.C. Celta de Vigo B',
              golesLocal: 3,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Héctor Ladero', minuto: "38'", equipo: 'local', tipo: 'propia' },
                { jugador: 'Abasolo', minuto: "52'", equipo: 'local', codigo: 'paul-abasolo-amantegui' },
                { jugador: 'Nano', minuto: "54'", equipo: 'local', codigo: 'mariano-gonzalez-maroto' },
              ],
            },
          ],
        },
        {
          numero: 23,
          fecha: '5 FEB',
          partidos: [
            {
              local: 'C.D. Lugo',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Óscar Martínez', minuto: "5'", equipo: 'visitante', codigo: 'oscar-martinez-cid' },
                { jugador: 'Félix Quero', minuto: "14'", equipo: 'local' },
                { jugador: 'Abasolo', minuto: "64'", equipo: 'visitante', codigo: 'paul-abasolo-amantegui' },
                { jugador: 'Belencoso', minuto: "78'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 24,
          fecha: '12 FEB',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Club Atlético de Madrid B',
              golesLocal: 0,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Luque', minuto: "28'", equipo: 'visitante' },
                { jugador: 'Pedro Martín', minuto: "85'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 25,
          fecha: '19 FEB',
          partidos: [
            {
              local: 'La Roda C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 3,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Berni', minuto: "12'", equipo: 'local' },
                { jugador: 'Megías', minuto: "37'", equipo: 'local' },
                { jugador: 'Sergio Ortiz', minuto: "78'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 26,
          fecha: '26 FEB',
          partidos: [
            {
              local: 'Club Marino de Luanco',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Nano', minuto: "71'", equipo: 'visitante', codigo: 'mariano-gonzalez-maroto' },
                { jugador: 'Nano', minuto: "87'", equipo: 'visitante', codigo: 'mariano-gonzalez-maroto' },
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
              visitante: 'R.S.D. Alcalá',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Teo', minuto: "19'", equipo: 'local', codigo: 'teodoro-jose-tirado-garcia' },
              ],
            },
          ],
        },
        {
          numero: 28,
          fecha: '11 MAR',
          partidos: [
            {
              local: 'U.D. Vecindario',
              visitante: 'Real Oviedo',
              golesLocal: 3,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Pollo', minuto: "72'", equipo: 'local' },
                { jugador: 'Moisés', minuto: "81'", equipo: 'local' },
                { jugador: 'Maikel', minuto: "89'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 29,
          fecha: '17 MAR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Sporting de Gijón B',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Manu Busto', minuto: "9'", equipo: 'local', codigo: 'manuel-adolfo-busto-loza', tipo: 'penalti' },
                { jugador: 'Guerrero', minuto: "80'", equipo: 'visitante' },
                { jugador: 'Juanpa', minuto: "86'", equipo: 'local', codigo: 'juan-pablo-de-miguel-bravo' },
              ],
            },
          ],
        },
        {
          numero: 30,
          fecha: '21 MAR',
          partidos: [
            {
              local: 'U.B. Conquense',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Mauri', minuto: "85'", equipo: 'local' },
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
              visitante: 'Albacete Balompié',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Pelayo', minuto: "44'", equipo: 'local', codigo: 'pelayo-novo-garcia' },
              ],
            },
          ],
        },
        {
          numero: 32,
          fecha: '1 ABR',
          partidos: [
            {
              local: 'Coruxo F.C.',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Óscar Martínez', minuto: "13'", equipo: 'visitante', codigo: 'oscar-martinez-cid' },
                { jugador: 'Jesús Varela', minuto: "59'", equipo: 'local', tipo: 'penalti' },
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
              visitante: 'Getafe C.F. B',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Juanpa', minuto: "16'", equipo: 'local', codigo: 'juan-pablo-de-miguel-bravo' },
                { jugador: 'Jorge Gotor', minuto: "55'", equipo: 'visitante' },
                { jugador: 'Nacho Martínez', minuto: "89'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 34,
          fecha: '15 ABR',
          partidos: [
            {
              local: 'Montañeros C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Teo', minuto: "13'", equipo: 'visitante', codigo: 'teodoro-jose-tirado-garcia' },
                { jugador: 'Iván Pérez', minuto: "65'", equipo: 'local' },
                { jugador: 'Quique Cubas', minuto: "87'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 35,
          fecha: '22 ABR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Madrid Castilla',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Óscar Martínez', minuto: "33'", equipo: 'local', codigo: 'oscar-martinez-cid' },
              ],
            },
          ],
        },
        {
          numero: 36,
          fecha: '29 ABR',
          partidos: [
            {
              local: 'C.D. Tenerife',
              visitante: 'Real Oviedo',
              golesLocal: 3,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Jorge Perona', minuto: "11'", equipo: 'local' },
                { jugador: 'Jorge Perona', minuto: "44'", equipo: 'local' },
                { jugador: 'Jorge Perona', minuto: "78'", equipo: 'local', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 37,
          fecha: '6 MAY',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Rayo Vallecano B',
              golesLocal: 3,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Manu Busto', minuto: "42'", equipo: 'local', codigo: 'manuel-adolfo-busto-loza' },
                { jugador: 'Manu Busto', minuto: "50'", equipo: 'local', codigo: 'manuel-adolfo-busto-loza' },
                { jugador: 'Jorge Sáez', minuto: "58'", equipo: 'visitante' },
                { jugador: 'Martins', minuto: "67'", equipo: 'local', codigo: 'matar-diop-martins' },
              ],
            },
          ],
        },
        {
          numero: 38,
          fecha: '13 MAY',
          partidos: [
            {
              local: 'U.D. San Sebastián de Los Reyes',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Héctor', minuto: "32'", equipo: 'local' },
                { jugador: 'Héctor', minuto: "84'", equipo: 'local' },
              ],
            },
          ],
        },
      ],
    },
    '2010-11': {
      jornadas: [
        {
          numero: 1,
          fecha: '29 AGO',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'U.D. Logroñés',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Perona', minuto: "19'", equipo: 'local', codigo: 'jorge-perona-garcia' },
                { jugador: 'Xavi Moré', minuto: "79'", equipo: 'visitante', tipo: 'propia' },
              ],
            },
          ],
        },
        {
          numero: 2,
          fecha: '5 SEP',
          partidos: [
            {
              local: 'R.S. Gimnástica de Torrelavega',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Cusi', minuto: "32'", equipo: 'local', tipo: 'penalti' },
                { jugador: 'Brazález', minuto: "90'", equipo: 'local' },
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
              visitante: 'Barakaldo C.F.',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Torres', minuto: "18'", equipo: 'visitante' },
                { jugador: 'Perona', minuto: "43'", equipo: 'local', codigo: 'jorge-perona-garcia' },
                { jugador: 'César Negredo', minuto: "90'", equipo: 'local', codigo: 'cesar-negredo-sanchez' },
              ],
            },
          ],
        },
        {
          numero: 4,
          fecha: '19 SEP',
          partidos: [
            {
              local: 'C.F. Palencia',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Alejandro', minuto: "59'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 5,
          fecha: '22 SEP',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Mirandés',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              nota: 'Según la crónica oficial, el segundo entrenador Sergio Inclán y Negredo fueron amonestados; no consta en el acta.',
              notaEn: "According to the official report, assistant coach Sergio Inclán and Negredo were booked; not recorded in the referee's report.",
              goleadores: [
                { jugador: 'Jony Ñíguez', minuto: "62'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 6,
          fecha: '26 SEP',
          partidos: [
            {
              local: 'Real Sporting de Gijón B',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              nota: 'Según la crónica oficial, el entrenador Pichi Lucas fue amonestado; no consta en el acta.',
              notaEn: "According to the official report, coach Pichi Lucas was booked; not recorded in the referee's report.",
              goleadores: [],
            },
          ],
        },
        {
          numero: 7,
          fecha: '3 OCT',
          partidos: [
            {
              local: 'S.D. Eibar',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'López Ramos', minuto: "32'", equipo: 'visitante', codigo: 'daniel-lopez-ramos' },
                { jugador: 'Altuna', minuto: "84'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 8,
          fecha: '10 OCT',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Peña Sport F.C.',
              golesLocal: 4,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Perona', minuto: "14'", equipo: 'local', codigo: 'jorge-perona-garcia' },
                { jugador: 'Gorka de Carlos', minuto: "34'", equipo: 'visitante' },
                { jugador: 'Manu Busto', minuto: "89'", equipo: 'local', codigo: 'manuel-adolfo-busto-loza', tipo: 'penalti' },
                { jugador: 'Perona', minuto: "90'", equipo: 'local', codigo: 'jorge-perona-garcia' },
                { jugador: 'Txitxo', minuto: "90'", equipo: 'local', tipo: 'propia' },
              ],
            },
          ],
        },
        {
          numero: 9,
          fecha: '16 OCT',
          partidos: [
            {
              local: 'Bilbao Athletic',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [],
            },
          ],
        },
        {
          numero: 10,
          fecha: '24 OCT',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. La Muela',
              golesLocal: 4,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Mainz', minuto: "6'", equipo: 'visitante' },
                { jugador: 'Manu Busto', minuto: "26'", equipo: 'local', codigo: 'manuel-adolfo-busto-loza' },
                { jugador: 'César Negredo', minuto: "85'", equipo: 'local', codigo: 'cesar-negredo-sanchez' },
                { jugador: 'Miguel', minuto: "88'", equipo: 'local', codigo: 'miguel-angel-lopez-cedron-freije' },
                { jugador: 'Borja Rubiato', minuto: "95'", equipo: 'local', codigo: 'borja-rubiato-martinez' },
              ],
            },
          ],
        },
        {
          numero: 11,
          fecha: '31 OCT',
          partidos: [
            {
              local: 'Deportivo Alavés',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Manu Busto', minuto: "11'", equipo: 'visitante', codigo: 'manuel-adolfo-busto-loza' },
                { jugador: 'Geni', minuto: "22'", equipo: 'local' },
                { jugador: 'Geni', minuto: "29'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 12,
          fecha: '6 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'S.D. Lemona',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Manu Busto', minuto: "33'", equipo: 'local', codigo: 'manuel-adolfo-busto-loza' },
                { jugador: 'Urko Vera', minuto: "86'", equipo: 'visitante' },
                { jugador: 'Urko Vera', minuto: "89'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 13,
          fecha: '14 NOV',
          partidos: [
            {
              local: 'C.D. Guijuelo',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [],
            },
          ],
        },
        {
          numero: 14,
          fecha: '21 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Cultural y Deportiva Leonesa',
              golesLocal: 2,
              golesVisitante: 2,
              estado: 'finalizado',
              nota: "Según la crónica oficial, el delegado Silva fue expulsado en el 86' por protestar; no consta en el acta.",
              notaEn: "According to the official report, team delegate Silva was sent off in the 86th minute for protesting; not recorded in the referee's report.",
              goleadores: [
                { jugador: 'Pelayo', minuto: "7'", equipo: 'local', codigo: 'pelayo-novo-garcia' },
                { jugador: 'Mena', minuto: "49'", equipo: 'visitante', tipo: 'penalti' },
                { jugador: 'Perona', minuto: "75'", equipo: 'local', codigo: 'jorge-perona-garcia' },
                { jugador: 'Santi Santos', minuto: "89'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 15,
          fecha: '28 NOV',
          partidos: [
            {
              local: 'Zamora C.F.',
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
          fecha: '5 DIC',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Caudal Deportivo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Manu Busto', minuto: "13'", equipo: 'local', codigo: 'manuel-adolfo-busto-loza' },
                { jugador: 'Jorge', minuto: "47'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 17,
          fecha: '11 DIC',
          partidos: [
            {
              local: 'C.A. Osasuna B',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Annunziata', minuto: "8'", equipo: 'local' },
                { jugador: 'Ekhi', minuto: "20'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 18,
          fecha: '19 DIC',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Sociedad B',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [],
            },
          ],
        },
        {
          numero: 19,
          fecha: '23 DIC',
          partidos: [
            {
              local: 'Real Unión Club',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Miguel', minuto: "61'", equipo: 'visitante', codigo: 'miguel-angel-lopez-cedron-freije' },
                { jugador: 'Perona', minuto: "89'", equipo: 'visitante', codigo: 'jorge-perona-garcia' },
              ],
            },
          ],
        },
        {
          numero: 20,
          fecha: '9 ENE',
          partidos: [
            {
              local: 'U.D. Logroñés',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Cervero', minuto: "37'", equipo: 'local', tipo: 'penalti' },
                { jugador: 'Osado', minuto: "52'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 21,
          fecha: '16 ENE',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'R.S. Gimnástica de Torrelavega',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [],
            },
          ],
        },
        {
          numero: 22,
          fecha: '23 ENE',
          partidos: [
            {
              local: 'Barakaldo C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Manu Busto', minuto: "88'", equipo: 'visitante', codigo: 'manuel-adolfo-busto-loza', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 23,
          fecha: '30 ENE',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.F. Palencia',
              golesLocal: 2,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Pelayo', minuto: "32'", equipo: 'local', codigo: 'pelayo-novo-garcia' },
                { jugador: 'Alejandro', minuto: "36'", equipo: 'visitante' },
                { jugador: 'Rui', minuto: "88'", equipo: 'visitante' },
                { jugador: 'Manu Busto', minuto: "89'", equipo: 'local', codigo: 'manuel-adolfo-busto-loza' },
              ],
            },
          ],
        },
        {
          numero: 24,
          fecha: '6 FEB',
          partidos: [
            {
              local: 'C.D. Mirandés',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Pablo Infante', minuto: "69'", equipo: 'local' },
                { jugador: 'Ubis', minuto: "88'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 25,
          fecha: '13 FEB',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Sporting de Gijón B',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'José Cruz', minuto: "24'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 26,
          fecha: '20 FEB',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'S.D. Eibar',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Xavi Moré', minuto: "7'", equipo: 'local', codigo: 'xavier-more-roca' },
                { jugador: 'Perona', minuto: "44'", equipo: 'local', codigo: 'jorge-perona-garcia', tipo: 'penalti' },
                { jugador: 'Cascón', minuto: "73'", equipo: 'visitante', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 27,
          fecha: '27 FEB',
          partidos: [
            {
              local: 'Peña Sport F.C.',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Barrena', minuto: "21'", equipo: 'local' },
                { jugador: 'Jorge Eugenio Rodríguez', minuto: "70'", equipo: 'visitante', codigo: 'jorge-eugenio-rodriguez-alvarez' },
              ],
            },
          ],
        },
        {
          numero: 28,
          fecha: '6 MAR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Bilbao Athletic',
              golesLocal: 3,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Víctor David', minuto: "30'", equipo: 'local', codigo: 'victor-david-diaz-miguel' },
                { jugador: 'Xavi Moré', minuto: "37'", equipo: 'local', codigo: 'xavier-more-roca' },
                { jugador: 'Manu Busto', minuto: "46'", equipo: 'local', codigo: 'manuel-adolfo-busto-loza' },
              ],
            },
          ],
        },
        {
          numero: 29,
          fecha: '13 MAR',
          partidos: [
            {
              local: 'C.D. La Muela',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Borja Rubiato', minuto: "59'", equipo: 'visitante', codigo: 'borja-rubiato-martinez' },
                { jugador: 'Mainz', minuto: "61'", equipo: 'local' },
                { jugador: 'Nano', minuto: "68'", equipo: 'visitante', codigo: 'mariano-gonzalez-maroto' },
              ],
            },
          ],
        },
        {
          numero: 30,
          fecha: '20 MAR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Deportivo Alavés',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Manu Busto', minuto: "13'", equipo: 'local', codigo: 'manuel-adolfo-busto-loza' },
                { jugador: 'Borja Rubiato', minuto: "79'", equipo: 'local', codigo: 'borja-rubiato-martinez', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 31,
          fecha: '26 MAR',
          partidos: [
            {
              local: 'S.D. Lemona',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Pascual', minuto: "77'", equipo: 'visitante', codigo: 'pascual-puente-aller' },
              ],
            },
          ],
        },
        {
          numero: 32,
          fecha: '3 ABR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Guijuelo',
              golesLocal: 2,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Manu Busto', minuto: "45'", equipo: 'local', codigo: 'manuel-adolfo-busto-loza' },
                { jugador: 'Torres', minuto: "71'", equipo: 'visitante' },
                { jugador: 'Joselito', minuto: "79'", equipo: 'visitante' },
                { jugador: 'López Ramos', minuto: "88'", equipo: 'local', codigo: 'daniel-lopez-ramos' },
              ],
            },
          ],
        },
        {
          numero: 33,
          fecha: '10 ABR',
          partidos: [
            {
              local: 'Cultural y Deportiva Leonesa',
              visitante: 'Real Oviedo',
              golesLocal: 4,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Borja Rubiato', minuto: "11'", equipo: 'visitante', codigo: 'borja-rubiato-martinez' },
                { jugador: 'Mena', minuto: "19'", equipo: 'local' },
                { jugador: 'Mena', minuto: "23'", equipo: 'local' },
                { jugador: 'Rubén Rivera', minuto: "71'", equipo: 'local' },
                { jugador: 'Vergara', minuto: "90'", equipo: 'local' },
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
              visitante: 'Zamora C.F.',
              golesLocal: 3,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Víctor David', minuto: "4'", equipo: 'local', codigo: 'victor-david-diaz-miguel' },
                { jugador: 'Manu Busto', minuto: "25'", equipo: 'local', codigo: 'manuel-adolfo-busto-loza', tipo: 'penalti' },
                { jugador: 'Xavi Moré', minuto: "67'", equipo: 'local', codigo: 'xavier-more-roca' },
              ],
            },
          ],
        },
        {
          numero: 35,
          fecha: '24 ABR',
          partidos: [
            {
              local: 'Caudal Deportivo',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Borja Rubiato', minuto: "2'", equipo: 'visitante', codigo: 'borja-rubiato-martinez' },
                { jugador: 'Xavi Moré', minuto: "73'", equipo: 'visitante', codigo: 'xavier-more-roca' },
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
              visitante: 'C.A. Osasuna B',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Miguel', minuto: "71'", equipo: 'local', codigo: 'miguel-angel-lopez-cedron-freije' },
              ],
            },
          ],
        },
        {
          numero: 37,
          fecha: '8 MAY',
          partidos: [
            {
              local: 'Real Sociedad B',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Pablo Carnero', minuto: "33'", equipo: 'visitante', codigo: 'pablo-alberto-carnero-llauger' },
              ],
            },
          ],
        },
        {
          numero: 38,
          fecha: '15 MAY',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Unión Club',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Landeira', minuto: "53'", equipo: 'local', tipo: 'propia' },
                { jugador: 'Xavi Moré', minuto: "71'", equipo: 'local', codigo: 'xavier-more-roca' },
              ],
            },
          ],
        },
      ],
    },
    '2009-10': {
      jornadas: [
        {
          numero: 1,
          fecha: '30 AGO',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Toledo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Manu Busto', minuto: "19'", equipo: 'local', codigo: 'manuel-adolfo-busto-loza' },
                { jugador: 'Guille', minuto: "81'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 2,
          fecha: '6 SEP',
          partidos: [
            {
              local: 'C.D. Guadalajara',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Alain', minuto: "1'", equipo: 'local' },
                { jugador: 'Gustavo Souto', minuto: "71'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 3,
          fecha: '13 SEP',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'A.D. Alcorcón',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Borja', minuto: "37'", equipo: 'visitante' },
                { jugador: 'Miguel', minuto: "73'", equipo: 'local', codigo: 'miguel-angel-lopez-cedron-freije' },
              ],
            },
          ],
        },
        {
          numero: 4,
          fecha: '20 SEP',
          partidos: [
            {
              local: 'Club Atlético de Madrid B',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Curro', minuto: "37'", equipo: 'visitante', codigo: 'antonio-jose-gonzalez-garcia', tipo: 'penalti' },
                { jugador: 'Manu Busto', minuto: "67'", equipo: 'visitante', codigo: 'manuel-adolfo-busto-loza' },
              ],
            },
          ],
        },
        {
          numero: 5,
          fecha: '23 SEP',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Racing de Santander B',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [],
            },
          ],
        },
        {
          numero: 6,
          fecha: '27 SEP',
          partidos: [
            {
              local: 'U.B. Conquense',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [],
            },
          ],
        },
        {
          numero: 7,
          fecha: '4 OCT',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.P. Cacereño',
              golesLocal: 4,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Miguel', minuto: "2'", equipo: 'local', codigo: 'miguel-angel-lopez-cedron-freije' },
                { jugador: 'Iván Ania', minuto: "15'", equipo: 'local', codigo: 'ivan-ania-cadavieco' },
                { jugador: 'Curro', minuto: "63'", equipo: 'local', codigo: 'antonio-jose-gonzalez-garcia', tipo: 'penalti' },
                { jugador: 'Rayco', minuto: "87'", equipo: 'local', codigo: 'rayco-garcia-dauta' },
              ],
            },
          ],
        },
        {
          numero: 8,
          fecha: '11 OCT',
          partidos: [
            {
              local: 'Real Sporting de Gijón B',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Carlinos', minuto: "58'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 9,
          fecha: '18 OCT',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Tenerife B',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Rayco', minuto: "3'", equipo: 'local', codigo: 'rayco-garcia-dauta' },
              ],
            },
          ],
        },
        {
          numero: 10,
          fecha: '25 OCT',
          partidos: [
            {
              local: 'A.D. Cerro de Reyes Badajoz Atlético',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Golo', minuto: "21'", equipo: 'local' },
                { jugador: 'Manu Busto', minuto: "48'", equipo: 'visitante', codigo: 'manuel-adolfo-busto-loza' },
                { jugador: 'Curro', minuto: "84'", equipo: 'visitante', codigo: 'antonio-jose-gonzalez-garcia', tipo: 'penalti' },
                { jugador: 'Enzo Noir', minuto: "88'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 11,
          fecha: '1 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'U.D. Puertollano',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              nota: 'Según la crónica oficial, también fueron amonestados Curro y el entrenador Pichi Lucas; no consta en el acta.',
              notaEn: "According to the official report, Curro and coach Pichi Lucas were also booked; not recorded in the referee's report.",
              goleadores: [],
            },
          ],
        },
        {
          numero: 12,
          fecha: '8 NOV',
          partidos: [
            {
              local: 'R.S.D. Alcalá',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Mario Prieto', minuto: "11'", equipo: 'local', tipo: 'propia' },
              ],
            },
          ],
        },
        {
          numero: 13,
          fecha: '15 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Leganés',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              nota: 'Según la crónica oficial, el entrenador Pichi Lucas fue amonestado; no consta en el acta.',
              notaEn: "According to the official report, coach Pichi Lucas was booked; not recorded in the referee's report.",
              goleadores: [],
            },
          ],
        },
        {
          numero: 14,
          fecha: '22 NOV',
          partidos: [
            {
              local: 'Real Madrid Castilla',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Xavi Moré', minuto: "85'", equipo: 'visitante', codigo: 'xavier-more-roca' },
              ],
            },
          ],
        },
        {
          numero: 15,
          fecha: '28 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'R.S. Gimnástica de Torrelavega',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Jandro', minuto: "35'", equipo: 'local', codigo: 'alejandro-martinez-diaz' },
              ],
            },
          ],
        },
        {
          numero: 16,
          fecha: '6 DIC',
          partidos: [
            {
              local: 'C.F. Villanovense',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Xavi Moré', minuto: "8'", equipo: 'visitante', codigo: 'xavier-more-roca' },
                { jugador: 'Edu Jurado', minuto: "45'", equipo: 'local' },
                { jugador: 'Gonzalo', minuto: "74'", equipo: 'visitante', codigo: 'gonzalo-de-la-fuente-de-la-iglesia' },
              ],
            },
          ],
        },
        {
          numero: 17,
          fecha: '13 DIC',
          partidos: [
            {
              local: 'U.D. Vecindario',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Rubén González', minuto: "33'", equipo: 'visitante', codigo: 'ruben-gonzalez-gonzalez' },
                { jugador: 'Armando Invernón', minuto: "54'", equipo: 'visitante', codigo: 'armando-invernon-menendez' },
                { jugador: 'Poncho', minuto: "88'", equipo: 'local' },
                { jugador: 'Yeray Ortega', minuto: "93'", equipo: 'local', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 18,
          fecha: '20 DIC',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'U.D. Lanzarote',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Manu Busto', minuto: "18'", equipo: 'local', codigo: 'manuel-adolfo-busto-loza' },
                { jugador: 'Manu Busto', minuto: "54'", equipo: 'local', codigo: 'manuel-adolfo-busto-loza' },
              ],
            },
          ],
        },
        {
          numero: 19,
          fecha: '3 ENE',
          partidos: [
            {
              local: 'Universidad de Las Palmas de Gran Canaria C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 3,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Acoidán Roque', minuto: "34'", equipo: 'local' },
                { jugador: 'Aridai Cabrera', minuto: "81'", equipo: 'local' },
                { jugador: 'Aridai Cabrera', minuto: "90+4'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 20,
          fecha: '18 FEB',
          partidos: [
            {
              local: 'C.D. Toledo',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              nota: 'Suspendido al descanso (0-1) el 10 de enero de 2010 por la nieve; la segunda parte se jugó el 18 de febrero de 2010',
              notaEn: 'Abandoned at half-time (0-1) on 10 January 2010 due to snow; the second half was played on 18 February 2010',
              goleadores: [
                { jugador: 'Manu Busto', minuto: "15'", equipo: 'visitante', codigo: 'manuel-adolfo-busto-loza' },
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
              visitante: 'C.D. Guadalajara',
              golesLocal: 3,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Jandro', minuto: "9'", equipo: 'local', codigo: 'alejandro-martinez-diaz' },
                { jugador: 'Alain', minuto: "54'", equipo: 'visitante' },
                { jugador: 'Manu Busto', minuto: "60'", equipo: 'local', codigo: 'manuel-adolfo-busto-loza' },
                { jugador: 'Rayco', minuto: "93'", equipo: 'local', codigo: 'rayco-garcia-dauta' },
              ],
            },
          ],
        },
        {
          numero: 22,
          fecha: '24 ENE',
          partidos: [
            {
              local: 'A.D. Alcorcón',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'David Sanz', minuto: "4'", equipo: 'local' },
                { jugador: 'Bravo', minuto: "89'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 23,
          fecha: '31 ENE',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Club Atlético de Madrid B',
              golesLocal: 4,
              golesVisitante: 3,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Xavi Moré', minuto: "4'", equipo: 'local', codigo: 'xavier-more-roca' },
                { jugador: 'Jorge Pulido', minuto: "23'", equipo: 'visitante' },
                { jugador: 'Carlos Indiano', minuto: "48'", equipo: 'visitante', tipo: 'penalti' },
                { jugador: 'Xavi Moré', minuto: "58'", equipo: 'local', codigo: 'xavier-more-roca' },
                { jugador: 'Perona', minuto: "74'", equipo: 'local', codigo: 'jorge-perona-garcia' },
                { jugador: 'Jorge Molino', minuto: "83'", equipo: 'visitante' },
                { jugador: 'Curro', minuto: "89'", equipo: 'local', codigo: 'antonio-jose-gonzalez-garcia', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 24,
          fecha: '7 FEB',
          partidos: [
            {
              local: 'Racing de Santander B',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Manu Busto', minuto: "40'", equipo: 'visitante', codigo: 'manuel-adolfo-busto-loza' },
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
              visitante: 'U.B. Conquense',
              golesLocal: 3,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Xavi Moré', minuto: "5'", equipo: 'local', codigo: 'xavier-more-roca' },
                { jugador: 'Perona', minuto: "7'", equipo: 'local', codigo: 'jorge-perona-garcia' },
                { jugador: 'Santacruz', minuto: "43'", equipo: 'visitante', tipo: 'penalti' },
                { jugador: 'Jandro', minuto: "72'", equipo: 'local', codigo: 'alejandro-martinez-diaz' },
                { jugador: 'Martins', minuto: "87'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 26,
          fecha: '21 FEB',
          partidos: [
            {
              local: 'C.P. Cacereño',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Xavi Moré', minuto: "32'", equipo: 'visitante', codigo: 'xavier-more-roca' },
                { jugador: 'Rubén Jurado', minuto: "70'", equipo: 'local' },
                { jugador: 'Rayco', minuto: "89'", equipo: 'visitante', codigo: 'rayco-garcia-dauta' },
              ],
            },
          ],
        },
        {
          numero: 27,
          fecha: '28 FEB',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Sporting de Gijón B',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Manu Busto', minuto: "52'", equipo: 'local', codigo: 'manuel-adolfo-busto-loza' },
                { jugador: 'Jony López', minuto: "82'", equipo: 'visitante' },
                { jugador: 'Manu Busto', minuto: "89'", equipo: 'local', codigo: 'manuel-adolfo-busto-loza' },
              ],
            },
          ],
        },
        {
          numero: 28,
          fecha: '7 MAR',
          partidos: [
            {
              local: 'C.D. Tenerife B',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Rubén Rosquete', minuto: "10'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 29,
          fecha: '14 MAR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'A.D. Cerro de Reyes Badajoz Atlético',
              golesLocal: 3,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Jandro', minuto: "31'", equipo: 'local', codigo: 'alejandro-martinez-diaz' },
                { jugador: 'Manu Busto', minuto: "77'", equipo: 'local', codigo: 'manuel-adolfo-busto-loza', tipo: 'penalti' },
                { jugador: 'Pelayo', minuto: "85'", equipo: 'local', codigo: 'pelayo-novo-garcia' },
              ],
            },
          ],
        },
        {
          numero: 30,
          fecha: '21 MAR',
          partidos: [
            {
              local: 'U.D. Puertollano',
              visitante: 'Real Oviedo',
              golesLocal: 3,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Manu Busto', minuto: "21'", equipo: 'visitante', codigo: 'manuel-adolfo-busto-loza' },
                { jugador: 'Honorio Gallego', minuto: "61'", equipo: 'local' },
                { jugador: 'Addison', minuto: "65'", equipo: 'local' },
                { jugador: 'Addison', minuto: "81'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 31,
          fecha: '28 MAR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'R.S.D. Alcalá',
              golesLocal: 3,
              golesVisitante: 3,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Miguel Ramos', minuto: "43'", equipo: 'visitante' },
                { jugador: 'Manu Busto', minuto: "46'", equipo: 'local', codigo: 'manuel-adolfo-busto-loza' },
                { jugador: 'Manu Busto', minuto: "51'", equipo: 'local', codigo: 'manuel-adolfo-busto-loza' },
                { jugador: 'Roberto Izquierdo', minuto: "61'", equipo: 'visitante' },
                { jugador: 'Roberto Izquierdo', minuto: "75'", equipo: 'visitante' },
                { jugador: 'Manu Busto', minuto: "87'", equipo: 'local', codigo: 'manuel-adolfo-busto-loza', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 32,
          fecha: '4 ABR',
          partidos: [
            {
              local: 'C.D. Leganés',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Curro', minuto: "35'", equipo: 'visitante', codigo: 'antonio-jose-gonzalez-garcia' },
                { jugador: 'Quini', minuto: "87'", equipo: 'local', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 33,
          fecha: '11 ABR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Madrid Castilla',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Pelayo', minuto: "11'", equipo: 'local', codigo: 'pelayo-novo-garcia' },
                { jugador: 'Pelayo', minuto: "42'", equipo: 'local', codigo: 'pelayo-novo-garcia' },
                { jugador: 'Mateos', minuto: "80'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 34,
          fecha: '14 ABR',
          partidos: [
            {
              local: 'R.S. Gimnástica de Torrelavega',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Curro', minuto: "75'", equipo: 'visitante', codigo: 'antonio-jose-gonzalez-garcia', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 35,
          fecha: '18 ABR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.F. Villanovense',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [],
            },
          ],
        },
        {
          numero: 36,
          fecha: '25 ABR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'U.D. Vecindario',
              golesLocal: 9,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Yoni', minuto: "33'", equipo: 'visitante' },
                { jugador: 'Manu Busto', minuto: "42'", equipo: 'local', codigo: 'manuel-adolfo-busto-loza' },
                { jugador: 'Perona', minuto: "44'", equipo: 'local', codigo: 'jorge-perona-garcia' },
                { jugador: 'Manu Busto', minuto: "45'", equipo: 'local', codigo: 'manuel-adolfo-busto-loza' },
                { jugador: 'Pelayo', minuto: "55'", equipo: 'local', codigo: 'pelayo-novo-garcia' },
                { jugador: 'Manu Busto', minuto: "58'", equipo: 'local', codigo: 'manuel-adolfo-busto-loza' },
                { jugador: 'Perona', minuto: "63'", equipo: 'local', codigo: 'jorge-perona-garcia' },
                { jugador: 'Miguel', minuto: "79'", equipo: 'local', codigo: 'miguel-angel-lopez-cedron-freije' },
                { jugador: 'Miguel', minuto: "80'", equipo: 'local', codigo: 'miguel-angel-lopez-cedron-freije' },
                { jugador: 'Perona', minuto: "86'", equipo: 'local', codigo: 'jorge-perona-garcia' },
              ],
            },
          ],
        },
        {
          numero: 37,
          fecha: '2 MAY',
          partidos: [
            {
              local: 'U.D. Lanzarote',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Mario Prieto', minuto: "28'", equipo: 'visitante', codigo: 'mario-prieto-garcia' },
                { jugador: 'Manu Busto', minuto: "90'", equipo: 'visitante', codigo: 'manuel-adolfo-busto-loza' },
              ],
            },
          ],
        },
        {
          numero: 38,
          fecha: '9 MAY',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Universidad de Las Palmas de Gran Canaria C.F.',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Perona', minuto: "21'", equipo: 'local', codigo: 'jorge-perona-garcia' },
                { jugador: 'Pedro Vega', minuto: "61'", equipo: 'visitante' },
                { jugador: 'Ángel Sánchez', minuto: "85'", equipo: 'visitante' },
              ],
            },
          ],
        },
      ],
    },
    '2006-07': {
      jornadas: [
        {
          numero: 1,
          fecha: '27 AGO',
          partidos: [
            {
              local: 'Logroñés C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [],
            },
          ],
        },
        {
          numero: 2,
          fecha: '3 SEP',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Guijuelo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Raúl Castillo', minuto: "48'", equipo: 'local', codigo: 'raul-castillo-rubio' },
              ],
            },
          ],
        },
        {
          numero: 3,
          fecha: '10 SEP',
          partidos: [
            {
              local: 'Zamora C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Aitor Sanz', minuto: "22'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 4,
          fecha: '17 SEP',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Bilbao Athletic',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Servando', minuto: "84'", equipo: 'local', codigo: 'servando-sanchez-barahona' },
              ],
            },
          ],
        },
        {
          numero: 5,
          fecha: '24 SEP',
          partidos: [
            {
              local: 'Barakaldo C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Germán Beltrán', minuto: "61'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 6,
          fecha: '1 OCT',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Sestao River Club',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Añibarro', minuto: "62'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 7,
          fecha: '8 OCT',
          partidos: [
            {
              local: 'Amurrio Club',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Arribas', minuto: "57'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 8,
          fecha: '15 OCT',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'S.D. Lemona',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Jon Carrera', minuto: "56'", equipo: 'local', codigo: 'jon-carrera-fernandez' },
              ],
            },
          ],
        },
        {
          numero: 9,
          fecha: '21 OCT',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Universidad de Oviedo',
              golesLocal: 2,
              golesVisitante: 4,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Hugo Pérez', minuto: "36'", equipo: 'visitante' },
                { jugador: 'Tomás', minuto: "43'", equipo: 'visitante' },
                { jugador: 'Hugo Pérez', minuto: "49'", equipo: 'visitante' },
                { jugador: 'Jacobo Campos', minuto: "57'", equipo: 'local', codigo: 'jacobo-campos-pineiro' },
                { jugador: 'Raúl Castillo', minuto: "61'", equipo: 'local', codigo: 'raul-castillo-rubio' },
                { jugador: 'Pablo Sánchez', minuto: "81'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 10,
          fecha: '29 OCT',
          partidos: [
            {
              local: 'C.D. Logroñés',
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
          fecha: '5 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Valladolid B',
              golesLocal: 3,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Cuerda', minuto: "16'", equipo: 'local', tipo: 'propia' },
                { jugador: 'Raúl Castillo', minuto: "23'", equipo: 'local', codigo: 'raul-castillo-rubio' },
                { jugador: 'Pepín', minuto: "57'", equipo: 'local', codigo: 'jose-angel-perez-cebrian' },
                { jugador: 'Jesús Rueda', minuto: "77'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 12,
          fecha: '12 NOV',
          partidos: [
            {
              local: 'C.F. Palencia',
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
          fecha: '19 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'S.D. Eibar',
              golesLocal: 0,
              golesVisitante: 3,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Gurrutxaga', minuto: "45'", equipo: 'visitante' },
                { jugador: 'Fagoaga', minuto: "47'", equipo: 'visitante' },
                { jugador: 'Alaña', minuto: "73'", equipo: 'visitante', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 14,
          fecha: '25 NOV',
          partidos: [
            {
              local: 'Real Sociedad B',
              visitante: 'Real Oviedo',
              golesLocal: 3,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Elustondo', minuto: "15'", equipo: 'local' },
                { jugador: 'Pepín', minuto: "18'", equipo: 'visitante', codigo: 'jose-angel-perez-cebrian' },
                { jugador: 'Viguera', minuto: "20'", equipo: 'local' },
                { jugador: 'Estrada', minuto: "83'", equipo: 'local' },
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
              visitante: 'Real Unión Club',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Jon Carrera', minuto: "4'", equipo: 'local', codigo: 'jon-carrera-fernandez' },
              ],
            },
          ],
        },
        {
          numero: 16,
          fecha: '10 DIC',
          partidos: [
            {
              local: 'C.D. Alfaro',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Sola', minuto: "30'", equipo: 'local' },
                { jugador: 'Nacho García', minuto: "44'", equipo: 'visitante', codigo: 'ignacio-garcia-rodriguez' },
                { jugador: 'Asurmendi', minuto: "76'", equipo: 'local' },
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
              visitante: 'Burgos C.F.',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Jon Carrera', minuto: "39'", equipo: 'local', codigo: 'jon-carrera-fernandez', tipo: 'penalti' },
                { jugador: 'Samuel Bayón', minuto: "67'", equipo: 'visitante', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 18,
          fecha: '7 ENE',
          partidos: [
            {
              local: 'Club Marino de Luanco',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Borja Prieto', minuto: "88'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 19,
          fecha: '14 ENE',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Cultural y Deportiva Leonesa',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Michu', minuto: "15'", equipo: 'local', codigo: 'miguel-perez-cuesta' },
                { jugador: 'Oriol Riera', minuto: "45'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 20,
          fecha: '21 ENE',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Logroñés C.F.',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Moisés', minuto: "93'", equipo: 'local', codigo: 'moises-lopez-lazo' },
              ],
            },
          ],
        },
        {
          numero: 21,
          fecha: '28 ENE',
          partidos: [
            {
              local: 'C.D. Guijuelo',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Irazoqui', minuto: "23'", equipo: 'local' },
                { jugador: 'Marco Paixao', minuto: "53'", equipo: 'local' },
                { jugador: 'Nacho García', minuto: "72'", equipo: 'visitante', codigo: 'ignacio-garcia-rodriguez' },
                { jugador: 'Nacho García', minuto: "93'", equipo: 'visitante', codigo: 'ignacio-garcia-rodriguez' },
              ],
            },
          ],
        },
        {
          numero: 22,
          fecha: '4 FEB',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Zamora C.F.',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Cuesta', minuto: "23'", equipo: 'visitante', tipo: 'penalti' },
                { jugador: 'Michu', minuto: "33'", equipo: 'local', codigo: 'miguel-perez-cuesta' },
              ],
            },
          ],
        },
        {
          numero: 23,
          fecha: '10 FEB',
          partidos: [
            {
              local: 'Bilbao Athletic',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Etxeita', minuto: "93'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 24,
          fecha: '18 FEB',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Barakaldo C.F.',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Mikel Álvaro', minuto: "91'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 25,
          fecha: '24 FEB',
          partidos: [
            {
              local: 'Sestao River Club',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Del Olmo', minuto: "49'", equipo: 'local' },
                { jugador: 'Arzubiaga', minuto: "81'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 26,
          fecha: '3 MAR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Amurrio Club',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Kiko', minuto: "59'", equipo: 'local', codigo: 'francisco-de-borja-lacasa-sancho', tipo: 'penalti' },
                { jugador: 'Pepín', minuto: "78'", equipo: 'local', codigo: 'jose-angel-perez-cebrian' },
              ],
            },
          ],
        },
        {
          numero: 27,
          fecha: '10 MAR',
          partidos: [
            {
              local: 'S.D. Lemona',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Iosu Iglesias', minuto: "81'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 28,
          fecha: '18 MAR',
          partidos: [
            {
              local: 'C.D. Universidad de Oviedo',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Aitor', minuto: "15'", equipo: 'local' },
                { jugador: 'Servando', minuto: "21'", equipo: 'visitante', codigo: 'servando-sanchez-barahona' },
              ],
            },
          ],
        },
        {
          numero: 29,
          fecha: '25 MAR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Logroñés',
              golesLocal: 2,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Ailton', minuto: "9'", equipo: 'visitante' },
                { jugador: 'Pablo López', minuto: "18'", equipo: 'local', codigo: 'pablo-lopez-vidal' },
                { jugador: 'Maño', minuto: "22'", equipo: 'visitante' },
                { jugador: 'Kiko', minuto: "70'", equipo: 'local', codigo: 'francisco-de-borja-lacasa-sancho', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 30,
          fecha: '1 ABR',
          partidos: [
            {
              local: 'Real Valladolid B',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Cuerda', minuto: "13'", equipo: 'local' },
                { jugador: 'Kiko', minuto: "45'", equipo: 'visitante', codigo: 'francisco-de-borja-lacasa-sancho', tipo: 'penalti' },
                { jugador: 'Bayón', minuto: "76'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 31,
          fecha: '8 ABR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.F. Palencia',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [],
            },
          ],
        },
        {
          numero: 32,
          fecha: '15 ABR',
          partidos: [
            {
              local: 'S.D. Eibar',
              visitante: 'Real Oviedo',
              golesLocal: 3,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Altuna', minuto: "13'", equipo: 'local' },
                { jugador: 'Eneko Romo', minuto: "23'", equipo: 'local' },
                { jugador: 'Eneko Romo', minuto: "88'", equipo: 'local', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 33,
          fecha: '22 ABR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Sociedad B',
              golesLocal: 2,
              golesVisitante: 3,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Villar', minuto: "25'", equipo: 'visitante' },
                { jugador: 'Elustondo', minuto: "43'", equipo: 'visitante', tipo: 'penalti' },
                { jugador: 'Lanzarote', minuto: "78'", equipo: 'local', codigo: 'manuel-lanzarote-bruno' },
                { jugador: 'Lanzarote', minuto: "81'", equipo: 'local', codigo: 'manuel-lanzarote-bruno' },
                { jugador: 'Villar', minuto: "93'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 34,
          fecha: '29 ABR',
          partidos: [
            {
              local: 'Real Unión Club',
              visitante: 'Real Oviedo',
              golesLocal: 3,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Huegún', minuto: "63'", equipo: 'local' },
                { jugador: 'Michu', minuto: "67'", equipo: 'visitante', codigo: 'miguel-perez-cuesta' },
                { jugador: 'Sergio Francisco', minuto: "73'", equipo: 'local', tipo: 'penalti' },
                { jugador: 'Lucio', minuto: "90'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 35,
          fecha: '6 MAY',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Alfaro',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Asurmendi', minuto: "73'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 36,
          fecha: '13 MAY',
          partidos: [
            {
              local: 'Burgos C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Goiria', minuto: "15'", equipo: 'local' },
                { jugador: 'Samuel Bayón', minuto: "75'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 37,
          fecha: '19 MAY',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Club Marino de Luanco',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Jon Carrera', minuto: "27'", equipo: 'local', codigo: 'jon-carrera-fernandez' },
                { jugador: 'Sergio Lara', minuto: "87'", equipo: 'visitante', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 38,
          fecha: '26 MAY',
          partidos: [
            {
              local: 'Cultural y Deportiva Leonesa',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Mateo', minuto: "55'", equipo: 'local', tipo: 'penalti' },
              ],
            },
          ],
        },
      ],
    },
    '2005-06': {
      jornadas: [
        {
          numero: 1,
          fecha: '27 AGO',
          partidos: [
            {
              local: 'Racing de Santander B',
              visitante: 'Real Oviedo',
              golesLocal: 4,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Camino', minuto: "17'", equipo: 'local' },
                { jugador: 'Christian Fernández', minuto: "36'", equipo: 'local' },
                { jugador: 'Álex García', minuto: "50'", equipo: 'local' },
                { jugador: 'Antonio Tomás', minuto: "63'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 2,
          fecha: '4 SEP',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Zamora C.F.',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Yeray', minuto: "68'", equipo: 'local', codigo: 'yeray-ortega-guarda' },
              ],
            },
          ],
        },
        {
          numero: 3,
          fecha: '10 SEP',
          partidos: [
            {
              local: 'S.D. Ponferradina',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Vega', minuto: "18'", equipo: 'local' },
                { jugador: 'Nacho García', minuto: "45'", equipo: 'visitante', codigo: 'ignacio-garcia-rodriguez' },
              ],
            },
          ],
        },
        {
          numero: 4,
          fecha: '18 SEP',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.F. Palencia',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Calvillo', minuto: "1'", equipo: 'visitante' },
                { jugador: 'Nacho García', minuto: "79'", equipo: 'local', codigo: 'ignacio-garcia-rodriguez' },
                { jugador: 'Nacho García', minuto: "93'", equipo: 'local', codigo: 'ignacio-garcia-rodriguez' },
              ],
            },
          ],
        },
        {
          numero: 5,
          fecha: '24 SEP',
          partidos: [
            {
              local: 'Club Marino de Luanco',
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
          fecha: '2 OCT',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Deportivo Alavés B',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Nacho García', minuto: "22'", equipo: 'local', codigo: 'ignacio-garcia-rodriguez' },
                { jugador: 'Gabri', minuto: "37'", equipo: 'visitante' },
                { jugador: 'Toquero', minuto: "83'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 7,
          fecha: '9 OCT',
          partidos: [
            {
              local: 'Barakaldo C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Goikoetxea', minuto: "69'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 8,
          fecha: '16 OCT',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'S.C.D. Durango',
              golesLocal: 3,
              golesVisitante: 1,
              estado: 'finalizado',
              nota: 'La crónica del club da también amarilla a Mora (80’), que el acta no recoge',
              notaEn: 'The club’s match report also lists a yellow card for Mora (80’), not recorded in the official report',
              goleadores: [
                { jugador: 'Jon Carrera', minuto: "12'", equipo: 'local', codigo: 'jon-carrera-fernandez', tipo: 'penalti' },
                { jugador: 'Izurza', minuto: "16'", equipo: 'visitante' },
                { jugador: 'Jandro', minuto: "49'", equipo: 'local', codigo: 'alejandro-martinez-diaz' },
                { jugador: 'Diego Cervero', minuto: "74'", equipo: 'local', codigo: 'diego-cervero-otero' },
              ],
            },
          ],
        },
        {
          numero: 9,
          fecha: '22 OCT',
          partidos: [
            {
              local: 'S.D. Lemona',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [],
            },
          ],
        },
        {
          numero: 10,
          fecha: '30 OCT',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Zalla U.C.',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Jandro', minuto: "20'", equipo: 'local', codigo: 'alejandro-martinez-diaz' },
              ],
            },
          ],
        },
        {
          numero: 11,
          fecha: '6 NOV',
          partidos: [
            {
              local: 'U.D. Salamanca',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              nota: 'La crónica del club da también amarilla a Borja (58’), que el acta no recoge',
              notaEn: 'The club’s match report also lists a yellow card for Borja (58’), not recorded in the official report',
              goleadores: [
                { jugador: 'Quique Martín', minuto: "56'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 12,
          fecha: '13 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Cultural y Deportiva Leonesa',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              nota: 'La crónica del club da también amarilla a Ismael (73’), que el acta no recoge',
              notaEn: 'The club’s match report also lists a yellow card for Ismael (73’), not recorded in the official report',
              goleadores: [],
            },
          ],
        },
        {
          numero: 13,
          fecha: '20 NOV',
          partidos: [
            {
              local: 'Burgos C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Lusarreta', minuto: "72'", equipo: 'visitante', codigo: 'pablo-lusarreta-zabalza' },
                { jugador: 'Tártara', minuto: "74'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 14,
          fecha: '27 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Sociedad B',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Díaz de Cerio', minuto: "29'", equipo: 'visitante' },
                { jugador: 'Adrián López', minuto: "75'", equipo: 'local', codigo: 'adrian-lopez-alvarez' },
                { jugador: 'Manu García', minuto: "75'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 15,
          fecha: '4 DIC',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Bilbao Athletic',
              golesLocal: 2,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Lusarreta', minuto: "31'", equipo: 'local', codigo: 'pablo-lusarreta-zabalza' },
                { jugador: 'Paredes', minuto: "39'", equipo: 'visitante' },
                { jugador: 'Tyson', minuto: "67'", equipo: 'visitante' },
                { jugador: 'Nacho García', minuto: "92'", equipo: 'local', codigo: 'ignacio-garcia-rodriguez' },
              ],
            },
          ],
        },
        {
          numero: 16,
          fecha: '10 DIC',
          partidos: [
            {
              local: 'Amurrio Club',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Michu', minuto: "47'", equipo: 'visitante', codigo: 'miguel-perez-cuesta' },
              ],
            },
          ],
        },
        {
          numero: 17,
          fecha: '18 DIC',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Valladolid B',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Nacho Rodríguez', minuto: "60'", equipo: 'local', codigo: 'ignacio-rodriguez-ortiz' },
                { jugador: 'Ortiz', minuto: "85'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 18,
          fecha: '8 ENE',
          partidos: [
            {
              local: 'Club Portugalete',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 3,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Rubén Fernández', minuto: "58'", equipo: 'visitante', codigo: 'ruben-fernandez-rodriguez' },
                { jugador: 'Rubén Fernández', minuto: "84'", equipo: 'visitante', codigo: 'ruben-fernandez-rodriguez' },
                { jugador: 'Nacho Matador', minuto: "90'", equipo: 'visitante', codigo: 'ignacio-matador-aguilera' },
              ],
            },
          ],
        },
        {
          numero: 19,
          fecha: '15 ENE',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Unión Club',
              golesLocal: 3,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Adrián López', minuto: "8'", equipo: 'local', codigo: 'adrian-lopez-alvarez' },
                { jugador: 'Michu', minuto: "47'", equipo: 'local', codigo: 'miguel-perez-cuesta' },
                { jugador: 'Huegun', minuto: "64'", equipo: 'visitante' },
                { jugador: 'Michu', minuto: "70'", equipo: 'local', codigo: 'miguel-perez-cuesta' },
              ],
            },
          ],
        },
        {
          numero: 20,
          fecha: '22 ENE',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Racing de Santander B',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [],
            },
          ],
        },
        {
          numero: 21,
          fecha: '28 ENE',
          partidos: [
            {
              local: 'Zamora C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Quini', minuto: "37'", equipo: 'local' },
                { jugador: 'Quini', minuto: "78'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 22,
          fecha: '4 FEB',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'S.D. Ponferradina',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Diego Ribera', minuto: "47'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 23,
          fecha: '11 FEB',
          partidos: [
            {
              local: 'C.F. Palencia',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Nacho Fradejas', minuto: "95'", equipo: 'visitante', codigo: 'ignacio-fradejas-garcia' },
              ],
            },
          ],
        },
        {
          numero: 24,
          fecha: '18 FEB',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Club Marino de Luanco',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Blázquez', minuto: "77'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 25,
          fecha: '25 FEB',
          partidos: [
            {
              local: 'Deportivo Alavés B',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [],
            },
          ],
        },
        {
          numero: 26,
          fecha: '5 MAR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Barakaldo C.F.',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Nacho García', minuto: "15'", equipo: 'local', codigo: 'ignacio-garcia-rodriguez' },
                { jugador: 'Goikoetxea', minuto: "31'", equipo: 'visitante' },
                { jugador: 'Diego Cervero', minuto: "78'", equipo: 'local', codigo: 'diego-cervero-otero' },
              ],
            },
          ],
        },
        {
          numero: 27,
          fecha: '12 MAR',
          partidos: [
            {
              local: 'S.C.D. Durango',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Garmendia', minuto: "91'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 28,
          fecha: '19 MAR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'S.D. Lemona',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Labrado', minuto: "74'", equipo: 'local', codigo: 'sergio-labrado-varela' },
              ],
            },
          ],
        },
        {
          numero: 29,
          fecha: '25 MAR',
          partidos: [
            {
              local: 'Zalla U.C.',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Nacho García', minuto: "19'", equipo: 'visitante', codigo: 'ignacio-garcia-rodriguez' },
                { jugador: 'Saratxaga', minuto: "30'", equipo: 'local' },
                { jugador: 'Nacho García', minuto: "88'", equipo: 'visitante', codigo: 'ignacio-garcia-rodriguez' },
              ],
            },
          ],
        },
        {
          numero: 30,
          fecha: '1 ABR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'U.D. Salamanca',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Miku', minuto: "39'", equipo: 'visitante' },
                { jugador: 'Nacho García', minuto: "41'", equipo: 'local', codigo: 'ignacio-garcia-rodriguez' },
              ],
            },
          ],
        },
        {
          numero: 31,
          fecha: '8 ABR',
          partidos: [
            {
              local: 'Cultural y Deportiva Leonesa',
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
          fecha: '16 ABR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Burgos C.F.',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Obolo', minuto: "45'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 33,
          fecha: '23 ABR',
          partidos: [
            {
              local: 'Real Sociedad B',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 3,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Nacho García', minuto: "2'", equipo: 'visitante', codigo: 'ignacio-garcia-rodriguez' },
                { jugador: 'Estrada', minuto: "13'", equipo: 'local' },
                { jugador: 'Díaz de Cerio', minuto: "68'", equipo: 'local' },
                { jugador: 'Nacho García', minuto: "75'", equipo: 'visitante', codigo: 'ignacio-garcia-rodriguez' },
                { jugador: 'Adrián López', minuto: "81'", equipo: 'visitante', codigo: 'adrian-lopez-alvarez' },
              ],
            },
          ],
        },
        {
          numero: 34,
          fecha: '30 ABR',
          partidos: [
            {
              local: 'Bilbao Athletic',
              visitante: 'Real Oviedo',
              golesLocal: 3,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Iturriaga', minuto: "36'", equipo: 'local' },
                { jugador: 'Larreategi', minuto: "54'", equipo: 'local' },
                { jugador: 'Nacho García', minuto: "62'", equipo: 'visitante', codigo: 'ignacio-garcia-rodriguez' },
                { jugador: 'De Paula', minuto: "78'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 35,
          fecha: '7 MAY',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Amurrio Club',
              golesLocal: 2,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Kali Garrido', minuto: "39'", equipo: 'visitante' },
                { jugador: 'Diego Cervero', minuto: "45'", equipo: 'local', codigo: 'diego-cervero-otero' },
                { jugador: 'Jon Carrera', minuto: "53'", equipo: 'local', codigo: 'jon-carrera-fernandez' },
                { jugador: 'Solaun', minuto: "70'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 36,
          fecha: '14 MAY',
          partidos: [
            {
              local: 'Real Valladolid B',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Jon Carrera', minuto: "86'", equipo: 'visitante', codigo: 'jon-carrera-fernandez', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 37,
          fecha: '21 MAY',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Club Portugalete',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Nacho García', minuto: "36'", equipo: 'local', codigo: 'ignacio-garcia-rodriguez' },
              ],
            },
          ],
        },
        {
          numero: 38,
          fecha: '28 MAY',
          partidos: [
            {
              local: 'Real Unión Club',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Nacho García', minuto: "28'", equipo: 'visitante', codigo: 'ignacio-garcia-rodriguez' },
                { jugador: 'Haritz Mujika', minuto: "55'", equipo: 'local' },
              ],
            },
          ],
        },
      ],
    },
  },
  'tercera': {
    '2008-09': {
      jornadas: [
        {
          numero: 1,
          fecha: '31 AGO',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Cudillero',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Iker Lasarte', minuto: "7'", equipo: 'local', codigo: 'iker-lasarte-herrero' },
                { jugador: 'Jaime', minuto: "26'", equipo: 'local', codigo: 'jaime-alvarez-diaz' },
              ],
            },
          ],
        },
        {
          numero: 2,
          fecha: '7 SEP',
          partidos: [
            {
              local: 'Gijón Industrial',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Jorge', minuto: "19'", equipo: 'local' },
                { jugador: 'Diego Cervero', minuto: "70'", equipo: 'visitante', codigo: 'diego-cervero-otero', tipo: 'penalti' },
                { jugador: 'Diego López', minuto: "83'", equipo: 'local' },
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
              visitante: 'Club Siero',
              golesLocal: 4,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Lozano', minuto: "13'", equipo: 'visitante' },
                { jugador: 'Diego Cervero', minuto: "51'", equipo: 'local', codigo: 'diego-cervero-otero', tipo: 'penalti' },
                { jugador: 'Diego Cervero', minuto: "68'", equipo: 'local', codigo: 'diego-cervero-otero' },
                { jugador: 'Jorge Rodríguez', minuto: "71'", equipo: 'local', codigo: 'jorge-rodriguez-martin' },
                { jugador: 'Diego Cervero', minuto: "84'", equipo: 'local', codigo: 'diego-cervero-otero' },
              ],
            },
          ],
        },
        {
          numero: 4,
          fecha: '20 SEP',
          partidos: [
            {
              local: 'C.D. Covadonga',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 3,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Jorge Rodríguez', minuto: "16'", equipo: 'visitante', codigo: 'jorge-rodriguez-martin' },
                { jugador: 'Nacho Méndez', minuto: "78'", equipo: 'visitante', codigo: 'ignacio-mendez-jardon' },
                { jugador: 'Diego Cervero', minuto: "90'", equipo: 'visitante', codigo: 'diego-cervero-otero' },
              ],
            },
          ],
        },
        {
          numero: 5,
          fecha: '28 SEP',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Ribadesella C.F.',
              golesLocal: 3,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Curro', minuto: "4'", equipo: 'local', codigo: 'antonio-jose-gonzalez-garcia' },
                { jugador: 'Álex García', minuto: "77'", equipo: 'local', codigo: 'alejandro-garcia-cercas' },
                { jugador: 'Jaime', minuto: "90'", equipo: 'local', codigo: 'jaime-alvarez-diaz' },
              ],
            },
          ],
        },
        {
          numero: 6,
          fecha: '5 OCT',
          partidos: [
            {
              local: 'C.D. Tuilla',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Álex García', minuto: "5'", equipo: 'visitante', codigo: 'alejandro-garcia-cercas' },
                { jugador: 'Álex García', minuto: "38'", equipo: 'visitante', codigo: 'alejandro-garcia-cercas' },
              ],
            },
          ],
        },
        {
          numero: 7,
          fecha: '12 OCT',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Astur C.F.',
              golesLocal: 6,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Mario Prieto', minuto: "2'", equipo: 'local', codigo: 'mario-prieto-garcia' },
                { jugador: 'Armando Invernón', minuto: "4'", equipo: 'local', codigo: 'armando-invernon-menendez' },
                { jugador: 'Jorge Rodríguez', minuto: "48'", equipo: 'local', codigo: 'jorge-rodriguez-martin' },
                { jugador: 'Sergio Villanueva', minuto: "51'", equipo: 'local', codigo: 'sergio-villanueva-fernandez' },
                { jugador: 'Diego Cervero', minuto: "72'", equipo: 'local', codigo: 'diego-cervero-otero' },
                { jugador: 'Diego Cervero', minuto: "75'", equipo: 'local', codigo: 'diego-cervero-otero' },
              ],
            },
          ],
        },
        {
          numero: 8,
          fecha: '19 OCT',
          partidos: [
            {
              local: 'Nalón C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Sergio Villanueva', minuto: "7'", equipo: 'visitante', codigo: 'sergio-villanueva-fernandez' },
              ],
            },
          ],
        },
        {
          numero: 9,
          fecha: '26 OCT',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Avilés Industrial C.F.',
              golesLocal: 3,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Diego Cervero', minuto: "10'", equipo: 'local', codigo: 'diego-cervero-otero' },
                { jugador: 'Álex García', minuto: "29'", equipo: 'local', codigo: 'alejandro-garcia-cercas' },
                { jugador: 'Jorge Rodríguez', minuto: "80'", equipo: 'local', codigo: 'jorge-rodriguez-martin' },
              ],
            },
          ],
        },
        {
          numero: 10,
          fecha: '2 NOV',
          partidos: [
            {
              local: 'S.D. Navarro C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 4,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Diego Cervero', minuto: "4'", equipo: 'visitante', codigo: 'diego-cervero-otero', tipo: 'penalti' },
                { jugador: 'Jorge Rodríguez', minuto: "9'", equipo: 'visitante', codigo: 'jorge-rodriguez-martin' },
                { jugador: 'Pelayo', minuto: "42'", equipo: 'visitante', codigo: 'pelayo-novo-garcia' },
                { jugador: 'Diego Cervero', minuto: "58'", equipo: 'visitante', codigo: 'diego-cervero-otero' },
              ],
            },
          ],
        },
        {
          numero: 11,
          fecha: '9 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Mosconia',
              golesLocal: 5,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Álex García', minuto: "12'", equipo: 'local', codigo: 'alejandro-garcia-cercas' },
                { jugador: 'Jito', minuto: "44'", equipo: 'visitante' },
                { jugador: 'Álex García', minuto: "50'", equipo: 'local', codigo: 'alejandro-garcia-cercas' },
                { jugador: 'Diego Cervero', minuto: "70'", equipo: 'local', codigo: 'diego-cervero-otero' },
                { jugador: 'Jaime', minuto: "73'", equipo: 'local', codigo: 'jaime-alvarez-diaz' },
                { jugador: 'Jorge Rodríguez', minuto: "79'", equipo: 'local', codigo: 'jorge-rodriguez-martin' },
              ],
            },
          ],
        },
        {
          numero: 12,
          fecha: '15 NOV',
          partidos: [
            {
              local: 'U. Ceares',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 3,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Sergio Villanueva', minuto: "39'", equipo: 'visitante', codigo: 'sergio-villanueva-fernandez' },
                { jugador: 'Jorge Rodríguez', minuto: "81'", equipo: 'visitante', codigo: 'jorge-rodriguez-martin' },
                { jugador: 'Diego Cervero', minuto: "90'", equipo: 'visitante', codigo: 'diego-cervero-otero' },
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
              visitante: 'C.D. Lealtad de Villaviciosa',
              golesLocal: 3,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Álex García', minuto: "42'", equipo: 'local', codigo: 'alejandro-garcia-cercas' },
                { jugador: 'Armando Invernón', minuto: "50'", equipo: 'local', codigo: 'armando-invernon-menendez' },
                { jugador: 'Naya', minuto: "72'", equipo: 'visitante' },
                { jugador: 'Diego Cervero', minuto: "90'", equipo: 'local', codigo: 'diego-cervero-otero', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 14,
          fecha: '30 NOV',
          partidos: [
            {
              local: 'U.P. de Langreo',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Jaime', minuto: "16'", equipo: 'visitante', codigo: 'jaime-alvarez-diaz' },
              ],
            },
          ],
        },
        {
          numero: 15,
          fecha: '7 DIC',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Candás C.F.',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Diego Cervero', minuto: "86'", equipo: 'local', codigo: 'diego-cervero-otero', tipo: 'penalti' },
                { jugador: 'Nacho Méndez', minuto: "91'", equipo: 'local', codigo: 'ignacio-mendez-jardon' },
              ],
            },
          ],
        },
        {
          numero: 16,
          fecha: '14 DIC',
          partidos: [
            {
              local: 'C.D. Universidad de Oviedo',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 3,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Curro', minuto: "59'", equipo: 'visitante', codigo: 'antonio-jose-gonzalez-garcia' },
                { jugador: 'Diego Cervero', minuto: "73'", equipo: 'visitante', codigo: 'diego-cervero-otero' },
                { jugador: 'Álex García', minuto: "75'", equipo: 'visitante', codigo: 'alejandro-garcia-cercas' },
                { jugador: 'Pablo Sánchez', minuto: "84'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 17,
          fecha: '21 DIC',
          partidos: [
            {
              local: 'C.D. Llanes',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Jorge Valiente', minuto: "56'", equipo: 'visitante', codigo: 'jorge-valiente-garcia' },
              ],
            },
          ],
        },
        {
          numero: 18,
          fecha: '4 ENE',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Caudal Deportivo',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Diego Cervero', minuto: "27'", equipo: 'local', codigo: 'diego-cervero-otero' },
                { jugador: 'Diego Cervero', minuto: "71'", equipo: 'local', codigo: 'diego-cervero-otero' },
              ],
            },
          ],
        },
        {
          numero: 19,
          fecha: '11 ENE',
          partidos: [
            {
              local: 'Condal C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Jorge Valiente', minuto: "66'", equipo: 'visitante', codigo: 'jorge-valiente-garcia' },
                { jugador: 'Diego Cervero', minuto: "90+1'", equipo: 'visitante', codigo: 'diego-cervero-otero' },
              ],
            },
          ],
        },
        {
          numero: 20,
          fecha: '18 ENE',
          partidos: [
            {
              local: 'C.D. Cudillero',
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
          fecha: '25 ENE',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Gijón Industrial',
              golesLocal: 3,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Diego Cervero', minuto: "10'", equipo: 'local', codigo: 'diego-cervero-otero' },
                { jugador: 'Sergio Villanueva', minuto: "50'", equipo: 'local', codigo: 'sergio-villanueva-fernandez' },
                { jugador: 'Jorge Rodríguez', minuto: "77'", equipo: 'local', codigo: 'jorge-rodriguez-martin' },
              ],
            },
          ],
        },
        {
          numero: 22,
          fecha: '1 FEB',
          partidos: [
            {
              local: 'Club Siero',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Álex García', minuto: "24'", equipo: 'visitante', codigo: 'alejandro-garcia-cercas' },
              ],
            },
          ],
        },
        {
          numero: 23,
          fecha: '8 FEB',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Covadonga',
              golesLocal: 4,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'David Fariña', minuto: "15'", equipo: 'local', codigo: 'david-farina-bretal' },
                { jugador: 'Diego Cervero', minuto: "43'", equipo: 'local', codigo: 'diego-cervero-otero' },
                { jugador: 'Diego Cervero', minuto: "55'", equipo: 'local', codigo: 'diego-cervero-otero' },
                { jugador: 'Gusi', minuto: "61'", equipo: 'visitante' },
                { jugador: 'Curro', minuto: "90+2'", equipo: 'local', codigo: 'antonio-jose-gonzalez-garcia' },
              ],
            },
          ],
        },
        {
          numero: 24,
          fecha: '14 FEB',
          partidos: [
            {
              local: 'Ribadesella C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 3,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Nacho López', minuto: "12'", equipo: 'visitante', codigo: 'ignacio-lopez-iglesias' },
                { jugador: 'José Luis', minuto: "26'", equipo: 'visitante', codigo: 'jose-luis-vazquez-alvarez' },
                { jugador: 'Jaime', minuto: "38'", equipo: 'visitante', codigo: 'jaime-alvarez-diaz' },
                { jugador: 'Luis', minuto: "61'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 25,
          fecha: '22 FEB',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Tuilla',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Jorge Rodríguez', minuto: "68'", equipo: 'local', codigo: 'jorge-rodriguez-martin' },
              ],
            },
          ],
        },
        {
          numero: 26,
          fecha: '1 MAR',
          partidos: [
            {
              local: 'Astur C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Álex García', minuto: "89'", equipo: 'visitante', codigo: 'alejandro-garcia-cercas' },
              ],
            },
          ],
        },
        {
          numero: 27,
          fecha: '8 MAR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Nalón C.F.',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [],
            },
          ],
        },
        {
          numero: 28,
          fecha: '15 MAR',
          partidos: [
            {
              local: 'Real Avilés Industrial C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Diego Cervero', minuto: "55'", equipo: 'visitante', codigo: 'diego-cervero-otero' },
              ],
            },
          ],
        },
        {
          numero: 29,
          fecha: '22 MAR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'S.D. Navarro C.F.',
              golesLocal: 4,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Diego Cervero', minuto: "4'", equipo: 'local', codigo: 'diego-cervero-otero' },
                { jugador: 'Curro', minuto: "33'", equipo: 'local', codigo: 'antonio-jose-gonzalez-garcia', tipo: 'penalti' },
                { jugador: 'Diego Cervero', minuto: "50'", equipo: 'local', codigo: 'diego-cervero-otero' },
                { jugador: 'Diego Cervero', minuto: "75'", equipo: 'local', codigo: 'diego-cervero-otero' },
                { jugador: 'Mario Torres', minuto: "90'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 30,
          fecha: '29 MAR',
          partidos: [
            {
              local: 'C.D. Mosconia',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 3,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Diego Cervero', minuto: "33'", equipo: 'visitante', codigo: 'diego-cervero-otero' },
                { jugador: 'Diego Cervero', minuto: "67'", equipo: 'visitante', codigo: 'diego-cervero-otero' },
                { jugador: 'Álex García', minuto: "90'", equipo: 'visitante', codigo: 'alejandro-garcia-cercas' },
              ],
            },
          ],
        },
        {
          numero: 31,
          fecha: '5 ABR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'U. Ceares',
              golesLocal: 7,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Diego Cervero', minuto: "38'", equipo: 'local', codigo: 'diego-cervero-otero' },
                { jugador: 'Moisés', minuto: "43'", equipo: 'local', codigo: 'moises-alberto-martinez-moldes' },
                { jugador: 'Diego Cervero', minuto: "55'", equipo: 'local', codigo: 'diego-cervero-otero' },
                { jugador: 'Diego Cervero', minuto: "61'", equipo: 'local', codigo: 'diego-cervero-otero' },
                { jugador: 'Iker Lasarte', minuto: "69'", equipo: 'local', codigo: 'iker-lasarte-herrero' },
                { jugador: 'Álex García', minuto: "71'", equipo: 'local', codigo: 'alejandro-garcia-cercas' },
                { jugador: 'Diego Cervero', minuto: "90'", equipo: 'local', codigo: 'diego-cervero-otero' },
              ],
            },
          ],
        },
        {
          numero: 32,
          fecha: '9 ABR',
          partidos: [
            {
              local: 'C.D. Lealtad de Villaviciosa',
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
          fecha: '12 ABR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'U.P. de Langreo',
              golesLocal: 5,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Pichón', minuto: "16'", equipo: 'visitante' },
                { jugador: 'Gonzalo', minuto: "20'", equipo: 'local', codigo: 'gonzalo-de-la-fuente-de-la-iglesia' },
                { jugador: 'Jaime', minuto: "34'", equipo: 'local', codigo: 'jaime-alvarez-diaz' },
                { jugador: 'Adrián', minuto: "68'", equipo: 'local', tipo: 'propia' },
                { jugador: 'Sergio Villanueva', minuto: "73'", equipo: 'local', codigo: 'sergio-villanueva-fernandez' },
                { jugador: 'Diego Cervero', minuto: "87'", equipo: 'local', codigo: 'diego-cervero-otero' },
              ],
            },
          ],
        },
        {
          numero: 34,
          fecha: '19 ABR',
          partidos: [
            {
              local: 'Candás C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Castillo', minuto: "7'", equipo: 'local' },
                { jugador: 'Moisés', minuto: "51'", equipo: 'visitante', codigo: 'moises-alberto-martinez-moldes' },
                { jugador: 'Jaime', minuto: "58'", equipo: 'visitante', codigo: 'jaime-alvarez-diaz' },
                { jugador: 'Luengo', minuto: "62'", equipo: 'local', tipo: 'penalti' },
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
              visitante: 'C.D. Universidad de Oviedo',
              golesLocal: 6,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Sergio Villanueva', minuto: "14'", equipo: 'local', codigo: 'sergio-villanueva-fernandez' },
                { jugador: 'Diego Cervero', minuto: "20'", equipo: 'local', codigo: 'diego-cervero-otero' },
                { jugador: 'Álex García', minuto: "40'", equipo: 'local', codigo: 'alejandro-garcia-cercas' },
                { jugador: 'Moisés', minuto: "70'", equipo: 'local', codigo: 'moises-alberto-martinez-moldes' },
                { jugador: 'Pablo Sánchez', minuto: "72'", equipo: 'visitante' },
                { jugador: 'Sergio Villanueva', minuto: "84'", equipo: 'local', codigo: 'sergio-villanueva-fernandez' },
                { jugador: 'Jorge Valiente', minuto: "90'", equipo: 'local', codigo: 'jorge-valiente-garcia' },
              ],
            },
          ],
        },
        {
          numero: 36,
          fecha: '3 MAY',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Llanes',
              golesLocal: 4,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'José Luis', minuto: "42'", equipo: 'local', codigo: 'jose-luis-vazquez-alvarez' },
                { jugador: 'Moisés', minuto: "59'", equipo: 'local', codigo: 'moises-alberto-martinez-moldes' },
                { jugador: 'Sergio Villanueva', minuto: "63'", equipo: 'local', codigo: 'sergio-villanueva-fernandez' },
                { jugador: 'Diego Cervero', minuto: "84'", equipo: 'local', codigo: 'diego-cervero-otero' },
              ],
            },
          ],
        },
        {
          numero: 37,
          fecha: '10 MAY',
          partidos: [
            {
              local: 'Caudal Deportivo',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Diego Cervero', minuto: "47'", equipo: 'visitante', codigo: 'diego-cervero-otero' },
              ],
            },
          ],
        },
        {
          numero: 38,
          fecha: '17 MAY',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Condal C.F.',
              golesLocal: 3,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Jorge Rodríguez', minuto: "16'", equipo: 'local', codigo: 'jorge-rodriguez-martin' },
                { jugador: 'Jorge Rodríguez', minuto: "18'", equipo: 'local', codigo: 'jorge-rodriguez-martin' },
                { jugador: 'Nacho Méndez', minuto: "76'", equipo: 'local', codigo: 'ignacio-mendez-jardon' },
                { jugador: 'Yeyo', minuto: "80'", equipo: 'visitante' },
              ],
            },
          ],
        },
      ],
    },
    '2007-08': {
      jornadas: [
        {
          numero: 1,
          fecha: '25 AGO',
          partidos: [
            {
              local: 'S.D. Colloto',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Diego Meijide', minuto: "66'", equipo: 'visitante', codigo: 'diego-martin-meijide-blanco' },
                { jugador: 'Diego Cervero', minuto: "78'", equipo: 'visitante', codigo: 'diego-cervero-otero' },
              ],
            },
          ],
        },
        {
          numero: 2,
          fecha: '1 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Universidad de Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Carmona', minuto: "69'", equipo: 'local', codigo: 'francisco-fernando-carmona-fernandez' },
              ],
            },
          ],
        },
        {
          numero: 3,
          fecha: '9 SEP',
          partidos: [
            {
              local: 'Ribadesella C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Diego Cervero', minuto: "72'", equipo: 'visitante', codigo: 'diego-cervero-otero' },
              ],
            },
          ],
        },
        {
          numero: 4,
          fecha: '16 SEP',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Sporting de Gijón B',
              golesLocal: 3,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Stefan', minuto: "2'", equipo: 'local', codigo: 'stefan-rodriguez-oreiro' },
                { jugador: 'Pablo Acebal', minuto: "27'", equipo: 'visitante' },
                { jugador: 'Carlos Álvarez', minuto: "50'", equipo: 'visitante' },
                { jugador: 'Diego Cervero', minuto: "88'", equipo: 'local', codigo: 'diego-cervero-otero' },
                { jugador: 'Diego Meijide', minuto: "92'", equipo: 'local', codigo: 'diego-martin-meijide-blanco' },
              ],
            },
          ],
        },
        {
          numero: 5,
          fecha: '23 SEP',
          partidos: [
            {
              local: 'Real Avilés Industrial C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 3,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Diego Cervero', minuto: "24'", equipo: 'visitante', codigo: 'diego-cervero-otero' },
                { jugador: 'Valero', minuto: "58'", equipo: 'visitante', tipo: 'propia' },
                { jugador: 'Mimi', minuto: "78'", equipo: 'local' },
                { jugador: 'Centrón', minuto: "93'", equipo: 'visitante', codigo: 'miguel-centron-romero' },
              ],
            },
          ],
        },
        {
          numero: 6,
          fecha: '30 SEP',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Club Siero',
              golesLocal: 5,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Diego Cervero', minuto: "43'", equipo: 'local', codigo: 'diego-cervero-otero' },
                { jugador: 'Centrón', minuto: "63'", equipo: 'local', codigo: 'miguel-centron-romero' },
                { jugador: 'Diego Cervero', minuto: "67'", equipo: 'local', codigo: 'diego-cervero-otero' },
                { jugador: 'Jon Carrera', minuto: "80'", equipo: 'local', codigo: 'jon-carrera-fernandez' },
                { jugador: 'Otero', minuto: "85'", equipo: 'visitante' },
                { jugador: 'Bruno', minuto: "91'", equipo: 'local', codigo: 'bruno-filipe-alves-ferreiro' },
              ],
            },
          ],
        },
        {
          numero: 7,
          fecha: '7 OCT',
          partidos: [
            {
              local: 'C.D. Lealtad de Villaviciosa',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Rubén Fernández', minuto: "37'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 8,
          fecha: '14 OCT',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'U.P. de Langreo',
              golesLocal: 3,
              golesVisitante: 3,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Israel', minuto: "15'", equipo: 'visitante' },
                { jugador: 'Juan Valdés', minuto: "21'", equipo: 'visitante' },
                { jugador: 'Diego Cervero', minuto: "24'", equipo: 'local', codigo: 'diego-cervero-otero' },
                { jugador: 'Centrón', minuto: "56'", equipo: 'local', codigo: 'miguel-centron-romero' },
                { jugador: 'Centrón', minuto: "64'", equipo: 'local', codigo: 'miguel-centron-romero' },
                { jugador: 'Israel', minuto: "90'", equipo: 'visitante', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 9,
          fecha: '21 OCT',
          partidos: [
            {
              local: 'S.D. Navarro C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Curro', minuto: "47'", equipo: 'visitante', codigo: 'antonio-jose-gonzalez-garcia' },
              ],
            },
          ],
        },
        {
          numero: 10,
          fecha: '28 OCT',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Astur C.F.',
              golesLocal: 7,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Diego Cervero', minuto: "6'", equipo: 'local', codigo: 'diego-cervero-otero' },
                { jugador: 'Centrón', minuto: "15'", equipo: 'local', codigo: 'miguel-centron-romero' },
                { jugador: 'Diego Cervero', minuto: "22'", equipo: 'local', codigo: 'diego-cervero-otero' },
                { jugador: 'Curro', minuto: "33'", equipo: 'local', codigo: 'antonio-jose-gonzalez-garcia' },
                { jugador: 'Curro', minuto: "36'", equipo: 'local', codigo: 'antonio-jose-gonzalez-garcia' },
                { jugador: 'Curro', minuto: "76'", equipo: 'local', codigo: 'antonio-jose-gonzalez-garcia' },
                { jugador: 'Armando', minuto: "90'", equipo: 'local', codigo: 'armando-jose-quesada-herrera' },
              ],
            },
          ],
        },
        {
          numero: 11,
          fecha: '4 NOV',
          partidos: [
            {
              local: 'C.D. Llanes',
              visitante: 'Real Oviedo',
              golesLocal: 3,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Diego Cervero', minuto: "2'", equipo: 'visitante', codigo: 'diego-cervero-otero', tipo: 'penalti' },
                { jugador: 'Hugo Santé', minuto: "28'", equipo: 'local' },
                { jugador: 'Miguelez', minuto: "53'", equipo: 'local' },
                { jugador: 'Leiras', minuto: "60'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 12,
          fecha: '11 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Condal C.F.',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Diego Cervero', minuto: "26'", equipo: 'local', codigo: 'diego-cervero-otero' },
              ],
            },
          ],
        },
        {
          numero: 13,
          fecha: '18 NOV',
          partidos: [
            {
              local: 'U. Ceares',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Diego Cervero', minuto: "88'", equipo: 'visitante', codigo: 'diego-cervero-otero' },
              ],
            },
          ],
        },
        {
          numero: 14,
          fecha: '25 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Candás C.F.',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Lucas Iglesias', minuto: "60'", equipo: 'local', codigo: 'lucas-adrian-iglesias-villar' },
              ],
            },
          ],
        },
        {
          numero: 15,
          fecha: '2 DIC',
          partidos: [
            {
              local: 'Caudal Deportivo',
              visitante: 'Real Oviedo',
              golesLocal: 3,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Iker Lasarte', minuto: "5'", equipo: 'visitante', codigo: 'iker-lasarte-herrero' },
                { jugador: 'Borja Carril', minuto: "45'", equipo: 'local' },
                { jugador: 'Parra', minuto: "75'", equipo: 'local' },
                { jugador: 'Miguel', minuto: "90'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 16,
          fecha: '12 DIC',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Club Hispano de Castrillón',
              golesLocal: 10,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Diego Cervero', minuto: "7'", equipo: 'local', codigo: 'diego-cervero-otero' },
                { jugador: 'Armando', minuto: "19'", equipo: 'local', codigo: 'armando-jose-quesada-herrera' },
                { jugador: 'Sergio Villanueva', minuto: "31'", equipo: 'local', codigo: 'sergio-villanueva-fernandez' },
                { jugador: 'Diego Meijide', minuto: "45'", equipo: 'local', codigo: 'diego-martin-meijide-blanco' },
                { jugador: 'Curro', minuto: "51'", equipo: 'local', codigo: 'antonio-jose-gonzalez-garcia' },
                { jugador: 'Curro', minuto: "52'", equipo: 'local', codigo: 'antonio-jose-gonzalez-garcia' },
                { jugador: 'Diego Cervero', minuto: "55'", equipo: 'local', codigo: 'diego-cervero-otero' },
                { jugador: 'Armando', minuto: "56'", equipo: 'local', codigo: 'armando-jose-quesada-herrera' },
                { jugador: 'Diego Cervero', minuto: "61'", equipo: 'local', codigo: 'diego-cervero-otero' },
                { jugador: 'Curro', minuto: "87'", equipo: 'local', codigo: 'antonio-jose-gonzalez-garcia' },
              ],
            },
          ],
        },
        {
          numero: 17,
          fecha: '16 DIC',
          partidos: [
            {
              local: 'C.D. Tuilla',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Armando', minuto: "3'", equipo: 'visitante', codigo: 'armando-jose-quesada-herrera' },
              ],
            },
          ],
        },
        {
          numero: 18,
          fecha: '22 DIC',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Tapia C.F.',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Sergio Villanueva', minuto: "45'", equipo: 'local', codigo: 'sergio-villanueva-fernandez' },
                { jugador: 'Sergio Villanueva', minuto: "75'", equipo: 'local', codigo: 'sergio-villanueva-fernandez' },
              ],
            },
          ],
        },
        {
          numero: 19,
          fecha: '6 ENE',
          partidos: [
            {
              local: 'C.D. Cudillero',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Alberto', minuto: "27'", equipo: 'local' },
                { jugador: 'Diego Meijide', minuto: "50'", equipo: 'visitante', codigo: 'diego-martin-meijide-blanco' },
              ],
            },
          ],
        },
        {
          numero: 20,
          fecha: '13 ENE',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'S.D. Colloto',
              golesLocal: 3,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Diego Cervero', minuto: "21'", equipo: 'local', codigo: 'diego-cervero-otero', tipo: 'penalti' },
                { jugador: 'Stefan', minuto: "47'", equipo: 'local', codigo: 'stefan-rodriguez-oreiro' },
                { jugador: 'Diego Cervero', minuto: "64'", equipo: 'local', codigo: 'diego-cervero-otero' },
              ],
            },
          ],
        },
        {
          numero: 21,
          fecha: '20 ENE',
          partidos: [
            {
              local: 'C.D. Universidad de Oviedo',
              visitante: 'Real Oviedo',
              golesLocal: 3,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Roberto', minuto: "18'", equipo: 'local' },
                { jugador: 'Quique', minuto: "49'", equipo: 'local' },
                { jugador: 'Jon Carrera', minuto: "55'", equipo: 'visitante', codigo: 'jon-carrera-fernandez' },
                { jugador: 'Xosé', minuto: "68'", equipo: 'local' },
                { jugador: 'Armando', minuto: "88'", equipo: 'visitante', codigo: 'armando-jose-quesada-herrera' },
              ],
            },
          ],
        },
        {
          numero: 22,
          fecha: '27 ENE',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Ribadesella C.F.',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Sergio Villanueva', minuto: "16'", equipo: 'local', codigo: 'sergio-villanueva-fernandez' },
                { jugador: 'Castañón', minuto: "36'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 23,
          fecha: '3 FEB',
          partidos: [
            {
              local: 'Real Sporting de Gijón B',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Diego Cervero', minuto: "13'", equipo: 'visitante', codigo: 'diego-cervero-otero', tipo: 'penalti' },
                { jugador: 'Bruno', minuto: "39'", equipo: 'visitante', codigo: 'bruno-filipe-alves-ferreiro' },
              ],
            },
          ],
        },
        {
          numero: 24,
          fecha: '10 FEB',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Avilés Industrial C.F.',
              golesLocal: 4,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Armando', minuto: "6'", equipo: 'local', codigo: 'armando-jose-quesada-herrera' },
                { jugador: 'Curro', minuto: "52'", equipo: 'local', codigo: 'antonio-jose-gonzalez-garcia' },
                { jugador: 'Bravo', minuto: "75'", equipo: 'local', codigo: 'francisco-javier-lopez-bravo' },
                { jugador: 'Jaime', minuto: "76'", equipo: 'local', codigo: 'jaime-alvarez-diaz' },
              ],
            },
          ],
        },
        {
          numero: 25,
          fecha: '17 FEB',
          partidos: [
            {
              local: 'Club Siero',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Valbuena', minuto: "17'", equipo: 'local' },
                { jugador: 'Javi Caso', minuto: "53'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 26,
          fecha: '24 FEB',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Lealtad de Villaviciosa',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Mario Prieto', minuto: "28'", equipo: 'local', codigo: 'mario-prieto-garcia' },
                { jugador: 'Bravo', minuto: "74'", equipo: 'local', codigo: 'francisco-javier-lopez-bravo' },
              ],
            },
          ],
        },
        {
          numero: 27,
          fecha: '2 MAR',
          partidos: [
            {
              local: 'U.P. de Langreo',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Mario Prieto', minuto: "63'", equipo: 'visitante', codigo: 'mario-prieto-garcia' },
              ],
            },
          ],
        },
        {
          numero: 28,
          fecha: '9 MAR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'S.D. Navarro C.F.',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Diego Cervero', minuto: "30'", equipo: 'local', codigo: 'diego-cervero-otero' },
                { jugador: 'Stefan', minuto: "90'", equipo: 'local', codigo: 'stefan-rodriguez-oreiro' },
              ],
            },
          ],
        },
        {
          numero: 29,
          fecha: '16 MAR',
          partidos: [
            {
              local: 'Astur C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Diego Cervero', minuto: "9'", equipo: 'visitante', codigo: 'diego-cervero-otero' },
              ],
            },
          ],
        },
        {
          numero: 30,
          fecha: '19 MAR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Llanes',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Sergio Villanueva', minuto: "64'", equipo: 'local', codigo: 'sergio-villanueva-fernandez' },
                { jugador: 'Tito', minuto: "90'", equipo: 'local', tipo: 'propia' },
              ],
            },
          ],
        },
        {
          numero: 31,
          fecha: '30 MAR',
          partidos: [
            {
              local: 'Condal C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Stefan', minuto: "3'", equipo: 'visitante', codigo: 'stefan-rodriguez-oreiro' },
                { jugador: 'Diego Meijide', minuto: "19'", equipo: 'visitante', codigo: 'diego-martin-meijide-blanco' },
                { jugador: 'Yoni', minuto: "89'", equipo: 'local' },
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
              visitante: 'U. Ceares',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Diego Cervero', minuto: "38'", equipo: 'local', codigo: 'diego-cervero-otero', tipo: 'penalti' },
                { jugador: 'Prendes', minuto: "90'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 33,
          fecha: '13 ABR',
          partidos: [
            {
              local: 'Candás C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 5,
              estado: 'finalizado',
              nota: 'Luengo (Candás) fue expulsado una vez finalizado el partido',
              notaEn: 'Luengo (Candás) was sent off after the final whistle',
              goleadores: [
                { jugador: 'Bruno', minuto: "21'", equipo: 'visitante', codigo: 'bruno-filipe-alves-ferreiro' },
                { jugador: 'Bruno', minuto: "34'", equipo: 'visitante', codigo: 'bruno-filipe-alves-ferreiro' },
                { jugador: 'Sergio Villanueva', minuto: "52'", equipo: 'visitante', codigo: 'sergio-villanueva-fernandez' },
                { jugador: 'Diego Cervero', minuto: "63'", equipo: 'visitante', codigo: 'diego-cervero-otero' },
                { jugador: 'Diego Cervero', minuto: "72'", equipo: 'visitante', codigo: 'diego-cervero-otero' },
              ],
            },
          ],
        },
        {
          numero: 34,
          fecha: '20 ABR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Caudal Deportivo',
              golesLocal: 4,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Stefan', minuto: "40'", equipo: 'local', codigo: 'stefan-rodriguez-oreiro' },
                { jugador: 'Diego Cervero', minuto: "65'", equipo: 'local', codigo: 'diego-cervero-otero' },
                { jugador: 'Sergio Villanueva', minuto: "73'", equipo: 'local', codigo: 'sergio-villanueva-fernandez' },
                { jugador: 'Pacheta', minuto: "87'", equipo: 'local', codigo: 'hector-carrasco-rojo' },
              ],
            },
          ],
        },
        {
          numero: 35,
          fecha: '27 ABR',
          partidos: [
            {
              local: 'Club Hispano de Castrillón',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Armando', minuto: "36'", equipo: 'visitante', codigo: 'armando-jose-quesada-herrera' },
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
              visitante: 'C.D. Tuilla',
              golesLocal: 6,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Diego Cervero', minuto: "5'", equipo: 'local', codigo: 'diego-cervero-otero' },
                { jugador: 'Diego Cervero', minuto: "22'", equipo: 'local', codigo: 'diego-cervero-otero' },
                { jugador: 'Jaime', minuto: "32'", equipo: 'local', codigo: 'jaime-alvarez-diaz' },
                { jugador: 'Pacheta', minuto: "36'", equipo: 'local', codigo: 'hector-carrasco-rojo' },
                { jugador: 'Curro', minuto: "56'", equipo: 'local', codigo: 'antonio-jose-gonzalez-garcia' },
                { jugador: 'Pacheta', minuto: "58'", equipo: 'local', codigo: 'hector-carrasco-rojo' },
              ],
            },
          ],
        },
        {
          numero: 37,
          fecha: '11 MAY',
          partidos: [
            {
              local: 'Real Tapia C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Bruno', minuto: "36'", equipo: 'local' },
                { jugador: 'Bruno', minuto: "39'", equipo: 'local' },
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
              visitante: 'C.D. Cudillero',
              golesLocal: 3,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Jaime', minuto: "19'", equipo: 'local', codigo: 'jaime-alvarez-diaz' },
                { jugador: 'Pacheta', minuto: "61'", equipo: 'local', codigo: 'hector-carrasco-rojo' },
                { jugador: 'Armando', minuto: "89'", equipo: 'local', codigo: 'armando-jose-quesada-herrera' },
              ],
            },
          ],
        },
      ],
    },
    '2004-05': {
      jornadas: [
        {
          numero: 1,
          fecha: '28 AGO',
          partidos: [
            {
              local: 'C.D. Lealtad de Villaviciosa',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Urízar', minuto: "10'", equipo: 'visitante', codigo: 'roberto-urizar-solaguren' },
                { jugador: 'Luismi', minuto: "26'", equipo: 'visitante', codigo: 'luis-miguel-areda-figueirido' },
              ],
            },
          ],
        },
        {
          numero: 2,
          fecha: '5 SEP',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Gijón Industrial',
              golesLocal: 3,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Juanchi González', minuto: "35'", equipo: 'local', codigo: 'juan-antonio-gonzalez-crespo' },
                { jugador: 'Jon Carrera', minuto: "55'", equipo: 'local', codigo: 'jon-carrera-fernandez', tipo: 'penalti' },
                { jugador: 'Manolo', minuto: "68'", equipo: 'visitante' },
                { jugador: 'Darío', minuto: "89'", equipo: 'local', codigo: 'jose-dario-aliaga-ballesteros' },
              ],
            },
          ],
        },
        {
          numero: 3,
          fecha: '12 SEP',
          partidos: [
            {
              local: 'Andés C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Aldeondo', minuto: "39'", equipo: 'visitante', codigo: 'aitor-aldeondo-sarasa' },
                { jugador: 'Darío', minuto: "68'", equipo: 'visitante', codigo: 'jose-dario-aliaga-ballesteros' },
              ],
            },
          ],
        },
        {
          numero: 4,
          fecha: '19 SEP',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Mosconia',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Rubén Fernández', minuto: "1'", equipo: 'local', codigo: 'ruben-fernandez-rodriguez' },
                { jugador: 'Javi Peláez', minuto: "61'", equipo: 'visitante' },
                { jugador: 'Juanchi González', minuto: "95'", equipo: 'local', codigo: 'juan-antonio-gonzalez-crespo', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 5,
          fecha: '26 SEP',
          partidos: [
            {
              local: 'Club Hispano de Castrillón',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Imaz', minuto: "78'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 6,
          fecha: '3 OCT',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Oviedo A.C.F.',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Darío', minuto: "58'", equipo: 'local', codigo: 'jose-dario-aliaga-ballesteros' },
                { jugador: 'Diego Cervero', minuto: "87'", equipo: 'local', codigo: 'diego-cervero-otero' },
              ],
            },
          ],
        },
        {
          numero: 7,
          fecha: '9 OCT',
          partidos: [
            {
              local: 'S.D. Navarro C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Diego Cervero', minuto: "90'", equipo: 'visitante', codigo: 'diego-cervero-otero' },
              ],
            },
          ],
        },
        {
          numero: 8,
          fecha: '17 OCT',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Llanes',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Aldeondo', minuto: "61'", equipo: 'local', codigo: 'aitor-aldeondo-sarasa' },
              ],
            },
          ],
        },
        {
          numero: 9,
          fecha: '24 OCT',
          partidos: [
            {
              local: 'U.P. de Langreo',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Darío', minuto: "40'", equipo: 'visitante', codigo: 'jose-dario-aliaga-ballesteros' },
                { jugador: 'Rufi', minuto: "41'", equipo: 'local' },
                { jugador: 'Darío', minuto: "48'", equipo: 'visitante', codigo: 'jose-dario-aliaga-ballesteros' },
              ],
            },
          ],
        },
        {
          numero: 10,
          fecha: '31 OCT',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Titánico de Laviana',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Aldeondo', minuto: "76'", equipo: 'local', codigo: 'aitor-aldeondo-sarasa' },
              ],
            },
          ],
        },
        {
          numero: 11,
          fecha: '6 NOV',
          partidos: [
            {
              local: 'U. Ceares',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 3,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Rubén Fernández', minuto: "17'", equipo: 'visitante', codigo: 'ruben-fernandez-rodriguez' },
                { jugador: 'Juanchi González', minuto: "55'", equipo: 'visitante', codigo: 'juan-antonio-gonzalez-crespo' },
                { jugador: 'Luismi', minuto: "64'", equipo: 'visitante', codigo: 'luis-miguel-areda-figueirido' },
              ],
            },
          ],
        },
        {
          numero: 12,
          fecha: '14 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Sporting de Gijón B',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [],
            },
          ],
        },
        {
          numero: 13,
          fecha: '21 NOV',
          partidos: [
            {
              local: 'Caudal Deportivo',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Luismi', minuto: "27'", equipo: 'visitante', codigo: 'luis-miguel-areda-figueirido' },
                { jugador: 'Falo', minuto: "70'", equipo: 'local', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 14,
          fecha: '28 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Avilés Industrial C.F.',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Moisés', minuto: "26'", equipo: 'visitante' },
                { jugador: 'Darío', minuto: "55'", equipo: 'local', codigo: 'jose-dario-aliaga-ballesteros' },
              ],
            },
          ],
        },
        {
          numero: 15,
          fecha: '5 DIC',
          partidos: [
            {
              local: 'Berrón C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Caco Morán', minuto: "34'", equipo: 'visitante', codigo: 'alejandro-moran-santamaria' },
                { jugador: 'Canut', minuto: "39'", equipo: 'local' },
                { jugador: 'Darío', minuto: "81'", equipo: 'visitante', codigo: 'jose-dario-aliaga-ballesteros' },
              ],
            },
          ],
        },
        {
          numero: 16,
          fecha: '12 DIC',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Club Siero',
              golesLocal: 3,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Darío', minuto: "22'", equipo: 'local', codigo: 'jose-dario-aliaga-ballesteros' },
                { jugador: 'Michu', minuto: "24'", equipo: 'local', codigo: 'miguel-perez-cuesta' },
                { jugador: 'Jon Carrera', minuto: "54'", equipo: 'local', codigo: 'jon-carrera-fernandez' },
                { jugador: 'Mario', minuto: "65'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 17,
          fecha: '19 DIC',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Universidad de Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Cibeira', minuto: "40'", equipo: 'visitante' },
                { jugador: 'Aldeondo', minuto: "80'", equipo: 'local', codigo: 'aitor-aldeondo-sarasa' },
              ],
            },
          ],
        },
        {
          numero: 18,
          fecha: '9 ENE',
          partidos: [
            {
              local: 'Ribadesella C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Nel', minuto: "64'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 19,
          fecha: '16 ENE',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. San Martín',
              golesLocal: 5,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Rubén Fernández', minuto: "7'", equipo: 'local', codigo: 'ruben-fernandez-rodriguez' },
                { jugador: 'Darío', minuto: "11'", equipo: 'local', codigo: 'jose-dario-aliaga-ballesteros' },
                { jugador: 'Darío', minuto: "17'", equipo: 'local', codigo: 'jose-dario-aliaga-ballesteros' },
                { jugador: 'Ballester', minuto: "32'", equipo: 'local', codigo: 'alberto-ballester-bernabeu' },
                { jugador: 'Diego Cervero', minuto: "79'", equipo: 'local', codigo: 'diego-cervero-otero' },
              ],
            },
          ],
        },
        {
          numero: 20,
          fecha: '23 ENE',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Lealtad de Villaviciosa',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Romero', minuto: "5'", equipo: 'visitante' },
                { jugador: 'Cardín', minuto: "59'", equipo: 'visitante' },
                { jugador: 'Diego Cervero', minuto: "90'", equipo: 'local', codigo: 'diego-cervero-otero' },
              ],
            },
          ],
        },
        {
          numero: 21,
          fecha: '29 ENE',
          partidos: [
            {
              local: 'Gijón Industrial',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 4,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Diego Cervero', minuto: "14'", equipo: 'visitante', codigo: 'diego-cervero-otero' },
                { jugador: 'Darío', minuto: "22'", equipo: 'visitante', codigo: 'jose-dario-aliaga-ballesteros' },
                { jugador: 'Diego Cervero', minuto: "52'", equipo: 'visitante', codigo: 'diego-cervero-otero' },
                { jugador: 'Juanchi González', minuto: "87'", equipo: 'visitante', codigo: 'juan-antonio-gonzalez-crespo' },
              ],
            },
          ],
        },
        {
          numero: 22,
          fecha: '6 FEB',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Andés C.F.',
              golesLocal: 4,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Uve', minuto: "45'", equipo: 'visitante' },
                { jugador: 'Jon Carrera', minuto: "56'", equipo: 'local', codigo: 'jon-carrera-fernandez' },
                { jugador: 'Darío', minuto: "59'", equipo: 'local', codigo: 'jose-dario-aliaga-ballesteros' },
                { jugador: 'Michu', minuto: "63'", equipo: 'local', codigo: 'miguel-perez-cuesta' },
                { jugador: 'Diego Cervero', minuto: "89'", equipo: 'local', codigo: 'diego-cervero-otero' },
              ],
            },
          ],
        },
        {
          numero: 23,
          fecha: '13 FEB',
          partidos: [
            {
              local: 'C.D. Mosconia',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [],
            },
          ],
        },
        {
          numero: 24,
          fecha: '20 FEB',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Club Hispano de Castrillón',
              golesLocal: 4,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Darío', minuto: "5'", equipo: 'local', codigo: 'jose-dario-aliaga-ballesteros' },
                { jugador: 'Darío', minuto: "10'", equipo: 'local', codigo: 'jose-dario-aliaga-ballesteros' },
                { jugador: 'Diego Cervero', minuto: "22'", equipo: 'local', codigo: 'diego-cervero-otero' },
                { jugador: 'Jorge', minuto: "34'", equipo: 'visitante', tipo: 'penalti' },
                { jugador: 'Aldeondo', minuto: "84'", equipo: 'local', codigo: 'aitor-aldeondo-sarasa' },
              ],
            },
          ],
        },
        {
          numero: 25,
          fecha: '27 FEB',
          partidos: [
            {
              local: 'Oviedo A.C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 3,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Darío', minuto: "3'", equipo: 'visitante', codigo: 'jose-dario-aliaga-ballesteros' },
                { jugador: 'Darío', minuto: "17'", equipo: 'visitante', codigo: 'jose-dario-aliaga-ballesteros' },
                { jugador: 'Dani López', minuto: "71'", equipo: 'local' },
                { jugador: 'Diego Cervero', minuto: "89'", equipo: 'visitante', codigo: 'diego-cervero-otero' },
              ],
            },
          ],
        },
        {
          numero: 26,
          fecha: '6 MAR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'S.D. Navarro C.F.',
              golesLocal: 3,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Darío', minuto: "1'", equipo: 'local', codigo: 'jose-dario-aliaga-ballesteros' },
                { jugador: 'Diego Cervero', minuto: "23'", equipo: 'local', codigo: 'diego-cervero-otero' },
                { jugador: 'Diego Cervero', minuto: "46'", equipo: 'local', codigo: 'diego-cervero-otero' },
              ],
            },
          ],
        },
        {
          numero: 27,
          fecha: '13 MAR',
          partidos: [
            {
              local: 'C.D. Llanes',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Michu', minuto: "33'", equipo: 'visitante', codigo: 'miguel-perez-cuesta' },
                { jugador: 'Diego Cervero', minuto: "51'", equipo: 'visitante', codigo: 'diego-cervero-otero' },
              ],
            },
          ],
        },
        {
          numero: 28,
          fecha: '20 MAR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'U.P. de Langreo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Diego Cervero', minuto: "39'", equipo: 'local', codigo: 'diego-cervero-otero' },
              ],
            },
          ],
        },
        {
          numero: 29,
          fecha: '27 MAR',
          partidos: [
            {
              local: 'Real Titánico de Laviana',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Rubén Fernández', minuto: "14'", equipo: 'visitante', codigo: 'ruben-fernandez-rodriguez' },
                { jugador: 'Aldeondo', minuto: "86'", equipo: 'visitante', codigo: 'aitor-aldeondo-sarasa' },
              ],
            },
          ],
        },
        {
          numero: 30,
          fecha: '3 ABR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'U. Ceares',
              golesLocal: 4,
              golesVisitante: 3,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Jandro', minuto: "9'", equipo: 'local', codigo: 'alejandro-martinez-diaz' },
                { jugador: 'Fran Álvarez', minuto: "18'", equipo: 'visitante', tipo: 'penalti' },
                { jugador: 'Diego Cervero', minuto: "38'", equipo: 'local', codigo: 'diego-cervero-otero' },
                { jugador: 'Juanchi González', minuto: "40'", equipo: 'local', codigo: 'juan-antonio-gonzalez-crespo' },
                { jugador: 'Fran Álvarez', minuto: "61'", equipo: 'visitante' },
                { jugador: 'Fran Álvarez', minuto: "68'", equipo: 'visitante' },
                { jugador: 'Juanchi González', minuto: "78'", equipo: 'local', codigo: 'juan-antonio-gonzalez-crespo' },
              ],
            },
          ],
        },
        {
          numero: 31,
          fecha: '9 ABR',
          partidos: [
            {
              local: 'Real Sporting de Gijón B',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Diego Cervero', minuto: "44'", equipo: 'visitante', codigo: 'diego-cervero-otero' },
                { jugador: 'Rojas', minuto: "74'", equipo: 'local' },
                { jugador: 'Omar', minuto: "75'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 32,
          fecha: '17 ABR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Caudal Deportivo',
              golesLocal: 3,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Jon Carrera', minuto: "19'", equipo: 'local', codigo: 'jon-carrera-fernandez' },
                { jugador: 'Jon Carrera', minuto: "29'", equipo: 'local', codigo: 'jon-carrera-fernandez' },
                { jugador: 'Diego Cervero', minuto: "32'", equipo: 'local', codigo: 'diego-cervero-otero' },
                { jugador: 'Falo', minuto: "43'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 33,
          fecha: '24 ABR',
          partidos: [
            {
              local: 'Real Avilés Industrial C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 3,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Michu', minuto: "5'", equipo: 'visitante', codigo: 'miguel-perez-cuesta' },
                { jugador: 'Chus', minuto: "13'", equipo: 'local', tipo: 'penalti' },
                { jugador: 'Chus', minuto: "53'", equipo: 'local' },
                { jugador: 'Chus', minuto: "79'", equipo: 'visitante', tipo: 'propia' },
                { jugador: 'Roberto', minuto: "87'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 34,
          fecha: '1 MAY',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Berrón C.F.',
              golesLocal: 4,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Caco Morán', minuto: "7'", equipo: 'local', codigo: 'alejandro-moran-santamaria' },
                { jugador: 'Juanchi González', minuto: "24'", equipo: 'local', codigo: 'juan-antonio-gonzalez-crespo' },
                { jugador: 'Aldeondo', minuto: "41'", equipo: 'local', codigo: 'aitor-aldeondo-sarasa' },
                { jugador: 'Guti', minuto: "54'", equipo: 'visitante', tipo: 'penalti' },
                { jugador: 'Aldeondo', minuto: "71'", equipo: 'local', codigo: 'aitor-aldeondo-sarasa' },
              ],
            },
          ],
        },
        {
          numero: 35,
          fecha: '8 MAY',
          partidos: [
            {
              local: 'Club Siero',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Rubén Fernández', minuto: "33'", equipo: 'visitante', codigo: 'ruben-fernandez-rodriguez' },
                { jugador: 'Miguelín', minuto: "75'", equipo: 'local' },
                { jugador: 'Juanchi González', minuto: "81'", equipo: 'visitante', codigo: 'juan-antonio-gonzalez-crespo' },
              ],
            },
          ],
        },
        {
          numero: 36,
          fecha: '15 MAY',
          partidos: [
            {
              local: 'C.D. Universidad de Oviedo',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'David', minuto: "19'", equipo: 'local' },
                { jugador: 'Adrián López', minuto: "25'", equipo: 'visitante', codigo: 'adrian-lopez-alvarez' },
              ],
            },
          ],
        },
        {
          numero: 37,
          fecha: '21 MAY',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Ribadesella C.F.',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Diego Cervero', minuto: "46'", equipo: 'local', codigo: 'diego-cervero-otero' },
                { jugador: 'Nel', minuto: "53'", equipo: 'visitante' },
                { jugador: 'Nel', minuto: "58'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 38,
          fecha: '28 MAY',
          partidos: [
            {
              local: 'C.D. San Martín',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Luismi', minuto: "20'", equipo: 'visitante', codigo: 'luis-miguel-areda-figueirido' },
                { jugador: 'Javi', minuto: "55'", equipo: 'local' },
              ],
            },
          ],
        },
      ],
    },
    '2003-04': {
      jornadas: [
        {
          numero: 1,
          fecha: '31 AGO',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Mosconia',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Kily', minuto: "38'", equipo: 'local', codigo: 'david-alvarez-aguirre' },
              ],
            },
          ],
        },
        {
          numero: 2,
          fecha: '6 SEP',
          partidos: [
            {
              local: 'Pumarín C.F.',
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
          fecha: '14 SEP',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Llanes',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [],
            },
          ],
        },
        {
          numero: 4,
          fecha: '6 DIC',
          partidos: [
            {
              local: 'Gijón Industrial',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Recamán', minuto: "43'", equipo: 'visitante', codigo: 'emilio-antonio-recaman-carracedo' },
                { jugador: 'Ture', minuto: "54'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 5,
          fecha: '28 SEP',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'U. Ceares',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Benjamín', minuto: "5'", equipo: 'local', codigo: 'benjamin-rodriguez-nebreda' },
                { jugador: 'Granada', minuto: "94'", equipo: 'local', codigo: 'jonathan-martin-golpe' },
              ],
            },
          ],
        },
        {
          numero: 6,
          fecha: '4 OCT',
          partidos: [
            {
              local: 'U.P. de Langreo',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [],
            },
          ],
        },
        {
          numero: 7,
          fecha: '12 OCT',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. San Martín',
              golesLocal: 4,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Aldeondo', minuto: "23'", equipo: 'local', codigo: 'aitor-aldeondo-sarasa' },
                { jugador: 'Jon Carrera', minuto: "26'", equipo: 'local', codigo: 'jon-carrera-fernandez', tipo: 'penalti' },
                { jugador: 'Aldeondo', minuto: "54'", equipo: 'local', codigo: 'aitor-aldeondo-sarasa' },
                { jugador: 'Fran Cuétara', minuto: "73'", equipo: 'local', codigo: 'francisco-cuetara-fernandez' },
              ],
            },
          ],
        },
        {
          numero: 8,
          fecha: '19 OCT',
          partidos: [
            {
              local: 'Real Titánico de Laviana',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Granada', minuto: "20'", equipo: 'visitante', codigo: 'jonathan-martin-golpe' },
                { jugador: 'Aláez', minuto: "45'", equipo: 'visitante', codigo: 'juan-manuel-fernandez-alaez' },
                { jugador: 'Velázquez', minuto: "87'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 9,
          fecha: '26 OCT',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Club Siero',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Michu', minuto: "79'", equipo: 'local', codigo: 'miguel-perez-cuesta' },
              ],
            },
          ],
        },
        {
          numero: 10,
          fecha: '2 NOV',
          partidos: [
            {
              local: 'S.D. Lenense',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 4,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Diego Cervero', minuto: "24'", equipo: 'visitante', codigo: 'diego-cervero-otero' },
                { jugador: 'Diego Cervero', minuto: "53'", equipo: 'visitante', codigo: 'diego-cervero-otero' },
                { jugador: 'Diego Cervero', minuto: "87'", equipo: 'visitante', codigo: 'diego-cervero-otero' },
                { jugador: 'Diego Cervero', minuto: "90'", equipo: 'visitante', codigo: 'diego-cervero-otero' },
              ],
            },
          ],
        },
        {
          numero: 11,
          fecha: '13 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Ribadesella C.F.',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [],
            },
          ],
        },
        {
          numero: 12,
          fecha: '16 NOV',
          partidos: [
            {
              local: 'Club Hispano de Castrillón',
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
          fecha: '23 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Condal C.F.',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Michu', minuto: "79'", equipo: 'local', codigo: 'miguel-perez-cuesta' },
              ],
            },
          ],
        },
        {
          numero: 14,
          fecha: '30 NOV',
          partidos: [
            {
              local: 'Real Sporting de Gijón B',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 3,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Diego Cervero', minuto: "22'", equipo: 'visitante', codigo: 'diego-cervero-otero' },
                { jugador: 'Fran Sosa', minuto: "41'", equipo: 'visitante', codigo: 'francisco-manuel-sosa-salas' },
                { jugador: 'Xosé Ceínos', minuto: "60'", equipo: 'local' },
                { jugador: 'Benjamín', minuto: "77'", equipo: 'visitante', codigo: 'benjamin-rodriguez-nebreda', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 15,
          fecha: '14 DIC',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Lealtad de Villaviciosa',
              golesLocal: 4,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Fran Sosa', minuto: "9'", equipo: 'local', codigo: 'francisco-manuel-sosa-salas' },
                { jugador: 'Luismi', minuto: "24'", equipo: 'local', codigo: 'luis-miguel-areda-figueirido' },
                { jugador: 'Romero', minuto: "56'", equipo: 'visitante' },
                { jugador: 'Luismi', minuto: "73'", equipo: 'local', codigo: 'luis-miguel-areda-figueirido' },
                { jugador: 'Trivín', minuto: "81'", equipo: 'visitante' },
                { jugador: 'Aldeondo', minuto: "93'", equipo: 'local', codigo: 'aitor-aldeondo-sarasa' },
              ],
            },
          ],
        },
        {
          numero: 16,
          fecha: '21 DIC',
          partidos: [
            {
              local: 'Navia C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 3,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Luismi', minuto: "8'", equipo: 'visitante', codigo: 'luis-miguel-areda-figueirido' },
                { jugador: 'Martínez', minuto: "37'", equipo: 'local' },
                { jugador: 'Michu', minuto: "68'", equipo: 'visitante', codigo: 'miguel-perez-cuesta' },
                { jugador: 'Diego Cervero', minuto: "89'", equipo: 'visitante', codigo: 'diego-cervero-otero' },
              ],
            },
          ],
        },
        {
          numero: 17,
          fecha: '4 ENE',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Universidad de Oviedo',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Tuero', minuto: "17'", equipo: 'local', tipo: 'propia' },
                { jugador: 'Luismi', minuto: "38'", equipo: 'local', codigo: 'luis-miguel-areda-figueirido' },
              ],
            },
          ],
        },
        {
          numero: 18,
          fecha: '11 ENE',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Oviedo A.C.F.',
              golesLocal: 2,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Diego Cervero', minuto: "6'", equipo: 'local', codigo: 'diego-cervero-otero' },
                { jugador: 'Juanmi', minuto: "41'", equipo: 'visitante' },
                { jugador: 'Oliver', minuto: "57'", equipo: 'visitante' },
                { jugador: 'Recamán', minuto: "83'", equipo: 'local', codigo: 'emilio-antonio-recaman-carracedo' },
              ],
            },
          ],
        },
        {
          numero: 19,
          fecha: '18 ENE',
          partidos: [
            {
              local: 'Club Marino de Luanco',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Aldeondo', minuto: "71'", equipo: 'visitante', codigo: 'aitor-aldeondo-sarasa' },
              ],
            },
          ],
        },
        {
          numero: 20,
          fecha: '25 ENE',
          partidos: [
            {
              local: 'C.D. Mosconia',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 3,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Aldeondo', minuto: "20'", equipo: 'visitante', codigo: 'aitor-aldeondo-sarasa' },
                { jugador: 'Darío', minuto: "90'", equipo: 'visitante', codigo: 'jose-dario-aliaga-ballesteros' },
                { jugador: 'Darío', minuto: "93'", equipo: 'visitante', codigo: 'jose-dario-aliaga-ballesteros' },
              ],
            },
          ],
        },
        {
          numero: 21,
          fecha: '1 FEB',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Pumarín C.F.',
              golesLocal: 4,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Granada', minuto: "28'", equipo: 'local', codigo: 'jonathan-martin-golpe' },
                { jugador: 'Aldeondo', minuto: "34'", equipo: 'local', codigo: 'aitor-aldeondo-sarasa' },
                { jugador: 'Aldeondo', minuto: "42'", equipo: 'local', codigo: 'aitor-aldeondo-sarasa' },
                { jugador: 'Baresi', minuto: "68'", equipo: 'visitante' },
                { jugador: 'Recamán', minuto: "72'", equipo: 'local', codigo: 'emilio-antonio-recaman-carracedo' },
              ],
            },
          ],
        },
        {
          numero: 22,
          fecha: '8 FEB',
          partidos: [
            {
              local: 'C.D. Llanes',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 4,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Darío', minuto: "3'", equipo: 'visitante', codigo: 'jose-dario-aliaga-ballesteros' },
                { jugador: 'Jorge Polanco', minuto: "44'", equipo: 'visitante', codigo: 'jorge-polanco-blanco' },
                { jugador: 'Aldeondo', minuto: "56'", equipo: 'visitante', codigo: 'aitor-aldeondo-sarasa' },
                { jugador: 'Jorge Polanco', minuto: "71'", equipo: 'visitante', codigo: 'jorge-polanco-blanco' },
              ],
            },
          ],
        },
        {
          numero: 23,
          fecha: '15 FEB',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Gijón Industrial',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Jorge Polanco', minuto: "69'", equipo: 'local', codigo: 'jorge-polanco-blanco' },
                { jugador: 'Granada', minuto: "76'", equipo: 'local', codigo: 'jonathan-martin-golpe' },
              ],
            },
          ],
        },
        {
          numero: 24,
          fecha: '21 FEB',
          partidos: [
            {
              local: 'U. Ceares',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Granada', minuto: "75'", equipo: 'visitante', codigo: 'jonathan-martin-golpe' },
              ],
            },
          ],
        },
        {
          numero: 25,
          fecha: '29 FEB',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'U.P. de Langreo',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Luis Peñil', minuto: "49'", equipo: 'visitante' },
                { jugador: 'Benjamín', minuto: "56'", equipo: 'local', codigo: 'benjamin-rodriguez-nebreda', tipo: 'penalti' },
                { jugador: 'Jandro', minuto: "69'", equipo: 'local', codigo: 'alejandro-martinez-diaz' },
              ],
            },
          ],
        },
        {
          numero: 26,
          fecha: '7 MAR',
          partidos: [
            {
              local: 'C.D. San Martín',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Marañón', minuto: "47'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 27,
          fecha: '14 MAR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Titánico de Laviana',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Aldeondo', minuto: "57'", equipo: 'local', codigo: 'aitor-aldeondo-sarasa' },
              ],
            },
          ],
        },
        {
          numero: 28,
          fecha: '21 MAR',
          partidos: [
            {
              local: 'Club Siero',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Benjamín', minuto: "30'", equipo: 'visitante', codigo: 'benjamin-rodriguez-nebreda' },
              ],
            },
          ],
        },
        {
          numero: 29,
          fecha: '28 MAR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'S.D. Lenense',
              golesLocal: 5,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Darío', minuto: "16'", equipo: 'local', codigo: 'jose-dario-aliaga-ballesteros' },
                { jugador: 'Aldeondo', minuto: "39'", equipo: 'local', codigo: 'aitor-aldeondo-sarasa' },
                { jugador: 'Fran Sosa', minuto: "52'", equipo: 'local', codigo: 'francisco-manuel-sosa-salas' },
                { jugador: 'Manu', minuto: "57'", equipo: 'local', codigo: 'manuel-casal-garrido' },
                { jugador: 'Diego Cervero', minuto: "90'", equipo: 'local', codigo: 'diego-cervero-otero' },
              ],
            },
          ],
        },
        {
          numero: 30,
          fecha: '4 ABR',
          partidos: [
            {
              local: 'Ribadesella C.F.',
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
          fecha: '7 ABR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Club Hispano de Castrillón',
              golesLocal: 3,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Darío', minuto: "4'", equipo: 'local', codigo: 'jose-dario-aliaga-ballesteros' },
                { jugador: 'Granada', minuto: "13'", equipo: 'local', codigo: 'jonathan-martin-golpe' },
                { jugador: 'Darío', minuto: "78'", equipo: 'local', codigo: 'jose-dario-aliaga-ballesteros' },
              ],
            },
          ],
        },
        {
          numero: 32,
          fecha: '18 ABR',
          partidos: [
            {
              local: 'Condal C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 4,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Darío', minuto: "30'", equipo: 'visitante', codigo: 'jose-dario-aliaga-ballesteros' },
                { jugador: 'Cervero', minuto: "32'", equipo: 'visitante', codigo: 'diego-cervero-otero' },
                { jugador: 'Recamán', minuto: "66'", equipo: 'visitante', codigo: 'emilio-antonio-recaman-carracedo' },
                { jugador: 'Recamán', minuto: "80'", equipo: 'visitante', codigo: 'emilio-antonio-recaman-carracedo' },
              ],
            },
          ],
        },
        {
          numero: 33,
          fecha: '25 ABR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Sporting de Gijón B',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [],
            },
          ],
        },
        {
          numero: 34,
          fecha: '1 MAY',
          partidos: [
            {
              local: 'C.D. Lealtad de Villaviciosa',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 3,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Romero', minuto: "10'", equipo: 'local' },
                { jugador: 'Darío', minuto: "60'", equipo: 'visitante', codigo: 'jose-dario-aliaga-ballesteros' },
                { jugador: 'Benjamín', minuto: "63'", equipo: 'visitante', codigo: 'benjamin-rodriguez-nebreda' },
                { jugador: 'Clemente', minuto: "72'", equipo: 'local', tipo: 'penalti' },
                { jugador: 'Diego Cervero', minuto: "90'", equipo: 'visitante', codigo: 'diego-cervero-otero' },
              ],
            },
          ],
        },
        {
          numero: 35,
          fecha: '9 MAY',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Navia C.F.',
              golesLocal: 3,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Roberto', minuto: "31'", equipo: 'visitante' },
                { jugador: 'Recamán', minuto: "52'", equipo: 'local', codigo: 'emilio-antonio-recaman-carracedo' },
                { jugador: 'Orly', minuto: "85'", equipo: 'visitante' },
                { jugador: 'Aldeondo', minuto: "87'", equipo: 'local', codigo: 'aitor-aldeondo-sarasa' },
                { jugador: 'Jorge Polanco', minuto: "95'", equipo: 'local', codigo: 'jorge-polanco-blanco' },
              ],
            },
          ],
        },
        {
          numero: 36,
          fecha: '16 MAY',
          partidos: [
            {
              local: 'C.D. Universidad de Oviedo',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Aldeondo', minuto: "28'", equipo: 'visitante', codigo: 'aitor-aldeondo-sarasa' },
              ],
            },
          ],
        },
        {
          numero: 37,
          fecha: '23 MAY',
          partidos: [
            {
              local: 'Oviedo A.C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Granada', minuto: "67'", equipo: 'visitante', codigo: 'jonathan-martin-golpe' },
                { jugador: 'Castaño', minuto: "80'", equipo: 'local', tipo: 'penalti' },
                { jugador: 'Calvillo', minuto: "85'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 38,
          fecha: '29 MAY',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Club Marino de Luanco',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Recamán', minuto: "84'", equipo: 'local', codigo: 'emilio-antonio-recaman-carracedo' },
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
    '2023-24': {
      jornadas: [
        {
          numero: 'Semifinal (Ida)',
          fecha: '8 JUN',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'S.D. Eibar',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [],
            },
          ],
        },
        {
          numero: 'Semifinal (Vuelta)',
          fecha: '12 JUN',
          partidos: [
            {
              local: 'S.D. Eibar',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Alemão', minuto: "59'", equipo: 'visitante', codigo: 'alexandre-zurawski' },
                { jugador: 'Sebas Moyano', minuto: "79'", equipo: 'visitante', codigo: 'francisco-sebastian-moyano-jimenez' },
              ],
            },
          ],
        },
        {
          numero: 'Final (Ida)',
          fecha: '16 JUN',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'R.C.D. Espanyol',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Alemão', minuto: "72'", equipo: 'local', codigo: 'alexandre-zurawski' },
              ],
            },
          ],
        },
        {
          numero: 'Final (Vuelta)',
          fecha: '23 JUN',
          partidos: [
            {
              local: 'R.C.D. Espanyol',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Javi Puado', minuto: "44'", equipo: 'local' },
                { jugador: 'Javi Puado', minuto: "45+2'", equipo: 'local' },
              ],
            },
          ],
        },
      ],
    },
    '2014-15': {
      jornadas: [
        {
          numero: 'Semifinal (Ida)',
          fecha: '24 MAY',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Cádiz C.F.',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Jona Mejía', minuto: "45'", equipo: 'visitante' },
                { jugador: 'Diego Cervero', minuto: "81'", equipo: 'local', codigo: 'diego-cervero-otero' },
              ],
            },
          ],
        },
        {
          numero: 'Semifinal (Vuelta)',
          fecha: '31 MAY',
          partidos: [
            {
              local: 'Cádiz C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'David Fernández', minuto: "52'", equipo: 'visitante', codigo: 'david-fernandez-cortazar' },
              ],
            },
          ],
        },
        {
          numero: 'Final (Ida)',
          fecha: '7 JUN',
          partidos: [
            {
              local: 'Gimnàstic de Tarragona',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Lago Júnior', minuto: "17'", equipo: 'local' },
                { jugador: 'Sergio García', minuto: "44'", equipo: 'visitante', codigo: 'sergio-garcia-de-la-iglesia' },
                { jugador: 'Marcos de la Espada', minuto: "66'", equipo: 'local', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 'Final (Vuelta)',
          fecha: '10 JUN',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Gimnàstic de Tarragona',
              golesLocal: 3,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Linares', minuto: "10'", equipo: 'local', codigo: 'miguel-linares-colera' },
                { jugador: 'Linares', minuto: "55'", equipo: 'local', codigo: 'miguel-linares-colera' },
                { jugador: 'Diego Cervero', minuto: "84'", equipo: 'local', codigo: 'diego-cervero-otero' },
              ],
            },
          ],
        },
      ],
    },
    '2012-13': {
      jornadas: [
        {
          numero: 'Semifinal (Ida)',
          fecha: '26 MAY',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Albacete Balompié',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Héctor Simón', minuto: "45'", equipo: 'local', codigo: 'hector-simon-escudero' },
              ],
            },
          ],
        },
        {
          numero: 'Semifinal (Vuelta)',
          fecha: '2 JUN',
          partidos: [
            {
              local: 'Albacete Balompié',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Calle', minuto: "52'", equipo: 'local' },
                { jugador: 'Manu Busto', minuto: "55'", equipo: 'visitante', codigo: 'manuel-adolfo-busto-loza' },
                { jugador: 'Calle', minuto: "70'", equipo: 'local', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 'Final (Ida)',
          fecha: '9 JUN',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'S.D. Eibar',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Aitor Sanz', minuto: "18'", equipo: 'local', codigo: 'aitor-sanz-martin' },
                { jugador: 'David Mainz', minuto: "58'", equipo: 'visitante' },
                { jugador: 'Guille Roldán', minuto: "89'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 'Final (Vuelta)',
          fecha: '15 JUN',
          partidos: [
            {
              local: 'S.D. Eibar',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Guille Roldán', minuto: "79'", equipo: 'local' },
              ],
            },
          ],
        },
      ],
    },
    '2009-10': {
      jornadas: [
        {
          numero: 'Primera Ronda (Ida)',
          fecha: '15 MAY',
          partidos: [
            {
              local: 'Pontevedra C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Ibán Espadas', minuto: "7'", equipo: 'local' },
                { jugador: 'Perona', minuto: "51'", equipo: 'visitante', codigo: 'jorge-perona-garcia' },
                { jugador: 'Igor de Souza', minuto: "69'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 'Primera Ronda (Vuelta)',
          fecha: '23 MAY',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Pontevedra C.F.',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Igor de Souza', minuto: "51'", equipo: 'visitante' },
                { jugador: 'Perona', minuto: "81'", equipo: 'local', codigo: 'jorge-perona-garcia' },
                { jugador: 'Igor de Souza', minuto: "89'", equipo: 'visitante' },
              ],
            },
          ],
        },
      ],
    },
    '2008-09': {
      jornadas: [
        {
          numero: 'Ida',
          fecha: '24 MAY',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'R.C.D. Mallorca B',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Diego Cervero', minuto: "75'", equipo: 'local', codigo: 'diego-cervero-otero', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 'Vuelta',
          fecha: '31 MAY',
          partidos: [
            {
              local: 'R.C.D. Mallorca B',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              prorroga: true,
              penaltisLocal: 5,
              penaltisVisitante: 6,
              goleadores: [
                { jugador: 'Sergio Tejera', minuto: "23'", equipo: 'local' },
              ],
            },
          ],
        },
      ],
    },
    '2007-08': {
      jornadas: [
        {
          numero: 'Primera Ronda (Ida)',
          fecha: '25 MAY',
          partidos: [
            {
              local: 'Caravaca C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 4,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Vilaseca', minuto: "35'", equipo: 'local', tipo: 'penalti' },
                { jugador: 'Pelusa', minuto: "60'", equipo: 'local' },
                { jugador: 'Elías', minuto: "68'", equipo: 'local' },
                { jugador: 'Pelusa', minuto: "70'", equipo: 'local' },
                { jugador: 'Carmona', minuto: "82'", equipo: 'visitante', codigo: 'francisco-fernando-carmona-fernandez' },
              ],
            },
          ],
        },
        {
          numero: 'Primera Ronda (Vuelta)',
          fecha: '1 JUN',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Caravaca C.F.',
              golesLocal: 4,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Diego Cervero', minuto: "14'", equipo: 'local', codigo: 'diego-cervero-otero', tipo: 'penalti' },
                { jugador: 'Pacheta', minuto: "28'", equipo: 'local', codigo: 'hector-carrasco-rojo' },
                { jugador: 'Curro', minuto: "57'", equipo: 'local', codigo: 'antonio-jose-gonzalez-garcia' },
                { jugador: 'Petu', minuto: "78'", equipo: 'visitante' },
                { jugador: 'Petu', minuto: "86'", equipo: 'visitante' },
                { jugador: 'Lucas Iglesias', minuto: "92'", equipo: 'local', codigo: 'lucas-adrian-iglesias-villar' },
              ],
            },
          ],
        },
      ],
    },
    '2004-05': {
      jornadas: [
        {
          numero: 'Primera Ronda (Ida)',
          fecha: '4 JUN',
          partidos: [
            {
              local: 'Coruxo F.C.',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [],
            },
          ],
        },
        {
          numero: 'Primera Ronda (Vuelta)',
          fecha: '11 JUN',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Coruxo F.C.',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Nacho Rodríguez', minuto: "10'", equipo: 'local', codigo: 'ignacio-rodriguez-ortiz' },
              ],
            },
          ],
        },
        {
          numero: 'Segunda Ronda (Ida)',
          fecha: '19 JUN',
          partidos: [
            {
              local: 'Real Ávila',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 5,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Michu', minuto: "15'", equipo: 'visitante', codigo: 'miguel-perez-cuesta' },
                { jugador: 'Ríos', minuto: "20'", equipo: 'local', tipo: 'penalti' },
                { jugador: 'Jon Carrera', minuto: "63'", equipo: 'visitante', codigo: 'jon-carrera-fernandez' },
                { jugador: 'Luismi', minuto: "80'", equipo: 'visitante', codigo: 'luis-miguel-areda-figueirido' },
                { jugador: 'Yeray', minuto: "89'", equipo: 'visitante', codigo: 'yeray-ortega-guarda' },
                { jugador: 'Aldeondo', minuto: "90'", equipo: 'visitante', codigo: 'aitor-aldeondo-sarasa' },
              ],
            },
          ],
        },
        {
          numero: 'Segunda Ronda (Vuelta)',
          fecha: '25 JUN',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Ávila',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Nacho Rodríguez', minuto: "51'", equipo: 'local', codigo: 'ignacio-rodriguez-ortiz' },
                { jugador: 'Nacho Rodríguez', minuto: "61'", equipo: 'local', codigo: 'ignacio-rodriguez-ortiz' },
              ],
            },
          ],
        },
      ],
    },
    '2003-04': {
      jornadas: [
        {
          numero: 'Primera Ronda (Ida)',
          fecha: '5 JUN',
          partidos: [
            {
              local: 'Real Ávila',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Darío', minuto: "39'", equipo: 'visitante', codigo: 'jose-dario-aliaga-ballesteros' },
                { jugador: 'Gustavo', minuto: "52'", equipo: 'local' },
                { jugador: 'Luismi', minuto: "63'", equipo: 'visitante', codigo: 'luis-miguel-areda-figueirido' },
              ],
            },
          ],
        },
        {
          numero: 'Primera Ronda (Vuelta)',
          fecha: '13 JUN',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Ávila',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [],
            },
          ],
        },
        {
          numero: 'Segunda Ronda (Ida)',
          fecha: '19 JUN',
          partidos: [
            {
              local: 'Club Atlético Arteixo',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Carlocho', minuto: "50'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 'Segunda Ronda (Vuelta)',
          fecha: '26 JUN',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Club Atlético Arteixo',
              golesLocal: 3,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Pugui', minuto: "53'", equipo: 'visitante' },
                { jugador: 'Darío', minuto: "55'", equipo: 'local', codigo: 'jose-dario-aliaga-ballesteros' },
                { jugador: 'Pugui', minuto: "75'", equipo: 'visitante' },
                { jugador: 'Diego Cervero', minuto: "83'", equipo: 'local', codigo: 'diego-cervero-otero' },
                { jugador: 'Granada', minuto: "85'", equipo: 'local', codigo: 'jonathan-martin-golpe' },
              ],
            },
          ],
        },
      ],
    },
    '1987-88': {
      jornadas: [
        {
          numero: 'Ida',
          fecha: '29 MAY',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'R.C.D. Mallorca',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Juliá', minuto: "78'", equipo: 'local', codigo: 'francisco-javier-julia-fontane' },
                { jugador: 'García Cortés', minuto: "89'", equipo: 'visitante', tipo: 'penalti' },
                { jugador: 'Carlos', minuto: "96'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo' },
              ],
            },
          ],
        },
        {
          numero: 'Vuelta',
          fecha: '4 JUN',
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
      ],
    },
  },
  'promocion-permanencia': {
    '1997-98': {
      jornadas: [
        {
          numero: 'Ida',
          fecha: '22 MAY',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'U.D. Las Palmas',
              golesLocal: 3,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Iván Ania', minuto: "9'", equipo: 'local', codigo: 'ivan-ania-cadavieco', tipo: 'penalti' },
                { jugador: 'Iván Ania', minuto: "27'", equipo: 'local', codigo: 'ivan-ania-cadavieco' },
                { jugador: 'Dely Valdés', minuto: "59'", equipo: 'local', codigo: 'julio-cesar-dely-valdes' },
              ],
            },
          ],
        },
        {
          numero: 'Vuelta',
          fecha: '25 MAY',
          partidos: [
            {
              local: 'U.D. Las Palmas',
              visitante: 'Real Oviedo',
              golesLocal: 3,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Gamboa', minuto: "20'", equipo: 'visitante', codigo: 'fernando-andres-gamboa' },
                { jugador: 'Gamboa', minuto: "29'", equipo: 'local', codigo: 'fernando-andres-gamboa', tipo: 'propia' },
                { jugador: 'Pico', minuto: "65'", equipo: 'local' },
                { jugador: 'Paquito', minuto: "66'", equipo: 'local' },
              ],
            },
          ],
        },
      ],
    },
  },
  'copa-del-rey': {
    '2026-27': {
      jornadas: [
        {
          numero: 'Primera Ronda',
          fecha: '29 OCT',
          partidos: [
            {
              local: 'C.D. Numancia',
              visitante: 'Real Oviedo',
              golesLocal: 3,
              golesVisitante: 3,
              estado: 'finalizado',
              prorroga: true,
              penaltisLocal: 4,
              penaltisVisitante: 2,
              goleadores: [
                { jugador: 'Aitor Aranzabe', minuto: "42'", equipo: 'local' },
                { jugador: 'Iker León', minuto: "57'", equipo: 'local' },
                { jugador: 'Ișfan', minuto: "74'", equipo: 'visitante', codigo: 'alexandru-mihai-isfan' },
                { jugador: 'Goti', minuto: "75'", equipo: 'visitante', codigo: 'mikel-goti-lopez' },
                { jugador: 'Jony González', minuto: "86'", equipo: 'local' },
                { jugador: 'Goti', minuto: "89'", equipo: 'visitante', codigo: 'mikel-goti-lopez' },
              ],
            },
          ],
        },
      ],
    },
    '2025-26': {
      jornadas: [
        {
          numero: 'Primera Ronda',
          fecha: '28 OCT',
          partidos: [
            {
              local: 'Ourense C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 4,
              golesVisitante: 2,
              estado: 'finalizado',
              prorroga: true,
              goleadores: [
                { jugador: 'Brekalo', minuto: "16'", equipo: 'visitante', codigo: 'josip-brekalo' },
                { jugador: 'Jerin Ramos', minuto: "53'", equipo: 'local' },
                { jugador: 'Ilić', minuto: "60'", equipo: 'visitante', codigo: 'luka-ilic' },
                { jugador: 'Aymane Jelbat', minuto: "90+4'", equipo: 'local' },
                { jugador: 'Omar Ouhdadi', minuto: "98'", equipo: 'local' },
                { jugador: 'Amin Bouzaig', minuto: "113'", equipo: 'local', tipo: 'penalti' },
              ],
            },
          ],
        },
      ],
    },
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
    '2023-24': {
      jornadas: [
        {
          numero: 'Primera Ronda',
          fecha: '1 NOV',
          partidos: [
            {
              local: 'U.E. Manresa',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              prorroga: true,
              goleadores: [
                { jugador: 'Masca', minuto: "3'", equipo: 'visitante', codigo: 'francisco-fumaca-mascarenhas-costa-pessoa' },
                { jugador: 'Enric Baquero', minuto: "24'", equipo: 'local' },
                { jugador: 'Masca', minuto: "112'", equipo: 'visitante', codigo: 'francisco-fumaca-mascarenhas-costa-pessoa' },
              ],
            },
          ],
        },
        {
          numero: 'Segunda Ronda',
          fecha: '5 DIC',
          partidos: [
            {
              local: 'C.D. Castellón',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Israel Suero', minuto: "40'", equipo: 'local' },
                { jugador: 'Sebastian Grønning', minuto: "49'", equipo: 'local' },
                { jugador: 'Alemão', minuto: "56'", equipo: 'visitante', codigo: 'alexandre-zurawski' },
              ],
            },
          ],
        },
      ],
    },
    '2022-23': {
      jornadas: [
        {
          numero: 'Primera Ronda',
          fecha: '13 NOV',
          partidos: [
            {
              local: 'R.S. Gimnástica de Torrelavega',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 3,
              estado: 'finalizado',
              prorroga: true,
              goleadores: [
                { jugador: 'Borja Bastón', minuto: "7'", equipo: 'visitante', codigo: 'borja-gonzalez-tomas' },
                { jugador: 'Borja Bastón', minuto: "50'", equipo: 'visitante', codigo: 'borja-gonzalez-tomas' },
                { jugador: 'Óscar Marotías', minuto: "54'", equipo: 'local' },
                { jugador: 'Raúl Chamorro', minuto: "89'", equipo: 'local' },
                { jugador: 'Sangalli', minuto: "114'", equipo: 'visitante', codigo: 'marco-sangalli-fuentes' },
              ],
            },
          ],
        },
        {
          numero: 'Segunda Ronda',
          fecha: '22 DIC',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Granada C.F.',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Luengo', minuto: "8'", equipo: 'local', codigo: 'oier-luengo-redondo' },
              ],
            },
          ],
        },
        {
          numero: 'Dieciseisavos de Final',
          fecha: '4 ENE',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Club Atlético de Madrid',
              golesLocal: 0,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Marcos Llorente', minuto: "24'", equipo: 'visitante' },
                { jugador: 'Pablo Barrios', minuto: "83'", equipo: 'visitante' },
              ],
            },
          ],
        },
      ],
    },
    '2021-22': {
      jornadas: [
        {
          numero: 'Primera Ronda',
          fecha: '1 DIC',
          partidos: [
            {
              local: 'C.E. Andratx',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Pau Pomar', minuto: "25'", equipo: 'local' },
                { jugador: 'Miquel Llabrés', minuto: "31'", equipo: 'local' },
                { jugador: 'Jirka', minuto: "39'", equipo: 'visitante', codigo: 'erik-jirka' },
              ],
            },
          ],
        },
      ],
    },
    '2020-21': {
      jornadas: [
        {
          numero: 'Primera Ronda',
          fecha: '15 DIC',
          partidos: [
            {
              local: 'C.D. Coria',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 3,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Iván Fernández', minuto: "17'", equipo: 'local' },
                { jugador: 'Viti', minuto: "41'", equipo: 'visitante', codigo: 'victor-alvarez-rozada' },
                { jugador: 'Mujica', minuto: "43'", equipo: 'visitante', codigo: 'rafael-sebastian-mujica-garcia' },
                { jugador: 'José Antonio Mahíllo', minuto: "56'", equipo: 'local' },
                { jugador: 'Mujica', minuto: "77'", equipo: 'visitante', codigo: 'rafael-sebastian-mujica-garcia' },
              ],
            },
          ],
        },
        {
          numero: 'Segunda Ronda',
          fecha: '6 ENE',
          partidos: [
            {
              local: 'Málaga C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              prorroga: true,
              goleadores: [
                { jugador: 'Pablo Chavarría', minuto: "118'", equipo: 'local' },
              ],
            },
          ],
        },
      ],
    },
    '2019-20': {
      jornadas: [
        {
          numero: 'Primera Ronda',
          fecha: '18 DIC',
          partidos: [
            {
              local: 'C.F. Badalona',
              visitante: 'Real Oviedo',
              golesLocal: 3,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Hugo Esteban', minuto: "21'", equipo: 'local' },
                { jugador: 'Ibra', minuto: "52'", equipo: 'visitante', codigo: 'ibrahima-balde' },
                { jugador: 'Cris Montes', minuto: "55'", equipo: 'local' },
                { jugador: 'Cris Montes', minuto: "69'", equipo: 'local' },
              ],
            },
          ],
        },
      ],
    },
    '2018-19': {
      jornadas: [
        {
          numero: 'Segunda Ronda',
          fecha: '11 SEP',
          partidos: [
            {
              local: 'R.C.D. Mallorca',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Ferran Giner', minuto: "57'", equipo: 'local' },
              ],
            },
          ],
        },
      ],
    },
    '2017-18': {
      jornadas: [
        {
          numero: 'Segunda Ronda',
          fecha: '6 SEP',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Numancia',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Marc Mateu', minuto: "18'", equipo: 'visitante' },
              ],
            },
          ],
        },
      ],
    },
    '2016-17': {
      jornadas: [
        {
          numero: 'Segunda Ronda',
          fecha: '8 SEP',
          partidos: [
            {
              local: 'U.C.A.M. Murcia',
              visitante: 'Real Oviedo',
              golesLocal: 4,
              golesVisitante: 3,
              estado: 'finalizado',
              prorroga: true,
              goleadores: [
                { jugador: 'Linares', minuto: "23'", equipo: 'visitante', codigo: 'miguel-linares-colera' },
                { jugador: 'Nono González', minuto: "26'", equipo: 'local' },
                { jugador: 'Juande Rivas', minuto: "34'", equipo: 'local' },
                { jugador: 'Tito Ortiz', minuto: "63'", equipo: 'local' },
                { jugador: 'Michu', minuto: "82'", equipo: 'visitante', codigo: 'miguel-perez-cuesta' },
                { jugador: 'Michu', minuto: "89'", equipo: 'visitante', codigo: 'miguel-perez-cuesta' },
                { jugador: 'Vicente Pérez', minuto: "110'", equipo: 'local' },
              ],
            },
          ],
        },
      ],
    },
    '2015-16': {
      jornadas: [
        {
          numero: 'Segunda Ronda',
          fecha: '9 SEP',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Valladolid',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              nota: 'Sergio Egea, sancionado, lo vio desde la grada; en el banquillo, su segundo Carlos María Rodríguez',
              notaEn: 'Sergio Egea was suspended and watched from the stands; his assistant Carlos María Rodríguez was on the bench',
              goleadores: [
                { jugador: 'Toché', minuto: "52'", equipo: 'local', codigo: 'jose-verdu-nicolas', tipo: 'penalti' },
                { jugador: 'Hervías', minuto: "55'", equipo: 'local', codigo: 'pablo-hervias-ruiz' },
                { jugador: 'Alejandro Alfaro', minuto: "72'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 'Tercera Ronda',
          fecha: '14 OCT',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Mirandés',
              golesLocal: 2,
              golesVisitante: 3,
              estado: 'finalizado',
              prorroga: true,
              goleadores: [
                { jugador: 'Abdón Prats', minuto: "3'", equipo: 'visitante' },
                { jugador: 'Abdón Prats', minuto: "68'", equipo: 'visitante' },
                { jugador: 'Koné', minuto: "72'", equipo: 'local', codigo: 'mamadou-kone' },
                { jugador: 'Verdés', minuto: "87'", equipo: 'local', codigo: 'hector-verdes-ortega' },
                { jugador: 'Abdón Prats', minuto: "104'", equipo: 'visitante' },
              ],
            },
          ],
        },
      ],
    },
    '2014-15': {
      jornadas: [
        {
          numero: 'Primera Ronda',
          fecha: '3 SEP',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'S.D. Amorebieta',
              golesLocal: 4,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Sergio García', minuto: "16'", equipo: 'local', codigo: 'sergio-garcia-de-la-iglesia' },
                { jugador: 'Eneko', minuto: "50'", equipo: 'local', codigo: 'eneko-fernandez-de-garayalde-jimenez' },
                { jugador: 'Diego Cervero', minuto: "59'", equipo: 'local', codigo: 'diego-cervero-otero' },
                { jugador: 'Sergio García', minuto: "79'", equipo: 'local', codigo: 'sergio-garcia-de-la-iglesia' },
              ],
            },
          ],
        },
        {
          numero: 'Tercera Ronda',
          fecha: '15 OCT',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'U.C.A.M. Murcia',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              prorroga: true,
              goleadores: [
                { jugador: 'Linares', minuto: "96'", equipo: 'local', codigo: 'miguel-linares-colera' },
              ],
            },
          ],
        },
        {
          numero: 'Dieciseisavos de Final (Ida)',
          fecha: '4 DIC',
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
          numero: 'Dieciseisavos de Final (Vuelta)',
          fecha: '17 DIC',
          partidos: [
            {
              local: 'Real Sociedad',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              nota: 'Sergio Egea, sancionado, lo vio desde la grada; en el banquillo, su segundo Carlos María Rodríguez',
              notaEn: 'Sergio Egea was suspended and watched from the stands; his assistant Carlos María Rodríguez was on the bench',
              goleadores: [
                { jugador: 'Alfred Finnbogason', minuto: "28'", equipo: 'local' },
                { jugador: 'Alfred Finnbogason', minuto: "61'", equipo: 'local' },
              ],
            },
          ],
        },
      ],
    },
    '2013-14': {
      jornadas: [
        {
          numero: 'Primera Ronda',
          fecha: '4 SEP',
          partidos: [
            {
              local: 'Haro Deportivo',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              prorroga: true,
              penaltisLocal: 4,
              penaltisVisitante: 2,
              goleadores: [],
            },
          ],
        },
      ],
    },
    '2012-13': {
      jornadas: [
        {
          numero: 'Primera Ronda',
          fecha: '30 AGO',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.F. Fuenlabrada',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Óscar Martínez', minuto: "3'", equipo: 'local', codigo: 'oscar-martinez-cid' },
                { jugador: 'Casares', minuto: "73'", equipo: 'local', codigo: 'francisco-javier-casares-garcia' },
              ],
            },
          ],
        },
        {
          numero: 'Segunda Ronda',
          fecha: '12 SEP',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'A.E. Prat',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              prorroga: true,
              penaltisLocal: 4,
              penaltisVisitante: 5,
              goleadores: [],
            },
          ],
        },
      ],
    },
    '2011-12': {
      jornadas: [
        {
          numero: 'Primera Ronda',
          fecha: '31 AGO',
          partidos: [
            {
              local: 'C.D. Lugo',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 3,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Borja Rubiato', minuto: "25'", equipo: 'visitante', codigo: 'borja-rubiato-martinez' },
                { jugador: 'Borja Rubiato', minuto: "52'", equipo: 'visitante', codigo: 'borja-rubiato-martinez' },
                { jugador: 'Garrido', minuto: "59'", equipo: 'local' },
                { jugador: 'Martins', minuto: "61'", equipo: 'visitante', codigo: 'matar-diop-martins' },
              ],
            },
          ],
        },
        {
          numero: 'Segunda Ronda',
          fecha: '7 SEP',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'U.D. Salamanca',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              prorroga: true,
              penaltisLocal: 3,
              penaltisVisitante: 2,
              goleadores: [
                { jugador: 'Falcón', minuto: "44'", equipo: 'local', codigo: 'miguel-falcon-garcia-ramos' },
                { jugador: 'Jorge Rodríguez', minuto: "77'", equipo: 'visitante', tipo: 'propia' },
              ],
            },
          ],
        },
        {
          numero: 'Dieciseisavos de Final (Ida)',
          fecha: '8 DIC',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Athletic Club',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Óscar de Marcos', minuto: "11'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 'Dieciseisavos de Final (Vuelta)',
          fecha: '21 DIC',
          partidos: [
            {
              local: 'Athletic Club',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Ander Herrera', minuto: "73'", equipo: 'local' },
              ],
            },
          ],
        },
      ],
    },
    '2010-11': {
      jornadas: [
        {
          numero: 'Primera Ronda',
          fecha: '25 AGO',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'S.D. Eibar',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              prorroga: true,
              goleadores: [
                { jugador: 'Manu Busto', minuto: "115'", equipo: 'local', codigo: 'manuel-adolfo-busto-loza', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 'Segunda Ronda',
          fecha: '1 SEP',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Murcia',
              golesLocal: 2,
              golesVisitante: 2,
              estado: 'finalizado',
              prorroga: true,
              penaltisLocal: 4,
              penaltisVisitante: 5,
              goleadores: [
                { jugador: 'Kike García', minuto: "26'", equipo: 'visitante', tipo: 'penalti' },
                { jugador: 'Abraham', minuto: "39'", equipo: 'visitante' },
                { jugador: 'César Negredo', minuto: "42'", equipo: 'local', codigo: 'cesar-negredo-sanchez' },
                { jugador: 'Perona', minuto: "89'", equipo: 'local', codigo: 'jorge-perona-garcia' },
              ],
            },
          ],
        },
      ],
    },
    '2009-10': {
      jornadas: [
        {
          numero: 'Primera Ronda',
          fecha: '26 AGO',
          partidos: [
            {
              local: 'R.S.D. Alcalá',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Curro', minuto: "79'", equipo: 'visitante', codigo: 'antonio-jose-gonzalez-garcia', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 'Segunda Ronda',
          fecha: '2 SEP',
          partidos: [
            {
              local: 'C.F. Atlético Ciudad',
              visitante: 'Real Oviedo',
              golesLocal: 3,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Yosu Santamaría', minuto: "26'", equipo: 'local' },
                { jugador: 'Guerra', minuto: "66'", equipo: 'local' },
                { jugador: 'Curro', minuto: "84'", equipo: 'visitante', codigo: 'antonio-jose-gonzalez-garcia', tipo: 'penalti' },
                { jugador: 'Jandro', minuto: "86'", equipo: 'visitante', codigo: 'alejandro-martinez-diaz' },
                { jugador: 'Guerra', minuto: "88'", equipo: 'local' },
              ],
            },
          ],
        },
      ],
    },
    '2008-09': {
      jornadas: [
        {
          numero: 'Primera Ronda',
          fecha: '26 AGO',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Pontevedra C.F.',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Curro', minuto: "49'", equipo: 'local', codigo: 'antonio-jose-gonzalez-garcia', tipo: 'penalti' },
                { jugador: 'Basualdo', minuto: "81'", equipo: 'local', tipo: 'propia' },
              ],
            },
          ],
        },
        {
          numero: 'Segunda Ronda',
          fecha: '3 SEP',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'S.D. Ponferradina',
              golesLocal: 2,
              golesVisitante: 3,
              estado: 'finalizado',
              prorroga: true,
              goleadores: [
                { jugador: 'Cristian Portilla', minuto: "63'", equipo: 'visitante' },
                { jugador: 'Diego Cervero', minuto: "85'", equipo: 'local', codigo: 'diego-cervero-otero' },
                { jugador: 'Mario Prieto', minuto: "93'", equipo: 'visitante', tipo: 'propia' },
                { jugador: 'Curro', minuto: "114'", equipo: 'local', codigo: 'antonio-jose-gonzalez-garcia' },
                { jugador: 'Cristian Portilla', minuto: "119'", equipo: 'visitante' },
              ],
            },
          ],
        },
      ],
    },
    '2006-07': {
      jornadas: [
        {
          numero: 'Primera Ronda',
          fecha: '30 AGO',
          partidos: [
            {
              local: 'S.D. Eibar',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Asensio', minuto: "33'", equipo: 'local' },
                { jugador: 'Miguel', minuto: "62'", equipo: 'visitante', codigo: 'miguel-angel-garcia-suarez' },
                { jugador: 'Altuna', minuto: "77'", equipo: 'local' },
              ],
            },
          ],
        },
      ],
    },
    '2005-06': {
      jornadas: [
        {
          numero: 'Ronda Previa (Ida)',
          fecha: '14 AGO',
          partidos: [
            {
              local: 'U.M. Escobedo',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Jon Carrera', minuto: "35'", equipo: 'visitante', codigo: 'jon-carrera-fernandez' },
                { jugador: 'Nacho García', minuto: "42'", equipo: 'visitante', codigo: 'ignacio-garcia-rodriguez' },
              ],
            },
          ],
        },
        {
          numero: 'Ronda Previa (Vuelta)',
          fecha: '21 AGO',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'U.M. Escobedo',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Nacho García', minuto: "27'", equipo: 'local', codigo: 'ignacio-garcia-rodriguez' },
                { jugador: 'Jon Carrera', minuto: "52'", equipo: 'local', codigo: 'jon-carrera-fernandez', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 'Segunda Ronda',
          fecha: '15 SEP',
          partidos: [
            {
              local: 'Rayo Vallecano',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Geni', minuto: "92'", equipo: 'local' },
              ],
            },
          ],
        },
      ],
    },
    '2004-05': {
      jornadas: [
        {
          numero: 'Ronda Previa (Ida)',
          fecha: '1 SEP',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Amurrio Club',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [],
            },
          ],
        },
        {
          numero: 'Ronda Previa (Vuelta)',
          fecha: '8 SEP',
          partidos: [
            {
              local: 'Amurrio Club',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Urrutia', minuto: "38'", equipo: 'local' },
                { jugador: 'Yeray', minuto: "41'", equipo: 'visitante', codigo: 'yeray-ortega-guarda' },
                { jugador: 'Raúl Calle', minuto: "71'", equipo: 'local' },
              ],
            },
          ],
        },
      ],
    },
    '2003-04': {
      jornadas: [
        {
          numero: 'Treintaidosavos de Final',
          fecha: '8 OCT',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Sociedad',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Barkero', minuto: "24'", equipo: 'visitante' },
                { jugador: 'Granada', minuto: "50'", equipo: 'local', codigo: 'jonathan-martin-golpe' },
                { jugador: 'Gabilondo', minuto: "92'", equipo: 'visitante' },
              ],
            },
          ],
        },
      ],
    },
    '2002-03': {
      jornadas: [
        {
          numero: 'Treintaidosavos de Final',
          fecha: '10 SEP',
          partidos: [
            {
              local: 'S.D. Compostela',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Rubén Suárez', minuto: "59'", equipo: 'visitante', codigo: 'ruben-suarez-del-rio' },
              ],
            },
          ],
        },
        {
          numero: 'Dieciseisavos de Final',
          fecha: '6 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Madrid',
              golesLocal: 0,
              golesVisitante: 4,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Portillo', minuto: "33'", equipo: 'visitante' },
                { jugador: 'Tote', minuto: "46'", equipo: 'visitante' },
                { jugador: 'Tote', minuto: "52'", equipo: 'visitante' },
                { jugador: 'Portillo', minuto: "77'", equipo: 'visitante' },
              ],
            },
          ],
        },
      ],
    },
    '2001-02': {
      jornadas: [
        {
          numero: 'Treintaidosavos de Final',
          fecha: '10 OCT',
          partidos: [
            {
              local: 'Real Sporting de Gijón',
              visitante: 'Real Oviedo',
              golesLocal: 4,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Pablo Amo', minuto: "1'", equipo: 'local' },
                { jugador: 'Óscar Álvarez', minuto: "4'", equipo: 'visitante', codigo: 'oscar-alvarez-sanjuan' },
                { jugador: 'David Pirri', minuto: "16'", equipo: 'local' },
                { jugador: 'Villa', minuto: "42'", equipo: 'local' },
                { jugador: 'Villa', minuto: "76'", equipo: 'local' },
                { jugador: 'Geni', minuto: "91'", equipo: 'visitante', codigo: 'eugenio-suarez-santos' },
              ],
            },
          ],
        },
      ],
    },
    '2000-01': {
      jornadas: [
        {
          numero: 'Treintaidosavos de Final',
          fecha: '13 DIC',
          partidos: [
            {
              local: 'C.D. Tenerife',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Juan Jesús', minuto: "4'", equipo: 'local' },
                { jugador: 'Antonio Hidalgo', minuto: "32'", equipo: 'local' },
                { jugador: 'Rubén Reyes', minuto: "39'", equipo: 'visitante', codigo: 'ruben-reyes-diaz' },
              ],
            },
          ],
        },
      ],
    },
    '1999-00': {
      jornadas: [
        {
          numero: 'Treintaidosavos de Final (Ida)',
          fecha: '10 NOV',
          partidos: [
            {
              local: 'Lorca C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Fabio Pinto', minuto: "68'", equipo: 'visitante', codigo: 'fabio-pinto' },
              ],
            },
          ],
        },
        {
          numero: 'Treintaidosavos de Final (Vuelta)',
          fecha: '1 DIC',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Lorca C.F.',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Möller', minuto: "31'", equipo: 'local', codigo: 'peter-moller-nielsen', tipo: 'penalti' },
                { jugador: 'Jaime', minuto: "35'", equipo: 'local', codigo: 'jaime-jordan-de-urries-fernandez' },
              ],
            },
          ],
        },
        {
          numero: 'Dieciseisavos de Final (Ida)',
          fecha: '15 DIC',
          partidos: [
            {
              local: 'C.D. Logroñés',
              visitante: 'Real Oviedo',
              golesLocal: 3,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Möller', minuto: "2'", equipo: 'visitante', codigo: 'peter-moller-nielsen' },
                { jugador: 'Arenaza', minuto: "34'", equipo: 'local' },
                { jugador: 'Arenaza', minuto: "43'", equipo: 'local' },
                { jugador: 'Cabeza', minuto: "79'", equipo: 'local' },
                { jugador: 'Möller', minuto: "90'", equipo: 'visitante', codigo: 'peter-moller-nielsen', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 'Dieciseisavos de Final (Vuelta)',
          fecha: '12 ENE',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Logroñés',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Fabio Pinto', minuto: "16'", equipo: 'local', codigo: 'fabio-pinto' },
                { jugador: 'Juanchi González', minuto: "52'", equipo: 'local', codigo: 'juan-antonio-gonzalez-crespo' },
                { jugador: 'Arenaza', minuto: "80'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 'Octavos de Final (Ida)',
          fecha: '19 ENE',
          partidos: [
            {
              local: 'C.P. Mérida',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Prieto', minuto: "65'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 'Octavos de Final (Vuelta)',
          fecha: '2 FEB',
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
      ],
    },
    '1998-99': {
      jornadas: [
        {
          numero: 'Tercera Ronda (Ida)',
          fecha: '28 OCT',
          partidos: [
            {
              local: 'C.D. Badajoz',
              visitante: 'Real Oviedo',
              golesLocal: 3,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Luis Fernando', minuto: "2'", equipo: 'local' },
                { jugador: 'Mauricio López', minuto: "10'", equipo: 'local' },
                { jugador: 'Mauricio López', minuto: "36'", equipo: 'local', tipo: 'penalti' },
                { jugador: 'Juanchi González', minuto: "38'", equipo: 'visitante', codigo: 'juan-antonio-gonzalez-crespo' },
              ],
            },
          ],
        },
        {
          numero: 'Tercera Ronda (Vuelta)',
          fecha: '11 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Badajoz',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Carlos Torres', minuto: "80'", equipo: 'visitante' },
              ],
            },
          ],
        },
      ],
    },
    '1997-98': {
      jornadas: [
        {
          numero: 'Treintaidosavos de Final (Ida)',
          fecha: '8 OCT',
          partidos: [
            {
              local: 'Deportivo Alavés',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Karmona', minuto: "14'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 'Treintaidosavos de Final (Vuelta)',
          fecha: '29 OCT',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Deportivo Alavés',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [],
            },
          ],
        },
      ],
    },
    '1996-97': {
      jornadas: [
        {
          numero: 'Treintaidosavos de Final (Ida)',
          fecha: '6 NOV',
          partidos: [
            {
              local: 'Real Avilés Industrial C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 5,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Oli', minuto: "13'", equipo: 'visitante', codigo: 'oliverio-jesus-alvarez-gonzalez' },
                { jugador: 'Dubovský', minuto: "66'", equipo: 'visitante', codigo: 'peter-dubovsky', tipo: 'penalti' },
                { jugador: 'Joaquín', minuto: "78'", equipo: 'local' },
                { jugador: 'Christiansen', minuto: "84'", equipo: 'visitante', codigo: 'thomas-christiansen-tarin' },
                { jugador: 'Amieva', minuto: "87'", equipo: 'visitante', codigo: 'daniel-amieva-villa' },
                { jugador: 'Christiansen', minuto: "91'", equipo: 'visitante', codigo: 'thomas-christiansen-tarin' },
              ],
            },
          ],
        },
        {
          numero: 'Treintaidosavos de Final (Vuelta)',
          fecha: '27 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Avilés Industrial C.F.',
              golesLocal: 3,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Toni Velamazán', minuto: "46'", equipo: 'local', codigo: 'antonio-velamazan-tejedor' },
                { jugador: 'Toni Velamazán', minuto: "49'", equipo: 'local', codigo: 'antonio-velamazan-tejedor' },
                { jugador: 'Paulo Bento', minuto: "74'", equipo: 'local', codigo: 'paulo-jorge-gomes-bento' },
              ],
            },
          ],
        },
        {
          numero: 'Dieciseisavos de Final (Ida)',
          fecha: '8 ENE',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'S.D. Compostela',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Oli', minuto: "50'", equipo: 'local', codigo: 'oliverio-jesus-alvarez-gonzalez' },
              ],
            },
          ],
        },
        {
          numero: 'Dieciseisavos de Final (Vuelta)',
          fecha: '15 ENE',
          partidos: [
            {
              local: 'S.D. Compostela',
              visitante: 'Real Oviedo',
              golesLocal: 3,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Penev', minuto: "3'", equipo: 'local' },
                { jugador: 'Penev', minuto: "49'", equipo: 'local' },
                { jugador: 'Mauro', minuto: "88'", equipo: 'local' },
              ],
            },
          ],
        },
      ],
    },
    '1995-96': {
      jornadas: [
        {
          numero: 'Treintaidosavos de Final (Ida)',
          fecha: '25 OCT',
          partidos: [
            {
              local: 'C.A. Osasuna',
              visitante: 'Real Oviedo',
              golesLocal: 3,
              golesVisitante: 3,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Andrés Martínez', minuto: "22'", equipo: 'local' },
                { jugador: 'Carlos', minuto: "37'", equipo: 'visitante', codigo: 'carlos-antonio-munoz-cobo' },
                { jugador: 'Salva', minuto: "42'", equipo: 'local' },
                { jugador: 'Carlos', minuto: "43'", equipo: 'visitante', codigo: 'carlos-antonio-munoz-cobo' },
                { jugador: 'Oli', minuto: "52'", equipo: 'visitante', codigo: 'oliverio-jesus-alvarez-gonzalez' },
                { jugador: 'Palacios', minuto: "73'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 'Treintaidosavos de Final (Vuelta)',
          fecha: '8 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.A. Osasuna',
              golesLocal: 4,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Palacios', minuto: "2'", equipo: 'visitante' },
                { jugador: 'Iván Ania', minuto: "28'", equipo: 'local', codigo: 'ivan-ania-cadavieco' },
                { jugador: 'Carlos', minuto: "40'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo' },
                { jugador: 'Manel', minuto: "60'", equipo: 'local', codigo: 'jose-manuel-menendez-erimia' },
                { jugador: 'Dubovský', minuto: "66'", equipo: 'local', codigo: 'peter-dubovsky' },
              ],
            },
          ],
        },
        {
          numero: 'Dieciseisavos de Final (Ida)',
          fecha: '30 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Valencia C.F.',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Oli', minuto: "56'", equipo: 'local', codigo: 'oliverio-jesus-alvarez-gonzalez' },
                { jugador: 'Mijatović', minuto: "77'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 'Dieciseisavos de Final (Vuelta)',
          fecha: '12 DIC',
          partidos: [
            {
              local: 'Valencia C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Berto', minuto: "45'", equipo: 'local', codigo: 'alberto-martinez-diaz', tipo: 'propia' },
              ],
            },
          ],
        },
      ],
    },
    '1994-95': {
      jornadas: [
        {
          numero: 'Treintaidosavos de Final (Ida)',
          fecha: '5 ENE',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'S.D. Compostela',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Fabiano', minuto: "25'", equipo: 'visitante' },
                { jugador: 'Oli', minuto: "41'", equipo: 'local', codigo: 'oliverio-jesus-alvarez-gonzalez' },
                { jugador: 'Abadía', minuto: "60'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 'Treintaidosavos de Final (Vuelta)',
          fecha: '11 ENE',
          partidos: [
            {
              local: 'S.D. Compostela',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Paniagua', minuto: "21'", equipo: 'local' },
              ],
            },
          ],
        },
      ],
    },
    '1993-94': {
      jornadas: [
        {
          numero: 'Tercera Ronda (Ida)',
          fecha: '2 SEP',
          partidos: [
            {
              local: 'R.C. Recreativo de Huelva',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Armando', minuto: "47'", equipo: 'visitante', codigo: 'armando-alvarez-alvarez' },
                { jugador: 'Maqueda', minuto: "65'", equipo: 'visitante', codigo: 'pablo-jose-maqueda-andres' },
                { jugador: 'Méndez', minuto: "89'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 'Tercera Ronda (Vuelta)',
          fecha: '14 SEP',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'R.C. Recreativo de Huelva',
              golesLocal: 4,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Oli', minuto: "41'", equipo: 'local', codigo: 'oliverio-jesus-alvarez-gonzalez' },
                { jugador: 'Janković', minuto: "72'", equipo: 'local', codigo: 'janko-jankovic' },
                { jugador: 'Maqueda', minuto: "78'", equipo: 'local', codigo: 'pablo-jose-maqueda-andres' },
                { jugador: 'Oli', minuto: "85'", equipo: 'local', codigo: 'oliverio-jesus-alvarez-gonzalez' },
              ],
            },
          ],
        },
        {
          numero: 'Treintaidosavos de Final (Ida)',
          fecha: '26 OCT',
          partidos: [
            {
              local: 'Cádiz C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Carlos', minuto: "49'", equipo: 'visitante', codigo: 'carlos-antonio-munoz-cobo' },
                { jugador: 'Oli', minuto: "74'", equipo: 'visitante', codigo: 'oliverio-jesus-alvarez-gonzalez' },
              ],
            },
          ],
        },
        {
          numero: 'Treintaidosavos de Final (Vuelta)',
          fecha: '13 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Cádiz C.F.',
              golesLocal: 4,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Oli', minuto: "15'", equipo: 'local', codigo: 'oliverio-jesus-alvarez-gonzalez' },
                { jugador: 'Maqueda', minuto: "30'", equipo: 'local', codigo: 'pablo-jose-maqueda-andres' },
                { jugador: 'Cristóbal', minuto: "72'", equipo: 'local', codigo: 'cristobal-parralo-aguilera' },
                { jugador: 'Sarriugarte', minuto: "86'", equipo: 'local', codigo: 'felix-angel-sarriugarte-montoya' },
              ],
            },
          ],
        },
        {
          numero: 'Dieciseisavos de Final (Ida)',
          fecha: '8 DIC',
          partidos: [
            {
              local: 'C.D. Toledo',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Parada', minuto: "23'", equipo: 'local' },
                { jugador: 'Oli', minuto: "66'", equipo: 'visitante', codigo: 'oliverio-jesus-alvarez-gonzalez' },
              ],
            },
          ],
        },
        {
          numero: 'Dieciseisavos de Final (Vuelta)',
          fecha: '15 DIC',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Toledo',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Marina', minuto: "35'", equipo: 'visitante' },
                { jugador: 'Jokanović', minuto: "37'", equipo: 'local', codigo: 'slavisa-jokanovic-jankovic' },
                { jugador: 'Jokanović', minuto: "90'", equipo: 'local', codigo: 'slavisa-jokanovic-jankovic' },
              ],
            },
          ],
        },
        {
          numero: 'Octavos de Final (Ida)',
          fecha: '5 ENE',
          partidos: [
            {
              local: 'R.C. Deportivo de La Coruña',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 3,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Armando', minuto: "24'", equipo: 'visitante', codigo: 'armando-alvarez-alvarez' },
                { jugador: 'Jokanović', minuto: "30'", equipo: 'visitante', codigo: 'slavisa-jokanovic-jankovic' },
                { jugador: 'Rivas', minuto: "41'", equipo: 'visitante', codigo: 'antonio-rivas-martinez' },
                { jugador: 'Donato', minuto: "91'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 'Octavos de Final (Vuelta)',
          fecha: '12 ENE',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'R.C. Deportivo de La Coruña',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Pedro Riesco', minuto: "42'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 'Cuartos de Final (Ida)',
          fecha: '27 ENE',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'R.C. Celta de Vigo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Janković', minuto: "29'", equipo: 'local', codigo: 'janko-jankovic' },
              ],
            },
          ],
        },
        {
          numero: 'Cuartos de Final (Vuelta)',
          fecha: '2 FEB',
          partidos: [
            {
              local: 'R.C. Celta de Vigo',
              visitante: 'Real Oviedo',
              golesLocal: 5,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Salillas', minuto: "1'", equipo: 'local' },
                { jugador: 'Salva', minuto: "46'", equipo: 'local' },
                { jugador: 'Ratković', minuto: "55'", equipo: 'local' },
                { jugador: 'Gudelj', minuto: "78'", equipo: 'local' },
                { jugador: 'Carlos Pérez', minuto: "88'", equipo: 'local' },
              ],
            },
          ],
        },
      ],
    },
    '1992-93': {
      jornadas: [
        {
          numero: 'Tercera Ronda (Ida)',
          fecha: '1 OCT',
          partidos: [
            {
              local: 'Real Murcia',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 3,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Lăcătuș', minuto: "31'", equipo: 'visitante', codigo: 'marius-mihai-lacatus', tipo: 'penalti' },
                { jugador: 'Pirri', minuto: "60'", equipo: 'visitante', codigo: 'francisco-javier-mori-cuesta' },
                { jugador: 'Lăcătuș', minuto: "80'", equipo: 'visitante', codigo: 'marius-mihai-lacatus' },
              ],
            },
          ],
        },
        {
          numero: 'Tercera Ronda (Vuelta)',
          fecha: '22 OCT',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Murcia',
              golesLocal: 0,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Juanito', minuto: "65'", equipo: 'visitante', tipo: 'penalti' },
                { jugador: 'Córcoles', minuto: "90'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 'Treintaidosavos de Final (Ida)',
          fecha: '2 DIC',
          partidos: [
            {
              local: 'Racing de Santander',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 5,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Pirri', minuto: "20'", equipo: 'visitante', codigo: 'francisco-javier-mori-cuesta' },
                { jugador: 'Rivas', minuto: "29'", equipo: 'visitante', codigo: 'antonio-rivas-martinez' },
                { jugador: 'Gračan', minuto: "62'", equipo: 'visitante', codigo: 'nenad-gracan-stanisic' },
                { jugador: 'Armando', minuto: "74'", equipo: 'visitante', codigo: 'armando-alvarez-alvarez' },
                { jugador: 'Chili', minuto: "88'", equipo: 'local' },
                { jugador: 'Viñals', minuto: "91'", equipo: 'visitante', codigo: 'jordi-vinals-martori' },
              ],
            },
          ],
        },
        {
          numero: 'Treintaidosavos de Final (Vuelta)',
          fecha: '30 DIC',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Racing de Santander',
              golesLocal: 3,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Manel', minuto: "20'", equipo: 'local', codigo: 'jose-manuel-menendez-erimia' },
                { jugador: 'Sarriugarte', minuto: "42'", equipo: 'local', codigo: 'felix-angel-sarriugarte-montoya' },
                { jugador: 'Geli', minuto: "59'", equipo: 'visitante' },
                { jugador: 'Oli', minuto: "73'", equipo: 'local', codigo: 'oliverio-jesus-alvarez-gonzalez' },
                { jugador: 'Julián', minuto: "90'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 'Dieciseisavos de Final (Ida)',
          fecha: '13 ENE',
          partidos: [
            {
              local: 'Real Betis',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Lăcătuș', minuto: "9'", equipo: 'visitante', codigo: 'marius-mihai-lacatus' },
                { jugador: 'Cuéllar', minuto: "23'", equipo: 'local' },
                { jugador: 'Cuéllar', minuto: "52'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 'Dieciseisavos de Final (Vuelta)',
          fecha: '20 ENE',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Betis',
              golesLocal: 5,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Janković', minuto: "25'", equipo: 'local', codigo: 'janko-jankovic' },
                { jugador: 'Carlos', minuto: "59'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo' },
                { jugador: 'Lăcătuș', minuto: "86'", equipo: 'local', codigo: 'marius-mihai-lacatus' },
                { jugador: 'Paco', minuto: "88'", equipo: 'local', codigo: 'francisco-fernandez-gomez' },
                { jugador: 'Carlos', minuto: "92'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo' },
              ],
            },
          ],
        },
        {
          numero: 'Octavos de Final (Ida)',
          fecha: '3 FEB',
          partidos: [
            {
              local: 'C.F. Extremadura',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Janković', minuto: "27'", equipo: 'visitante', codigo: 'janko-jankovic' },
                { jugador: 'Carlos', minuto: "85'", equipo: 'visitante', codigo: 'carlos-antonio-munoz-cobo' },
              ],
            },
          ],
        },
        {
          numero: 'Octavos de Final (Vuelta)',
          fecha: '17 FEB',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.F. Extremadura',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Viñals', minuto: "18'", equipo: 'local', codigo: 'jordi-vinals-martori' },
                { jugador: 'Carlos', minuto: "64'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo' },
                { jugador: 'Manuel', minuto: "80'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 'Cuartos de Final (Ida)',
          fecha: '24 MAR',
          partidos: [
            {
              local: 'Real Zaragoza',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Armando', minuto: "34'", equipo: 'visitante', codigo: 'armando-alvarez-alvarez' },
                { jugador: 'Seba', minuto: "50'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 'Cuartos de Final (Vuelta)',
          fecha: '14 ABR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Zaragoza',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Carlos', minuto: "37'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo' },
                { jugador: 'Darío Franco', minuto: "46'", equipo: 'visitante' },
                { jugador: 'Gay', minuto: "58'", equipo: 'visitante' },
              ],
            },
          ],
        },
      ],
    },
    '1991-92': {
      jornadas: [
        {
          numero: 'Octavos de Final (Ida)',
          fecha: '8 ENE',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Club Atlético de Madrid',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Sarriugarte', minuto: "16'", equipo: 'local', codigo: 'felix-angel-sarriugarte-montoya' },
              ],
            },
          ],
        },
        {
          numero: 'Octavos de Final (Vuelta)',
          fecha: '22 ENE',
          partidos: [
            {
              local: 'Club Atlético de Madrid',
              visitante: 'Real Oviedo',
              golesLocal: 5,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Futre', minuto: "13'", equipo: 'local' },
                { jugador: 'Toni Muñoz', minuto: "33'", equipo: 'local' },
                { jugador: 'Moya', minuto: "40'", equipo: 'local' },
                { jugador: 'Manolo', minuto: "57'", equipo: 'local' },
                { jugador: 'Futre', minuto: "78'", equipo: 'local' },
              ],
            },
          ],
        },
      ],
    },
    '1990-91': {
      jornadas: [
        {
          numero: 'Tercera Ronda (Ida)',
          fecha: '8 NOV',
          partidos: [
            {
              local: 'Barakaldo C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 4,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Janković', minuto: "9'", equipo: 'visitante', codigo: 'janko-jankovic' },
                { jugador: 'Fermín', minuto: "42'", equipo: 'visitante', codigo: 'fermin-oscar-alvarez-alvarez' },
                { jugador: 'Sarriugarte', minuto: "65'", equipo: 'visitante', codigo: 'felix-angel-sarriugarte-montoya' },
                { jugador: 'Sarriugarte', minuto: "72'", equipo: 'visitante', codigo: 'felix-angel-sarriugarte-montoya' },
              ],
            },
          ],
        },
        {
          numero: 'Tercera Ronda (Vuelta)',
          fecha: '21 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Barakaldo C.F.',
              golesLocal: 3,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Fermín', minuto: "36'", equipo: 'local', codigo: 'fermin-oscar-alvarez-alvarez' },
                { jugador: 'José', minuto: "71'", equipo: 'local', codigo: 'jose-manuel-alvarez-fernandez' },
                { jugador: 'José', minuto: "80'", equipo: 'local', codigo: 'jose-manuel-alvarez-fernandez' },
              ],
            },
          ],
        },
        {
          numero: 'Treintaidosavos de Final (Ida)',
          fecha: '13 DIC',
          partidos: [
            {
              local: 'Real Ávila',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Paco', minuto: "73'", equipo: 'visitante', codigo: 'francisco-fernandez-gomez' },
                { jugador: 'Paco', minuto: "80'", equipo: 'visitante', codigo: 'francisco-fernandez-gomez' },
                { jugador: 'Álvarez', minuto: "85'", equipo: 'local', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 'Treintaidosavos de Final (Vuelta)',
          fecha: '2 ENE',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Ávila',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [],
            },
          ],
        },
        {
          numero: 'Dieciseisavos de Final (Ida)',
          fecha: '9 ENE',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'R.C.D. Mallorca',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Fermín', minuto: "59'", equipo: 'local', codigo: 'fermin-oscar-alvarez-alvarez' },
                { jugador: 'Hassan Nader', minuto: "90'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 'Dieciseisavos de Final (Vuelta)',
          fecha: '23 ENE',
          partidos: [
            {
              local: 'R.C.D. Mallorca',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Hassan Nader', minuto: "83'", equipo: 'local' },
                { jugador: 'Vulić', minuto: "89'", equipo: 'local', tipo: 'penalti' },
              ],
            },
          ],
        },
      ],
    },
    '1989-90': {
      jornadas: [
        {
          numero: 'Treintaidosavos de Final (Ida)',
          fecha: '6 SEP',
          partidos: [
            {
              local: 'Castilla C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Sarriugarte', minuto: "22'", equipo: 'visitante', codigo: 'felix-angel-sarriugarte-montoya' },
                { jugador: 'Aguilà', minuto: "73'", equipo: 'local' },
                { jugador: 'Felipe Herrero', minuto: "77'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 'Treintaidosavos de Final (Vuelta)',
          fecha: '21 SEP',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Castilla C.F.',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Sarriugarte', minuto: "36'", equipo: 'local', codigo: 'felix-angel-sarriugarte-montoya' },
                { jugador: 'Sarriugarte', minuto: "74'", equipo: 'local', codigo: 'felix-angel-sarriugarte-montoya' },
              ],
            },
          ],
        },
        {
          numero: 'Dieciseisavos de Final (Ida)',
          fecha: '4 OCT',
          partidos: [
            {
              local: 'R.C. Recreativo de Huelva',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Alzugaray', minuto: "55'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 'Dieciseisavos de Final (Vuelta)',
          fecha: '25 OCT',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'R.C. Recreativo de Huelva',
              golesLocal: 4,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Hicks', minuto: "23'", equipo: 'local', codigo: 'ramon-angel-maria-hicks-caceres' },
                { jugador: 'Hicks', minuto: "39'", equipo: 'local', codigo: 'ramon-angel-maria-hicks-caceres' },
                { jugador: 'Luzardo', minuto: "55'", equipo: 'visitante' },
                { jugador: 'Zúñiga', minuto: "58'", equipo: 'local', codigo: 'jose-miguel-zuniga-martiarena' },
                { jugador: 'Hicks', minuto: "66'", equipo: 'local', codigo: 'ramon-angel-maria-hicks-caceres' },
              ],
            },
          ],
        },
        {
          numero: 'Octavos de Final (Ida)',
          fecha: '8 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Zaragoza',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Juanito', minuto: "22'", equipo: 'visitante', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 'Octavos de Final (Vuelta)',
          fecha: '29 NOV',
          partidos: [
            {
              local: 'Real Zaragoza',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Zúñiga', minuto: "3'", equipo: 'local', codigo: 'jose-miguel-zuniga-martiarena', tipo: 'propia' },
                { jugador: 'Hicks', minuto: "75'", equipo: 'visitante', codigo: 'ramon-angel-maria-hicks-caceres' },
              ],
            },
          ],
        },
      ],
    },
    '1988-89': {
      jornadas: [
        {
          numero: 'Primera Ronda (Ida)',
          fecha: '28 AGO',
          partidos: [
            {
              local: 'Real Avilés Industrial C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Berto', minuto: "31'", equipo: 'visitante', codigo: 'alberto-martinez-diaz', tipo: 'penalti' },
                { jugador: 'Bango', minuto: "46'", equipo: 'visitante', codigo: 'ricardo-gonzalez-bango' },
                { jugador: 'Miguel Soro', minuto: "59'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 'Primera Ronda (Vuelta)',
          fecha: '7 SEP',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Avilés Industrial C.F.',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Bango', minuto: "52'", equipo: 'local', codigo: 'ricardo-gonzalez-bango' },
              ],
            },
          ],
        },
        {
          numero: 'Segunda Ronda (Ida)',
          fecha: '28 SEP',
          partidos: [
            {
              local: 'U.P. de Langreo',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 4,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Hevia', minuto: "2'", equipo: 'visitante', codigo: 'jesus-hevia-alvarez' },
                { jugador: 'De La Torre', minuto: "50'", equipo: 'visitante', codigo: 'jose-manuel-de-la-torre-menchaca' },
                { jugador: 'De La Torre', minuto: "59'", equipo: 'visitante', codigo: 'jose-manuel-de-la-torre-menchaca' },
                { jugador: 'Gorriarán', minuto: "68'", equipo: 'visitante', codigo: 'antonio-gorriaran-laza' },
              ],
            },
          ],
        },
        {
          numero: 'Segunda Ronda (Vuelta)',
          fecha: '19 OCT',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'U.P. de Langreo',
              golesLocal: 4,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Juliá', minuto: "19'", equipo: 'local', codigo: 'francisco-javier-julia-fontane' },
                { jugador: 'Hevia', minuto: "60'", equipo: 'local', codigo: 'jesus-hevia-alvarez' },
                { jugador: 'López López', minuto: "65'", equipo: 'local', codigo: 'francisco-lopez-lopez' },
                { jugador: 'Hevia', minuto: "81'", equipo: 'local', codigo: 'jesus-hevia-alvarez' },
              ],
            },
          ],
        },
        {
          numero: 'Treintaidosavos de Final (Ida)',
          fecha: '2 NOV',
          partidos: [
            {
              local: 'C.E. Sabadell',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Andrés Fernández', minuto: "72'", equipo: 'local' },
                { jugador: 'Alcelay', minuto: "74'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 'Treintaidosavos de Final (Vuelta)',
          fecha: '8 DIC',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.E. Sabadell',
              golesLocal: 2,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Barbarà', minuto: "23'", equipo: 'visitante' },
                { jugador: 'De La Torre', minuto: "30'", equipo: 'local', codigo: 'jose-manuel-de-la-torre-menchaca' },
                { jugador: 'Andrés Fernández', minuto: "49'", equipo: 'visitante' },
                { jugador: 'Bango', minuto: "63'", equipo: 'local', codigo: 'ricardo-gonzalez-bango' },
              ],
            },
          ],
        },
      ],
    },
    '1987-88': {
      jornadas: [
        {
          numero: 'Tercera Ronda (Ida)',
          fecha: '7 OCT',
          partidos: [
            {
              local: 'S.D. Eibar',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Juliá', minuto: "58'", equipo: 'visitante', codigo: 'francisco-javier-julia-fontane' },
                { jugador: 'Eguiguren', minuto: "91'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 'Tercera Ronda (Vuelta)',
          fecha: '20 OCT',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'S.D. Eibar',
              golesLocal: 5,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Hicks', minuto: "15'", equipo: 'local', codigo: 'ramon-angel-maria-hicks-caceres' },
                { jugador: 'Carlos', minuto: "24'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo' },
                { jugador: 'Tocornal', minuto: "30'", equipo: 'local', codigo: 'fernando-tocornal-linares' },
                { jugador: 'Carlos', minuto: "40'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo' },
                { jugador: 'Hicks', minuto: "56'", equipo: 'local', codigo: 'ramon-angel-maria-hicks-caceres' },
              ],
            },
          ],
        },
        {
          numero: 'Treintaidosavos de Final (Ida)',
          fecha: '27 OCT',
          partidos: [
            {
              local: 'Linares C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Toledano', minuto: "34'", equipo: 'local' },
                { jugador: 'Thompson', minuto: "92'", equipo: 'visitante', codigo: 'keith-anthony-thompson-oconer' },
              ],
            },
          ],
        },
        {
          numero: 'Treintaidosavos de Final (Vuelta)',
          fecha: '3 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Linares C.F.',
              golesLocal: 2,
              golesVisitante: 2,
              estado: 'finalizado',
              prorroga: true,
              penaltisLocal: 1,
              penaltisVisitante: 3,
              goleadores: [
                { jugador: 'Elcacho', minuto: "10'", equipo: 'local', codigo: 'luis-elcacho-roda' },
                { jugador: 'Carles', minuto: "75'", equipo: 'visitante' },
                { jugador: 'Juanma', minuto: "98'", equipo: 'visitante' },
                { jugador: 'Carlos', minuto: "100'", equipo: 'local', codigo: 'carlos-antonio-munoz-cobo' },
              ],
            },
          ],
        },
      ],
    },
    '1986-87': {
      jornadas: [
        {
          numero: 'Primera Ronda',
          fecha: '17 SEP',
          partidos: [
            {
              local: 'Caudal Deportivo',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Joaquín', minuto: "13'", equipo: 'visitante', codigo: 'joaquin-alonso-vazquez' },
              ],
            },
          ],
        },
        {
          numero: 'Segunda Ronda',
          fecha: '1 OCT',
          partidos: [
            {
              local: 'Rayo Cantabria',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              prorroga: true,
              goleadores: [
                { jugador: 'Gorriarán', minuto: "102'", equipo: 'visitante', codigo: 'antonio-gorriaran-laza' },
              ],
            },
          ],
        },
        {
          numero: 'Treintaidosavos de Final',
          fecha: '22 OCT',
          partidos: [
            {
              local: 'U.D. Las Palmas Atlético',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Pedro Pablo', minuto: "55'", equipo: 'local' },
              ],
            },
          ],
        },
      ],
    },
    '1985-86': {
      jornadas: [
        {
          numero: 'Primera Ronda (Ida)',
          fecha: '18 SEP',
          partidos: [
            {
              local: 'Sporting de Gijón Atlético',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 5,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Tomás', minuto: "23'", equipo: 'visitante', codigo: 'tomas-gonzalez-rivera' },
                { jugador: 'Miguel', minuto: "42'", equipo: 'visitante', tipo: 'propia' },
                { jugador: 'Tomás', minuto: "50'", equipo: 'visitante', codigo: 'tomas-gonzalez-rivera' },
                { jugador: 'García Barrero', minuto: "55'", equipo: 'visitante', codigo: 'santiago-garcia-barrero' },
                { jugador: 'García Barrero', minuto: "64'", equipo: 'visitante', codigo: 'santiago-garcia-barrero' },
              ],
            },
          ],
        },
        {
          numero: 'Primera Ronda (Vuelta)',
          fecha: '26 SEP',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Sporting de Gijón Atlético',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Joaquín', minuto: "46'", equipo: 'local', codigo: 'joaquin-alonso-vazquez' },
                { jugador: 'Joaquín', minuto: "87'", equipo: 'local', codigo: 'joaquin-alonso-vazquez' },
                { jugador: 'Parajón', minuto: "90'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 'Segunda Ronda (Ida)',
          fecha: '23 OCT',
          partidos: [
            {
              local: 'U.P. de Langreo',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Joaquín', minuto: "7'", equipo: 'visitante', codigo: 'joaquin-alonso-vazquez' },
                { jugador: 'Juan Carlos', minuto: "53'", equipo: 'local' },
                { jugador: 'Leiva', minuto: "86'", equipo: 'visitante', codigo: 'antonio-leiva-galisteo' },
              ],
            },
          ],
        },
        {
          numero: 'Segunda Ronda (Vuelta)',
          fecha: '6 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'U.P. de Langreo',
              golesLocal: 4,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Blanco', minuto: "33'", equipo: 'local', codigo: 'vicente-blanco-brazales' },
                { jugador: 'Muñoz', minuto: "47'", equipo: 'local', codigo: 'fernando-munoz-rodriguez' },
                { jugador: 'García Barrero', minuto: "82'", equipo: 'local', codigo: 'santiago-garcia-barrero' },
                { jugador: 'Hevia', minuto: "85'", equipo: 'local', codigo: 'jesus-hevia-alvarez' },
              ],
            },
          ],
        },
        {
          numero: 'Treintaidosavos de Final (Ida)',
          fecha: '13 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Sociedad',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Herrera', minuto: "15'", equipo: 'local', codigo: 'juan-carlos-lopez-perez' },
                { jugador: 'Blanco', minuto: "84'", equipo: 'local', codigo: 'vicente-blanco-brazales' },
                { jugador: 'Loren', minuto: "87'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 'Treintaidosavos de Final (Vuelta)',
          fecha: '27 NOV',
          partidos: [
            {
              local: 'Real Sociedad',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Gajate', minuto: "9'", equipo: 'local' },
                { jugador: 'Satrústegui', minuto: "21'", equipo: 'local' },
                { jugador: 'García Barrero', minuto: "81'", equipo: 'visitante', codigo: 'santiago-garcia-barrero' },
                { jugador: 'García Barrero', minuto: "88'", equipo: 'visitante', codigo: 'santiago-garcia-barrero' },
              ],
            },
          ],
        },
        {
          numero: 'Dieciseisavos de Final (Ida)',
          fecha: '11 DIC',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'R.C.D. Espanyol',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Tomás', minuto: "29'", equipo: 'local', codigo: 'tomas-gonzalez-rivera' },
                { jugador: 'Ramírez', minuto: "40'", equipo: 'local', codigo: 'andres-ramirez-gandullo' },
              ],
            },
          ],
        },
        {
          numero: 'Dieciseisavos de Final (Vuelta)',
          fecha: '8 ENE',
          partidos: [
            {
              local: 'R.C.D. Espanyol',
              visitante: 'Real Oviedo',
              golesLocal: 3,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Blanco', minuto: "60'", equipo: 'visitante', codigo: 'vicente-blanco-brazales' },
                { jugador: 'Tomás', minuto: "65'", equipo: 'visitante', codigo: 'tomas-gonzalez-rivera' },
                { jugador: 'Giménez', minuto: "74'", equipo: 'local' },
                { jugador: 'García Pitarch', minuto: "80'", equipo: 'local' },
                { jugador: 'García Pitarch', minuto: "89'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 'Octavos de Final (Ida)',
          fecha: '15 ENE',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'R.C. Celta de Vigo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'García Barrero', minuto: "25'", equipo: 'local', codigo: 'santiago-garcia-barrero' },
              ],
            },
          ],
        },
        {
          numero: 'Octavos de Final (Vuelta)',
          fecha: '5 FEB',
          partidos: [
            {
              local: 'R.C. Celta de Vigo',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              prorroga: true,
              penaltisLocal: 4,
              penaltisVisitante: 1,
              goleadores: [
                { jugador: 'Maraver', minuto: "82'", equipo: 'local' },
              ],
            },
          ],
        },
      ],
    },
    '1984-85': {
      jornadas: [
        {
          numero: 'Primera Ronda (Ida)',
          fecha: '27 SEP',
          partidos: [
            {
              local: 'Deportivo Turón',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Blanco', minuto: "72'", equipo: 'visitante', codigo: 'vicente-blanco-brazales' },
              ],
            },
          ],
        },
        {
          numero: 'Primera Ronda (Vuelta)',
          fecha: '3 OCT',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Deportivo Turón',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Chus', minuto: "51'", equipo: 'visitante' },
                { jugador: 'Cárdeno', minuto: "73'", equipo: 'local', codigo: 'jose-luis-garcia-cardeno' },
              ],
            },
          ],
        },
        {
          numero: 'Segunda Ronda (Ida)',
          fecha: '8 NOV',
          partidos: [
            {
              local: 'Caudal Deportivo',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [],
            },
          ],
        },
        {
          numero: 'Segunda Ronda (Vuelta)',
          fecha: '28 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Caudal Deportivo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'García Barrero', minuto: "65'", equipo: 'local', codigo: 'santiago-garcia-barrero' },
              ],
            },
          ],
        },
        {
          numero: 'Treintaidosavos de Final (Ida)',
          fecha: '12 DIC',
          partidos: [
            {
              local: 'C.D. Badajoz',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Loli', minuto: "31'", equipo: 'local' },
                { jugador: 'Lope Acosta', minuto: "51'", equipo: 'visitante', codigo: 'cristobal-lope-acosta-lorenzo' },
              ],
            },
          ],
        },
        {
          numero: 'Treintaidosavos de Final (Vuelta)',
          fecha: '9 ENE',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Badajoz',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'García Barrero', minuto: "58'", equipo: 'local', codigo: 'santiago-garcia-barrero' },
              ],
            },
          ],
        },
        {
          numero: 'Dieciseisavos de Final (Ida)',
          fecha: '30 ENE',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Betis',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Suárez', minuto: "9'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 'Dieciseisavos de Final (Vuelta)',
          fecha: '6 FEB',
          partidos: [
            {
              local: 'Real Betis',
              visitante: 'Real Oviedo',
              golesLocal: 3,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Prados', minuto: "30'", equipo: 'visitante', codigo: 'jose-luis-prados-ramirez' },
                { jugador: 'Paco', minuto: "41'", equipo: 'local' },
                { jugador: 'Romo', minuto: "47'", equipo: 'local' },
                { jugador: 'Parra', minuto: "53'", equipo: 'local' },
              ],
            },
          ],
        },
      ],
    },
    '1983-84': {
      jornadas: [
        {
          numero: 'Primera Ronda (Ida)',
          fecha: '14 SEP',
          partidos: [
            {
              local: 'Real Avilés Industrial C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Rivas', minuto: "23'", equipo: 'visitante', codigo: 'jose-luis-fontan-rivas' },
                { jugador: 'Braojos', minuto: "87'", equipo: 'visitante', codigo: 'pedro-pablo-braojos-de-santiago' },
              ],
            },
          ],
        },
        {
          numero: 'Primera Ronda (Vuelta)',
          fecha: '28 SEP',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Avilés Industrial C.F.',
              golesLocal: 3,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Rivas', minuto: "4'", equipo: 'local', codigo: 'jose-luis-fontan-rivas' },
                { jugador: 'Boro', minuto: "32'", equipo: 'local', codigo: 'salvador-alegre-mena', tipo: 'penalti' },
                { jugador: 'Juanma', minuto: "34'", equipo: 'visitante' },
                { jugador: 'Rivas', minuto: "70'", equipo: 'local', codigo: 'jose-luis-fontan-rivas' },
              ],
            },
          ],
        },
        {
          numero: 'Segunda Ronda (Ida)',
          fecha: '12 OCT',
          partidos: [
            {
              local: 'C.D. Lugo',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Edrosa', minuto: "12'", equipo: 'local' },
                { jugador: 'Cárdeno', minuto: "20'", equipo: 'visitante', codigo: 'jose-luis-garcia-cardeno' },
              ],
            },
          ],
        },
        {
          numero: 'Segunda Ronda (Vuelta)',
          fecha: '19 OCT',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Lugo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              prorroga: true,
              goleadores: [
                { jugador: 'Boro', minuto: "109'", equipo: 'local', codigo: 'salvador-alegre-mena' },
              ],
            },
          ],
        },
        {
          numero: 'Treintaidosavos de Final (Ida)',
          fecha: '1 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Madrid',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Pineda', minuto: "20'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 'Treintaidosavos de Final (Vuelta)',
          fecha: '23 NOV',
          partidos: [
            {
              local: 'Real Madrid',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Ángel', minuto: "79'", equipo: 'local' },
                { jugador: 'Santillana', minuto: "80'", equipo: 'local' },
              ],
            },
          ],
        },
      ],
    },
  },
  'copa-de-la-liga': {
    '1985-86': {
      jornadas: [
        {
          numero: 'Dieciseisavos de Final (Ida)',
          fecha: '1 MAY',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Racing de Santander',
              golesLocal: 3,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Blanco', minuto: "30'", equipo: 'local', codigo: 'vicente-blanco-brazales', tipo: 'penalti' },
                { jugador: 'García Barrero', minuto: "34'", equipo: 'local', codigo: 'santiago-garcia-barrero' },
                { jugador: 'Ramírez', minuto: "56'", equipo: 'local', codigo: 'andres-ramirez-gandullo' },
              ],
            },
          ],
        },
        {
          numero: 'Dieciseisavos de Final (Vuelta)',
          fecha: '8 MAY',
          partidos: [
            {
              local: 'Racing de Santander',
              visitante: 'Real Oviedo',
              golesLocal: 3,
              golesVisitante: 0,
              estado: 'finalizado',
              prorroga: true,
              penaltisLocal: 3,
              penaltisVisitante: 4,
              goleadores: [
                { jugador: 'Arrien', minuto: "4'", equipo: 'local' },
                { jugador: 'Sañudo', minuto: "41'", equipo: 'local' },
                { jugador: 'Campbell', minuto: "64'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 'Octavos de Final (Ida)',
          fecha: '14 MAY',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Sociedad',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Leiva', minuto: "40'", equipo: 'local', codigo: 'antonio-leiva-galisteo' },
                { jugador: 'Begiristain', minuto: "60'", equipo: 'visitante' },
                { jugador: 'Joaquín', minuto: "81'", equipo: 'local', codigo: 'joaquin-alonso-vazquez' },
              ],
            },
          ],
        },
        {
          numero: 'Octavos de Final (Vuelta)',
          fecha: '21 MAY',
          partidos: [
            {
              local: 'Real Sociedad',
              visitante: 'Real Oviedo',
              golesLocal: 4,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Uralde', minuto: "8'", equipo: 'local' },
                { jugador: 'Loren', minuto: "12'", equipo: 'local' },
                { jugador: 'Uralde', minuto: "57'", equipo: 'local' },
                { jugador: 'Uralde', minuto: "86'", equipo: 'local' },
              ],
            },
          ],
        },
      ],
    },
  },
  'copa-de-la-liga-segunda': {
    '1984-85': {
      jornadas: [
        {
          numero: 'Dieciseisavos de Final (Ida)',
          fecha: '1 MAY',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'U.D. Salamanca',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Blanco', minuto: "70'", equipo: 'local', codigo: 'vicente-blanco-brazales', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 'Dieciseisavos de Final (Vuelta)',
          fecha: '21 MAY',
          partidos: [
            {
              local: 'U.D. Salamanca',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 3,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'García Barrero', minuto: "17'", equipo: 'visitante', codigo: 'santiago-garcia-barrero' },
                { jugador: 'Berto', minuto: "28'", equipo: 'visitante', codigo: 'alberto-martinez-diaz' },
                { jugador: 'Berto', minuto: "32'", equipo: 'visitante', codigo: 'alberto-martinez-diaz' },
                { jugador: 'Cabrero', minuto: "62'", equipo: 'local' },
                { jugador: 'Cabrero', minuto: "85'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 'Octavos de Final (Ida)',
          fecha: '25 MAY',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Bilbao Athletic',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Herrera', minuto: "58'", equipo: 'local', codigo: 'juan-carlos-lopez-perez' },
                { jugador: 'Herrera', minuto: "81'", equipo: 'local', codigo: 'juan-carlos-lopez-perez' },
              ],
            },
          ],
        },
        {
          numero: 'Octavos de Final (Vuelta)',
          fecha: '30 MAY',
          partidos: [
            {
              local: 'Bilbao Athletic',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Sarriugarte', minuto: "16'", equipo: 'local' },
                { jugador: 'García Barrero', minuto: "29'", equipo: 'visitante', codigo: 'santiago-garcia-barrero' },
                { jugador: 'Hevia', minuto: "39'", equipo: 'visitante', codigo: 'jesus-hevia-alvarez' },
              ],
            },
          ],
        },
        {
          numero: 'Cuartos de Final (Ida)',
          fecha: '5 JUN',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.F. Lorca Deportiva',
              golesLocal: 7,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Herrera', minuto: "6'", equipo: 'local', codigo: 'juan-carlos-lopez-perez', tipo: 'penalti' },
                { jugador: 'Herrera', minuto: "23'", equipo: 'local', codigo: 'juan-carlos-lopez-perez' },
                { jugador: 'Juanito', minuto: "43'", equipo: 'local', codigo: 'juan-antonio-felipe-gallego' },
                { jugador: 'Hevia', minuto: "44'", equipo: 'local', codigo: 'jesus-hevia-alvarez' },
                { jugador: 'Berto', minuto: "53'", equipo: 'local', codigo: 'alberto-martinez-diaz' },
                { jugador: 'Villalustre', minuto: "59'", equipo: 'visitante', tipo: 'penalti' },
                { jugador: 'Herrera', minuto: "61'", equipo: 'local', codigo: 'juan-carlos-lopez-perez' },
                { jugador: 'Herrera', minuto: "63'", equipo: 'local', codigo: 'juan-carlos-lopez-perez' },
                { jugador: 'Bautista', minuto: "80'", equipo: 'visitante' },
              ],
            },
          ],
        },
        {
          numero: 'Cuartos de Final (Vuelta)',
          fecha: '8 JUN',
          partidos: [
            {
              local: 'C.F. Lorca Deportiva',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 3,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Hevia', minuto: "1'", equipo: 'visitante', codigo: 'jesus-hevia-alvarez' },
                { jugador: 'Herrera', minuto: "3'", equipo: 'visitante', codigo: 'juan-carlos-lopez-perez' },
                { jugador: 'García Barrero', minuto: "9'", equipo: 'visitante', codigo: 'santiago-garcia-barrero' },
                { jugador: 'Bautista', minuto: "60'", equipo: 'local' },
                { jugador: 'Bautista', minuto: "78'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 'Semifinal (Ida)',
          fecha: '15 JUN',
          partidos: [
            {
              local: 'C.E. Sabadell',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Berto', minuto: "24'", equipo: 'visitante', codigo: 'alberto-martinez-diaz' },
                { jugador: 'Tanco', minuto: "31'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 'Semifinal (Vuelta)',
          fecha: '23 JUN',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.E. Sabadell',
              golesLocal: 3,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Hevia', minuto: "10'", equipo: 'local', codigo: 'jesus-hevia-alvarez' },
                { jugador: 'Zunzunegui', minuto: "50'", equipo: 'visitante' },
                { jugador: 'Herrera', minuto: "78'", equipo: 'local', codigo: 'juan-carlos-lopez-perez' },
                { jugador: 'Blanco', minuto: "80'", equipo: 'local', codigo: 'vicente-blanco-brazales', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 'Final (Ida)',
          fecha: '26 JUN',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Atlético Madrileño',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'García Barrero', minuto: "49'", equipo: 'local', codigo: 'santiago-garcia-barrero' },
              ],
            },
          ],
        },
        {
          numero: 'Final (Vuelta)',
          fecha: '30 JUN',
          partidos: [
            {
              local: 'Atlético Madrileño',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'García Barrero', minuto: "41'", equipo: 'visitante', codigo: 'santiago-garcia-barrero' },
                { jugador: 'Antelo', minuto: "50'", equipo: 'local' },
              ],
            },
          ],
        },
      ],
    },
    '1983-84': {
      jornadas: [
        {
          numero: 'Dieciseisavos de Final (Ida)',
          fecha: '15 MAY',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Palencia C.F.',
              golesLocal: 6,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Boro', minuto: "15'", equipo: 'local', codigo: 'salvador-alegre-mena' },
                { jugador: 'Villacreces', minuto: "25'", equipo: 'local', codigo: 'jose-villacreces-lopez' },
                { jugador: 'Boro', minuto: "70'", equipo: 'local', codigo: 'salvador-alegre-mena' },
                { jugador: 'Joaquín', minuto: "75'", equipo: 'local', codigo: 'joaquin-alonso-vazquez' },
                { jugador: 'Lonardi', minuto: "84'", equipo: 'local', codigo: 'daniel-lujan-lonardi-tarquini' },
                { jugador: 'Boro', minuto: "88'", equipo: 'local', codigo: 'salvador-alegre-mena' },
              ],
            },
          ],
        },
        {
          numero: 'Dieciseisavos de Final (Vuelta)',
          fecha: '23 MAY',
          partidos: [
            {
              local: 'Palencia C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Ruisánchez', minuto: "85'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 'Octavos de Final (Ida)',
          fecha: '3 JUN',
          partidos: [
            {
              local: 'Bilbao Athletic',
              visitante: 'Real Oviedo',
              golesLocal: 3,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Arteaga', minuto: "27'", equipo: 'local' },
                { jugador: 'Sarriugarte', minuto: "54'", equipo: 'local' },
                { jugador: 'Boro', minuto: "60'", equipo: 'visitante', codigo: 'salvador-alegre-mena' },
                { jugador: 'Rementería', minuto: "71'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 'Octavos de Final (Vuelta)',
          fecha: '6 JUN',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Bilbao Athletic',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Kortajarena', minuto: "73'", equipo: 'visitante' },
              ],
            },
          ],
        },
      ],
    },
  },
  'copa-uefa': {
    '1991-92': {
      jornadas: [
        {
          numero: 'Primera Ronda (Ida)',
          fecha: '19 SEP',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Genoa C.F.C.',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Bango', minuto: "41'", equipo: 'local', codigo: 'ricardo-gonzalez-bango' },
              ],
            },
          ],
        },
        {
          numero: 'Primera Ronda (Vuelta)',
          fecha: '3 OCT',
          partidos: [
            {
              local: 'Genoa C.F.C.',
              visitante: 'Real Oviedo',
              golesLocal: 3,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Skuhravý', minuto: "20'", equipo: 'local' },
                { jugador: 'Carlos', minuto: "38'", equipo: 'visitante', codigo: 'carlos-antonio-munoz-cobo' },
                { jugador: 'Caricola', minuto: "74'", equipo: 'local' },
                { jugador: 'Skuhravý', minuto: "89'", equipo: 'local' },
              ],
            },
          ],
        },
      ],
    },
  },
  'copa-rfef': {
    '2007-08': {
      jornadas: [
        {
          numero: 'Previa Regional',
          fecha: '5 AGO',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Ribadesella C.F.',
              golesLocal: 1,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Diego Cervero', minuto: "6'", equipo: 'local', codigo: 'diego-cervero-otero' },
              ],
            },
          ],
        },
        {
          numero: 'Previa Regional',
          fecha: '12 AGO',
          partidos: [
            {
              local: 'Real Sporting de Gijón B',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              nota: 'Dirigió al Sporting B Pernía por sanción de Pepe Acebal, expulsado en el partido de Oreyana ante el Ribadesella',
              notaEn: 'Pernía led Sporting B because Pepe Acebal was suspended after being sent off at Oreyana against Ribadesella',
              goleadores: [
                { jugador: 'Carlos Álvarez', minuto: "3'", equipo: 'local' },
                { jugador: 'Diego Cervero', minuto: "57'", equipo: 'visitante', codigo: 'diego-cervero-otero' },
                { jugador: 'Nacho Cases', minuto: "62'", equipo: 'local', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 'Previa Regional',
          fecha: '15 AGO',
          partidos: [
            {
              local: 'Ribadesella C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Jaime', minuto: "33'", equipo: 'visitante', codigo: 'jaime-alvarez-diaz' },
                { jugador: 'Chunis', minuto: "74'", equipo: 'local' },
                { jugador: 'Diego Meijide', minuto: "76'", equipo: 'visitante', codigo: 'diego-martin-meijide-blanco' },
              ],
            },
          ],
        },
        {
          numero: 'Previa Regional',
          fecha: '22 AGO',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Real Sporting de Gijón B',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Juan Luis', minuto: "22'", equipo: 'local', codigo: 'juan-luis-hevia-fernandez' },
                { jugador: 'Omar', minuto: "28'", equipo: 'visitante' },
                { jugador: 'Diego Cervero', minuto: "54'", equipo: 'local', codigo: 'diego-cervero-otero' },
              ],
            },
          ],
        },
        {
          numero: 'Semifinal (Ida)',
          fecha: '5 SEP',
          partidos: [
            {
              local: 'U.P. de Langreo',
              visitante: 'Real Oviedo',
              golesLocal: 0,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [],
            },
          ],
        },
        {
          numero: 'Semifinal (Vuelta)',
          fecha: '26 SEP',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'U.P. de Langreo',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Hugo', minuto: "19'", equipo: 'visitante' },
                { jugador: 'Jaime', minuto: "70'", equipo: 'local', codigo: 'jaime-alvarez-diaz' },
                { jugador: 'Paúl', minuto: "92'", equipo: 'visitante' },
              ],
            },
          ],
        },
      ],
    },
    '2006-07': {
      jornadas: [
        {
          numero: 'Ronda Previa (Ida)',
          fecha: '16 NOV',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Universidad de Oviedo',
              golesLocal: 3,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Rotundo', minuto: "1'", equipo: 'local', codigo: 'nicolas-ezequiel-rotundo-ferraro' },
                { jugador: 'Servando', minuto: "41'", equipo: 'local', codigo: 'servando-sanchez-barahona' },
                { jugador: 'Nacho García', minuto: "66'", equipo: 'local', codigo: 'ignacio-garcia-rodriguez' },
              ],
            },
          ],
        },
        {
          numero: 'Ronda Previa (Vuelta)',
          fecha: '22 NOV',
          partidos: [
            {
              local: 'C.D. Universidad de Oviedo',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Nacho García', minuto: "18'", equipo: 'visitante', codigo: 'ignacio-garcia-rodriguez' },
                { jugador: 'Jaime Álvarez', minuto: "58'", equipo: 'local' },
                { jugador: 'Juan Sánchez', minuto: "88'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 'Dieciseisavos de Final (Ida)',
          fecha: '6 DIC',
          partidos: [
            {
              local: 'R.C. Celta de Vigo B',
              visitante: 'Real Oviedo',
              golesLocal: 4,
              golesVisitante: 4,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Abalo', minuto: "4'", equipo: 'local' },
                { jugador: 'Quintairos', minuto: "13'", equipo: 'local' },
                { jugador: 'Servando', minuto: "18'", equipo: 'visitante', codigo: 'servando-sanchez-barahona' },
                { jugador: 'Joselu', minuto: "37'", equipo: 'local' },
                { jugador: 'Quintairos', minuto: "51'", equipo: 'local' },
                { jugador: 'Raúl Castillo', minuto: "58'", equipo: 'visitante', codigo: 'raul-castillo-rubio' },
                { jugador: 'Moisés', minuto: "80'", equipo: 'visitante', codigo: 'moises-lopez-lazo' },
                { jugador: 'Nacho Méndez', minuto: "87'", equipo: 'visitante', codigo: 'ignacio-mendez-jardon' },
              ],
            },
          ],
        },
        {
          numero: 'Dieciseisavos de Final (Vuelta)',
          fecha: '13 DIC',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'R.C. Celta de Vigo B',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Servando', minuto: "3'", equipo: 'local', codigo: 'servando-sanchez-barahona' },
                { jugador: 'Michu', minuto: "56'", equipo: 'local', codigo: 'miguel-perez-cuesta' },
              ],
            },
          ],
        },
        {
          numero: 'Octavos de Final (Ida)',
          fecha: '10 ENE',
          partidos: [
            {
              local: 'Racing de Santander B',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Moisés', minuto: "65'", equipo: 'visitante', codigo: 'moises-lopez-lazo' },
                { jugador: 'Pastor', minuto: "90'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 'Octavos de Final (Vuelta)',
          fecha: '24 ENE',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Racing de Santander B',
              golesLocal: 0,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Rubén Obregón', minuto: "55'", equipo: 'visitante' },
                { jugador: 'Platero', minuto: "87'", equipo: 'visitante' },
              ],
            },
          ],
        },
      ],
    },
    '2004-05': {
      jornadas: [
        {
          numero: 'Dieciseisavos de Final (Ida)',
          fecha: '2 DIC',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.F. Promesas Ponferrada',
              golesLocal: 2,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Benjamín', minuto: "34'", equipo: 'local', codigo: 'benjamin-rodriguez-nebreda', tipo: 'penalti' },
                { jugador: 'Darío', minuto: "49'", equipo: 'local', codigo: 'jose-dario-aliaga-ballesteros' },
                { jugador: 'De la Puente González', minuto: "59'", equipo: 'visitante' },
                { jugador: 'Alberto', minuto: "63'", equipo: 'visitante', tipo: 'penalti' },
              ],
            },
          ],
        },
        {
          numero: 'Dieciseisavos de Final (Vuelta)',
          fecha: '8 DIC',
          partidos: [
            {
              local: 'C.F. Promesas Ponferrada',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 2,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Jarero', minuto: "38'", equipo: 'local' },
                { jugador: 'Michu', minuto: "43'", equipo: 'visitante', codigo: 'miguel-perez-cuesta' },
                { jugador: 'Yeray', minuto: "62'", equipo: 'visitante', codigo: 'yeray-ortega-guarda' },
              ],
            },
          ],
        },
        {
          numero: 'Octavos de Final (Ida)',
          fecha: '6 ENE',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'S.D. Noja',
              golesLocal: 5,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Jandro', minuto: "14'", equipo: 'local', codigo: 'alejandro-martinez-diaz' },
                { jugador: 'Jon Carrera', minuto: "47'", equipo: 'local', codigo: 'jon-carrera-fernandez' },
                { jugador: 'Jon Carrera', minuto: "52'", equipo: 'local', codigo: 'jon-carrera-fernandez' },
                { jugador: 'Aldeondo', minuto: "58'", equipo: 'local', codigo: 'aitor-aldeondo-sarasa' },
                { jugador: 'Ballester', minuto: "88'", equipo: 'local', codigo: 'alberto-ballester-bernabeu' },
              ],
            },
          ],
        },
        {
          numero: 'Octavos de Final (Vuelta)',
          fecha: '19 ENE',
          partidos: [
            {
              local: 'S.D. Noja',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 3,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Juanchi González', minuto: "10'", equipo: 'visitante', codigo: 'juan-antonio-gonzalez-crespo' },
                { jugador: 'Diego Cervero', minuto: "39'", equipo: 'visitante', codigo: 'diego-cervero-otero' },
                { jugador: 'Chema Torrontegui', minuto: "62'", equipo: 'local' },
                { jugador: 'Nacho Fradejas', minuto: "79'", equipo: 'visitante', codigo: 'ignacio-fradejas-garcia' },
                { jugador: 'Chema Torrontegui', minuto: "88'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 'Cuartos de Final (Ida)',
          fecha: '2 FEB',
          partidos: [
            {
              local: 'C.D. Calahorra',
              visitante: 'Real Oviedo',
              golesLocal: 2,
              golesVisitante: 0,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Víctor Cardona', minuto: "51'", equipo: 'local' },
                { jugador: 'David Ochoa', minuto: "82'", equipo: 'local' },
              ],
            },
          ],
        },
        {
          numero: 'Cuartos de Final (Vuelta)',
          fecha: '9 FEB',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'C.D. Calahorra',
              golesLocal: 3,
              golesVisitante: 0,
              estado: 'finalizado',
              prorroga: true,
              goleadores: [
                { jugador: 'Luismi', minuto: "16'", equipo: 'local', codigo: 'luis-miguel-areda-figueirido' },
                { jugador: 'Darío', minuto: "71'", equipo: 'local', codigo: 'jose-dario-aliaga-ballesteros' },
                { jugador: 'Darío', minuto: "103'", equipo: 'local', codigo: 'jose-dario-aliaga-ballesteros' },
              ],
            },
          ],
        },
        {
          numero: 'Semifinal (Ida)',
          fecha: '23 MAR',
          partidos: [
            {
              local: 'Benidorm C.F.',
              visitante: 'Real Oviedo',
              golesLocal: 1,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Ordóñez', minuto: "13'", equipo: 'local' },
                { jugador: 'Rubén Fernández', minuto: "14'", equipo: 'visitante', codigo: 'ruben-fernandez-rodriguez' },
              ],
            },
          ],
        },
        {
          numero: 'Semifinal (Vuelta)',
          fecha: '31 MAR',
          partidos: [
            {
              local: 'Real Oviedo',
              visitante: 'Benidorm C.F.',
              golesLocal: 0,
              golesVisitante: 1,
              estado: 'finalizado',
              goleadores: [
                { jugador: 'Toño Fernández', minuto: "57'", equipo: 'visitante' },
              ],
            },
          ],
        },
      ],
    },
  },
};
