// ===================================
// PUZZLES CARBAYONES — página juegos/puzzlecarbayon.html
// Elige modo (clásico / deslizante), imagen y dificultad, enseña tiempo,
// progreso y récords, y la ventana de victoria. Los dos juegos están en
// game.js (clásico) y deslizante.js.
//
// Al entrar se elige una imagen AL AZAR (cada visita, una distinta); el
// botón "Al azar" y "Otra al azar" (al ganar) sacan otra. También se
// puede ir directo a una con la galería o el buscador, o con un enlace:
//   puzzlecarbayon.html?modo=deslizante&img=campos-buenavista&dif=easy
// ===================================
import { IMAGENES, DIFFICULTIES, DESLIZANTE } from './config.js?nocache=20261207p2';
import { iniciarClasico, detenerClasico, pistaClasico } from './game.js?nocache=20261207p2';
import { iniciarDeslizante, detenerDeslizante, pistaDeslizante } from './deslizante.js?nocache=20261207p2';
import { launchConfetti } from './confetti.js?nocache=20261207p2';

const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];

const MODOS = {
  clasico: {
    nombre: 'Puzzle clásico',
    ayuda: 'Arrastra las piezas de la bandeja al tablero. Las piezas vecinas se enganchan entre sí.',
    difs: DIFFICULTIES,
    sub: (d) => `${d.count} piezas`,
  },
  deslizante: {
    nombre: 'Puzzle deslizante',
    ayuda: 'Pulsa una ficha de la misma fila o columna que el hueco para deslizarla. También con las flechas del teclado.',
    difs: DESLIZANTE,
    sub: (d) => `${d.n}×${d.n}`,
  },
};

const GUARDADO = 'sc_puzzles';
const RECORDS = 'sc_puzzles_records';

const leer = (k, def) => {
  try {
    return JSON.parse(localStorage.getItem(k)) || def;
  } catch (e) {
    return def;
  }
};
const guardar = (k, v) => {
  try {
    localStorage.setItem(k, JSON.stringify(v));
  } catch (e) {
    /* modo privado: no pasa nada */
  }
};

const ui = leer(GUARDADO, {});
const params = new URLSearchParams(location.search);
const st = {
  modo: MODOS[params.get('modo')] ? params.get('modo') : MODOS[ui.modo] ? ui.modo : 'clasico',
  imagenId: params.get('img') || '',
  dif: params.get('dif') || ui.dif || 'easy',
  categoria: 'Todas',
  busca: '',
  ayudas: 0, // ayudas pedidas en la partida actual (con ayudas no hay récord)
};

function pintarAyudas() {
  $('#statAyudas').hidden = st.ayudas === 0;
  $('#statAyudasN').textContent = st.ayudas;
}

function pedirAyuda() {
  const ok = st.modo === 'clasico' ? pistaClasico() : pistaDeslizante();
  if (!ok) return;
  st.ayudas++;
  pintarAyudas();
}

// Imágenes que se ven con el filtro de categoría y el buscador.
const norm = (t) => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const visibles = () =>
  IMAGENES.filter(
    (i) =>
      (st.categoria === 'Todas' || i.categoria === st.categoria) &&
      (!st.busca || norm(i.titulo).includes(st.busca)),
  );

// Al azar, sin repetir la actual ni las últimas que han salido.
const recientes = leer('sc_puzzles_recientes', []);
function imagenAlAzar() {
  let pool = visibles();
  if (!pool.length) pool = IMAGENES;
  const sinRepetir = pool.filter((i) => i.id !== st.imagenId && !recientes.includes(i.id));
  const elegir = sinRepetir.length ? sinRepetir : pool.filter((i) => i.id !== st.imagenId);
  const lista = elegir.length ? elegir : pool;
  return lista[Math.floor(Math.random() * lista.length)].id;
}
function apuntarReciente(id) {
  const i = recientes.indexOf(id);
  if (i >= 0) recientes.splice(i, 1);
  recientes.unshift(id);
  recientes.length = Math.min(recientes.length, Math.floor(IMAGENES.length / 2));
  guardar('sc_puzzles_recientes', recientes);
}
if (!IMAGENES.some((i) => i.id === st.imagenId)) st.imagenId = imagenAlAzar();

