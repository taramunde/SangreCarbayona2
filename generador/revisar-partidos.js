#!/usr/bin/env node
/* ===================================
   REVISAR-PARTIDOS.JS — `npm run revisar-partidos`

   Cada partido está copiado en el partidos[] de cada jugador y de cada
   entrenador que estuvo en él. Este script junta todas esas copias por
   fecha (el Oviedo no juega dos partidos el mismo día) y avisa cuando
   no dicen lo mismo en: competición, jornada/ronda, local, visitante,
   goles, penaltis o resultado. También avisa si una copia no es
   coherente consigo misma (resultado que no cuadra con el marcador,
   penaltis sin empate, penaltis empatados, el Oviedo no juega...).

   Uso:
     npm run revisar-partidos                     → solo avisa (no cambia nada)
     npm run revisar-partidos 2011-12             → solo esa temporada
     npm run revisar-partidos -- --aplicar        → corrige lo SEGURO

   Qué es "seguro": el valor que tienen claramente la mayoría de copias
   (al menos 2 copias y el doble que todas las demás juntas). Ejemplo: 13
   fichas dicen 1-1 y 1 dice 4-3 → se pone 1-1. Si está igualado (p. ej.
   2 contra 1, o 1 contra 1) NO se toca: sale en la lista de dudosos
   para que lo mires tú contra realoviedo.info.

   El resultado (V/E/D) se recalcula siempre desde el marcador: con
   penaltis el partido queda en "E" en los datos (la web ya decide quién
   pasó con penaltisLocal/penaltisVisitante).

   Revisa js/data-historico.js y js/data-temporada-actual.js.
   =================================== */

const fs = require('fs');
const path = require('path');

const RAIZ = path.join(__dirname, '..');
const CLUB = 'Real Oviedo';
const ARCHIVOS = ['js/data-historico.js', 'js/data-temporada-actual.js'];
const CAMPOS = [
  'competicion',
  'jornada',
  'local',
  'visitante',
  'golesLocal',
  'golesVisitante',
  'penaltisLocal',
  'penaltisVisitante',
];

const args = process.argv.slice(2);
const APLICAR = args.includes('--aplicar');
const SOLO = args.find((a) => !a.startsWith('--')) || null;

// Un partido de un partidos[]: objeto sin llaves dentro, con id numérico y fecha.
const RE_PARTIDO = /\{\s*id:\s*\d+\s*,[^{}]*?\bfecha:\s*"(\d{4}-\d{2}-\d{2})"[^{}]*\}/g;
const RE_TEMPORADA = /temporadas\[\s*['"](\d{4}-\d{2})['"]\s*\]/g;
const RE_DUENO = /\{\s*id:\s*"([^"]+)"/g;

function leerCampo(obj, campo) {
  const m = obj.match(new RegExp('\\b' + campo + ':\\s*("(?:[^"\\\\]|\\\\.)*"|[^,}\\s]+)'));
  return m ? m[1] : undefined; // texto tal cual ('"Real Oviedo"', '3', 'null')
}
function valor(txt) {
  if (txt === undefined || txt === 'null' || txt === 'undefined') return null;
  if (txt.startsWith('"')) return JSON.parse(txt);
  const n = Number(txt);
  return Number.isNaN(n) ? txt : n;
}
function ponerCampo(obj, campo, txt) {
  const re = new RegExp('(\\b' + campo + ':\\s*)("(?:[^"\\\\]|\\\\.)*"|[^,}\\s]+)');
  if (re.test(obj)) return obj.replace(re, (_, a) => a + txt);
  // No estaba: penaltis van detrás de golesVisitante.
  return obj.replace(/(\bgolesVisitante:\s*[^,}\s]+)/, `$1, ${campo}: ${txt}`);
}
function quitarCampo(obj, campo) {
  return obj.replace(new RegExp(',\\s*' + campo + ':\\s*("(?:[^"\\\\]|\\\\.)*"|[^,}\\s]+)'), '');
}
function resultadoEsperado(c) {
  const gl = valor(c.golesLocal);
  const gv = valor(c.golesVisitante);
  if (!Number.isInteger(gl) || !Number.isInteger(gv)) return null;
  const oviedoLocal = valor(c.local) === CLUB;
  const a = oviedoLocal ? gl : gv;
  const b = oviedoLocal ? gv : gl;
  return a > b ? 'V' : a < b ? 'D' : 'E';
}
const mostrar = (txt) => (txt === undefined ? '(no está)' : txt);

