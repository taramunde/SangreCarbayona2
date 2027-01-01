/* ===================================
   DATA-EQUIPOS.JS
   Clubes que han jugado con MÁS DE UN NOMBRE a lo largo de su
   historia (cambios de denominación, prohibiciones de nombres
   extranjeros, fusiones con el mismo club detrás, etc.).

   Para qué sirve:
   - En cada partido se sigue mostrando el nombre que tenía el club
     EN ESA ÉPOCA (tal y como está escrito en los datos del partido).
   - Pero la página de historial contra ese rival
     (/partidos/rival-...html) junta todos sus partidos bajo el nombre
     ACTUAL, e indica con qué nombres se jugó y en qué temporadas.

   Cómo añadir un club:
     {
       nombre: 'Nombre actual, escrito igual que en los partidos',
       otrosNombres: ['Nombre antiguo 1', 'Nombre antiguo 2'],
     },

   - No importan mayúsculas, tildes, puntos ni espacios:
     "R.C.D. Español" y "RCD Espanol" se consideran el mismo nombre.
   - Los filiales son equipos distintos: "Real Sporting de Gijón B"
     NO se junta con el primer equipo.

   Cuando un MISMO nombre ha sido de clubes distintos según la época
   (caso Real Avilés), el otro nombre se escribe con su periodo, usando
   ids de temporada como los de los datos ('1982-83'):
       { nombre: 'Real Avilés C.F.', desde: '2012-13', hasta: '2019-20' }
   "desde" y "hasta" son opcionales (sin "desde" = desde siempre; sin
   "hasta" = hasta hoy).

   Campos opcionales del club:
   - desaparecido: true → el club ya no existe; en sus partidos no se
     pone "hoy ..." debajo del nombre.
   - nota: 'texto' → se muestra en la página de historial del rival
     (apartado "Sobre el club").
   - notaEn: 'text' → la misma nota en inglés (si no está, se ve en
     español también con la web en inglés).
   - Lo usa generador/generar-partidos.js al generar las páginas
     (`npm run generar` / `npm run subir`). No hace falta cargarlo en
     ninguna página HTML.

   Los nombres de abajo son un punto de partida: revisa que sean
   correctos y añade los que vayas necesitando según metas temporadas
   antiguas.
   =================================== */

