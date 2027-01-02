#!/usr/bin/env node
/**
 * generar-ahorcado.js
 * -------------------
 * Saca de los datos de la web los nombres del Oviedo para el Ahorcado
 * Carbayón (juegos/ahorcado.html) y los escribe, con sus pistas, en
 * js/ahorcado/banco-ahorcado.js.
 *
 * De dónde sale cada nombre:
 *   - Jugadores y entrenadores: su apodo (data-jugadores) y lo que hicieron
 *     en el Oviedo (data-historico y data-temporada-actual): puesto, años
 *     en el club, goles, lugar de nacimiento y nacionalidad.
 *   - Entrenadores de antes de 1983: la lista del ahorcado original de
 *     Taramunde (ENTRENADORES_TARAMUNDE, más abajo).
 *   - Rivales y campos: partidos de cada temporada y data-campos.
 *   - Historia: las mismas palabras que el autodefinido
 *     (generador/historia-oviedo.js).
 *   - Peñas: data-penas.
 *
 * No se inventa nada: cada pista es un dato que ya está en la web.
 * Se ejecuta solo con `npm run generar` y `npm run subir`; no hay que
 * tocar banco-ahorcado.js a mano.
 */

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { escribirSiCambia } = require('./escribir-si-cambia');
const HISTORIA = require('./historia-oviedo');

const RAIZ = path.join(__dirname, '..');
const SALIDA = path.join(RAIZ, 'js', 'ahorcado', 'banco-ahorcado.js');

