#!/usr/bin/env node
/**
 * generar-autodefinido.js
 * ------------------------
 * Saca de los datos de la web las palabras del Oviedo para el
 * autodefinido (juegos/autodefinido.html) y las escribe, con sus
 * definiciones, en js/autodefinido/banco-oviedo.js.
 *
 * De dónde sale cada palabra:
 *   - Jugadores y entrenadores: apodo de una sola palabra (data-jugadores)
 *     y lo que hicieron cada temporada (data-historico y
 *     data-temporada-actual): posición, goles, lugar de nacimiento.
 *   - Rivales, estadios y ciudades: partidos de cada temporada y
 *     data-campos.
 *   - Historia: las respuestas del Quiz Carbayón (js/quiz.js), que es
 *     contenido ya revisado de la web.
 *
 * No se inventa nada: cada definición es un dato que ya está en la web.
 * Se ejecuta solo con `npm run generar` y `npm run subir`; no hay que
 * tocar banco-oviedo.js a mano.
 */

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { escribirSiCambia } = require('./escribir-si-cambia');

const RAIZ = path.join(__dirname, '..');
const SALIDA = path.join(RAIZ, 'js', 'autodefinido', 'banco-oviedo.js');

function cargar() {
  const ctx = { window: {}, console, localStorage: { getItem: () => 'es' } };
  ctx.globalThis = ctx;
  vm.createContext(ctx);
  ['data-club', 'data-jugadores', 'data-historico', 'data-temporada-actual', 'data-campos'].forEach(
    (f) => {
      const ruta = path.join(RAIZ, 'js', f + '.js');
      if (!fs.existsSync(ruta)) return;
      let src = fs.readFileSync(ruta, 'utf8');
      if (f === 'data-club') src = src.replace(/^const CLUB_DATA/m, 'var CLUB_DATA');
      vm.runInContext(src, ctx, { filename: f });
    },
  );
  return ctx.CLUB_DATA;
}

// "Gračan" -> "GRACAN", "Ángel" -> "ANGEL"; la Ñ se conserva.
function normalizar(texto) {
  return String(texto || '')
    .toUpperCase()
    .replace(/Ñ/g, '\u0001')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\u0001/g, 'Ñ')
    .replace(/Ł/g, 'L')
    .replace(/Ø/g, 'O')
    .replace(/Đ/g, 'D')
    .replace(/ß/g, 'SS');
}

// Una sola palabra, solo letras, de 3 a 11 letras.
function palabraValida(texto) {
  const t = String(texto || '').trim();
  if (!t || /\s|-|\./.test(t)) return null;
  const p = normalizar(t);
  if (!/^[A-ZÑ]{3,11}$/.test(p)) return null;
  return p;
}

// Palabra de una persona: su apodo si es de una sola palabra; si son
// varias ("Javi Irureta"), la última, siempre que sea su apellido.
function palabraPersona(m) {
  const directa = palabraValida(m.apodo);
  if (directa) return directa;
  const trozos = String(m.apodo || '').trim().split(/\s+/);
  if (trozos.length < 2) return null;
  const ultima = palabraValida(trozos[trozos.length - 1]);
  const apellido = normalizar(String(m.apellidos || '').split(/\s+/)[0]);
  if (ultima && ultima.length >= 4 && apellido.startsWith(ultima)) return ultima;
  return null;
}

// "del C.D. Tenerife", pero "de la Real Sociedad", "de la U.D. Almería"…
function delClub(club) {
  return /^(Real Sociedad|U\.D\.|S\.D\.|A\.D\.|Unión|Sociedad|Cultural|Gimnástica|Agrupación|Peña|Ponferradina)/.test(club)
    ? 'de la ' + club
    : 'del ' + club;
}

// "Estadio El Molinón" -> "El Molinón"
const sinEstadio = (n) =>
  String(n || '')
    .replace(/«[^»]*»/g, '')
    .replace(/^(Estadio|Campo|Stadio|Estadi)\s+(de\s+)?/i, '')
    .trim();

const temporadaBonita = (id) => id.replace('-', '/'); // 1990-91 -> 1990/91

const POSICION = {
  Portero: 'Portero',
  Defensa: 'Defensa',
  Centrocampista: 'Centrocampista',
  Delantero: 'Delantero',
};

