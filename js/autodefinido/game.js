/* ===================================
   AUTODEFINIDO / GAME.JS
   Juego del autodefinido (juegos/autodefinido.html): pide la rejilla al
   motor (motor.js, en segundo plano con trabajador.js), la pinta y
   lleva la partida: escribir, moverse, comprobar, pistas, guardar y
   victoria.

   Depende de (cargados antes como <script> normal):
     - js/autodefinido/diccionario.js  → window.AutodefinidoDiccionario
     - js/autodefinido/banco-oviedo.js → window.AutodefinidoBancoOviedo
     - js/autodefinido/motor.js        → window.AutodefinidoMotor
   =================================== */

import { launchConfetti } from '../puzzle/confetti.js';

const $ = (s) => document.querySelector(s);
const VERSION = (new URL(import.meta.url).search.match(/nocache=([\w.-]+)/) || [])[1] || '';
const CLAVE = 'autodefinido-carbayon-v2';
const TAMANOS = ['pequeno', 'mediano', 'grande'];
const NOMBRE_TAMANO = { pequeno: 'pequeño', mediano: 'mediano', grande: 'grande' };

const el = {
  titulo: $('#adTitulo'),
  tiempo: $('#adTiempo'),
  progreso: $('#adProgreso'),
  pistas: $('#adPistas'),
  tamano: $('#adTamano'),
  pista: $('#adPista'),
  caja: $('#adTableroCaja'),
  tablero: $('#adTablero'),
  entrada: $('#adEntrada'),
  cargando: $('#adCargando'),
  listaH: $('#adListaH'),
  listaV: $('#adListaV'),
  victoria: $('#adVictoria'),
  victoriaTexto: $('#adVictoriaTexto'),
  confeti: $('#adConfeti'),
};

// Partida en curso
let P = null; // { puzzle, valores, reveladas, pistas, segundos, estado, mal }
let sel = null; // { r, c }
let dir = 'h';
let celdasDom = []; // [r][c] -> elemento
let itemsLista = []; // id palabra -> <li>
let defsDom = []; // id palabra -> elemento de la definición en la rejilla
let reloj = null;
let trabajador = null;
let peticion = 0;

/* ===================================
   GUARDAR Y CARGAR
   =================================== */

function leerGuardado() {
  try {
    return JSON.parse(localStorage.getItem(CLAVE)) || { partidas: {} };
  } catch {
    return { partidas: {} };
  }
}

function guardar() {
  if (!P) return;
  const g = leerGuardado();
  const id = `${P.puzzle.tamano}-${P.puzzle.numero}`;
  g.actual = { tamano: P.puzzle.tamano, numero: P.puzzle.numero };
  g.partidas = g.partidas || {};
  g.partidas[id] = {
    puzzle: P.puzzle,
    valores: P.valores,
    reveladas: P.reveladas,
    pistas: P.pistas,
    segundos: P.segundos,
    estado: P.estado,
    hora: Date.now(),
  };
  // Solo se guardan las 6 últimas partidas.
  const ids = Object.keys(g.partidas).sort((a, b) => g.partidas[b].hora - g.partidas[a].hora);
  ids.slice(6).forEach((x) => delete g.partidas[x]);
  try {
    localStorage.setItem(CLAVE, JSON.stringify(g));
  } catch {
    /* sin espacio o modo privado: se juega igual, sin guardar */
  }
}

/* ===================================
   CREAR LA REJILLA (en segundo plano si se puede)
   =================================== */

function listas() {
  return [
    (window.AutodefinidoDiccionario || {}).entradas || [],
    (window.AutodefinidoBancoOviedo || {}).entradas || [],
  ];
}

function crearEnSegundoPlano(numero, tamano) {
  return new Promise((resolve) => {
    const id = ++peticion;
    const enEstePlano = () =>
      setTimeout(() => {
        let puzzle = null;
        try {
          puzzle = window.AutodefinidoMotor.crear(numero, tamano, listas());
        } catch {
          puzzle = null;
        }
        resolve(id === peticion ? puzzle : undefined);
      }, 30);
    try {
      if (!trabajador) {
        trabajador = new Worker(
          new URL('./trabajador.js' + (VERSION ? '?nocache=' + VERSION : ''), import.meta.url),
        );
      }
      const alTerminar = (e) => {
        if (e.data.numero !== numero || e.data.tamano !== tamano) return;
        trabajador.removeEventListener('message', alTerminar);
        if (e.data.error) {
          enEstePlano();
          return;
        }
        resolve(id === peticion ? e.data.puzzle : undefined);
      };
      trabajador.addEventListener('message', alTerminar);
      trabajador.onerror = () => {
        trabajador = null;
        enEstePlano();
      };
      trabajador.postMessage({ numero, tamano });
    } catch {
      trabajador = null;
      enEstePlano();
    }
  });
}

