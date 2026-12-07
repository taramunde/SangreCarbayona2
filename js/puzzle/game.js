// ===================================
// PUZZLE CLÁSICO (piezas con pestañas)
// Lo maneja js/puzzle/app.js: iniciarClasico() con la imagen y la
// dificultad elegidas; avisa del tiempo/progreso y de la victoria con
// los callbacks que recibe.
// ===================================
import { DIFFICULTIES } from './config.js?nocache=20261207p2';
import { createPieceSVG } from './jigsaw.js?nocache=20261207p2';

const $ = (s) => document.querySelector(s);

const TRAY_SCALE = 0.52;

const state = {
  imagen: null,
  diffKey: 'medium',
  boardW: 800,
  boardH: 528,
  pieces: [],
  won: false,
  activo: false,
};
let cb = { onStats: () => {}, onWin: () => {} };

let boardWrap, board, tray, trayCount;
let timer = null;
let seconds = 0;
let preparado = false;

function measureBoard() {
  const diff = DIFFICULTIES[state.diffKey] || DIFFICULTIES.medium;
  const anchoIdeal = diff.cols * 110;
  const maxW = Math.min(boardWrap.clientWidth - 24, 900, anchoIdeal);

  const pieceW = Math.floor(maxW / diff.cols);
  const pieceH = Math.floor((maxW * 0.66) / diff.rows);

  state.boardW = pieceW * diff.cols;
  state.boardH = pieceH * diff.rows;

  board.style.width = state.boardW + 'px';
  board.style.height = state.boardH + 'px';
}

function generateTabs(rows, cols) {
  const hTabs = Array.from({ length: rows + 1 }, () => Array(cols).fill(0));
  const vTabs = Array.from({ length: rows }, () => Array(cols + 1).fill(0));
  for (let r = 1; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      hTabs[r][c] = Math.random() > 0.5 ? 1 : -1;
    }
  }
  for (let r = 0; r < rows; r++) {
    for (let c = 1; c < cols; c++) {
      vTabs[r][c] = Math.random() > 0.5 ? 1 : -1;
    }
  }
  return { hTabs, vTabs };
}

function currentGeom() {
  const diff = DIFFICULTIES[state.diffKey];
  const pw = state.boardW / diff.cols;
  const ph = state.boardH / diff.rows;
  const tabSize = Math.floor(Math.min(pw, ph) * 0.42);
  return { diff, pw, ph, tabSize };
}

function buildLevel() {
  clearInterval(timer);
  seconds = 0;
  state.won = false;

  measureBoard();

  const diff = DIFFICULTIES[state.diffKey];
  const rows = diff.rows,
    cols = diff.cols;
  const { hTabs, vTabs } = generateTabs(rows, cols);

  state.pieces = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const tabs = {
        top: hTabs[r][c],
        bottom: hTabs[r + 1][c],
        left: vTabs[r][c],
        right: vTabs[r][c + 1],
      };
      if (r === 0) tabs.top = 0;
      if (r === rows - 1) tabs.bottom = 0;
      if (c === 0) tabs.left = 0;
      if (c === cols - 1) tabs.right = 0;

      state.pieces.push({
        id: `${r}-${c}`,
        r,
        c,
        tabs,
        location: 'tray',
        x: 0,
        y: 0,
        group: `${r}-${c}`,
      });
    }
  }

  // Mezcla de verdad (Fisher-Yates).
  for (let i = state.pieces.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [state.pieces[i], state.pieces[j]] = [state.pieces[j], state.pieces[i]];
  }
  render();
  startTimer();
}

function avisarStats() {
  const placed = state.pieces.filter((p) => p.location === 'placed').length;
  const total = state.pieces.length;
  cb.onStats({
    segundos: seconds,
    extra: `${placed}/${total} piezas`,
    progreso: total ? Math.round((placed / total) * 100) : 0,
  });
}

function startTimer() {
  avisarStats();
  timer = setInterval(() => {
    seconds++;
    avisarStats();
  }, 1000);
}

