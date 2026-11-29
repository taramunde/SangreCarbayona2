/* ===================================
   TARJETAS-COMPARTIR.JS
   Imágenes 1200×630 para la vista previa al compartir (WhatsApp,
   Telegram, X...) de las páginas de /partidos/: escudo del Oviedo y del
   rival a cada lado, con el resultado (página de partido) o el balance
   V-E-D (página de rival) en el centro. Mismo estilo que la tarjeta del
   próximo partido (generar-previa-partido.js).

   Las usa generar-partidos.js. Para no rehacer ~1000 imágenes en cada
   subida, se guarda en img/compartir/partidos/indice.json una "huella"
   de los datos de cada una y solo se vuelve a dibujar si cambia (o si
   falta el archivo). Si sharp no está instalado, no se para nada: las
   páginas se quedan con la imagen que ya tuvieran.
   =================================== */

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

// Súbelo si cambias el diseño, para que se rehagan todas.
const VERSION_DISENO = 1;

const RAIZ = path.join(__dirname, '..');
const CARPETA_REL = 'img/compartir/partidos';
const CARPETA = path.join(RAIZ, CARPETA_REL);
const INDICE = path.join(CARPETA, 'indice.json');

const esc = (s) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

function huella(datos) {
  return crypto
    .createHash('sha1')
    .update(JSON.stringify({ v: VERSION_DISENO, ...datos }))
    .digest('hex')
    .slice(0, 10);
}

function leerIndice() {
  try {
    return JSON.parse(fs.readFileSync(INDICE, 'utf8'));
  } catch {
    return {};
  }
}

/** URL relativa a la raíz de la web (con ?v= para que WhatsApp no tire
 *  de una versión vieja si la imagen cambia). */
function rutaTarjeta(slug, datos) {
  return `${CARPETA_REL}/${slug}.jpg?v=${huella(datos)}`;
}

// ── Dibujo ───────────────────────────────────────────────────────
function tamNombre(nombre) {
  const n = String(nombre).length;
  return n <= 14 ? 40 : n <= 20 ? 34 : n <= 26 ? 28 : n <= 34 ? 24 : 20;
}

// Nombres muy largos en dos líneas
function lineasNombre(nombre) {
  const t = String(nombre);
  if (t.length <= 26) return [t];
  const pal = t.split(' ');
  let mejor = [t];
  let dif = Infinity;
  for (let i = 1; i < pal.length; i++) {
    const a = pal.slice(0, i).join(' ');
    const b = pal.slice(i).join(' ');
    const d = Math.abs(a.length - b.length);
    if (d < dif) {
      dif = d;
      mejor = [a, b];
    }
  }
  return mejor;
}

function textoNombre(nombre, x) {
  const lineas = lineasNombre(nombre);
  const tam = tamNombre(lineas.reduce((a, b) => (a.length > b.length ? a : b)));
  return lineas
    .map(
      (l, i) =>
        `<text x="${x}" y="${468 + i * (tam + 6)}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="${tam}" font-weight="700" fill="#ffffff">${esc(l)}</text>`,
    )
    .join('');
}

function iniciales(nombre) {
  return (
    String(nombre)
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .split(/[^A-Za-z0-9]+/)
      .filter((p) => p.length > 2 && !/^(real|club|c\.?f|cd|sd|ud|ad|atletico|deportivo|de|del|la|los)$/i.test(p))
      .slice(0, 2)
      .map((p) => p[0].toUpperCase())
      .join('') || '?'
  );
}

