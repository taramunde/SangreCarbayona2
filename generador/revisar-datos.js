#!/usr/bin/env node
/* ===================================
   REVISAR-DATOS.JS — `npm run revisar-datos`

   Busca datos que PUDIERAN estar mal o duplicados. No cambia nada.

   Casi todo está escrito en dos sitios distintos: en el partidos[] de
   cada jugador (fichas) y en «Ligas y Copas» (data-competiciones.js,
   data-primera-division.js y data-detalles-partidos.js). Si los dos no
   dicen lo mismo, uno está mal: este script dice cuáles, pero NO puede
   saber cuál es el bueno. Eso se mira en una fuente.

   Qué mira:
     - Marcadores: fichas, Ligas y Copas y clasificación.
     - Goles: los de cada jugador en los dos sitios, y que sumen el
       marcador. En porteros, los encajados.
     - Tarjetas de cada jugador en los dos sitios.
     - Minutos: que sumen 11 jugadores, descontando expulsados y con
       margen de 1' por cada cambio.
     - Duplicados: partidos, jugadores, goles y tarjetas.

   Lo que compruebes y esté bien así se apunta en
   generador/datos-comprobados.json y deja de avisar.

   Uso:
     npm run revisar-datos                  → resumen y lista por temporada
     npm run revisar-datos 2014-15          → solo esa temporada
   =================================== */

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const PC = require('./partidos-comun');

const RAIZ = path.join(__dirname, '..');

function cargar() {
  const datos = PC.cargarClubData();
  const caja = { window: { CLUB_DATA: datos }, CLUB_DATA: datos, console };
  vm.createContext(caja);
  for (const n of [
    'data-primera-division',
    'data-competiciones',
    'data-detalles-partidos',
    'data-goles-propia',
  ])
    vm.runInContext(
      fs.readFileSync(path.join(RAIZ, 'js', `${n}.js`), 'utf8'),
      caja,
      { filename: `${n}.js` },
    );
  return datos;
}

// Avisos ya comprobados en una fuente y que están bien así: no vuelven a
// salir. Cada uno: { "donde": "...", "que": "...", "motivo": "..." },
// copiando donde y que tal cual los escribe este script.
function leerComprobados() {
  const f = path.join(__dirname, 'datos-comprobados.json');
  return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : [];
}

const contar = (lista) => {
  const m = new Map();
  for (const x of lista) m.set(x, (m.get(x) || 0) + 1);
  return m;
};
const minuto = (t) => {
  const m = String(t || '').match(/^(\d+)/);
  return m ? Number(m[1]) : null;
};

