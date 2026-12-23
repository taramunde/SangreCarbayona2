#!/usr/bin/env node
/* ===================================
   REVISAR-TODO.JS — `npm run revisar`

   Revisa el proyecto entero ANTES de subir y explica, para cada fallo:
     - dónde está (archivo y línea),
     - qué pasa,
     - qué solución se propone.

   NO CAMBIA NADA: solo lee. Los arreglos los decides tú.

     ✖ GRAVE → rompe algo de la web. `npm run subir` se para.
     ⚠ AVISO → conviene mirarlo, pero no impide subir.

   Qué mira:
     1. Que todos los .js (y los <script> de las páginas) estén bien escritos.
     2. Marcas de conflicto de git (<<<<<<< / >>>>>>>).
     3. Enlaces, imágenes, .js y .css que no existen. Compara con lo que
        git va a publicar y distingue mayúsculas: GitHub Pages las
        distingue aunque Windows no.
     4. Jugadores: repetidos, sin ficha maestra, fechas imposibles,
        o minutos imposibles.
     5. Partidos cuyas copias no coinciden (usa revisar-partidos.js).
     6. Datos que pudieran estar mal o duplicados: goles, tarjetas,
        minutos y marcadores (usa revisar-datos.js). Solo avisa.
     7. Abre las páginas principales en Edge o Chrome y mira si dan
        errores (hace falta `npm install` una vez).

   Uso:
     npm run revisar                       → todo
     npm run revisar -- --sin-navegador    → sin abrir páginas (más rápido)
     npm run revisar -- --completo         → lista entera, sin recortar
   =================================== */

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const http = require('http');
const { spawnSync, execFileSync } = require('child_process');

const RAIZ = path.join(__dirname, '..');
const BASE_WEB = 'https://taramunde.github.io/SangreCarbayona2/';
const MAX_POR_GRUPO = 10;

const args = process.argv.slice(2);
const SIN_NAVEGADOR = args.includes('--sin-navegador');
const COMPLETO = args.includes('--completo');

// clave = grupo + qué + solución: el mismo fallo en 1.700 fichas sale una vez.
const hallazgos = new Map();
function apuntar(nivel, grupo, donde, que, solucion) {
  const clave = [nivel, grupo, que, solucion].join('|');
  if (!hallazgos.has(clave))
    hallazgos.set(clave, { nivel, grupo, que, solucion, donde: [] });
  const h = hallazgos.get(clave);
  if (!h.donde.includes(donde)) h.donde.push(donde);
}
const grave = (...a) => apuntar('grave', ...a);
const aviso = (...a) => apuntar('aviso', ...a);

const leer = (rel) => fs.readFileSync(path.join(RAIZ, rel), 'utf8');
const lineaDe = (texto, pos) => texto.slice(0, pos).split('\n').length;

// ----------------------------------------------------------------------
// Archivos que se van a publicar (los de git + los nuevos sin ignorar)
// ----------------------------------------------------------------------
function listarGit(...opciones) {
  return execFileSync('git', ['ls-files', '-z', ...opciones], {
    cwd: RAIZ,
    encoding: 'utf8',
    maxBuffer: 64 * 1024 * 1024,
  })
    .split('\0')
    .filter(Boolean);
}
const borrados = new Set(listarGit('-d'));
const archivos = [
  ...new Set(listarGit('-c', '-o', '--exclude-standard')),
].filter((f) => !borrados.has(f));
const existe = new Set(archivos);
const porMinusculas = new Map(archivos.map((f) => [f.toLowerCase(), f]));

