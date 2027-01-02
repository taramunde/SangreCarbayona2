/* ===================================
   GENERAR-SITEMAP.JS
   Vive en la misma carpeta que generar.js y reutiliza su misma forma
   de cargar los datos (simula un navegador con `vm` para ejecutar los
   archivos de js/data-*.js y leer window.CLUB_DATA).

   Genera sitemap.xml con:
     1. Las páginas estáticas fijas del sitio (home, noticias, etc.)
     2. Solo las fichas CANÓNICAS de jugadores/entrenadores (sin sufijo
        de temporada) — las variantes históricas llevan
        <link rel="canonical"> hacia la canónica, así que no deben
        listarse aparte en el sitemap.
     3. Las fichas estáticas de derbis (/fichas/derbi-{id}.html),
        generadas por generar-derbis.js a partir de data-derbis.js.
     4. Las páginas de /partidos/ (portada de resultados, una por
        temporada, una por rival y una por partido), generadas por
        generar-partidos.js. Se calculan con la misma lógica compartida
        (partidos-comun.js), así que siempre coinciden con lo generado.

   Uso (desde la carpeta donde está generar.js):
     node generar-sitemap.js

   Ejecutar después de generar.js, cada vez que cambie la plantilla o
   se generen fichas nuevas.
   =================================== */

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const crypto = require('crypto');

const SITE_BASE_URL = 'https://taramunde.github.io/SangreCarbayona2';
const PC = require('./partidos-comun');

// Cache que recuerda, por URL, el hash del contenido que la generó la
// última vez y la fecha (lastmod) que se le puso entonces. Así, si el
// contenido de una ficha no ha cambiado desde la última ejecución, el
// sitemap conserva su lastmod antiguo en vez de poner "hoy" siempre —
// un lastmod que miente (todo "cambió hoy") acaba haciendo que Google
// deje de confiar en la etiqueta.
const CACHE_PATH = path.join(__dirname, '.sitemap-cache.json');

function cargarCache() {
  if (!fs.existsSync(CACHE_PATH)) return {};
  try {
    return JSON.parse(fs.readFileSync(CACHE_PATH, 'utf8'));
  } catch {
    return {};
  }
}

function guardarCache(cache) {
  fs.writeFileSync(CACHE_PATH, JSON.stringify(cache, null, 2) + '\n', 'utf8');
}

function hashDe(obj) {
  return crypto.createHash('sha1').update(JSON.stringify(obj)).digest('hex');
}

// Devuelve el lastmod a usar para `loc`: reutiliza el guardado en caché
// si el contenido no ha cambiado, o `hoy` si es nuevo o cambió.
function lastmodParaContenido(loc, contenido, cache, hoy) {
  const hash = hashDe(contenido);
  const previo = cache[loc];
  const lastmod = previo && previo.hash === hash ? previo.lastmod : hoy;
  cache[loc] = { hash, lastmod };
  return lastmod;
}

// Páginas estáticas indexables del sitio. Actualizar esta lista a mano
// si se añade o se quita alguna página pública.
// (juegos/quiz.html y juegos/puzzlecarbayon.html asumen que viven en
// una carpeta "juegos/"; ajustar la ruta si no es así.)
const PAGINAS_ESTATICAS = [
  { loc: '/', changefreq: 'daily', priority: '1.0' },
  { loc: '/buscador.html', changefreq: 'monthly', priority: '0.7' },
  { loc: '/noticias.html', changefreq: 'daily', priority: '0.9' },
  { loc: '/primer-equipo.html', changefreq: 'weekly', priority: '0.8' },
  { loc: '/historia.html', changefreq: 'yearly', priority: '0.6' },
  { loc: '/palmares.html', changefreq: 'yearly', priority: '0.6' },
  { loc: '/clasificacion.html', changefreq: 'weekly', priority: '0.7' },
  { loc: '/calendario.html', changefreq: 'weekly', priority: '0.7' },
  { loc: '/alineacion.html', changefreq: 'daily', priority: '0.7' },
  { loc: '/primera-division.html', changefreq: 'monthly', priority: '0.6' },
  ...require('./generar-ligas-copas').COMPETICIONES.map((c) => ({ loc: '/' + require('./generar-ligas-copas').archivoDe(c.id), changefreq: 'monthly', priority: '0.5' })),
  { loc: '/derbis.html', changefreq: 'monthly', priority: '0.6' },
  { loc: '/oviesportinguistas.html', changefreq: 'monthly', priority: '0.5' },
  { loc: '/estadios.html', changefreq: 'monthly', priority: '0.5' },
  { loc: '/campos.html', changefreq: 'weekly', priority: '0.6' },
  { loc: '/penas.html', changefreq: 'monthly', priority: '0.6' },
  { loc: '/juegos.html', changefreq: 'monthly', priority: '0.5' },
  { loc: '/videos.html', changefreq: 'weekly', priority: '0.5' },
  { loc: '/juegos/quiz.html', changefreq: 'monthly', priority: '0.4' },
  {
    loc: '/juegos/puzzlecarbayon.html',
    changefreq: 'monthly',
    priority: '0.4',
  },
  { loc: '/juegos/autodefinido.html', changefreq: 'monthly', priority: '0.4' },
  { loc: '/juegos/ahorcado.html', changefreq: 'monthly', priority: '0.4' },
  // Nota: ficha-jugador.html y derbi.html NO se incluyen a propósito:
  // ambas llevan noindex,nofollow porque son plantillas dinámicas sin
  // versión estática (las fichas de jugador sí tienen su versión
  // estática en /fichas/, que se añade más abajo).
];