async function empezar(numero, tamano, { reanudar = true } = {}) {
  if (!TAMANOS.includes(tamano)) tamano = 'mediano';
  numero = Math.max(1, Math.floor(numero) || 1);
  el.tamano.value = tamano;
  actualizarUrl(numero, tamano);

  const g = leerGuardado();
  const guardada = reanudar && g.partidas && g.partidas[`${tamano}-${numero}`];
  if (guardada && guardada.puzzle) {
    cargarPartida(guardada.puzzle, guardada);
    return;
  }

  pararReloj();
  el.cargando.classList.add('visible');
  const aviso =
    tamano === 'grande'
      ? 'Preparando el autodefinido grande… puede tardar unos segundos.'
      : 'Preparando el autodefinido…';
  el.pista.textContent = aviso;
  el.cargando.querySelector('span').textContent = aviso;
  const puzzle = await crearEnSegundoPlano(numero, tamano);
  if (puzzle === undefined) return; // se pidió otro mientras tanto
  el.cargando.classList.remove('visible');
  if (!puzzle) {
    el.pista.textContent = 'No se ha podido preparar este autodefinido. Prueba con «Nuevo».';
    return;
  }
  cargarPartida(puzzle, null);
}

function cargarPartida(puzzle, guardada) {
  el.cargando.classList.remove('visible');
  P = {
    puzzle,
    valores:
      (guardada && guardada.valores) ||
      puzzle.rejilla.map((fila) => fila.map(() => '')),
    reveladas:
      (guardada && guardada.reveladas) ||
      puzzle.rejilla.map((fila) => fila.map(() => false)),
    pistas: (guardada && guardada.pistas) || 0,
    segundos: (guardada && guardada.segundos) || 0,
    estado: (guardada && guardada.estado) || 'jugando',
    mal: puzzle.rejilla.map((fila) => fila.map(() => false)),
  };
  el.titulo.textContent = `Autodefinido nº ${puzzle.numero} · ${NOMBRE_TAMANO[puzzle.tamano]}`;
  el.pistas.textContent = String(P.pistas);
  pintarTablero();
  pintarListas();
  // Empezar por la primera palabra horizontal sin terminar.
  const primera = puzzle.palabras.find((w) => w.dir === 'h' && !palabraLlena(w)) || puzzle.palabras[0];
  if (primera) seleccionarPalabra(primera.id, false);
  actualizarTodo();
  if (P.estado === 'jugando') arrancarReloj();
  else {
    pararReloj();
    el.pista.textContent =
      P.estado === 'ganado'
        ? '¡Este autodefinido ya lo completaste! Pulsa «Nuevo» para jugar otro.'
        : 'Este autodefinido se terminó viendo la solución. Pulsa «Nuevo» para jugar otro.';
  }
  guardar();
}

function actualizarUrl(numero, tamano) {
  try {
    const url = new URL(location.href);
    url.searchParams.set('n', numero);
    url.searchParams.set('t', tamano);
    history.replaceState(null, '', url);
  } catch {
    /* sin historial: da igual */
  }
}

/* ===================================
   PINTAR
   =================================== */

const FLECHAS = {
  derecha: '<path d="M2 8h10M9 5l3 3-3 3"/>',
  abajo: '<path d="M8 2v10M5 9l3 3 3-3"/>',
  'derecha-abajo': '<path d="M2 4h8v9M7 10l3 3 3-3"/>',
  'abajo-derecha': '<path d="M4 2v8h9M10 7l3 3-3 3"/>',
};
const NOMBRE_FLECHA = {
  derecha: 'hacia la derecha',
  abajo: 'hacia abajo',
  'derecha-abajo': 'empieza a la derecha y baja',
  'abajo-derecha': 'empieza debajo y va a la derecha',
};

function svgFlecha(flecha) {
  return `<svg class="ad-flecha" viewBox="0 0 16 16" aria-hidden="true" focusable="false">${FLECHAS[flecha] || ''}</svg>`;
}

