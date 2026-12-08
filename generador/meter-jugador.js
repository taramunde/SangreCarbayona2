#!/usr/bin/env node
/* ===================================
   METER-JUGADOR.JS — `npm run meter-jugador -- "archivo.txt"`

   Mete un jugador en una temporada del histórico (js/data-historico.js)
   a partir del txt del scraping. Del txt SOLO se usa, de cada partido:
     fecha, minutos, goles, asistencias, amarilla, roja
   y de la cabecera: codigo, dorsal, posicion, enClubDesde,
   contratoHasta (y estado, si lo lleva).

   Todo lo demás del partido (jornada, competición, nombres de los
   equipos, marcador, resultado...) se copia de los partidos que YA hay
   en esa temporada (porteros, entrenadores, otros jugadores), buscando
   por la fecha. Por eso la jornada puede ir vacía y los nombres de los
   equipos pueden venir como sea.

   Avisa (y no mete nada) si:
     - una fecha no es ningún partido de esa temporada,
     - el marcador del txt no coincide con el de la web,
     - el jugador ya está en esa temporada o no tiene ficha en
       js/data-jugadores.js.

   Minutos 0 → se ponen 1 (entró al final y no se sabe el minuto).

   Uso:
     npm run meter-jugador -- "archivo.txt"            → solo enseña lo que haría
     npm run meter-jugador -- "archivo.txt" --aplicar  → lo mete de verdad
   Un txt puede llevar varios jugadores pegados uno detrás de otro, y
   se pueden pasar varios txt. Si alguno tiene errores, con --aplicar
   no se mete NINGUNO (todo o nada).

   `npm run subir` lo hace solo con excel/jugador.txt: si tiene algo,
   mete los jugadores y, si todo va bien, deja el archivo vacío; si hay
   errores, para la subida sin cambiar nada.
   =================================== */

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const RAIZ = path.join(__dirname, '..');
const HISTORICO = path.join(RAIZ, 'js', 'data-historico.js');
const OVIEDO = 'Real Oviedo';

const args = process.argv.slice(2);
const APLICAR = args.includes('--aplicar');
const archivos = args.filter((a) => !a.startsWith('--'));
if (!archivos.length) {
  console.error('Uso: npm run meter-jugador -- "archivo.txt" [--aplicar]');
  process.exit(1);
}

// Campos del partido que son del jugador (el resto se copia de la temporada).
const PROPIOS = ['minutos', 'goles', 'asistencias', 'amarilla', 'roja'];
const SECCION = {
  Portero: 'PORTEROS',
  Defensa: 'DEFENSAS',
  Centrocampista: 'CENTROCAMPISTAS',
  Delantero: 'DELANTEROS',
};

// Sección (// DEFENSAS, // CENTROCAMPISTAS…) donde va el jugador. Manda la
// posición que trae el txt ("Mediocentro", "Extremo Izquierdo"…): se mira
// en qué sección está esa misma posición en el resto del histórico. Si no
// aparece, se usa la posición de esa temporada en data-jugadores
// (posiciones por años) y, si no, la general de su ficha.
function seccionDe(posTxt, maestro, tid) {
  if (posTxt) {
    const cuenta = {};
    let actual = null;
    for (const l of fs.readFileSync(HISTORICO, 'utf8').split(/\r?\n/)) {
      const c = l.trim().match(/^\/\/ (PORTEROS|DEFENSAS|CENTROCAMPISTAS|DELANTEROS)\b/);
      if (c) actual = c[1];
      else if (/^\s*\],/.test(l)) actual = null;
      const m = actual && l.match(/posicion: "([^"]*)"/);
      if (m && m[1] === posTxt) cuenta[actual] = (cuenta[actual] || 0) + 1;
    }
    const mejor = Object.entries(cuenta).sort((x, y) => y[1] - x[1])[0];
    if (mejor) return mejor[0];
  }
  const anio = parseInt(tid, 10);
  const porAnio = (maestro.posiciones || []).find((p) => p.desde <= anio && anio < p.hasta);
  return SECCION[(porAnio || maestro).posicion] || SECCION[maestro.posicion];
}

function cargarDatos() {
  const ctx = { window: {}, console, localStorage: { getItem: () => 'es' } };
  vm.createContext(ctx);
  ['data-club', 'data-jugadores', 'data-temporada-actual', 'data-historico'].forEach((f) =>
    vm.runInContext(fs.readFileSync(path.join(RAIZ, 'js', f + '.js'), 'utf8'), ctx, { filename: f }),
  );
  return ctx.window.CLUB_DATA;
}

// Temporada de una fecha: de julio a junio.
function temporadaDe(fecha) {
  const [a, m] = fecha.split('-').map(Number);
  const ini = m >= 7 ? a : a - 1;
  return `${ini}-${String((ini + 1) % 100).padStart(2, '0')}`;
}

