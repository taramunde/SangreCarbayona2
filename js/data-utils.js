/* ===================================
   DATA-UTILS.JS
   Constantes y funciones de acceso:
   POSITION_GROUPS, getTemporada,
   getJugadorById, calcularPosicionHistorica.
   Cargar SIEMPRE, después de los data-*.js.
   =================================== */

/* global CLUB_DATA */

const POSITION_GROUPS = {
  goalkeeper: {
    key: 'porteros',
    positions: ['Portero'],
    icon: 'fa-hand-paper',
  },
  defender: {
    key: 'defensas',
    positions: [
      'Defensa', 
      'Carrilero Derecho', 
      'Carrilero Izquierdo', 
      'Central', 
      'Lateral Derecho', 
      'Lateral Izquierdo', 
      'Líbero'],
    icon: 'fa-shield-alt',
  },
  midfielder: {
    key: 'centrocampistas',
    positions: [
      'Centrocampista',
      'Mediocentro',
      'Medio Volante',
      'Mediocentro Defensivo',
      'Pivote',
      'Mediocentro Ofensivo',
      'Mediapunta',
      'Interior Derecho',
      'Interior Izquierdo',
      'Medio Derecho',
      'Medio Izquierdo',
    ],
    icon: 'fa-sync-alt',
  },
  forward: {
    key: 'delanteros',
    positions: [
      'Delantero',
      'Delantero Centro',
      'Ariete',
      'Segundo Delantero',
      'Falso 9',
      'Extremo Derecho',
      'Extremo Izquierdo',
      'Ala Derecha',
      'Ala Izquierda',
    ],
    icon: 'fa-bullseye',
  },
};

// Devuelve a qué grupo (Porteros/Defensas/Centrocampistas/Delanteros)
// pertenece una posición concreta, para poder traducirla o clasificarla.
function getPositionGroup(posicion) {
  for (const group of Object.values(POSITION_GROUPS)) {
    if (group.positions.includes(posicion)) {
      return group;
    }
  }
  return null;
}

// ===================================
// FUNCIONES DE AYUDA
// ===================================

function getTemporada(seasonId) {
  return (
    CLUB_DATA.temporadas[seasonId] ||
    CLUB_DATA.temporadas[CLUB_DATA.temporadaActual]
  );
}

function getJugadorById(id, seasonId) {
  const temporada = getTemporada(seasonId);

  // Buscar el registro variable en la temporada (por codigo o id)
  const datoTemp =
    temporada.jugadores.find((j) => j.codigo === id) ||
    temporada.jugadores.find((j) => j.id === id) ||
    temporada.jugadores.find((j) => j.id === parseInt(id));

  if (!datoTemp) return null;

  // Recuperar datos fijos del maestro
  const datoMaestro = CLUB_DATA.jugadoresMaestro[datoTemp.codigo] || {};

  // Calcular la posición histórica según la temporada
  const datosConPosicionHistorica = calcularPosicionHistorica(
    datoMaestro,
    seasonId,
  );

  // Fusionar: el maestro (con posición histórica) pone la base, la temporada sobreescribe lo variable
  return { ...datosConPosicionHistorica, ...datoTemp };
}

/**
 * Calcula la posición correcta de un jugador según la temporada solicitada
 * basándose en el historial de posiciones definido en jugadoresMaestro
 */
function calcularPosicionHistorica(datoMaestro, seasonId) {
  // Si no hay datos de maestro o no tiene historial de posiciones, devolver como está
  if (
    !datoMaestro ||
    !datoMaestro.posiciones ||
    datoMaestro.posiciones.length === 0
  ) {
    return datoMaestro || {};
  }

  // Extraer el año de inicio de la temporada (ej: "2025-26" → 2025)
  if (!seasonId || typeof seasonId !== 'string') return datoMaestro;
  const añoTemporada = parseInt(seasonId.split('-')[0]);

  // Buscar si hay una posición histórica que corresponda a esta temporada
  const posicionHistorica = datoMaestro.posiciones.find((ph) => {
    const desde = ph.desde;
    const hasta = ph.hasta;
    return añoTemporada >= desde && añoTemporada <= hasta;
  });

  // Si encontramos una posición histórica para esta temporada, usarla
  if (posicionHistorica) {
    return {
      ...datoMaestro,
      posicion: posicionHistorica.posicion,
      posicionCorta: posicionHistorica.posicionCorta,
      // Guardamos la posición actual original por si se necesita
      posicionActual: datoMaestro.posicion,
      posicionCortaActual: datoMaestro.posicionCorta,
    };
  }

  // Si no hay posición histórica para esta temporada, usar la actual
  return datoMaestro;
}

// Exportar también la nueva función si es necesario
window.calcularPosicionHistorica = calcularPosicionHistorica;

window.CLUB_DATA = CLUB_DATA;
window.getTemporada = getTemporada;
window.getJugadorById = getJugadorById;