const imagenActual = () => IMAGENES.find((i) => i.id === st.imagenId) || IMAGENES[0];

// Recortes con fondo transparente (jugadores, entrenadores): se pintan
// sobre un fondo azul para que el puzzle tenga imagen en todas partes.
const preparadas = new Map();
function prepararImagen(img) {
  if (!img.fondo) return Promise.resolve(img.img);
  if (preparadas.has(img.id)) return preparadas.get(img.id);
  const p = new Promise(async (ok) => {
    try {
      await document.fonts.load('700 120px Oswald');
    } catch (e) {
      /* sin la fuente se usa otra */
    }
    const im = new Image();
    im.onload = () => {
      try {
        const W = 1200;
        const H = 800;
        const cv = document.createElement('canvas');
        cv.width = W;
        cv.height = H;
        const cx = cv.getContext('2d');
        const g = cx.createRadialGradient(W / 2, H * 0.45, 60, W / 2, H / 2, W * 0.75);
        g.addColorStop(0, '#2b5fb4');
        g.addColorStop(1, '#0a1f5c');
        cx.fillStyle = g;
        cx.fillRect(0, 0, W, H);
        // Rayas suaves, como una camiseta
        cx.fillStyle = 'rgba(255,255,255,0.05)';
        for (let x = -H; x < W; x += 90) {
          cx.beginPath();
          cx.moveTo(x, H);
          cx.lineTo(x + 45, H);
          cx.lineTo(x + 45 + H, 0);
          cx.lineTo(x + H, 0);
          cx.fill();
        }
        // El nombre en grande por todo el fondo: así ninguna pieza es
        // "azul liso" y se distinguen mejor.
        const nombre = img.titulo.toUpperCase();
        cx.save();
        cx.rotate(-0.12);
        cx.textBaseline = 'middle';
        for (let fila = 0, y = -40; y < H + 160; fila++, y += 130) {
          cx.font = `700 ${fila % 2 ? 92 : 120}px Oswald, Impact, sans-serif`;
          cx.fillStyle = fila % 2 ? 'rgba(253,185,19,0.13)' : 'rgba(255,255,255,0.10)';
          const paso = cx.measureText(nombre + '   ').width;
          for (let x = -W + (fila % 3) * 140; x < W * 1.6; x += paso) cx.fillText(nombre, x, y);
        }
        cx.restore();
        const esc = Math.min((H * 0.97) / im.naturalHeight, (W * 0.9) / im.naturalWidth);
        const w = im.naturalWidth * esc;
        const h = im.naturalHeight * esc;
        cx.drawImage(im, (W - w) / 2, H - h, w, h);
        ok(cv.toDataURL('image/jpeg', 0.9));
      } catch (e) {
        ok(img.img);
      }
    };
    im.onerror = () => ok(img.img);
    im.src = img.img;
  });
  preparadas.set(img.id, p);
  return p;
}

function formatoTiempo(s) {
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}

function claveRecord() {
  return `${st.modo}|${st.imagenId}|${st.dif}`;
}

function pintarRecord() {
  const r = leer(RECORDS, {})[claveRecord()];
  $('#statRecord').textContent = r
    ? formatoTiempo(r.segundos) + (r.movimientos != null ? ` · ${r.movimientos} mov.` : '')
    : '—';
}

function onStats({ segundos, extra, progreso }) {
  $('#statTiempo').textContent = formatoTiempo(segundos);
  $('#statExtra').textContent = extra;
  $('#statBarra').style.width = progreso + '%';
}

