#!/usr/bin/env node
/**
 * probar-autodefinido.js — genera varios autodefinidos y comprueba que
 * están bien: solo palabras del Oviedo, ninguna repetida, todas con
 * definición junto a su primera letra, ninguna letra suelta ni pegada a
 * otra (eso formaría palabras que no existen) y como mucho dos
 * definiciones por casilla.
 *
 * Uso: node generador/probar-autodefinido.js [cuántos] [tamaño]
 *      (tamaño: pequeno, mediano o grande; por defecto, los tres)
 */
const motor = require('../js/autodefinido/motor.js');
const ovi = require('../js/autodefinido/banco-oviedo.js').entradas;

const cuantos = parseInt(process.argv[2] || '10', 10);
const tamanos = process.argv[3] ? [process.argv[3]] : ['pequeno', 'mediano', 'grande'];
const banco = new Map(ovi.map((e) => [e.p, e.d]));
let fallos = 0;

function revisar(p) {
  const errores = [];
  const vistas = new Set();
  const R = p.rejilla;
  const letra = (r, c) => r >= 0 && c >= 0 && r < p.filas && c < p.cols && R[r][c].tipo === 'letra';
  p.palabras.forEach((w) => {
    const defs = banco.get(w.sol);
    if (!defs) errores.push('no es del Oviedo ' + w.sol);
    else if (!defs.includes(w.texto)) errores.push('definición que no es suya ' + w.sol);
    if (vistas.has(w.sol)) errores.push('repetida ' + w.sol);
    vistas.add(w.sol);
    if (w.celdas.map(([r, c]) => R[r][c].sol).join('') !== w.sol) errores.push('letras mal ' + w.sol);
    const [r0, c0] = w.celdas[0];
    const esperado =
      w.dir === 'h' ? (c0 > 0 ? [r0, c0 - 1] : [r0 - 1, 0]) : r0 > 0 ? [r0 - 1, c0] : [0, c0 - 1];
    if (w.def.r !== esperado[0] || w.def.c !== esperado[1]) errores.push('definición fuera de sitio ' + w.sol);
    const [rf, cf] = w.celdas[w.celdas.length - 1];
    if (w.dir === 'h' ? letra(rf, cf + 1) : letra(rf + 1, cf)) errores.push('pegada al final ' + w.sol);
  });
  R.forEach((fila, r) =>
    fila.forEach((x, c) => {
      if (x.tipo === 'def') {
        if (x.defs.length > 2) errores.push(`casilla ${r},${c} con ${x.defs.length} definiciones`);
        if (!x.defs.length) errores.push(`casilla ${r},${c} sin definición`);
      } else if (x.tipo === 'letra') {
        const enH = x.h !== null && x.h !== undefined;
        const enV = x.v !== null && x.v !== undefined;
        if (!enH && !enV) errores.push(`letra ${r},${c} suelta`);
        if (!enH && (letra(r, c - 1) || letra(r, c + 1))) errores.push(`letra ${r},${c} pegada en horizontal`);
        if (!enV && (letra(r - 1, c) || letra(r + 1, c))) errores.push(`letra ${r},${c} pegada en vertical`);
      } else if (x.tipo !== 'escudo') errores.push(`casilla ${r},${c} rara`);
    }),
  );
  return errores;
}

for (const t of tamanos) {
  let ok = 0;
  let tiempo = 0;
  let maximo = 0;
  let letras = 0;
  let escudos = 0;
  let celdas = 0;
  let palabras = 0;
  for (let n = 1; n <= cuantos; n++) {
    const t0 = Date.now();
    const p = motor.crear(n, t, [ovi]);
    const ms = Date.now() - t0;
    tiempo += ms;
    maximo = Math.max(maximo, ms);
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
    p.rejilla.forEach((f) => f.forEach((x) => (x.tipo === 'letra' ? letras++ : x.tipo === 'escudo' ? escudos++ : 0)));
    celdas += p.filas * p.cols;
    palabras += p.palabras.length;
    if (n === 1) {
      console.log(`\n${t} nº 1 (${ms} ms):`);
      p.rejilla.forEach((f) =>
        console.log('   ' + f.map((x) => (x.tipo === 'def' ? '■' : x.tipo === 'escudo' ? '·' : x.sol)).join(' ')),
      );
    }
  }
  console.log(
    `${t}: ${ok}/${cuantos} bien · media ${Math.round(tiempo / cuantos)} ms (máx. ${maximo}) · ${Math.round(palabras / Math.max(ok, 1))} palabras · letras ${Math.round((100 * letras) / celdas)} % · escudos ${Math.round((100 * escudos) / celdas)} %`,
  );
}

if (fallos) {
  console.log(`\n✖ ${fallos} autodefinidos con fallos`);
  process.exit(1);
}
console.log('\n✔ Todos bien');