function render() {
  const img = state.imagen.img;
  const { pw, ph, tabSize } = currentGeom();

  board.innerHTML = '';
  tray.innerHTML = '';

  for (const p of state.pieces) {
    if (p.location === 'tray') continue;
    const wrapper = document.createElement('div');
    wrapper.className =
      'piece' + (p.location === 'placed' ? ' placed' : ' loose-on-board');
    wrapper.style.position = 'absolute';
    wrapper.dataset.id = p.id;

    let left, top;
    if (p.location === 'placed') {
      left = p.c * pw - tabSize;
      top = p.r * ph - tabSize;
    } else {
      left = p.x;
      top = p.y;
    }
    wrapper.style.left = left + 'px';
    wrapper.style.top = top + 'px';
    wrapper.style.width = pw + tabSize * 2 + 'px';
    wrapper.style.height = ph + tabSize * 2 + 'px';
    wrapper.style.zIndex = p.location === 'placed' ? 1 : 5;

    const { svg } = createPieceSVG({
      id: p.id,
      r: p.r,
      c: p.c,
      tabs: p.tabs,
      w: pw,
      h: ph,
      tabSize,
      boardW: state.boardW,
      boardH: state.boardH,
      imgSrc: img,
      scale: 1,
      isTray: false,
    });
    wrapper.appendChild(svg);

    if (p.location !== 'placed') {
      wrapper.addEventListener('pointerdown', (e) =>
        onPointerDown(e, p, { fromTray: false }),
      );
    }
    board.appendChild(wrapper);
  }

  const trayPieces = state.pieces.filter((p) => p.location === 'tray');
  trayCount.textContent = trayPieces.length
    ? `${trayPieces.length} piezas por colocar · arrástralas al tablero`
    : '';

  for (const p of trayPieces) {
    const wrapper = document.createElement('div');
    wrapper.className = 'piece';
    wrapper.dataset.id = p.id;
    wrapper.style.width = pw * TRAY_SCALE + tabSize * 2 * TRAY_SCALE + 'px';
    wrapper.style.height = ph * TRAY_SCALE + tabSize * 2 * TRAY_SCALE + 'px';
    const { svg } = createPieceSVG({
      id: p.id,
      r: p.r,
      c: p.c,
      tabs: p.tabs,
      w: pw,
      h: ph,
      tabSize,
      boardW: state.boardW,
      boardH: state.boardH,
      imgSrc: img,
      scale: TRAY_SCALE,
      isTray: true,
    });
    wrapper.appendChild(svg);
    wrapper.addEventListener('pointerdown', (e) =>
      onPointerDown(e, p, { fromTray: true }),
    );
    tray.appendChild(wrapper);
  }

  avisarStats();

  const placed = state.pieces.filter((p) => p.location === 'placed').length;
  const total = state.pieces.length;
  if (total > 0 && placed === total && !state.won) {
    state.won = true;
    clearInterval(timer);
    const diff = DIFFICULTIES[state.diffKey];
    cb.onWin({
      segundos: seconds,
      detalle: `${diff.label} · ${diff.count} piezas`,
      clave: `clasico|${state.imagen.id}|${state.diffKey}`,
    });
  }
}

