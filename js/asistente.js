/* ===================================
   ASISTENTE.JS — "Pregúntale al Carbayón"
   Chat que responde preguntas sobre los datos de la web (jugadores,
   entrenadores, partidos, rivales, temporadas) sin IA ni servidor:
   entiende la pregunta por palabras clave y calcula la respuesta en el
   navegador con los mismos datos que usa el resto de la web, así que
   crece solo según se van metiendo datos.

   Lo carga js/main.js en todas las páginas. Los datos (algunos pesan
   bastante) solo se descargan la primera vez que se abre el chat.

   Para enseñarle un tipo de pregunta nuevo: añadir una entrada en
   INTENCIONES (palabras que la delatan) y su respuesta en responder().
   =================================== */

(function () {
  'use strict';

  if (window.SCAsistente) return;

  const scriptActual = document.currentScript;
  const SRC = scriptActual ? scriptActual.src : '';
  // Raíz de la web (la carpeta que contiene js/), válida también desde
  // /fichas/, /partidos/ o /juegos/.
  const RAIZ = new URL('../', SRC || window.location.href).href;
  const NOCACHE = SRC.includes('?') ? SRC.split('?')[1] : '';
  const OVIEDO = 'Real Oviedo';

  // Mismo orden que buscador.html: algunos dependen de los anteriores.
  const SCRIPTS_DATOS = [
    'data-club',
    'data-jugadores',
    'data-temporada-actual',
    'data-historico',
    'data-utils',
    // Nombres históricos de clubes: los mismos que usa el generador para
    // las páginas de historial (partidos/rival-...html).
    'data-equipos',
    // Goles en propia puerta de rivales (los lee buscador.js al
    // construir el índice de partidos).
    'data-goles-propia',
    'data-palmares',
    'data-estadios',
    'data-historia',
    'data-oviesportinguistas',
    'data-derbis',
    'buscador',
  ];

  // ── UTILIDADES ───────────────────────────────────────────────

  function norm(str) {
    return String(str || '')
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .toLowerCase()
      .replace(/\./g, '')
      .replace(/[^a-z0-9]+/g, ' ')
      .trim();
  }

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function plural(n, singular, pluralTxt) {
    return `${n} ${n === 1 ? singular : pluralTxt}`;
  }

  const MESES = [
    'enero',
    'febrero',
    'marzo',
    'abril',
    'mayo',
    'junio',
    'julio',
    'agosto',
    'septiembre',
    'octubre',
    'noviembre',
    'diciembre',
  ];
  function fechaLarga(iso) {
    if (!iso) return '';
    const [a, m, d] = iso.split('-').map(Number);
    if (!a || !m || !d) return iso;
    return `${d} de ${MESES[m - 1]} de ${a}`;
  }

  function nombreTemporada(id) {
    return String(id || '').replace('-', '/');
  }

  function slug(texto) {
    return String(texto || '')
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .toLowerCase()
      .replace(/[.,'´`’]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  function url(relativa) {
    return new URL(relativa, RAIZ).href;
  }

  function enlace(texto, href) {
    return href ? `<a href="${esc(href)}">${esc(texto)}</a>` : esc(texto);
  }

  // Páginas de partido/rival generadas por generador/: casi siempre
  // existen, pero algunos nombres de los datos no coinciden con el
  // archivo, así que se comprueban antes de dejar el enlace activo.
  function enlaceVerificado(texto, href) {
    return `<a href="${esc(href)}" data-verificar="1">${esc(texto)}</a>`;
  }

  function cargarScript(nombre) {
    if (document.querySelector(`script[src*="js/${nombre}.js"]`))
      return Promise.resolve();
    return new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = url(`js/${nombre}.js${NOCACHE ? '?' + NOCACHE : ''}`);
      s.onload = resolve;
      s.onerror = () => reject(new Error(nombre));
      document.head.appendChild(s);
    });
  }

  async function cargarDatos() {
    for (const nombre of SCRIPTS_DATOS) {
      await cargarScript(nombre);
    }
  }

  // ── MODELO DE DATOS ──────────────────────────────────────────

  let M = null; // se construye una sola vez, al abrir el chat

  const PREFIJOS_CLUB = new Set(
    'cd sd ud fc cf ad ce rc rcd rs rsd ca cp ue up ae ub ucam r'.split(' '),
  );
  const PALABRAS_VACIAS = new Set('de la las los el del y'.split(' '));
  // Palabras que nunca deben tomarse por un nombre aunque coincidan con
  // un apodo o con parte del nombre de un club.
  const NO_SON_NOMBRES = new Set(
    (
      'real oviedo club futbol deportivo deportiva cultural union atletico ' +
      'balompie sport universidad gran canaria goles gol partido partidos ' +
      'temporada temporadas contra copa liga casa fuera jugado jugador ' +
      'jugadores entrenador entrenadores cuantos cuantas quien quienes mas ' +
      'veces campo primera segunda division ultimo ultima primer historia ' +
      'marcado marco tarjetas rojas amarillas minutos edad altura apodo ' +
      'nombre nacionalidad donde cuando sido este esta todos todas'
    ).split(' '),
  );
  const APELLIDOS_COMUNES = new Set(
    (
      'garcia fernandez gonzalez rodriguez lopez martinez sanchez perez ' +
      'gomez martin jimenez ruiz hernandez diaz moreno alvarez munoz ' +
      'romero alonso gutierrez navarro torres dominguez vazquez ramos ' +
      'gil ramirez serrano blanco suarez molina morales ortega delgado ' +
      'castro ortiz rubio marin sanz iglesias nunez medina garrido ' +
      'menendez fernandes'
    ).split(' '),
  );
  const ALIAS_EXTRA_RIVALES = {
    depor: 'R.C. Deportivo de La Coruña',
    deportivo: 'R.C. Deportivo de La Coruña',
    barca: 'F.C. Barcelona',
    atleti: 'Club Atlético de Madrid',
    nastic: 'Gimnàstic de Tarragona',
    sporting: 'Real Sporting de Gijón',
    alaves: 'Deportivo Alavés',
    castilla: 'Real Madrid Castilla',
  };

  function claveClub(nombre) {
    return norm(nombre)
      .split(' ')
      .filter((w) => !PREFIJOS_CLUB.has(w) && !PALABRAS_VACIAS.has(w))
      .join(' ')
      .replace(/(.)\1+/g, '$1');
  }

  // ── CLUBES CON VARIOS NOMBRES (js/data-equipos.js) ───────────
  // Misma lógica que generador/partidos-comun.js (crearBuscadorDeClub):
  // (nombre en el partido, temporada) → nombre ACTUAL del club, que es
  // el que da nombre a su página de historial. Un alias con periodo
  // (desde/hasta) gana a uno sin periodo; si nada encaja, el nombre se
  // queda tal cual.
  function claveEquipo(nombre) {
    return String(nombre || '')
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]/g, '');
  }

  function crearBuscadorDeClub(CD) {
    const reglas = [];
    const otrosNombres = new Map(); // nombre actual → [otros nombres]
    (CD.equiposHistoricos || [])
      .filter((c) => c && c.nombre)
      .forEach((c) => {
        reglas.push({ clave: claveEquipo(c.nombre), club: c.nombre });
        const otros = [];
        (c.otrosNombres || []).forEach((o) => {
          const a =
            typeof o === 'string'
              ? { nombre: o }
              : { nombre: o.nombre, desde: o.desde, hasta: o.hasta };
          if (!a.nombre) return;
          otros.push(a.nombre);
          reglas.push({
            clave: claveEquipo(a.nombre),
            club: c.nombre,
            desde: a.desde || null,
            hasta: a.hasta || null,
          });
        });
        otrosNombres.set(c.nombre, otros);
      });
    const clubDe = (nombre, tid) => {
      const clave = claveEquipo(nombre);
      const candidatas = reglas.filter(
        (r) =>
          r.clave === clave &&
          (!r.desde || !tid || tid >= r.desde) &&
          (!r.hasta || !tid || tid <= r.hasta),
      );
      if (!candidatas.length) return nombre;
      candidatas.sort(
        (a, b) =>
          Number(Boolean(b.desde || b.hasta)) -
          Number(Boolean(a.desde || a.hasta)),
      );
      return candidatas[0].club;
    };
    return { clubDe, otrosNombres };
  }

  function construirModelo() {
    const CD = window.CLUB_DATA;
    const estadios = CD.estadios || [];
    const indice = window.SCIndice.construir();
    const partidos = indice
      .filter((i) => i.tipo === 'partido')
      .sort((a, b) => (a.fecha < b.fecha ? -1 : 1));

    const temporadaActual = CD.temporadaActualId || CD.temporadaActual;
    const idsTemporada = Object.keys(CD.temporadas || {}).sort();

    // Partidos de cada jugador/entrenador por código (no por nombre:
    // hay apodos repetidos entre jugadores distintos).
    const partidosPorCodigo = {};
    const temporadasPorCodigo = {};
    // El dorsal es un dato de cada TEMPORADA (data-temporada-actual.js),
    // no de la ficha maestra del jugador, porque puede cambiar de un año
    // a otro. Se guarda uno por temporada y luego se usa el más reciente.
    const dorsalesPorCodigo = {};
    Object.entries(CD.temporadas || {}).forEach(([tid, temp]) => {
      [
        ...(temp.jugadores || []).map((j) => ['j', j]),
        ...(temp.cuerpoTecnico || []).map((c) => ['e', c]),
      ].forEach(([tipo, miembro]) => {
        const cod = `${tipo}:${miembro.codigo}`;
        (temporadasPorCodigo[cod] = temporadasPorCodigo[cod] || new Set()).add(
          tid,
        );
        (miembro.partidos || []).forEach((p) => {
          if (!p.local || !p.visitante || !p.fecha) return;
          (partidosPorCodigo[cod] = partidosPorCodigo[cod] || []).push({
            ...p,
            temporada: tid,
          });
        });
        if (tipo === 'j' && miembro.dorsal != null && miembro.dorsal !== '-') {
          (dorsalesPorCodigo[cod] = dorsalesPorCodigo[cod] || []).push({
            tid,
            dorsal: miembro.dorsal,
          });
        }
      });
    });

    const personas = [];
    const anadirPersonas = (maestro, tipo) => {
      Object.entries(maestro || {}).forEach(([codigo, d]) => {
        const nombre = d.apodo || d.nombreCompleto || d.nombre || codigo;
        const temporadas = Array.from(
          temporadasPorCodigo[`${tipo}:${codigo}`] || [],
        ).sort();
        const ultima = temporadas[temporadas.length - 1];
        personas.push({
          clase: tipo === 'j' ? 'jugador' : 'entrenador',
          codigo,
          nombre,
          d,
          temporadas,
          partidos: partidosPorCodigo[`${tipo}:${codigo}`] || [],
          dorsales: (dorsalesPorCodigo[`${tipo}:${codigo}`] || []).sort(
            (a, b) => a.tid.localeCompare(b.tid),
          ),
          url:
            tipo === 'j'
              ? url(`fichas/${codigo}.html`)
              : url(
                  `ficha-jugador.html?tipo=entrenador&id=${codigo}&season=${ultima || temporadaActual}`,
                ),
        });
      });
    };
    anadirPersonas(CD.jugadoresMaestro, 'j');
    anadirPersonas(CD.entrenadorMaestro, 'e');

    // Rivales agrupados por club: los datos tienen alguna variante del
    // mismo nombre ("Gimnàstic Tarragona"/"Gimnàstic de Tarragona") y
    // clubes que cambiaron de nombre (js/data-equipos.js: "Real Gijón"
    // es el Sporting; el "Real Avilés C.F." de 2012-2020 es el Real
    // Avilés Industrial, no el Avilés original). Cada partido se asigna
    // a su club según el nombre Y la temporada.
    const { clubDe, otrosNombres } = crearBuscadorDeClub(CD);
    const claveRival = (nombre, tid) => claveClub(clubDe(nombre, tid));
    const clubes = new Map();
    partidos.forEach((p) => {
      const actual = clubDe(p.rival, p.temporada);
      const k = claveClub(actual);
      if (!clubes.has(k))
        clubes.set(k, { clave: k, nombres: new Set(), cuenta: {} });
      const c = clubes.get(k);
      c.nombres.add(p.rival);
      if (actual !== p.rival) c.nombreActual = actual;
      c.cuenta[p.rival] = (c.cuenta[p.rival] || 0) + 1;
    });
    clubes.forEach((c) => {
      // Nombre a mostrar: el actual si el club cambió de nombre (es el
      // de su página de historial); si no, el que más partidos tiene.
      c.nombre =
        c.nombreActual ||
        Object.keys(c.cuenta).sort((a, b) => c.cuenta[b] - c.cuenta[a])[0];
      // El nombre actual y los antiguos también sirven para preguntar.
      if (c.nombreActual) {
        c.nombres.add(c.nombreActual);
        (otrosNombres.get(c.nombreActual) || []).forEach((n) =>
          c.nombres.add(n),
        );
      }
      delete c.cuenta;
      // Estadio del rival: CD.estadios solo trae los 22 equipos de la
      // categoría actual (ver js/data-estadios.js), así que rivales de
      // otras épocas/categorías se quedan sin este dato a propósito, en
      // vez de arriesgarse a enseñar uno que no es.
      c.estadio =
        estadios.find((e) => claveClub(e.equipo) === c.clave) ||
        Array.from(c.nombres)
          .map((n) =>
            estadios.find((e) => claveClub(e.equipo) === claveClub(n)),
          )
          .find(Boolean) ||
        null;
    });

    // Alias → entidades. Se busca la frase más larga que aparezca entera
    // en la pregunta.
    // peso: 2 = nombre completo o apodo exacto; 1 = una sola palabra
    // suelta. Ante la misma coincidencia gana el peso mayor ("Aarón"
    // es Aarón Escandell, no Aarón Ñíguez).
    const alias = [];
    const anadirAlias = (texto, entidad, peso = 2) => {
      const a = norm(texto);
      if (!a || a.length < 3) return;
      if (!a.includes(' ') && NO_SON_NOMBRES.has(a)) return;
      if (a === 'real oviedo' || a === 'oviedo') return;
      alias.push({ alias: a, entidad, peso });
    };

    personas.forEach((per) => {
      const d = per.d;
      const e = { tipo: per.clase, ref: per };
      [
        per.nombre,
        d.nombreCompleto,
        d.nombre && d.apellidos ? `${d.nombre} ${d.apellidos}` : '',
        d.apellidos,
      ].forEach((t) => anadirAlias(t, e));
      const palabras = new Set([
        ...norm(per.nombre).split(' '),
        ...norm(d.apellidos).split(' '),
      ]);
      palabras.forEach((w) => {
        if (w.length >= 4 && !APELLIDOS_COMUNES.has(w)) anadirAlias(w, e, 1);
      });
    });

    clubes.forEach((club) => {
      const e = { tipo: 'rival', ref: club };
      club.nombres.forEach((n) => {
        const limpio = norm(n)
          .split(' ')
          .filter((w) => !PREFIJOS_CLUB.has(w));
        anadirAlias(n, e);
        anadirAlias(limpio.join(' '), e);
        anadirAlias(limpio.filter((w) => !PALABRAS_VACIAS.has(w)).join(' '), e);
        const esFilial =
          /\b(b|c|castilla)$/.test(limpio.join(' ')) ||
          /sevilla atletico|bilbao athletic/.test(limpio.join(' '));
        if (!esFilial) {
          limpio.forEach((w) => {
            if (w.length >= 4) anadirAlias(w, e, 1);
          });
        }
      });
    });
    // Apodos de club habituales: mandan sobre las palabras sueltas
    // ("deportivo" → Dépor, no Alavés ni Caudal).
    Object.entries(ALIAS_EXTRA_RIVALES).forEach(([a, nombre]) => {
      const club = clubes.get(claveClub(nombre));
      if (club)
        alias.push({
          alias: a,
          entidad: { tipo: 'rival', ref: club },
          peso: 3,
        });
    });

    return {
      partidos,
      personas,
      clubes,
      claveRival,
      alias,
      temporadaActual,
      idsTemporada,
    };
  }

  // ── ENTENDER LA PREGUNTA ─────────────────────────────────────

  const INTENCIONES = {
    goleador:
      /maximo goleador|maximos goleadores|pichichi|mas goles|quien (ha )?marcado mas|quienes (han )?marcado mas|goleadores/,
    masPartidos:
      /mas partidos|mas veces ha jugado|mas apariciones|mas encuentros|quien(es)? (ha |han )?jugado mas/,
    masAsistencias:
      /mas asistencias|maximos? asistentes?|\basistentes\b|mas pases de gol|quien(es)? (ha |han )?dado mas (asistencias|pases)|quien(es)? (ha |han )?asistido mas/,
    masMinutos: /mas minutos/,
    masVictorias:
      /mas victorias|mas partidos ganados|quien(es)? (ha |han )?ganado mas/,
    // También el verbo ("¿a quién ha goleado más el Oviedo?"); \b evita
    // "goleador".
    goleada:
      /goleada|mayor(?:es)? victoria|peor(?:es)? derrota|mayor(?:es)? derrota|resultados? mas abultados?|\bgolead(?:o|os|amos|aron)\b|\bgolea(?:mos|ron)?\b|\bgoleo\b/,
    ultimo: /ultimo partido|ultima vez|ultimo enfrentamiento/,
    primero: /primer partido|primera vez|primer enfrentamiento|debut/,
    quienMarco: /quien marco|quienes marcaron|quien hizo (el|los) gol/,
    entrenador: /entrenador|entreno|entrenaba|dirigi|banquillo|mister/,
    encajados: /encaj|porteria a cero|porterias a cero|\bgoleado\b/,
    portero: /\bporter[oa]s?\b|guardamet/,
    goles: /\bgol(es)?\b|marc|anot/,
    asistencias: /asistenc|pase de gol|pases de gol/,
    tarjetas: /amarill|\broja|tarjeta|expuls/,
    minutos: /minuto/,
    partidos: /partidos|jugad|\bjugo\b|disputad|apariciones|\bveces\b/,
    nacionalidad: /nacionalidad|de donde es|de que pais|natural de|\bpais\b/,
    nacimiento:
      /\bedad\b|anos tiene|fecha de nacimiento|\bnacio\b|\bnacido\b|cumple/,
    altura: /altura|cuanto mide|\bmide\b/,
    posicion: /posicion|demarcacion|juega de|de que juega/,
    apodo: /apodo|\bmote\b|como le llaman|como le dicen/,
    nombreCompleto: /nombre completo|como se llama|apellido/,
    temporadas:
      /temporadas|cuando jugo|que anos|cuantos anos|etapa|cuando estuvo/,
    balance:
      /balance|historial|enfrentamiento|victorias|derrotas|empates|ganado|perdido|empatado|resultado/,
    // Dirección del ranking ("portero MENOS goleado"): solo se usa junto
    // a "encajados" — en el resto de rankings no hay forma de pedir el
    // orden inverso todavía.
    menos: /\bmenos\b/,
    tarjetasRanking:
      /quien (ha )?visto mas|mas tarjetas|mas rojas|mas amarillas|mas expulsiones|maximo expulsado/,
    dorsal: /\bdorsal\b|numero de camiseta|que numero (lleva|tiene|viste)/,
    estadio: /\bestadio\b|\bcampo del\b|donde juega|\bcancha\b/,
    titulos: /\btitulos?\b|palmares/,
    hatTrick: /hat.?trick|triplete|tres goles en (un|el)|\b3 goles en\b/,
  };

  // Sentido de una goleada: ¿la mete el Oviedo ('favor') o la recibe
  // ('contra')? null si la pregunta no lo dice (se enseñan las dos).
  // Primero lo que dice quién golea a quién ("del Sporting al Oviedo",
  // "nos golearon"), luego las palabras de derrota y por último las de
  // victoria o el Oviedo como sujeto ("goleadas del Oviedo").
  const RE_SENTIDO_CONTRA_FUERTE =
    /\b(?:al|contra el|contra al|en contra del|sobre el) oviedo\b|\bnos (?:(?:han|ha|habian|hayan|hubiera) )?(?:golead|golear|golea|meti|metid|metier|endos|casc|gan)/;
  const RE_SENTIDO_CONTRA =
    /derrota|\bperd|\bencaj|\brecib|\bcayo\b|\bcaimos\b/;
  const RE_SENTIDO_FAVOR =
    /\b(?:del|de el|el|a favor del) oviedo\b|\bvictoria|\bgan(?:o|amos|ado|ada|adas)\b|\bgoleamos\b|\b(?:hemos|hayamos) (?:golead|ganad|metid|endosad)|\ble(?:s)? (?:hemos )?(?:metimos|metido|endosamos|endosado|cascamos)\b|\bnuestr[ao]s?\b/;

  function detectarSentido(q) {
    if (RE_SENTIDO_CONTRA_FUERTE.test(q)) return 'contra';
    if (RE_SENTIDO_CONTRA.test(q)) return 'contra';
    if (RE_SENTIDO_FAVOR.test(q)) return 'favor';
    return null;
  }

  function detectarIntenciones(q) {
    const res = {};
    Object.entries(INTENCIONES).forEach(([k, re]) => {
      if (re.test(q)) res[k] = true;
    });
    return res;
  }

  // ── FECHAS CONCRETAS ───────────────────────────────────────
  // "29/05/2021", "29-5-21", "29.05.2021", "2021-05-29", "29 de mayo
  // de 2021". Va antes que la temporada: si no, "29/05" de la fecha se
  // tomaba como la temporada 2029/30.
  const RE_FECHA_NUM =
    /\b(\d{1,2})\s*([/.-])\s*(\d{1,2})\s*\2\s*(\d{4}|\d{2})\b/;
  const RE_FECHA_ISO = /\b((?:19|20)\d{2})-(\d{1,2})-(\d{1,2})\b/;
  const RE_FECHA_LARGA = new RegExp(
    `\\b(\\d{1,2})\\s+de\\s+(${MESES.join('|')}|setiembre)(?:\\s+(?:de|del)\\s+(\\d{4}))?\\b`,
  );

  // Devuelve { iso, texto } (texto: el trozo tal cual aparece en la
  // pregunta en minúsculas y sin tildes), { invalida, texto } si la
  // fecha no existe (31/02), o null.
  function detectarFecha(pregunta) {
    const t = minusculasSinTildes(pregunta);
    let d, m, a, texto;
    let r;
    if ((r = t.match(RE_FECHA_ISO))) {
      [texto, a, m, d] = r;
    } else if ((r = t.match(RE_FECHA_NUM))) {
      [texto, d, , m, a] = r;
    } else if ((r = t.match(RE_FECHA_LARGA))) {
      // Sin año ("el 29 de mayo") no se puede saber de qué temporada.
      if (!r[3]) return null;
      texto = r[0];
      d = r[1];
      m = r[2] === 'setiembre' ? 9 : MESES.indexOf(r[2]) + 1;
      a = r[3];
    } else return null;
    d = parseInt(d, 10);
    m = parseInt(m, 10);
    a = anio4(a);
    const iso = `${a}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const f = new Date(Date.UTC(a, m - 1, d));
    if (
      m < 1 ||
      m > 12 ||
      f.getUTCFullYear() !== a ||
      f.getUTCMonth() !== m - 1 ||
      f.getUTCDate() !== d
    )
      return { invalida: true, texto };
    return { iso, texto };
  }

  function detectarTemporada(q, preguntaOriginal) {
    const m = preguntaOriginal.match(/(\d{2,4})\s*[/-]\s*(\d{2,4})/);
    if (m) {
      let a = parseInt(m[1], 10);
      if (a < 100) a += a > 50 ? 1900 : 2000;
      const id = `${a}-${String(a + 1).slice(-2)}`;
      return M.idsTemporada.includes(id)
        ? id
        : { noExiste: nombreTemporada(id) };
    }
    if (
      /esta temporada|temporada actual|este ano|esta campana|este curso/.test(q)
    )
      return M.temporadaActual;
    if (/temporada pasada|ano pasado|campana pasada|curso pasado/.test(q)) {
      const i = M.idsTemporada.indexOf(M.temporadaActual);
      return i > 0 ? M.idsTemporada[i - 1] : null;
    }
    return null;
  }

  // ── RANGOS DE TEMPORADAS ────────────────────────────────────
  // "desde 2010 a 2020", "entre 2012 y 2015", "de la 2013/14 a la
  // 2016/17", "desde 2015", "a partir de 2018", "hasta 2012".
  // Un año suelto como INICIO es la temporada que empieza ese año
  // (2010 → 2010/11); como FINAL, la que acaba ese año (2020 → 2019/20).
  const TOKEN_TEMP = '(\\d{4}|\\d{2})(?:\\s*[/-]\\s*(\\d{2,4}))?';
  const PRE_TEMP = '(?:(?:la|el)\\s+)?(?:temporada\\s+|ano\\s+)?';
  const RE_RANGO_DOBLE = new RegExp(
    `(?:desde|entre|de|del)\\s+${PRE_TEMP}${TOKEN_TEMP}\\s+(?:a|al|hasta|y)\\s+${PRE_TEMP}${TOKEN_TEMP}`,
  );
  const RE_RANGO_DESDE = new RegExp(
    `(?:desde|a partir de)\\s+${PRE_TEMP}${TOKEN_TEMP}`,
  );
  const RE_RANGO_HASTA = new RegExp(`hasta\\s+${PRE_TEMP}${TOKEN_TEMP}`);
  // Texto del rango tal cual (para la memoria de la conversación).
  const RE_RANGO_TXT = new RegExp(
    `${RE_RANGO_DOBLE.source}|${RE_RANGO_DESDE.source}|${RE_RANGO_HASTA.source}`,
  );

  function minusculasSinTildes(t) {
    return String(t || '')
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .toLowerCase();
  }

  function anio4(n) {
    let a = parseInt(n, 10);
    if (a < 100) a += a > 50 ? 1900 : 2000;
    return a;
  }

  // Convierte un trozo ("2010", "2013/14", "13-14") en id de temporada.
  function idTemporadaDe(a, b, comoFinal) {
    if (b !== undefined) {
      const ini = anio4(a);
      return `${ini}-${String(ini + 1).slice(-2)}`;
    }
    const y = anio4(a);
    const ini = comoFinal ? y - 1 : y;
    return `${ini}-${String(ini + 1).slice(-2)}`;
  }

  function detectarRango(pregunta) {
    const t = minusculasSinTildes(pregunta);
    let desde = null;
    let hasta = null;
    let m = t.match(RE_RANGO_DOBLE);
    if (m) {
      // "2010-2020" escrito como temporada (b de 4 cifras y > a+1) no
      // es una temporada, sino un rango: ya lo cubre el patrón doble.
      desde = idTemporadaDe(m[1], m[2], false);
      hasta = idTemporadaDe(m[3], m[4], true);
    } else if ((m = t.match(RE_RANGO_DESDE))) {
      desde = idTemporadaDe(m[1], m[2], false);
    } else if ((m = t.match(RE_RANGO_HASTA))) {
      hasta = idTemporadaDe(m[1], m[2], true);
    } else {
      // "2010-2020" / "2010/2020": dos años completos separados
      const m2 = t.match(/\b((?:19|20)\d{2})\s*[/-]\s*((?:19|20)\d{2})\b/);
      if (!m2 || parseInt(m2[2], 10) - parseInt(m2[1], 10) <= 1) return null;
      desde = idTemporadaDe(m2[1], undefined, false);
      hasta = idTemporadaDe(m2[2], undefined, true);
    }
    const ids = M.idsTemporada;
    if (!ids.length) return null;
    if (desde && hasta && desde > hasta) [desde, hasta] = [hasta, desde];
    const dentro = ids.filter(
      (id) => (!desde || id >= desde) && (!hasta || id <= hasta),
    );
    if (!dentro.length)
      return {
        noExiste: `${desde ? nombreTemporada(desde) : '…'} – ${hasta ? nombreTemporada(hasta) : '…'}`,
      };
    return {
      desde: dentro[0],
      hasta: dentro[dentro.length - 1],
      ids: dentro,
      // Si el rango es una sola temporada, se trata como temporada.
      unica: dentro.length === 1 ? dentro[0] : null,
    };
  }

  function detectarCompeticion(q) {
    if (/copa/.test(q))
      return { texto: 'en Copa', test: (c) => /copa/i.test(c) };
    if (/ascenso|play ?off/.test(q))
      return { texto: 'en fase de ascenso', test: (c) => /ascenso/i.test(c) };
    if (/segunda b|2a b|segunda division b/.test(q))
      return {
        texto: 'en Segunda B',
        test: (c) => c === 'Segunda División B',
      };
    if (/primera division|en primera/.test(q))
      return { texto: 'en Primera', test: (c) => c === 'Primera División' };
    if (/segunda division|en segunda/.test(q))
      return { texto: 'en Segunda', test: (c) => c === 'Segunda División' };
    if (/\bliga\b/.test(q))
      return {
        texto: 'en liga',
        test: (c) => !/copa|ascenso|descenso/i.test(c),
      };
    return null;
  }

  function detectarLocalidad(q) {
    if (/en casa|en el tartiere|como local|de local/.test(q))
      return { texto: 'en casa', esLocal: true };
    if (
      /fuera de casa|como visitante|de visitante|a domicilio|\bfuera\b/.test(q)
    )
      return { texto: 'fuera de casa', esLocal: false };
    return null;
  }

  // Busca nombres de jugadores, entrenadores y rivales en la pregunta.
  function detectarEntidades(q) {
    const texto = ` ${q} `;
    const hallados = [];
    M.alias.forEach(({ alias, entidad, peso }) => {
      let desde = 0;
      for (;;) {
        const pos = texto.indexOf(` ${alias} `, desde);
        if (pos < 0) break;
        hallados.push({
          alias,
          entidad,
          peso,
          ini: pos,
          fin: pos + alias.length,
        });
        desde = pos + 1;
      }
    });
    // Primero las coincidencias más largas (y, a igual longitud, las de
    // más peso); las que caigan dentro de otra ya elegida se descartan
    // ("borja baston" > "borja").
    hallados.sort((a, b) => b.alias.length - a.alias.length || b.peso - a.peso);
    const grupos = [];
    hallados.forEach((h) => {
      const solapa = grupos.find((g) => h.ini < g.fin && h.fin > g.ini);
      if (!solapa) {
        grupos.push({
          ini: h.ini,
          fin: h.fin,
          alias: h.alias,
          peso: h.peso,
          ents: [h.entidad],
        });
      } else if (
        solapa.ini === h.ini &&
        solapa.fin === h.fin &&
        h.peso === solapa.peso &&
        !solapa.ents.some((e) => e.ref === h.entidad.ref)
      ) {
        solapa.ents.push(h.entidad);
      }
    });

    const resultado = {
      personas: [],
      rivales: [],
      dudas: [],
      // Textos tal cual aparecen en la pregunta (para la memoria de la
      // conversación: "¿y Toché?" → sustituir a la persona anterior).
      aliasPersona: null,
      aliasRival: null,
    };
    grupos.forEach((g) => {
      const antes = texto.slice(0, g.ini);
      const pideRival =
        /(contra|ante|frente a|al|vs|versus|con el|con la|del|el)\s*$/.test(
          antes,
        );
      let ents = g.ents;
      const rivales = ents.filter((e) => e.tipo === 'rival');
      const pers = ents.filter((e) => e.tipo !== 'rival');
      if (rivales.length && pers.length) ents = pideRival ? rivales : pers;
      if (ents.length > 1) {
        resultado.dudas.push({ alias: g.alias, ents });
        if (ents.every((e) => e.tipo === 'rival'))
          resultado.aliasRival = resultado.aliasRival || g.alias;
        else resultado.aliasPersona = resultado.aliasPersona || g.alias;
      } else if (ents[0].tipo === 'rival') {
        resultado.rivales.push(ents[0].ref);
        resultado.aliasRival = resultado.aliasRival || g.alias;
      } else {
        resultado.personas.push(ents[0]);
        resultado.aliasPersona = resultado.aliasPersona || g.alias;
      }
    });
    return resultado;
  }

  // ── CÁLCULOS ─────────────────────────────────────────────────

  function resultadoDe(p, esLocalOviedo) {
    let r = p.resultado;
    if (
      typeof p.penaltisLocal === 'number' &&
      typeof p.penaltisVisitante === 'number'
    ) {
      const pf = esLocalOviedo ? p.penaltisLocal : p.penaltisVisitante;
      const pc = esLocalOviedo ? p.penaltisVisitante : p.penaltisLocal;
      if (r === 'E' && pf !== pc) r = pf > pc ? 'V' : 'D';
    }
    return r;
  }

  // Filtros comunes a partidos del índice (p.rival/p.esLocal) y a
  // partidos de un jugador (p.local/p.visitante).
  function pasaFiltros(p, f) {
    const esLocal = p.esLocal !== undefined ? p.esLocal : p.local === OVIEDO;
    const rival = p.rival || (esLocal ? p.visitante : p.local);
    // Por club (nombre + temporada), no por nombre suelto: el mismo
    // "Real Avilés C.F." son dos clubes distintos según la época.
    if (f.rival && M.claveRival(rival, p.temporada) !== f.rival.clave)
      return false;
    if (f.fecha && p.fecha !== f.fecha) return false;
    if (f.temporada && p.temporada !== f.temporada) return false;
    if (f.rango && (p.temporada < f.rango.desde || p.temporada > f.rango.hasta))
      return false;
    if (f.comp && !f.comp.test(p.competicion || '')) return false;
    if (f.localidad && esLocal !== f.localidad.esLocal) return false;
    return true;
  }

  function balance(lista) {
    const b = { pj: lista.length, v: 0, e: 0, d: 0, gf: 0, gc: 0 };
    lista.forEach((p) => {
      if (p.resultado === 'V') b.v++;
      else if (p.resultado === 'E') b.e++;
      else if (p.resultado === 'D') b.d++;
      b.gf += p.golesFavor || 0;
      b.gc += p.golesContra || 0;
    });
    return b;
  }

  function textoBalance(b) {
    return (
      `${plural(b.v, 'victoria', 'victorias')}, ${plural(b.e, 'empate', 'empates')} y ` +
      `${plural(b.d, 'derrota', 'derrotas')} (${b.gf} goles a favor y ${b.gc} en contra)`
    );
  }

  function statsPersona(per, f) {
    const lista = per.partidos.filter((p) => pasaFiltros(p, f));
    const s = {
      lista,
      pj: lista.length,
      goles: 0,
      asist: 0,
      amar: 0,
      rojas: 0,
      min: 0,
      cero: 0,
      v: 0,
      e: 0,
      d: 0,
      temporadas: new Set(),
    };
    lista.forEach((p) => {
      s.goles += p.goles || 0;
      s.asist += p.asistencias || 0;
      if (p.amarilla) s.amar++;
      if (p.roja) s.rojas++;
      s.min += p.minutos || 0;
      if (!p.goles) s.cero++;
      const r = resultadoDe(p, p.local === OVIEDO);
      if (r === 'V') s.v++;
      else if (r === 'E') s.e++;
      else if (r === 'D') s.d++;
      s.temporadas.add(p.temporada);
    });
    return s;
  }

  function filaPartido(p) {
    const local = p.esLocal ? OVIEDO : p.rival;
    const visitante = p.esLocal ? p.rival : OVIEDO;
    const marcador =
      typeof p.golesFavor === 'number'
        ? p.esLocal
          ? `${p.golesFavor}-${p.golesContra}`
          : `${p.golesContra}-${p.golesFavor}`
        : '';
    const titulo = `${local} ${marcador} ${visitante}`;
    const href = url(
      `partidos/${slug(local)}-${slug(visitante)}-${p.fecha}.html`,
    );
    const extra = p.penaltisMarcador ? ` (${p.penaltisMarcador})` : '';
    const nombresGoles = [
      ...(p.goleadores || []),
      ...(p.golesEnPropia || []).map(
        (og) =>
          `${og.jugador}${og.goles > 1 ? ` (${og.goles})` : ''} (en propia puerta)`,
      ),
    ];
    const goleadores = nombresGoles.length
      ? ` — goles: ${esc(nombresGoles.join(', '))}`
      : '';
    return `<li>${enlaceVerificado(titulo, href)}${esc(extra)} <small>${esc(fechaLarga(p.fecha))} · ${esc(p.competicion)}</small>${goleadores}</li>`;
  }

  // Enlace a la página de historial contra un rival (partidos/rival-...).
  function enlaceHistorialRival(rival) {
    return enlaceVerificado(
      rival.nombre,
      url(`partidos/rival-${slug(rival.nombre)}.html`),
    );
  }

  // Partidos de un jugador/entrenador contra un rival, con enlace a la
  // página de cada partido (se usa el partido del índice, que trae el
  // marcador y los goleadores) y al historial completo contra ese club.
  // Partidos (del índice, con marcador y goleadores) de un jugador o
  // entrenador que cumplen los filtros de la pregunta.
  function partidosDePersona(per, f, filtroPropio) {
    return per.partidos
      .filter((p) => pasaFiltros(p, f) && (!filtroPropio || filtroPropio(p)))
      .map((pp) =>
        M.partidos.find(
          (ip) => ip.fecha === pp.fecha && ip.temporada === pp.temporada,
        ),
      )
      .filter(Boolean)
      .sort((a, b) => (a.fecha < b.fecha ? -1 : 1));
  }

  // Lista enlazada de esos partidos: todos si son pocos; si son muchos,
  // los últimos y el enlace a la ficha (que los tiene todos).
  const MAX_LISTA_PARTIDOS = 12;
  // filtroPropio: para listar solo algunos partidos de la persona (en
  // los que marcó, dio asistencia, vio tarjeta...); titulo: cómo
  // presentarlos ("Partidos en los que marcó").
  function bloquePartidosPersona(per, f, filtroPropio, titulo) {
    const filas = partidosDePersona(per, f, filtroPropio);
    if (!filas.length) return '';
    const cab = titulo ? `<br>${esc(titulo)}:` : '';
    if (filas.length <= MAX_LISTA_PARTIDOS)
      return `${cab}<ul>${filas.map(filaPartido).join('')}</ul>`;
    const ultimos = filas.slice(-5);
    return (
      `<br>${titulo ? `${esc(titulo)} (los últimos ${ultimos.length})` : `Los últimos ${ultimos.length}`}:<ul>${ultimos.map(filaPartido).join('')}</ul>` +
      `Todos sus partidos, en su ficha: ${enlace(per.nombre, per.url)}.`
    );
  }

  // Enlace final a la ficha, para las respuestas sin lista de partidos.
  function enlaceFichaFinal(per) {
    return `<br><small>Más datos en su ficha: ${enlace(per.nombre, per.url)}.</small>`;
  }

  function bloquePartidosContraRival(per, f) {
    if (!f.rival) return '';
    const filas = partidosDePersona(per, f);
    let t = '';
    if (filas.length && filas.length <= MAX_LISTA_PARTIDOS)
      t += `<ul>${filas.map(filaPartido).join('')}</ul>`;
    t += `Historial completo del Oviedo contra el ${enlaceHistorialRival(f.rival)}.`;
    return t;
  }

  // "¿Cuántos jugadores se llaman Carlos?" / "...con el nombre Carlos"
  const RE_CUANTOS_NOMBRE =
    /^(?:y )?cuant[oa]s (jugadores|futbolistas|entrenadores|tecnicos|personas)?\b.*?\b(?:llamad[oa]s?|se llaman|se llamen|se llamaba[n]?|con (?:el )?nombre(?: de)?|de nombre|que se llame)\s+(.+)$/;

  function respuestaCuantosConNombre(q, pregunta) {
    const m = q.match(RE_CUANTOS_NOMBRE);
    if (!m) return null;
    // Para mostrarlo, el nombre tal como lo escribió (con tildes y
    // mayúsculas): las mismas últimas palabras de la pregunta original.
    const nPalabras = m[2].split(' ').length;
    const comoLoEscribio = String(pregunta || '')
      .replace(/[¿?¡!.,;:"]/g, ' ')
      .trim()
      .split(/\s+/)
      .slice(-nPalabras)
      .join(' ');
    const quiereEntrenadores = /entrenador|tecnico/.test(m[1] || '');
    const buscado = m[2]
      .replace(/\b(en|el|del|real|oviedo|hay|han|ha|jugado|pasado)\b/g, ' ')
      .trim();
    const palabras = buscado.split(/\s+/).filter(Boolean);
    if (!palabras.length) return null;
    const contieneTodas = (texto) => {
      const t = ` ${norm(texto)} `;
      return palabras.every((w) => t.includes(` ${w} `));
    };
    const lista = M.personas
      .filter(
        (per) =>
          per.clase === (quiereEntrenadores ? 'entrenador' : 'jugador') &&
          per.temporadas.length &&
          // Con una sola palabra se mira el nombre de pila (Carlos ≠
          // Juan Carlos? sí cuenta: se llama Juan Carlos); con más, el
          // nombre completo.
          (palabras.length === 1
            ? contieneTodas(per.d.nombre || per.nombre) ||
              (per.d.apodo && contieneTodas(per.d.apodo))
            : contieneTodas(
                `${per.d.nombreCompleto || ''} ${per.nombre} ${per.d.nombre || ''} ${per.d.apellidos || ''}`,
              )),
      )
      .sort(
        (a, b) =>
          (a.temporadas[0] || '').localeCompare(b.temporadas[0] || '') ||
          a.nombre.localeCompare(b.nombre, 'es'),
      );
    const clase = quiereEntrenadores ? 'entrenador' : 'jugador';
    const clases = quiereEntrenadores ? 'entrenadores' : 'jugadores';
    if (!lista.length)
      return `No tengo ningún ${clase} del Oviedo llamado "${esc(comoLoEscribio)}" (datos de ${esc(primeraTemporada())} a hoy).`;
    const fila = (per) => {
      const completo = per.d.nombreCompleto || per.nombre;
      return `<li>${enlace(per.nombre, per.url)}${completo !== per.nombre ? ` <small>${esc(completo)}</small>` : ''} <small>· ${esc(rangoTemporadas(per.temporadas))}</small></li>`;
    };
    return (
      `${lista.length === 1 ? 'Solo hay' : 'Hay'} <b>${plural(lista.length, clase, clases)}</b> del Oviedo llamado${lista.length === 1 ? '' : 's'} "${esc(comoLoEscribio)}" (de ${esc(primeraTemporada())} a hoy):` +
      `<ul>${lista.map(fila).join('')}</ul>`
    );
  }

  function contexto(f) {
    const partes = [];
    if (f.rival) partes.push(`contra el ${f.rival.nombre}`);
    if (f.comp) partes.push(f.comp.texto);
    if (f.localidad) partes.push(f.localidad.texto);
    if (f.fecha) partes.push(`el ${fechaLarga(f.fecha)}`);
    else if (f.temporada) partes.push(`en la ${nombreTemporada(f.temporada)}`);
    if (f.rango)
      partes.push(
        `entre la ${nombreTemporada(f.rango.desde)} y la ${nombreTemporada(f.rango.hasta)}`,
      );
    return partes.length ? ' ' + partes.join(' ') : '';
  }

  function edad(fechaIso, hasta) {
    if (!fechaIso) return null;
    const n = new Date(fechaIso);
    const h = hasta ? new Date(hasta) : new Date();
    let e = h.getFullYear() - n.getFullYear();
    const m = h.getMonth() - n.getMonth();
    if (m < 0 || (m === 0 && h.getDate() < n.getDate())) e--;
    return e;
  }

  function rangoTemporadas(ids) {
    if (!ids.length) return '';
    const ini = nombreTemporada(ids[0]);
    const fin = nombreTemporada(ids[ids.length - 1]);
    return ids.length === 1
      ? `la temporada ${ini}`
      : `${ids.length} temporadas (de ${ini} a ${fin})`;
  }

  // ── RESPUESTAS ───────────────────────────────────────────────

  // El dorsal es por temporada (ver per.dorsales en construirModelo): se
  // usa el más reciente y se avisa si no es el de la temporada actual.
  function respuestaDorsal(per) {
    const nom = enlace(per.nombre, per.url);
    if (!per.dorsales || !per.dorsales.length)
      return `No tengo el dorsal de ${nom}.`;
    const ultimo = per.dorsales[per.dorsales.length - 1];
    const esActual = ultimo.tid === M.temporadaActual;
    return (
      `${nom} lleva el <b>${esc(String(ultimo.dorsal))}</b>` +
      (esActual ? '.' : ` (temporada ${esc(nombreTemporada(ultimo.tid))}).`)
    );
  }

  function respuestaPersonal(per, it) {
    const d = per.d;
    const nom = enlace(per.nombre, per.url);
    const partes = [];
    if (it.nombreCompleto || it.apodo) {
      partes.push(
        `${nom} se llama <b>${esc(d.nombreCompleto || per.nombre)}</b>` +
          (d.apodo && d.apodo !== d.nombreCompleto
            ? `, y se le conoce como <b>${esc(d.apodo)}</b>`
            : '') +
          '.',
      );
    }
    const lugar =
      d.lugarNacimiento &&
      d.provinciaNacimiento &&
      d.lugarNacimiento !== d.provinciaNacimiento
        ? `${d.lugarNacimiento} (${d.provinciaNacimiento})`
        : d.lugarNacimiento || d.provinciaNacimiento || '';
    if (it.nacionalidad && !it.nacimiento) {
      const nac = (d.nacionalidad || []).join(' y ').toLowerCase();
      partes.push(
        `${nom}${lugar ? ` es de <b>${esc(lugar)}</b> y` : ''} tiene nacionalidad <b>${esc(nac || 'desconocida')}</b>.`,
      );
    }
    if (it.nacimiento) {
      let t = `${nom} nació`;
      if (d.fechaNacimiento)
        t += ` el <b>${esc(fechaLarga(d.fechaNacimiento))}</b>`;
      if (lugar) t += ` en <b>${esc(lugar)}</b>`;
      if (d.fallecido || d.fechaFallecimiento) {
        t += `. Falleció${d.fechaFallecimiento ? ' el ' + esc(fechaLarga(d.fechaFallecimiento)) : ''}`;
      } else if (d.fechaNacimiento) {
        t += `; tiene <b>${edad(d.fechaNacimiento)} años</b>`;
      }
      partes.push(t + '.');
    }
    if (it.altura && d.altura) {
      partes.push(
        `${nom} mide <b>${Number(d.altura).toFixed(2).replace('.', ',')} m</b>.`,
      );
    }
    if (it.posicion) {
      partes.push(
        per.clase === 'entrenador'
          ? `${nom} es <b>${esc(d.cargo || 'entrenador')}</b>.`
          : `${nom} juega de <b>${esc((d.posicion || 'posición desconocida').toLowerCase())}</b>.`,
      );
    }
    return partes.join('<br>');
  }

  function respuestaJugador(per, it, f) {
    const s = statsPersona(per, f);
    const nom = enlace(per.nombre, per.url);
    const ctx = contexto(f);
    const esPortero = per.d.posicion === 'Portero';

    if (!s.pj) {
      return `No tengo registrado ningún partido de ${nom}${esc(ctx)}.`;
    }
    const lineas = [];
    // Listas de partidos que acompañan a la respuesta (contra un rival
    // ya se listan todos más abajo, con su historial).
    const listas = [];
    const conLista = (filtro, titulo) => {
      if (!f.rival) listas.push(bloquePartidosPersona(per, f, filtro, titulo));
    };
    if (it.encajados || (esPortero && it.goles)) {
      lineas.push(
        `${nom} ha encajado <b>${plural(s.goles, 'gol', 'goles')}</b> en ${plural(s.pj, 'partido', 'partidos')}${esc(ctx)}` +
          `, con <b>${plural(s.cero, 'portería a cero', 'porterías a cero')}</b>.`,
      );
    } else if (it.goles) {
      lineas.push(
        `${nom} ha marcado <b>${plural(s.goles, 'gol', 'goles')}</b> en ${plural(s.pj, 'partido', 'partidos')}${esc(ctx)}.`,
      );
      if (s.goles)
        conLista((p) => (p.goles || 0) > 0, 'Partidos en los que marcó');
    }
    // La primera frase lleva el nombre; las siguientes, no.
    const sujeto = () => (lineas.length ? '' : `${nom} `);
    const verbo = (v) => (lineas.length ? v : v.toLowerCase());
    if (it.asistencias) {
      lineas.push(
        `${sujeto()}${verbo('Ha')} dado <b>${plural(s.asist, 'asistencia', 'asistencias')}</b>${esc(ctx)}.`,
      );
      if (s.asist && !listas.length)
        conLista((p) => (p.asistencias || 0) > 0, 'Partidos con asistencia');
    }
    if (it.tarjetas) {
      lineas.push(
        `${sujeto()}${verbo('Ha')} visto <b>${plural(s.amar, 'amarilla', 'amarillas')}</b> y <b>${plural(s.rojas, 'roja', 'rojas')}</b>${esc(ctx)}.`,
      );
      if ((s.amar || s.rojas) && !listas.length)
        conLista((p) => p.amarilla || p.roja, 'Partidos con tarjeta');
    }
    if (it.minutos)
      lineas.push(
        `${sujeto()}${verbo('Ha')} jugado <b>${s.min.toLocaleString('es-ES')} minutos</b>${esc(ctx)}.`,
      );
    if (it.partidos && !lineas.length)
      lineas.push(
        `${nom} ha jugado <b>${plural(s.pj, 'partido', 'partidos')}</b>${esc(ctx)}: ` +
          `${plural(s.v, 'victoria', 'victorias')}, ${plural(s.e, 'empate', 'empates')} y ${plural(s.d, 'derrota', 'derrotas')}.` +
          // Contra un rival ya se listan más abajo (con su historial).
          (f.rival ? '' : bloquePartidosPersona(per, f)),
      );
    if (it.temporadas)
      lineas.push(`En el Oviedo: ${esc(rangoTemporadas(per.temporadas))}.`);

    if (!lineas.length) {
      // Sin pregunta concreta: ficha resumida.
      const d = per.d;
      lineas.push(
        `<b>${nom}</b> — ${esc((d.posicion || '').toLowerCase())}${d.nacionalidad && d.nacionalidad.length ? ', ' + esc(d.nacionalidad.join(' y ').toLowerCase()) : ''}` +
          `${d.fechaNacimiento ? ', nacido el ' + esc(fechaLarga(d.fechaNacimiento)) : ''}.`,
      );
      lineas.push(
        `${plural(s.pj, 'partido', 'partidos')}${esc(ctx)}, ` +
          (esPortero
            ? `${plural(s.goles, 'gol encajado', 'goles encajados')}`
            : `${plural(s.goles, 'gol', 'goles')} y ${plural(s.asist, 'asistencia', 'asistencias')}`) +
          `. ${esc(rangoTemporadas(per.temporadas).replace(/^./, (c) => c.toUpperCase()))}.`,
      );
    }
    if (f.rival) lineas.push(bloquePartidosContraRival(per, f));
    let html = lineas.join('<br>');
    const hayListas = listas.filter(Boolean);
    if (hayListas.length) html += hayListas.join('');
    // Sin lista de partidos: al menos, el enlace a la ficha bien visible.
    else if (!f.rival && !(it.partidos && s.pj)) html += enlaceFichaFinal(per);
    return html;
  }

  function respuestaEntrenador(per, it, f) {
    const lista = per.partidos.filter((p) => pasaFiltros(p, f));
    const nom = enlace(per.nombre, per.url);
    const ctx = contexto(f);
    if (!lista.length)
      return `No tengo partidos dirigidos por ${nom}${esc(ctx)}.`;
    let v = 0;
    let e = 0;
    let dd = 0;
    lista.forEach((p) => {
      const r = resultadoDe(p, p.local === OVIEDO);
      if (r === 'V') v++;
      else if (r === 'E') e++;
      else if (r === 'D') dd++;
    });
    let t =
      `${nom} ha dirigido al Oviedo en <b>${plural(lista.length, 'partido', 'partidos')}</b>${esc(ctx)}: ` +
      `${plural(v, 'victoria', 'victorias')}, ${plural(e, 'empate', 'empates')} y ${plural(dd, 'derrota', 'derrotas')}.`;
    if (!f.temporada)
      t += `<br>En el banquillo: ${esc(rangoTemporadas(per.temporadas))}.`;
    if (f.rival) t += `<br>${bloquePartidosContraRival(per, f)}`;
    else t += bloquePartidosPersona(per, f);
    return t;
  }

  // Config de cada tipo de ranking: a quién incluye (clase/posición), qué
  // valor se compara y cómo se titula/pluraliza. Centralizado aquí en vez
  // de una cadena de "if" por tipo, que ya no escalaba bien con tantos
  // rankings distintos (goleadores, porteros, entrenadores, tarjetas...).
  const RANKINGS = {
    goles: {
      clase: 'jugador',
      excluirPortero: true,
      valor: (s) => s.goles,
      sing: 'gol',
      plu: 'goles',
      titulo: 'Máximos goleadores',
    },
    partidos: {
      clase: 'jugador',
      valor: (s) => s.pj,
      sing: 'partido',
      plu: 'partidos',
      titulo: 'Más partidos jugados',
    },
    encajados: {
      clase: 'jugador',
      soloPortero: true,
      valor: (s) => s.goles, // en los porteros, s.goles ya son los encajados
      sing: 'gol',
      plu: 'goles',
      sufijo: ' encajados',
      titulo: (asc) =>
        asc ? 'Porteros menos goleados' : 'Porteros más goleados',
    },
    partidosPortero: {
      clase: 'jugador',
      soloPortero: true,
      valor: (s) => s.pj,
      sing: 'partido',
      plu: 'partidos',
      titulo: 'Porteros con más partidos jugados',
    },
    partidosEntrenador: {
      clase: 'entrenador',
      valor: (s) => s.pj,
      sing: 'partido dirigido',
      plu: 'partidos dirigidos',
      titulo: 'Entrenadores con más partidos dirigidos',
    },
    temporadas: {
      clase: 'jugador',
      valor: (s) => s.temporadas.size,
      sing: 'temporada',
      plu: 'temporadas',
      titulo: 'Más temporadas en el Oviedo',
    },
    amarillas: {
      clase: 'jugador',
      valor: (s) => s.amar,
      sing: 'amarilla',
      plu: 'amarillas',
      titulo: 'Más tarjetas amarillas',
    },
    rojas: {
      clase: 'jugador',
      valor: (s) => s.rojas,
      sing: 'roja',
      plu: 'rojas',
      titulo: 'Más tarjetas rojas',
    },
    asistencias: {
      clase: 'jugador',
      excluirPortero: true,
      valor: (s) => s.asist,
      sing: 'asistencia',
      plu: 'asistencias',
      titulo: 'Máximos asistentes',
    },
    minutos: {
      clase: 'jugador',
      valor: (s) => s.min,
      sing: 'minuto',
      plu: 'minutos',
      titulo: 'Más minutos jugados',
    },
    victoriasEntrenador: {
      clase: 'entrenador',
      valor: (s) => s.v,
      sing: 'victoria',
      plu: 'victorias',
      titulo: 'Entrenadores con más victorias',
    },
  };

  function rankingPersonas(f, clave, ascendente) {
    const cfg = RANKINGS[clave];
    const filas = [];
    M.personas.forEach((per) => {
      if (per.clase !== cfg.clase) return;
      if (cfg.excluirPortero && per.d.posicion === 'Portero') return;
      if (cfg.soloPortero && per.d.posicion !== 'Portero') return;
      const s = statsPersona(per, f);
      const valor = cfg.valor(s);
      if (valor > 0) {
        const ultima = Array.from(s.temporadas).sort().pop() || '';
        filas.push({ per, valor, ultima });
      }
    });
    filas.sort((a, b) => {
      const diff = ascendente ? a.valor - b.valor : b.valor - a.valor;
      return (
        diff ||
        b.ultima.localeCompare(a.ultima) ||
        a.per.nombre.localeCompare(b.per.nombre, 'es')
      );
    });
    return filas;
  }

  function respuestaRanking(f, clave, ascendente, cuantos) {
    const cfg = RANKINGS[clave];
    const filas = rankingPersonas(f, clave, ascendente);
    const ctx = contexto(f);
    if (!filas.length) return `No tengo datos para ese ranking${esc(ctx)}.`;
    const titulo =
      typeof cfg.titulo === 'function' ? cfg.titulo(ascendente) : cfg.titulo;
    // "Los 20 máximos goleadores", "top 5": tantos como se pidan; si no,
    // los 10 primeros.
    const n = cuantos || 10;
    const top = filas.slice(0, n);
    return (
      `<b>${esc(titulo)}${esc(ctx)}:</b><ol>` +
      top
        .map(
          (x) =>
            `<li>${enlace(x.per.nombre, x.per.url)} — ${x.valor.toLocaleString('es-ES')} ${x.valor === 1 ? cfg.sing : cfg.plu}${cfg.sufijo || ''}</li>`,
        )
        .join('') +
      '</ol>' +
      (filas.length > n
        ? `<small>El ranking completo está en el ${enlace('buscador', url('buscador.html'))}.</small>`
        : '')
    );
  }

  // "Los 20 máximos goleadores", "top 5 de asistentes", "dime 3
  // porteros con más partidos": cuántos puestos se piden (máx. 100).
  function detectarTop(q) {
    const m =
      q.match(/\btop (\d+)\b/) ||
      q.match(
        /\b(?:los|las|dime|dame|lista de|listado de)? ?(\d+) (?:maximos|mayores|mejores|primeros|primeras|jugadores|porteros|entrenadores|goleadores|asistentes|que mas)\b/,
      );
    if (!m) return null;
    const n = parseInt(m[1], 10);
    return n > 0 && n <= 100 ? n : null;
  }

  // ── UMBRALES ─────────────────────────────────────────────────
  // "Jugadores con más de 100 partidos", "porteros con al menos 50
  // partidos", "¿quién ha marcado 20 goles o más?", "entre 10 y 20
  // goles", "entrenadores con más de 30 victorias", "jugadores con 2
  // rojas en la 2006/07". Se responde solo con la lista de quien cumple
  // la condición y su cifra: nada más.
  const NUMEROS_TEXTO = {
    un: 1,
    uno: 1,
    una: 1,
    dos: 2,
    tres: 3,
    cuatro: 4,
    cinco: 5,
    seis: 6,
    siete: 7,
    ocho: 8,
    nueve: 9,
    diez: 10,
    once: 11,
    doce: 12,
    quince: 15,
    veinte: 20,
    veinticinco: 25,
    treinta: 30,
    cuarenta: 40,
    cincuenta: 50,
    sesenta: 60,
    setenta: 70,
    ochenta: 80,
    noventa: 90,
    cien: 100,
    ciento: 100,
    doscientos: 200,
    doscientas: 200,
    trescientos: 300,
    trescientas: 300,
    cuatrocientos: 400,
    quinientos: 500,
    mil: 1000,
  };
  const RE_NUM_TXT = `(\\d+(?:\\.\\d{3})*|${Object.keys(NUMEROS_TEXTO)
    .sort((a, b) => b.length - a.length)
    .join('|')})`;

  // Qué se cuenta. El orden importa: lo más largo primero.
  const STATS_UMBRAL = [
    {
      re: 'partidos ganados|victorias',
      clave: 'v',
      sing: 'victoria',
      plu: 'victorias',
    },
    {
      re: 'partidos empatados|empates',
      clave: 'e',
      sing: 'empate',
      plu: 'empates',
    },
    {
      re: 'partidos perdidos|derrotas',
      clave: 'd',
      sing: 'derrota',
      plu: 'derrotas',
    },
    {
      re: 'partidos dirigidos|partidos|encuentros|apariciones|veces',
      clave: 'pj',
      sing: 'partido',
      plu: 'partidos',
    },
    {
      re: 'goles encajados|goles en contra',
      clave: 'encajados',
      sing: 'gol encajado',
      plu: 'goles encajados',
    },
    { re: 'goles|gol', clave: 'goles', sing: 'gol', plu: 'goles' },
    {
      re: 'asistencias|asistencia|pases de gol',
      clave: 'asist',
      sing: 'asistencia',
      plu: 'asistencias',
    },
    {
      re: 'tarjetas amarillas|amarillas|amarilla',
      clave: 'amar',
      sing: 'amarilla',
      plu: 'amarillas',
    },
    {
      re: 'tarjetas rojas|rojas|roja|expulsiones',
      clave: 'rojas',
      sing: 'roja',
      plu: 'rojas',
    },
    { re: 'tarjetas', clave: 'tarjetas', sing: 'tarjeta', plu: 'tarjetas' },
    { re: 'minutos', clave: 'min', sing: 'minuto', plu: 'minutos' },
    {
      re: 'temporadas|campanas',
      clave: 'temporadas',
      sing: 'temporada',
      plu: 'temporadas',
    },
  ];
  const RE_STAT_TXT = `(${STATS_UMBRAL.map((s) => s.re).join('|')})`;

  const OPS_UMBRAL = [
    [
      '>',
      'mas de|mas que|por encima de|superiores a|superior a|pasan de|pasa de|pasado de|sobrepasan|sobrepasa|superan|supera|superado|superen',
    ],
    ['>=', 'al menos|por lo menos|como minimo|un minimo de|minimo de|minimo'],
    [
      '<',
      'menos de|por debajo de|inferiores a|inferior a|no llegan a|no llega a|no lleguen a',
    ],
    ['<=', 'como maximo|como mucho|un maximo de|maximo de'],
    ['=', 'exactamente|justo|con'],
  ];
  const PRE_NUM = '(?:(?:los|las|el|la) )?';
  const RE_UMBRAL_OP = new RegExp(
    `\\b(${OPS_UMBRAL.map((o) => o[1]).join('|')}) ${PRE_NUM}${RE_NUM_TXT} ${RE_STAT_TXT}\\b(?: o (mas|menos)\\b)?`,
  );
  // "20 goles o más" / "20 o más goles" (sin nada delante).
  const RE_UMBRAL_SUFIJO = new RegExp(
    `\\b${RE_NUM_TXT} ${RE_STAT_TXT} o (mas|menos)\\b`,
  );
  const RE_UMBRAL_SUFIJO2 = new RegExp(
    `\\b${RE_NUM_TXT} o (mas|menos) ${RE_STAT_TXT}\\b`,
  );
  const RE_UMBRAL_ENTRE = new RegExp(
    `\\bentre ${PRE_NUM}${RE_NUM_TXT} y ${PRE_NUM}${RE_NUM_TXT} ${RE_STAT_TXT}\\b`,
  );

  // Solo la condición, sin decir qué se cuenta ("¿y con más de 150?"),
  // para los seguimientos.
  const RE_SOLO_CIFRA = new RegExp(
    `\\b(${OPS_UMBRAL.slice(0, 4)
      .map((o) => o[1])
      .join('|')}) ${PRE_NUM}${RE_NUM_TXT}\\b`,
  );

  function numeroDe(t) {
    if (t in NUMEROS_TEXTO) return NUMEROS_TEXTO[t];
    return parseInt(String(t).replace(/\./g, ''), 10);
  }

  function statDe(t) {
    return STATS_UMBRAL.find((s) => new RegExp(`^(?:${s.re})$`).test(t));
  }

  // Devuelve { op, n, n2?, stat, texto } o null. "texto" es el trozo de
  // la pregunta reconocido, para quitarlo antes de buscar temporadas
  // ("entre 10 y 20 goles" no es un rango de temporadas).
  function detectarUmbral(pregunta) {
    const t = minusculasSinTildes(pregunta).replace(/\s+/g, ' ');
    let m = t.match(RE_UMBRAL_ENTRE);
    if (m) {
      let a = numeroDe(m[1]);
      let b = numeroDe(m[2]);
      if (a > b) [a, b] = [b, a];
      return { op: 'entre', n: a, n2: b, stat: statDe(m[3]), texto: m[0] };
    }
    m = t.match(RE_UMBRAL_OP);
    if (m) {
      let op = OPS_UMBRAL.find((o) =>
        new RegExp(`^(?:${o[1]})$`).test(m[1]),
      )[0];
      if (m[4] === 'mas') op = '>=';
      else if (m[4] === 'menos') op = '<=';
      return { op, n: numeroDe(m[2]), stat: statDe(m[3]), texto: m[0] };
    }
    m = t.match(RE_UMBRAL_SUFIJO);
    if (m)
      return {
        op: m[3] === 'mas' ? '>=' : '<=',
        n: numeroDe(m[1]),
        stat: statDe(m[2]),
        texto: m[0],
      };
    m = t.match(RE_UMBRAL_SUFIJO2);
    if (m)
      return {
        op: m[2] === 'mas' ? '>=' : '<=',
        n: numeroDe(m[1]),
        stat: statDe(m[3]),
        texto: m[0],
      };
    return null;
  }

  function cumpleUmbral(v, u) {
    switch (u.op) {
      case '>':
        return v > u.n;
      case '>=':
        return v >= u.n;
      case '<':
        return v < u.n;
      case '<=':
        return v <= u.n;
      case 'entre':
        return v >= u.n && v <= u.n2;
      default:
        return v === u.n;
    }
  }

  function textoUmbral(u, entrenador) {
    const st = u.stat;
    const unidad = (n) =>
      `${n.toLocaleString('es-ES')} ${n === 1 ? st.sing : st.plu}` +
      (entrenador && st.clave === 'pj'
        ? n === 1
          ? ' dirigido'
          : ' dirigidos'
        : '');
    if (u.op === 'entre')
      return `entre ${u.n.toLocaleString('es-ES')} y ${unidad(u.n2)}`;
    const pre = {
      '>': 'más de ',
      '>=': 'al menos ',
      '<': 'menos de ',
      '<=': 'como máximo ',
      '=': '',
    }[u.op];
    return pre + unidad(u.n);
  }

  function respuestaPlantilla(f) {
    const filas = rankingPersonas(f, 'partidos');
    const ctx = contexto(f);
    if (!filas.length) return `No tengo jugadores registrados${esc(ctx)}.`;
    return (
      `<b>${plural(filas.length, 'jugador', 'jugadores')}</b>${esc(ctx)}:<ol>` +
      filas
        .map(
          (x) =>
            `<li>${enlace(x.per.nombre, x.per.url)} — ${plural(x.valor, 'partido', 'partidos')}</li>`,
        )
        .join('') +
      '</ol>'
    );
  }

  function respuestaUmbral(u, f, q) {
    const st = u.stat;
    const entrenador = /entrenador|mister|tecnico|\bdirigid/.test(q);
    const soloPortero =
      !entrenador &&
      (st.clave === 'encajados' || /\bporter[oa]s?\b|guardamet/.test(q));
    if (entrenador && !['pj', 'v', 'e', 'd', 'temporadas'].includes(st.clave))
      return 'De los entrenadores solo tengo partidos dirigidos, victorias, empates, derrotas y temporadas.';
    const valor = (s) => {
      switch (st.clave) {
        case 'pj':
          return s.pj;
        case 'encajados':
        case 'goles':
          return s.goles; // en los porteros, s.goles ya son los encajados
        case 'asist':
          return s.asist;
        case 'amar':
          return s.amar;
        case 'rojas':
          return s.rojas;
        case 'tarjetas':
          return s.amar + s.rojas;
        case 'min':
          return s.min;
        case 'temporadas':
          return s.temporadas.size;
        default:
          return s[st.clave]; // v, e, d
      }
    };
    const filas = [];
    M.personas.forEach((per) => {
      if (per.clase !== (entrenador ? 'entrenador' : 'jugador')) return;
      const esPortero = per.d.posicion === 'Portero';
      if (soloPortero && !esPortero) return;
      // Los goles de un portero son los que encaja: fuera de "goles".
      if (!soloPortero && st.clave === 'goles' && esPortero) return;
      const s = statsPersona(per, f);
      if (!s.pj) return;
      const v = valor(s);
      if (cumpleUmbral(v, u)) filas.push({ per, v });
    });
    filas.sort(
      (a, b) => b.v - a.v || a.per.nombre.localeCompare(b.per.nombre, 'es'),
    );
    const quien = entrenador
      ? ['entrenador', 'entrenadores']
      : soloPortero
        ? ['portero', 'porteros']
        : ['jugador', 'jugadores'];
    const cond = textoUmbral(u, entrenador);
    const ctx = contexto(f);
    if (!filas.length)
      return `Ningún ${quien[0]} tiene ${esc(cond)}${esc(ctx)}.`;
    const MAX = 100;
    const unidad = (n) =>
      st.clave === 'min'
        ? `${n.toLocaleString('es-ES')} min`
        : plural(n, st.sing, st.plu);
    return (
      `<b>${plural(filas.length, quien[0], quien[1])}</b> con ${esc(cond)}${esc(ctx)}:<ol>` +
      filas
        .slice(0, MAX)
        .map(
          (x) => `<li>${enlace(x.per.nombre, x.per.url)} — ${unidad(x.v)}</li>`,
        )
        .join('') +
      '</ol>' +
      (filas.length > MAX
        ? `<small>… y ${filas.length - MAX} más.</small>`
        : '')
    );
  }

  function respuestaEntrenadorTemporada(f) {
    const cuenta = new Map();
    M.personas.forEach((per) => {
      if (per.clase !== 'entrenador') return;
      const n = per.partidos.filter((p) => pasaFiltros(p, f)).length;
      if (n) cuenta.set(per, n);
    });
    const ctx = contexto(f);
    if (!cuenta.size) return `No tengo registrado el entrenador${esc(ctx)}.`;
    const lista = Array.from(cuenta.entries()).sort((a, b) => b[1] - a[1]);
    if (lista.length === 1)
      return `El entrenador${esc(ctx)} fue <b>${enlace(lista[0][0].nombre, lista[0][0].url)}</b> (${plural(lista[0][1], 'partido', 'partidos')}).`;
    return (
      `Entrenadores${esc(ctx)}:<ul>` +
      lista
        .map(
          ([per, n]) =>
            `<li>${enlace(per.nombre, per.url)} — ${plural(n, 'partido', 'partidos')}</li>`,
        )
        .join('') +
      '</ul>'
    );
  }

  // CD.estadios solo trae los 22 equipos de la categoría actual (ver
  // js/data-estadios.js) — rivales de otras épocas/categorías no tienen
  // este dato, y se avisa en vez de arriesgar un dato incorrecto.
  function respuestaEstadio(club) {
    if (!club.estadio) return `No tengo el estadio de ${esc(club.nombre)}.`;
    return (
      `${enlace(club.nombre, url('estadios.html'))} juega en el <b>${esc(club.estadio.estadio)}</b>` +
      (club.estadio.ciudad ? ` (${esc(club.estadio.ciudad)}).` : '.')
    );
  }

  // Títulos oficiales (CD.palmares.nacionales) — los campeonatos
  // regionales (CD.palmares.regionales) son de la época amateur, previos
  // a la Liga nacional, y no cuentan en el cómputo oficial de la RFEF
  // (ver nota en js/data-palmares.js), así que se mencionan aparte.
  function respuestaTitulos() {
    const p = (window.CLUB_DATA && window.CLUB_DATA.palmares) || null;
    if (!p || !p.nacionales || !p.nacionales.length)
      return 'No tengo datos de palmarés.';
    const totalNac = p.nacionales.reduce((n, t) => n + t.temporadas.length, 0);
    const totalReg = (p.regionales || []).reduce(
      (n, t) => n + t.temporadas.length,
      0,
    );
    const lista = p.nacionales
      .map(
        (t) =>
          `<li>${plural(t.temporadas.length, 'título', 'títulos')} de <b>${esc(t.competicion)}</b> (${t.temporadas.map((s) => esc(nombreTemporada(s))).join(', ')})</li>`,
      )
      .join('');
    let r = `El Real Oviedo tiene <b>${plural(totalNac, 'título', 'títulos')}</b> nacionales oficiales:<ul>${lista}</ul>`;
    if (totalReg)
      r += `<small>Además, ${plural(totalReg, 'campeonato regional', 'campeonatos regionales')} de la época amateur, previos a la Liga nacional (no cuentan en el cómputo oficial).</small>`;
    r += `<br>${enlace('Ver palmarés completo', url('palmares.html'))}.`;
    return r;
  }

  // Partidos con 3 goles o más de un mismo jugador (no hay un campo
  // "hat-trick" en los datos: se detecta sumando los goles de cada
  // jugador partido a partido).
  function respuestaHatTricks(f) {
    const entradas = [];
    M.personas.forEach((per) => {
      if (per.clase !== 'jugador' || per.d.posicion === 'Portero') return;
      per.partidos
        .filter((p) => pasaFiltros(p, f) && (p.goles || 0) >= 3)
        .forEach((pp) => {
          const ip = M.partidos.find(
            (x) => x.fecha === pp.fecha && x.temporada === pp.temporada,
          );
          if (ip) entradas.push({ per, goles: pp.goles, ip });
        });
    });
    const ctx = contexto(f);
    if (!entradas.length)
      return `No tengo registrado ningún partido con 3 goles o más de un mismo jugador${esc(ctx)}.`;
    entradas.sort((a, b) => (a.ip.fecha < b.ip.fecha ? 1 : -1));
    return (
      `<b>Partidos con 3 goles o más de un mismo jugador${esc(ctx)}:</b><ul>` +
      entradas
        .map(({ per, goles, ip }) =>
          filaPartido(ip).replace(
            '<li>',
            `<li>${enlace(per.nombre, per.url)} — <b>${plural(goles, 'gol', 'goles')}</b>: `,
          ),
        )
        .join('') +
      '</ul>'
    );
  }

  function respuestaPartidos(f, it, q = '') {
    const lista = M.partidos.filter((p) => pasaFiltros(p, f));
    const ctx = contexto(f);
    if (!lista.length) return `No tengo ningún partido del Oviedo${esc(ctx)}.`;

    if (it.ultimo || it.primero) {
      const p = it.ultimo ? lista[lista.length - 1] : lista[0];
      return `${it.ultimo ? 'El último' : 'El primer'} partido${esc(ctx)} que tengo registrado:<ul>${filaPartido(p)}</ul>`;
    }
    if (it.goleada) {
      const conDif = lista.filter((p) => typeof p.golesFavor === 'number');
      const sentido = detectarSentido(q);
      // "¿Qué partidos…?", "las mayores goleadas…": varios, no solo uno.
      const cuantos =
        /\b(?:partidos|goleadas|victorias|derrotas|resultados|mayores|peores)\b/.test(
          q,
        )
          ? 5
          : 1;
      const victorias = conDif
        .filter((p) => p.golesFavor > p.golesContra)
        .sort(
          (a, b) =>
            b.golesFavor - b.golesContra - (a.golesFavor - a.golesContra) ||
            b.golesFavor - a.golesFavor,
        )
        .slice(0, cuantos);
      const derrotas = conDif
        .filter((p) => p.golesContra > p.golesFavor)
        .sort(
          (a, b) =>
            a.golesFavor - a.golesContra - (b.golesFavor - b.golesContra) ||
            b.golesContra - a.golesContra,
        )
        .slice(0, cuantos);
      const bloque = (lista1, uno, varios) =>
        `<b>${lista1.length > 1 ? varios : uno}${esc(ctx)}:</b><ul>${lista1.map(filaPartido).join('')}</ul>`;
      if (sentido === 'favor')
        return victorias.length
          ? bloque(victorias, 'Mayor victoria', 'Mayores victorias')
          : `El Oviedo no tiene ninguna victoria${esc(ctx)}.`;
      if (sentido === 'contra')
        return derrotas.length
          ? bloque(derrotas, 'Peor derrota', 'Peores derrotas')
          : `El Oviedo no tiene ninguna derrota${esc(ctx)}.`;
      let t = '';
      if (victorias.length)
        t += bloque(victorias, 'Mayor victoria', 'Mayores victorias');
      if (derrotas.length)
        t += bloque(derrotas, 'Peor derrota', 'Peores derrotas');
      return t || `No hay ni victorias ni derrotas${esc(ctx)}: todo empates.`;
    }
    if (it.quienMarco || lista.length <= 3) {
      return `Partidos${esc(ctx)}:<ul>${lista.slice(-10).map(filaPartido).join('')}</ul>`;
    }
    const b = balance(lista);
    const conMarcador = lista.filter((p) => typeof p.golesFavor === 'number');
    const media = (n) =>
      conMarcador.length
        ? (n / conMarcador.length).toLocaleString('es-ES', {
            maximumFractionDigits: 2,
          })
        : '0';
    let t;
    if (it.encajados || it.goles) {
      // Pregunta concreta por goles del equipo: eso primero.
      const encajados = !!it.encajados;
      const n = encajados ? b.gc : b.gf;
      t =
        `El Oviedo ${encajados ? 'encajó' : 'marcó'} <b>${plural(n, 'gol', 'goles')}</b> en ${plural(b.pj, 'partido', 'partidos')}${esc(ctx)}` +
        ` (${media(n)} por partido).`;
    } else {
      t = `El Oviedo ha jugado <b>${plural(b.pj, 'partido', 'partidos')}</b>${esc(ctx)}: ${textoBalance(b)}.`;
    }
    // Desglose por temporadas (con enlace a cada una) en los rangos.
    if (f.rango) {
      const porTemp = new Map();
      lista.forEach((p) => {
        if (!porTemp.has(p.temporada)) porTemp.set(p.temporada, []);
        porTemp.get(p.temporada).push(p);
      });
      const filas = [...porTemp.entries()].map(([id, l]) => {
        const bt = balance(l);
        const dato = it.encajados
          ? `${plural(bt.gc, 'gol encajado', 'goles encajados')}`
          : it.goles
            ? `${plural(bt.gf, 'gol', 'goles')}`
            : `${bt.v}V ${bt.e}E ${bt.d}D`;
        return `<li>${enlace(nombreTemporada(id), url(`partidos/temporada-${id}.html`))} — ${dato} <small>(${plural(bt.pj, 'partido', 'partidos')})</small></li>`;
      });
      t += `<br>Por temporadas:<ul>${filas.join('')}</ul>`;
      return t;
    }
    if (f.temporada && !f.rival)
      t += `<br><small>Todos los partidos: ${enlace(`temporada ${nombreTemporada(f.temporada)}`, url(`partidos/temporada-${f.temporada}.html`))}.</small>`;
    if (f.rival) {
      t += `<br>Último: <ul>${filaPartido(lista[lista.length - 1])}</ul>Historial completo: ${enlaceHistorialRival(f.rival)}.`;
    }
    return t;
  }

  // "¿Qué partido se jugó el 29/05/2021?": el partido (o partidos) de
  // ese día; si no hubo, los más cercanos antes y después.
  function respuestaFecha(f) {
    const lista = M.partidos.filter((p) => pasaFiltros(p, f));
    const dia = fechaLarga(f.fecha);
    if (lista.length)
      return `${lista.length > 1 ? 'Partidos' : 'Partido'} del Oviedo el <b>${esc(dia)}</b>:<ul>${lista.map(filaPartido).join('')}</ul>`;
    const sinFecha = { ...f, fecha: null };
    const candidatos = M.partidos.filter((p) => pasaFiltros(p, sinFecha));
    const antes = candidatos.filter((p) => p.fecha < f.fecha).pop();
    const despues = candidatos.find((p) => p.fecha > f.fecha);
    let t = `No tengo ningún partido del Oviedo${esc(contexto(f))}.`;
    const cerca = [antes, despues].filter(Boolean);
    if (cerca.length)
      t += `<br>${cerca.length > 1 ? 'Los más cercanos' : 'El más cercano'}:<ul>${cerca.map(filaPartido).join('')}</ul>`;
    return t;
  }

  const EJEMPLOS = [
    '¿Cuántos goles ha marcado Linares?',
    '¿Qué jugadores tienen más de 100 partidos?',
    '¿Cuántas veces hemos jugado contra el Sporting?',
    '¿Quién ha dado más asistencias?',
    '¿Quién es el máximo goleador contra el Lugo?',
    '¿De dónde es Borja Bastón?',
    '¿Quién era el entrenador en la 2017/18?',
    '¿Cuál fue nuestra mayor goleada?',
    '¿Cuántos goles ha encajado Aarón en casa?',
    '¿Último partido contra el Racing de Santander?',
  ];

  function ayuda() {
    ultimaFueAyuda = true;
    return (
      'No he entendido la pregunta. Puedo responder cosas como:<ul>' +
      EJEMPLOS.slice(0, 5)
        .map((e) => `<li>${esc(e)}</li>`)
        .join('') +
      '</ul><small>Pregunta por jugadores, entrenadores, rivales o temporadas (por ejemplo "2015/16").</small>'
    );
  }

  // ── MEMORIA DE LA CONVERSACIÓN ───────────────────────────────
  // El chat no es una IA: entiende cada pregunta por separado con
  // reglas. Para encadenar ("¿cuántos goles ha marcado Linares?" →
  // "¿y Toché?" → "¿y contra el Sporting?" → "¿y en 2015/16?") se
  // guardan las piezas de la última pregunta entendida y, si la nueva
  // es un seguimiento, se rellena lo que le falta con ellas.
  let ultimaPregunta = null;
  let ultimaFueAyuda = false;
  // Todas las preguntas entendidas en esta conversación, en orden (para
  // "como al principio", "lo de antes" y para volver a una pulsándola).
  let historial = [];

  // Referencias a preguntas anteriores dentro de la nueva pregunta.
  const RE_REF_PRINCIPIO =
    /\b(?:como al principio|al principio|lo del principio|lo de el principio|la primera pregunta|lo primero que (?:te )?(?:he )?pregunt[eé]|lo primero)\b/;
  const RE_REF_ANTES =
    /\b(?:la pregunta (?:de antes|anterior)|lo de antes|lo anterior|como antes|la anterior|lo que te pregunte antes)\b/;
  const RE_RELLENO_REF =
    /^(?:y |e |pero |entonces |vuelve a |volvamos a |vamos a |otra vez |volver a )+|\b(?:pero|otra vez|de nuevo)\b/g;

  const RE_TEMPORADA_TXT = /(\d{2,4})\s*[/-]\s*(\d{2,4})/;
  const RE_TEMPORADA_FRASE =
    /esta temporada|temporada actual|este ano|esta campana|este curso|temporada pasada|ano pasado|campana pasada|curso pasado/;
  const RE_COMP_FRASE =
    /en (?:la )?copa(?: del rey)?|en (?:la )?fase de ascenso|en (?:los )?play ?offs?|en segunda b|en segunda division b/;
  const RE_LOCALIDAD_FRASE =
    /en casa|en el tartiere|como local|de local|fuera de casa|como visitante|de visitante|a domicilio|\bfuera\b/;
  const RE_INICIO_SEGUIMIENTO =
    /^(?:y|e|pero|entonces|tambien|y tambien|y que tal|que tal)\b\s*/;

  // Piezas de una pregunta: qué se pregunta (texto sin nombres) y con
  // qué filtros (persona, rival, temporada, competición, casa/fuera).
  function piezasDe(pregunta) {
    const fecha = detectarFecha(pregunta);
    const fechaTxt = fecha ? fecha.texto : null;
    const preguntaSinFecha = fechaTxt
      ? minusculasSinTildes(pregunta).replace(fechaTxt, ' ')
      : pregunta;
    const q = norm(pregunta);
    const nombre = q.match(RE_CUANTOS_NOMBRE);
    const ents = detectarEntidades(q);
    const rangoTxt = fechaTxt
      ? null
      : (minusculasSinTildes(pregunta).match(RE_RANGO_TXT) || [])[0] || null;
    const tempTxt =
      rangoTxt ||
      (fechaTxt ? null : (preguntaSinFecha.match(RE_TEMPORADA_TXT) || [])[0]) ||
      (q.match(RE_TEMPORADA_FRASE) || [])[0] ||
      null;
    const compTxt = (q.match(RE_COMP_FRASE) || [])[0] || null;
    const locTxt = (q.match(RE_LOCALIDAD_FRASE) || [])[0] || null;
    let resto = ` ${q} `;
    [
      ents.aliasPersona,
      ents.aliasRival,
      compTxt,
      locTxt,
      rangoTxt && norm(rangoTxt),
      fechaTxt && norm(fechaTxt),
    ]
      .filter(Boolean)
      .forEach((t) => {
        resto = resto.replace(` ${t} `, ' ');
      });
    resto = resto
      .replace(/\b(?:19|20)?\d{2} (?:19|20)?\d{2}\b/g, ' ')
      .replace(RE_TEMPORADA_FRASE, ' ')
      .replace(
        /\b(?:contra|ante|frente a|vs|versus)(?: el| la| los)?\s*$/g,
        ' ',
      )
      .replace(
        /\s+(?:de|del|al|a|en|el|la|contra el|contra la|contra)\s*$/g,
        ' ',
      )
      .replace(RE_INICIO_SEGUIMIENTO, '')
      .replace(/\s+/g, ' ')
      .trim();
    return {
      q,
      nombrePrefijo: nombre
        ? q.slice(0, q.length - nombre[2].length).trim()
        : null,
      persona: ents.aliasPersona,
      rival: ents.aliasRival,
      temporada: tempTxt,
      fecha: fechaTxt,
      comp: compTxt,
      localidad: locTxt,
      sentido: detectarSentido(q), // 'favor' | 'contra' | null (goleadas)
      pregunta: resto, // lo que se pregunta, sin nombres ni filtros
      intenciones: Object.keys(detectarIntenciones(q)).length > 0,
    };
  }

  function esSeguimiento(p) {
    if (!ultimaPregunta) return false;
    if (RE_INICIO_SEGUIMIENTO.test(p.q)) return true;
    // Pregunta corta sin nada que preguntar ("Toché", "en 2015/16",
    // "contra el Sporting"): se entiende como continuación.
    return !p.intenciones && !p.nombrePrefijo && p.q.split(' ').length <= 5;
  }

  // Devuelve la pregunta completa a responder (texto) y una descripción
  // legible de lo que se ha entendido, o null si no es un seguimiento.
  function combinarConAnterior(pregunta) {
    const actual = piezasDe(pregunta);
    if (!esSeguimiento(actual)) return null;
    const prev = ultimaPregunta;

    // "¿Cuántos jugadores se llaman Carlos?" → "¿Y José?"
    if (prev.nombrePrefijo && !actual.intenciones) {
      const nuevo = actual.q.replace(RE_INICIO_SEGUIMIENTO, '').trim();
      if (!nuevo) return null;
      const original = pregunta
        .replace(/[¿?¡!]/g, ' ')
        .trim()
        .replace(/^(?:y|e|pero|entonces|también|tambien)\s+/i, '');
      return { texto: `${prev.nombrePrefijo} ${original}`, entendido: null };
    }

    // "Jugadores con más de 100 partidos" → "¿y con más de 150?" / "¿y
    // menos de 10?": se cambia solo la cifra (y el sentido) de la
    // condición anterior; el resto de la pregunta nueva se añade como
    // filtro ("¿y con más de 50 en Segunda B?").
    const umbralPrev = detectarUmbral(prev.texto);
    if (umbralPrev && !detectarUmbral(pregunta)) {
      const t = minusculasSinTildes(pregunta)
        .replace(/[¿?¡!]/g, ' ')
        .replace(/\s+/g, ' ');
      const m = t.match(RE_SOLO_CIFRA);
      if (m) {
        const restoNuevo = t
          .replace(m[0], ' ')
          .replace(/^\s*(?:y|e|pero|entonces|tambien)\b/, ' ')
          .replace(/\b(?:con|y)\s*$/, ' ')
          .replace(/^\s*con\b/, ' ')
          .replace(/\s+/g, ' ')
          .trim();
        const base = minusculasSinTildes(prev.texto)
          .replace(/\s+/g, ' ')
          .replace(umbralPrev.texto, `${m[1]} ${m[2]} ${umbralPrev.stat.plu}`);
        return {
          texto: restoNuevo ? `${base} ${restoNuevo}` : base,
          combinado: true,
        };
      }
    }

    let qQuePregunta = actual.intenciones ? actual.pregunta : prev.pregunta;
    // Si no hay nada nuevo que preguntar ni ningún filtro, no hay con
    // qué continuar.
    if (
      !actual.intenciones &&
      !actual.persona &&
      !actual.rival &&
      !actual.temporada &&
      !actual.fecha &&
      !actual.comp &&
      !actual.localidad &&
      !actual.sentido
    )
      return null;
    // "Del Oviedo al Sporting" / "¿y del Sporting al Oviedo?" tras una
    // pregunta de goleadas: se cambia solo quién golea a quién. Se quita
    // el sentido que tuviera la pregunta anterior y se pone el nuevo.
    let sentidoTxt = '';
    if (actual.sentido && !actual.intenciones) {
      qQuePregunta = ` ${qQuePregunta} `
        .replace(
          /\b(?:mayor(?:es)?|peor(?:es)?) (?:victoria|derrota)s?\b/g,
          'mayor goleada',
        )
        .replace(
          /\b(?:del|de el|el|al|contra el|a favor del|en contra del) oviedo\b/g,
          ' ',
        )
        .replace(/\bnuestr[ao]s?\b/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
      sentidoTxt =
        actual.sentido === 'favor'
          ? 'a favor del oviedo'
          : 'en contra del oviedo';
    }
    const persona = actual.persona || prev.persona;
    const rival = actual.rival || prev.rival;
    // Una fecha nueva sustituye a la temporada anterior, y al revés.
    const fecha = actual.fecha || (actual.temporada ? null : prev.fecha);
    const temporada = fecha ? null : actual.temporada || prev.temporada;
    const comp = actual.comp || prev.comp;
    const localidad = actual.localidad || prev.localidad;
    const texto = [
      qQuePregunta,
      sentidoTxt,
      persona ? `de ${persona}` : '',
      rival ? `contra el ${rival}` : '',
      comp || '',
      localidad || '',
      fecha ? `el ${fecha}` : '',
      // Un rango ("desde 2010 a 2020") ya trae su preposición.
      temporada
        ? /^(?:desde|entre|de |del|a partir|hasta)/.test(temporada)
          ? temporada
          : `en ${temporada}`
        : '',
    ]
      .filter(Boolean)
      .join(' ');
    return { texto, combinado: true };
  }

  function responder(pregunta) {
    let aResponder = pregunta;
    let combinado = false;

    // "como al principio" / "lo de antes" (+ quizá algo nuevo): se toma
    // esa pregunta como base en vez de la última.
    const qRef = norm(pregunta);
    const refPrincipio = RE_REF_PRINCIPIO.test(qRef);
    const refAntes = !refPrincipio && RE_REF_ANTES.test(qRef);
    if (refPrincipio || refAntes) {
      const base = refPrincipio
        ? historial[0]
        : historial[historial.length - 2] || historial[0];
      if (!base)
        return 'Todavía no hay preguntas anteriores en esta conversación a las que volver.';
      const resto = qRef
        .replace(refPrincipio ? RE_REF_PRINCIPIO : RE_REF_ANTES, ' ')
        .replace(RE_RELLENO_REF, ' ')
        .replace(/\s+/g, ' ')
        .trim();
      ultimaPregunta = base;
      if (!resto) {
        // Solo "vuelve a lo de antes": se repite aquella pregunta.
        aResponder = base.texto;
      } else {
        const comb = combinarConAnterior(`y ${resto}`);
        aResponder = comb ? comb.texto : base.texto;
      }
      ultimaFueAyuda = false;
      const html = responderTexto(aResponder);
      if (!ultimaFueAyuda) recordarPregunta(aResponder, pregunta);
      return (
        `<small class="sc-asis-contexto">Volviendo a «${esc(base.original)}»</small><br>` +
        html
      );
    }

    const seguimiento = combinarConAnterior(pregunta);
    if (seguimiento) {
      aResponder = seguimiento.texto;
      combinado = !!seguimiento.combinado;
    }
    ultimaFueAyuda = false;
    let html = responderTexto(aResponder);
    // Si la combinación no ha servido, se prueba la pregunta tal cual.
    if (combinado && ultimaFueAyuda) {
      ultimaFueAyuda = false;
      html = responderTexto(pregunta);
      aResponder = pregunta;
    }
    // Se recuerda solo lo que se ha entendido.
    if (!ultimaFueAyuda) recordarPregunta(aResponder, pregunta);
    return html;
  }

  // Guarda una pregunta entendida como contexto actual y en el historial.
  function recordarPregunta(texto, original) {
    ultimaPregunta = {
      ...piezasDe(texto),
      texto, // pregunta completa (ya combinada) que se respondió
      original: original || texto, // como la escribió el usuario
    };
    historial.push(ultimaPregunta);
  }

  // Vuelve al contexto de una pregunta anterior (al pulsarla).
  function volverA(indice) {
    const ctx = historial[indice];
    if (!ctx) return;
    ultimaPregunta = ctx;
    historial.push(ctx);
    anadirMensaje(
      `<small class="sc-asis-contexto">Volvemos a «${esc(ctx.original)}». Sigue preguntando desde ahí, por ejemplo «¿y en casa?» o «¿y otro jugador?».</small>`,
      'bot',
    );
  }

  function responderTexto(pregunta) {
    const q = norm(pregunta);
    if (!q) return ayuda();
    const it = detectarIntenciones(q);

    // Recuento por nombre: va antes de detectar personas, porque si no
    // "Carlos" se toma como "¿a qué Carlos te refieres?".
    const porNombre = respuestaCuantosConNombre(q, pregunta);
    if (porNombre) return porNombre;

    const ents = detectarEntidades(q);

    if (ents.dudas.length) {
      const d = ents.dudas[0];
      const opciones = d.ents.slice(0, 8).map((e) => {
        if (e.tipo === 'rival')
          return { texto: e.ref.nombre, por: e.ref.nombre };
        const completo = e.ref.d.nombreCompleto || e.ref.nombre;
        const texto =
          (completo !== e.ref.nombre
            ? `${e.ref.nombre} (${completo})`
            : completo) + (e.tipo === 'entrenador' ? ' · entrenador' : '');
        return { texto, por: completo };
      });
      return (
        `"${esc(d.alias)}" puede ser varios. ¿Cuál de estos?<ul>` +
        opciones
          .map(
            (o) =>
              `<li><button type="button" class="sc-asis-sugerencia" data-sustituir="${esc(d.alias)}" data-por="${esc(o.por)}">${esc(o.texto)}</button></li>`,
          )
          .join('') +
        '</ul>' +
        (d.ents.length > 8
          ? '<small>Hay más; escribe también el apellido.</small>'
          : '')
      );
    }

    // Una fecha concreta ("29/05/2021") se saca antes de todo lo demás,
    // para que sus números no se tomen por temporadas ni por cifras.
    const fecha = detectarFecha(pregunta);
    if (fecha && fecha.invalida)
      return `La fecha «${esc(fecha.texto)}» no existe. Escríbela como día/mes/año, por ejemplo 29/05/2021.`;
    const sinFecha = fecha
      ? minusculasSinTildes(pregunta).replace(fecha.texto, ' ')
      : pregunta;

    // "Más de 100 partidos", "entre 10 y 20 goles": se quita de la
    // pregunta antes de buscar temporadas, para que esos números no se
    // tomen por años.
    const umbral = detectarUmbral(sinFecha);
    const sinUmbral = umbral
      ? minusculasSinTildes(sinFecha)
          .replace(/\s+/g, ' ')
          .replace(umbral.texto, ' ')
      : sinFecha;
    const rango = fecha ? null : detectarRango(sinUmbral);
    if (rango && rango.noExiste)
      return `No tengo datos de esas temporadas (${esc(rango.noExiste)}).`;
    const temp = fecha
      ? null
      : rango
        ? rango.unica
        : detectarTemporada(q, sinUmbral);
    if (temp && temp.noExiste)
      return `No tengo datos de la temporada ${esc(temp.noExiste)}.`;
    const f = {
      rival: ents.rivales[0] || null,
      temporada: temp,
      fecha: fecha ? fecha.iso : null,
      rango: rango && !rango.unica ? rango : null,
      comp: detectarCompeticion(q),
      localidad: detectarLocalidad(q),
    };

    const persona = ents.personas[0];
    if (f.fecha && !persona) return respuestaFecha(f);
    if (umbral && umbral.stat && !persona) return respuestaUmbral(umbral, f, q);
    if (persona) {
      const per = persona.ref;
      if (it.dorsal) return respuestaDorsal(per);
      const personal =
        it.nacionalidad ||
        it.nacimiento ||
        it.altura ||
        it.posicion ||
        it.apodo ||
        it.nombreCompleto;
      const numerica =
        it.goles ||
        it.encajados ||
        it.asistencias ||
        it.tarjetas ||
        it.minutos ||
        it.partidos ||
        it.temporadas;
      if (personal && !numerica) return respuestaPersonal(per, it);
      if (per.clase === 'entrenador') return respuestaEntrenador(per, it, f);
      const r = respuestaJugador(per, it, f);
      return personal ? respuestaPersonal(per, it) + '<br>' + r : r;
    }

    if (it.estadio && f.rival) return respuestaEstadio(f.rival);
    if (it.titulos) return respuestaTitulos();
    if (it.hatTrick) return respuestaHatTricks(f);
    const top = detectarTop(q);
    if (it.tarjetasRanking) {
      const tipoTarjeta = /roja|expuls/.test(q) ? 'rojas' : 'amarillas';
      return respuestaRanking(f, tipoTarjeta, false, top);
    }
    if (it.portero && it.encajados)
      return respuestaRanking(f, 'encajados', it.menos, top);
    if (it.portero && it.masPartidos)
      return respuestaRanking(f, 'partidosPortero', false, top);
    if (it.entrenador && it.masVictorias)
      return respuestaRanking(f, 'victoriasEntrenador', false, top);
    if (it.entrenador && it.masPartidos)
      return respuestaRanking(f, 'partidosEntrenador', false, top);
    if (it.temporadas && it.masPartidos)
      return respuestaRanking(f, 'temporadas', false, top);
    if (it.masAsistencias)
      return respuestaRanking(f, 'asistencias', false, top);
    if (it.masMinutos) return respuestaRanking(f, 'minutos', false, top);
    if (it.goleador && !it.goleada)
      return respuestaRanking(f, 'goles', false, top);
    if (it.masPartidos) return respuestaRanking(f, 'partidos', false, top);
    // "Jugadores de la 2006/07", "plantilla de la temporada pasada",
    // "¿qué jugadores jugaron contra el Sporting?": quién jugó, con sus
    // partidos.
    if (
      (f.temporada || f.rango || f.rival) &&
      /\bplantilla\b|\bjugadores\b|quienes jugaron|quien jugo/.test(q) &&
      !it.entrenador &&
      !it.goles &&
      !it.asistencias &&
      !it.tarjetas &&
      !it.encajados
    )
      return respuestaPlantilla(f);
    if (it.entrenador && (f.temporada || f.rango || f.rival))
      return respuestaEntrenadorTemporada(f);
    if (
      f.rival ||
      f.temporada ||
      f.rango ||
      it.goleada ||
      it.ultimo ||
      it.primero ||
      /oviedo|hemos|nuestr/.test(q)
    ) {
      if (
        it.partidos ||
        it.balance ||
        it.goleada ||
        it.ultimo ||
        it.primero ||
        it.quienMarco ||
        it.goles ||
        it.encajados ||
        f.rival ||
        f.temporada ||
        f.rango
      )
        return respuestaPartidos(f, it, q);
    }
    return ayuda();
  }

  // ── INTERFAZ ─────────────────────────────────────────────────

  let panel;
  let mensajes;
  let entrada;
  let estado = 'sin-cargar'; // 'cargando' | 'listo' | 'error'

  // ── CONVERSACIÓN GUARDADA ──────────────────────────────────
  // Toda la conversación (mensajes + memoria de la última pregunta) se
  // guarda en sessionStorage mientras el chat está abierto: si se pulsa
  // un enlace de una respuesta o se cambia de página, el chat se vuelve
  // a abrir solo, con todo lo hablado, y sigue entendiendo los "¿y…?".
  // Al cerrarlo (X, Escape o el botón flotante) se borra y la próxima
  // vez empieza una conversación nueva. sessionStorage dura lo que la
  // pestaña: al cerrar el navegador también se olvida.
  const CLAVE_CONVERSACION = 'scAsistenteConversacion';
  let conversacion = []; // [{ html, quien }]

  function guardarConversacion(abierto) {
    try {
      sessionStorage.setItem(
        CLAVE_CONVERSACION,
        JSON.stringify({
          abierto,
          mensajes: conversacion,
          ultimaPregunta,
          historial,
        }),
      );
    } catch (e) {
      /* sin almacenamiento (modo privado, etc.): se sigue sin guardar */
    }
  }

  function leerConversacion() {
    try {
      const datos = JSON.parse(
        sessionStorage.getItem(CLAVE_CONVERSACION) || 'null',
      );
      return datos && Array.isArray(datos.mensajes) ? datos : null;
    } catch (e) {
      return null;
    }
  }

  function borrarConversacion() {
    conversacion = [];
    ultimaPregunta = null;
    historial = [];
    if (mensajes) mensajes.innerHTML = '';
    try {
      sessionStorage.removeItem(CLAVE_CONVERSACION);
    } catch (e) {
      /* nada que borrar */
    }
  }

  function anadirMensaje(html, quien, recordar = true, ctx = null) {
    if (recordar) {
      conversacion.push(ctx === null ? { html, quien } : { html, quien, ctx });
      guardarConversacion(true);
    }
    const div = document.createElement('div');
    div.className = `sc-asis-msg sc-asis-msg--${quien}`;
    div.innerHTML = html;
    // Pregunta del usuario que se entendió: se puede pulsar para volver
    // a ella y seguir preguntando desde ese punto.
    if (quien === 'usuario' && ctx !== null) {
      div.classList.add('sc-asis-msg--volver');
      div.dataset.ctx = ctx;
      div.setAttribute('role', 'button');
      div.setAttribute('tabindex', '0');
      div.title = 'Volver a esta pregunta';
    }
    mensajes.appendChild(div);
    mensajes.scrollTop = mensajes.scrollHeight;
    div.querySelectorAll('a[data-verificar]').forEach((a) => {
      fetch(a.href, { method: 'HEAD' })
        .then((r) => {
          if (!r.ok) a.replaceWith(document.createTextNode(a.textContent));
        })
        .catch(() => {});
    });
    return div;
  }

  function preguntar(texto) {
    const t = texto.trim();
    if (!t || estado !== 'listo') return;
    let html;
    const antes = historial.length;
    try {
      html = responder(t);
    } catch (e) {
      console.error(e);
      html =
        'Vaya, algo ha fallado al buscar la respuesta. Prueba a preguntarlo de otra forma.';
    }
    // Si se entendió, la burbuja de la pregunta queda enlazada a su
    // contexto (posición en el historial) para poder volver a ella.
    const ctx = historial.length > antes ? historial.length - 1 : null;
    anadirMensaje(esc(t), 'usuario', true, ctx);
    anadirMensaje(html, 'bot'); // guarda también la memoria actualizada
  }

  function chips(lista) {
    return (
      '<div class="sc-asis-chips">' +
      lista
        .map(
          (e) =>
            `<button type="button" class="sc-asis-sugerencia" data-preguntar="${esc(e)}">${esc(e)}</button>`,
        )
        .join('') +
      '</div>'
    );
  }

  async function prepararDatos() {
    if (estado === 'listo' || estado === 'cargando') return;
    estado = 'cargando';
    entrada.disabled = true;
    const aviso = anadirMensaje(
      '<i class="fas fa-spinner fa-spin"></i> Cargando los datos del Oviedo…',
      'bot',
      false,
    );
    try {
      await cargarDatos();
      M = construirModelo();
      estado = 'listo';
      actualizarPrimeraTemporada();
      aviso.remove();
      // Conversación de otra página de la web: se recupera tal cual.
      const guardada = leerConversacion();
      if (guardada && guardada.mensajes.length) {
        ultimaPregunta = guardada.ultimaPregunta || null;
        historial = Array.isArray(guardada.historial) ? guardada.historial : [];
        guardada.mensajes.forEach((m) =>
          anadirMensaje(m.html, m.quien, true, m.ctx),
        );
      } else
        anadirMensaje(
          '¡Hola, carbayón! Pregúntame por jugadores, entrenadores, rivales o temporadas. Por ejemplo:' +
            chips(EJEMPLOS.slice(0, 4)),
          'bot',
        );
      entrada.disabled = false;
      entrada.focus();
    } catch (e) {
      console.error(e);
      estado = 'error';
      aviso.innerHTML =
        'No he podido cargar los datos. Revisa la conexión y vuelve a abrir el chat.';
    }
  }

  function abrir() {
    crearInterfaz();
    panel.classList.add('sc-asis-panel--abierto');
    document
      .getElementById('scAsistenteBoton')
      .setAttribute('aria-expanded', 'true');
    if (estado === 'error') estado = 'sin-cargar';
    marcarConversacionPendiente(false);
    prepararDatos();
    if (estado === 'listo') {
      // Reabierto después de cerrarlo: conversación nueva.
      if (!conversacion.length)
        anadirMensaje(
          '¡Hola, carbayón! Pregúntame por jugadores, entrenadores, rivales o temporadas. Por ejemplo:' +
            chips(EJEMPLOS.slice(0, 4)),
          'bot',
        );
      guardarConversacion(true);
      entrada.focus();
    }
  }

  function cerrar() {
    if (!panel) return;
    // Cerrar el chat termina la conversación (y su memoria).
    cerrarGuia();
    borrarConversacion();
    panel.classList.remove('sc-asis-panel--abierto');
    document
      .getElementById('scAsistenteBoton')
      .setAttribute('aria-expanded', 'false');
  }

  // ── GUÍA DE USO (botón "?") ─────────────────────────────────
  function ejemploGuia(texto) {
    return `<button type="button" class="sc-asis-guia-ej" data-preguntar="${esc(texto)}">${esc(texto)}</button>`;
  }

  // Primera temporada con datos (p. ej. "2009/10"). Se calcula de los
  // datos, así que al meter temporadas más antiguas se actualiza sola
  // en la cabecera, la guía y las respuestas.
  function primeraTemporada() {
    let ids = M && M.idsTemporada;
    if (!ids || !ids.length) {
      const CD = window.CLUB_DATA || {};
      ids = Object.keys(CD.temporadas || {});
      if (!ids.length && Array.isArray(CD.temporadasDisponibles))
        ids = CD.temporadasDisponibles.map((t) => t.id).filter(Boolean);
      ids = ids.slice().sort();
    }
    return ids.length ? nombreTemporada(ids[0]) : '…';
  }

  function actualizarPrimeraTemporada() {
    if (!panel) return;
    const txt = primeraTemporada();
    panel.querySelectorAll('.sc-asis-desde').forEach((el) => {
      el.textContent = txt;
    });
  }

  function htmlGuia() {
    return `
      <div class="sc-asis-guia" id="scAsistenteGuia" role="dialog" aria-modal="true" aria-labelledby="scAsistenteGuiaTitulo" hidden>
        <div class="sc-asis-guia-tarjeta">
          <div class="sc-asis-guia-cab">
            <b id="scAsistenteGuiaTitulo"><i class="fas fa-circle-question"></i> Cómo usar el chat</b>
            <button type="button" class="sc-asis-guia-cerrar" aria-label="Cerrar la guía"><i class="fas fa-times"></i></button>
          </div>
          <div class="sc-asis-guia-cuerpo">
            <p>Respondo con los datos de esta web (partidos del Oviedo <b>de <span class="sc-asis-desde">${esc(primeraTemporada())}</span> a hoy</b>). No soy una IA: entiendo preguntas cortas sobre jugadores, entrenadores, rivales y temporadas. Pulsa cualquier ejemplo para probarlo.</p>

            <h4><i class="fas fa-user"></i> Jugadores y entrenadores</h4>
            <ul>
              <li>${ejemploGuia('¿Cuántos goles ha marcado Linares?')}</li>
              <li>${ejemploGuia('¿Cuántos partidos ha jugado Toché?')}</li>
              <li>${ejemploGuia('¿De dónde es Borja Bastón?')}</li>
              <li>${ejemploGuia('¿Cuántos goles ha encajado Aarón en casa?')}</li>
              <li>${ejemploGuia('¿Cuántos jugadores se llaman Carlos?')}</li>
            </ul>
            <p class="sc-asis-guia-nota">También: asistencias, tarjetas, minutos, temporadas, edad, altura, posición, apodo o nombre completo.</p>

            <h4><i class="fas fa-shield-halved"></i> Rivales, temporadas y rankings</h4>
            <ul>
              <li>${ejemploGuia('¿Cuántas veces hemos jugado contra el Sporting?')}</li>
              <li>${ejemploGuia('¿Último partido contra el Racing de Santander?')}</li>
              <li>${ejemploGuia('¿Quién era el entrenador en la 2017/18?')}</li>
              <li>${ejemploGuia('¿Quién es el máximo goleador contra el Lugo?')}</li>
              <li>${ejemploGuia('¿Cuál fue nuestra mayor goleada?')}</li>
              <li>${ejemploGuia('¿Cuántos goles ha encajado el Oviedo desde 2010 a 2020?')}</li>
            </ul>

            <h4><i class="fas fa-filter"></i> Filtros que puedes añadir</h4>
            <ul class="sc-asis-guia-lista">
              <li><b>Rival:</b> «contra el Sporting», «al Lugo»</li>
              <li><b>Temporada:</b> «en 2015/16», «esta temporada», «la temporada pasada»</li>
              <li><b>Varias temporadas:</b> «desde 2010 a 2020», «entre 2012 y 2015», «de la 2013/14 a la 2016/17», «desde 2016», «hasta 2014»</li>
              <li><b>Competición:</b> «en Copa», «en Segunda B», «en fase de ascenso»</li>
              <li><b>Campo:</b> «en casa», «fuera de casa»</li>
            </ul>

            <h4><i class="fas fa-comments"></i> Seguir la conversación</h4>
            <ul class="sc-asis-guia-lista">
              <li>Empieza por <b>«¿Y…?»</b> para cambiar solo una cosa de la pregunta anterior: «¿Y Toché?», «¿y contra el Sporting?», «¿y en 2017/18?», «¿y en casa?».</li>
              <li><b>Pulsa una de tus preguntas</b> anteriores para volver a ella y seguir desde ahí.</li>
              <li>O dímelo: <b>«como al principio»</b> (la primera pregunta) o <b>«lo de antes»</b> (la anterior). Puedes añadir algo: «como al principio pero contra el Sporting».</li>
              <li>Si un nombre puede ser de varios, te pregunto cuál y lo eliges pulsando.</li>
            </ul>

            <h4><i class="fas fa-circle-info"></i> Bueno saber</h4>
            <ul class="sc-asis-guia-lista">
              <li>Los nombres en <b>negrita</b> y los partidos llevan a su ficha o a su página.</li>
              <li>La conversación se mantiene aunque cambies de página. <b>Al cerrar el chat se borra</b> y la próxima empieza de cero.</li>
              <li>En los porteros, «goles» son los <b>encajados</b>.</li>
              <li>Si no entiendo algo, pruébalo más corto o con el nombre completo.</li>
            </ul>
          </div>
        </div>
      </div>`;
  }

  let focoAntesGuia = null;
  function abrirGuia() {
    const g = panel.querySelector('.sc-asis-guia');
    focoAntesGuia = document.activeElement;
    g.hidden = false;
    panel.querySelector('.sc-asis-ayuda').setAttribute('aria-expanded', 'true');
    g.querySelector('.sc-asis-guia-cerrar').focus();
  }
  function cerrarGuia() {
    const g = panel && panel.querySelector('.sc-asis-guia');
    if (!g || g.hidden) return;
    g.hidden = true;
    panel
      .querySelector('.sc-asis-ayuda')
      .setAttribute('aria-expanded', 'false');
    if (focoAntesGuia && focoAntesGuia.focus) focoAntesGuia.focus();
  }

  function crearInterfaz() {
    if (panel) return;
    panel = document.createElement('section');
    panel.className = 'sc-asis-panel';
    panel.id = 'scAsistentePanel';
    panel.setAttribute('aria-label', 'Pregúntale al Carbayón');
    panel.innerHTML = `
      <header class="sc-asis-cabecera">
        <img src="${esc(url('img/escudos/realoviedo-2019-actualidad.webp'))}" alt="" />
        <div>
          <b>Pregúntale al Carbayón</b>
          <small>Datos de la web, de <span class="sc-asis-desde">${esc(primeraTemporada())}</span> a hoy</small>
        </div>
        <button type="button" class="sc-asis-ayuda" aria-label="Cómo usar el chat" title="Cómo usar el chat" aria-haspopup="dialog" aria-controls="scAsistenteGuia"><i class="fas fa-question"></i></button>
        <button type="button" class="sc-asis-cerrar" aria-label="Cerrar"><i class="fas fa-times"></i></button>
      </header>
      ${htmlGuia()}
      <div class="sc-asis-mensajes" aria-live="polite"></div>
      <form class="sc-asis-form">
        <input type="text" placeholder="Escribe tu pregunta…" aria-label="Tu pregunta" autocomplete="off" />
        <button type="submit" aria-label="Enviar"><i class="fas fa-paper-plane"></i></button>
      </form>`;
    document.body.appendChild(panel);
    mensajes = panel.querySelector('.sc-asis-mensajes');
    entrada = panel.querySelector('input');

    panel.querySelector('.sc-asis-cerrar').addEventListener('click', cerrar);

    // Guía de uso (botón "?"): ventana dentro del chat.
    const guia = panel.querySelector('.sc-asis-guia');
    const botonAyuda = panel.querySelector('.sc-asis-ayuda');
    botonAyuda.addEventListener('click', () =>
      guia.hidden ? abrirGuia() : cerrarGuia(),
    );
    guia.addEventListener('click', (e) => {
      // Pulsar fuera de la tarjeta, o su X, la cierra.
      if (e.target === guia || e.target.closest('.sc-asis-guia-cerrar')) {
        cerrarGuia();
        return;
      }
      // Los ejemplos se pueden pulsar para preguntarlos directamente.
      const ej = e.target.closest('[data-preguntar]');
      if (ej) {
        cerrarGuia();
        preguntar(ej.dataset.preguntar);
      }
    });
    panel.querySelector('form').addEventListener('submit', (e) => {
      e.preventDefault();
      const t = entrada.value;
      entrada.value = '';
      preguntar(t);
    });
    // Al pulsar un enlace de una respuesta (ficha, partido, historial):
    // se va a esa página con el chat CERRADO —si no, en el móvil el chat
    // la taparía al reabrirse y parecería que el enlace no hace nada—,
    // pero la conversación queda guardada: al volver a abrir el chat en
    // la página nueva sigue donde estaba.
    mensajes.addEventListener(
      'click',
      (e) => {
        const a = e.target.closest('a[href]');
        if (a && !a.target && !e.ctrlKey && !e.metaKey && !e.shiftKey)
          guardarConversacion(false);
      },
      true,
    );
    mensajes.addEventListener('click', (e) => {
      const volver = e.target.closest('.sc-asis-msg--volver');
      if (volver && !e.target.closest('a')) {
        volverA(Number(volver.dataset.ctx));
        return;
      }
      const b = e.target.closest('.sc-asis-sugerencia');
      if (!b) return;
      if (b.dataset.preguntar) {
        preguntar(b.dataset.preguntar);
      } else if (b.dataset.sustituir) {
        // Rehace la última pregunta cambiando el nombre ambiguo por el elegido.
        const ultimas = mensajes.querySelectorAll('.sc-asis-msg--usuario');
        const ultima = ultimas.length
          ? ultimas[ultimas.length - 1].textContent
          : '';
        const re = new RegExp(
          b.dataset.sustituir.split(' ').join('[^a-záéíóúüñ0-9]+'),
          'i',
        );
        const nueva = re.test(norm(ultima))
          ? norm(ultima).replace(re, b.dataset.por)
          : `${ultima} ${b.dataset.por}`;
        preguntar(nueva);
      }
    });
    mensajes.addEventListener('keydown', (e) => {
      const volver =
        e.target.closest && e.target.closest('.sc-asis-msg--volver');
      if (volver && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        volverA(Number(volver.dataset.ctx));
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      // Con la guía abierta, Escape cierra solo la guía.
      const g = panel && panel.querySelector('.sc-asis-guia');
      if (g && !g.hidden) cerrarGuia();
      else cerrar();
    });
  }

  function crearBoton() {
    if (document.getElementById('scAsistenteBoton')) return;
    const b = document.createElement('button');
    b.type = 'button';
    b.id = 'scAsistenteBoton';
    b.className = 'sc-asis-boton';
    b.setAttribute('aria-controls', 'scAsistentePanel');
    b.setAttribute('aria-expanded', 'false');
    b.innerHTML =
      '<i class="fas fa-comments"></i><span>Pregúntale al Carbayón</span>';
    b.addEventListener('click', () => {
      if (panel && panel.classList.contains('sc-asis-panel--abierto')) cerrar();
      else abrir();
    });
    document.body.appendChild(b);
  }

  window.SCAsistente = {
    abrir,
    cerrar,
    responder: (p) => {
      if (!M && window.SCIndice) M = construirModelo();
      return M ? responder(p) : null;
    },
  };

  function iniciar() {
    crearBoton();
    // Si en la página anterior el chat estaba abierto, se reabre con la
    // conversación guardada.
    const guardada = leerConversacion();
    if (guardada && guardada.abierto) abrir();
    else if (guardada && guardada.mensajes.length)
      marcarConversacionPendiente(true);
  }

  // Punto dorado en el botón flotante: hay una conversación guardada
  // (se llegó a esta página desde un enlace del chat).
  function marcarConversacionPendiente(si) {
    const b = document.getElementById('scAsistenteBoton');
    if (!b) return;
    b.classList.toggle('sc-asis-boton--pendiente', si);
    b.title = si ? 'Seguir la conversación' : '';
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', iniciar);
  } else {
    iniciar();
  }
})();
