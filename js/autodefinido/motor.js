/* ===================================
   AUTODEFINIDO / MOTOR.JS
   Construye un autodefinido completo (rejilla llena, sin huecos
   blancos) a partir de las palabras del diccionario general y del
   banco del Oviedo. Lo usa el juego (game.js) en el navegador y se
   puede probar en Node con generador/probar-autodefinido.js.

   Cómo es la rejilla (como en los autodefinidos de los periódicos):
   - La fila de arriba y la columna de la izquierda alternan casillas de
     definición y casillas de letra.
   - Cada casilla de definición lleva una o dos definiciones, cada una
     con su flecha: → (la palabra va a la derecha), ↓ (va hacia abajo)
     o flechas en ángulo ↴ (empieza al lado y baja) y ↳ (empieza debajo
     y va a la derecha), que solo se usan en los bordes.
   - Dentro de la rejilla, toda letra forma parte de una palabra
     horizontal y de otra vertical.

   El mismo número de autodefinido da siempre la misma rejilla, así se
   puede compartir ("autodefinido nº 1234").

   Sin import/export a propósito (igual que runs.js): sirve como
   <script> normal en el navegador y con require() en Node.
   =================================== */

(function (raiz) {
  // ── Azar con semilla (mulberry32): mismo número, misma rejilla ──
  function crearAzar(semilla) {
    let a = semilla >>> 0;
    return function () {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // ── Diccionario: une las entradas y monta el árbol de prefijos ──
  function prepararDiccionario(listas, maxLargo) {
    const porPalabra = new Map();
    listas.forEach((lista) =>
      (lista || []).forEach((e) => {
        if (!e || !e.p || e.p.length < 2 || e.p.length > maxLargo) return;
        if (!/^[A-ZÑ]+$/.test(e.p)) return;
        let x = porPalabra.get(e.p);
        if (!x) {
          x = { p: e.p, general: [], oviedo: [] };
          porPalabra.set(e.p, x);
        }
        const destino = e.tipo === 'oviedo' ? x.oviedo : x.general;
        e.d.forEach((d) => {
          if (!destino.includes(d)) destino.push(d);
        });
      }),
    );
    const palabras = [...porPalabra.values()];
    // Palabras de relleno pobre (formas verbales, siglas, símbolos): se usan
    // solo cuando hacen falta.
    const POBRE = /^(Del verbo|Símbolo del|Matrícula|.* romano$|.*, abreviad|.*, en siglas|.*, en inglés)/;
    palabras.forEach((w) => {
      w.pobre = !w.oviedo.length && w.general.every((d) => POBRE.test(d));
    });
    // Árbol de prefijos. "largos" guarda, en bits, cuántas letras le
    // pueden faltar a ese prefijo para cerrar una palabra (bit 0 = ya es
    // palabra). Sirve para no empezar palabras que no caben.
    const raizArbol = { h: Object.create(null), fin: false, largos: 0, cuenta: 0 };
    palabras.forEach((w) => {
      let nodo = raizArbol;
      const p = w.p;
      for (let i = 0; i < p.length; i++) {
        nodo.largos |= 1 << (p.length - i);
        nodo.cuenta++;
        const letra = p[i];
        if (!nodo.h[letra]) nodo.h[letra] = { h: Object.create(null), fin: false, largos: 0, cuenta: 0 };
        nodo = nodo.h[letra];
      }
      nodo.fin = true;
      nodo.largos |= 1;
      nodo.cuenta++;
    });
    const porLargo = [];
    palabras.forEach((w) => {
      (porLargo[w.p.length] = porLargo[w.p.length] || []).push(w);
    });
    // Índice para buscar rápido: indice[L][i][letra] = bits de las palabras
    // de L letras que tienen esa letra en la posición i.
    const indice = [];
    porLargo.forEach((lista, L) => {
      if (!lista) return;
      const n = Math.ceil(lista.length / 32);
      indice[L] = [];
      for (let i = 0; i < L; i++) indice[L][i] = Object.create(null);
      lista.forEach((w, j) => {
        for (let i = 0; i < L; i++) {
          const l = w.p[i];
          if (!indice[L][i][l]) indice[L][i][l] = new Uint32Array(n);
          indice[L][i][l][j >>> 5] |= 1 << (j & 31);
        }
      });
    });
    return { palabras, porPalabra, arbol: raizArbol, porLargo, indice };
  }

  function nodoDe(arbol, prefijo) {
    let n = arbol;
    for (let i = 0; i < prefijo.length; i++) {
      n = n.h[prefijo[i]];
      if (!n) return null;
    }
    return n;
  }

  /**
   * Intenta rellenar una rejilla. Devuelve null si se pasa del
   * presupuesto de pasos (entonces se prueba con otra semilla).
   *
   * Reglas:
   *  - Fila 0: definición en columnas pares, letra en impares.
   *  - Columna 0: definición en filas pares, letra en impares.
   *  - El resto se decide al rellenar, fila a fila y de izquierda a
   *    derecha, colocando palabras horizontales enteras; las verticales
   *    se van formando solas y se comprueban con el árbol de prefijos.
   *  - Toda definición tiene que definir algo: si no tiene letra a su
   *    derecha, necesita una letra debajo ("necesitaAbajo").
   */
  function intentar(dic, filas, cols, azar, opciones) {
    const presupuesto = opciones.presupuesto || 4000;
    const anchura = opciones.anchura || 8; // palabras que se prueban como mucho en cada hueco
    const pesoOviedo = opciones.pesoOviedo == null ? 0.6 : opciones.pesoOviedo;
    const pesoSalida = opciones.pesoSalida == null ? 0.35 : opciones.pesoSalida;
    const pesoPobre = opciones.pesoPobre == null ? 0.45 : opciones.pesoPobre;
    const ultima = filas - 1;
    const ARBOL = dic.arbol;
    const LETRAS = Object.keys(ARBOL.h);
    let pasos = 0;

    const celdas = Array.from({ length: filas }, () => Array(cols).fill(null));
    const nodo = Array(cols).fill(null); // nodo del árbol de la vertical en curso (null = vacía)
    const largo = Array(cols).fill(0); // letras de la vertical en curso
    const texto = Array(cols).fill('');
    const necesitaAbajo = Array(cols).fill(false);
    const usadas = new Set();

    function barajar(x) {
      for (let i = x.length - 1; i > 0; i--) {
        const j = Math.floor(azar() * (i + 1));
        const t = x[i];
        x[i] = x[j];
        x[j] = t;
      }
      return x;
    }

    // Letras que admite la columna k en la fila r.
    function letrasColumna(r, k) {
      if (k === 0) return null; // cualquiera: la columna 0 no forma verticales
      const n = nodo[k] || ARBOL;
      const res = [];
      const quedan = ultima - r;
      const mascara = (1 << (quedan + 1)) - 1;
      for (const l in n.h) {
        const h = n.h[l];
        if (r === ultima) {
          if (h.fin && largo[k] + 1 >= 2 && !usadas.has(texto[k] + l)) res.push(l);
        } else if (h.largos & mascara) res.push(l);
      }
      return res;
    }

    function ponerDefinicion(r, c) {
      if (c > 0 && necesitaAbajo[c]) return null;
      const izquierdaEsDef = c > 0 && celdas[r][c - 1] === '#';
      if (izquierdaEsDef && r === ultima) return null;
      if (c === cols - 1 && c > 0 && r === ultima) return null;
      let cerrada = null;
      if (c > 0 && largo[c]) {
        if (largo[c] === 1 || !nodo[c].fin || usadas.has(texto[c])) return null;
        cerrada = texto[c];
      }
      const antes = [nodo[c], largo[c], texto[c], necesitaAbajo[c], c - 1 >= 1 ? necesitaAbajo[c - 1] : null];
      celdas[r][c] = '#';
      nodo[c] = null;
      largo[c] = 0;
      texto[c] = '';
      if (cerrada) usadas.add(cerrada);
      if (izquierdaEsDef && c - 1 >= 1) necesitaAbajo[c - 1] = true;
      if (c > 0) necesitaAbajo[c] = c === cols - 1;
      return function deshacer() {
        celdas[r][c] = null;
        nodo[c] = antes[0];
        largo[c] = antes[1];
        texto[c] = antes[2];
        necesitaAbajo[c] = antes[3];
        if (antes[4] !== null) necesitaAbajo[c - 1] = antes[4];
        if (cerrada) usadas.delete(cerrada);
      };
    }

    function fila0(c) {
      if (c >= cols) return fila(1, 0);
      if (c % 2 === 0) {
        celdas[0][c] = '#';
        necesitaAbajo[c] = c === cols - 1 && c > 0;
        return fila0(c + 1);
      }
      const letras = barajar(letrasColumna(0, c)).slice(0, anchura);
      for (const l of letras) {
        if (++pasos > presupuesto) return false;
        celdas[0][c] = l;
        nodo[c] = ARBOL.h[l];
        largo[c] = 1;
        texto[c] = l;
        if (fila0(c + 1)) return true;
      }
      celdas[0][c] = null;
      nodo[c] = null;
      largo[c] = 0;
      texto[c] = '';
      return false;
    }

    // Palabras que caben en la fila r desde la columna c.
    function candidatas(r, c) {
      const permit = [];
      for (let k = c; k < cols; k++) {
        const ls = letrasColumna(r, k);
        if (ls && !ls.length) break;
        permit.push(ls);
      }
      const res = [];
      for (let L = permit.length; L >= 2; L--) {
        const lista = dic.porLargo[L];
        if (!lista) continue;
        const ind = dic.indice[L];
        const n = Math.ceil(lista.length / 32);
        let bits = null;
        for (let i = 0; i < L && (bits === null || bits.some((x) => x)); i++) {
          if (!permit[i]) continue; // columna 0: vale cualquier letra
          const u = new Uint32Array(n);
          for (const l of permit[i]) {
            const b = ind[i][l];
            if (b) for (let j = 0; j < n; j++) u[j] |= b[j];
          }
          if (bits === null) bits = u;
          else for (let j = 0; j < n; j++) bits[j] &= u[j];
        }
        for (let j = 0; j < lista.length; j++) {
          if (bits && !(bits[j >>> 5] & (1 << (j & 31)))) continue;
          const w = lista[j];
          if (!usadas.has(w.p)) res.push(w);
        }
      }
      return res;
    }

    function fila(r, c) {
      if (r >= filas) {
        for (let k = 1; k < cols; k++) if (necesitaAbajo[k] || largo[k] === 1) return false;
        return true;
      }
      if (c >= cols) return fila(r + 1, 0);
      if (++pasos > presupuesto) return false;

      if (c === 0 && r % 2 === 0) {
        const deshacer = ponerDefinicion(r, 0);
        if (!deshacer) return false;
        if (fila(r, 1)) return true;
        deshacer();
        return false;
      }

      // Elegir las mejores candidatas (algo de azar, preferencia por las del
      // Oviedo y por las largas).
      // "Salida": cuántas palabras pueden seguir por cada columna tras
      // esta palabra (si alguna columna se queda con muy pocas, mala señal).
      const salida = (w) => {
        if (r === ultima) return 0;
        let peor = 99;
        for (let i = 0; i < w.p.length; i++) {
          const k = c + i;
          if (k === 0) continue;
          const h = (nodo[k] || ARBOL).h[w.p[i]];
          const v = Math.log(1 + (h ? h.cuenta : 0));
          if (v < peor) peor = v;
        }
        return peor === 99 ? 0 : peor;
      };
      const lista = candidatas(r, c)
        .map((w) => ({
          w,
          k:
            azar() * 1.2 +
            (w.oviedo.length ? pesoOviedo : 0) +
            (w.p.length >= 4 ? 0.3 : 0) -
            (w.p.length === 2 ? 0.4 : 0) -
            (w.pobre ? pesoPobre : 0) +
            pesoSalida * salida(w),
        }))
        .sort((x, y) => y.k - x.k)
        .slice(0, anchura)
        .map((x) => x.w);
      const puedeDefinicion = c > 0;
      const posDef = puedeDefinicion ? Math.min(lista.length, 1 + Math.floor(azar() * 3)) : -1;
      const total = lista.length + (puedeDefinicion ? 1 : 0);
      for (let i = 0, iw = 0; i < total; i++) {
        if (pasos > presupuesto) return false;
        if (i === posDef) {
          const deshacer = ponerDefinicion(r, c);
          if (deshacer) {
            if (fila(r, c + 1)) return true;
            deshacer();
          }
          continue;
        }
        if (ponerPalabra(r, c, lista[iw++])) return true;
      }
      return false;
    }

    function ponerPalabra(r, c, w) {
      pasos++;
      const L = w.p.length;
      const guardado = [];
      for (let i = 0; i < L; i++) {
        const k = c + i;
        guardado.push([nodo[k], largo[k], texto[k], necesitaAbajo[k]]);
        celdas[r][k] = w.p[i];
        if (k > 0) {
          nodo[k] = (nodo[k] || ARBOL).h[w.p[i]];
          largo[k]++;
          texto[k] += w.p[i];
        }
        necesitaAbajo[k] = false;
      }
      usadas.add(w.p);
      const cerradas = [];
      let ok = true;
      if (r === ultima) {
        for (let i = 0; i < L && ok; i++) {
          const k = c + i;
          if (k === 0) continue;
          const p = texto[k];
          if (usadas.has(p) || cerradas.includes(p)) ok = false;
          else cerradas.push(p);
        }
      }
      let res = false;
      if (ok) {
        cerradas.forEach((p) => usadas.add(p));
        const fin = c + L;
        if (fin >= cols) res = fila(r + 1, 0);
        else {
          const deshacer = ponerDefinicion(r, fin);
          if (deshacer) {
            res = fila(r, fin + 1);
            if (!res) deshacer();
          }
        }
        if (!res) cerradas.forEach((p) => usadas.delete(p));
      }
      if (res) return true;
      for (let i = 0; i < L; i++) {
        const k = c + i;
        celdas[r][k] = null;
        [nodo[k], largo[k], texto[k], necesitaAbajo[k]] = guardado[i];
      }
      usadas.delete(w.p);
      return false;
    }

    if (!fila0(0)) return null;
    return { celdas, pasos };
  }

  // ── Una vez rellena: palabras, definiciones y flechas ──
  function montarPuzzle(dic, celdas, azar, numero) {
    const filas = celdas.length;
    const cols = celdas[0].length;
    const esLetra = (r, c) => r >= 0 && r < filas && c >= 0 && c < cols && celdas[r][c] !== '#';
    const palabras = [];
    // Horizontales
    for (let r = 0; r < filas; r++) {
      for (let c = 0; c < cols; c++) {
        if (!esLetra(r, c) || esLetra(r, c - 1)) continue;
        let k = c;
        while (esLetra(r, k)) k++;
        if (k - c < 2) continue;
        const def = c > 0 ? { r, c: c - 1, flecha: 'derecha' } : { r: r - 1, c: 0, flecha: 'abajo-derecha' };
        palabras.push({ dir: 'h', r, c, largo: k - c, def });
      }
    }
    // Verticales
    for (let c = 0; c < cols; c++) {
      for (let r = 0; r < filas; r++) {
        if (!esLetra(r, c) || esLetra(r - 1, c)) continue;
        let k = r;
        while (esLetra(k, c)) k++;
        if (k - r < 2) continue;
        const def = r > 0 ? { r: r - 1, c, flecha: 'abajo' } : { r: 0, c: c - 1, flecha: 'derecha-abajo' };
        palabras.push({ dir: 'v', r, c, largo: k - r, def });
      }
    }
    const rejilla = celdas.map((fila) =>
      fila.map((x) => (x === '#' ? { tipo: 'def', defs: [] } : { tipo: 'letra', sol: x })),
    );
    let nOviedo = 0;
    palabras.forEach((p, i) => {
      p.id = i;
      p.celdas = [];
      for (let j = 0; j < p.largo; j++) p.celdas.push(p.dir === 'h' ? [p.r, p.c + j] : [p.r + j, p.c]);
      p.sol = p.celdas.map(([r, c]) => celdas[r][c]).join('');
      const w = dic.porPalabra.get(p.sol);
      // Si es palabra del Oviedo, casi siempre se usa su definición oviedista.
      let lista = w.general;
      if (w.oviedo.length && (!w.general.length || azar() < 0.75)) lista = w.oviedo;
      const buenas = lista.filter((d) => !/^(Del verbo|Símbolo del|Matrícula)/.test(d));
      const deEstas = buenas.length ? buenas : lista;
      p.texto = deEstas[Math.floor(azar() * deEstas.length)];
      p.oviedo = lista === w.oviedo;
      if (p.oviedo) nOviedo++;
      const celdaDef = rejilla[p.def.r][p.def.c];
      celdaDef.defs.push({ palabra: i, flecha: p.def.flecha, texto: p.texto });
    });
    // Orden dentro de la casilla: arriba la que va a la derecha.
    const ORDEN = { derecha: 0, 'derecha-abajo': 1, abajo: 2, 'abajo-derecha': 3 };
    rejilla.forEach((fila) =>
      fila.forEach((x) => {
        if (x.tipo === 'def') x.defs.sort((a, b) => ORDEN[a.flecha] - ORDEN[b.flecha]);
      }),
    );
    rejilla.forEach((fila, r) =>
      fila.forEach((x, c) => {
        if (x.tipo !== 'letra') return;
        x.h = null;
        x.v = null;
      }),
    );
    palabras.forEach((p) =>
      p.celdas.forEach(([r, c]) => {
        rejilla[r][c][p.dir] = p.id;
      }),
    );
    return { numero, filas, cols, rejilla, palabras, nOviedo };
  }

  const TAMANOS = {
    pequeno: { filas: 9, cols: 8 },
    mediano: { filas: 11, cols: 10 },
    grande: { filas: 12, cols: 11 },
  };

  let cacheDic = null;
  function diccionario(listas, maxLargo) {
    if (!cacheDic || cacheDic.maxLargo !== maxLargo || cacheDic.listas !== listas) {
      cacheDic = { maxLargo, listas, dic: prepararDiccionario(listas, maxLargo) };
    }
    return cacheDic.dic;
  }

  /**
   * Crea el autodefinido número `numero` del tamaño indicado.
   * listas: arrays de entradas {p, d:[...], tipo}.
   */
  function crear(numero, tamano, listas, opciones) {
    opciones = opciones || {};
    const t = TAMANOS[tamano] || TAMANOS.mediano;
    const dic = diccionario(listas, Math.max(t.filas, t.cols));
    const base = (numero * 2654435761 + (tamano === 'grande' ? 7 : tamano === 'pequeno' ? 3 : 5)) >>> 0;
    const maxIntentos = opciones.intentos || 400;
    for (let i = 0; i < maxIntentos; i++) {
      const azar = crearAzar(base + i * 977);
      const res = intentar(dic, t.filas, t.cols, azar, opciones);
      if (res) {
        const puzzle = montarPuzzle(dic, res.celdas, azar, numero);
        puzzle.tamano = tamano;
        puzzle.intento = i;
        puzzle.pasos = res.pasos;
        return puzzle;
      }
    }
    return null;
  }

  const api = { crear, TAMANOS, prepararDiccionario };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else raiz.AutodefinidoMotor = api;
})(typeof window !== 'undefined' ? window : globalThis);