function onWin({ segundos, movimientos, detalle, clave }) {
  const records = leer(RECORDS, {});
  const antes = records[clave];
  const ayudas = st.ayudas;
  // Récord: menos tiempo (y, en el deslizante, también se guarda el
  // mínimo de movimientos por separado).
  // Con ayudas no cuenta para récord.
  const nuevoTiempo = !ayudas && (!antes || segundos < antes.segundos);
  const nuevosMov = !ayudas && movimientos != null && (!antes || antes.movimientos == null || movimientos < antes.movimientos);
  if (nuevoTiempo || nuevosMov) {
    records[clave] = {
      segundos: nuevoTiempo ? segundos : antes.segundos,
      movimientos: movimientos == null ? undefined : nuevosMov ? movimientos : antes.movimientos,
    };
    guardar(RECORDS, records);
  }
  pintarRecord();

  const img = imagenActual();
  $('#winTitulo').textContent = img.titulo;
  $('#winThumb').src = $('#previewImg').src;
  $('#winThumb').alt = img.titulo;
  $('#winStats').innerHTML =
    `<span>${MODOS[st.modo].nombre} · ${detalle}</span>` +
    `<span class="pz-pill"><i class="fas fa-clock"></i> ${formatoTiempo(segundos)}</span>` +
    (movimientos != null ? `<span class="pz-pill"><i class="fas fa-arrows-alt"></i> ${movimientos} movimientos</span>` : '') +
    (ayudas
      ? `<span class="pz-pill pz-pill-ayuda"><i class="fas fa-life-ring"></i> Necesitaste ${ayudas} ayuda${ayudas === 1 ? '' : 's'}</span>` +
        `<small class="pz-sin-record">Con ayudas no cuenta para récord. ¡La próxima, sin ayuda!</small>`
      : `<span class="pz-pill pz-pill-limpio"><i class="fas fa-medal"></i> Sin ayudas</span>`);
  $('#winRecord').hidden = !(antes && (nuevoTiempo || nuevosMov));
  setTimeout(() => {
    $('#puzzleWinModal').classList.remove('hidden');
    launchConfetti($('#puzzleConfetti'));
  }, st.modo === 'deslizante' ? 600 : 0);
}

let turno = 0;
async function empezar() {
  guardar(GUARDADO, { modo: st.modo, dif: st.dif });
  apuntarReciente(st.imagenId);
  const miTurno = ++turno;
  const modo = MODOS[st.modo];
  if (!modo.difs[st.dif]) st.dif = 'easy';
  const img = imagenActual();
  st.ayudas = 0;
  pintarAyudas();

  // Cabecera de la partida
  $('#pzTitulo').textContent = img.titulo;
  $('#pzSubtitulo').textContent = `${modo.nombre} · ${modo.difs[st.dif].label} (${modo.sub(modo.difs[st.dif])})`;
  $('#pzAyuda').textContent = modo.ayuda;
  $('#previewImg').alt = img.titulo;
  onStats({ segundos: 0, extra: '', progreso: 0 });
  pintarRecord();
  pintarSelectores();
  history.replaceState(null, '', `?modo=${st.modo}&img=${encodeURIComponent(img.id)}&dif=${st.dif}`);

  $('#zonaClasico').hidden = st.modo !== 'clasico';
  $('#zonaDeslizante').hidden = st.modo !== 'deslizante';
  detenerClasico();
  detenerDeslizante();
  const src = await prepararImagen(img);
  if (miTurno !== turno) return; // se eligió otra mientras se preparaba
  $('#previewImg').src = src;
  const imagen = { ...img, img: src };
  if (st.modo === 'clasico') iniciarClasico({ imagen, diffKey: st.dif, onStats, onWin });
  else iniciarDeslizante({ imagen, diffKey: st.dif, onStats, onWin });
}

