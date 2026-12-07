// ===================================
// PUZZLE DESLIZANTE (N×N con un hueco)
// Basado en el puzzle del Carlos Tartiere de la web antigua, con:
//   - detección de puzzle resuelto, tiempo y movimientos,
//   - mover varias fichas de golpe (pulsando una de la misma fila o
//     columna que el hueco),
//   - flechas del teclado,
//   - mezcla siempre resoluble (se mezcla moviendo fichas de verdad),
//   - la imagen se recorta en cuadrado por el centro (no se deforma),
//   - números opcionales en las fichas como ayuda,
//   - ayudas a petición: parpadea la ficha que conviene mover, con una
//     flecha hacia el hueco (ver pistaDeslizante y solver.js).
// Lo maneja js/puzzle/app.js con iniciarDeslizante().
// ===================================
import { DESLIZANTE } from './config.js?nocache=20261207p2';
import { resolver } from './solver.js?nocache=20261207p2';

const $ = (s) => document.querySelector(s);

const st = {
  n: 4,
  pos: [], // pos[ficha] = casilla donde está (ficha n*n-1 = hueco)
  movimientos: 0,
  segundos: 0,
  empezado: false,
  resuelto: false,
  activo: false,
  imagen: null,
  diffKey: 'medium',
  fondo: '',
};
let cb = { onStats: () => {}, onWin: () => {} };
let timer = null;
let tablero = null;
let fichas = [];
let preparado = false;
let cargaActual = 0;

const hueco = () => st.n * st.n - 1;

// Recorta la imagen en un cuadrado centrado (como data URL) para que
// las fichas no salgan estiradas.
function recortarCuadrado(src) {
  return new Promise((ok) => {
    const im = new Image();
    im.onload = () => {
      try {
        const lado = Math.min(im.naturalWidth, im.naturalHeight);
        const tam = Math.min(lado, 900);
        const cv = document.createElement('canvas');
        cv.width = cv.height = tam;
        cv.getContext('2d').drawImage(
          im,
          (im.naturalWidth - lado) / 2,
          (im.naturalHeight - lado) / 2,
          lado,
          lado,
          0,
          0,
          tam,
          tam,
        );
        ok(cv.toDataURL('image/jpeg', 0.88));
      } catch (e) {
        ok(src); // si el navegador no deja leer la imagen, se usa tal cual
      }
    };
    im.onerror = () => ok(src);
    im.src = src;
  });
}

function filaCol(casilla) {
  return [Math.floor(casilla / st.n), casilla % st.n];
}

function fichaEn(casilla) {
  return st.pos.indexOf(casilla);
}

function colocar(ficha) {
  const el = fichas[ficha];
  if (!el) return;
  const [r, c] = filaCol(st.pos[ficha]);
  el.style.transform = `translate(${c * 100}%, ${r * 100}%)`;
}

function avisar() {
  const bien = st.pos.filter((p, i) => i !== hueco() && p === i).length;
  cb.onStats({
    segundos: st.segundos,
    extra: `${st.movimientos} movimiento${st.movimientos === 1 ? '' : 's'}`,
    progreso: Math.round((bien / hueco()) * 100),
  });
}

function arrancarReloj() {
  if (st.empezado) return;
  st.empezado = true;
  timer = setInterval(() => {
    st.segundos++;
    avisar();
  }, 1000);
}

// Mueve hacia el hueco todas las fichas entre la casilla pulsada y el
// hueco (misma fila o columna). Devuelve true si se ha movido algo.
function moverDesde(casilla, contar = true) {
  const h = st.pos[hueco()];
  const [rh, ch] = filaCol(h);
  const [r, c] = filaCol(casilla);
  if (casilla === h || (r !== rh && c !== ch)) return false;
  const paso = r === rh ? (c < ch ? -1 : 1) : c === ch ? (r < rh ? -st.n : st.n) : 0;
  let actual = h;
  while (actual !== casilla) {
    const siguiente = actual + paso;
    const f = fichaEn(siguiente);
    st.pos[f] = actual;
    st.pos[hueco()] = siguiente;
    if (contar) {
      colocar(f);
      st.movimientos++;
    }
    actual = siguiente;
  }
  return true;
}

function comprobar() {
  if (st.pos.every((p, i) => p === i)) {
    st.resuelto = true;
    clearInterval(timer);
    tablero.classList.add('resuelto');
    const d = DESLIZANTE[st.diffKey];
    cb.onWin({
      segundos: st.segundos,
      movimientos: st.movimientos,
      detalle: `${d.label} · ${d.n}×${d.n}`,
      clave: `deslizante|${st.imagen.id}|${st.diffKey}`,
    });
  }
}

function jugar(casilla) {
  if (st.resuelto || !st.activo) return;
  if (moverDesde(casilla)) {
    quitarPista();
    arrancarReloj();
    avisar();
    comprobar();
  }
}