// ----------------------------------------------------------------------
// 1. Leer todas las copias de cada partido
// ----------------------------------------------------------------------
const textos = {};
const copias = []; // { archivo, inicio, fin, texto, fecha, temporada, dueno }

for (const rel of ARCHIVOS) {
  const ruta = path.join(RAIZ, rel);
  if (!fs.existsSync(ruta)) continue;
  const texto = fs.readFileSync(ruta, 'utf8');
  textos[rel] = texto;

  const temporadas = [...texto.matchAll(RE_TEMPORADA)].map((m) => ({ pos: m.index, id: m[1] }));
  const duenos = [...texto.matchAll(RE_DUENO)].map((m) => ({ pos: m.index, id: m[1] }));
  const anterior = (lista, pos) => {
    let r = null;
    for (const x of lista) if (x.pos <= pos) r = x; else break;
    return r;
  };

  for (const m of texto.matchAll(RE_PARTIDO)) {
    const t = anterior(temporadas, m.index);
    const d = anterior(duenos, m.index);
    copias.push({
      archivo: rel,
      inicio: m.index,
      fin: m.index + m[0].length,
      texto: m[0],
      fecha: m[1],
      temporada: t ? t.id : rel.includes('actual') ? 'actual' : '?',
      dueno: d ? d.id : '?',
    });
  }
}

// ----------------------------------------------------------------------
// 2. Agrupar por fecha y decidir
// ----------------------------------------------------------------------
const porFecha = new Map();
for (const c of copias) {
  if (SOLO && c.temporada !== SOLO) continue;
  for (const campo of CAMPOS) c[campo] = leerCampo(c.texto, campo);
  c.resultado = leerCampo(c.texto, 'resultado');
  if (!porFecha.has(c.fecha)) porFecha.set(c.fecha, []);
  porFecha.get(c.fecha).push(c);
}

const arreglos = []; // { copia, campo, de, a }
const dudosos = []; // texto
const incoherentes = []; // texto

for (const [fecha, grupo] of [...porFecha].sort((a, b) => a[0].localeCompare(b[0]))) {
  const nombre = () => {
    const c = grupo[0];
    return `${fecha}  ${valor(c.local)} ${valor(c.golesLocal)}-${valor(c.golesVisitante)} ${valor(c.visitante)}  (${c.temporada})`;
  };

  // 2a. Campos que no coinciden entre copias
  for (const campo of CAMPOS) {
    const cuenta = new Map();
    for (const c of grupo) {
      const k = c[campo] === undefined ? undefined : c[campo];
      cuenta.set(k, (cuenta.get(k) || 0) + 1);
    }
    if (cuenta.size < 2) continue;
    const orden = [...cuenta].sort((a, b) => b[1] - a[1]);
    const [ganador, votos] = orden[0];
    const resto = grupo.length - votos;
    const seguro = votos >= 2 && votos >= 2 * resto;
    if (seguro) {
      for (const c of grupo)
        if (c[campo] !== ganador) arreglos.push({ copia: c, campo, de: c[campo], a: ganador });
    } else {
      const detalle = orden
        .map(([v, n]) => {
          const quien = grupo.filter((c) => c[campo] === v).map((c) => c.dueno);
          const nombres = quien.length <= 3 ? ` [${quien.join(', ')}]` : '';
          return `${mostrar(v)} ×${n}${nombres}`;
        })
        .join('  ·  ');
      dudosos.push(`${nombre()}\n      ${campo}: ${detalle}`);
    }
  }
}

// Aplicar en memoria los arreglos seguros para revisar la coherencia
// sobre los valores ya corregidos.
for (const a of arreglos) a.copia[a.campo] = a.a;

