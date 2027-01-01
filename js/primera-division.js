/* ===================================
   PRIMERA DIVISIÓN - JAVASCRIPT
   =================================== */

document.addEventListener('DOMContentLoaded', function () {
  // Referencias a elementos del DOM
  const soloOviedo = document.getElementById('soloOviedo');
  const filtroRival = document.getElementById('filtroRival');
  const filtroResultado = document.getElementById('filtroResultado');
  const btnExpandir = document.getElementById('expandirTodas');
  const btnColapsar = document.getElementById('colapsarTodas');
  const btnLimpiar = document.getElementById('limpiarFiltros');
  const resumenFiltros = document.getElementById('resumenFiltros');
  const contadorPartidos = document.getElementById('contadorPartidos');
  const noResultados = document.getElementById('noResultados');

  // Verificar que todos existen
  const elementosFaltantes = {
    soloOviedo,
    filtroRival,
    filtroResultado,
    btnExpandir,
    btnColapsar,
    btnLimpiar,
    resumenFiltros,
    contadorPartidos,
    noResultados,
  };
  Object.entries(elementosFaltantes).forEach(([nombre, el]) => {
    if (!el) console.error('FALTA ELEMENTO:', nombre);
  });

  // Estado actual
  let temporadaActiva = null;
  let datosTemporada = null;
  let todosLosRivales = new Set();

  // Escudos ya disponibles en img/escudos (se irán añadiendo más con el tiempo)
  const ESCUDOS_DISPONIBLES = [
    'Alaves',
    'Albacete',
    'Almeria',
    'Andorra',
    'AthleticClub',
    'AtleticodeMadrid',
    'Barcelona',
    'Betis',
    'Burgos',
    'Cadiz',
    'Castellon',
    'CeltaVigo',
    'Ceuta',
    'Cordoba',
    'DeportivoACoruna',
    'Eibar',
    'Elche',
    'Eldense',
    'Espanyol',
    'Getafe',
    'Girona',
    'Granada',
    'LasPalmas',
    'Leganes',
    'Levante',
    'Madrid',
    'Mallorca',
    'Numancia',
    'Osasuna',
    'RayoVallecano',
    'RealSociedad',
    'Sabadell',
    'Sevilla',
    'Sporting',
    'Tenerife',
    'Valencia',
    'Valladolid',
    'Villarreal',
  ];

  // Nombres de equipo habituales que no coinciden literalmente con el fichero
  const ESCUDOS_ALIAS = {
    'real madrid': 'Madrid',
    'fc barcelona': 'Barcelona',
    'atletico de madrid': 'AtleticodeMadrid',
    'club atletico de madrid': 'AtleticodeMadrid',
    'athletic club': 'AthleticClub',
    'athletic bilbao': 'AthleticClub',
    'athletic club de bilbao': 'AthleticClub',
    'sevilla fc': 'Sevilla',
    'valencia cf': 'Valencia',
    'real betis': 'Betis',
    'real betis balompie': 'Betis',
    'rcd espanyol': 'Espanyol',
    'espanyol de barcelona': 'Espanyol',
    'villarreal cf': 'Villarreal',
    'ca osasuna': 'Osasuna',
    'club atletico osasuna': 'Osasuna',
    'deportivo alaves': 'Alaves',
    'rayo vallecano': 'RayoVallecano',
    'real sociedad': 'RealSociedad',
    'real sociedad de futbol': 'RealSociedad',
    'getafe cf': 'Getafe',
    'ud las palmas': 'LasPalmas',
    'las palmas': 'LasPalmas',
    'cadiz cf': 'Cadiz',
    'real valladolid': 'Valladolid',
    'real valladolid cf': 'Valladolid',
    'sd eibar': 'Eibar',
    'rc celta de vigo': 'CeltaVigo',
    'celta de vigo': 'CeltaVigo',
    'girona fc': 'Girona',
    'granada cf': 'Granada',
    'elche cf': 'Elche',
    'levante ud': 'Levante',
    'rcd mallorca': 'Mallorca',
    'real sporting de gijon': 'Sporting',
    'sporting de gijon': 'Sporting',
    'cd tenerife': 'Tenerife',
    'burgos cf': 'Burgos',
    'cordoba cf': 'Cordoba',
    'albacete balompie': 'Albacete',
    'ud almeria': 'Almeria',
    'fc andorra': 'Andorra',
    'cd castellon': 'Castellon',
    'ad ceuta fc': 'Ceuta',
    'cd eldense': 'Eldense',
    'ce sabadell': 'Sabadell',
    'rc deportivo': 'DeportivoACoruna',
    'deportivo de la coruna': 'DeportivoACoruna',
    'rc deportivo de la coruna': 'DeportivoACoruna',
    'cd leganes': 'Leganes',
  };

  function normalizarNombreEquipo(nombre) {
    return (nombre || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '') // quitar acentos
      .replace(/[.,]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function getEscudoEquipo(nombre) {
    const normalizado = normalizarNombreEquipo(nombre);
    if (!normalizado) return null;

    // Real Oviedo (y sus filiales): el escudo de la temporada que se
    // está viendo (CLUB_DATA.escudosEpoca, js/data-escudos.js).
    if (normalizado.replace(/\s+/g, '').includes('realoviedo')) {
      const epoca =
        CLUB_DATA.escudoEnEpoca &&
        CLUB_DATA.escudoEnEpoca('Real Oviedo', temporadaActiva);
      return epoca || 'img/escudos/realoviedo-2019-actualidad.webp';
    }

    if (ESCUDOS_ALIAS[normalizado]) {
      return `img/escudos/${ESCUDOS_ALIAS[normalizado]}.webp`;
    }

    // Si no hay alias exacto, buscar un escudo cuyo nombre de fichero
    // esté contenido en el nombre del equipo (o al revés)
    const compacto = normalizado.replace(/\s+/g, '');
    const coincidencia = ESCUDOS_DISPONIBLES.find((archivo) => {
      const archivoNormalizado = archivo.toLowerCase();
      return (
        compacto.includes(archivoNormalizado) ||
        archivoNormalizado.includes(compacto)
      );
    });

    return coincidencia ? `img/escudos/${coincidencia}.webp` : null;
  }

  // ── Competiciones ─────────────────────────────────────
  // Los partidos del Oviedo salen de data-historico (CLUB_DATA.temporadas):
  // resultado y goleadores del Oviedo (sin minuto). Si una temporada tiene
  // datos completos a mano (data-primera-division.js: jornada entera,
  // goles del rival, minutos...), esas jornadas sustituyen a las generadas.
  //   - Primera División: CLUB_DATA.primeraDivisionHistorico[temporada]
  //   - Resto: CLUB_DATA.historicoCompeticiones[idCompeticion][temporada]
  const COMPETICIONES = [
    { id: 'primera', nombre: 'Primera División', imagen: 'primeradivision', es: (c) => c === 'Primera División' },
    { id: 'segunda', nombre: 'Segunda División', imagen: 'segundadivision', es: (c) => c === 'Segunda División' },
    { id: 'segunda-b', nombre: 'Segunda División B', imagen: 'segundadivisionb', es: (c) => c === 'Segunda División B' },
    { id: 'tercera', nombre: 'Tercera División', imagen: 'terceradivision', es: (c) => c === 'Tercera División' },
    { id: 'fase-ascenso', nombre: 'Fase de Ascenso', imagen: 'faseascenso', icono: 'fa-arrow-trend-up', es: (c) => c === 'Fase de Ascenso' },
    { id: 'promocion-permanencia', nombre: 'Promoción de Permanencia', imagen: 'promopermanencia', icono: 'fa-shield-halved', es: (c) => c === 'Promoción de Permanencia' },
    { id: 'copa-del-rey', nombre: 'Copa del Rey', imagen: 'copaespana', clave: 'lyc_copa_del_rey', copa: true, es: (c) => c.startsWith('Copa del Rey') },
    { id: 'copa-de-la-liga', nombre: 'Copa de la Liga', imagen: 'copaespana', clave: 'lyc_copa_liga', copa: true, es: (c) => c === 'Copa de la Liga' },
    { id: 'copa-de-la-liga-segunda', nombre: 'Copa de la Liga de Segunda División', imagen: 'copaligasegunda', clave: 'lyc_copa_liga_segunda', copa: true, es: (c) => c === 'Copa de la Liga de Segunda División' },
    { id: 'copa-uefa', nombre: 'Copa de la U.E.F.A.', imagen: 'copauefa', clave: 'lyc_copa_uefa', copa: true, es: (c) => c === 'Copa de la U.E.F.A.' },
    { id: 'copa-rfef', nombre: 'Copa de la R.F.E.F.', imagen: 'coparfef', clave: 'lyc_copa_rfef', copa: true, es: (c) => c.startsWith('Copa de la R.F.E.F.') },
  ];
  const MESES = ['ENE', 'FEB', 'MAR', 'ABR', 'MAY', 'JUN', 'JUL', 'AGO', 'SEP', 'OCT', 'NOV', 'DIC'];
  let competicionActiva = null;

  // ── Idioma ──
  const tr = (clave, porDefecto) => {
    const r = typeof t === 'function' ? t(clave) : clave;
    return r && r !== clave ? r : porDefecto;
  };
  const enIngles = () => window.currentLang === 'en';
  const nombreCompeticion = (c) => (c.clave ? tr(c.clave, c.nombre) : typeof translateCompeticion === 'function' ? translateCompeticion(c.nombre) : c.nombre);
  const MESES_EN = { ENE: 'JAN', ABR: 'APR', AGO: 'AUG', DIC: 'DEC' };
  const fechaJornada = (f) => (f && enIngles() ? f.replace(/[A-Z]{3}$/, (m) => MESES_EN[m] || m) : f || '');
  const tituloJornada = (n) =>
    typeof n === 'number' ? `${tr('jornada', 'Jornada')} ${n}` : typeof translateRonda === 'function' ? translateRonda(n) : n;
  let temporadasCompeticion = {}; // temporada -> { nombre, competicion, jornadas }

  function datosManuales(comp) {
    if (comp.id === 'primera') return CLUB_DATA.primeraDivisionHistorico || {};
    return (CLUB_DATA.historicoCompeticiones || {})[comp.id] || {};
  }

  // Partidos del Oviedo de una competición, agrupados por temporada
  function generarDesdeHistorico(comp) {
    const porTemporada = {};
    const maestro = CLUB_DATA.jugadoresMaestro || {};
    const propias = CLUB_DATA.golesEnPropia || [];
    Object.entries(CLUB_DATA.temporadas || {}).forEach(([tid, T]) => {
      const partidos = {};
      (T.jugadores || []).forEach((j) => {
        const m = maestro[j.codigo] || {};
        const portero = j.posicion === 'Portero' || m.posicion === 'Portero';
        (j.partidos || []).forEach((p) => {
          if (!p.competicion || !comp.es(p.competicion)) return;
          const P = (partidos[p.fecha] = partidos[p.fecha] || { p, goles: [], maxMin: 0 });
          P.maxMin = Math.max(P.maxMin, p.minutos || 0);
          if (!portero) for (let i = 0; i < (p.goles || 0); i++) P.goles.push({ nombre: m.apodo || j.codigo, codigo: j.codigo });
        });
      });
      const lista = Object.values(partidos);
      if (!lista.length) return;
      const jornadas = {};
      lista
        .sort((a, b) => a.p.fecha.localeCompare(b.p.fecha))
        .forEach(({ p, goles, maxMin }) => {
          const lado = p.local === 'Real Oviedo' ? 'local' : 'visitante';
          const goleadores = goles.map((g) => ({ jugador: g.nombre, codigo: g.codigo, minuto: '', equipo: lado }));
          propias
            .filter((g) => g.fecha === p.fecha)
            .forEach((g) => {
              for (let i = 0; i < (g.goles || 1); i++)
                goleadores.push({ jugador: g.jugador, minuto: g.minuto ? g.minuto + "'" : '', equipo: lado, tipo: 'propia' });
            });
          const [, mm, dd] = p.fecha.split('-');
          // Las rondas con nombre (no número) que se jugaron en varios días,
          // como la Previa Regional de la Copa RFEF 2007-08, van una por partido
          const clave = typeof p.jornada === 'number' ? String(p.jornada) : `${p.jornada}|${p.fecha}`;
          jornadas[clave] = jornadas[clave] || { numero: p.jornada, fecha: `${+dd} ${MESES[+mm - 1]}`, _fecha: p.fecha, partidos: [] };
          jornadas[clave].partidos.push({
            local: p.local,
            visitante: p.visitante,
            golesLocal: p.golesLocal,
            golesVisitante: p.golesVisitante,
            estado: 'finalizado',
            prorroga: maxMin > 90,
            penaltisLocal: p.penaltisLocal,
            penaltisVisitante: p.penaltisVisitante,
            _fecha: p.fecha,
            goleadores,
          });
        });
      porTemporada[tid] = { nombre: tid.replace('-', '/'), competicion: comp.nombre, jornadas: Object.values(jornadas) };
    });
    return porTemporada;
  }

  // Une lo generado con lo metido a mano (la jornada manual sustituye a la generada)
  function datosCompeticion(comp) {
    const gen = generarDesdeHistorico(comp);
    const man = datosManuales(comp);
    const res = {};
    new Set([...Object.keys(gen), ...Object.keys(man)]).forEach((tid) => {
      const g = gen[tid] || { nombre: tid.replace('-', '/'), competicion: comp.nombre, jornadas: [] };
      const m = man[tid];
      let jornadas = g.jornadas.slice();
      if (m && m.jornadas) {
        m.jornadas.forEach((jm) => {
          const i = jornadas.findIndex((jg) => String(jg.numero) === String(jm.numero));
          const fechaGen = i >= 0 ? jornadas[i]._fecha : '';
          // La fecha del partido del Oviedo sale de data-historico (sirve
          // para enlazar con su página y con las fichas)
          if (i >= 0)
            jornadas[i] = {
              ...jm,
              _fecha: fechaGen,
              partidos: (jm.partidos || []).map((pm) =>
                pm.local === 'Real Oviedo' || pm.visitante === 'Real Oviedo' ? { ...pm, _fecha: fechaGen } : pm,
              ),
            };
          else jornadas.push(jm);
        });
      }
      jornadas.sort((a, b) => {
        const na = typeof a.numero === 'number', nb = typeof b.numero === 'number';
        if (na && nb) return a.numero - b.numero;
        if (na !== nb) return na ? -1 : 1;
        return (a._fecha || '').localeCompare(b._fecha || '');
      });
      res[tid] = { nombre: (m && m.nombre) || g.nombre, competicion: (m && m.competicion) || g.competicion, jornadas };
    });
    return res;
  }

  function leerParametro(nombre) {
    return new URLSearchParams(location.search).get(nombre);
  }

  function actualizarUrl() {
    const url = new URL(location.href);
    // cada competición tiene su página (con su imagen al compartir): primera-division.html, ligas-segunda.html...
    const pagina = competicionActiva.id === 'primera' ? 'primera-division.html' : `ligas-${competicionActiva.id}.html`;
    url.pathname = url.pathname.replace(/[^/]*$/, pagina);
    url.searchParams.delete('comp');
    if (temporadaActiva) url.searchParams.set('season', temporadaActiva);
    history.replaceState(null, '', url);
  }

  function pintarCabecera(comp) {
    const h1 = document.querySelector('.page-title');
    const actual = document.querySelector('.breadcrumb .current');
    const nombre = nombreCompeticion(comp);
    if (h1) h1.textContent = nombre;
    if (actual) actual.textContent = nombre;
    document.title = `${nombre} | Sangre Carbayona`;
    // portada de la competición (img/varios)
    const portada = document.querySelector('.page-header-bg img');
    if (portada && comp.imagen) {
      const src = `img/varios/${comp.imagen}.webp`;
      if (portada.getAttribute('src') !== src) portada.setAttribute('src', src);
      portada.alt = nombre;
    }
  }

  function pintarSelectorCompeticion(disponibles) {
    const cont = document.getElementById('competicionSelector');
    if (!cont) return;
    cont.innerHTML = disponibles
      .map(
        (c) =>
          `<button type="button" class="competicion-tab${c.id === competicionActiva.id ? ' active' : ''}" data-comp="${c.id}">` +
          `<i class="fas ${c.icono || (c.copa ? 'fa-trophy' : 'fa-list-ol')}"></i> ${nombreCompeticion(c)}</button>`,
      )
      .join('');
    cont.querySelectorAll('.competicion-tab').forEach((b) =>
      b.addEventListener('click', () => cambiarCompeticion(b.dataset.comp)),
    );
  }

  // Al cambiar de idioma (i18n.js → setLanguage) se vuelve a pintar todo
  // sin perder la competición, la temporada ni el filtro de rival
  window.renderLigasYCopas = function () {
    if (!competicionActiva) return;
    const rival = filtroRival ? filtroRival.value : 'todos';
    cambiarCompeticion(competicionActiva.id, temporadaActiva);
    if (filtroRival && [...filtroRival.options].some((o) => o.value === rival)) {
      filtroRival.value = rival;
      aplicarFiltros();
    }
  };


  // ── Volver atrás sin perder el sitio ──
  // La lista se pinta con JavaScript, así que el navegador no sabe
  // devolver la posición al volver de «Ver partido y alineación»: se
  // guarda al salir (por cada competición y temporada) y se recupera.
  var CLAVE_POS = 'lyc-pos';
  var posPendiente = null;
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  function guardarPosicion() {
    try {
      sessionStorage.setItem(
        CLAVE_POS,
        JSON.stringify({
          url: location.pathname + location.search,
          y: Math.round(window.scrollY),
          rival: filtroRival ? filtroRival.value : 'todos',
          resultado: filtroResultado ? filtroResultado.value : 'todos',
          soloOviedo: soloOviedo ? soloOviedo.checked : true,
        }),
      );
    } catch (e) { /* sin sessionStorage */ }
  }
  function leerPosicion() {
    try {
      const p = JSON.parse(sessionStorage.getItem(CLAVE_POS) || 'null');
      return p && p.url === location.pathname + location.search ? p : null;
    } catch (e) { return null; }
  }
  window.addEventListener('pagehide', guardarPosicion);
  document.addEventListener('click', (e) => { if (e.target.closest('a')) guardarPosicion(); });

  // Inicializar
  init();

  function init() {
    if (!window.CLUB_DATA) {
      jornadasContainer.innerHTML =
        '<p style="text-align:center; padding:40px; color:#666;">No hay datos disponibles.</p>';
      return;
    }
    const disponibles = COMPETICIONES.filter((c) => Object.keys(datosCompeticion(c)).length);
    window._competicionesDisponibles = disponibles;
    // ?comp= (enlaces antiguos) o la página de la competición (<body data-comp>, ver generador/generar-ligas-copas.js)
    const pedida = disponibles.find((c) => c.id === (leerParametro('comp') || document.body.dataset.comp));
    const guardada = leerPosicion();
    cambiarCompeticion((pedida || disponibles[0]).id, leerParametro('season'));
    setupEventListeners();
    if (guardada) {
      if (soloOviedo) soloOviedo.checked = guardada.soloOviedo;
      if (filtroResultado) filtroResultado.value = guardada.resultado;
      if (filtroRival && [...filtroRival.options].some((o) => o.value === guardada.rival)) filtroRival.value = guardada.rival;
      // se reaplica en cada pintado durante un momento (la cabecera y el
      // idioma vuelven a pintar la lista justo después de cargar)
      posPendiente = guardada.y;
      setTimeout(() => { posPendiente = null; }, 2500);
      aplicarFiltros();
    }
  }

  function cambiarCompeticion(id, temporadaPedida) {
    const disponibles = window._competicionesDisponibles || COMPETICIONES;
    competicionActiva = disponibles.find((c) => c.id === id) || disponibles[0];
    temporadasCompeticion = datosCompeticion(competicionActiva);
    pintarSelectorCompeticion(disponibles);
    pintarCabecera(competicionActiva);

    // Temporadas de más reciente a más antigua
    const temporadas = Object.keys(temporadasCompeticion).sort(
      (a, b) => parseInt(b.split('-')[0]) - parseInt(a.split('-')[0]),
    );
    if (!temporadas.length) {
      jornadasContainer.innerHTML =
        '<p style="text-align:center; padding:40px; color:#666;">No hay temporadas registradas todavía.</p>';
      return;
    }
    const ultima = temporadas[0];
    const inicial = temporadas.includes(temporadaPedida) ? temporadaPedida : ultima;

    if (typeof SeasonSelector !== 'undefined') {
      const ultimaBadgeText = (typeof t === 'function' && t('ultima_badge')) || 'Última';
      SeasonSelector.init(
        'temporadaSelector',
        temporadas.map((tid) => ({ id: tid, nombre: temporadasCompeticion[tid].nombre || tid })),
        ultima,
        inicial,
        cambiarTemporada,
        ultimaBadgeText,
      );
    }
    // Al cambiar de competición se limpia el filtro de rival
    if (filtroRival) filtroRival.value = 'todos';
    cambiarTemporada(inicial);
  }

  function cambiarTemporada(temporadaId) {
    temporadaActiva = temporadaId;
    datosTemporada = temporadasCompeticion[temporadaId];

    // Sincronizar el estado visual del selector de temporadas
    if (typeof SeasonSelector !== 'undefined') {
      SeasonSelector.setActive(temporadaId);
    }
    actualizarUrl();

    // Extraer rivales únicos para el filtro
    extraerRivales();

    // Aplicar filtros y renderizar
    aplicarFiltros();
  }

  function extraerRivales() {
    todosLosRivales.clear();

    if (!datosTemporada || !datosTemporada.jornadas) return;

    datosTemporada.jornadas.forEach((jornada) => {
      jornada.partidos.forEach((partido) => {
        if (partido.local !== 'Real Oviedo') todosLosRivales.add(partido.local);
        if (partido.visitante !== 'Real Oviedo')
          todosLosRivales.add(partido.visitante);
      });
    });

    // Actualizar select de rivales
    const rivalActual = filtroRival.value;
    let html = `<option value="todos">${tr('todos_equipos', 'Todos los equipos')}</option>`;
    Array.from(todosLosRivales)
      .sort()
      .forEach((rival) => {
        html += `<option value="${rival}">${rival}</option>`;
      });
    filtroRival.innerHTML = html;

    // Restaurar selección previa si existe
    if (rivalActual !== 'todos' && todosLosRivales.has(rivalActual)) {
      filtroRival.value = rivalActual;
    }
  }

  function aplicarFiltros() {
    if (!datosTemporada || !datosTemporada.jornadas) return;
    if (!soloOviedo || !filtroRival || !filtroResultado) return; // ← añade esto
    const soloOviedoChecked = soloOviedo.checked;
    const rivalSeleccionado = filtroRival.value;
    const resultadoSeleccionado = filtroResultado.value;

    let totalPartidosMostrados = 0;
    let html = '';

    datosTemporada.jornadas.forEach((jornada) => {
      // Filtrar partidos de esta jornada
      const partidosFiltrados = jornada.partidos.filter((partido) => {
        // Filtro: Solo Oviedo
        if (soloOviedoChecked) {
          const esOviedo =
            partido.local === 'Real Oviedo' ||
            partido.visitante === 'Real Oviedo';
          if (!esOviedo) return false;
        }

        // Filtro: Por rival
        if (rivalSeleccionado !== 'todos') {
          const esContraRival =
            partido.local === rivalSeleccionado ||
            partido.visitante === rivalSeleccionado;
          if (!esContraRival) return false;
        }

        // Filtro: Por resultado (solo aplica si es partido del Oviedo)
        if (
          resultadoSeleccionado !== 'todos' &&
          (partido.local === 'Real Oviedo' ||
            partido.visitante === 'Real Oviedo')
        ) {
          const esLocal = partido.local === 'Real Oviedo';
          const golesOviedo = esLocal
            ? partido.golesLocal
            : partido.golesVisitante;
          const golesRival = esLocal
            ? partido.golesVisitante
            : partido.golesLocal;

          if (resultadoSeleccionado === 'victoria' && golesOviedo <= golesRival)
            return false;
          if (resultadoSeleccionado === 'empate' && golesOviedo !== golesRival)
            return false;
          if (resultadoSeleccionado === 'derrota' && golesOviedo >= golesRival)
            return false;
        }

        return true;
      });

      if (partidosFiltrados.length > 0) {
        totalPartidosMostrados += partidosFiltrados.length;
        html += renderJornada(jornada, partidosFiltrados);
      }
    });

    // Actualizar UI
    jornadasContainer.innerHTML = html || '';
    noResultados.style.display =
      totalPartidosMostrados === 0 ? 'block' : 'none';

    // Actualizar contador
    if (
      totalPartidosMostrados > 0 ||
      soloOviedoChecked ||
      rivalSeleccionado !== 'todos' ||
      resultadoSeleccionado !== 'todos'
    ) {
      resumenFiltros.style.display = 'flex';
      contadorPartidos.textContent = totalPartidosMostrados;
    } else {
      resumenFiltros.style.display = 'none';
    }

    // Re-aplicar estado de colapsado/expandido
    updateToggleButtons();
    irAlPartidoDelHash();
    if (posPendiente !== null) {
      const y = posPendiente;
      requestAnimationFrame(() => window.scrollTo(0, y));
    }
  }

  function renderJornada(jornada, partidos) {
    return `
            <div class="jornada-section" data-jornada="${jornada.numero}">
                <div class="jornada-header" onclick="toggleJornada(this)">
                    <div class="jornada-title">
                        <i class="fas fa-futbol"></i>
                        ${tituloJornada(jornada.numero)}
                        ${jornada.fecha ? `<span class="jornada-fecha">${fechaJornada(jornada.fecha)}</span>` : ''}
                    </div>
                    <i class="fas fa-chevron-down jornada-toggle"></i>
                </div>
                <div class="partidos-list">
                    ${partidos.map((partido) => renderPartido(partido)).join('')}
                </div>
            </div>
        `;
  }

  // ── Enlaces con las fichas y con la página de cada partido ──
  function normNombre(t) {
    return String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[Đđ]/g, 'd').toLowerCase().trim();
  }

  // Página del partido (partidos/{slug}.html) según js/data-indice-partidos.js
  function urlPartido(fecha) {
    if (typeof INDICE_PARTIDOS === 'undefined' || !fecha) return null;
    const slug = INDICE_PARTIDOS[`${temporadaActiva}|${fecha}`];
    return slug ? `partidos/${slug}.html` : null;
  }

  // Ficha del goleador del Oviedo en esa temporada (por código, o por apodo
  // si el gol viene de data-primera-division.js)
  function urlFichaGoleador(g) {
    if (g.tipo === 'propia') return null;
    const T = (CLUB_DATA.temporadas || {})[temporadaActiva];
    if (!T) return null;
    const maestro = CLUB_DATA.jugadoresMaestro || {};
    let codigo = g.codigo;
    if (!codigo) {
      const n = normNombre(g.jugador);
      const j = (T.jugadores || []).find((x) => {
        const m = maestro[x.codigo] || {};
        return normNombre(m.apodo) === n || normNombre(m.nombreCompleto) === n;
      });
      codigo = j && j.codigo;
    }
    const m = codigo && maestro[codigo];
    if (!m || !(m.nombreCompleto || m.imagen)) return null;
    return `fichas/${codigo}-${temporadaActiva}.html`;
  }

  // Si se llega con #p-AAAA-MM-DD (desde una ficha o la página del
  // partido), se baja hasta ese partido y se resalta (solo la primera vez)
  // La página se vuelve a pintar al cargar la cabecera (idioma), así que
  // el resaltado se reaplica en cada pintado y solo se baja hasta él la
  // primera vez (o mientras no se haya podido bajar).
  var hashAtendido = false;
  function irAlPartidoDelHash() {
    const m = /^#p-(\d{4}-\d{2}-\d{2})$/.exec(location.hash);
    if (!m) return;
    const el = document.getElementById('p-' + m[1]);
    if (!el) return;
    const seccion = el.closest('.jornada-section');
    if (!hashAtendido && seccion) seccion.classList.remove('collapsed');
    el.classList.add('partido-destacado');
    if (hashAtendido) return;
    if (posPendiente !== null) { hashAtendido = true; return; }
    hashAtendido = true;
    setTimeout(() => {
      const e2 = document.getElementById('p-' + m[1]);
      if (e2) e2.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 400);
  }

  // Tarjetas, estadio, árbitro y espectadores (js/data-detalles-partidos.js)
  function detallesDe(partido) {
    const D = CLUB_DATA.detallesPartidos;
    return D && partido._fecha ? D[partido._fecha] || null : null;
  }

  function renderTarjeta(x) {
    const icono = (c) => `<span class="tarjeta-icono ${c}"></span>`;
    let iconos, mins;
    if (x.tipo === 'doble') { iconos = icono('amarilla') + icono('roja'); mins = [x.minuto, x.minuto2].filter(Boolean).join(' · '); }
    else if (x.tipo === 'doble-roja') { iconos = icono('amarilla') + icono('roja'); mins = [x.minuto, x.minuto2].filter(Boolean).join(' · '); }
    else { iconos = icono(x.tipo === 'roja' ? 'roja' : 'amarilla'); mins = x.minuto || ''; }
    const titulo =
      x.tipo === 'doble' ? tr('lyc_doble_amarilla', 'Doble amarilla (expulsado)')
      : x.tipo === 'doble-roja' ? tr('lyc_amarilla_y_roja', 'Amarilla y después roja directa')
      : x.tipo === 'roja' ? tr('lyc_roja_directa', 'Roja directa') : tr('lyc_amarilla', 'Amarilla');
    const ficha = x.codigo ? urlFichaGoleador({ codigo: x.codigo }) : null;
    const nombre = ficha ? `<a href="${ficha}" class="gol-ficha">${x.jugador}</a>` : x.jugador;
    const banq = x.banquillo ? ` <span class="gol-tipo">(${tr('lyc_banquillo', 'banquillo')})</span>` : '';
    const clase = x.tipo === 'amarilla' ? '' : ' tarjeta-expulsion';
    return `<span class="gol-info tarjeta-info${clase}" title="${titulo}">${iconos} ${nombre} ${mins}${banq}</span>`;
  }

  function renderDetalles(partido) {
    const d = detallesDe(partido);
    if (!d) return '';
    let html = '';
    const tj = d.tarjetas || [];
    if (tj.length) {
      const L = tj.filter((x) => x.equipo === 'local'), V = tj.filter((x) => x.equipo === 'visitante');
      html += `<div class="goleadores tarjetas-partido">
          <span class="tarjetas-titulo">${tr('lyc_tarjetas', 'Tarjetas')}</span>
          ${L.length ? `<div class="goles-equipo"><span class="goles-equipo-nombre">${partido.local}</span><div class="goles-local">${L.map(renderTarjeta).join('')}</div></div>` : ''}
          ${V.length ? `<div class="goles-equipo"><span class="goles-equipo-nombre">${partido.visitante}</span><div class="goles-visitante">${V.map(renderTarjeta).join('')}</div></div>` : ''}
        </div>`;
    }
    const info = [];
    if (d.estadio) info.push(`<span><i class="fas fa-location-dot"></i> ${d.estadio}</span>`);
    if (d.arbitro) info.push(`<span title="${tr('lyc_arbitro', 'Árbitro')}"><i class="fas fa-flag"></i> ${d.arbitro}</span>`);
    if (d.espectadores) {
      const n = d.espectadores.toLocaleString(enIngles() ? 'en-GB' : 'es-ES');
      info.push(`<span><i class="fas fa-users"></i> ${d.aprox ? '≈ ' : ''}${n} ${tr('lyc_espectadores', 'espectadores')}</span>`);
    }
    if (info.length) html += `<div class="partido-datos">${info.join('')}</div>`;
    return html;
  }

  // Icono, texto y clase CSS según el tipo de gol (normal, penalti o propia puerta)
  function renderGolInfo(g) {
    let icono = 'fa-futbol';
    let claseTipo = '';
    let etiqueta = '';

    if (g.tipo === 'penalti') {
      icono = 'fa-bullseye';
      claseTipo = 'gol-penalti';
      etiqueta = `<span class="gol-tipo">(${tr('lyc_pen', 'pen.')})</span>`;
    } else if (g.tipo === 'propia') {
      icono = 'fa-rotate-left';
      claseTipo = 'gol-propia';
      etiqueta = `<span class="gol-tipo">(${tr('lyc_pp', 'p.p.')})</span>`;
    }

    return `
        <span class="gol-info ${claseTipo}">
            <i class="fas ${icono}"></i> ${g._ficha ? `<a href="${g._ficha}" class="gol-ficha">${g.jugador}</a>` : g.jugador} ${g.minuto} ${etiqueta}
        </span>
    `;
  }

  // «Finalizado», «Finalizado (prórroga)» o «Finalizado (prórroga, 3-0 pen.)»
  function textoFinalizado(p) {
    const extra = [];
    if (p.prorroga) extra.push(tr('lyc_prorroga', 'prórroga'));
    if (p.penaltisLocal !== undefined && p.penaltisVisitante !== undefined)
      extra.push(`${p.penaltisLocal}-${p.penaltisVisitante} ${tr('lyc_penaltis', 'pen.')}`);
    const fin = tr('finalizado', 'Finalizado');
    return extra.length ? `${fin} (${extra.join(', ')})` : fin;
  }

  function renderPartido(partido) {
    const esOviedo =
      partido.local === 'Real Oviedo' || partido.visitante === 'Real Oviedo';
    const highlightClass = esOviedo ? 'oviedo-highlight' : '';

    const escudoFallback =
      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60' viewBox='0 0 60 60'%3E%3Ccircle cx='30' cy='30' r='28' fill='%23e8e8e8' stroke='%23ccc' stroke-width='2'/%3E%3Ctext x='50%25' y='55%25' text-anchor='middle' font-size='22' fill='%23999'%3E%E2%9A%BD%3C/text%3E%3C/svg%3E";
    const escudoLocal =
      partido.escudoLocal || getEscudoEquipo(partido.local) || escudoFallback;
    const escudoVisitante =
      partido.escudoVisitante ||
      getEscudoEquipo(partido.visitante) ||
      escudoFallback;

    // Renderizar goleadores
    let goleadoresHtml = '';
    if (partido.goleadores && partido.goleadores.length > 0) {
      const ladoOviedo = partido.local === 'Real Oviedo' ? 'local' : 'visitante';
      const conFicha = (g) => (esOviedo && g.equipo === ladoOviedo ? { ...g, _ficha: urlFichaGoleador(g) } : g);
      const golesL = partido.goleadores.filter((g) => g.equipo === 'local').map(conFicha);
      const golesV = partido.goleadores.filter((g) => g.equipo === 'visitante').map(conFicha);

      goleadoresHtml = '<div class="goleadores">';

      if (golesL.length > 0) {
        goleadoresHtml += `
                    <div class="goles-equipo">
                        <span class="goles-equipo-nombre">${partido.local}</span>
                        <div class="goles-local">
                            ${golesL.map(renderGolInfo).join('')}
                        </div>
                    </div>
                `;
      }

      if (golesV.length > 0) {
        goleadoresHtml += `
                    <div class="goles-equipo">
                        <span class="goles-equipo-nombre">${partido.visitante}</span>
                        <div class="goles-visitante">
                            ${golesV.map(renderGolInfo).join('')}
                        </div>
                    </div>
                `;
      }

      goleadoresHtml += '</div>';
    }

    const hrefPartido = esOviedo ? urlPartido(partido._fecha) : null;
    const idPartido = esOviedo && partido._fecha ? ` id="p-${partido._fecha}"` : '';
    const enlacePartido = hrefPartido
      ? `<a class="ver-partido" href="${hrefPartido}"><i class="fas fa-list-ul"></i> ${tr('lyc_ver_partido', 'Ver partido y alineación')}</a>`
      : '';

    return `
            <div class="partido-item ${highlightClass}"${idPartido}>
                <div class="equipo-local">
                    <span class="nombre-equipo">${partido.local}</span>
                    <img src="${escudoLocal}" alt="${partido.local}" class="escudo-equipo" 
                         onerror="this.onerror=null;this.src='${escudoFallback}'">
                </div>
                <div class="resultado-box">
                    <div class="marcador">
                        ${partido.golesLocal} <span class="marcador-separador">-</span> ${partido.golesVisitante}
                    </div>
                    <span class="estado-partido">
                        ${
                          partido.estado === 'finalizado'
                            ? textoFinalizado(partido)
                            : partido.estado === 'adjudicado'
                              ? tr('lyc_adjudicado', 'Adjudicado')
                            : partido.estado === 'pendiente'
                              ? tr('lyc_pendiente', 'Pendiente')
                              : tr('lyc_en_juego', 'En juego')
                        }
                    </span>
                </div>
                <div class="equipo-visitante">
                    <img src="${escudoVisitante}" alt="${partido.visitante}" class="escudo-equipo"
                         onerror="this.onerror=null;this.src='${escudoFallback}'">
                    <span class="nombre-equipo">${partido.visitante}</span>
                </div>
                ${partido.nota ? `<p class="nota-partido"><i class="fas fa-gavel"></i> ${enIngles() && partido.notaEn ? partido.notaEn : partido.nota}</p>` : ''}
                ${goleadoresHtml}
                ${esOviedo ? renderDetalles(partido) : ''}
                ${enlacePartido}
            </div>
        `;
  }

  function setupEventListeners() {
    // El cambio de temporada lo gestiona SeasonSelector (ver cambiarTemporada)

    // Filtros
    soloOviedo.addEventListener('change', aplicarFiltros);
    filtroRival.addEventListener('change', aplicarFiltros);
    filtroResultado.addEventListener('change', aplicarFiltros);

    // Botones expandir/colapsar
    btnColapsar.addEventListener('click', function () {
      document
        .querySelectorAll('.jornada-section')
        .forEach((j) => j.classList.add('collapsed'));
      this.style.display = 'none';
      btnExpandir.style.display = 'inline-flex';
    });

    btnExpandir.addEventListener('click', function () {
      document
        .querySelectorAll('.jornada-section')
        .forEach((j) => j.classList.remove('collapsed'));
      this.style.display = 'none';
      btnColapsar.style.display = 'inline-flex';
    });

    // Limpiar filtros
    btnLimpiar.addEventListener('click', function () {
      soloOviedo.checked = true;
      filtroRival.value = 'todos';
      filtroResultado.value = 'todos';
      aplicarFiltros();
    });
  }

  function updateToggleButtons() {
    const todasColapsadas =
      document.querySelectorAll('.jornada-section:not(.collapsed)').length ===
      0;
    if (todasColapsadas) {
      btnColapsar.style.display = 'none';
      btnExpandir.style.display = 'inline-flex';
    } else {
      btnColapsar.style.display = 'inline-flex';
      btnExpandir.style.display = 'none';
    }
  }

  // Función global para togglear jornadas (onclick en HTML)
  window.toggleJornada = function (header) {
    const section = header.closest('.jornada-section');
    section.classList.toggle('collapsed');

    // Actualizar botones si es necesario
    const todasColapsadas =
      document.querySelectorAll('.jornada-section:not(.collapsed)').length ===
      0;
    const todasExpandidas =
      document.querySelectorAll('.jornada-section.collapsed').length === 0;

    if (todasColapsadas) {
      btnColapsar.style.display = 'none';
      btnExpandir.style.display = 'inline-flex';
    } else if (todasExpandidas) {
      btnColapsar.style.display = 'inline-flex';
      btnExpandir.style.display = 'none';
    }
  };
});