function onPointerDown(e, p, { fromTray }) {
  e.stopPropagation();
  e.preventDefault();
  const img = state.imagen.img;
  const { pw, ph, tabSize } = currentGeom();

  const groupPieces = state.pieces.filter((x) => x.group === p.group);
  const rect = e.currentTarget.getBoundingClientRect();
  const scaleAtGrab = fromTray ? TRAY_SCALE : 1;
  const offX = (e.clientX - rect.left) / scaleAtGrab;
  const offY = (e.clientY - rect.top) / scaleAtGrab;

  const dragGhost = document.createElement('div');
  dragGhost.style.position = 'fixed';
  dragGhost.style.zIndex = 100;
  dragGhost.style.pointerEvents = 'none';
  dragGhost.style.transform = 'scale(1.05) rotate(1deg)';

  groupPieces.forEach((gp) => {
    const el = $(`[data-id="${gp.id}"]`);
    if (el) el.style.visibility = 'hidden';

    const svgWrap = document.createElement('div');
    svgWrap.style.position = 'absolute';
    svgWrap.style.left = (gp.c - p.c) * pw + 'px';
    svgWrap.style.top = (gp.r - p.r) * ph + 'px';
    svgWrap.style.width = pw + tabSize * 2 + 'px';
    svgWrap.style.height = ph + tabSize * 2 + 'px';

    const { svg } = createPieceSVG({
      id: gp.id + '-drag',
      r: gp.r,
      c: gp.c,
      tabs: gp.tabs,
      w: pw,
      h: ph,
      tabSize,
      boardW: state.boardW,
      boardH: state.boardH,
      imgSrc: img,
      scale: 1,
      isTray: false,
    });
    svgWrap.appendChild(svg);
    dragGhost.appendChild(svgWrap);
  });

  document.body.appendChild(dragGhost);

  const move = (ev) => {
    dragGhost.style.left = ev.clientX - offX + 'px';
    dragGhost.style.top = ev.clientY - offY + 'px';
  };

  const up = (ev) => {
    document.removeEventListener('pointermove', move);
    document.removeEventListener('pointerup', up);
    dragGhost.remove();

    const boardRect = board.getBoundingClientRect();
    const ghostLeft = ev.clientX - offX;
    const ghostTop = ev.clientY - offY;
    const relLeft = ghostLeft - boardRect.left;
    const relTop = ghostTop - boardRect.top;

    const targetLeft = pw * p.c - tabSize;
    const targetTop = ph * p.r - tabSize;
    const distToBoard = Math.hypot(relLeft - targetLeft, relTop - targetTop);
    const snapTolerance = Math.min(pw, ph) * 0.35;

    if (distToBoard < snapTolerance) {
      groupPieces.forEach((gp) => (gp.location = 'placed'));
    } else {
      const margin = tabSize * 2;
      const overBoard =
        ghostLeft + (pw + tabSize * 2) > boardRect.left - margin &&
        ghostLeft < boardRect.right + margin &&
        ghostTop + (ph + tabSize * 2) > boardRect.top - margin &&
        ghostTop < boardRect.bottom + margin;

      if (overBoard) {
        // Una pieza soltada justo fuera del borde se queda dentro del
        // recuadro visible (si no, no habría forma de volver a cogerla).
        const clampX = (valor) => Math.max(0, Math.min(valor, state.boardW - pw));
        const clampY = (valor) => Math.max(0, Math.min(valor, state.boardH - ph));

        groupPieces.forEach((gp) => {
          gp.location = 'board';
          gp.x = clampX(relLeft + (gp.c - p.c) * pw);
          gp.y = clampY(relTop + (gp.r - p.r) * ph);
        });

        let merged = false;
        for (let gp of groupPieces) {
          const others = state.pieces.filter(
            (x) =>
              x.group !== gp.group &&
              (x.location === 'board' || x.location === 'placed'),
          );

          for (let other of others) {
            const isAdjacent =
              Math.abs(other.r - gp.r) + Math.abs(other.c - gp.c) === 1;
            if (isAdjacent) {
              const expectedX = gp.x + (other.c - gp.c) * pw;
              const expectedY = gp.y + (other.r - gp.r) * ph;

              const actualOtherX =
                other.location === 'placed' ? other.c * pw - tabSize : other.x;
              const actualOtherY =
                other.location === 'placed' ? other.r * ph - tabSize : other.y;

              const distToOther = Math.hypot(
                actualOtherX - expectedX,
                actualOtherY - expectedY,
              );

              if (distToOther < snapTolerance) {
                const oldGroup = other.group;
                const newGroup = gp.group;

                if (other.location === 'placed') {
                  state.pieces
                    .filter((x) => x.group === newGroup || x.group === oldGroup)
                    .forEach((x) => {
                      x.group = newGroup;
                      x.location = 'placed';
                    });
                } else {
                  state.pieces
                    .filter((x) => x.group === oldGroup)
                    .forEach((x) => {
                      x.group = newGroup;
                      x.x = clampX(gp.x + (x.c - gp.c) * pw);
                      x.y = clampY(gp.y + (x.r - gp.r) * ph);
                    });

                  const totalInGroup = state.pieces.filter(
                    (x) => x.group === newGroup,
                  ).length;
                  if (totalInGroup === state.pieces.length) {
                    state.pieces.forEach((x) => (x.location = 'placed'));
                  }
                }
                merged = true;
              }
            }
          }
          if (merged) break;
        }
      } else {
        groupPieces.forEach((gp) => (gp.location = 'tray'));
      }
    }
    render();
  };

  dragGhost.style.left = e.clientX - offX + 'px';
  dragGhost.style.top = e.clientY - offY + 'px';
  document.addEventListener('pointermove', move);
  document.addEventListener('pointerup', up);
}

