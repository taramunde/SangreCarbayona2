/* ===================================
   DATA-CLUB.JS
   Información estática del club:
   nombre, estadio, temporada actual,
   lista de temporadas disponibles.
   Cargar en TODAS las páginas.
   =================================== */

const CLUB_DATA = {
  // Año de lanzamiento de ESTA web (no confundir con club.fundacion, que es
  // el año de fundación del Real Oviedo). Se usa en el footer para mostrar
  // "2017-{año actual}" automáticamente, sin tener que tocarlo cada año.
  webDesde: 2017,

  // Información del club
  club: {
    nombre: 'Real Oviedo',
    nombreCorto: 'Real Oviedo',
    logo: 'https://i.postimg.cc/yYcPrs6f/Oviedo.png',
    siglas: 'OVI',
    fundacion: 1926,
    estadio: 'Estadio Carlos Tartiere',
    capacidadEstadio: 30500,
    ciudad: 'Oviedo',
    direccion: 'Calle Carlos Tartiere s/n, 33013 Oviedo',
    telefono: '985 111 111',
    email: 'info@realoviedo.es',
  },

  // ── CATEGORÍA ACTUAL ── cambiar SOLO esto si el equipo asciende o
  // desciende. Valores: 'Primera División', 'Segunda División',
  // 'Primera Federación', 'Segunda Federación', 'Tercera Federación'.
  // De aquí salen solos el nombre de la liga (LaLiga Hypermotion…) y los
  // textos de la web ("Real Oviedo en Segunda División", etc.).
  // Si cambia el nombre comercial de una liga, se cambia en
  // CLUB_DATA.ligasPorCategoria (al final de este archivo).
  categoriaActual: 'Segunda División',

  // Temporada actual (por defecto)
  temporadaActual: '2026-27',

  // Lista de temporadas disponibles
  temporadasDisponibles: [
    {
      id: '2026-27',
      nombre: '2026/27',
      fotoPosition: 'center 27%',
      actual: true,
    },
    {
      id: '2025-26',
      nombre: '2025/26',
      fotoPosition: 'center 22%',
      actual: false,
    },
    {
      id: '2024-25',
      nombre: '2024/25',
      fotoPosition: 'center 2%',
      actual: false,
    },
    {
      id: '2023-24',
      nombre: '2023/24',
      fotoPosition: 'center 28%',
      actual: false,
    },
    {
      id: '2022-23',
      nombre: '2022/23',
      fotoPosition: 'center 28%',
      actual: false,
    },
    {
      id: '2021-22',
      nombre: '2021/22',
      fotoPosition: 'center 18%',
      actual: false,
    },
    {
      id: '2020-21',
      nombre: '2020/21',
      fotoPosition: 'center 87%',
      actual: false,
    },
    {
      id: '2019-20',
      nombre: '2019/20',
      fotoPosition: 'center 8%',
      actual: false,
    },
    {
      id: '2018-19',
      nombre: '2018/19',
      fotoPosition: 'center 0%',
      actual: false,
    },
    {
      id: '2017-18',
      nombre: '2017/18',
      fotoPosition: 'center 0%',
      actual: false,
    },
    {
      id: '2016-17',
      nombre: '2016/17',
      fotoPosition: 'center 13%',
      actual: false,
    },
    {
      id: '2015-16',
      nombre: '2015/16',
      fotoPosition: 'center 5%',
      actual: false,
    },
    {
      id: '2014-15',
      nombre: '2014/15',
      fotoPosition: 'center 0%',
      actual: false,
    },
    {
      id: '2013-14',
      nombre: '2013/14',
      fotoPosition: 'center 50%',
      actual: false,
    },
    {
      id: '2012-13',
      nombre: '2012/13',
      fotoPosition: 'center 12%',
      actual: false,
    },
    {
      id: '2011-12',
      nombre: '2011/12',
      fotoPosition: 'center 8%',
      actual: false,
    },
    {
      id: '2010-11',
      nombre: '2010/11',
      fotoPosition: 'center 18%',
      actual: false,
    },
    {
      id: '2009-10',
      nombre: '2009/10',
      fotoPosition: 'center 10%',
      actual: false,
    },
    {
      id: '2008-09',
      nombre: '2008/09',
      fotoPosition: 'center 30%',
      actual: false,
    },
    {
      id: '2007-08',
      nombre: '2007/08',
      fotoPosition: 'center 30%',
      actual: false,
    },
    {
      id: '2006-07',
      nombre: '2006/07',
      fotoPosition: 'center 30%',
      actual: false,
    },
    {
      id: '2005-06',
      nombre: '2005/06',
      fotoPosition: 'center 30%',
      actual: false,
    },
    {
      id: '2004-05',
      nombre: '2004/05',
      fotoPosition: 'center 30%',
      actual: false,
    },
    {
      id: '2003-04',
      nombre: '2003/04',
      fotoPosition: 'center 30%',
      actual: false,
    },
    {
      id: '2002-03',
      nombre: '2002/03',
      fotoPosition: 'center 30%',
      actual: false,
    },
    {
      id: '2001-02',
      nombre: '2001/02',
      fotoPosition: 'center 30%',
      actual: false,
    },
    {
      id: '2000-01',
      nombre: '2000/01',
      fotoPosition: 'center 30%',
      actual: false,
    },
    {
      id: '1999-00',
      nombre: '1999/00',
      fotoPosition: 'center 30%',
      actual: false,
    },
    {
      id: '1998-99',
      nombre: '1998/99',
      fotoPosition: 'center 30%',
      actual: false,
    },
    {
      id: '1997-98',
      nombre: '1997/98',
      fotoPosition: 'center 30%',
      actual: false,
    },
    {
      id: '1996-97',
      nombre: '1996/97',
      fotoPosition: 'center 30%',
      actual: false,
    },
    {
      id: '1995-96',
      nombre: '1995/96',
      fotoPosition: 'center 30%',
      actual: false,
    },
    {
      id: '1994-95',
      nombre: '1994/95',
      fotoPosition: 'center 30%',
      actual: false,
    },
    {
      id: '1993-94',
      nombre: '1993/94',
      fotoPosition: 'center 30%',
      actual: false,
    },
    {
      id: '1992-93',
      nombre: '1992/93',
      fotoPosition: 'center 30%',
      actual: false,
    },
    {
      id: '1991-92',
      nombre: '1991/92',
      fotoPosition: 'center 30%',
      actual: false,
    },
    {
      id: '1990-91',
      nombre: '1990/91',
      fotoPosition: 'center 30%',
      actual: false,
    },
    {
      id: '1989-90',
      nombre: '1989/90',
      fotoPosition: 'center 30%',
      actual: false,
    },
    {
      id: '1988-89',
      nombre: '1988/89',
      fotoPosition: 'center 30%',
      actual: false,
    },
    {
      id: '1987-88',
      nombre: '1987/88',
      fotoPosition: 'center 30%',
      actual: false,
    },
    {
      id: '1986-87',
      nombre: '1986/87',
      fotoPosition: 'center 30%',
      actual: false,
    },
    {
      id: '1985-86',
      nombre: '1985/86',
      fotoPosition: 'center 30%',
      actual: false,
    },
    {
      id: '1984-85',
      nombre: '1984/85',
      fotoPosition: 'center 30%',
      actual: false,
    },
    {
      id: '1983-84',
      nombre: '1983/84',
      fotoPosition: 'center 30%',
      actual: false,
    },
  ],

  // ===================================
  // JUEGOS DISPONIBLES EN LA WEB
  // ===================================
  juegos: [
    {
      id: 'quiz',
      titulo: 'Quiz Carbayón',
      descripcion: 'Demuestra tus conocimientos sobre la historia del Real Oviedo.',
      imagen: 'img/varios/QuizRealOviedo.webp',
      enlace: 'juegos/quiz.html',
      esEspecial: false,
    },
    {
      id: 'puzzle',
      titulo: 'Puzzles Carbayones',
      descripcion:
        'Puzzle clásico o deslizante con el Tartiere, Buenavista, leyendas y las plantillas de cada temporada.',
      imagen: 'img/varios/PuzzleRealOviedo.webp',
      enlace: 'juegos/puzzlecarbayon.html',
      esEspecial: true,
    },
    {
      id: 'autodefinido',
      titulo: 'Autodefinido Carbayón',
      descripcion: 'Un autodefinido nuevo cada vez, solo del Real Oviedo: jugadores, historia, rivales y campos.',
      imagen: 'img/varios/AutodefinidoRealOviedo.webp',
      enlace: 'juegos/autodefinido.html',
      esEspecial: false,
    },
    {
      id: 'ahorcado',
      titulo: 'Ahorcado Carbayón',
      descripcion: 'Adivina letra a letra jugadores, entrenadores, rivales, campos y peñas del Real Oviedo.',
      imagen: 'img/varios/AhorcadoRealOviedo.webp',
      enlace: 'juegos/ahorcado.html',
      esEspecial: false,
    },
  ],
};

window.CLUB_DATA = CLUB_DATA;

// Nombre de cada categoría: liga (nombre comercial) y nombre en inglés.
CLUB_DATA.ligasPorCategoria = {
  'Primera División': { liga: 'LaLiga EA Sports', en: 'First Division' },
  'Segunda División': { liga: 'LaLiga Hypermotion', en: 'Second Division' },
  'Primera Federación': { liga: 'Primera Federación', en: 'Primera Federación' },
  'Segunda Federación': { liga: 'Segunda Federación', en: 'Segunda Federación' },
  'Tercera Federación': { liga: 'Tercera Federación', en: 'Tercera Federación' },
};

// Nombre de la liga actual (lo usan clasificación, portada, fichas…).
CLUB_DATA.competicionActual =
  (CLUB_DATA.ligasPorCategoria[CLUB_DATA.categoriaActual] || {}).liga || CLUB_DATA.categoriaActual;