// Mismos archivos de datos y mismo orden que usa generar.js
const dataFiles = [
  path.join(__dirname, '../js/data-club.js'),
  path.join(__dirname, '../js/data-jugadores.js'),
  path.join(__dirname, '../js/data-temporada-actual.js'),
  path.join(__dirname, '../js/data-historico.js'),
  path.join(__dirname, '../js/data-utils.js'),
];

// data-derbis.js se carga aparte: no depende de CLUB_DATA ni le hace
// falta a calcularFichasCanonicas, solo se usa para listar los derbis.
const derbisFile = path.join(__dirname, '../js/data-derbis.js');

function cargarClubData() {
  dataFiles.forEach((filePath) => {
    if (!fs.existsSync(filePath)) {
      console.error(
        `❌ ERROR: No encuentro ${path.basename(filePath)} en la carpeta js/.`,
      );
      process.exit(1);
    }
  });

  const sandbox = {
    window: {},
    console: console,
    localStorage: { getItem: () => 'es' },
  };
  vm.createContext(sandbox);

  dataFiles.forEach((filePath) => {
    const rawData = fs.readFileSync(filePath, 'utf-8');
    vm.runInContext(rawData, sandbox);
  });

  if (!sandbox.window.CLUB_DATA) {
    console.error(
      '❌ ERROR: los archivos de datos se ejecutaron pero no se encontró window.CLUB_DATA.',
    );
    process.exit(1);
  }

  // data-derbis.js es opcional: si no existe todavía, seguimos sin
  // fichas de derbis en el sitemap en vez de romper todo el script.
  let derbisData = [];
  if (fs.existsSync(derbisFile)) {
    const rawDerbis = fs.readFileSync(derbisFile, 'utf-8');
    vm.runInContext(rawDerbis, sandbox);
    derbisData = sandbox.window.DERBIS_DATA || [];
  } else {
    console.warn(
      '⚠ No encuentro data-derbis.js: el sitemap no incluirá fichas de derbis.',
    );
  }

  return { CLUB_DATA: sandbox.window.CLUB_DATA, DERBIS_DATA: derbisData };
}

// Reconstruye exactamente los mismos "mapaJugadores" (ficha canónica =
// temporada más reciente en la que aparece cada jugador) y
// "mapaEntrenadores" que calcula generar.js, para no duplicar lógica
// de negocio en dos sitios con reglas distintas.
function calcularFichasCanonicas(CLUB_DATA) {
  const temporadasOrdenadas = CLUB_DATA.temporadasDisponibles.map((t) => t.id);
  const mapaJugadores = {};
  const mapaEntrenadores = {};

  [...temporadasOrdenadas].reverse().forEach((temporadaId) => {
    const temporada = CLUB_DATA.temporadas[temporadaId];
    if (!temporada) return;

    (temporada.jugadores || []).forEach((jugadorTemp) => {
      const maestro =
        (CLUB_DATA.jugadoresMaestro &&
          CLUB_DATA.jugadoresMaestro[jugadorTemp.codigo]) ||
        {};
      const jugador = { ...maestro, ...jugadorTemp };
      if (!jugador.nombreCompleto && !jugador.imagen) return;
      mapaJugadores[jugador.codigo] = jugador;
    });

    (temporada.cuerpoTecnico || []).forEach((miembro) => {
      let entId = miembro.codigo || miembro.id;
      if (!entId || typeof entId === 'number') {
        entId = miembro.nombre
          .toLowerCase()
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
          .replace(/[^a-z0-9]/g, '-')
          .replace(/-+/g, '-')
          .replace(/^-|-$/g, '');
      }
      const maestroEnt =
        (CLUB_DATA.entrenadorMaestro &&
          CLUB_DATA.entrenadorMaestro[String(entId)]) ||
        {};
      mapaEntrenadores[`entrenador-${entId}`] = { ...maestroEnt, ...miembro };
    });
  });

  return { mapaJugadores, mapaEntrenadores };
}

