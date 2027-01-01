#!/usr/bin/env node
/* ===================================
   GENERAR-LIGAS-COPAS.JS
   «Ligas y Copas» es una sola página (primera-division.html) con
   pestañas por competición. Para que al compartir el enlace salga la
   imagen y el título de cada competición (WhatsApp, Facebook... leen el
   HTML sin ejecutar el JS), se crea una copia por competición:
   ligas-segunda.html, ligas-copa-del-rey.html, etc., con su og:image,
   su título y su portada. El JS (js/primera-division.js) lee la
   competición de <body data-comp="..."> y, al cambiar de pestaña, pone
   en la barra de direcciones la página de esa competición.

   Las copias se rehacen a partir de primera-division.html en cada
   «npm run subir»: si cambias la página, cambia solo primera-division.html.
   =================================== */

const fs = require('fs');
const path = require('path');

const RAIZ = path.join(__dirname, '..');
const URL_WEB = 'https://taramunde.github.io/SangreCarbayona2';

// id (el de COMPETICIONES en js/primera-division.js), nombre e imagen de img/varios
const COMPETICIONES = [
  { id: 'segunda', nombre: 'Segunda División', imagen: 'segundadivision' },
  { id: 'segunda-b', nombre: 'Segunda División B', imagen: 'segundadivisionb' },
  { id: 'tercera', nombre: 'Tercera División', imagen: 'terceradivision' },
  { id: 'fase-ascenso', nombre: 'Fase de Ascenso', imagen: 'faseascenso' },
  { id: 'promocion-permanencia', nombre: 'Promoción de Permanencia', imagen: 'promopermanencia' },
  { id: 'copa-del-rey', nombre: 'Copa del Rey', imagen: 'copaespana' },
  { id: 'copa-de-la-liga', nombre: 'Copa de la Liga', imagen: 'copaespana' },
  { id: 'copa-de-la-liga-segunda', nombre: 'Copa de la Liga de Segunda División', imagen: 'copaligasegunda' },
  { id: 'copa-uefa', nombre: 'Copa de la U.E.F.A.', imagen: 'copauefa' },
  { id: 'copa-rfef', nombre: 'Copa de la R.F.E.F.', imagen: 'coparfef' },
];

const archivoDe = (id) => `ligas-${id}.html`;

function reemplazar(html, re, nuevo, que) {
  if (!re.test(html)) throw new Error(`generar-ligas-copas: no encuentro ${que} en primera-division.html`);
  return html.replace(re, nuevo);
}

function generar() {
  const base = fs.readFileSync(path.join(RAIZ, 'primera-division.html'), 'utf8');
  const fin = base.includes('\r\n') ? '\r\n' : '\n';
  let hechas = 0;
  for (const c of COMPETICIONES) {
    // Si todavía no hay imagen propia (p. ej. la de la Fase de Ascenso), se usa la de Primera
    const img = fs.existsSync(path.join(RAIZ, 'img/varios', `${c.imagen}.webp`)) ? c.imagen : 'primeradivision';
    let h = base;
    h = reemplazar(h, /<title>[\s\S]*?<\/title>/, `<title>${fin}      ${c.nombre} | Sangre Carbayona${fin}    </title>`, 'el <title>');
    h = reemplazar(h, /(<meta property="og:title" content=")[^"]*(")/, `$1${c.nombre} - Ligas y Copas - Sangre Carbayona$2`, 'og:title');
    h = reemplazar(h, /(property="og:image"\s+content=")[^"]*(")/, `$1${URL_WEB}/img/varios/${img}.webp$2`, 'og:image');
    h = reemplazar(h, /(<div class="page-header-bg">\s*<img\s+src=")[^"]*("\s+alt=")[^"]*(")/, `$1img/varios/${img}.webp$2${c.nombre}$3`, 'la portada');
    h = reemplazar(h, /(<span class="current"\s*>)[^<]*(<\/span)/, `$1${c.nombre}$2`, 'la miga de pan');
    h = reemplazar(h, /(<h1 class="page-title">)[^<]*(<\/h1>)/, `$1${fin}          ${c.nombre}${fin}        $2`, 'el título');
    h = reemplazar(h, /<body>/, `<body data-comp="${c.id}">`, '<body>');
    const destino = path.join(RAIZ, archivoDe(c.id));
    const antes = fs.existsSync(destino) ? fs.readFileSync(destino, 'utf8') : null;
    if (antes !== h) { fs.writeFileSync(destino, h); hechas++; }
  }
  console.log(`✔ Ligas y Copas: ${COMPETICIONES.length} páginas por competición (${hechas} cambiadas)`);
}

module.exports = { COMPETICIONES, archivoDe };
if (require.main === module) generar();
