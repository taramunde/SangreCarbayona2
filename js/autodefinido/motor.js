/* ===================================
   AUTODEFINIDO / MOTOR.JS
   Construye un autodefinido SOLO con palabras del Real Oviedo
   (js/autodefinido/banco-oviedo.js, que sale de los datos de la web,
   la historia, el palmarés, el Quiz Carbayón y Wikipedia).

   Cómo es la rejilla:
   - Cada palabra tiene su definición en la casilla de al lado: a la
     izquierda si va en horizontal (→) o encima si va en vertical (↓).
     En los bordes se usan flechas en ángulo: ↴ (empieza a la derecha de
     la definición y baja) y ↳ (empieza debajo y va a la derecha).
   - Una casilla de definición lleva como mucho dos definiciones.
   - Las palabras se cruzan entre sí lo más posible. Como solo hay
     palabras del Oviedo (casi todas largas), no todas las letras se
     cruzan, y las casillas que sobran llevan el escudo.
   - Se prueban muchas colocaciones y se queda la más apretada.

   El mismo número de autodefinido da siempre la misma rejilla (mientras
   no cambie la lista de palabras), así se puede compartir.

   Sin import/export a propósito: sirve como <script> normal en el
   navegador, dentro del trabajador (trabajador.js) y con require() en
   Node (generador/probar-autodefinido.js).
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

  // ── Palabras: une las entradas repetidas e indexa por letra ──
  function prepararPalabras(listas, maxLargo) {
    const porPalabra = new Map();
    listas.forEach((lista) =>
      (lista || []).forEach((e) => {
        if (!e || !e.p || e.p.length < 3 || e.p.length > maxLargo) return;
        if (!/^[A-ZÑ]+$/.test(e.p)) return;
        let x = porPalabra.get(e.p);
        if (!x) {
          x = { p: e.p, d: [] };
          porPalabra.set(e.p, x);
        }
        (e.d || []).forEach((d) => {
          if (d && !x.d.includes(d)) x.d.push(d);
        });
      }),
    );
    const palabras = [...porPalabra.values()].filter((w) => w.d.length);
    // porLetra[letra] = [[palabra, posición], ...]
    const porLetra = Object.create(null);
    palabras.forEach((w) => {
      for (let i = 0; i < w.p.length; i++) {
        (porLetra[w.p[i]] = porLetra[w.p[i]] || []).push([w, i]);
      }
    });
    return { palabras, porLetra };
  }

  /**
   * Un intento de rejilla: una palabra larga de partida y luego, una y
   * otra vez, la mejor palabra que cruce con lo que ya hay.
   */
  function intentar(dic, filas, cols, azar, rellenar) {
    // tipo: null libre · 'L' letra · 'D' definición · 'X' no puede ser letra
    const tipo = Array.from({ length: filas }, () => Array(cols).fill(null));
    const letra = Array.from({ length: filas }, () => Array(cols).fill(''));
    const enH = Array.from({ length: filas }, () => Array(cols).fill(-1));
    const enV = Array.from({ length: filas }, () => Array(cols).fill(-1));
    const nDefs = Array.from({ length: filas }, () => Array(cols).fill(0));
    const colocadas = [];
    const usadas = new Set();
    const dentro = (r, c) => r >= 0 && r < filas && c >= 0 && c < cols;
    const esL = (r, c) => dentro(r, c) && tipo[r][c] === 'L';

    // Dónde va la definición de una palabra que empieza en (r, c).
    function sitioDef(r, c, dir) {
      if (dir === 'h') {
        if (c > 0) return { r, c: c - 1, flecha: 'derecha' };
        if (r > 0) return { r: r - 1, c: 0, flecha: 'abajo-derecha' };
        return null;
      }
      if (r > 0) return { r: r - 1, c, flecha: 'abajo' };
      if (c > 0) return { r: 0, c: c - 1, flecha: 'derecha-abajo' };
      return null;
    }

    function cabe(w, r, c, dir) {
      const L = w.p.length;
      const dr = dir === 'v' ? 1 : 0;
      const dc = 1 - dr;
      const rf = r + dr * (L - 1);
      const cf = c + dc * (L - 1);
      if (r < 0 || c < 0 || rf >= filas || cf >= cols) return null;
      // Detrás de la palabra no puede haber una letra.
      if (esL(rf + dr, cf + dc)) return null;
      const def = sitioDef(r, c, dir);
      if (!def) return null;
      const td = tipo[def.r][def.c];
      if (td === 'L' || nDefs[def.r][def.c] >= 2) return null;
      let cruces = 0;
      for (let i = 0; i < L; i++) {
        const rr = r + dr * i;
        const cc = c + dc * i;
        const t = tipo[rr][cc];
        if (t === 'L') {
          if (letra[rr][cc] !== w.p[i]) return null;
          if ((dir === 'h' ? enH : enV)[rr][cc] !== -1) return null;
          cruces++;
        } else if (t !== null) {
          return null;
        } else if (esL(rr + dc, cc + dr) || esL(rr - dc, cc - dr)) {
          // Sin letras pegadas a los lados: formarían palabras que no existen.
          return null;
        }
      }
      if (cruces === L) return null;
      return { w, r, c, dir, def, cruces };
    }

    function poner(x) {
      const { w, r, c, dir, def } = x;
      const id = colocadas.length;
      const dr = dir === 'v' ? 1 : 0;
      const dc = 1 - dr;
      const L = w.p.length;
      for (let i = 0; i < L; i++) {
        const rr = r + dr * i;
        const cc = c + dc * i;
        tipo[rr][cc] = 'L';
        letra[rr][cc] = w.p[i];
        (dir === 'h' ? enH : enV)[rr][cc] = id;
      }
      const ra = r + dr * L;
      const ca = c + dc * L;
      if (dentro(ra, ca) && tipo[ra][ca] === null) tipo[ra][ca] = 'X';
      tipo[def.r][def.c] = 'D';
      nDefs[def.r][def.c]++;
      usadas.add(w.p);
      colocadas.push(x);
    }

    function buscarSuelta() {
      let mejor = null;
      let notaMejor = -1;
      for (let r = 0; r < filas; r++) {
        for (let c = 0; c < cols; c++) {
          if (tipo[r][c] !== null) continue;
          for (const dir of ['h', 'v']) {
            const hueco = dir === 'h' ? cols - c : filas - r;
            for (const w of dic.palabras) {
              if (w.p.length > hueco || usadas.has(w.p)) continue;
              const x = cabe(w, r, c, dir);
              if (!x) continue;
              const nota = w.p.length + azar();
              if (nota > notaMejor) {
                notaMejor = nota;
                mejor = x;
              }
            }
          }
        }
      }
      return mejor;
    }

    // Palabra de partida: larga, en una fila o columna al azar.
    const max = Math.max(filas, cols) - 1;
    const largas = dic.palabras.filter((w) => w.p.length >= Math.min(7, max - 1) && w.p.length <= max);
    if (!largas.length) return null;
    for (let k = 0; k < 20 && !colocadas.length; k++) {
      const w = largas[Math.floor(azar() * largas.length)];
      const dir = azar() < 0.5 ? 'h' : 'v';
      const largo = dir === 'h' ? cols : filas;
      const ancho = dir === 'h' ? filas : cols;
      const ini = 1 + Math.floor(azar() * Math.max(1, largo - w.p.length));
      const fijo = Math.floor(azar() * ancho);
      const x = dir === 'h' ? cabe(w, fijo, ini, 'h') : cabe(w, ini, fijo, 'v');
      if (x) poner(x);
    }
    if (!colocadas.length) return null;

    for (let paso = 0; paso < 200; paso++) {
      let mejor = null;
      let notaMejor = -1;
      for (let r = 0; r < filas; r++) {
        for (let c = 0; c < cols; c++) {
          if (tipo[r][c] !== 'L') continue;
          const dir = enH[r][c] === -1 ? 'h' : enV[r][c] === -1 ? 'v' : null;
          if (!dir) continue;
          const lista = dic.porLetra[letra[r][c]];
          if (!lista) continue;
          for (let j = 0; j < lista.length; j++) {
            const w = lista[j][0];
            if (usadas.has(w.p)) continue;
            const k = lista[j][1];
            const x = dir === 'v' ? cabe(w, r - k, c, 'v') : cabe(w, r, c - k, 'h');
            if (!x) continue;
            // Nota: más cruces y más letras nuevas, con algo de azar.
            const nota = x.cruces * 3 + (w.p.length - x.cruces) + azar() * 3;
            if (nota > notaMejor) {
              notaMejor = nota;
              mejor = x;
            }
          }
        }
      }
      // Al final (solo en la rejilla elegida): palabras sueltas en los
      // huecos que quedan, para que sobren menos casillas.
      if (!mejor && rellenar) mejor = buscarSuelta();
      if (!mejor) break;
      poner(mejor);
    }

    let letras = 0;
    let cruces = 0;
    let sobran = 0;
    for (let r = 0; r < filas; r++) {
      for (let c = 0; c < cols; c++) {
        if (tipo[r][c] === 'L') {
          letras++;
          if (enH[r][c] !== -1 && enV[r][c] !== -1) cruces++;
        } else if (tipo[r][c] !== 'D') sobran++;
      }
    }
    return { tipo, letra, enH, enV, colocadas, letras, cruces, sobran, nota: letras + cruces * 2 - sobran * 1.5 };
  }

  const GENERICA = /^(Rival del Oviedo en la|Campo del |Estadio de |Ciudad del estadio|\S+ del Oviedo en la \d)/;

  // ── Del intento a la rejilla del juego ──
  function montarPuzzle(res, filas, cols, azar, numero) {
    const rejilla = [];
    for (let r = 0; r < filas; r++) {
      rejilla[r] = [];
      for (let c = 0; c < cols; c++) {
        const t = res.tipo[r][c];
        if (t === 'L') rejilla[r][c] = { tipo: 'letra', sol: res.letra[r][c], h: null, v: null };
        else if (t === 'D') rejilla[r][c] = { tipo: 'def', defs: [] };
        else rejilla[r][c] = { tipo: 'escudo' };
      }
    }
    const textosUsados = new Set();
    const palabras = res.colocadas.map((x, id) => {
      const celdas = [];
      for (let i = 0; i < x.w.p.length; i++) celdas.push(x.dir === 'h' ? [x.r, x.c + i] : [x.r + i, x.c]);
      celdas.forEach(([r, c]) => {
        rejilla[r][c][x.dir] = id;
      });
      // Una definición al azar, sin repetir el mismo texto en el autodefinido.
      // Mejor las definiciones concretas que las de «Rival del Oviedo en la…».
      const libres = x.w.d.filter((d) => !textosUsados.has(d));
      const concretas = libres.filter((d) => !GENERICA.test(d));
      const lista = concretas.length ? concretas : libres.length ? libres : x.w.d;
      const texto = lista[Math.floor(azar() * lista.length)];
      textosUsados.add(texto);
      rejilla[x.def.r][x.def.c].defs.push({ palabra: id, flecha: x.def.flecha, texto });
      return { id, dir: x.dir, r: x.r, c: x.c, largo: x.w.p.length, sol: x.w.p, texto, def: x.def, celdas, oviedo: true };
    });
    // Orden dentro de la casilla: arriba la que va a la derecha.
    const ORDEN = { derecha: 0, 'derecha-abajo': 1, abajo: 2, 'abajo-derecha': 3 };
    rejilla.forEach((fila) =>
      fila.forEach((x) => {
        if (x.tipo === 'def') x.defs.sort((a, b) => ORDEN[a.flecha] - ORDEN[b.flecha]);
      }),
    );
    return { numero, filas, cols, rejilla, palabras, nOviedo: palabras.length };
  }

  const TAMANOS = {
    pequeno: { filas: 8, cols: 8, intentos: 60 },
    mediano: { filas: 10, cols: 10, intentos: 40 },
    grande: { filas: 12, cols: 12, intentos: 30 },
  };

  let cache = null;
  function palabrasDe(listas, maxLargo) {
    if (!cache || cache.listas !== listas || cache.maxLargo !== maxLargo) {
      cache = { listas, maxLargo, dic: prepararPalabras(listas, maxLargo) };
    }
    return cache.dic;
  }

  /**
   * Crea el autodefinido número `numero` del tamaño indicado.
   * listas: arrays de entradas {p, d:[...]}.
   */
  function crear(numero, tamano, listas, opciones) {
    opciones = opciones || {};
    const t = TAMANOS[tamano] || TAMANOS.mediano;
    const dic = palabrasDe(listas, Math.max(t.filas, t.cols) - 1);
    const base = (numero * 2654435761 + (tamano === 'grande' ? 7 : tamano === 'pequeno' ? 3 : 5)) >>> 0;
    const intentos = opciones.intentos || t.intentos;
    let mejor = null;
    let semillaMejor = 0;
    for (let i = 0; i < intentos; i++) {
      const semilla = base + i * 977;
      const res = intentar(dic, t.filas, t.cols, crearAzar(semilla));
      if (res && (!mejor || res.nota > mejor.nota)) {
        mejor = res;
        semillaMejor = semilla;
      }
    }
    if (!mejor) return null;
    mejor = intentar(dic, t.filas, t.cols, crearAzar(semillaMejor), true);
    const puzzle = montarPuzzle(mejor, t.filas, t.cols, crearAzar(semillaMejor ^ 0x5bd1e995), numero);
    puzzle.tamano = tamano;
    puzzle.letras = mejor.letras;
    puzzle.cruces = mejor.cruces;
    puzzle.sobran = mejor.sobran;
    return puzzle;
  }

  const api = { crear, TAMANOS };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else raiz.AutodefinidoMotor = api;
})(typeof window !== 'undefined' ? window : globalThis);
