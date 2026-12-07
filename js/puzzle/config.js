// ===================================
// PUZZLES CARBAYONES — imágenes y dificultades
//
// IMÁGENES: la lista se hace SOLA al hacer `npm run subir`
// (generador/generar-imagenes-puzzle.js → js/data-imagenes-puzzle.js)
// con todo lo que haya en img/temporadas, img/campos, img/jugadores e
// img/entrenadores. Para añadir imágenes basta con meterlas en esas
// carpetas.
//
// EXTRA: imágenes de otras carpetas que también se quieren en los
// puzzles. Copia una línea y cambia id (único), titulo, categoria e img
// (ruta desde la raíz de la web).
//
// Las imágenes que no tienen la proporción del tablero se recortan por
// el centro (no se deforman). Las de fondo transparente (fondo: true)
// se ponen sobre un fondo azul.
// ===================================

const EXTRA = [
  { id: 'buenavista', titulo: 'Estadio de Buenavista', categoria: 'Campos', img: 'img/varios/EstadioBuenavista.webp' },
];

const AUTO = (typeof window !== 'undefined' && window.IMAGENES_PUZZLE) || [];

// Orden de la galería: campos, plantillas, jugadores, entrenadores.
const ORDEN = ['Campos', 'Plantillas', 'Jugadores', 'Entrenadores'];
const vistas = new Set();
export const IMAGENES = [...EXTRA, ...AUTO]
  .filter((i) => !vistas.has(i.img) && vistas.add(i.img))
  .map((i, n) => ({ ...i, img: '../' + i.img, n }))
  .sort((a, b) => {
    const oa = ORDEN.indexOf(a.categoria);
    const ob = ORDEN.indexOf(b.categoria);
    return (oa < 0 ? 99 : oa) - (ob < 0 ? 99 : ob) || a.n - b.n;
  });

// Puzzle clásico (piezas con pestañas).
export const DIFFICULTIES = {
  easy: { label: 'Fácil', cols: 4, rows: 3, count: 12 },
  medium: { label: 'Medio', cols: 7, rows: 5, count: 35 },
  hard: { label: 'Difícil', cols: 10, rows: 8, count: 80 },
  legend: { label: 'Leyenda', cols: 14, rows: 10, count: 140 },
};

// Puzzle deslizante (cuadrícula N×N con un hueco).
export const DESLIZANTE = {
  easy: { label: 'Fácil', n: 3 },
  medium: { label: 'Medio', n: 4 },
  hard: { label: 'Difícil', n: 5 },
  legend: { label: 'Leyenda', n: 6 },
};
