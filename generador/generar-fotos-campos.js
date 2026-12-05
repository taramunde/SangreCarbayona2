#!/usr/bin/env node
/**
 * generar-fotos-campos.js — busca las fotos que hay en img/campos/ y
 * apunta a qué campo es cada una en js/data-fotos-campos.js (lo usa el
 * Mapa de campos). Se ejecuta solo con `npm run subir` / `npm run generar`.
 *
 * El nombre del archivo da igual cómo se escriba mientras, quitando
 * mayúsculas, tildes, espacios, guiones y signos, coincida con:
 *   - el id del campo          (el-molinon     → elmolinon.webp)
 *   - o alguno de sus nombres  (Estadio El Molinón → estadio el molinon.jpg)
 *   - o ese nombre sin "Estadio" / "Campo (de/del)" delante
 *                              (Hermanos Llana → hermanos llana.webp)
 * Vale .webp, .jpg, .jpeg y .png. Las fotos que no se sepa de qué campo
 * son se avisan por pantalla.
 */

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const RAIZ = path.join(__dirname, '..');
const CARPETA = path.join(RAIZ, 'img', 'campos');
const SALIDA = path.join(RAIZ, 'js', 'data-fotos-campos.js');
const EXTENSIONES = /\.(webp|jpe?g|png)$/i;

const clave = (t) =>
  String(t || '')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');

function cargarCampos() {
  const ctx = { window: {}, CLUB_DATA: {}, console };
  ctx.globalThis = ctx;
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(RAIZ, 'js', 'data-campos.js'), 'utf8'), ctx);
  return ctx.CLUB_DATA.campos || [];
}

function clavesDeCampo(c) {
  const claves = new Set([clave(c.id)]);
  (c.nombres || []).forEach(({ nombre }) => {
    claves.add(clave(nombre));
    claves.add(clave(nombre.replace(/^(estadio|campo( de(l| la)?)?|escuela de f[uú]tbol de)\s+/i, '')));
  });
  return claves;
}

function main() {
  const campos = cargarCampos();
  // Si un nombre vale para dos campos distintos (dos "Estadio Municipal",
  // p. ej.), no se usa: para esos hay que poner el id en el archivo.
  const porClave = new Map();
  const ambiguas = new Set();
  campos.forEach((c) =>
    clavesDeCampo(c).forEach((k) => {
      if (!k) return;
      if (porClave.has(k) && porClave.get(k) !== c.id) ambiguas.add(k);
      else porClave.set(k, c.id);
    }),
  );
  campos.forEach((c) => porClave.set(clave(c.id), c.id)); // el id siempre manda
  ambiguas.forEach((k) => {
    if (!campos.some((c) => clave(c.id) === k)) porClave.delete(k);
  });

  const archivos = fs.existsSync(CARPETA)
    ? fs.readdirSync(CARPETA).filter((f) => EXTENSIONES.test(f)).sort()
    : [];

  const fotos = {};
  const sinCampo = [];
  archivos.forEach((f) => {
    const id = porClave.get(clave(f.replace(EXTENSIONES, '')));
    if (!id) return sinCampo.push(f);
    // Si hay varias del mismo campo, gana la .webp (pesa menos).
    if (!fotos[id] || /\.webp$/i.test(f)) fotos[id] = `img/campos/${f}`;
  });

  const contenido =
    '/* ===================================\n' +
    '   DATA-FOTOS-CAMPOS.JS — GENERADO SOLO, no editar a mano.\n' +
    '   Lo crea generador/generar-fotos-campos.js a partir de las\n' +
    '   fotos que hay en img/campos/ (ver img/campos/LEEME.md).\n' +
    '   =================================== */\n\n' +
    'window.FOTOS_CAMPOS = ' +
    JSON.stringify(fotos, null, 2) +
    ';\n';
  fs.writeFileSync(SALIDA, contenido);

  console.log(`✔ Fotos de campos: ${Object.keys(fotos).length} encontradas`);
  if (sinCampo.length) {
    console.log('⚠ Estas fotos de img/campos/ no se sabe de qué campo son (revisa el nombre):');
    sinCampo.forEach((f) => console.log('   - ' + f));
  }
}

main();