function revisarDatos() {
  const datos = cargar();
  const { partidos } = PC.construirPartidos(datos);
  const lista = [];
  const apuntar = (temporada, tipo, donde, que) =>
    lista.push({ temporada, tipo, donde, que });
  const maestro = datos.jugadoresMaestro;
  const apodo = (c) =>
    (maestro[c] && (maestro[c].apodo || maestro[c].nombreCompleto)) || c;
  const nombrePartido = (p) =>
    `${p.fecha}  ${p.local} ${p.golesLocal}-${p.golesVisitante} ${p.visitante}`;

  // ── Partidos del Oviedo en Ligas y Copas ──
  const enLigas = new Map(); // temporada|local|visitante → [{ comp, numero, p }]
  const clave = (t, l, v) =>
    [t, PC.claveEquipo(l), PC.claveEquipo(v)].join('|');
  const bloques = [
    ...Object.entries(datos.primeraDivisionHistorico || {}).map(([t, x]) => [
      'primera',
      t,
      x,
    ]),
    ...Object.entries(datos.historicoCompeticiones || {}).flatMap(([c, o]) =>
      Object.entries(o).map(([t, x]) => [c, t, x]),
    ),
  ];
  for (const [comp, t, x] of bloques) {
    const vistos = new Map();
    for (const j of x.jornadas || [])
      for (const p of j.partidos || []) {
        const k = clave(t, p.local, p.visitante);
        const donde = `${p.local} - ${p.visitante}`;
        if (vistos.has(k))
          apuntar(
            t,
            'Duplicados',
            donde,
            `Está dos veces en Ligas y Copas (${comp}): jornadas ${vistos.get(k)} y ${j.numero ?? j.nombre}.`,
          );
        vistos.set(k, j.numero ?? j.nombre);
        if (!enLigas.has(k)) enLigas.set(k, []);
        enLigas.get(k).push({ comp, p });

        const goles = p.goleadores || [];
        if (p.estado === 'finalizado' && goles.length) {
          const l = goles.filter((g) => g.equipo === 'local').length;
          if (l !== p.golesLocal || goles.length - l !== p.golesVisitante)
            apuntar(
              t,
              'Goles',
              `${donde} (${comp})`,
              `Ligas y Copas pone ${p.golesLocal}-${p.golesVisitante} pero sus goleadores suman ${l}-${goles.length - l}.`,
            );
        }
        for (const [g, n] of contar(
          goles.map((g) => `${g.jugador} ${g.minuto}`),
        ))
          if (n > 1 && minuto(g.split(' ').pop()) !== null)
            apuntar(
              t,
              'Duplicados',
              donde,
              `El gol de ${g} está ${n} veces en Ligas y Copas.`,
            );
      }
  }

  // ── El mismo partido dos veces en una ficha ──
  for (const [t, temp] of Object.entries(datos.temporadas))
    for (const j of [...(temp.jugadores || []), ...(temp.cuerpoTecnico || [])])
      for (const [fecha, n] of contar((j.partidos || []).map((p) => p.fecha)))
        if (n > 1)
          apuntar(
            t,
            'Duplicados',
            `${j.codigo || j.id}, partido del ${fecha}`,
            `Está ${n} veces en su ficha.`,
          );

  // ── Partido a partido ──
  const porEnfrentamiento = new Map();
  const sinTarjetas = new Map();
  for (const p of partidos) {
    const t = p.tid;
    const donde = nombrePartido(p);
    const k = clave(t, p.local, p.visitante) + '|' + p.competicion;
    if (porEnfrentamiento.has(k))
      apuntar(
        t,
        'Duplicados',
        donde,
        `Mismo partido y competición también el ${porEnfrentamiento.get(k)}: ¿fecha mal puesta en alguna ficha?`,
      );
    porEnfrentamiento.set(k, p.fecha);
    if ((p.fechasOrigen || []).length > 1)
      apuntar(
        t,
        'Duplicados',
        donde,
        `Unas fichas lo tienen con otra fecha: ${p.fechasOrigen.join(', ')}.`,
      );

    const oviedo = p.oviedoLocal ? 'local' : 'visitante';
    const aFavor = p.oviedoLocal ? p.golesLocal : p.golesVisitante;
    const enContra = p.oviedoLocal ? p.golesVisitante : p.golesLocal;
    const campo = p.jugadores.filter((j) => !j.esPortero);
    const porteros = p.jugadores.filter((j) => j.esPortero);

    // Goles contra el marcador
    const propias = (p.golesEnPropia || []).reduce((s, g) => s + g.goles, 0);
    const suma = campo.reduce((s, j) => s + (j.goles || 0), 0) + propias;
    if (suma !== aFavor)
      apuntar(
        t,
        'Goles',
        donde,
        `El Oviedo marcó ${aFavor} pero en las fichas suman ${suma}.`,
      );
    const encajados = porteros.reduce((s, j) => s + (j.goles || 0), 0);
    if (porteros.length && encajados !== enContra)
      apuntar(
        t,
        'Goles',
        donde,
        `Encajó ${enContra} pero ${porteros.map((j) => `${j.nombre} (${j.goles || 0})`).join(' y ')} ${porteros.length > 1 ? 'suman' : 'tiene'} ${encajados}.`,
      );
    if (!porteros.length)
      apuntar(t, 'Minutos', donde, 'No hay ningún portero en este partido.');
    if (!p.entrenadores.length)
      apuntar(t, 'Minutos', donde, 'No hay entrenador en este partido.');

    // Contra Ligas y Copas
    const candidatos = enLigas.get(clave(t, p.local, p.visitante)) || [];
    const marcadorIgual = (c) =>
      c.p.golesLocal === p.golesLocal &&
      c.p.golesVisitante === p.golesVisitante;
    const esCopa = /copa/i.test(p.competicion);
    const mismos = candidatos.filter((c) => /copa/.test(c.comp) === esCopa);
    const otro = mismos.find(marcadorIgual) || mismos[0];
    if (!otro) {
      // No está en data-competiciones/primera, pero la web lo saca sola de
      // las fichas: solo le faltan los goleadores del rival y los minutos.
      if (aFavor + enContra > 0)
        apuntar(
          t,
          'Goles',
          donde,
          'En Ligas y Copas sale sin los goleadores del rival ni los minutos de los goles.',
        );
    } else {
      if (!marcadorIgual(otro))
        apuntar(
          t,
          'Marcadores',
          donde,
          `En Ligas y Copas pone ${otro.p.golesLocal}-${otro.p.golesVisitante}.`,
        );
      const goles = (otro.p.goleadores || []).filter(
        (g) => g.equipo === oviedo && g.tipo !== 'propia',
      );
      if (goles.length || aFavor === 0) {
        // Goleador sin enlazar: se busca por su nombre entre los que jugaron.
        const quien = (g) => {
          if (g.codigo) return g.codigo;
          const n = PC.claveEquipo(g.jugador);
          const j = campo.find((x) =>
            [x.nombre, x.nombreCompleto].some((y) => PC.claveEquipo(y) === n),
          );
          return j ? j.codigo : null;
        };
        const alli = contar(goles.map(quien).filter(Boolean));
        const sinCodigo = goles.filter((g) => !quien(g)).map((g) => g.jugador);
        const aqui = new Map(
          campo.filter((j) => j.goles).map((j) => [j.codigo, j.goles]),
        );
        const difs = [...new Set([...alli.keys(), ...aqui.keys()])]
          .filter((c) => (alli.get(c) || 0) !== (aqui.get(c) || 0))
          .map(
            (c) =>
              `${apodo(c)}: ${aqui.get(c) || 0} en su ficha, ${alli.get(c) || 0} en Ligas y Copas`,
          );
        if (difs.length)
          apuntar(
            t,
            'Goles',
            donde,
            difs.join('; ') +
              (sinCodigo.length
                ? ` (allí sin enlazar: ${sinCodigo.join(', ')})`
                : '') +
              '.',
          );
      }
    }

    // Tarjetas
    const detalle = (datos.detallesPartidos || {})[p.fecha];
    const tarjetas = ((detalle && detalle.tarjetas) || []).filter(
      (x) => x.equipo === oviedo,
    );
    const codigos = new Set(p.jugadores.map((j) => j.codigo));
    const conTarjeta = p.jugadores.filter((j) => j.amarilla || j.roja);
    if (detalle && !(detalle.tarjetas || []).length && conTarjeta.length) {
      // Sin ninguna tarjeta de ningún equipo: es que faltan por pasar.
      if (!sinTarjetas.has(t)) sinTarjetas.set(t, []);
      sinTarjetas.get(t).push(p.fecha);
    } else if (detalle && detalle.tarjetas) {
      for (const [c, n] of contar(
        tarjetas.filter((x) => x.codigo).map((x) => x.codigo),
      ))
        if (n > 1)
          apuntar(
            t,
            'Duplicados',
            donde,
            `${apodo(c)} tiene ${n} tarjetas sueltas en este partido.`,
          );
      const difs = [];
      for (const j of p.jugadores) {
        const x = tarjetas.find((y) => y.codigo === j.codigo);
        const alli = x ? x.tipo : 'ninguna';
        const aqui = j.roja
          ? j.amarilla
            ? 'amarilla y roja'
            : 'roja'
          : j.amarilla
            ? 'amarilla'
            : 'ninguna';
        const iguales =
          alli === aqui ||
          (x && /^doble/.test(alli) && j.roja) ||
          (alli === 'roja' && j.roja);
        if (!iguales)
          difs.push(
            `${j.nombre}: ${aqui} en su ficha, ${alli} en Ligas y Copas`,
          );
      }
      for (const x of tarjetas)
        if (x.codigo && !codigos.has(x.codigo) && !x.banquillo)
          difs.push(
            `${x.jugador}: ${x.tipo} en Ligas y Copas, pero no tiene este partido en su ficha`,
          );
      if (difs.length) apuntar(t, 'Tarjetas', donde, difs.join('; ') + '.');
    }

    // Minutos
    const total = p.jugadores.reduce((s, j) => s + (j.minutos || 0), 0);
    const duracion = Math.max(90, ...p.jugadores.map((j) => j.minutos || 0));
    let esperado = duracion * 11;
    const sinMinuto = [];
    for (const j of p.jugadores.filter((x) => x.roja)) {
      const x = tarjetas.find((y) => y.codigo === j.codigo);
      const m = x && minuto(x.minuto2 || x.minuto);
      if (
        m !== null &&
        m !== undefined &&
        Math.abs(Math.min(m, duracion) - j.minutos) > 1 &&
        !x.banquillo &&
        total === duracion * 11
      )
        apuntar(
          t,
          'Minutos',
          donde,
          `${j.nombre} tiene ${j.minutos} minutos en su ficha, pero en Ligas y Copas lo expulsan en el ${m}: ¿ya lo habían cambiado y fue desde el banquillo?`,
        );
      if (m === null || m === undefined || total === duracion * 11)
        sinMinuto.push(j.nombre);
      else esperado -= Math.max(0, duracion - Math.min(m, duracion));
    }
    const margen = Math.max(1, p.jugadores.length - 11);
    if (!sinMinuto.length && Math.abs(total - esperado) > margen)
      apuntar(
        t,
        'Minutos',
        donde,
        `Los minutos suman ${total} y deberían ser unos ${esperado} (${p.jugadores.length} jugadores).`,
      );
    const porteria = porteros.reduce((s, j) => s + (j.minutos || 0), 0);
    if (
      porteros.length &&
      Math.abs(porteria - duracion) > 1 &&
      !porteros.some((j) => j.roja)
    )
      apuntar(
        t,
        'Minutos',
        donde,
        `Los porteros suman ${porteria} minutos de ${duracion}.`,
      );
  }

  for (const [t, fechas] of sinTarjetas)
    apuntar(
      t,
      'Tarjetas',
      `${fechas.length} partido(s): ${fechas.join(', ')}`,
      'Las fichas tienen tarjetas pero en Ligas y Copas no hay ninguna: faltan por pasar.',
    );

  // ── Una jornada de liga con dos partidos distintos ──
  const jornadas = new Map();
  for (const p of partidos) {
    if (
      /copa|promoci|ascenso|play/i.test(p.competicion) ||
      !/^\d+$/.test(String(p.jornada))
    )
      continue;
    const k = [p.tid, p.competicion, p.jornada].join('|');
    if (jornadas.has(k))
      apuntar(
        p.tid,
        'Duplicados',
        nombrePartido(p),
        `La jornada ${p.jornada} también la tiene ${jornadas.get(k)}.`,
      );
    jornadas.set(k, nombrePartido(p));
  }

  // ── Clasificación (temporada actual) ──
  const actual = datos.temporadaActualId;
  const texto = fs.readFileSync(path.join(RAIZ, 'js/clasificacion.js'), 'utf8');
  const m = texto.match(/const enfrentamientos = (\[[\s\S]*?\n {2}\]);/);
  if (m) {
    const calendario = vm.runInNewContext(m[1]);
    const vistos = new Set();
    for (const e of calendario) {
      const k = clave(actual, e.equipo1, e.equipo2);
      if (vistos.has(k))
        apuntar(
          actual,
          'Duplicados',
          `${e.equipo1} - ${e.equipo2}`,
          'Está dos veces en js/clasificacion.js.',
        );
      vistos.add(k);
      if (!PC.esOviedo(e.equipo1) && !PC.esOviedo(e.equipo2)) continue;
      const p = partidos.find(
        (x) =>
          x.tid === actual &&
          !/copa/i.test(x.competicion) &&
          clave(actual, x.local, x.visitante) === k,
      );
      if (
        p &&
        e.goles1 !== null &&
        (p.golesLocal !== e.goles1 || p.golesVisitante !== e.goles2)
      )
        apuntar(
          actual,
          'Marcadores',
          nombrePartido(p),
          `En js/clasificacion.js pone ${e.goles1}-${e.goles2}.`,
        );
      if (!p && e.goles1 !== null)
        apuntar(
          actual,
          'Marcadores',
          `${e.equipo1} - ${e.equipo2}`,
          'Tiene resultado en js/clasificacion.js pero no está en ninguna ficha.',
        );
      if (p && e.goles1 === null)
        apuntar(
          actual,
          'Marcadores',
          nombrePartido(p),
          'Está en las fichas pero sin resultado en js/clasificacion.js.',
        );
    }
  }

  // ── Jugadores que parecen la misma persona ──
  const sinRepetir = new Map();
  for (const [c, j] of Object.entries(maestro)) {
    const claves = [
      j.nombreCompleto && `nombre|${PC.claveEquipo(j.nombreCompleto)}`,
    ];
    if (j.fechaNacimiento && j.apodo)
      claves.push(`nacimiento|${j.fechaNacimiento}|${PC.claveEquipo(j.apodo)}`);
    if (j.imagen && !/default|silueta|sin-?foto|generic/i.test(j.imagen))
      claves.push(`foto|${j.imagen}`);
    for (const k of claves.filter(Boolean)) {
      if (sinRepetir.has(k) && sinRepetir.get(k) !== c)
        apuntar(
          'Jugadores',
          'Duplicados',
          `${c} y ${sinRepetir.get(k)}`,
          k.startsWith('foto')
            ? 'Tienen la misma foto.'
            : 'Parecen la misma persona.',
        );
      else sinRepetir.set(k, c);
    }
  }
  // Más reciente primero, y sin los que ya se han dado por buenos.
  const buenos = new Set(leerComprobados().map((x) => `${x.donde}|${x.que}`));
  return lista
    .filter((x) => !buenos.has(`${x.donde}|${x.que}`))
    .sort((a, b) => b.temporada.localeCompare(a.temporada));
}

module.exports = { revisarDatos };

if (require.main === module) {
  const solo = process.argv[2] || null;
  const lista = revisarDatos().filter((x) => !solo || x.temporada === solo);
  if (!lista.length) {
    console.log(`✅ Ningún dato sospechoso${solo ? ` en ${solo}` : ''}.`);
    process.exit(0);
  }
  console.log(
    `⚠ ${lista.length} dato(s) por comprobar${solo ? ` en ${solo}` : ''}: ` +
      [...contar(lista.map((x) => x.tipo))]
        .map(([k, n]) => `${k} ${n}`)
        .join(' · '),
  );
  for (const t of [...new Set(lista.map((x) => x.temporada))]
    .sort()
    .reverse()) {
    const deEsta = lista.filter((x) => x.temporada === t);
    console.log(`\n══ ${t} (${deEsta.length})`);
    for (const tipo of new Set(deEsta.map((x) => x.tipo))) {
      console.log(`\n  ${tipo}`);
      for (const x of deEsta.filter((y) => y.tipo === tipo))
        console.log(`   • ${x.donde}\n     ${x.que}`);
    }
  }
  console.log(
    '\nNo se ha cambiado nada. Compruébalo en una fuente (p. ej. realoviedo.info) antes de corregir.',
  );
}