// Partido de referencia por fecha: el valor que más se repite en las copias.
function referencias(temp) {
  const copias = new Map();
  const add = (p) => {
    if (!copias.has(p.fecha)) copias.set(p.fecha, []);
    copias.get(p.fecha).push(p);
  };
  (temp.jugadores || []).forEach((j) => (j.partidos || []).forEach(add));
  (temp.cuerpoTecnico || []).forEach((c) => (c.partidos || []).forEach(add));
  const ref = new Map();
  copias.forEach((lista, fecha) => {
    const p = {};
    const claves = [...new Set(lista.flatMap((x) => Object.keys(x)))].filter(
      (k) => k !== 'id' && !PROPIOS.includes(k) && k !== 'golesPropia',
    );
    claves.forEach((k) => {
      const votos = new Map();
      lista.forEach((x) => {
        if (x[k] === undefined || x[k] === '') return;
        const v = JSON.stringify(x[k]);
        votos.set(v, (votos.get(v) || 0) + 1);
      });
      const gana = [...votos].sort((a, b) => b[1] - a[1])[0];
      if (gana) p[k] = JSON.parse(gana[0]);
    });
    ref.set(fecha, p);
  });
  return ref;
}

const valor = (v) => (typeof v === 'string' ? JSON.stringify(v) : String(v));

const D = cargarDatos();
let L = fs.readFileSync(HISTORICO, 'utf8').split('\n');
let hayErrores = false;

// Cada txt puede llevar uno o varios jugadores seguidos ({...}, {...}, ...).
const jugadores = [];
for (const archivo of archivos) {
  const txt = fs.readFileSync(archivo, 'utf8').trim().replace(/,\s*$/, '');
  if (!txt) continue;
  try {
    vm.runInNewContext('[' + txt + ']').forEach((j) => jugadores.push(j));
  } catch (e) {
    console.log(`\n── ${archivo}\n  ✖ No se entiende el txt: ${e.message}`);
    console.log('  (¿falta o sobra alguna llave o coma al pegar?)');
    hayErrores = true;
  }
}
if (!jugadores.length && !hayErrores) console.log('No hay ningún jugador en el txt.');