const banco = new Map(); // PALABRA -> Set(definiciones)
function meter(palabra, definicion) {
  if (!palabra || !definicion) return;
  // La definición no puede contener la propia respuesta.
  if (normalizar(definicion).replace(/[^A-ZÑ]/g, ' ').split(' ').includes(palabra)) return;
  if (!banco.has(palabra)) banco.set(palabra, new Set());
  banco.get(palabra).add(definicion);
}

// Como mucho 6 definiciones por palabra, variadas: primero las más
// especiales (historia, goles, lugar de nacimiento, estadio…) y después
// temporadas repartidas (la primera, la última y alguna del medio).
const MAX_DEFS = 6;
function elegirDefiniciones(defs) {
  const esTemporada = (d) => /^(Rival|Portero|Defensa|Centrocampista|Delantero|Entrenador) del Oviedo en la \d/.test(d);
  const especiales = defs.filter((d) => !esTemporada(d));
  const temporadas = defs.filter(esTemporada);
  // Reparto por tipos ("Marcó…", "…nacido en…", "Campo…"), uno de cada a la vez.
  const tipos = new Map();
  especiales.forEach((d) => {
    const k = d.split(' ')[0];
    if (!tipos.has(k)) tipos.set(k, []);
    tipos.get(k).push(d);
  });
  const res = [];
  const colas = [...tipos.values()].map((x) => x.slice());
  while (res.length < Math.min(MAX_DEFS - (temporadas.length ? 2 : 0), especiales.length)) {
    let puesto = false;
    for (const cola of colas) {
      if (cola.length && res.length < MAX_DEFS) {
        res.push(cola.shift());
        puesto = true;
      }
    }
    if (!puesto) break;
  }
  const hueco = MAX_DEFS - res.length;
  if (hueco > 0 && temporadas.length) {
    if (temporadas.length <= hueco) res.push(...temporadas);
    else {
      for (let i = 0; i < hueco; i++) {
        const j = Math.round((i * (temporadas.length - 1)) / Math.max(1, hueco - 1));
        if (!res.includes(temporadas[j])) res.push(temporadas[j]);
      }
    }
  }
  return res;
}

