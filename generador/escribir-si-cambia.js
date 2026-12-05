/**
 * escribir-si-cambia.js — escribe un archivo generado SOLO si su
 * contenido ha cambiado de verdad.
 *
 * Por qué: cada subida cambia la versión de caché (?nocache=...) de la
 * web, y esa versión va dentro de todas las fichas y páginas de partido.
 * Si se reescribieran siempre, git vería ~2000 archivos "cambiados" en
 * cada `npm run subir` aunque solo hubiera cambiado ese número. Así, una
 * ficha de 2016 solo se vuelve a subir si cambia algún dato suyo (y
 * entonces sí va con la versión nueva).
 *
 * Al comparar se ignoran la versión de caché y los saltos de línea de
 * Windows (\r\n), que git puede cambiar al descargar en tu PC.
 */

const fs = require('fs');

const normalizar = (t) =>
  String(t).replace(/\r\n/g, '\n').replace(/nocache=[\w.-]+/g, 'nocache=');

function escribirSiCambia(ruta, contenido) {
  if (fs.existsSync(ruta)) {
    if (Buffer.isBuffer(contenido)) {
      if (fs.readFileSync(ruta).equals(contenido)) return false;
    } else if (normalizar(fs.readFileSync(ruta, 'utf8')) === normalizar(contenido)) {
      return false;
    }
  }
  fs.writeFileSync(ruta, contenido);
  return true;
}

module.exports = { escribirSiCambia };