for (const [, grupo] of porFecha) {
  for (const c of grupo) {
    const donde = `${c.fecha}  ${valor(c.local)} ${valor(c.golesLocal)}-${valor(c.golesVisitante)} ${valor(c.visitante)}  (${c.temporada})`;
    const local = valor(c.local);
    const visit = valor(c.visitante);
    if (local !== CLUB && visit !== CLUB) incoherentes.push(`${donde}: ni local ni visitante es "${CLUB}"`);
    const pl = valor(c.penaltisLocal);
    const pv = valor(c.penaltisVisitante);
    const gl = valor(c.golesLocal);
    const gv = valor(c.golesVisitante);
    if ((pl == null) !== (pv == null)) incoherentes.push(`${donde}: penaltis a medias`);
    else if (pl != null) {
      // En una vuelta (ida/vuelta) el empate es en el global, no en este partido.
      const esVuelta = /vuelta/i.test(String(valor(c.jornada)));
      if (gl !== gv && !esVuelta)
        incoherentes.push(`${donde}: tiene penaltis (${pl}-${pv}) pero no es empate`);
      if (pl === pv) incoherentes.push(`${donde}: penaltis empatados (${pl}-${pv})`);
    }
    const esperado = resultadoEsperado(c);
    if (esperado && c.resultado !== undefined && valor(c.resultado) !== esperado)
      arreglos.push({ copia: c, campo: 'resultado', de: c.resultado, a: `"${esperado}"` });
  }
}

// ----------------------------------------------------------------------
// 3. Informe
// ----------------------------------------------------------------------
const ambito = SOLO ? ` en ${SOLO}` : '';
if (!arreglos.length && !dudosos.length && !incoherentes.length) {
  console.log(`✅ Todas las copias de cada partido coinciden${ambito}.`);
  process.exit(0);
}

if (arreglos.length) {
  console.log(`\n🔧 ${arreglos.length} dato(s) que se pueden corregir solos${ambito}:`);
  for (const a of arreglos)
    console.log(
      `   ${a.copia.fecha} [${a.copia.dueno}, ${a.copia.temporada}]  ${a.campo}: ${mostrar(a.de)} → ${mostrar(a.a)}`,
    );
}
if (dudosos.length) {
  console.log(`\n⚠ ${dudosos.length} diferencia(s) sin mayoría clara (míralo tú)${ambito}:`);
  dudosos.forEach((d) => console.log('   ' + d));
}
if (incoherentes.length) {
  const veces = new Map();
  incoherentes.forEach((d) => veces.set(d, (veces.get(d) || 0) + 1));
  console.log(`\n⚠ ${veces.size} partido(s) con datos que no cuadran${ambito}:`);
  for (const [d, n] of veces) console.log(`   ${d}${n > 1 ? `  (en ${n} fichas)` : ''}`);
}

if (!APLICAR) {
  if (arreglos.length)
    console.log('\nPara corregir los de 🔧:  npm run revisar-partidos -- --aplicar');
  process.exit(0);
}

// ----------------------------------------------------------------------
// 4. Escribir (solo los arreglos seguros)
// ----------------------------------------------------------------------
if (!arreglos.length) process.exit(0);

const porCopia = new Map();
for (const a of arreglos) {
  if (!porCopia.has(a.copia)) porCopia.set(a.copia, []);
  porCopia.get(a.copia).push(a);
}
for (const rel of Object.keys(textos)) {
  const lista = [...porCopia.keys()].filter((c) => c.archivo === rel).sort((x, y) => y.inicio - x.inicio);
  if (!lista.length) continue;
  let texto = textos[rel];
  for (const c of lista) {
    let obj = c.texto;
    for (const a of porCopia.get(c))
      obj = a.a === undefined ? quitarCampo(obj, a.campo) : ponerCampo(obj, a.campo, a.a);
    texto = texto.slice(0, c.inicio) + obj + texto.slice(c.fin);
  }
  fs.writeFileSync(path.join(RAIZ, rel), texto);
  console.log(`\n✔ ${rel}: ${lista.length} partido(s) corregido(s).`);
}
console.log('Revisa el cambio (git diff) y sube con  npm run subir');