function pintarTablero() {
  const { filas, cols, rejilla } = P.puzzle;
  el.tablero.style.setProperty('--ad-cols', cols);
  el.tablero.style.setProperty('--ad-filas', filas);
  el.tablero.innerHTML = '';
  celdasDom = [];
  defsDom = [];
  for (let r = 0; r < filas; r++) {
    celdasDom[r] = [];
    for (let c = 0; c < cols; c++) {
      const x = rejilla[r][c];
      const div = document.createElement('div');
      if (x.tipo === 'def') {
        div.className = 'ad-celda ad-def' + (x.defs.length === 2 ? ' ad-def--doble' : '');
        if (!x.defs.length) {
          div.classList.add('ad-def--vacia');
          div.innerHTML = '<span class="ad-sello" aria-hidden="true">SC</span>';
        }
        x.defs.forEach((d) => {
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 'ad-def-item';
          b.dataset.flecha = d.flecha;
          const w = P.puzzle.palabras[d.palabra];
          b.setAttribute('aria-label', `${d.texto} (${w.largo} letras, ${NOMBRE_FLECHA[d.flecha]})`);
          b.title = d.texto;
          const t = document.createElement('span');
          t.className = 'ad-def-texto';
          t.textContent = d.texto;
          b.appendChild(t);
          b.insertAdjacentHTML('beforeend', svgFlecha(d.flecha));
          b.addEventListener('click', (e) => {
            e.stopPropagation();
            seleccionarPalabra(d.palabra, true);
          });
          div.appendChild(b);
          defsDom[d.palabra] = b;
        });
      } else {
        div.className = 'ad-celda ad-letra';
        div.setAttribute('role', 'gridcell');
        div.addEventListener('click', () => alTocarLetra(r, c));
      }
      el.tablero.appendChild(div);
      celdasDom[r][c] = div;
    }
  }
}

function pintarListas() {
  el.listaH.innerHTML = '';
  el.listaV.innerHTML = '';
  itemsLista = [];
  const orden = P.puzzle.palabras.slice().sort((a, b) => (a.r - b.r) * 100 + (a.c - b.c));
  orden.forEach((w) => {
    const li = document.createElement('li');
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = w.texto;
    const n = document.createElement('span');
    n.className = 'ad-largo';
    n.textContent = ` (${w.largo})`;
    b.appendChild(n);
    b.addEventListener('click', () => seleccionarPalabra(w.id, true));
    li.appendChild(b);
    (w.dir === 'h' ? el.listaH : el.listaV).appendChild(li);
    itemsLista[w.id] = li;
  });
}

function palabraActual() {
  if (!sel) return null;
  const x = P.puzzle.rejilla[sel.r][sel.c];
  const id = x[dir];
  return id === null || id === undefined ? null : P.puzzle.palabras[id];
}

function palabraLlena(w) {
  return w.celdas.every(([r, c]) => P.valores[r][c]);
}

function actualizarTodo() {
  if (!P) return;
  const { rejilla, palabras } = P.puzzle;
  const w = palabraActual();
  const enPalabra = new Set(w ? w.celdas.map(([r, c]) => r + ',' + c) : []);
  let llenas = 0;
  let total = 0;
  rejilla.forEach((fila, r) =>
    fila.forEach((x, c) => {
      const d = celdasDom[r][c];
      if (x.tipo !== 'letra') return;
      total++;
      const v = P.valores[r][c];
      if (v) llenas++;
      if (d.textContent !== v) d.textContent = v;
      d.classList.toggle('ad-letra--sel', !!sel && sel.r === r && sel.c === c);
      d.classList.toggle('ad-letra--palabra', enPalabra.has(r + ',' + c));
      d.classList.toggle('ad-letra--revelada', !!P.reveladas[r][c]);
      d.classList.toggle('ad-letra--mal', !!P.mal[r][c]);
      d.classList.toggle('ad-letra--bien', P.estado !== 'jugando' && v === x.sol);
    }),
  );
  defsDom.forEach((b, id) => b && b.classList.toggle('activa', !!w && w.id === id));
  palabras.forEach((p) => {
    const li = itemsLista[p.id];
    if (!li) return;
    li.classList.toggle('activa', !!w && w.id === p.id);
    li.classList.toggle('hecha', palabraLlena(p));
  });
  el.progreso.textContent = (total ? Math.round((100 * llenas) / total) : 0) + '%';
  if (w && P.estado === 'jugando') {
    el.pista.innerHTML = '';
    el.pista.insertAdjacentHTML('afterbegin', svgFlecha(w.def.flecha));
    const t = document.createElement('span');
    t.textContent = ` ${w.texto} `;
    const n = document.createElement('small');
    n.textContent = `(${w.largo} letras)`;
    el.pista.appendChild(t);
    el.pista.appendChild(n);
  }
  // Que la palabra activa de la lista se vea sin mover la página.
  if (w && itemsLista[w.id]) {
    const li = itemsLista[w.id];
    const ul = li.parentElement;
    if (ul && ul.scrollHeight > ul.clientHeight) {
      const arriba = li.offsetTop - ul.offsetTop;
      if (arriba < ul.scrollTop || arriba > ul.scrollTop + ul.clientHeight - li.offsetHeight) {
        ul.scrollTop = arriba - ul.clientHeight / 2;
      }
    }
  }
  colocarEntrada();
}

