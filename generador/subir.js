#!/usr/bin/env node
/**
 * subir.js — lo que ejecuta `npm run subir`.
 *
 * 1. Descarga primero lo nuevo de GitHub (commits de la Action de
 *    nocache u otras subidas), apartando un momento tus cambios sin subir.
 * 1b. Si excel/jugador.txt tiene jugadores, los mete en el histórico
 *    (ver meter-jugador.js); si hay errores, para sin subir nada.
 * 2. Si has cambiado el borrador de la zona privada
 *    (privado-fuente/contenido.html), te pide el PIN y lo cifra en
 *    js/data-privado.js (ver cifrar-privado.js). Si no, no pregunta nada.
 * 3. Ordena jugadoresMaestro (sección según posición y alfabético por
 *    apodo; ver ordenar-jugadores.js).
 * 3b. Revisa que todas las copias de cada partido digan lo mismo y
 *    corrige solo lo seguro (ver revisar-partidos.js); lo dudoso lo
 *    enseña para que lo mires, pero no para la subida.
 * 4. Genera fichas, páginas de partidos y sitemap YA sobre esa versión
 *    al día, para que no choquen con las que hay en GitHub.
 * 4b. Revisa el proyecto entero (ver revisar-todo.js). Si hay algún fallo
 *    GRAVE, se para sin subir nada y explica qué pasa y cómo arreglarlo.
 *    Para subir igualmente en una urgencia: npm run subir -- --sin-revisar
 * 5. Hace commit y sube.
 *
 * Si mientras tanto alguien subió algo y vuelve a haber choque SOLO en
 * archivos generados (fichas/, partidos/, sitemap), se resuelven solos
 * regenerándolos. Si el choque está en tus datos, se para y avisa.
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const { cifrarSiHaceFalta } = require('./cifrar-privado');
const { ordenarArchivo } = require('./ordenar-jugadores');

const RAIZ = path.join(__dirname, '..');
const MENSAJE = 'Actualización automática';
const GENERADOS =
  /^(fichas\/|partidos\/|sitemap\.xml$|generador\/\.sitemap-cache\.json$|js\/data-precedentes\.js$|js\/data-indice-partidos\.js$|js\/data-fotos-campos\.js$|js\/data-imagenes-puzzle\.js$|ligas-[a-z-]+\.html$)/;

function run(cmd, opciones = {}) {
  return execSync(cmd, {
    cwd: RAIZ,
    stdio: opciones.silencio ? 'pipe' : 'inherit',
    env: { ...process.env, GIT_EDITOR: 'true' },
    encoding: 'utf8',
  });
}

function intentar(cmd) {
  try {
    run(cmd, { silencio: true });
    return true;
  } catch (e) {
    return false;
  }
}

function generar() {
  console.log('\n▶ Generando fichas, partidos y sitemap…');
  run('node generador/generar-partidos.js', { silencio: true });
  run('node generador/generar.js', { silencio: true });
  run('node generador/generar-sitemap.js', { silencio: true });
  run('node generador/generar-previa-partido.js', { silencio: true });
  // Sin silencio: así se ve si alguna foto de img/campos/ tiene mal el nombre.
  run('node generador/generar-fotos-campos.js');
  // Lista de imágenes de los puzzles (lo que haya en las carpetas de img/).
  run('node generador/generar-imagenes-puzzle.js');
  // Copias de Ligas y Copas por competición (imagen propia al compartir).
  run('node generador/generar-ligas-copas.js');
  // Palabras del Oviedo para el autodefinido (jugadores, rivales, campos…).
  run('node generador/generar-autodefinido.js');
  // Nombres del Oviedo para el ahorcado (jugadores, entrenadores, rivales…).
  run('node generador/generar-ahorcado.js');
}

function archivosEnConflicto() {
  return run('git diff --name-only --diff-filter=U', { silencio: true })
    .split('\n')
    .map((s) => s.trim())
    .filter(Boolean);
}

function parar(mensaje) {
  console.error(`\n✖ ${mensaje}`);
  process.exit(1);
}

// Durante un rebase con choques solo en archivos generados: se
// regeneran a partir de los datos ya juntados y se continúa.
function resolverRebase() {
  for (let vuelta = 0; vuelta < 5; vuelta++) {
    const conflictos = archivosEnConflicto();
    if (!conflictos.length) return;
    const ajenos = conflictos.filter((f) => !GENERADOS.test(f));
    if (ajenos.length) {
      parar(
        'Hay un choque en archivos que no son generados y hay que mirarlo a mano:\n  ' +
          ajenos.join('\n  ') +
          '\n(El rebase se ha quedado a medias: pide ayuda antes de tocar nada.)',
      );
    }
    console.log(
      `\n▶ Resolviendo ${conflictos.length} choques en páginas generadas…`,
    );
    // Las páginas se reescriben enteras al generar, así que basta con
    // regenerarlas; solo el caché del sitemap se lee antes de escribirse
    // y necesita una versión sin marcas de conflicto.
    ['sitemap.xml', 'generador/.sitemap-cache.json'].forEach((f) => {
      if (conflictos.includes(f))
        run(`git checkout --theirs -- "${f}"`, { silencio: true });
    });
    generar();
    run('git add -A', { silencio: true });
    if (intentar('git rebase --continue')) return;
  }
  parar('No se ha podido terminar el rebase automáticamente.');
}

// Archivos cambiados (sin subir) que tienen marcas de conflicto de git.
function archivosConMarcasDeConflicto() {
  const cambiados = run('git status --porcelain', { silencio: true })
    .split('\n')
    .map((l) => l.slice(3).trim().replace(/^"|"$/g, ''))
    .filter((f) => f && /\.(html|js|css|json|md|txt|xml)$/i.test(f));
  return cambiados.filter((f) => {
    const abs = path.join(RAIZ, f);
    if (!fs.existsSync(abs) || fs.statSync(abs).isDirectory()) return false;
    return /^(<{7} |>{7} )/m.test(fs.readFileSync(abs, 'utf8'));
  });
}

const TXT_JUGADORES = path.join(RAIZ, 'excel', 'jugador.txt');

function meterJugadoresDelTxt() {
  if (!fs.existsSync(TXT_JUGADORES)) return;
  if (!fs.readFileSync(TXT_JUGADORES, 'utf8').trim()) return;
  console.log('\n▶ Metiendo los jugadores de excel/jugador.txt…');
  try {
    run('node generador/meter-jugador.js "excel/jugador.txt" --aplicar');
  } catch (e) {
    parar(
      'Hay algo mal en excel/jugador.txt (mira arriba las líneas con ✖).\n' +
        '  No se ha metido ningún jugador ni se ha subido nada.\n' +
        '  Corrígelo en el txt y vuelve a hacer npm run subir.',
    );
  }
  // Metidos: se vacía el txt para no volver a meterlos la próxima vez.
  fs.writeFileSync(TXT_JUGADORES, '');
  console.log('  ✔ excel/jugador.txt vaciado.');
}

async function main() {
  // 1. Ponerse al día con GitHub antes de generar nada.
  console.log('▶ Descargando lo nuevo de GitHub…');
  if (!intentar('git pull --rebase --autostash origin main')) {
    if (archivosEnConflicto().length) resolverRebase();
    else
      parar(
        'No se pudo descargar lo nuevo de GitHub (¿sin conexión, o tus cambios ' +
          'sin subir chocan con los de GitHub?). Pide ayuda antes de seguir.',
      );
  }
  // Si al volver a poner tus cambios (autostash) chocaron con los de
  // GitHub, git deja marcas <<<<<<< ======= >>>>>>> dentro del archivo
  // y NO falla: hay que pararlo aquí para no subir una página rota.
  const conMarcas = archivosConMarcasDeConflicto();
  if (conMarcas.length) {
    parar(
      'Tus cambios chocan con lo que había en GitHub en:\n  ' +
        conMarcas.join('\n  ') +
        '\nEsos archivos tienen marcas <<<<<<< / >>>>>>> y no se ha subido nada.' +
        '\nPide ayuda para juntarlos antes de volver a subir.',
    );
  }

  // 1b. Jugadores pegados en excel/jugador.txt: se meten en el histórico
  //     (ver meter-jugador.js). Si algo está mal, se para sin subir nada.
  meterJugadoresDelTxt();

  // 2. Zona privada: cifrar si el borrador ha cambiado.
  try {
    await cifrarSiHaceFalta();
  } catch (e) {
    parar('Zona privada: ' + e.message + '\n(No se ha subido nada.)');
  }

  // 3. Ordenar el maestro de jugadores. Si no se puede, se avisa y se
  //    sigue con el archivo tal cual (no se pierde nada).
  console.log('\n▶ Ordenando jugadores…');
  try {
    ordenarArchivo({ silencio: true });
  } catch (e) {
    console.log(`  ⚠ No se ha ordenado data-jugadores.js: ${e.message}`);
  }

  // 3b. Revisar partidos: corrige lo seguro y avisa de lo dudoso.
  console.log('\n▶ Revisando partidos…');
  try {
    run('node generador/revisar-partidos.js --aplicar');
  } catch (e) {
    console.log('  ⚠ No se han podido revisar los partidos; se sigue igual.');
  }

  // 4. Generar sobre la versión al día.
  generar();

  // 4b. Revisión completa: con un fallo grave no se sube nada.
  if (process.argv.includes('--sin-revisar')) {
    console.log('\n⚠ Subiendo SIN revisar el proyecto (--sin-revisar).');
  } else {
    console.log('\n▶ Revisando todo el proyecto…');
    try {
      run('node generador/revisar-todo.js');
    } catch (e) {
      parar(
        'No se ha subido nada: la revisión ha encontrado fallos graves (mira arriba).\n' +
          '  Pásale la lista a Claude: te dirá la mejor solución de cada uno y los\n' +
          '  arreglará cuando los apruebes. Después, vuelve a hacer npm run subir.',
      );
    }
  }

  // 5. Commit (si hay algo) y subida, con reintento si GitHub cambió entretanto.
  run('git add -A', { silencio: true });
  if (intentar('git diff --cached --quiet')) {
    console.log('\n✔ No hay cambios que subir.');
    process.exit(0);
  }
  run(`git commit -q -m "${MENSAJE}"`);

  for (let intento = 1; intento <= 3; intento++) {
    console.log('\n▶ Subiendo a GitHub…');
    if (intentar('git push origin main')) {
      console.log('\n✔ Subido correctamente.');
      process.exit(0);
    }
    console.log('  GitHub tiene cambios nuevos; juntándolos y reintentando…');
    if (!intentar('git pull --rebase origin main')) resolverRebase();
  }
  parar('No se ha podido subir tras varios intentos.');
}

main();
