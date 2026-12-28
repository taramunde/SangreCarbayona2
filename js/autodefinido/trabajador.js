/* ===================================
   AUTODEFINIDO / TRABAJADOR.JS
   Prepara la rejilla en segundo plano (Web Worker), para que la página
   no se quede congelada mientras el motor busca las palabras.
   Recibe {numero, tamano} y devuelve el autodefinido listo.
   =================================== */

/* global importScripts, AutodefinidoMotor, AutodefinidoDiccionario, AutodefinidoBancoOviedo */

const version = (self.location.search.match(/nocache=([\w.-]+)/) || [])[1] || '';
const q = version ? '?nocache=' + version : '';
importScripts('diccionario.js' + q, 'banco-oviedo.js' + q, 'motor.js' + q);

self.onmessage = (e) => {
  const { numero, tamano } = e.data || {};
  try {
    const puzzle = AutodefinidoMotor.crear(numero, tamano, [
      AutodefinidoDiccionario.entradas,
      AutodefinidoBancoOviedo.entradas,
    ]);
    self.postMessage({ numero, tamano, puzzle });
  } catch (err) {
    self.postMessage({ numero, tamano, error: String((err && err.message) || err) });
  }
};
