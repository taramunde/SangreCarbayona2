#!/usr/bin/env node
/**
 * ordenar-jugadores.js — ordena CLUB_DATA.jugadoresMaestro en
 * js/data-jugadores.js. Lo ejecuta `npm run subir` antes de generar
 * (y se puede lanzar a mano con `npm run ordenar-jugadores`).
 *
 * - Cada jugador va a la sección de su `posicion` (PORTEROS, DEFENSAS,
 *   CENTROCAMPISTAS, DELANTEROS), da igual dónde lo hayas escrito.
 * - Dentro de cada sección, por orden alfabético del apodo (acentos y
 *   mayúsculas no cuentan: Álvaro va con la A). Si dos jugadores
 *   comparten apodo, desempata el código.
 * - Los comentarios que haya justo encima de un jugador viajan con él.
 * - No cambia ningún dato: antes de guardar comprueba que el archivo
 *   resultante carga exactamente los mismos jugadores y entrenadores.
 *   Si algo no cuadra (posición desconocida, bloque raro…), avisa y deja
 *   el archivo como estaba.
 */

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const RAIZ = path.join(__dirname, '..');
const ARCHIVO = path.join(RAIZ, 'js', 'data-jugadores.js');

const SECCIONES = [
  ['PORTEROS', 'Portero'],
  ['DEFENSAS', 'Defensa'],
  ['CENTROCAMPISTAS', 'Centrocampista'],
  ['DELANTEROS', 'Delantero'],
];
const SECCION_DE = Object.fromEntries(SECCIONES.map(([s, p]) => [p, s]));
const comparar = new Intl.Collator('es', { sensitivity: 'base' }).compare;

function cargar(fuente) {
  const ctx = { window: {} };
  vm.createContext(ctx);
  const club = fs
    .readFileSync(path.join(RAIZ, 'js', 'data-club.js'), 'utf8')
    .replace(/^const CLUB_DATA/m, 'var CLUB_DATA');
  vm.runInContext(club, ctx);
  vm.runInContext(fuente, ctx);
  return ctx.CLUB_DATA;
}

const firma = (o) =>
  JSON.stringify(
    Object.keys(o || {})
      .sort()
      .map((k) => [k, o[k]]),
  );

function ordenar(fuente) {
  const NL = fuente.includes('\r\n') ? '\r\n' : '\n';
  const L = fuente.split(/\r?\n/);
  const ini = L.findIndex((l) => /^CLUB_DATA\.jugadoresMaestro\s*=\s*\{/.test(l));
  const fin = L.findIndex((l, i) => i > ini && /^\};/.test(l));
  if (ini < 0 || fin < 0) throw new Error('no encuentro el bloque jugadoresMaestro');

  const cabeceras = {};
  const jugadores = [];
  let comentarios = [];
  for (let i = ini + 1; i < fin; i++) {
    const l = L[i];
    const sec = l.match(/^\s*\/\/ ── (\S+) ─/);
    if (sec) {
      cabeceras[sec[1]] = l;
      comentarios = [];
      continue;
    }
    if (/^\s*\/\//.test(l)) {
      comentarios.push(l);
      continue;
    }
    if (!l.trim()) continue;
    const m = l.match(/^  (?:'([^']+)'|([A-Za-z0-9_$]+)): \{\s*$/);
    if (!m) throw new Error(`línea ${i + 1} no parece el inicio de un jugador:\n  ${l}`);
    let j = i;
    while (j < fin && !/^  \},?\s*$/.test(L[j])) j++;
    if (j >= fin) throw new Error(`el jugador de la línea ${i + 1} no se cierra`);
    const bloque = L.slice(i, j + 1);
    bloque[bloque.length - 1] = '  },'; // por si al último le faltaba la coma
    const texto = bloque.join('\n');
    const posicion = (texto.match(/\n    posicion: '([^']+)'/) || [])[1];
    const apodo = (texto.match(/\n    apodo: '((?:[^'\\]|\\.)*)'/) || [])[1] || '';
    const codigo = m[1] || m[2];
    if (!SECCION_DE[posicion])
      throw new Error(`${codigo}: posición "${posicion || '(vacía)'}" desconocida`);
    jugadores.push({ codigo, apodo, seccion: SECCION_DE[posicion], lineas: [...comentarios, ...bloque] });
    comentarios = [];
    i = j;
  }
  if (comentarios.length) throw new Error('hay comentarios sueltos al final de jugadoresMaestro');

  const vistos = new Set();
  const repetidos = [];
  jugadores.forEach((j) => (vistos.has(j.codigo) ? repetidos.push(j.codigo) : vistos.add(j.codigo)));

  const cuerpo = [];
  SECCIONES.forEach(([sec], n) => {
    if (n) cuerpo.push('');
    cuerpo.push(cabeceras[sec] || `  // ── ${sec} ${'─'.repeat(Math.max(3, 52 - sec.length))}`);
    jugadores
      .filter((j) => j.seccion === sec)
      .sort((a, b) => comparar(a.apodo, b.apodo) || comparar(a.codigo, b.codigo))
      .forEach((j) => cuerpo.push('', ...j.lineas));
  });
  const nueva = [...L.slice(0, ini + 1), ...cuerpo, '', ...L.slice(fin)].join(NL);
  return { nueva, total: jugadores.length, repetidos };
}

function ordenarArchivo({ silencio = false } = {}) {
  const original = fs.readFileSync(ARCHIVO, 'utf8');
  const { nueva, total, repetidos } = ordenar(original);
  const a = cargar(original);
  const b = cargar(nueva);
  if (
    firma(a.jugadoresMaestro) !== firma(b.jugadoresMaestro) ||
    firma(a.entrenadorMaestro) !== firma(b.entrenadorMaestro)
  )
    throw new Error('al ordenar cambiarían los datos; no se toca el archivo');
  repetidos.forEach((c) =>
    console.log(`  ⚠ "${c}" está repetido en jugadoresMaestro (vale el último); conviene quitar uno`),
  );
  if (nueva === original) {
    if (!silencio) console.log(`✔ jugadoresMaestro ya estaba en orden (${total} jugadores).`);
    return false;
  }
  fs.writeFileSync(ARCHIVO, nueva);
  console.log(`✔ jugadoresMaestro ordenado (${total} jugadores).`);
  return true;
}

module.exports = { ordenarArchivo, ordenar };

if (require.main === module) {
  try {
    ordenarArchivo();
  } catch (e) {
    console.error(`✖ No se ha ordenado data-jugadores.js: ${e.message}`);
    process.exit(1);
  }
}