function bloqueUrl(loc, changefreq, priority, hoy) {
  return (
    `  <url>\n` +
    `    <loc>${SITE_BASE_URL}${loc}</loc>\n` +
    `    <lastmod>${hoy}</lastmod>\n` +
    `    <changefreq>${changefreq}</changefreq>\n` +
    `    <priority>${priority}</priority>\n` +
    `  </url>`
  );
}

function generarSitemap() {
  const { CLUB_DATA, DERBIS_DATA } = cargarClubData();
  const { mapaJugadores, mapaEntrenadores } =
    calcularFichasCanonicas(CLUB_DATA);
  const hoy = new Date().toISOString().split('T')[0];
  const cache = cargarCache();
  const urls = [];
  // Además del sitemap.xml completo se escriben sitemaps por secciones
  // y un índice que los agrupa (ver final de la función).
  const secciones = { general: [], jugadores: [], partidos: [] };

  // Las páginas fijas (noticias, calendario...) cambian de contenido a
  // menudo por su propia naturaleza, así que siempre llevan la fecha de
  // hoy: aquí sí es representativo, a diferencia de una ficha antigua.
  PAGINAS_ESTATICAS.forEach((p) => {
    urls.push(bloqueUrl(p.loc, p.changefreq, p.priority, hoy));
    secciones.general.push(urls[urls.length - 1]);
    cache[`${SITE_BASE_URL}${p.loc}`] = { hash: null, lastmod: hoy };
  });

  Object.entries(mapaJugadores).forEach(([slug, jugador]) => {
    const loc = `/fichas/${slug}.html`;
    const lastmod = lastmodParaContenido(
      `${SITE_BASE_URL}${loc}`,
      jugador,
      cache,
      hoy,
    );
    urls.push(bloqueUrl(loc, 'weekly', '0.6', lastmod));
    secciones.jugadores.push(urls[urls.length - 1]);
  });

  Object.entries(mapaEntrenadores).forEach(([slug, miembro]) => {
    const loc = `/fichas/${slug}.html`;
    const lastmod = lastmodParaContenido(
      `${SITE_BASE_URL}${loc}`,
      miembro,
      cache,
      hoy,
    );
    urls.push(bloqueUrl(loc, 'weekly', '0.5', lastmod));
    secciones.jugadores.push(urls[urls.length - 1]);
  });

  DERBIS_DATA.forEach((partido) => {
    const loc = `/fichas/derbi-${partido.id}.html`;
    const lastmod = lastmodParaContenido(
      `${SITE_BASE_URL}${loc}`,
      partido,
      cache,
      hoy,
    );
    urls.push(bloqueUrl(loc, 'yearly', '0.5', lastmod));
    secciones.general.push(urls[urls.length - 1]);
  });

  // Páginas de /partidos/
  // Se cargan los datos con el MISMO cargador que generar-partidos.js
  // (incluye js/data-equipos.js): sin los nombres históricos de los
  // clubes, un rival renombrado acababa en el sitemap con un nombre de
  // página que no existe (p. ej. rival-real-aviles-cf.html).
  const { partidos } = PC.construirPartidos(PC.cargarClubData());
  const porTemporada = {};
  const porRival = {};
  partidos.forEach((p) => {
    (porTemporada[p.tid] = porTemporada[p.tid] || []).push(p);
    const k = PC.claveEquipo(p.club);
    if (!porRival[k]) porRival[k] = { nombre: p.club, partidos: [] };
    porRival[k].partidos.push(p);
  });
  // Contenido "resumido" de cada página para decidir su lastmod: si
  // no cambia, se mantiene la fecha antigua.
  const resumenPartido = (p) => [
    p.fecha,
    p.local,
    p.visitante,
    p.golesLocal,
    p.golesVisitante,
    p.jugadores.map((j) => [j.codigo, j.minutos, j.goles, j.asistencias, j.amarilla, j.roja]),
  ];
  const paginasPartidos = [
    {
      slug: 'index',
      contenido: partidos.map((p) => [p.slug, p.golesLocal, p.golesVisitante]),
      changefreq: 'weekly',
      priority: '0.8',
    },
    {
      slug: 'jugadores',
      contenido: [
        Object.keys(mapaJugadores).sort(),
        Object.keys(mapaEntrenadores).sort(),
      ],
      changefreq: 'monthly',
      priority: '0.8',
    },
    {
      slug: 'rivales',
      contenido: Object.values(porRival).map((r) => [r.nombre, r.partidos.length]),
      changefreq: 'monthly',
      priority: '0.7',
    },
    ...Object.entries(porTemporada).map(([tid, lista]) => ({
      slug: PC.slugTemporada(tid),
      contenido: lista.map(resumenPartido),
      changefreq: tid === CLUB_DATA.temporadaActual ? 'weekly' : 'yearly',
      priority: '0.7',
    })),
    ...Object.values(porRival).map(({ nombre, partidos: lista }) => ({
      slug: PC.slugRival(nombre),
      contenido: lista.map((p) => [p.slug, p.golesLocal, p.golesVisitante]),
      changefreq: 'monthly',
      priority: '0.6',
    })),
    ...partidos.map((p) => ({
      slug: p.slug,
      contenido: resumenPartido(p),
      changefreq: p.tid === CLUB_DATA.temporadaActual ? 'monthly' : 'yearly',
      priority: '0.5',
    })),
  ];
  paginasPartidos.forEach((pg) => {
    const loc = `/${PC.CARPETA_PARTIDOS}/${pg.slug}.html`;
    const lastmod = lastmodParaContenido(
      `${SITE_BASE_URL}${loc}`,
      pg.contenido,
      cache,
      hoy,
    );
    urls.push(bloqueUrl(loc, pg.changefreq, pg.priority, lastmod));
    (pg.slug === 'index' || pg.slug === 'jugadores' || pg.slug === 'rivales'
      ? secciones.general
      : secciones.partidos
    ).push(urls[urls.length - 1]);
  });

  const xml =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    urls.join('\n') +
    `\n</urlset>\n`;

  const outputPath = path.join(__dirname, '..', 'sitemap.xml');
  fs.writeFileSync(outputPath, xml, 'utf8');

  // ── Sitemaps por secciones + índice + versión en texto plano ──
  // Search Console se quedó "atascado" con sitemap.xml ("No se ha podido
  // obtener" sin llegar a leerlo nunca). Estos archivos son nuevos para
  // Google, y además el informe muestra por separado cuántas fichas,
  // partidos y páginas generales ha leído e indexado.
  const raiz = path.join(__dirname, '..');
  const urlset = (lista) =>
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    lista.join('\n') +
    `\n</urlset>\n`;
  const ultimaFecha = (lista) =>
    lista
      .map((b) => (/<lastmod>([^<]+)<\/lastmod>/.exec(b) || [])[1] || hoy)
      .sort()
      .pop() || hoy;
  const indice = Object.entries(secciones)
    .map(([nombre, lista]) => {
      fs.writeFileSync(path.join(raiz, `sitemap-${nombre}.xml`), urlset(lista), 'utf8');
      return (
        `  <sitemap>\n` +
        `    <loc>${SITE_BASE_URL}/sitemap-${nombre}.xml</loc>\n` +
        `    <lastmod>${ultimaFecha(lista)}</lastmod>\n` +
        `  </sitemap>`
      );
    })
    .join('\n');
  fs.writeFileSync(
    path.join(raiz, 'sitemap-index.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
      `<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
      indice +
      `\n</sitemapindex>\n`,
    'utf8',
  );
  // Formato más simple que admite Google: una URL por línea
  fs.writeFileSync(
    path.join(raiz, 'sitemap.txt'),
    urls.map((b) => /<loc>([^<]+)<\/loc>/.exec(b)[1]).join('\n') + '\n',
    'utf8',
  );

  guardarCache(cache);
  console.log(
    `   + sitemap-index.xml (general ${secciones.general.length}, jugadores ${secciones.jugadores.length}, partidos ${secciones.partidos.length}) y sitemap.txt`,
  );
  console.log(
    `✅ sitemap.xml regenerado con ${urls.length} URLs ` +
      `(${PAGINAS_ESTATICAS.length} páginas fijas, ${Object.keys(mapaJugadores).length} jugadores, ${Object.keys(mapaEntrenadores).length} entrenadores, ${DERBIS_DATA.length} derbis, ${paginasPartidos.length} páginas de partidos).`,
  );
}

generarSitemap();