// Mezcla con movimientos válidos al azar (siempre tiene solución) sin
// deshacer el último paso.
function mezclar() {
  const total = st.n * st.n * 25;
  let anterior = -1;
  for (let i = 0; i < total; i++) {
    const h = st.pos[hueco()];
    const [r, c] = filaCol(h);
    const vecinos = [];
    if (r > 0) vecinos.push(h - st.n);
    if (r < st.n - 1) vecinos.push(h + st.n);
    if (c > 0) vecinos.push(h - 1);
    if (c < st.n - 1) vecinos.push(h + 1);
    const opciones = vecinos.filter((v) => v !== anterior);
    const elegido = opciones[Math.floor(Math.random() * opciones.length)];
    moverDesde(elegido, false);
    anterior = h;
  }
  // El hueco, abajo a la derecha (como al empezar el puzzle de verdad).
  while (st.pos[hueco()] % st.n !== st.n - 1) moverDesde(st.pos[hueco()] + 1, false);
  while (Math.floor(st.pos[hueco()] / st.n) !== st.n - 1) moverDesde(st.pos[hueco()] + st.n, false);
  if (st.pos.every((p, i) => p === i)) mezclar();
}

function dibujar() {
  tablero.innerHTML = '';
  tablero.classList.remove('resuelto');
  tablero.style.setProperty('--n', st.n);
  fichas = [];
  for (let f = 0; f < st.n * st.n; f++) {
    const el = document.createElement('button');
    el.type = 'button';
    el.className = 'sl-ficha' + (f === hueco() ? ' sl-hueco' : '');
    const [r, c] = filaCol(f);
    el.style.backgroundImage = `url("${st.fondo}")`;
    el.style.backgroundSize = `${st.n * 100}% ${st.n * 100}%`;
    el.style.backgroundPosition = `${(c / (st.n - 1)) * 100}% ${(r / (st.n - 1)) * 100}%`;
    el.innerHTML = `<span class="sl-num">${f + 1}</span><span class="sl-flecha" aria-hidden="true"></span>`;
    el.setAttribute('aria-label', f === hueco() ? 'Hueco' : `Ficha ${f + 1}`);
    if (f === hueco()) el.tabIndex = -1;
    el.addEventListener('click', () => jugar(st.pos[f]));
    tablero.appendChild(el);
    fichas.push(el);
    colocar(f);
  }
}

function preparar() {
  if (preparado) return;
  preparado = true;
  tablero = $('#slideBoard');
  document.addEventListener('keydown', (e) => {
    if (!st.activo || st.resuelto) return;
    if (/input|select|textarea/i.test(document.activeElement?.tagName || '')) return;
    const h = st.pos[hueco()];
    const [r, c] = filaCol(h);
    // La flecha indica hacia dónde se mueve la ficha que entra en el hueco.
    const destino = {
      ArrowLeft: c < st.n - 1 ? h + 1 : -1,
      ArrowRight: c > 0 ? h - 1 : -1,
      ArrowUp: r < st.n - 1 ? h + st.n : -1,
      ArrowDown: r > 0 ? h - st.n : -1,
    }[e.key];
    if (destino === undefined) return;
    e.preventDefault();
    if (destino >= 0) jugar(destino);
  });
  $('#slideNumeros')?.addEventListener('change', (e) =>
    tablero.classList.toggle('con-numeros', e.target.checked),
  );
}

// ── Ayudas ─────────────────────────────────────────
// El plan para resolver se calcula una vez y se reutiliza mientras el
// jugador siga las ayudas; si mueve otra cosa, se recalcula.
let plan = null; // { pasos, i, esperado }

const claveTablero = () => st.pos.join(',');

function quitarPista() {
  fichas.forEach((el) => {
    el.classList.remove('sl-pista');
    delete el.dataset.flecha;
  });
}

export function pistaDeslizante() {
  if (!st.activo || st.resuelto || !fichas.length) return false;
  // Si la ayuda anterior sigue a la vista, no se cuenta otra.
  if (fichas.some((el) => el.classList.contains('sl-pista'))) return false;
  if (!plan || plan.esperado !== claveTablero() || plan.i >= plan.pasos.length) {
    const t = new Array(st.n * st.n);
    st.pos.forEach((casilla, ficha) => (t[casilla] = ficha));
    plan = { pasos: resolver(t, st.n), i: 0, esperado: '' };
  }
  const destino = plan.pasos[plan.i++];
  if (destino == null) return false;
  const h = st.pos[hueco()];
  const ficha = fichaEn(destino);
  // Cómo quedará el tablero si sigue la ayuda (para reutilizar el plan).
  const pos = st.pos.slice();
  pos[ficha] = h;
  pos[hueco()] = destino;
  plan.esperado = pos.join(',');

  quitarPista();
  const el = fichas[ficha];
  el.dataset.flecha = destino - h === 1 ? 'izq' : destino - h === -1 ? 'der' : destino > h ? 'arriba' : 'abajo';
  el.classList.add('sl-pista');
  return true;
}

export async function iniciarDeslizante({ imagen, diffKey, onStats, onWin }) {
  preparar();
  clearInterval(timer);
  cb = { onStats, onWin };
  st.imagen = imagen;
  st.diffKey = DESLIZANTE[diffKey] ? diffKey : 'medium';
  st.n = DESLIZANTE[st.diffKey].n;
  st.movimientos = 0;
  st.segundos = 0;
  st.empezado = false;
  st.resuelto = false;
  st.activo = true;
  st.pos = Array.from({ length: st.n * st.n }, (_, i) => i);
  plan = null;
  const carga = ++cargaActual;
  tablero.classList.add('cargando');
  const fondo = await recortarCuadrado(imagen.img);
  if (carga !== cargaActual) return; // se eligió otra imagen mientras cargaba
  tablero.classList.remove('cargando');
  st.fondo = fondo;
  mezclar();
  dibujar();
  avisar();
}

export function detenerDeslizante() {
  st.activo = false;
  clearInterval(timer);
}