for (const j of jugadores) {
  console.log(`\n── ${j.codigo || j.id || '(sin código)'}`);
  const errores = [];
  const avisos = [];
  const cod = j.codigo || j.id;
  const maestro = D.jugadoresMaestro[cod];
  if (!maestro) {
    // ¿Se parece a alguno que sí existe? (p. ej. falta "jose-" delante, o
    // se ha cambiado el nombre). Se comparan las partes del código.
    const partes = String(cod).split('-');
    const parecidos = Object.keys(D.jugadoresMaestro)
      .map((k) => ({ k, n: k.split('-').filter((p) => partes.includes(p)).length }))
      .filter((x) => x.n >= Math.min(2, partes.length))
      .sort((a, b) => b.n - a.n)
      .slice(0, 3)
      .map((x) => x.k);
    errores.push(
      `"${cod}" no tiene ficha en js/data-jugadores.js` +
        (parecidos.length
          ? ` — ¿es ${parecidos.map((p) => `"${p}"`).join(' o ')}? Pon ese código en id y codigo del txt.`
          : ' (mételo antes con la plantilla)'),
    );
  }
  const partidos = (j.partidos || []).slice().sort((a, b) => a.fecha.localeCompare(b.fecha));
  if (!partidos.length) errores.push('no trae partidos');
  const temps = [...new Set(partidos.map((p) => temporadaDe(p.fecha)))];
  if (temps.length > 1) errores.push('trae partidos de varias temporadas: ' + temps.join(', '));
  const tid = temps[0];
  const temp = D.temporadas[tid];
  if (!temp) errores.push(`la temporada ${tid} no existe en el histórico`);
  if (tid === D.temporadaActualId) errores.push('es la temporada actual: este script es solo para el histórico');
  if (temp && temp.jugadores.some((x) => x.id === cod)) errores.push(`ya está en la temporada ${tid}`);
  if (jugadores.filter((x) => (x.codigo || x.id) === cod).length > 1) errores.push('está repetido en el txt');
  const ref = temp ? referencias(temp) : new Map();

  const vistas = new Set();
  const salida = [];
  partidos.forEach((p) => {
    if (vistas.has(p.fecha)) return errores.push(`partido repetido el ${p.fecha}`);
    vistas.add(p.fecha);
    const r = ref.get(p.fecha);
    if (!r) return errores.push(`${p.fecha} (${p.local} - ${p.visitante}) no es ningún partido de la temporada ${tid}`);
    // El marcador y el lado del Oviedo tienen que coincidir.
    const oviLocalTxt = p.local === OVIEDO;
    const oviLocalRef = r.local === OVIEDO;
    if (oviLocalTxt !== oviLocalRef || p.golesLocal !== r.golesLocal || p.golesVisitante !== r.golesVisitante)
      errores.push(
        `${p.fecha}: el txt dice ${p.local} ${p.golesLocal}-${p.golesVisitante} ${p.visitante}, la web ${r.local} ${r.golesLocal}-${r.golesVisitante} ${r.visitante}`,
      );
    const n = { id: 0, ...r };
    let min = Number(p.minutos) || 0;
    if (min === 0) {
      avisos.push(`${p.fecha}: 0 minutos → 1`);
      min = 1;
    }
    n.minutos = min;
    n.goles = Number(p.goles) || 0;
    n.asistencias = Number(p.asistencias) || 0;
    n.amarilla = !!p.amarilla;
    n.roja = !!p.roja;
    const og = r.local === OVIEDO ? r.golesLocal : r.golesVisitante;
    if (maestro && maestro.posicion !== 'Portero' && n.goles > og)
      errores.push(`${p.fecha}: ${n.goles} goles y el Oviedo marcó ${og}`);
    if (min > 120) avisos.push(`${p.fecha}: ${min} minutos`);
    salida.push(n);
  });
  // Partidos de la temporada que el jugador NO jugó (para que lo veas).
  salida.forEach((n, i) => (n.id = i + 1));

  const tot = (k) => salida.reduce((s, x) => s + (typeof x[k] === 'boolean' ? +x[k] : x[k]), 0);
  console.log(
    `  ${maestro ? maestro.apodo || maestro.nombre : cod} (${cod}) · ${tid} · dorsal ${j.dorsal} · ${j.posicion}`,
  );
  salida.forEach((n) =>
    console.log(
      `   ${String(n.id).padStart(2)} ${String(n.jornada).padEnd(26)} ${n.fecha} ${n.local} ${n.golesLocal}-${n.golesVisitante} ${n.visitante} | ${n.minutos}'` +
        (n.goles ? ` | ${n.goles} gol${n.goles > 1 ? 'es' : ''}` : '') +
        (n.asistencias ? ` | ${n.asistencias} asist.` : '') +
        (n.amarilla ? ' | amarilla' : '') +
        (n.roja ? ' | ROJA' : ''),
    ),
  );
  console.log(
    `  Total: ${salida.length} partidos, ${tot('minutos')}', ${tot('goles')} goles, ${tot('asistencias')} asist., ${tot('amarilla')} amarillas, ${tot('roja')} rojas`,
  );
  avisos.forEach((a) => console.log('  ⚠ ' + a));
  if (errores.length) {
    errores.forEach((e) => console.log('  ✖ ' + e));
    console.log('  → NO se mete.');
    hayErrores = true;
    continue;
  }

  // Línea del jugador, con el mismo formato que el resto del histórico.
  const cab = ['posicion', 'enClubDesde', 'contratoHasta', 'estado']
    .filter((k) => j[k] !== undefined && j[k] !== '')
    .map((k) => `${k}: ${valor(j[k])}`)
    .join(', ');
  const ps = salida.map((n) => '{ ' + Object.entries(n).map(([k, v]) => `${k}: ${valor(v)}`).join(', ') + ' }');
  const linea = `    { id: "${cod}", codigo: "${cod}", dorsal: ${valor(j.dorsal)}, ${cab}, stats: {}, partidos: [ ${ps.join(', ')}, ] }, `;

  const ini = L.findIndex((l) => l.startsWith(`CLUB_DATA.temporadas['${tid}']`));
  const fin = L.findIndex((l, k) => k > ini && l.startsWith('};'));
  const seccion = seccionDe(j.posicion, maestro, tid);
  const sec = L.findIndex((l, k) => k > ini && k < fin && l.trim() === '// ' + seccion);
  if (sec < 0) {
    console.log(`  ✖ No encuentro la sección // ${seccion} en ${tid}`);
    hayErrores = true;
    continue;
  }
  const finSec = L.findIndex((l, k) => k > sec && (/^\s*\/\/ /.test(l) || /^\s*\],/.test(l)));
  const num = (s) => (isNaN(+s) ? 999 : +s);
  let pos = sec + 1;
  for (let k = sec + 1; k < finSec; k++) {
    const m = L[k].match(/dorsal: ("[^"]*"|\d+)/);
    if (m && num(JSON.parse(m[1])) <= num(j.dorsal)) pos = k + 1;
  }
  // Quita una línea vacía de relleno si la sección estaba vacía.
  if (L[pos] !== undefined && L[pos].trim() === '' && pos < finSec) L.splice(pos, 1);
  L.splice(pos, 0, linea);
  console.log(`  ✔ ${APLICAR ? 'Metido' : 'Se metería'} en ${seccion} de ${tid}`);
}

if (APLICAR && hayErrores) {
  // Todo o nada: si algún jugador falla no se guarda ninguno.
  console.log('\n✖ Hay errores: no se ha metido NINGÚN jugador. Corrige el txt y vuelve a probar.');
} else if (APLICAR && jugadores.length) {
  fs.writeFileSync(HISTORICO, L.join('\n'));
  console.log(`\nGuardado js/data-historico.js (${jugadores.length} jugador${jugadores.length > 1 ? 'es' : ''})`);
} else if (!APLICAR) {
  console.log('\nSolo revisión: no se ha cambiado nada. Para meterlo de verdad, añade --aplicar.');
}
if (hayErrores) process.exitCode = 1;