// Listeners de la bandeja: una sola vez.
function preparar() {
  if (preparado) return;
  preparado = true;
  boardWrap = $('#boardWrap');
  board = $('#board');
  tray = $('#tray');
  trayCount = $('#trayCount');

  $('#trayLeft')?.addEventListener('click', () =>
    tray.scrollBy({ left: -320, behavior: 'smooth' }),
  );
  $('#trayRight')?.addEventListener('click', () =>
    tray.scrollBy({ left: 320, behavior: 'smooth' }),
  );

  let isDown = false,
    startX,
    scrollLeft;
  tray.addEventListener('pointerdown', (e) => {
    if (e.target.closest('.piece')) return;
    isDown = true;
    tray.classList.add('dragging');
    startX = e.pageX - tray.offsetLeft;
    scrollLeft = tray.scrollLeft;
  });
  tray.addEventListener('pointermove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - tray.offsetLeft;
    tray.scrollLeft = scrollLeft - (x - startX) * 1.6;
  });
  const soltar = () => {
    isDown = false;
    tray.classList.remove('dragging');
  };
  tray.addEventListener('pointerup', soltar);
  tray.addEventListener('pointerleave', soltar);
  tray.addEventListener(
    'wheel',
    (e) => {
      if (Math.abs(e.deltaX) < Math.abs(e.deltaY)) {
        e.preventDefault();
        tray.scrollLeft += e.deltaY;
      }
    },
    { passive: false },
  );

  let espera = null;
  window.addEventListener('resize', () => {
    if (!state.activo) return;
    clearTimeout(espera);
    espera = setTimeout(() => {
      // Al cambiar el tamaño, las piezas sueltas se escalan con el tablero.
      const antesW = state.boardW;
      const antesH = state.boardH;
      measureBoard();
      state.pieces.forEach((p) => {
        p.x = (p.x * state.boardW) / antesW;
        p.y = (p.y * state.boardH) / antesH;
      });
      render();
    }, 150);
  });
}

// AYUDA: hace parpadear una pieza que encaja junto a las ya colocadas
// (o una esquina si aún no hay ninguna) y el sitio del tablero donde va.
// Dura hasta el siguiente movimiento. Devuelve true si ha enseñado algo.
export function pistaClasico() {
  if (!state.activo || state.won) return false;
  // Si la ayuda anterior sigue a la vista, no se cuenta otra.
  if (board.querySelector('.pz-pista-destino')) return false;
  const diff = DIFFICULTIES[state.diffKey];
  const enSitio = new Set(
    state.pieces.filter((p) => p.location === 'placed').map((p) => p.id),
  );
  const pendientes = state.pieces.filter((p) => p.location !== 'placed');
  if (!pendientes.length) return false;
  const tocaColocada = (p) =>
    [[-1, 0], [1, 0], [0, -1], [0, 1]].some(([dr, dc]) => enSitio.has(`${p.r + dr}-${p.c + dc}`));
  const esquina = (p) => (p.r === 0 || p.r === diff.rows - 1) && (p.c === 0 || p.c === diff.cols - 1);
  const borde = (p) => p.r === 0 || p.r === diff.rows - 1 || p.c === 0 || p.c === diff.cols - 1;
  // En el orden de la bandeja, para que la primera sea la más a mano.
  const enOrden = [...pendientes].sort(
    (a, b) => (a.location === 'tray' ? 0 : 1) - (b.location === 'tray' ? 0 : 1),
  );
  const pieza =
    enOrden.find(tocaColocada) || enOrden.find(esquina) || enOrden.find(borde) || enOrden[0];

  quitarPista();
  const el = (pieza.location === 'tray' ? tray : board).querySelector(`.piece[data-id="${pieza.id}"]`);
  if (el) {
    el.classList.add('pz-pista');
    if (pieza.location === 'tray') {
      tray.scrollTo({
        left: el.offsetLeft - tray.clientWidth / 2 + el.offsetWidth / 2,
        behavior: 'smooth',
      });
    }
  }
  const { pw, ph } = currentGeom();
  const destino = document.createElement('div');
  destino.className = 'pz-pista-destino';
  destino.style.left = pieza.c * pw + 'px';
  destino.style.top = pieza.r * ph + 'px';
  destino.style.width = pw + 'px';
  destino.style.height = ph + 'px';
  destino.innerHTML = '<i class="fas fa-crosshairs"></i>';
  board.appendChild(destino);
  return true;
}

function quitarPista() {
  document.querySelectorAll('.pz-pista').forEach((e) => e.classList.remove('pz-pista'));
  document.querySelectorAll('.pz-pista-destino').forEach((e) => e.remove());
}

export function iniciarClasico({ imagen, diffKey, onStats, onWin }) {
  preparar();
  state.imagen = imagen;
  state.diffKey = DIFFICULTIES[diffKey] ? diffKey : 'medium';
  state.activo = true;
  cb = { onStats, onWin };
  buildLevel();
}

export function detenerClasico() {
  state.activo = false;
  clearInterval(timer);
}