function cargar() {
  const ctx = { window: {}, console, localStorage: { getItem: () => 'es' } };
  ctx.globalThis = ctx;
  vm.createContext(ctx);
  ['data-club', 'data-jugadores', 'data-historico', 'data-temporada-actual', 'data-campos', 'data-penas'].forEach((f) => {
    const ruta = path.join(RAIZ, 'js', f + '.js');
    if (!fs.existsSync(ruta)) return;
    let src = fs.readFileSync(ruta, 'utf8');
    if (f === 'data-club') src = src.replace(/^const CLUB_DATA/m, 'var CLUB_DATA');
    vm.runInContext(src, ctx, { filename: f });
  });
  ctx.CLUB_DATA.__penas = ctx.window.PENAS || [];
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

// Vale para el ahorcado: letras (con tildes), espacios, guiones y
// apóstrofos; de 3 a 24 letras en total y ninguna palabra de más de 12
// letras (para que quepa en el móvil).
function respuestaValida(texto) {
  const t = String(texto || '').replace(/\s+/g, ' ').trim();
  if (!t) return null;
  const n = normalizar(t);
  if (!/^[A-ZÑ][A-ZÑ '\-]*[A-ZÑ]$/.test(n)) return null;
  const letras = n.replace(/[^A-ZÑ]/g, '');
  if (letras.length < 3 || letras.length > 24) return null;
  if (n.split(/[ \-]/).some((w) => w.length > 12)) return null;
  return t;
}

// Palabras de la respuesta (4 letras o más): una pista no puede llevarlas.
const palabrasDe = (r) =>
  normalizar(r)
    .split(/[^A-ZÑ]+/)
    .filter((w) => w.length >= 4);
const pistaLimpia = (respuesta, pista) => {
  const enPista = normalizar(pista).split(/[^A-ZÑ]+/);
  return !palabrasDe(respuesta).some((w) => enPista.includes(w));
};

const temporadaBonita = (id) => id.replace('-', '/'); // 1990-91 -> 1990/91

// "del C.D. Tenerife", pero "de la Real Sociedad"…
function delClub(club) {
  return /^(Real Sociedad|U\.D\.|S\.D\.|A\.D\.|U\.E\.|U\.P\.|S\.E\.|Unión|Sociedad|Cultural|Gimnástica|Agrupación|Peña|Ponferradina)/.test(club)
    ? 'de la ' + club
    : 'del ' + club;
}

// "R.C. Celta de Vigo" -> "Celta de Vigo"; "Real Sporting de Gijón" se queda.
const clubCorto = (club) =>
  String(club || '')
    .split(' ')
    .filter((w) => !/\./.test(w) && !/^(CF|FC|CD|UD|SD|RC|RCD|SAD|AD)$/.test(w))
    .join(' ')
    .trim();

// "Estadio El Molinón" -> "El Molinón"; "Estadio de Riazor" -> "Riazor"
const sinEstadio = (n) =>
  String(n || '')
    .replace(/«[^»]*»/g, '')
    .replace(/\([^)]*\)/g, '')
    .replace(/^(Estadio|Campo|Stadio|Estadi|Campos de Sport)\s+(Municipal\s+)?(de\s+|del\s+)?/i, '')
    .replace(/\s+/g, ' ')
    .trim();

const PUESTO = { Portero: 'Portero', Defensa: 'Defensa', Centrocampista: 'Centrocampista', Delantero: 'Delantero' };

// "Uruguaya" -> "De nacionalidad uruguaya".
const gentilicio = (n) => String(n || '').toLowerCase();

// Entrenadores del ahorcado original de Taramunde (2016). Sirven de pista
// para los que ya están en la web y meten a los de antes de 1983, que aún
// no tienen temporadas cargadas.
const ENTRENADORES_TARAMUNDE = [
  ['Fred Pentland', 'Primer entrenador de la historia del Real Oviedo'],
  ['Sergio Egea', 'Con él se subió a Segunda en la temporada 2014/15'],
  ['Vicente Miera', 'Entrenador del ascenso a Primera de 1988'],
  ['Pacheta', 'Burgalés y muy querido por la afición'],
  ['Antonio Rivas', 'Se hizo cargo del equipo al bajar a Tercera por impagos'],
  ['Tonijuan', 'Entrenador del primer ascenso a Primera, en 1932/33'],
  ['Fibver', 'Con él empezó el trabajo con la cantera'],
  ['Javi Irureta', 'Entrenador del Oviedo en la Copa de la UEFA'],
  ['Luis Aragonés', 'Llegó a ser seleccionador de España'],
  ['Radomir Antić', 'De origen yugoslavo'],
  ['Urquiri', 'Con él se logró un ascenso a Primera'],
  ['Barinaga', 'Con él se bajó a Segunda B en la temporada 1977/78'],
  ['Tabárez', 'Llegó a ser seleccionador de su país'],
  ['Quique Marigil', 'También jugó de centrocampista en el Real Oviedo'],
  ['Peña', 'Último entrenador antes de la Guerra Civil'],
];

const banco = new Map(); // clave -> {r, c, p:Set, f}
function meter(cat, respuesta, pista, ficha) {
  const r = respuestaValida(respuesta);
  if (!r) return;
  const k = cat + '|' + normalizar(r) + '|' + (ficha || '');
  if (!banco.has(k)) banco.set(k, { r, c: cat, p: new Set(), f: ficha || '' });
  const e = banco.get(k);
  if (ficha && !e.f) e.f = ficha;
  if (pista && pistaLimpia(r, pista)) e.p.add(pista);
}

function main() {
  const C = cargar();
  const maestro = C.jugadoresMaestro || {};
  const entrenadores = C.entrenadorMaestro || {};
  const temporadas = C.temporadas || {};
  const actual = C.temporadaActualId;
  const ids = Object.keys(temporadas).sort();
  if (actual && C.temporadaActual && !temporadas[actual]) temporadas[actual] = C.temporadaActual;

  // ── Jugadores y entrenadores, temporada a temporada ──
  const porJugador = {}; // codigo -> {temps:[{id,pj,goles}], desde, hasta}
  const porEntrenador = {}; // codigo -> {temps:[id], desde, hasta}
  const rivales = {}; // club -> Set(temp)
  const anio = (v) => (/^\d{4}$/.test(String(v || '')) ? +v : null);
  Object.keys(temporadas)
    .sort()
    .forEach((id) => {
      const t = temporadas[id];
      (t.jugadores || []).forEach((j) => {
        const codigo = j.codigo || j.id;
        if (!codigo) return;
        const ps = (j.partidos || []).filter((p) => (p.minutos || 0) > 0);
        const x = (porJugador[codigo] = porJugador[codigo] || { temps: [], desde: null, hasta: null });
        x.temps.push({ id, pj: ps.length, goles: ps.reduce((s, p) => s + (p.goles || 0), 0) });
        const d = anio(j.enClubDesde),
          h = anio(j.contratoHasta);
        if (d && (!x.desde || d < x.desde)) x.desde = d;
        if (h && id !== actual && (!x.hasta || h > x.hasta)) x.hasta = h;
        (j.partidos || []).forEach((p) =>
          [p.local, p.visitante].forEach((club) => {
            if (club && club !== 'Real Oviedo') (rivales[club] = rivales[club] || new Set()).add(id);
          }),
        );
      });
      (t.cuerpoTecnico || []).forEach((e) => {
        if (!/Entrenador Principal/i.test(e.cargo || '')) return;
        const codigo = e.codigo || e.id;
        if (!codigo) return;
        const x = (porEntrenador[codigo] = porEntrenador[codigo] || { temps: [] });
        x.temps.push(id);
      });
    });

  const rango = (temps) => {
    const a = temporadaBonita(temps[0]),
      b = temporadaBonita(temps[temps.length - 1]);
    if (temps.length === 1) return temps[0] === actual ? 'del Oviedo actual' : `del Oviedo en la ${a}`;
    return `del Oviedo entre la ${a} y la ${b}`;
  };

  Object.entries(porJugador).forEach(([codigo, x]) => {
    const m = maestro[codigo];
    if (!m) return;
    const jugadas = x.temps.filter((t) => t.pj > 0);
    if (!jugadas.length) return;
    const puesto = PUESTO[m.posicion] || 'Jugador';
    const ficha = `fichas/${codigo}.html`;
    const temps = jugadas.map((t) => t.id);
    meter('jugador', m.apodo, `${puesto} ${rango(temps)}`, ficha);
    if (x.desde && x.hasta && temps[temps.length - 1] !== actual)
      meter('jugador', m.apodo, x.desde === x.hasta ? `Estuvo en el club en ${x.desde}` : `Estuvo en el club de ${x.desde} a ${x.hasta}`, ficha);
    else if (x.desde && temps[temps.length - 1] === actual) meter('jugador', m.apodo, `En el club desde ${x.desde}`, ficha);
    const pj = jugadas.reduce((s, t) => s + t.pj, 0);
    const goles = jugadas.reduce((s, t) => s + t.goles, 0);
    if (puesto !== 'Portero' && goles >= 1) meter('jugador', m.apodo, `${pj} partidos y ${goles} ${goles === 1 ? 'gol' : 'goles'} con el Oviedo`, ficha);
    else meter('jugador', m.apodo, `${pj} ${pj === 1 ? 'partido' : 'partidos'} con el Oviedo`, ficha);
    if (m.lugarNacimiento) meter('jugador', m.apodo, `Nació en ${m.lugarNacimiento}${m.provinciaNacimiento && m.provinciaNacimiento !== m.lugarNacimiento ? ' (' + m.provinciaNacimiento + ')' : ''}`, ficha);
    const nac = (m.nacionalidad || [])[0];
    if (nac && nac !== 'Española') meter('jugador', m.apodo, `De nacionalidad ${gentilicio(nac)}`, ficha);
    if (m.nombre) meter('jugador', m.apodo, `Se llama ${m.nombre}`, ficha);
  });

  const propias = new Map(ENTRENADORES_TARAMUNDE.map(([n, p]) => [normalizar(n), p]));
  const usadas = new Set();
  Object.entries(porEntrenador).forEach(([codigo, x]) => {
    const e = entrenadores[codigo] || maestro[codigo];
    if (!e) return;
    const ficha = `fichas/entrenador-${codigo}.html`;
    const temps = [...new Set(x.temps)];
    const suya = propias.get(normalizar(e.apodo));
    if (suya) {
      meter('entrenador', e.apodo, suya, ficha);
      usadas.add(normalizar(e.apodo));
    }
    meter('entrenador', e.apodo, `Entrenador ${rango(temps)}`, ficha);
    if (temps.length > 1) meter('entrenador', e.apodo, `Entrenó al Oviedo ${temps.length} temporadas`, ficha);
    if (e.lugarNacimiento) meter('entrenador', e.apodo, `Nació en ${e.lugarNacimiento}`, ficha);
    const nac = (e.nacionalidad || [])[0];
    if (nac && nac !== 'Española') meter('entrenador', e.apodo, `De nacionalidad ${gentilicio(nac)}`, ficha);
    if (e.nombre) meter('entrenador', e.apodo, `Se llama ${e.nombre}`, ficha);
  });
  ENTRENADORES_TARAMUNDE.forEach(([n, p]) => {
    if (!usadas.has(normalizar(n))) meter('entrenador', n, p);
  });

  // ── Campos (data-campos) ──
  const campos = C.campos || [];
  const camposClubes = C.camposClubes || {};
  const idCampo = (v) => (Array.isArray(v) ? v[v.length - 1].campo : v);
  const clubesDeCampo = {};
  Object.entries(camposClubes).forEach(([club, v]) => {
    const lista = Array.isArray(v) ? v.map((x) => x.campo) : [v];
    lista.forEach((idc) => {
      if (rivales[club] || club === 'Real Oviedo') (clubesDeCampo[idc] = clubesDeCampo[idc] || []).push(club);
    });
  });
  campos.forEach((c) => {
    const clubes = clubesDeCampo[c.id];
    if (!clubes || !c.nombres || !c.nombres.length) return;
    const nombre = sinEstadio(c.nombres[c.nombres.length - 1].nombre);
    if (!respuestaValida(nombre)) return;
    if (c.ciudad) meter('campo', nombre, `Estadio de ${c.ciudad}${c.provincia && c.provincia !== c.ciudad ? ' (' + c.provincia + ')' : ''}`);
    clubes.forEach((club) => meter('campo', nombre, club === 'Real Oviedo' ? 'Campo del Real Oviedo' : `Campo ${delClub(club)}`));
    if (c.desaparecido) meter('campo', nombre, 'Ya no existe');
    if (c.nombres.length > 1) meter('campo', nombre, `Antes se llamaba ${sinEstadio(c.nombres[0].nombre)}`);
  });

  // ── Rivales ──
  Object.entries(rivales).forEach(([club, temps]) => {
    const nombre = clubCorto(club);
    if (!respuestaValida(nombre)) return;
    const ts = [...temps].sort();
    meter('rival', nombre, ts.length === 1 ? `Rival del Oviedo en la ${temporadaBonita(ts[0])}` : `Rival del Oviedo en ${ts.length} temporadas`);
    if (ts.length > 1) meter('rival', nombre, `Ya fue rival del Oviedo en la ${temporadaBonita(ts[0])}`);
    const campo = campos.find((x) => x.id === idCampo(camposClubes[club]));
    if (campo && campo.nombres && campo.nombres.length) {
      meter('rival', nombre, `Su campo: ${sinEstadio(campo.nombres[campo.nombres.length - 1].nombre)}`);
      if (campo.ciudad) meter('rival', nombre, `Club de ${campo.ciudad}`);
    }
  });

  // ── Historia ──
  HISTORIA.forEach(([p, d]) => meter('historia', p.charAt(0) + p.slice(1).toLowerCase(), d));

  // ── Peñas ──
  (C.__penas || []).forEach((pe) => {
    const n = String(pe.nombre || '').trim();
    if (!/^Peña /.test(n)) return;
    const lugar = [pe.localidad, pe.municipio].filter(Boolean).filter((v, i, a) => a.indexOf(v) === i);
    if (lugar.length) meter('pena', n, `Está en ${lugar.join(' (')}${lugar.length > 1 ? ')' : ''}`);
    if (pe.pais && pe.pais !== 'España') meter('pena', n, `Fuera de España: ${pe.pais}`);
    if (pe.oficial) meter('pena', n, 'Reconocida oficialmente por el club');
  });

  const CAT = ['jugador', 'entrenador', 'rival', 'campo', 'historia', 'pena'];
  const entradas = [...banco.values()]
    .filter((e) => e.p.size)
    .sort((a, b) => CAT.indexOf(a.c) - CAT.indexOf(b.c) || a.r.localeCompare(b.r, 'es'))
    .map((e) => ({ r: e.r, c: e.c, p: [...e.p].slice(0, 6), ...(e.f ? { f: e.f } : {}) }));

  const cuerpo = entradas.map((e) => '    ' + JSON.stringify(e)).join(',\n');
  const salida = `/* ===================================
   AHORCADO / BANCO-AHORCADO.JS
   ¡NO EDITAR A MANO! Lo genera generador/generar-ahorcado.js con
   \`npm run generar\` a partir de los datos de la web (jugadores,
   entrenadores, temporadas, rivales, campos, historia y peñas).
   =================================== */

(function (raiz) {
  const entradas = [
${cuerpo}
  ];
  const api = { entradas };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else raiz.AhorcadoBanco = api;
})(typeof window !== 'undefined' ? window : globalThis);
`;
  fs.mkdirSync(path.dirname(SALIDA), { recursive: true });
  const cambiado = escribirSiCambia(SALIDA, salida);
  const cuenta = {};
  entradas.forEach((e) => (cuenta[e.c] = (cuenta[e.c] || 0) + 1));
  console.log(
    `✔ Ahorcado: ${entradas.length} nombres (${CAT.map((c) => `${cuenta[c] || 0} ${c}`).join(', ')})${cambiado ? '' : ' (sin cambios)'}`,
  );
}

main();