// ── DORSALES DE UNA TEMPORADA ───────────────────────────────
// En Segunda B y Tercera no había dorsal fijo: los titulares llevaban
// del 1 al 11 y los suplentes del 12 en adelante, así que un jugador
// podía llevar varios números en la misma temporada.
// - Si sus partidos tienen el campo «dorsal», se cuentan de ahí.
// - Las veces que estuvo en el banquillo sin jugar, en dorsalesSinJugar.
// - Si se sabe cuántas veces llevó cada número pero no en qué partidos:
//   dorsales: { 11: 4, 14: 1 }.
// - Si solo se saben los números: dorsales: [6, 14, 3].
// Devuelve { principal, otros: [{ n, partidos }] }: principal es el
// que más llevó (o el dorsal de la temporada si lo tiene puesto).
function getDorsalesTemporada(j) {
  const res = { principal: j && j.dorsal != null ? j.dorsal : '-', otros: [] };
  if (!j) return res;
  const cuenta = new Map();
  (j.partidos || []).forEach((p) => {
    if (p.dorsal === undefined || p.dorsal === null || p.dorsal === '') return;
    cuenta.set(p.dorsal, (cuenta.get(p.dorsal) || 0) + 1);
  });
  // Convocatorias en el banquillo sin llegar a jugar (no tienen
  // partido en los datos): dorsalesSinJugar: { 13: 22 }
  // dorsales: { 11: 4, 14: 1 } → veces que llevó cada número, cuando se
  // sabe la cuenta pero no en qué partidos (no se asigna a ninguno)
  const porCuenta =
    j.dorsales && !Array.isArray(j.dorsales) && typeof j.dorsales === 'object' ? j.dorsales : {};
  Object.entries({ ...porCuenta }).forEach(([n, veces]) => {
    const k = Number(n);
    cuenta.set(k, (cuenta.get(k) || 0) + veces);
  });
  Object.entries(j.dorsalesSinJugar || {}).forEach(([n, veces]) => {
    const k = Number(n);
    cuenta.set(k, (cuenta.get(k) || 0) + veces);
  });
  let lista;
  if (cuenta.size) {
    lista = [...cuenta.entries()]
      .sort((a, b) => b[1] - a[1] || Number(a[0]) - Number(b[0]))
      .map(([n, partidos]) => ({ n, partidos }));
  } else if (Array.isArray(j.dorsales) && j.dorsales.length) {
    lista = j.dorsales.map((n) => ({ n, partidos: null }));
  } else return res;
  const fijo = j.dorsal != null && j.dorsal !== '-' && j.dorsal !== '';
  const i = fijo ? lista.findIndex((x) => String(x.n) === String(j.dorsal)) : -1;
  const principal = i >= 0 ? lista.splice(i, 1)[0] : lista.shift();
  res.principal = principal.n;
  res.principalPartidos = principal.partidos;
  res.otros = lista;
  return res;
}

// HTML de los círculos pequeños, en columnas de «porColumna» que crecen
// hacia arriba desde el dorsal grande y, si no caben, hacia la izquierda.
function htmlDorsalesExtra(d, clase, porColumna) {
  if (!d || !d.otros || !d.otros.length) return '';
  const n = porColumna || 4;
  const titulo = (x) =>
    x.partidos
      ? `Dorsal ${x.n} · ${x.partidos} ${x.partidos === 1 ? 'partido' : 'partidos'}`
      : `Dorsal ${x.n}`;
  const columnas = [];
  for (let i = 0; i < d.otros.length; i += n) columnas.push(d.otros.slice(i, i + n));
  return `<div class="dorsales-extra ${clase || ''}" aria-label="Otros dorsales: ${d.otros.map((x) => x.n).join(', ')}">${columnas
    .map(
      (c) =>
        `<div class="dorsales-extra-col">${c.map((x) => `<span class="dorsal-extra" title="${titulo(x)}">${x.n}</span>`).join('')}</div>`,
    )
    .join('')}</div>`;
}

// Orden de la plantilla dentro de cada posición: primero por dorsal
// (de menor a mayor); después los que no tienen dorsal pero han jugado
// y al final los que no tienen dorsal ni han jugado. En caso de empate
// se respeta el orden en que están en los datos.
function ordenarPorDorsal(jugadores) {
  const clave = (j) => {
    const n = Number(getDorsalesTemporada(j).principal);
    if (Number.isFinite(n) && n > 0) return [0, n];
    return [(j.partidos || []).length ? 1 : 2, 0];
  };
  return jugadores
    .map((j, i) => ({ j, i, k: clave(j) }))
    .sort((a, b) => a.k[0] - b.k[0] || a.k[1] - b.k[1] || a.i - b.i)
    .map((x) => x.j);
}

window.getDorsalesTemporada = getDorsalesTemporada;
window.ordenarPorDorsal = ordenarPorDorsal;
window.htmlDorsalesExtra = htmlDorsalesExtra;