async function escudoPng(sharp, rutaRel, lado) {
  const limpia = rutaRel ? String(rutaRel).replace(/^(\.\.\/)+/, '').replace(/^\/+/, '') : '';
  const ruta = limpia && !/^https?:/.test(limpia) ? path.join(RAIZ, limpia) : null;
  if (!ruta || !fs.existsSync(ruta)) return null;
  return sharp(ruta)
    .resize(lado, lado, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer();
}

/**
 * d = { arriba, linea, local, visitante, escudoLocal, escudoVisitante,
 *       centro, centroPeq, pie }
 */
async function dibujar(sharp, d, salida) {
  const W = 1200;
  const H = 630;
  const lado = 250;
  const el = await escudoPng(sharp, d.escudoLocal, lado);
  const ev = await escudoPng(sharp, d.escudoVisitante, lado);
  const circulo = (cx, nombre) =>
    `<circle cx="${cx}" cy="285" r="115" fill="#ffffff" opacity="0.12"/>
     <text x="${cx}" y="315" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="84" font-weight="700" fill="#ffffff">${esc(iniciales(nombre))}</text>`;
  const tamCentro = d.centro.length <= 5 ? 120 : d.centro.length <= 8 ? 96 : 76;
  const pie = d.pie || '';
  const svg = `
  <svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#0b1f3d"/>
        <stop offset="1" stop-color="#1a4a8a"/>
      </linearGradient>
    </defs>
    <rect width="${W}" height="${H}" fill="url(#g)"/>
    <rect x="0" y="${H - 92}" width="${W}" height="92" fill="#081730" opacity="0.85"/>
    <rect x="0" y="0" width="${W}" height="8" fill="#c9a227"/>
    <text x="${W / 2}" y="70" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="30" font-weight="700" letter-spacing="6" fill="#c9a227">${esc(d.arriba)}</text>
    <text x="${W / 2}" y="112" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="${d.linea.length > 70 ? 21 : 26}" fill="#dbe4f3">${esc(d.linea)}</text>
    ${el ? '' : circulo(300, d.local)}
    ${ev ? '' : circulo(900, d.visitante)}
    <text x="${W / 2}" y="${300 + tamCentro / 3}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="${tamCentro}" font-weight="700" fill="#ffffff">${esc(d.centro)}</text>
    ${d.centroPeq ? `<text x="${W / 2}" y="${300 + tamCentro / 3 + 48}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="24" fill="#dbe4f3">${esc(d.centroPeq)}</text>` : ''}
    ${textoNombre(d.local, 300)}
    ${textoNombre(d.visitante, 900)}
    <text x="40" y="${H - 38}" font-family="Arial, Helvetica, sans-serif" font-size="${pie.length > 62 ? 22 : pie.length > 52 ? 25 : 28}" fill="#ffffff">${esc(pie)}</text>
    <text x="${W - 40}" y="${H - 38}" text-anchor="end" font-family="Arial, Helvetica, sans-serif" font-size="26" font-weight="700" fill="#c9a227">Sangre Carbayona</text>
  </svg>`;
  const capas = [];
  if (el) capas.push({ input: el, left: 300 - lado / 2, top: 160 });
  if (ev) capas.push({ input: ev, left: 900 - lado / 2, top: 160 });
  const buf = await sharp(Buffer.from(svg)).composite(capas).jpeg({ quality: 82, mozjpeg: true }).toBuffer();
  fs.writeFileSync(salida, buf);
}

/**
 * trabajos = [{ slug, datos }]. Dibuja solo las que cambian y borra las
 * que ya no corresponden a ninguna página.
 */
async function generarTarjetas(trabajos) {
  let sharp;
  try {
    sharp = require('sharp');
  } catch {
    console.warn('  ⚠ Tarjetas de compartir: falta sharp (npm install). Se dejan las imágenes que ya hubiera.');
    return;
  }
  fs.mkdirSync(CARPETA, { recursive: true });
  const viejo = leerIndice();
  const nuevo = {};
  let hechas = 0;
  for (const { slug, datos } of trabajos) {
    const h = huella(datos);
    const archivo = path.join(CARPETA, `${slug}.jpg`);
    nuevo[slug] = h;
    if (viejo[slug] === h && fs.existsSync(archivo)) continue;
    try {
      await dibujar(sharp, datos, archivo);
      hechas++;
    } catch (err) {
      console.warn(`  ⚠ No se pudo dibujar la tarjeta ${slug}: ${err.message}`);
      delete nuevo[slug];
    }
  }
  let borradas = 0;
  fs.readdirSync(CARPETA).forEach((f) => {
    if (f.endsWith('.jpg') && !nuevo[f.slice(0, -4)]) {
      fs.unlinkSync(path.join(CARPETA, f));
      borradas++;
    }
  });
  const ordenado = Object.fromEntries(Object.entries(nuevo).sort(([a], [b]) => a.localeCompare(b)));
  const json = JSON.stringify(ordenado, null, 1) + '\n';
  if (!fs.existsSync(INDICE) || fs.readFileSync(INDICE, 'utf8') !== json) fs.writeFileSync(INDICE, json);
  console.log(
    `  ✔ Tarjetas de compartir: ${trabajos.length} (${hechas} dibujadas ahora${borradas ? `, ${borradas} borradas` : ''}) → ${CARPETA_REL}/`,
  );
}

module.exports = { rutaTarjeta, generarTarjetas };
