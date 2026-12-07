#!/usr/bin/env node
/**
 * generar-imagenes-puzzle.js — hace la lista de imágenes de los Puzzles
 * Carbayones (js/data-imagenes-puzzle.js) a partir de lo que haya en las
 * carpetas de img/. Se ejecuta solo con `npm run subir` / `npm run generar`,
 * así que cada foto nueva que metas en esas carpetas entra sola en los
 * puzzles (y en el modo aleatorio).
 *
 * Carpetas que se miran (CARPETAS, abajo):
 *   img/temporadas  → Plantillas   ("Plantilla 2006/07")
 *   img/campos      → Campos       (nombre del campo, de js/data-fotos-campos.js)
 *   img/jugadores   → Jugadores    (apodo del jugador, de js/data-jugadores.js)
 *   img/entrenadores→ Entrenadores (nombre del entrenador)
 * Si no se encuentra el nombre, se saca del archivo: "SantiCazorla" →
 * "Santi Cazorla".
 *
 * Se descartan las imágenes pequeñas (menos de MIN_LADO px en el lado
 * corto). Las que tienen fondo transparente (recortes de jugadores) se
 * marcan con "fondo": la página las pone sobre un fondo azul.
 */

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const RAIZ = path.join(__dirname, '..');
const SALIDA = path.join(RAIZ, 'js', 'data-imagenes-puzzle.js');
const EXT = /\.(webp|jpe?g|png)$/i;
const MIN_LADO = 300;

const CARPETAS = [
  { dir: 'img/temporadas', categoria: 'Plantillas' },
  { dir: 'img/campos', categoria: 'Campos' },
  { dir: 'img/jugadores', categoria: 'Jugadores' },
  { dir: 'img/entrenadores', categoria: 'Entrenadores' },
];

function cargar() {
  const ctx = { window: {}, console, localStorage: { getItem: () => 'es' } };
  ctx.globalThis = ctx;
  vm.createContext(ctx);
  ['data-club', 'data-jugadores', 'data-campos', 'data-fotos-campos'].forEach((f) => {
    const ruta = path.join(RAIZ, 'js', f + '.js');
    if (!fs.existsSync(ruta)) return;
    let src = fs.readFileSync(ruta, 'utf8');
    if (f === 'data-club') src = src.replace(/^const CLUB_DATA/m, 'var CLUB_DATA');
    vm.runInContext(src, ctx, { filename: f });
  });
  return ctx;
}

// Nombres que no se pueden sacar ni de los datos ni del archivo.
const TITULOS = {
  'img/entrenadores/AlvaroCervera.webp': 'Álvaro Cervera',
  'img/entrenadores/AlvaroPerez.webp': 'Álvaro Pérez',
  'img/entrenadores/AntonEntrenador.webp': 'Antón',
  'img/entrenadores/Antic.webp': 'Radomir Antić',
};

const deCamel = (base) =>
  base
    .replace(/(\d{4})$/, ' ($1)')
    .replace(/([a-záéíóúñ])([A-ZÁÉÍÓÚÑ])/g, '$1 $2')
    .replace(/\s+/g, ' ')
    .trim();

async function main() {
  let sharp = null;
  try {
    sharp = require('sharp');
  } catch (e) {
    console.log('  ⚠ Sin "sharp": no se comprueba el tamaño de las imágenes.');
  }

  const ctx = cargar();
  const D = ctx.window.CLUB_DATA || ctx.CLUB_DATA || {};
  // Ruta de imagen → nombre (jugadores y entrenadores con foto local).
  const nombrePorRuta = new Map();
  const maestros = [D.jugadoresMaestro || {}, D.entrenadorMaestro || {}];
  maestros.forEach((m) =>
    Object.values(m).forEach((p) => {
      if (p && typeof p.imagen === 'string' && p.imagen.startsWith('img/'))
        nombrePorRuta.set(p.imagen, p.apodo || p.nombreCompleto || p.nombre);
    }),
  );
  // Fotos de campos → nombre actual del campo.
  const fotosCampos = ctx.window.FOTOS_CAMPOS || {};
  const campos = (D.campos || ctx.CLUB_DATA?.campos || []).reduce((o, c) => ((o[c.id] = c), o), {});
  Object.entries(fotosCampos).forEach(([id, ruta]) => {
    const c = campos[id];
    if (c) nombrePorRuta.set(ruta, c.nombres[c.nombres.length - 1].nombre);
  });

  const lista = [];
  let pequenas = 0;
  for (const { dir, categoria } of CARPETAS) {
    const abs = path.join(RAIZ, dir);
    if (!fs.existsSync(abs)) continue;
    const archivos = fs.readdirSync(abs).filter((f) => EXT.test(f)).sort((a, b) => a.localeCompare(b, 'es'));
    for (const f of archivos) {
      const ruta = `${dir}/${f}`;
      let fondo = false;
      if (sharp) {
        try {
          const m = await sharp(path.join(abs, f)).metadata();
          if (Math.min(m.width, m.height) < MIN_LADO) {
            pequenas++;
            continue;
          }
          fondo = !!m.hasAlpha;
        } catch (e) {
          continue;
        }
      }
      const base = f.replace(EXT, '');
      let titulo = TITULOS[ruta] || nombrePorRuta.get(ruta) || deCamel(base);
      if (categoria === 'Plantillas' && /^\d{4}-\d{2}$/.test(base)) titulo = `Plantilla ${base.replace('-', '/')}`;
      const o = { id: `${categoria.toLowerCase()}-${base.toLowerCase()}`, titulo, categoria, img: ruta };
      if (fondo) o.fondo = true;
      lista.push(o);
    }
  }
  // Plantillas: de la más reciente a la más antigua.
  lista.sort((a, b) =>
    a.categoria === 'Plantillas' && b.categoria === 'Plantillas' ? b.img.localeCompare(a.img) : 0,
  );

  const salida =
    '/* Generado por generador/generar-imagenes-puzzle.js al hacer npm run subir.\n' +
    '   NO EDITAR A MANO: se rehace solo a partir de las carpetas de img/. */\n' +
    'window.IMAGENES_PUZZLE = ' +
    JSON.stringify(lista, null, 1) +
    ';\n';
  const antes = fs.existsSync(SALIDA) ? fs.readFileSync(SALIDA, 'utf8') : '';
  if (antes !== salida) fs.writeFileSync(SALIDA, salida);
  const porCat = lista.reduce((o, x) => ((o[x.categoria] = (o[x.categoria] || 0) + 1), o), {});
  console.log(
    `✔ Imágenes de puzzles: ${lista.length} (${Object.entries(porCat).map(([k, v]) => `${v} ${k.toLowerCase()}`).join(', ')})` +
      (pequenas ? ` · ${pequenas} descartadas por pequeñas` : ''),
  );
}

main().catch((e) => {
  console.error('✖ generar-imagenes-puzzle:', e.message);
  process.exit(1);
});