// ----------------------------------------------------------------------
// 1. Sintaxis
// ----------------------------------------------------------------------
function revisarSintaxis(codigo, nombre, esModulo) {
  if (!esModulo) {
    try {
      new vm.Script(codigo, { filename: nombre });
      return null;
    } catch (e) {
      const m = String(e.stack).match(/:(\d+)\r?\n/);
      return { mensaje: e.message, linea: m ? Number(m[1]) : 1 };
    }
  }
  const r = spawnSync(process.execPath, ['--input-type=module', '--check'], {
    input: codigo,
    encoding: 'utf8',
  });
  if (r.status === 0) return null;
  const error = (r.stderr.match(/SyntaxError: .*/) || ['Error de sintaxis'])[0];
  const m = r.stderr.match(/:(\d+)\r?\n/);
  return {
    mensaje: error.replace('SyntaxError: ', ''),
    linea: m ? Number(m[1]) : 1,
  };
}

const ARREGLO_SINTAXIS =
  'Mirar esa línea y la anterior: casi siempre falta o sobra una coma, una comilla o una llave.';

function pasoSintaxis() {
  for (const f of archivos.filter((x) => x.endsWith('.js'))) {
    const codigo = leer(f);
    const esModulo =
      /^\s*(import\s*[\w{*'"]|export\s+(default|const|let|function|class|\{))/m.test(
        codigo,
      );
    const error = revisarSintaxis(codigo, f, esModulo);
    if (error)
      grave(
        'Código mal escrito',
        `${f}:${error.linea}`,
        error.mensaje,
        ARREGLO_SINTAXIS,
      );
  }
  for (const f of archivos.filter((x) => x.endsWith('.json'))) {
    try {
      JSON.parse(leer(f));
    } catch (e) {
      // .vscode admite comentarios en sus JSON
      if (!f.startsWith('.vscode/'))
        grave('Código mal escrito', f, e.message, ARREGLO_SINTAXIS);
    }
  }
}

function pasoScriptsDePagina(f, html) {
  const re = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;
  for (const m of html.matchAll(re)) {
    if (/\bsrc\s*=/i.test(m[1]) || !m[2].trim()) continue;
    const tipo = (m[1].match(/\btype\s*=\s*["']([^"']+)/i) || [])[1] || '';
    const inicio = lineaDe(html, m.index);
    if (/json/i.test(tipo)) {
      try {
        JSON.parse(m[2]);
      } catch (e) {
        grave(
          'Código mal escrito',
          `${f}:${inicio}`,
          `Datos JSON de la página: ${e.message}`,
          ARREGLO_SINTAXIS,
        );
      }
    } else if (!tipo || /javascript|module/i.test(tipo)) {
      const error = revisarSintaxis(m[2], f, /module/i.test(tipo));
      if (error)
        grave(
          'Código mal escrito',
          `${f}:${inicio + error.linea - 1}`,
          error.mensaje,
          ARREGLO_SINTAXIS,
        );
    }
  }
}

// ----------------------------------------------------------------------
// 2. Marcas de conflicto
// ----------------------------------------------------------------------
function pasoConflictos() {
  for (const f of archivos) {
    if (!/\.(html|js|css|json|md|txt|xml)$/i.test(f)) continue;
    const texto = leer(f);
    const m = /^(<{7} |>{7} )/m.exec(texto);
    if (m)
      grave(
        'Conflicto de git sin resolver',
        `${f}:${lineaDe(texto, m.index)}`,
        'Quedan marcas <<<<<<< / >>>>>>> dentro del archivo.',
        'Elegir qué versión se queda y borrar las marcas. Si no está claro, pedir ayuda antes de subir.',
      );
  }
}

// ----------------------------------------------------------------------
// 3. Enlaces, imágenes y archivos que no existen
// ----------------------------------------------------------------------
// Devuelve la ruta dentro del proyecto, o null si no se puede o no toca comprobar.
function resolver(url, desde) {
  let u = url.trim().replace(/&amp;/g, '&');
  if (u.startsWith(BASE_WEB)) {
    u = u.slice(BASE_WEB.length);
    desde = '';
  }
  if (
    !u ||
    /^(#|\?|\/\/|[a-z][a-z0-9+.-]*:)/i.test(u) ||
    /\$\{|\{\{|['"+<>]/.test(u)
  )
    return u === '' ? 'index.html' : null;
  u = u.split(/[?#]/)[0];
  if (u.startsWith('/')) {
    if (!u.startsWith('/SangreCarbayona2/')) return null;
    u = u.slice('/SangreCarbayona2/'.length);
    desde = '';
  }
  try {
    u = decodeURIComponent(u);
  } catch (e) {
    /* tiene un % suelto: se compara tal cual */
  }
  let ruta = path.posix.normalize(
    path.posix.join(path.posix.dirname(desde || 'x'), u),
  );
  if (ruta === '.' || ruta === './') ruta = 'index.html';
  if (ruta.endsWith('/')) ruta += 'index.html';
  return ruta;
}

function comprobarRuta(url, desde, donde) {
  const ruta = resolver(url, desde);
  if (!ruta || existe.has(ruta) || existe.has(ruta + '/index.html')) return;
  const parecido = porMinusculas.get(ruta.toLowerCase());
  if (parecido) {
    grave(
      'Mayúsculas y minúsculas distintas',
      donde,
      `Se pide "${ruta}" pero el archivo se llama "${parecido}". En tu PC se ve, en la web publicada no.`,
      `Escribir "${parecido}" tal cual en el enlace.`,
    );
    return;
  }
  const nombre = path.posix.basename(ruta).toLowerCase();
  const enOtroSitio =
    !/\.(js|html)$/.test(nombre) &&
    archivos.find((f) => path.posix.basename(f).toLowerCase() === nombre);
  let solucion;
  if (enOtroSitio)
    solucion = `Hay uno con ese nombre en "${enOtroSitio}": comprobar si es ese y corregir la ruta.`;
  else if (/^fichas\/derbi-/.test(ruta))
    solucion = 'Ejecutar: node generador/generar-derbis.js';
  else if (/^(fichas|partidos)\//.test(ruta))
    solucion = 'Ejecutar "npm run generar". Si sigue, corregir el enlace.';
  else
    solucion =
      'Añadir el archivo que falta o, si ya no se usa, quitar la referencia.';
  grave('Archivos que no existen', donde, `Falta "${ruta}".`, solucion);
}

function pasoEnlaces() {
  for (const f of archivos.filter((x) => x.endsWith('.html'))) {
    if (f.startsWith('generador/')) continue; // plantillas con huecos sin rellenar
    const original = leer(f);
    pasoScriptsDePagina(f, original);
    // Se vacían comentarios y scripts conservando las líneas.
    const enBlanco = (t) => t.replace(/[^\n]/g, ' ');
    const html = original
      .replace(/<!--[\s\S]*?-->/g, enBlanco)
      .replace(
        /(<script\b[^>]*>)([\s\S]*?)(<\/script>)/gi,
        (_, a, b, c) => a + enBlanco(b) + c,
      );
    for (const m of html.matchAll(/\s(?:src|href|poster)\s*=\s*"([^"]*)"/gi))
      comprobarRuta(m[1], f, `${f}:${lineaDe(html, m.index + 1)}`);
    for (const m of html.matchAll(
      /<meta\b[^>]*\b(?:og:image|twitter:image)"[^>]*\bcontent\s*=\s*"([^"]*)"/gi,
    ))
      comprobarRuta(m[1], f, `${f}:${lineaDe(html, m.index)}`);
  }

  for (const f of archivos.filter((x) => x.endsWith('.css'))) {
    const css = leer(f).replace(/\/\*[\s\S]*?\*\//g, (t) =>
      t.replace(/[^\n]/g, ' '),
    );
    for (const m of css.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/gi))
      comprobarRuta(m[1], f, `${f}:${lineaDe(css, m.index)}`);
  }

  // Imágenes escritas enteras en los datos: 'img/jugadores/Hassan.webp'
  for (const f of archivos.filter((x) => /^js\/.*\.js$/.test(x))) {
    leer(f)
      .replace(/^[ \t]*\/\*[\s\S]*?\*\//gm, (t) => t.replace(/[^\n]/g, ' '))
      .split('\n')
      .forEach((linea, i) => {
        if (/^\s*(\/\/|\*|\/\*)/.test(linea)) return;
        const limpia = linea.replace(/\s\/\/\s.*$/, '');
        for (const m of limpia.matchAll(
          /(["'`])((?:https:\/\/taramunde\.github\.io\/SangreCarbayona2\/)?img\/[^"'`$]+\.(?:webp|png|jpe?g|svg|gif|avif))\1/gi,
        ))
          comprobarRuta(m[2], '', `${f}:${i + 1}`);
      });
  }

  for (const f of archivos.filter((x) => /^sitemap.*\.xml$/.test(x))) {
    const xml = leer(f);
    for (const m of xml.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g))
      comprobarRuta(m[1], '', `${f}:${lineaDe(xml, m.index)}`);
  }
}

// ----------------------------------------------------------------------
// 4. Jugadores y temporadas
// ----------------------------------------------------------------------
function fechaValida(t) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(t)) return false;
  const d = new Date(t + 'T00:00:00Z');
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === t;
}

function pasoDatos() {
  const sandbox = {
    window: {},
    console: { log() {}, warn() {}, error() {} },
    localStorage: { getItem: () => 'es' },
  };
  vm.createContext(sandbox);
  for (const n of [
    'data-club',
    'data-jugadores',
    'data-temporada-actual',
    'data-historico',
    'data-utils',
  ]) {
    try {
      vm.runInContext(leer(`js/${n}.js`), sandbox, { filename: `js/${n}.js` });
    } catch (e) {
      grave(
        'Datos que no cargan',
        `js/${n}.js`,
        e.message,
        'Arreglar primero este archivo: hasta entonces no se pueden revisar los datos de jugadores.',
      );
      return;
    }
  }
  const datos = sandbox.window.CLUB_DATA;
  const maestro = datos.jugadoresMaestro || {};
  const tecnicos = datos.entrenadorMaestro || {};

  // Un codigo repetido en el maestro no da error: el segundo pisa al primero.
  const texto = leer('js/data-jugadores.js');
  const vistos = new Map();
  for (const m of texto.matchAll(/^ {2}(['"]?)([\w-]+)\1:\s*\{/gm)) {
    const bloque = texto.lastIndexOf('CLUB_DATA.', m.index);
    const clave = bloque + '|' + m[2];
    const linea = lineaDe(texto, m.index);
    if (vistos.has(clave))
      grave(
        'Jugadores',
        `js/data-jugadores.js:${linea}`,
        `El codigo "${m[2]}" está dos veces (también en la línea ${vistos.get(clave)}): el segundo borra al primero.`,
        'Si es la misma persona, juntar los dos bloques. Si son distintas, cambiar uno de los codigos.',
      );
    else vistos.set(clave, linea);
  }

  const personas = new Map();
  for (const [codigo, j] of Object.entries(maestro)) {
    const donde = `js/data-jugadores.js (${codigo})`;
    if (
      j.fechaNacimiento &&
      /^\d{4}-\d{2}-\d{2}$/.test(j.fechaNacimiento) &&
      !fechaValida(j.fechaNacimiento)
    )
      aviso(
        'Jugadores',
        donde,
        `Fecha de nacimiento imposible: ${j.fechaNacimiento}.`,
        'Comprobar la fecha en una fuente.',
      );
    if (j.nombreCompleto && j.fechaNacimiento) {
      const clave = j.nombreCompleto.toLowerCase() + '|' + j.fechaNacimiento;
      if (personas.has(clave))
        aviso(
          'Jugadores',
          donde,
          `${j.nombreCompleto} parece estar repetido: también es "${personas.get(clave)}".`,
          'Comprobar si es la misma persona y, si lo es, dejar un solo codigo.',
        );
      else personas.set(clave, codigo);
    }
  }

  for (const [tid, temp] of Object.entries(datos.temporadas || {})) {
    const archivo =
      tid === datos.temporadaActualId
        ? 'js/data-temporada-actual.js'
        : 'js/data-historico.js';
    const grupos = [
      [temp.jugadores || [], maestro, 'jugadoresMaestro'],
      [temp.cuerpoTecnico || [], tecnicos, 'entrenadorMaestro'],
    ];
    for (const [lista, registro, nombreRegistro] of grupos) {
      const enPlantilla = new Set();
      for (const j of lista) {
        const codigo = String(j.codigo || j.id);
        const donde = `${archivo} (${tid}, ${codigo})`;
        if (!Object.hasOwn(registro, codigo))
          grave(
            'Jugadores',
            donde,
            `"${codigo}" está en la temporada pero no en ${nombreRegistro}.`,
            'Darlo de alta en js/data-jugadores.js, o corregir el codigo si está mal escrito.',
          );
        if (enPlantilla.has(codigo))
          aviso(
            'Jugadores',
            donde,
            'Está dos veces en la misma temporada.',
            'Juntar los partidos en un solo bloque.',
          );
        enPlantilla.add(codigo);
        for (const p of j.partidos || []) {
          if (!fechaValida(String(p.fecha)))
            grave(
              'Partidos',
              donde,
              `Partido con fecha imposible: ${p.fecha}.`,
              'Escribirla como AAAA-MM-DD.',
            );
          if (
            typeof p.minutos === 'number' &&
            (p.minutos < 0 || p.minutos > 120)
          )
            aviso(
              'Partidos',
              donde,
              `${p.minutos} minutos el ${p.fecha}.`,
              'Comprobar los minutos en la crónica.',
            );
        }
      }
    }
  }
}

// ----------------------------------------------------------------------
// 5. Copias de cada partido
// ----------------------------------------------------------------------
function pasoPartidos() {
  const r = spawnSync(
    process.execPath,
    [path.join(__dirname, 'revisar-partidos.js')],
    { cwd: RAIZ, encoding: 'utf8' },
  );
  if (r.status !== 0) {
    aviso(
      'Partidos',
      'generador/revisar-partidos.js',
      'No se ha podido ejecutar.',
      'Ejecutar "npm run revisar-partidos" y mirar el error.',
    );
    return;
  }
  for (const m of r.stdout.matchAll(/^(?:🔧|⚠) .*$/gmu))
    aviso(
      'Partidos',
      'npm run revisar-partidos',
      m[0].replace(/^\S+\s*/, '').replace(/:$/, '.'),
      'Ver la lista con "npm run revisar-partidos" y contrastar con realoviedo.info.',
    );
}

// ----------------------------------------------------------------------
// 6. Datos que pudieran estar mal o duplicados
// ----------------------------------------------------------------------
function pasoDatosDudosos() {
  try {
    const { revisarDatos } = require('./revisar-datos');
    for (const d of revisarDatos())
      aviso(
        'Datos por comprobar',
        `${d.tipo} · ${d.temporada} · ${d.donde}`,
        d.que,
        'Comprobar en una fuente cuál es el dato bueno y corregir el otro.',
      );
  } catch (e) {
    aviso(
      'Datos por comprobar',
      'generador/revisar-datos.js',
      `No se han podido revisar: ${e.message}`,
      'Ejecutar "npm run revisar-datos" y mirar el error.',
    );
  }
}

// ----------------------------------------------------------------------
// 7. Abrir las páginas en un navegador
// ----------------------------------------------------------------------
const TIPOS = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
};

async function pasoNavegador() {
  const noHecho = (que, solucion) =>
    aviso('Páginas sin probar', 'navegador', que, solucion);
  let chromium;
  try {
    ({ chromium } = require('playwright-core'));
  } catch (e) {
    return noHecho(
      'No se han abierto las páginas: falta una librería.',
      'Ejecutar "npm install" una vez.',
    );
  }
  let navegador;
  for (const channel of ['msedge', 'chrome']) {
    try {
      navegador = await chromium.launch({ channel });
      break;
    } catch (e) {
      /* probar el siguiente */
    }
  }
  if (!navegador)
    return noHecho(
      'No se han abierto las páginas: no encuentro Edge ni Chrome.',
      'Instalar uno de los dos.',
    );

  const servidor = http.createServer((req, res) => {
    let rel;
    try {
      rel = decodeURIComponent(req.url.split('?')[0]).replace(
        /^\/SangreCarbayona2\//,
        '',
      );
    } catch (e) {
      rel = '';
    }
    if (rel === '' || rel.endsWith('/')) rel += 'index.html';
    // Solo se sirve lo que se va a publicar, con sus mayúsculas exactas.
    if (!existe.has(rel)) {
      res.writeHead(404);
      return res.end();
    }
    res.writeHead(200, {
      'Content-Type':
        TIPOS[path.extname(rel).toLowerCase()] || 'application/octet-stream',
    });
    fs.createReadStream(path.join(RAIZ, rel)).pipe(res);
  });
  await new Promise((ok) => servidor.listen(0, '127.0.0.1', ok));
  const origen = `http://127.0.0.1:${servidor.address().port}`;

  const paginas = archivos.filter(
    (f) =>
      /^(juegos\/)?[^/]+\.html$/.test(f) &&
      !/^(header|footer|google\w+)\.html$/.test(f),
  );
  // Y una muestra de las generadas: todas salen de la misma plantilla.
  for (const patron of [
    /^fichas\/(?!derbi-).*\.html$/,
    /^fichas\/derbi-.*\.html$/,
    /^partidos\/real-oviedo-.*\.html$/,
    /^partidos\/temporada-.*\.html$/,
    /^partidos\/rival-.*\.html$/,
  ]) {
    const f = archivos.find((x) => patron.test(x));
    if (f) paginas.push(f);
  }

  const contexto = await navegador.newContext({ serviceWorkers: 'block' });
  // De fuera solo se dejan pasar librerías, estilos, fuentes e imágenes:
  // así la prueba no suma visitas al contador ni llama a otros servicios.
  await contexto.route('**/*', (ruta) => {
    const pet = ruta.request();
    if (pet.url().startsWith(origen) || /^(data|blob):/.test(pet.url()))
      return ruta.continue();
    return ['script', 'stylesheet', 'font', 'image'].includes(
      pet.resourceType(),
    )
      ? ruta.continue()
      : ruta.abort();
  });

  const probar = async (f) => {
    const pagina = await contexto.newPage();
    const errores = new Set();
    const faltan = new Set();
    let libreriaCaida = null;
    pagina.on('pageerror', (e) => errores.add(e.message.split('\n')[0]));
    pagina.on('dialog', (d) => d.dismiss().catch(() => {}));
    pagina.on('response', (r) => {
      if (r.status() === 404 && r.url().startsWith(origen))
        faltan.add(
          decodeURIComponent(new URL(r.url()).pathname).replace(
            '/SangreCarbayona2/',
            '',
          ),
        );
    });
    pagina.on('requestfailed', (p) => {
      if (p.resourceType() === 'script' && !p.url().startsWith(origen))
        libreriaCaida = new URL(p.url()).host;
    });
    try {
      await pagina.goto(`${origen}/SangreCarbayona2/${encodeURI(f)}`, {
        waitUntil: 'domcontentloaded',
        timeout: 30000,
      });
      await pagina.waitForTimeout(1500);
    } catch (e) {
      aviso(
        'Páginas sin probar',
        f,
        'No ha terminado de abrirse.',
        'Abrirla a mano y comprobar que carga.',
      );
    }
    for (const e of errores) {
      if (libreriaCaida)
        aviso(
          'Errores al abrir páginas',
          f,
          `${e} (no cargó ${libreriaCaida})`,
          'Puede ser solo la conexión: repetir la revisión.',
        );
      else
        grave(
          'Errores al abrir páginas',
          f,
          e,
          'Pedir a Claude que busque la causa: la página falla al abrirse.',
        );
    }
    const yaDicho = [...hallazgos.values()]
      .filter((h) => h.donde.some((d) => d.startsWith(`${f}:`)))
      .map((h) => h.que);
    for (const x of faltan)
      if (!yaDicho.some((que) => que.includes(`"${x}"`)))
        grave(
          'Archivos que no existen',
          `${f} (al abrirla)`,
          `Falta "${x}".`,
          'Añadir el archivo que falta o, si ya no se usa, quitar la referencia.',
        );
    await pagina.close();
  };

  const cola = [...paginas];
  await Promise.all(
    Array.from({ length: 4 }, async () => {
      while (cola.length) await probar(cola.shift());
    }),
  );
  await navegador.close();
  servidor.closeAllConnections();
  servidor.close();
  console.log(`  ${paginas.length} páginas abiertas.`);
}

// ----------------------------------------------------------------------
// Informe
// ----------------------------------------------------------------------
function informe() {
  const todos = [...hallazgos.values()];
  let n = 0;
  for (const [nivel, titulo] of [
    ['grave', '✖ GRAVES (no se puede subir así)'],
    ['aviso', '⚠ AVISOS (no impiden subir)'],
  ]) {
    const lista = todos.filter((h) => h.nivel === nivel);
    if (!lista.length) continue;
    console.log(`\n${titulo}: ${lista.length}`);
    for (const grupo of new Set(lista.map((h) => h.grupo))) {
      const delGrupo = lista.filter((h) => h.grupo === grupo);
      console.log(`\n── ${grupo} (${delGrupo.length})`);
      const visibles = COMPLETO ? delGrupo : delGrupo.slice(0, MAX_POR_GRUPO);
      for (const h of visibles) {
        const sitios = COMPLETO ? h.donde : h.donde.slice(0, 3);
        const mas = h.donde.length - sitios.length;
        console.log(`\n${++n}. ${h.que}`);
        console.log(
          `   Dónde:    ${sitios.join(', ')}${mas ? ` y ${mas} sitio(s) más` : ''}`,
        );
        console.log(`   Solución: ${h.solucion}`);
      }
      if (visibles.length < delGrupo.length)
        console.log(
          `\n   … y ${delGrupo.length - visibles.length} más: npm run revisar -- --completo`,
        );
    }
  }
  const graves = todos.filter((h) => h.nivel === 'grave').length;
  if (!todos.length)
    console.log('\n✅ Todo correcto: no se ha encontrado ningún fallo.');
  else if (!graves) console.log('\n✅ Nada grave: se puede subir.');
  else
    console.log(`\n✖ Hay ${graves} fallo(s) grave(s). No se ha cambiado nada.`);
  return graves;
}

async function main() {
  console.log(`Revisando ${archivos.length} archivos…`);
  pasoConflictos();
  pasoSintaxis();
  pasoEnlaces();
  pasoDatos();
  pasoPartidos();
  // Si algún archivo de datos no carga, eso ya ha salido como grave.
  if (
    ![...hallazgos.values()].some(
      (h) =>
        h.nivel === 'grave' && h.donde.some((d) => d.startsWith('js/data-')),
    )
  )
    pasoDatosDudosos();
  if (!SIN_NAVEGADOR) await pasoNavegador();
  process.exitCode = informe() ? 1 : 0;
}

main().catch((e) => {
  console.error('\n✖ La revisión no ha podido terminar:', e);
  process.exitCode = 2;
});