CLUB_DATA.equiposHistoricos = [
  {
    nombre: 'Astur C.F.',
    nota: 'Entre 2003 y 2007 se llamó Oviedo Astur C.F. (Oviedo A.C.F.) y vistió de azul y blanco, con el apoyo del Ayuntamiento de Oviedo. En 2007 recuperó su nombre y colores de siempre.',
    notaEn: 'Between 2003 and 2007 it was called Oviedo Astur C.F. (Oviedo A.C.F.) and played in blue and white, backed by Oviedo City Council. In 2007 it went back to its traditional name and colours.',
    otrosNombres: [{ nombre: 'Oviedo A.C.F.', desde: '2003-04', hasta: '2006-07' }],
  },
  {
    nombre: 'Real Sporting de Gijón',
    otrosNombres: ['Real Gijón', 'Sporting de Gijón', 'Sporting Gijonés'],
  },
  {
    nombre: 'R.C.D. Espanyol',
    otrosNombres: ['R.C.D. Español', 'Real Club Deportivo Español'],
  },
  {
    nombre: 'Athletic Club',
    otrosNombres: ['Atlético de Bilbao', 'Athletic de Bilbao'],
  },
  {
    nombre: 'Club Atlético de Madrid',
    otrosNombres: ['Atlético Aviación', 'Athletic de Madrid'],
  },
  // ── Real Avilés ─────────────────────────────────────────────
  // Son DOS clubes a efectos de historial, y el nombre "Real Avilés
  // C.F." corresponde a uno u otro según la temporada:
  //  - Hasta 1982-83: el Real Avilés C.F. original (de 1903).
  //  - Desde 1983-84: el Real Avilés Industrial C.F. (constituido el
  //    10 de mayo de 1983 tras la unión con el C.D. Ensidesa), que
  //    entre 2012 y 2020 se llamó Real Avilés C.F., S.A.D.
  // Fuente: La Futbolteca.
  // Si algún día prefieres tratarlos como un único club, borra el
  // segundo bloque y quita "desde"/"hasta" del primero.
  {
    nombre: 'Real Avilés Industrial C.F.',
    nota: 'Constituido el 10 de mayo de 1983 tras la unión del Real Avilés C.F. con el C.D. Ensidesa. Entre 2012 y 2020 se llamó Real Avilés C.F., S.A.D. El club reivindica 1903 como año de fundación, el del Avilés original.',
    notaEn: 'Founded on 10 May 1983 after Real Avilés C.F. merged with C.D. Ensidesa. Between 2012 and 2020 it was called Real Avilés C.F., S.A.D. The club claims 1903, the year the original Avilés was founded, as its founding year.',
    otrosNombres: [
      { nombre: 'Real Avilés C.F.', desde: '2012-13', hasta: '2019-20' },
    ],
  },
  {
    nombre: 'Real Avilés C.F. (1903-1983)',
    desaparecido: true,
    nota: 'El Real Avilés original, fundado en 1903 (Sport Club Avilesino) y llamado Real Avilés C.F. desde 1940. En 1983 se unió al C.D. Ensidesa para formar el actual Real Avilés Industrial C.F.',
    notaEn: 'The original Real Avilés, founded in 1903 (Sport Club Avilesino) and called Real Avilés C.F. from 1940. In 1983 it merged with C.D. Ensidesa to form today\'s Real Avilés Industrial C.F.',
    otrosNombres: [
      { nombre: 'Real Avilés C.F.', hasta: '1982-83' },
      'Stadium Club Avilesino',
      'Real Stadium Club Avilesino',
    ],
  },
  {
    nombre: 'Real Madrid',
    otrosNombres: ['Madrid F.C.', 'Real Madrid C.F.'],
  },

  // ── Filiales que han cambiado de nombre ─────────────────────
  // Siguen siendo el MISMO filial (no se juntan con su primer equipo).
  {
    nombre: 'R.C. Celta Fortuna',
    nota: 'Filial del R.C. Celta de Vigo. Fue Club Turista, Celta Turista (1988-1996) y R.C. Celta de Vigo B (1996-2023); desde la temporada 2023-24 se llama Celta Fortuna, en homenaje al Real Fortuna, uno de los dos clubes que fundaron el Celta.',
    notaEn: 'R.C. Celta de Vigo reserve team. Formerly Club Turista, Celta Turista (1988-1996) and R.C. Celta de Vigo B (1996-2023); since the 2023-24 season it has been called Celta Fortuna, after Real Fortuna, one of the two clubs that founded Celta.',
    otrosNombres: ['R.C. Celta de Vigo B', 'Celta de Vigo B', 'Celta B', 'Celta Turista'],
  },
  {
    nombre: 'Sporting Atlético',
    nota: 'Filial del Real Sporting de Gijón. Fue C.D. Gijón (1960-1979), Sporting de Gijón Atlético (1979-1991) y Real Sporting de Gijón B (1991-2023); en julio de 2023 recuperó el nombre de Sporting Atlético.',
    notaEn: 'Real Sporting de Gijón reserve team. Formerly C.D. Gijón (1960-1979), Sporting de Gijón Atlético (1979-1991) and Real Sporting de Gijón B (1991-2023); in July 2023 it went back to the name Sporting Atlético.',
    otrosNombres: ['Real Sporting de Gijón B', 'Sporting de Gijón B', 'Sporting de Gijón Atlético'],
  },
  {
    nombre: 'Rayo Cantabria',
    nota: 'Filial del Racing de Santander. Se llamó Racing de Santander B entre 1993 y 2019, cuando recuperó el nombre de Rayo Cantabria.',
    notaEn: 'Racing de Santander reserve team. It was called Racing de Santander B from 1993 to 2019, when it went back to the name Rayo Cantabria.',
    otrosNombres: ['Racing de Santander B', 'Real Racing Club de Santander B'],
  },
  {
    nombre: 'Real Zaragoza B',
    nota: 'Filial del Real Zaragoza. En la temporada 1985/86 se llamaba Deportivo Aragón.',
    notaEn: 'Real Zaragoza reserve team. In the 1985/86 season it was called Deportivo Aragón.',
    otrosNombres: ['Deportivo Aragón'],
  },
  {
    nombre: 'Atlético Madrileño',
    nota: 'Filial del Atlético de Madrid. Se llamó Club Atlético de Madrid B entre 1991 y 2025, cuando recuperó su nombre histórico de Atlético Madrileño.',
    notaEn: 'Atlético de Madrid reserve team. It was called Club Atlético de Madrid B from 1991 to 2025, when it went back to its historic name, Atlético Madrileño.',
    otrosNombres: ['Club Atlético de Madrid B'],
  },
  {
    nombre: 'Real Madrid Castilla',
    nota: 'Filial del Real Madrid. En las temporadas 1985/86, 1986/87, 1987/88 y 1989/90 se llamaba Castilla C.F.',
    notaEn: 'Real Madrid reserve team. In the 1985/86, 1986/87, 1987/88 and 1989/90 seasons it was called Castilla C.F.',
    otrosNombres: ['Castilla C.F.'],
  },  {
    nombre: 'F.C. Barcelona B',
    nota: 'Filial del F.C. Barcelona. Entre 1985/86 y 1987/88 se llamaba Barcelona Atlético.',
    notaEn: 'F.C. Barcelona reserve team. From 1985/86 to 1987/88 it was called Barcelona Atlético.',
    otrosNombres: ['Barcelona Atlético'],
  },
];
