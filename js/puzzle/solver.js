// ===================================
// RESOLVEDOR DEL PUZZLE DESLIZANTE (para las ayudas)
//
// resolver(tablero, n) → lista de casillas a las que va moviéndose el
// hueco hasta dejar el puzzle ordenado. tablero[casilla] = ficha, con
// la ficha n*n-1 como hueco y la ficha f en su sitio si está en la
// casilla f.
//
// Cómo lo hace (rápido hasta en 6×6), como lo haría una persona:
//   - Coloca la fila de arriba ficha a ficha (las dos últimas juntas)
//     y la "bloquea"; luego la columna de la izquierda igual. Repite
//     con el cuadrado que queda.
//   - Cada colocación es una búsqueda en anchura que solo sigue al
//     hueco y a 1–2 fichas, así que es pequeña.
//   - El 3×3 final se resuelve con el mínimo de movimientos.
// ===================================

function vecinos(c, n) {
  const r = Math.floor(c / n);
  const k = c % n;
  const v = [];
  if (r > 0) v.push(c - n);
  if (r < n - 1) v.push(c + n);
  if (k > 0) v.push(c - 1);
  if (k < n - 1) v.push(c + 1);
  return v;
}

// Mueve el hueco a la casilla "destino" (vecina) en el tablero.
function aplicar(tablero, hueco, destino) {
  tablero[hueco] = tablero[destino];
  tablero[destino] = tablero.length - 1;
}

// Búsqueda en anchura siguiendo solo al hueco y a 1–2 fichas concretas
// hasta que cada ficha esté en su casilla objetivo. Devuelve los
// destinos del hueco (y los aplica al tablero). El estado se guarda como
// un número (hueco + N·ficha1 + N²·ficha2) en arrays, así va rápido.
function colocar(tablero, n, fichas, objetivos, bloqueadas) {
  const N = n * n;
  const H = N - 1;
  const h0 = tablero.indexOf(H);
  const a0 = tablero.indexOf(fichas[0]);
  const dos = fichas.length > 1;
  const b0 = dos ? tablero.indexOf(fichas[1]) : 0;
  const oa = objetivos[0];
  const ob = dos ? objetivos[1] : 0;
  if (a0 === oa && (!dos || b0 === ob)) return [];
  const total = dos ? N * N * N : N * N;
  const padre = new Int32Array(total).fill(-1);
  const k0 = h0 + N * a0 + N * N * b0;
  padre[k0] = k0;
  let cola = [k0];
  let fin = -1;
  while (cola.length && fin < 0) {
    const sig = [];
    for (const k of cola) {
      const h = k % N;
      const a = Math.floor(k / N) % N;
      const b = Math.floor(k / (N * N));
      for (const d of vecinos(h, n)) {
        if (bloqueadas.has(d)) continue;
        let na = a;
        let nb = b;
        if (d === a) na = h;
        else if (dos && d === b) nb = h;
        const t = d + N * na + N * N * nb;
        if (padre[t] >= 0) continue;
        padre[t] = k;
        if (na === oa && (!dos || nb === ob)) {
          fin = t;
          break;
        }
        sig.push(t);
      }
      if (fin >= 0) break;
    }
    cola = sig;
  }
  if (fin < 0) throw new Error('sin solución parcial');
  const pasos = [];
  for (let k = fin; k !== k0; k = padre[k]) pasos.push(k % N);
  pasos.reverse();
  let h = h0;
  for (const d of pasos) {
    aplicar(tablero, h, d);
    h = d;
  }
  return pasos;
}

// 3×3 final (esquina de abajo a la derecha): búsqueda completa, con el
// estado guardado como número en base 9 (casilla de cada ficha).
const VEC3 = [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => {
  const r = Math.floor(i / 3);
  const c = i % 3;
  const v = [];
  if (r > 0) v.push(i - 3);
  if (r < 2) v.push(i + 3);
  if (c > 0) v.push(i - 1);
  if (c < 2) v.push(i + 1);
  return v;
});
const POT9 = [1, 9, 81, 729, 6561, 59049, 531441, 4782969, 43046721];

function resolverFinal(tablero, n) {
  const H = n * n - 1;
  const o = n - 3;
  const celdas = [];
  for (let r = o; r < n; r++) for (let c = o; c < n; c++) celdas.push(r * n + c);
  // pos[i] = casilla local donde está la ficha que va en la casilla local i
  const pos = new Array(9);
  celdas.forEach((cel, l) => {
    const ficha = tablero[cel];
    pos[celdas.indexOf(ficha)] = l;
  });
  const codificar = (p) => p.reduce((acc, v, i) => acc + v * POT9[i], 0);
  const meta = codificar([0, 1, 2, 3, 4, 5, 6, 7, 8]);
  const k0 = codificar(pos);
  if (k0 === meta) return [];
  const padre = new Map([[k0, -1]]);
  let cola = [k0];
  let fin = -1;
  while (cola.length && fin < 0) {
    const sig = [];
    for (const k of cola) {
      const h = Math.floor(k / POT9[8]) % 9; // casilla del hueco (ficha local 8)
      for (const d of VEC3[h]) {
        // ¿qué ficha está en d? buscarla
        let j = 0;
        for (; j < 8; j++) if (Math.floor(k / POT9[j]) % 9 === d) break;
        const t = k + (h - d) * POT9[j] + (d - h) * POT9[8];
        if (padre.has(t)) continue;
        padre.set(t, k);
        if (t === meta) {
          fin = t;
          break;
        }
        sig.push(t);
      }
      if (fin >= 0) break;
    }
    cola = sig;
  }
  if (fin < 0) throw new Error('sin solución');
  const pasos = [];
  for (let k = fin; k !== k0; k = padre.get(k)) pasos.push(celdas[Math.floor(k / POT9[8]) % 9]);
  pasos.reverse();
  let h = tablero.indexOf(H);
  for (const d of pasos) {
    aplicar(tablero, h, d);
    h = d;
  }
  return pasos;
}

export function resolver(tableroOriginal, n) {
  const tablero = tableroOriginal.slice();
  const bloqueadas = new Set();
  const pasos = [];
  const fijar = (fichas) => fichas.forEach((f) => bloqueadas.add(f));
  for (let o = 0; o < n - 3; o++) {
    // Fila o (de la columna o a la n-1)
    for (let c = o; c < n - 2; c++) {
      const f = o * n + c;
      pasos.push(...colocar(tablero, n, [f], [f], bloqueadas));
      fijar([f]);
    }
    const a = o * n + n - 2;
    const b = o * n + n - 1;
    pasos.push(...colocar(tablero, n, [a, b], [a, b], bloqueadas));
    fijar([a, b]);
    // Columna o (de la fila o+1 a la n-1)
    for (let r = o + 1; r < n - 2; r++) {
      const f = r * n + o;
      pasos.push(...colocar(tablero, n, [f], [f], bloqueadas));
      fijar([f]);
    }
    const p = (n - 2) * n + o;
    const q = (n - 1) * n + o;
    pasos.push(...colocar(tablero, n, [p, q], [p, q], bloqueadas));
    fijar([p, q]);
  }
  pasos.push(...resolverFinal(tablero, n));
  return pasos;
}
