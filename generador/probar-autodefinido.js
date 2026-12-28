#!/usr/bin/env node
/**
 * probar-autodefinido.js — genera varios autodefinidos y comprueba que
 * están bien: rejilla llena, toda palabra existe y tiene definición,
 * ninguna repetida, ninguna casilla de definición vacía.
 *
 * Uso: node generador/probar-autodefinido.js [cuántos] [tamaño]
 *      (tamaño: pequeno, mediano o grande; por defecto, los tres)
 */
const motor = require('../js/autodefinido/motor.js');
const dic = require('../js/autodefinido/diccionario.js').entradas;
const ovi = require('../js/autodefinido/banco-oviedo.js').entradas;

const cuantos = parseInt(process.argv[2] || '10', 10);
const tamanos = process.argv[3] ? [process.argv[3]] : ['pequeno', 'mediano', 'grande'];
const listas = [dic, ovi];
const palabrasValidas = new Set([...dic, ...ovi].map((e) => e.p));
let fallos = 0;

function revisar(p) {
  const errores = [];
  const vistas = new Set();
  p.palabras.forEach((w) => {
    if (!palabrasValidas.has(w.sol)) errores.push('palabra desconocida ' + w.sol);
    if (vistas.has(w.sol)) errores.push('repetida ' + w.sol);
    vistas.add(w.sol);
    if (!w.texto) errores.push('sin definición ' + w.sol);
  });
  p.rejilla.forEach((fila, r) =>
    fila.forEach((x, c) => {
      if (x.tipo === 'def') {
        if (x.defs.length > 2) errores.push(`casilla ${r},${c} con ${x.defs.length} definiciones`);
        if (!x.defs.length && !(r === 0 && c === 0)) errores.push(`casilla ${r},${c} sin definición`);
      } else {
        const enH = x.h !== null && x.h !== undefined;
        const enV = x.v !== null && x.v !== undefined;
        if (!enH && !enV) errores.push(`letra ${r},${c} suelta`);
        if (r > 0 && c > 0 && (!enH || !enV)) errores.push(`letra ${r},${c} sin cruce`);
      }
    }),
  );
  return errores;
}

for (const t of tamanos) {
  let ok = 0;
  let tiempo = 0;
  let defs = 0;
  let celdas = 0;
  let oviedo = 0;
  let palabras = 0;
  for (let n = 1; n <= cuantos; n++) {
    const t0 = Date.now();
    const p = motor.crear(n, t, listas);
    const ms = Date.now() - t0;
    tiempo += ms;
    if (!p) {
      fallos++;
      console.log(`  ✖ ${t} nº ${n}: no se pudo generar (${ms} ms)`);
      continue;
    }
    const e = revisar(p);
    if (e.length) {
      fallos++;
      console.log(`  ✖ ${t} nº ${n}:`, e.slice(0, 5).join(' · '));
      continue;
    }
    ok++;
    p.rejilla.forEach((f) => f.forEach((x) => (x.tipo === 'def' ? defs++ : 0)));
    celdas += p.filas * p.cols;
    oviedo += p.nOviedo;
    palabras += p.palabras.length;
    if (n === 1) {
      console.log(`\n${t} nº 1 (intento ${p.intento}, ${ms} ms):`);
      p.rejilla.forEach((f) => console.log('   ' + f.map((x) => (x.tipo === 'def' ? '■' : x.sol)).join(' ')));
    }
  }
  console.log(
    `${t}: ${ok}/${cuantos} bien · media ${Math.round(tiempo / cuantos)} ms · definiciones ${Math.round((100 * defs) / celdas)} % de las casillas · del Oviedo ${Math.round((100 * oviedo) / palabras)} % de las palabras`,
  );
}
process.exit(fallos ? 1 : 0);