function main() {
  const C = cargar();
  const maestro = C.jugadoresMaestro || {};
  const entrenadores = C.entrenadorMaestro || {};
  const temporadas = C.temporadas || {};
  const ids = Object.keys(temporadas).sort();
  const actual = C.temporadaActualId;

  // ── Jugadores y entrenadores, temporada a temporada ──
  const porJugador = {}; // codigo -> [{temp, pj, goles}]
  const porEntrenador = {}; // codigo -> [temp]
  const rivales = {}; // nombre del club -> Set(temp)
  ids.forEach((id) => {
    const t = temporadas[id];
    (t.jugadores || []).forEach((j) => {
      const codigo = j.codigo || j.id;
      if (!codigo) return;
      const partidos = (j.partidos || []).filter((p) => (p.minutos || 0) > 0);
      const goles = partidos.reduce((s, p) => s + (p.goles || 0), 0);
      (porJugador[codigo] = porJugador[codigo] || []).push({ temp: id, pj: partidos.length, goles });
      (j.partidos || []).forEach((p) => {
        [p.local, p.visitante].forEach((club) => {
          if (club && club !== 'Real Oviedo') (rivales[club] = rivales[club] || new Set()).add(id);
        });
      });
    });
    (t.cuerpoTecnico || []).forEach((e) => {
      if (!/Entrenador Principal/i.test(e.cargo || '')) return;
      const codigo = e.codigo || e.id;
      if (codigo) (porEntrenador[codigo] = porEntrenador[codigo] || []).push(id);
    });
  });

  Object.entries(porJugador).forEach(([codigo, temps]) => {
    const m = maestro[codigo];
    if (!m) return;
    const palabra = palabraPersona(m);
    if (!palabra) return;
    const pos = POSICION[m.posicion];
    const jugadas = temps.filter((x) => x.pj > 0);
    if (!jugadas.length) return;
    jugadas.forEach((x) => {
      const tb = temporadaBonita(x.temp);
      if (pos) {
        meter(palabra, x.temp === actual ? `${pos} del Oviedo actual` : `${pos} del Oviedo en la ${tb}`);
      }
      if (pos !== 'Portero' && x.goles >= 2) {
        meter(palabra, `Marcó ${x.goles} goles con el Oviedo en la ${tb}`);
      }
    });
    if (pos && m.lugarNacimiento && !/,/.test(m.lugarNacimiento)) {
      const nacido = pos === 'Portero' ? 'Portero' : pos;
      meter(palabra, `${nacido} azul nacido en ${m.lugarNacimiento}`);
    }
  });

  Object.entries(porEntrenador).forEach(([codigo, temps]) => {
    const e = entrenadores[codigo] || maestro[codigo];
    if (!e) return;
    const palabra = palabraPersona(e);
    if (!palabra) return;
    temps.forEach((id) =>
      meter(palabra, id === actual ? 'Entrenador del Oviedo actual' : `Entrenador del Oviedo en la ${temporadaBonita(id)}`),
    );
  });

  // ── Estadios y ciudades (data-campos) ──
  const campos = C.campos || [];
  const camposClubes = C.camposClubes || {};
  const clubDeCampo = {};
  Object.entries(camposClubes).forEach(([club, v]) => {
    const lista = Array.isArray(v) ? v.map((x) => x.campo) : [v];
    lista.forEach((idc) => {
      if (!clubDeCampo[idc] && (rivales[club] || club === 'Real Oviedo')) clubDeCampo[idc] = club;
    });
  });
  const QUITAR = /^(EL|LA|LOS|LAS|ESTADIO|CAMPO|NUEVO|MUNICIPAL|DE|DEL|STADIO|STADIUM|ESTADI|CIUDAD|DEPORTIVA)$/;
  campos.forEach((c) => {
    const club = clubDeCampo[c.id];
    (c.nombres || []).forEach((n) => {
      const trozos = normalizar(n.nombre).replace(/[^A-ZÑ ]/g, ' ').split(/\s+/).filter(Boolean);
      const quedan = trozos.filter((x) => !QUITAR.test(x));
      if (quedan.length !== 1) return;
      const palabra = quedan[0];
      if (!/^[A-ZÑ]{4,11}$/.test(palabra)) return;
      if (club && club !== 'Real Oviedo') meter(palabra, `Campo ${delClub(club)}`);
      if (c.ciudad) meter(palabra, `Estadio de ${c.ciudad}`);
    });
    const ciudad = palabraValida(c.ciudad);
    const ultimo = c.nombres && c.nombres.length ? sinEstadio(c.nombres[c.nombres.length - 1].nombre) : '';
    if (ciudad && ultimo && ultimo.length <= 28 && /^[A-ZÁÉÍÓÚÑ]/.test(ultimo) && !/Mareo|Escuela/.test(ultimo)) meter(ciudad, `Ciudad del estadio ${ultimo}`);
  });

  // ── Rivales: nombre del club reducido a una palabra ──
  // Palabras que no dicen nada del club (se quitan siempre)…
  const SOBRA = /^(REAL|CLUB|DE|DEL|LA|EL|LOS|LAS|CF|FC|CD|UD|SD|RC|RCD|CA|SAD|CP|UE|AD|CE|SC|CFC|CLUBE|FUTBOL|BALOMPIE)$/;
  // …y palabras que sí le dan nombre (Sporting, Racing…) cuando el resto
  // es solo la ciudad: "Real Sporting de Gijón" -> SPORTING.
  const NOMBRE = /^(ATLETICO|ATHLETIC|RACING|SPORTING|DEPORTIVO|GIMNASTICA)$/;
  const RARO = /^(SOCIEDAD|UNION|CIUDAD|CULTURAL|DEPORTIVA|AGRUPACION|PEÑA)$/;
  const ciudadDe = (club) => {
    const v = camposClubes[club];
    const idc = Array.isArray(v) ? v[v.length - 1].campo : v;
    const campo = campos.find((x) => x.id === idc);
    return campo ? normalizar(campo.ciudad) : '';
  };
  Object.entries(rivales).forEach(([club, temps]) => {
    const trozos = normalizar(club).replace(/\./g, '').replace(/[^A-ZÑ ]/g, ' ').split(/\s+/).filter(Boolean);
    const quedan = trozos.filter((x) => !SOBRA.test(x));
    if (quedan.some((x) => RARO.test(x))) return;
    const nombres = quedan.filter((x) => NOMBRE.test(x));
    const resto = quedan.filter((x) => !NOMBRE.test(x));
    let palabra = null;
    if (nombres.length === 1 && quedan[0] === nombres[0] && resto.join(' ') === ciudadDe(club)) palabra = nombres[0];
    else if (nombres.length === 1 && resto.length === 0) palabra = nombres[0];
    else if (nombres.length === 0 && resto.length === 1) palabra = resto[0];
    if (!palabra || !/^[A-ZÑ]{4,11}$/.test(palabra)) return;
    [...temps].sort().forEach((id) => meter(palabra, `Rival del Oviedo en la ${temporadaBonita(id)}`));
    const v = camposClubes[club];
    const idc = Array.isArray(v) ? v[v.length - 1].campo : v;
    const campo = campos.find((x) => x.id === idc);
    if (campo && campo.nombres && campo.nombres.length) {
      const n = sinEstadio(campo.nombres[campo.nombres.length - 1].nombre);
      if (n.length <= 28 && /^[A-ZÁÉÍÓÚÑ]/.test(n)) meter(palabra, `Club que juega en ${n}`);
    }
  });

  // ── Historia (respuestas del Quiz Carbayón, js/quiz.js) ──
  const HISTORIA = [
    ['TARTIERE', 'Primer presidente; da nombre al estadio'],
    ['TEATINOS', 'Campo del Oviedo antes de Buenavista'],
    ['LANGARA', 'Máximo goleador histórico del club'],
    ['LANGARA', 'Pichichi de Primera con el Oviedo en 1935/36'],
    ['EMILIN', 'Marcó 4 goles al Real Madrid en un partido'],
    ['EMILIN', 'De la Delantera Eléctrica, con Lángara'],
    ['HERRERITA', 'Segundo máximo goleador del club'],
    ['CASUCO', 'De la Delantera Eléctrica, con Lángara'],
    ['GALLART', 'De la Delantera Eléctrica, con Lángara'],
    ['GENOA', 'Eliminó al Oviedo en la UEFA de 1991/92'],
    ['LOSADA', 'Primer gol oficial en el nuevo Tartiere'],
    ['MIERA', 'Entrenador del ascenso a Primera de 1988'],
    ['EGEA', 'Entrenador del ascenso en Cádiz en 2015'],
    ['CAZORLA', 'Volvió al Oviedo en 2023 con el sueldo mínimo'],
    ['VOLVEREMOS', 'Cántico oviedista de la crisis de 2003'],
    ['REQUEXON', 'Campo de entrenamiento del Oviedo'],
    ['MELENDI', 'Autor del cántico «Volveremos»'],
    ['PACHUCA', 'Grupo propietario del Real Oviedo'],
    ['MARIANIN', 'Autor del gol 1000 del Oviedo'],
    ['PICABEA', 'Entrenador del ascenso a Primera de 1958'],
    ['AGUDIN', 'El más joven en debutar con el Oviedo'],
    ['LINARES', 'Pichichi de Segunda B en 2014/15'],
    ['MOSSA', 'Dos goles en el derbi del nuevo Tartiere, 2018'],
    ['ONOPKO', 'Último capitán del Oviedo en Primera'],
    ['ONOPKO', 'Extranjero con más partidos en el club'],
    ['ESPANYOL', 'Rival de la final del playoff de 2024'],
    ['BERTO', 'Récord de partidos oficiales en el Oviedo'],
    ['BUENAVISTA', 'Barrio del estadio Carlos Tartiere'],
    ['JUSTO', 'Primer gol de la historia del Oviedo'],
  ];
  HISTORIA.forEach(([p, d]) => meter(p, d));

  const entradas = [...banco.entries()]
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(([p, defs]) => ({ p, d: elegirDefiniciones([...defs]) }));

  const cuerpo = entradas.map((e) => '    ' + JSON.stringify(e)).join(',\n');
  const salida = `/* ===================================
   AUTODEFINIDO / BANCO-OVIEDO.JS
   ¡NO EDITAR A MANO! Lo genera generador/generar-autodefinido.js con
   \`npm run generar\` a partir de los datos de la web (jugadores,
   entrenadores, temporadas, campos y el Quiz Carbayón).
   =================================== */

(function (raiz) {
  const entradas = [
${cuerpo}
  ];
  entradas.forEach((e) => (e.tipo = 'oviedo'));
  const api = { entradas };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else raiz.AutodefinidoBancoOviedo = api;
})(typeof window !== 'undefined' ? window : globalThis);
`;
  const cambiado = escribirSiCambia(SALIDA, salida);
  console.log(
    `✔ Autodefinido: ${entradas.length} palabras del Oviedo${cambiado ? '' : ' (sin cambios)'}`,
  );
}

main();