// ── Selectores ─────────────────────────────────────
function pintarSelectores() {
  $$('[data-modo]').forEach((b) => {
    const activo = b.dataset.modo === st.modo;
    b.classList.toggle('activo', activo);
    b.setAttribute('aria-pressed', activo);
  });

  const modo = MODOS[st.modo];
  $('#pzDificultad').innerHTML = Object.entries(modo.difs)
    .map(
      ([k, d]) =>
        `<button type="button" data-dif="${k}" class="${k === st.dif ? 'activo' : ''}" aria-pressed="${k === st.dif}">` +
        `${d.label}<small>${modo.sub(d)}</small></button>`,
    )
    .join('');

  const ver = new Set(visibles().map((i) => i.id));
  $$('#pzGaleria .pz-img').forEach((b) => {
    b.classList.toggle('activo', b.dataset.img === st.imagenId);
    b.hidden = !ver.has(b.dataset.img);
  });
  $('#pzVacio').hidden = ver.size > 0;
  $$('#pzCategorias button').forEach((b) =>
    b.classList.toggle('activo', b.dataset.cat === st.categoria),
  );
}

function montarGaleria() {
  const cats = ['Todas', ...new Set(IMAGENES.map((i) => i.categoria))];
  const cuenta = (c) => (c === 'Todas' ? IMAGENES.length : IMAGENES.filter((i) => i.categoria === c).length);
  $('#pzCategorias').innerHTML = cats
    .map((c) => `<button type="button" data-cat="${c}">${c} <small>${cuenta(c)}</small></button>`)
    .join('');
  $('#pzGaleria').innerHTML = IMAGENES.map(
    (i) =>
      `<button type="button" class="pz-img${i.fondo ? ' con-fondo' : ''}" data-img="${i.id}" data-cat="${i.categoria}" title="${i.titulo}">` +
      `<img src="${i.img}" alt="${i.titulo}" loading="lazy" /><span>${i.titulo}</span></button>`,
  ).join('');
}

export function init() {
  montarGaleria();

  document.addEventListener('click', (e) => {
    const modo = e.target.closest('[data-modo]');
    const dif = e.target.closest('[data-dif]');
    const img = e.target.closest('.pz-img');
    const cat = e.target.closest('#pzCategorias [data-cat]');
    if (modo && modo.dataset.modo !== st.modo) {
      st.modo = modo.dataset.modo;
      empezar();
    } else if (dif) {
      st.dif = dif.dataset.dif;
      empezar();
    } else if (img) {
      st.imagenId = img.dataset.img;
      empezar();
      $('#pzJuego').scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (cat) {
      st.categoria = cat.dataset.cat;
      pintarSelectores();
    }
  });

  $('#restartBtn').addEventListener('click', empezar);
  $('#pistaBtn').addEventListener('click', pedirAyuda);
  $('#pzAzar').addEventListener('click', () => {
    st.imagenId = imagenAlAzar();
    empezar();
    $('#pzJuego').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  $('#pzBuscar').addEventListener('input', (e) => {
    st.busca = norm(e.target.value.trim());
    pintarSelectores();
  });
  $('#previewBtn').addEventListener('click', () => $('#previewModal').classList.remove('hidden'));
  $('#previewModal').addEventListener('click', () => $('#previewModal').classList.add('hidden'));
  $('#closeWinBtn').addEventListener('click', () => $('#puzzleWinModal').classList.add('hidden'));
  $('#otraBtn').addEventListener('click', () => {
    $('#puzzleWinModal').classList.add('hidden');
    $('#pzElegir').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  $('#nextBtn').addEventListener('click', () => {
    $('#puzzleWinModal').classList.add('hidden');
    st.imagenId = imagenAlAzar();
    empezar();
    $('#pzJuego').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      $('#previewModal').classList.add('hidden');
      $('#puzzleWinModal').classList.add('hidden');
    }
  });

  empezar().then(() => {
    const activa = $('#pzGaleria .pz-img.activo');
    const gal = $('#pzGaleria');
    if (activa)
      gal.scrollTop += activa.getBoundingClientRect().top - gal.getBoundingClientRect().top - 10;
  });
}