function colocarEntrada() {
  if (!sel) return;
  const d = celdasDom[sel.r] && celdasDom[sel.r][sel.c];
  if (!d) return;
  el.entrada.style.left = d.offsetLeft + 'px';
  el.entrada.style.top = d.offsetTop + 'px';
  el.entrada.style.width = d.offsetWidth + 'px';
  el.entrada.style.height = d.offsetHeight + 'px';
}

/* ===================================
   SELECCIÓN Y MOVIMIENTO
   =================================== */

function enfocar() {
  el.entrada.value = '';
  el.entrada.focus({ preventScroll: true });
}

function seleccionarPalabra(id, conFoco) {
  const w = P.puzzle.palabras[id];
  if (!w) return;
  dir = w.dir;
  // Primera casilla vacía de la palabra (o la primera si está llena).
  const vacia = w.celdas.find(([r, c]) => !P.valores[r][c]) || w.celdas[0];
  sel = { r: vacia[0], c: vacia[1] };
  actualizarTodo();
  if (conFoco) enfocar();
}

function alTocarLetra(r, c) {
  const x = P.puzzle.rejilla[r][c];
  if (sel && sel.r === r && sel.c === c) {
    const otra = dir === 'h' ? 'v' : 'h';
    if (x[otra] !== null && x[otra] !== undefined) dir = otra;
  } else {
    sel = { r, c };
    if (x[dir] === null || x[dir] === undefined) dir = dir === 'h' ? 'v' : 'h';
  }
  actualizarTodo();
  enfocar();
}

function esLetra(r, c) {
  const rej = P.puzzle.rejilla;
  return r >= 0 && r < rej.length && c >= 0 && c < rej[0].length && rej[r][c].tipo === 'letra';
}

function mover(dr, dc) {
  if (!sel) return;
  const nuevaDir = dc !== 0 ? 'h' : 'v';
  const x = P.puzzle.rejilla[sel.r][sel.c];
  // Si la flecha va en otra dirección y la casilla tiene palabra en ella, primero se gira.
  if (nuevaDir !== dir && x[nuevaDir] !== null && x[nuevaDir] !== undefined) {
    dir = nuevaDir;
    actualizarTodo();
    return;
  }
  let { r, c } = sel;
  do {
    r += dr;
    c += dc;
  } while (r >= 0 && c >= 0 && r < P.puzzle.filas && c < P.puzzle.cols && !esLetra(r, c));
  if (!esLetra(r, c)) return;
  sel = { r, c };
  const y = P.puzzle.rejilla[r][c];
  if (y[nuevaDir] !== null && y[nuevaDir] !== undefined) dir = nuevaDir;
  else if (y[dir] === null || y[dir] === undefined) dir = dir === 'h' ? 'v' : 'h';
  actualizarTodo();
}

function siguientePalabra(paso) {
  const w = palabraActual();
  const orden = P.puzzle.palabras
    .slice()
    .sort((a, b) => (a.dir === b.dir ? (a.r - b.r) * 100 + (a.c - b.c) : a.dir === 'h' ? -1 : 1));
  let i = w ? orden.findIndex((x) => x.id === w.id) : -1;
  // Saltar a la siguiente sin terminar (si todas están llenas, a la siguiente sin más).
  for (let n = 0; n < orden.length; n++) {
    i = (i + paso + orden.length) % orden.length;
    if (!palabraLlena(orden[i])) return seleccionarPalabra(orden[i].id, false);
  }
  i = ((w ? orden.findIndex((x) => x.id === w.id) : -1) + paso + orden.length) % orden.length;
  seleccionarPalabra(orden[i].id, false);
}

function avanzar() {
  const w = palabraActual();
  if (!w) return;
  const i = w.celdas.findIndex(([r, c]) => r === sel.r && c === sel.c);
  // Siguiente casilla de la palabra; si es la última, la siguiente vacía de la palabra.
  for (let j = i + 1; j < w.celdas.length; j++) {
    const [r, c] = w.celdas[j];
    if (!P.valores[r][c] || j === i + 1) {
      sel = { r, c };
      return;
    }
  }
  const vacia = w.celdas.find(([r, c]) => !P.valores[r][c]);
  if (vacia) sel = { r: vacia[0], c: vacia[1] };
}

function retroceder() {
  const w = palabraActual();
  if (!w) return;
  const i = w.celdas.findIndex(([r, c]) => r === sel.r && c === sel.c);
  if (i > 0) sel = { r: w.celdas[i - 1][0], c: w.celdas[i - 1][1] };
}

/* ===================================
   ESCRIBIR
   =================================== */

function normalizar(ch) {
  const c = String(ch || '').toUpperCase();
  if (c === 'Ñ') return 'Ñ';
  return c.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

function escribir(letra) {
  if (!sel || P.estado !== 'jugando') return;
  const { r, c } = sel;
  if (P.reveladas[r][c]) {
    avanzar();
    actualizarTodo();
    return;
  }
  P.valores[r][c] = letra;
  P.mal[r][c] = false;
  avanzar();
  actualizarTodo();
  comprobarFinal();
  guardar();
}

function borrar() {
  if (!sel || P.estado !== 'jugando') return;
  const { r, c } = sel;
  if (P.valores[r][c] && !P.reveladas[r][c]) {
    P.valores[r][c] = '';
    P.mal[r][c] = false;
  } else {
    retroceder();
    const s = sel;
    if (!P.reveladas[s.r][s.c]) {
      P.valores[s.r][s.c] = '';
      P.mal[s.r][s.c] = false;
    }
  }
  actualizarTodo();
  guardar();
}

el.entrada.addEventListener('input', () => {
  const v = el.entrada.value;
  el.entrada.value = '';
  if (!v || !P) return;
  // En el móvil puede llegar más de una letra de golpe (autocompletar).
  for (const ch of v) {
    const l = normalizar(ch);
    if (/^[A-ZÑ]$/.test(l)) escribir(l);
  }
});

el.entrada.addEventListener('keydown', (e) => {
  if (!P) return;
  const teclas = {
    Backspace: () => borrar(),
    Delete: () => {
      if (sel && !P.reveladas[sel.r][sel.c] && P.estado === 'jugando') {
        P.valores[sel.r][sel.c] = '';
        actualizarTodo();
        guardar();
      }
    },
    ArrowLeft: () => mover(0, -1),
    ArrowRight: () => mover(0, 1),
    ArrowUp: () => mover(-1, 0),
    ArrowDown: () => mover(1, 0),
    Tab: () => siguientePalabra(e.shiftKey ? -1 : 1),
    Enter: () => siguientePalabra(1),
    ' ': () => {
      if (sel) alTocarLetra(sel.r, sel.c);
    },
  };
  if (teclas[e.key]) {
    e.preventDefault();
    teclas[e.key]();
  }
});

/* ===================================
   COMPROBAR, PISTAS, SOLUCIÓN
   =================================== */

function comprobar() {
  if (!P || P.estado !== 'jugando') return;
  let mal = 0;
  let vacias = 0;
  P.puzzle.rejilla.forEach((fila, r) =>
    fila.forEach((x, c) => {
      if (x.tipo !== 'letra') return;
      const v = P.valores[r][c];
      if (!v) vacias++;
      else if (v !== x.sol) {
        P.mal[r][c] = true;
        mal++;
      }
    }),
  );
  actualizarTodo();
  el.pista.textContent = mal
    ? `Hay ${mal} ${mal === 1 ? 'letra que no es' : 'letras que no son'}: están en rojo.`
    : vacias
      ? `Todo lo que has puesto está bien. Faltan ${vacias} casillas.`
      : '¡Todo bien!';
}

function revelar(r, c) {
  const x = P.puzzle.rejilla[r][c];
  if (x.tipo !== 'letra' || P.valores[r][c] === x.sol) return false;
  P.valores[r][c] = x.sol;
  P.reveladas[r][c] = true;
  P.mal[r][c] = false;
  P.pistas++;
  return true;
}

function pistaLetra() {
  if (!P || P.estado !== 'jugando') return;
  let hecho = sel && revelar(sel.r, sel.c);
  if (!hecho) {
    const w = palabraActual();
    const celda = w && w.celdas.find(([r, c]) => P.valores[r][c] !== P.puzzle.rejilla[r][c].sol);
    if (celda) hecho = revelar(celda[0], celda[1]);
  }
  if (!hecho) {
    el.pista.textContent = 'Esta palabra ya está bien.';
    return;
  }
  el.pistas.textContent = String(P.pistas);
  actualizarTodo();
  comprobarFinal();
  guardar();
}

function pistaPalabra() {
  if (!P || P.estado !== 'jugando') return;
  const w = palabraActual();
  if (!w) return;
  let n = 0;
  w.celdas.forEach(([r, c]) => {
    if (revelar(r, c)) n++;
  });
  if (!n) {
    el.pista.textContent = 'Esta palabra ya está bien.';
    return;
  }
  el.pistas.textContent = String(P.pistas);
  actualizarTodo();
  comprobarFinal();
  guardar();
}

function verSolucion() {
  if (!P || P.estado !== 'jugando') return;
  if (!confirm('¿Ver la solución? La partida se dará por terminada.')) return;
  P.puzzle.rejilla.forEach((fila, r) =>
    fila.forEach((x, c) => {
      if (x.tipo !== 'letra') return;
      if (P.valores[r][c] !== x.sol) {
        P.valores[r][c] = x.sol;
        P.reveladas[r][c] = true;
      }
      P.mal[r][c] = false;
    }),
  );
  P.estado = 'solucion';
  pararReloj();
  actualizarTodo();
  el.pista.textContent = 'Esta es la solución. Pulsa «Nuevo» para jugar otro.';
  guardar();
}

function borrarTodo() {
  if (!P || P.estado !== 'jugando') return;
  if (!confirm('¿Borrar todas las letras y empezar este autodefinido de cero?')) return;
  P.valores = P.puzzle.rejilla.map((f) => f.map(() => ''));
  P.reveladas = P.puzzle.rejilla.map((f) => f.map(() => false));
  P.mal = P.puzzle.rejilla.map((f) => f.map(() => false));
  P.pistas = 0;
  P.segundos = 0;
  el.pistas.textContent = '0';
  el.tiempo.textContent = formatoTiempo(0);
  const primera = P.puzzle.palabras.find((w) => w.dir === 'h') || P.puzzle.palabras[0];
  if (primera) seleccionarPalabra(primera.id, false);
  actualizarTodo();
  guardar();
}

function comprobarFinal() {
  const todas = P.puzzle.rejilla.every((fila, r) =>
    fila.every((x, c) => x.tipo !== 'letra' || P.valores[r][c]),
  );
  if (!todas) return;
  const bien = P.puzzle.rejilla.every((fila, r) =>
    fila.every((x, c) => x.tipo !== 'letra' || P.valores[r][c] === x.sol),
  );
  if (!bien) {
    el.pista.textContent = 'Está todo relleno, pero hay algún error. Pulsa «Comprobar» para verlo.';
    return;
  }
  P.estado = 'ganado';
  pararReloj();
  actualizarTodo();
  guardar();
  el.pista.textContent = '¡Completado!';
  const ayuda = P.pistas ? ` con ${P.pistas} ${P.pistas === 1 ? 'letra' : 'letras'} de ayuda` : ' sin ninguna ayuda';
  el.victoriaTexto.textContent = `Has completado el autodefinido nº ${P.puzzle.numero} (${NOMBRE_TAMANO[P.puzzle.tamano]}) en ${formatoTiempo(P.segundos)}${ayuda}.`;
  el.victoria.classList.remove('hidden');
  $('#adOtro').focus();
  try {
    launchConfetti(el.confeti);
  } catch {
    /* sin confeti no pasa nada */
  }
}

/* ===================================
   RELOJ
   =================================== */

function formatoTiempo(s) {
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const ss = String(s % 60).padStart(2, '0');
  return h ? `${h}:${String(m).padStart(2, '0')}:${ss}` : `${String(m).padStart(2, '0')}:${ss}`;
}

function arrancarReloj() {
  pararReloj();
  el.tiempo.textContent = formatoTiempo(P.segundos);
  reloj = setInterval(() => {
    if (document.hidden || !P || P.estado !== 'jugando') return;
    P.segundos++;
    el.tiempo.textContent = formatoTiempo(P.segundos);
    if (P.segundos % 15 === 0) guardar();
  }, 1000);
}

function pararReloj() {
  clearInterval(reloj);
  reloj = null;
  if (P) el.tiempo.textContent = formatoTiempo(P.segundos);
}

/* ===================================
   COMPARTIR
   =================================== */

async function compartir() {
  if (!P) return;
  const url = new URL(location.href);
  url.search = `?n=${P.puzzle.numero}&t=${P.puzzle.tamano}`;
  const texto = `Autodefinido Carbayón nº ${P.puzzle.numero} (${NOMBRE_TAMANO[P.puzzle.tamano]}). ¿Lo sacas?`;
  try {
    if (navigator.share) {
      await navigator.share({ title: 'Autodefinido Carbayón', text: texto, url: url.href });
      return;
    }
    await navigator.clipboard.writeText(`${texto} ${url.href}`);
    el.pista.textContent = 'Enlace copiado: quien lo abra jugará este mismo autodefinido.';
  } catch {
    el.pista.textContent = `Comparte este enlace: ${url.href}`;
  }
}

/* ===================================
   INICIO
   =================================== */

const numeroAlAzar = () => 1 + Math.floor(Math.random() * 99999);

function init() {
  if (!window.AutodefinidoMotor) {
    el.pista.textContent = 'No se ha podido cargar el autodefinido. Recarga la página.';
    return;
  }
  $('#adNuevo').addEventListener('click', () => empezar(numeroAlAzar(), el.tamano.value, { reanudar: false }));
  el.tamano.addEventListener('change', () => {
    // Al cambiar de tamaño se retoma la última partida de ese tamaño, si hay.
    const g = leerGuardado();
    const ultima = Object.entries(g.partidas || {})
      .filter(([, v]) => v.puzzle && v.puzzle.tamano === el.tamano.value && v.estado === 'jugando')
      .sort((a, b) => b[1].hora - a[1].hora)[0];
    if (ultima) empezar(ultima[1].puzzle.numero, el.tamano.value);
    else empezar(numeroAlAzar(), el.tamano.value, { reanudar: false });
  });
  $('#adComprobar').addEventListener('click', comprobar);
  $('#adLetra').addEventListener('click', pistaLetra);
  $('#adPalabra').addEventListener('click', pistaPalabra);
  $('#adBorrar').addEventListener('click', borrarTodo);
  $('#adSolucion').addEventListener('click', verSolucion);
  $('#adCompartir').addEventListener('click', compartir);
  $('#adCerrar').addEventListener('click', () => el.victoria.classList.add('hidden'));
  $('#adOtro').addEventListener('click', () => {
    el.victoria.classList.add('hidden');
    empezar(numeroAlAzar(), P ? P.puzzle.tamano : el.tamano.value, { reanudar: false });
  });
  el.victoria.addEventListener('click', (e) => {
    if (e.target === el.victoria) el.victoria.classList.add('hidden');
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') el.victoria.classList.add('hidden');
  });
  window.addEventListener('resize', colocarEntrada);
  window.addEventListener('beforeunload', guardar);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) guardar();
  });

  // ¿Qué partida abrir? 1) la del enlace (?n=…&t=…); 2) la última jugada;
  // 3) una nueva, mediana en PC y pequeña en el móvil.
  const q = new URLSearchParams(location.search);
  const n = parseInt(q.get('n'), 10);
  const t = q.get('t');
  if (n > 0) return empezar(n, TAMANOS.includes(t) ? t : 'mediano');
  const g = leerGuardado();
  if (g.actual && g.partidas && g.partidas[`${g.actual.tamano}-${g.actual.numero}`]) {
    return empezar(g.actual.numero, g.actual.tamano);
  }
  const movil = window.matchMedia('(max-width: 600px)').matches;
  empezar(numeroAlAzar(), movil ? 'pequeno' : 'mediano', { reanudar: false });
}

init();
