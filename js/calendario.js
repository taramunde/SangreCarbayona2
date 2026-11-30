/* =====================================================
   js/calendario.js
   Depende de: js/clasificacion.js (debe cargarse antes)
   Funciona en: calendario.html  →  renderiza jornadas completas
                index.html       →  renderiza widget "próximo partido"
   ===================================================== */

(function () {
  // ── Constantes ──────────────────────────────────────
  const OVIEDO = 'Real Oviedo';
  const POR_JORNADA = 11; // MODIFICADO: 22 equipos = 11 partidos por jornada

  // ── Partidos de Copa del Rey / otras eliminatorias ───
  // A diferencia de "enfrentamientos" (liga), estos se anuncian de uno en
  // uno cuando se sabe el día del sorteo, así que la fecha (y hora, en
  // cuanto se conozca) se pone aquí directamente a mano.
  //
  // Prórroga y penaltis (mismo criterio que los partidos de las fichas):
  //   - goles1/goles2: el marcador FINAL, contando la prórroga si la hubo
  //     (los goles de la tanda de penaltis NO van aquí).
  //   - prorroga: true si se jugó la prórroga (sale la etiqueta "pró.").
  //   - penaltis1/penaltis2: la tanda de penaltis, si la hubo (equipo1 y
  //     equipo2, en el mismo orden). Si no hubo penaltis, déjalos en null.
  //     Con penaltis, el partido cuenta como victoria o derrota según quién
  //     gane la tanda, no como empate.
  //   Ejemplo: 1-1 tras la prórroga y 3-4 en los penaltis para el Oviedo:
  //     goles1: 1, goles2: 1, prorroga: true, penaltis1: 3, penaltis2: 4,
  const partidosEspeciales = [
    {
      competicion: 'Copa del Rey',
      ronda: 'Primera Ronda',
      equipo1: 'C.D. Numancia',
      equipo2: 'Real Oviedo',
      fecha: '2026-10-29',
      hora: '18:00',
      aproximada: false,
      goles1: 3,
      goles2: 3,
      prorroga: true,
      penaltis1: 4,
      penaltis2: 2,
    },
  ];

  function getPartidosEspeciales() {
    return partidosEspeciales
      .map((p) => ({
        ...p,
        jugado: p.goles1 !== null && p.goles2 !== null,
      }))
      .filter((p) => p.equipo1 === OVIEDO || p.equipo2 === OVIEDO);
  }

  // Los botones de filtro son fijos en el HTML (no se recrean al volver a
  // renderizar el calendario, p.ej. al cambiar de idioma), así que el
  // listener solo debe engancharse una vez o se acumulan y un solo clic
  // acaba disparando el filtro varias veces.
  let filtrosListenerActivo = false;

  // ── Utilidades ──────────────────────────────────────
  // Rivales de Copa (u otras eliminatorias) que no juegan en la misma
  // categoría, así que no están en la lista "equipos" de la liga actual.
  const escudosExtra = {
    'C.D. Numancia': 'img/escudos/Numancia.webp',
  };

  function getEscudo(nombre) {
    if (escudosExtra[nombre]) return escudosExtra[nombre];
    if (typeof equipos === 'undefined') return '';
    const eq = equipos.find((e) => e.nombre === nombre);
    return eq ? eq.escudo : '';
  }

  // Si un rival no tiene escudo mapeado (p.ej. un equipo de Copa que no
  // juega en la misma categoría y no está en la lista de "equipos"), no
  // se pone ningún <img> en vez de dejar un icono roto.
  function imgEscudo(url, alt, claseCss) {
    return url ? `<img src="${url}" alt="${alt}" class="${claseCss}">` : '';
  }

  // Último precedente contra el rival (js/precedentes.js), solo en los
  // partidos que aún no se han jugado. Si no está cargado, nada.
  function precedenteHTML(p, rival, clase) {
    if (p.jugado || !window.Precedentes) return '';
    return `<div class="${clase}">${window.Precedentes.htmlLinea(rival, p.fecha)}</div>`;
  }

  // Fecha + hora reales de un partido especial, formateadas en el idioma
  // activo (sin depender de app.js, que no se carga en calendario.html).
  function formatearFechaHora(fechaStr, horaStr) {
    if (!fechaStr) return '';
    const [y, m, d] = fechaStr.split('-');
    const fecha = new Date(y, m - 1, d);
    const lang = localStorage.getItem('lang') || 'es';
    const dia = fecha.toLocaleDateString(lang, {
      day: 'numeric',
      month: 'short',
    });
    return horaStr ? `${dia} · ${horaStr}` : dia;
  }

  // Igual que formatearFechaHora, pero añade "(aprox.)" cuando la fecha
  // todavía no es la oficial (jornadas de liga aún sin jugar, estimadas
  // por ritmo semanal — ver "aproximada" en enfrentamientos).
  function etiquetaFecha(p) {
    const base = formatearFechaHora(p.fecha, p.hora);
    if (!base) return '';
    return p.aproximada ? `${base} (${t('aproximada') || 'aprox.'})` : base;
  }

  // ── Página del partido (/partidos/) ─────────────────
  // Usa INDICE_PARTIDOS (js/data-indice-partidos.js, generado por
  // generador/generar-partidos.js). El Oviedo no juega dos partidos el
  // mismo día, así que basta con la fecha. Si el partido aún no está en
  // el índice (recién jugado y sin generar) no se enlaza, para no
  // llevar a un 404.
  let _indicePorFecha = null;
  function urlFichaPartido(fecha) {
    if (typeof INDICE_PARTIDOS === 'undefined' || !fecha) return null;
    if (!_indicePorFecha) {
      _indicePorFecha = {};
      Object.keys(INDICE_PARTIDOS).forEach((k) => {
        const f = k.split('|')[1];
        if (f) _indicePorFecha[f] = INDICE_PARTIDOS[k];
      });
    }
    const slug = _indicePorFecha[fecha];
    return slug ? `partidos/${slug}.html` : null;
  }

  // Enlace invisible que cubre toda la tarjeta (ver .cal-ficha-link en
  // css/calendario.css) + aviso "Ver partido" bajo el resultado.
  function enlaceFicha(p, equipoIzq, equipoDer) {
    const href = p.jugado ? urlFichaPartido(p.fecha) : null;
    if (!href) return { clase: '', enlace: '', aviso: '' };
    const titulo = `${equipoIzq} ${p.goles1}-${p.goles2} ${equipoDer}`.replace(/"/g, '&quot;');
    return {
      clase: ' cal-con-ficha',
      enlace: `<a class="cal-ficha-link" href="${href}" aria-label="${titulo}"></a>`,
      aviso: `<span class="cal-ver-ficha">${t('cal_ver_partido') || 'Ver partido'} <i class="fas fa-chevron-right"></i></span>`,
    };
  }

  // ── Datos de partidos del Oviedo ─────────────────────
  function getPartidosOviedo() {
    if (typeof enfrentamientos === 'undefined') return [];

    return enfrentamientos
      .map((p, idx) => ({
        ...p,
        jornada: Math.floor(idx / POR_JORNADA) + 1,
        jugado: p.goles1 !== null && p.goles2 !== null,
      }))
      .filter((p) => p.equipo1 === OVIEDO || p.equipo2 === OVIEDO);
  }

  // ── Estadísticas del Oviedo ──────────────────────────
  function calcularStats(partidos) {
    let jugados = 0,
      ganados = 0,
      empates = 0,
      derrotas = 0;
    let gf = 0,
      gc = 0,
      pendientes = 0;

    partidos.forEach((p) => {
      if (!p.jugado) {
        pendientes++;
        return;
      }
      jugados++;
      const esLocal = p.equipo1 === OVIEDO;
      const golesO = esLocal ? p.goles1 : p.goles2;
      const golesR = esLocal ? p.goles2 : p.goles1;
      gf += golesO;
      gc += golesR;
      if (golesO > golesR) ganados++;
      else if (golesO < golesR) derrotas++;
      else empates++;
    });

    return { jugados, ganados, empates, derrotas, gf, gc, pendientes };
  }

  // ── Prórroga / penaltis (partidos de Copa) ───────────
  function tienePenaltis(p) {
    return typeof p.penaltis1 === 'number' && typeof p.penaltis2 === 'number';
  }

  function extrasResultadoHTML(p) {
    const pen = tienePenaltis(p);
    if (!p.prorroga && !pen) return '';
    const aet = p.prorroga
      ? `<span class="cal-score-aet">${t('prorroga') || 'pró.'}</span>`
      : '';
    const pens = pen
      ? `<span class="cal-score-pens">(${p.penaltis1}-${p.penaltis2} pen.)</span>`
      : '';
    return `<div class="cal-resultado-extra">${aet}${pens}</div>`;
  }

  // ── Estado visual del partido ────────────────────────
  function getEstado(p) {
    if (!p.jugado) return p.aplazado ? 'aplazado' : 'pendiente';
    const esLocal = p.equipo1 === OVIEDO;
    const golesO = esLocal ? p.goles1 : p.goles2;
    const golesR = esLocal ? p.goles2 : p.goles1;
    if (golesO === golesR && tienePenaltis(p)) {
      const penO = esLocal ? p.penaltis1 : p.penaltis2;
      const penR = esLocal ? p.penaltis2 : p.penaltis1;
      if (penO !== penR) return penO > penR ? 'victoria' : 'derrota';
    }
    if (golesO > golesR) return 'victoria';
    else if (golesO < golesR) return 'derrota';
    else return 'empate';
  }

  // ── Próximo partido del Oviedo ───────────────────────
  // Salta los partidos marcados como aplazados: siguen pendientes de
  // jugarse, pero no son "el siguiente" hasta que se les ponga nueva
  // fecha (momento en el que, como cualquier otro, dejará de tener
  // sentido seguir marcándolo "aplazado").
  function getProximoPartido(partidos) {
    return partidos.find((p) => !p.jugado && !p.aplazado) || null;
  }

  // getPartidosOviedo()/getPartidosEspeciales() reconstruyen los objetos
  // con .map() cada vez que se llaman, así que dos partidos "iguales"
  // vistos en llamadas distintas nunca son el === (misma referencia).
  // Hace falta comparar por contenido para saber si una tarjeta ya
  // renderizada es el partido que devolvió getProximoPartidoGeneral().
  function esMismoPartido(a, b) {
    if (!a || !b) return false;
    return (
      a.fecha === b.fecha && a.equipo1 === b.equipo1 && a.equipo2 === b.equipo2
    );
  }

  // ── Próximo partido contando también Copa/otras eliminatorias ─
  // Todos los partidos de liga llevan ya una fecha (real si se jugó, o
  // aproximada por ritmo semanal si no — ver "fecha"/"aproximada" en
  // enfrentamientos, en clasificacion.js), así que comparar por fecha
  // real contra la fecha real del especial basta para decidir cuál es
  // antes, sin tener que adivinar nada aquí.
  function getProximoPartidoGeneral() {
    const proximaLiga = getProximoPartido(getPartidosOviedo());
    const proximoEspecial =
      getPartidosEspeciales().find((p) => !p.jugado) || null;

    if (!proximoEspecial) return proximaLiga;
    if (!proximaLiga) return proximoEspecial;

    if (proximaLiga.fecha && proximoEspecial.fecha) {
      return new Date(proximoEspecial.fecha) < new Date(proximaLiga.fecha)
        ? proximoEspecial
        : proximaLiga;
    }
    return proximaLiga;
  }

  // ── Último partido jugado ────────────────────────────
  function getUltimoPartido(partidos) {
    const jugados = partidos.filter((p) => p.jugado);
    return jugados.length ? jugados[jugados.length - 1] : null;
  }

  // ── Último partido jugado contando también Copa ──────
  // El de liga y el último especial jugado (Copa, etc.): gana el de
  // fecha más reciente. Lo usa el bloque "último partido" de la portada.
  function getUltimoPartidoGeneral() {
    const ultimaLiga = getUltimoPartido(getPartidosOviedo());
    const especialesJugados = getPartidosEspeciales().filter((p) => p.jugado);
    const ultimoEspecial = especialesJugados.length
      ? especialesJugados[especialesJugados.length - 1]
      : null;

    if (!ultimoEspecial) return ultimaLiga;
    if (!ultimaLiga) return ultimoEspecial;
    if (ultimaLiga.fecha && ultimoEspecial.fecha) {
      return new Date(ultimoEspecial.fecha) >= new Date(ultimaLiga.fecha)
        ? ultimoEspecial
        : ultimaLiga;
    }
    return ultimaLiga;
  }

  // ── Bloque de un partido especial (Copa, etc.) ───────
  function crearBloqueEspecial(p, esProximo) {
    const esLocal = p.equipo1 === OVIEDO;
    const rival = esLocal ? p.equipo2 : p.equipo1;
    const escudoO = getEscudo(OVIEDO);
    const escudoR = getEscudo(rival);
    const equipoIzq = esLocal ? OVIEDO : rival;
    const equipoDer = esLocal ? rival : OVIEDO;
    const escudoIzq = esLocal ? escudoO : escudoR;
    const escudoDer = esLocal ? escudoR : escudoO;

    const estado = getEstado(p);
    const ficha = enlaceFicha(p, equipoIzq, equipoDer);
    let centroHTML;
    if (p.jugado) {
      const badgeClass = {
        victoria: 'badge-victoria',
        empate: 'badge-empate',
        derrota: 'badge-derrota',
      }[estado];
      const badgeText = {
        victoria: t('victoria'),
        empate: t('empate'),
        derrota: t('derrota'),
      }[estado];
      centroHTML = `
                <div class="cal-resultado">${p.goles1}<span class="cal-resultado-sep">–</span>${p.goles2}</div>
                ${extrasResultadoHTML(p)}
                <span class="cal-resultado-badge ${badgeClass}">${badgeText}</span>
                ${ficha.aviso}
            `;
    } else {
      centroHTML = `
                <div class="cal-vs">VS</div>
                <span class="cal-localidad">${etiquetaFecha(p)}</span>
            `;
    }

    const block = document.createElement('div');
    block.className = 'cal-jornada-block';
    block.innerHTML = `
            <div class="cal-jornada-header">
                <span class="cal-jornada-num">${p.competicion} · ${(window.translateRonda ? translateRonda(p.ronda) : p.ronda)}${etiquetaFecha(p) ? ` · ${etiquetaFecha(p)}` : ''}</span>
                <span class="cal-jornada-line"></span>
            </div>
        `;

    const card = document.createElement('div');
    card.className = `cal-match-card estado-${estado}${esProximo ? ' proximo-partido' : ''}${ficha.clase}`;
    card.dataset.estado = estado;
    card.dataset.localidad = esLocal ? 'local' : 'visitante';
    card.innerHTML = `
            ${ficha.enlace}
            ${esProximo ? `<div class="cal-proximo-badge">${t('proximo_partido')}</div>` : ''}
            <div class="cal-team local">
                ${imgEscudo(escudoIzq, equipoIzq, 'cal-team-escudo')}
                <span class="cal-team-nombre${equipoIzq === OVIEDO ? ' es-oviedo' : ''}">${equipoIzq}</span>
            </div>
            <div class="cal-match-center">
                ${centroHTML}
            </div>
            <div class="cal-team visitante">
                ${imgEscudo(escudoDer, equipoDer, 'cal-team-escudo')}
                <span class="cal-team-nombre${equipoDer === OVIEDO ? ' es-oviedo' : ''}">${equipoDer}</span>
            </div>
            ${precedenteHTML(p, rival, 'prec-cal')}
        `;
    block.appendChild(card);
    return block;
  }

  // =====================================================
  //   RENDERIZADO — calendario.html
  // =====================================================
  function renderCalendario() {
    const container = document.getElementById('jornadasContainer');
    if (!container) return; // no estamos en calendario.html

    const partidos = getPartidosOviedo();
    if (!partidos.length) {
      container.innerHTML =
        '<p style="text-align:center;padding:40px;color:#888">No hay datos de partidos.</p>';
      return;
    }

    // Stats
    const stats = calcularStats(partidos);
    actualizarStatBar(stats);

    const proximo = getProximoPartidoGeneral();
    // Se insertan por fecha real/aproximada, en el hueco que les
    // corresponda entre dos jornadas de liga (ver getProximoPartidoGeneral).
    const especialesPendientes = getPartidosEspeciales()
      .slice()
      .sort((a, b) => new Date(a.fecha) - new Date(b.fecha));

    // Agrupar por jornada
    const jornadas = {};
    partidos.forEach((p) => {
      if (!jornadas[p.jornada]) jornadas[p.jornada] = [];
      jornadas[p.jornada].push(p);
    });

    container.innerHTML = '';

    Object.keys(jornadas)
      .sort((a, b) => a - b)
      .forEach((numJornada) => {
        const ps = jornadas[numJornada];
        const fechaJornada = ps[0] && ps[0].fecha;

        // Los especiales con fecha anterior a esta jornada van justo antes.
        while (
          especialesPendientes.length &&
          fechaJornada &&
          new Date(especialesPendientes[0].fecha) < new Date(fechaJornada)
        ) {
          const esp = especialesPendientes.shift();
          container.appendChild(
            crearBloqueEspecial(esp, esMismoPartido(esp, proximo)),
          );
        }

        const block = document.createElement('div');
        block.className = 'cal-jornada-block';
        block.dataset.jornada = numJornada;

        // Cabecera jornada — usa t() para traducir "Jornada"
        const fechaTexto = ps[0] ? etiquetaFecha(ps[0]) : '';
        block.innerHTML = `
                    <div class="cal-jornada-header">
                        <span class="cal-jornada-num">${t('jornada')} ${numJornada}${fechaTexto ? ` · ${fechaTexto}` : ''}</span>
                        <span class="cal-jornada-line"></span>
                    </div>
                `;

        // Tarjetas de partido
        ps.forEach((p) => {
          const esLocal = p.equipo1 === OVIEDO;
          const rival = esLocal ? p.equipo2 : p.equipo1;
          const escudoO = getEscudo(OVIEDO);
          const escudoR = getEscudo(rival);
          const estado = getEstado(p);
          const esProximo = esMismoPartido(p, proximo);
          const ficha = enlaceFicha(
            p,
            esLocal ? OVIEDO : rival,
            esLocal ? rival : OVIEDO,
          );

          // Datos visuales del resultado
          let centroHTML;
          if (p.jugado) {
            const golesIzq = p.goles1;
            const golesDer = p.goles2;

            const badgeClass = {
              victoria: 'badge-victoria',
              empate: 'badge-empate',
              derrota: 'badge-derrota',
            }[estado];
            // Usar t() para traducir Victoria / Empate / Derrota
            const badgeText = {
              victoria: t('victoria'),
              empate: t('empate'),
              derrota: t('derrota'),
            }[estado];
            centroHTML = `
                            <div class="cal-resultado">
                                ${golesIzq}<span class="cal-resultado-sep">–</span>${golesDer}
                            </div>
                            <span class="cal-resultado-badge ${badgeClass}">${badgeText}</span>
                            ${ficha.aviso}
                        `;
          } else if (p.aplazado) {
            centroHTML = `
                            <div class="cal-vs">VS</div>
                            <span class="cal-resultado-badge badge-aplazado">${t('aplazado')}</span>
                        `;
          } else {
            // Usar t() para traducir Casa / Fuera
            centroHTML = `
                            <div class="cal-vs">VS</div>
                            <span class="cal-localidad">${esLocal ? t('en_casa') : t('fuera')}</span>
                            ${p.hora ? `<span class="cal-hora">${p.hora}</span>` : ''}
                        `;
          }

          // Equipo local y visitante en la tarjeta
          const equipoIzq = esLocal ? OVIEDO : rival;
          const equipoDer = esLocal ? rival : OVIEDO;
          const escudoIzq = esLocal ? escudoO : escudoR;
          const escudoDer = esLocal ? escudoR : escudoO;

          const card = document.createElement('div');
          card.className = `cal-match-card estado-${estado}${esProximo ? ' proximo-partido' : ''}${ficha.clase}`;

          // Datos para filtros
          card.dataset.estado = estado;
          card.dataset.localidad = esLocal ? 'local' : 'visitante';

          card.innerHTML = `
                        ${ficha.enlace}
                        ${esProximo ? `<div class="cal-proximo-badge">${t('proximo_partido')}</div>` : ''}
                        <div class="cal-team local">
                            ${imgEscudo(escudoIzq, equipoIzq, 'cal-team-escudo')}
                            <span class="cal-team-nombre${equipoIzq === OVIEDO ? ' es-oviedo' : ''}">${equipoIzq}</span>
                        </div>
                        <div class="cal-match-center">
                            ${centroHTML}
                        </div>
                        <div class="cal-team visitante">
                            ${imgEscudo(escudoDer, equipoDer, 'cal-team-escudo')}
                            <span class="cal-team-nombre${equipoDer === OVIEDO ? ' es-oviedo' : ''}">${equipoDer}</span>
                        </div>
                        ${precedenteHTML(p, rival, 'prec-cal')}
                    `;

          block.appendChild(card);
        });

        container.appendChild(block);
      });

    // Especiales cuya fecha cae después de la última jornada de liga.
    especialesPendientes.forEach((esp) => {
      container.appendChild(
        crearBloqueEspecial(esp, esMismoPartido(esp, proximo)),
      );
    });

    // Mensaje vacío (usado por filtros)
    const emptyMsg = document.createElement('div');
    emptyMsg.id = 'calEmpty';
    emptyMsg.className = 'cal-empty';
    emptyMsg.innerHTML =
      '<i class="fas fa-search"></i>No hay partidos con ese filtro.';
    container.appendChild(emptyMsg);

    // Scroll automático al próximo partido
    if (proximo) {
      setTimeout(() => {
        const card = container.querySelector('.proximo-partido');
        if (card) {
          card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 300);
    }

    // Activar filtros
    iniciarFiltros();
  }

  // ── Barra de estadísticas ────────────────────────────
  function actualizarStatBar(stats) {
    const set = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };
    set('statJugados', stats.jugados);
    set('statGanados', stats.ganados);
    set('statEmpates', stats.empates);
    set('statDerrotas', stats.derrotas);
    set('statGoles', `${stats.gf}:${stats.gc}`);
    set('statPendientes', stats.pendientes);
  }

  // ── Filtros ──────────────────────────────────────────
  function iniciarFiltros() {
    const contenedor = document.querySelector('.cal-filters');
    if (!contenedor || filtrosListenerActivo) return;
    filtrosListenerActivo = true;

    contenedor.addEventListener('click', (e) => {
      const btn = e.target.closest('.cal-filter-btn');
      if (!btn) return;

      contenedor
        .querySelectorAll('.cal-filter-btn')
        .forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filtro = btn.dataset.filter;
      aplicarFiltro(filtro, document.getElementById('calEmpty'));
    });
  }

  function aplicarFiltro(filtro, emptyMsg) {
    const cards = document.querySelectorAll('.cal-match-card');
    const bloques = document.querySelectorAll('.cal-jornada-block');
    let visible = 0;

    cards.forEach((card) => {
      const estado = card.dataset.estado;
      const localidad = card.dataset.localidad;

      let mostrar = false;
      switch (filtro) {
        case 'todos':
          mostrar = true;
          break;
        case 'jugados':
          mostrar = estado !== 'pendiente';
          break;
        case 'pendientes':
          mostrar = estado === 'pendiente';
          break;
        case 'local':
          mostrar = localidad === 'local';
          break;
        case 'visitante':
          mostrar = localidad === 'visitante';
          break;
      }

      card.classList.toggle('oculto', !mostrar);
      if (mostrar) visible++;
    });

    bloques.forEach((bloque) => {
      const tieneVisibles =
        bloque.querySelectorAll('.cal-match-card:not(.oculto)').length > 0;
      bloque.classList.toggle('hidden', !tieneVisibles);
    });

    if (emptyMsg) emptyMsg.classList.toggle('visible', visible === 0);

    const todosLosPartidos = getPartidosOviedo();
    let partidosFiltrados = [];

    switch (filtro) {
      case 'todos':
        partidosFiltrados = todosLosPartidos;
        break;
      case 'jugados':
        partidosFiltrados = todosLosPartidos.filter((p) => p.jugado);
        break;
      case 'pendientes':
        partidosFiltrados = todosLosPartidos.filter((p) => !p.jugado);
        break;
      case 'local':
        partidosFiltrados = todosLosPartidos.filter(
          (p) => p.equipo1 === OVIEDO,
        );
        break;
      case 'visitante':
        partidosFiltrados = todosLosPartidos.filter(
          (p) => p.equipo2 === OVIEDO,
        );
        break;
    }

    const nuevasStats = calcularStats(partidosFiltrados);
    actualizarStatBar(nuevasStats);
  }

  // =====================================================
  //   RENDERIZADO — index.html (widget próximo partido)
  // =====================================================
  function renderWidgetHome() {
    const lista = document.getElementById('calendarioList');
    if (!lista) return; // no estamos en index.html

    const proximo = getProximoPartidoGeneral();

    lista.innerHTML = '';

    if (proximo) {
      const esEspecial = !!proximo.competicion;
      const esLocal = proximo.equipo1 === OVIEDO;
      const rival = esLocal ? proximo.equipo2 : proximo.equipo1;
      const escudoO = getEscudo(OVIEDO);
      const escudoR = getEscudo(rival);
      const equipoIzq = esLocal ? OVIEDO : rival;
      const equipoDer = esLocal ? rival : OVIEDO;
      const escudoIzq = esLocal ? escudoO : escudoR;
      const escudoDer = esLocal ? escudoR : escudoO;

      const fechaTexto = etiquetaFecha(proximo);
      const etiquetaFooter = esEspecial
        ? `${proximo.competicion} · ${(window.translateRonda ? translateRonda(proximo.ronda) : proximo.ronda)} · ${fechaTexto}`
        : `${t('jornada')} ${proximo.jornada}${fechaTexto ? ` · ${fechaTexto}` : ''}`;

      const elProximo = document.createElement('div');
      elProximo.className = 'match-item home-match-next';
      elProximo.innerHTML = `
                <div class="home-match-teams">
                    <div class="home-team${equipoIzq === OVIEDO ? ' oviedo' : ''}">
                        ${imgEscudo(escudoIzq, equipoIzq, 'home-escudo-md')}
                        <span class="home-team-nombre">${equipoIzq}</span>
                    </div>
                    <div class="home-match-center">
                        <div class="home-score-vs">VS</div>
                        <span class="home-localidad-badge">${esLocal ? t('en_casa') : t('fuera')}</span>
                    </div>
                    <div class="home-team right${equipoDer === OVIEDO ? ' oviedo' : ''}">
                        ${imgEscudo(escudoDer, equipoDer, 'home-escudo-md')}
                        <span class="home-team-nombre">${equipoDer}</span>
                    </div>
                </div>
                ${precedenteHTML(proximo, rival, 'prec-home')}
                <div class="home-match-footer">
                    <span class="home-match-label"><i class="fas fa-calendar-alt"></i> ${etiquetaFooter}</span>
                    <a href="alineacion.html" class="home-match-alineacion">${t('ver_alineacion') || 'Ver alineación'} <i class="fas fa-arrow-right"></i></a>
                </div>
            `;
      lista.appendChild(elProximo);
    } else {
      lista.innerHTML =
        '<p style="text-align:center;color:#888;font-size:0.9em;padding:10px;">No hay próximos partidos.</p>';
    }

    const verTodo = document.querySelector('.upcoming-matches .view-all');
    if (verTodo) verTodo.href = 'calendario.html';
  }

  // =====================================================
  //   TEXTO PARA COMPARTIR (WhatsApp, Telegram, X)
  // =====================================================
  // "Real Oviedo – Girona F.C. · Jornada 14 · sáb, 14/11 · 21:00"
  function textoPartido(p) {
    if (!p) return '';
    const lang = localStorage.getItem('lang') || 'es';
    let cuando = '';
    if (p.fecha) {
      const [y, m, d] = p.fecha.split('-');
      cuando = new Date(y, m - 1, d).toLocaleDateString(
        lang === 'en' ? 'en-GB' : 'es-ES',
        { weekday: 'short', day: '2-digit', month: '2-digit' },
      );
      if (p.hora) cuando += ` · ${p.hora}`;
      if (p.aproximada) cuando += ` (${t('aproximada') || 'aprox.'})`;
    }
    const ronda = p.competicion
      ? `${p.competicion} · ${window.translateRonda ? translateRonda(p.ronda) : p.ronda}`
      : p.jornada != null
        ? `${t('jornada') || 'Jornada'} ${p.jornada}`
        : '';
    return [`${p.equipo1} – ${p.equipo2}`, ronda, cuando]
      .filter(Boolean)
      .join(' · ');
  }

  // Calendario y portada: el mensaje lleva el próximo partido. (La página
  // de Alineación pone el suyo propio desde js/alineacion.js.)
  function actualizarTextoCompartir() {
    const p = getProximoPartidoGeneral();
    if (!p) return;
    let texto = '';
    if (document.getElementById('jornadasContainer') && !document.getElementById('heroMatch')) {
      texto = `${t('compartir_calendario')} · ${t('proximo_partido_label')}: ${textoPartido(p)}`;
    } else if (document.getElementById('heroMatch')) {
      texto = `Sangre Carbayona · ${t('proximo_partido_label')}: ${textoPartido(p)}`;
    }
    if (!texto) return;
    if (window.actualizarCompartir) window.actualizarCompartir(texto);
    else window.SC_TEXTO_COMPARTIR = texto;
  }

  // =====================================================
  //   INICIALIZACIÓN
  // =====================================================
  renderCalendario();
  actualizarTextoCompartir();

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderWidgetHome);
  } else {
    renderWidgetHome();
  }

  // ── Registrar re-render al cambiar idioma ────────────
  // setLanguage() en i18n.js re-renderiza el DOM estático,
  // pero el calendario es dinámico, así que lo enganchamos aquí.
  window.renderCalendario = renderCalendario;
  window.renderWidgetHome = renderWidgetHome;
  // La página de Alineación reutiliza esta misma búsqueda de escudos
  // (equipos de liga + escudosExtra) en vez de mantener su propia copia.
  window.getEscudoEquipo = getEscudo;
  // ...y este mismo cálculo de cuál es el próximo partido (liga o Copa,
  // el que corresponda), para saber automáticamente de qué partido
  // tiene que hablar la alineación sin tener que repetir el rival/
  // fecha a mano en data-alineacion.js.
  window.getProximoPartidoGeneral = getProximoPartidoGeneral;
  window.textoPartidoCompartir = textoPartido;
  window.actualizarTextoCompartirPartido = actualizarTextoCompartir;
  // Igual para el último partido jugado (liga o Copa), y su estado
  // (victoria/empate/derrota, teniendo en cuenta los penaltis) y las
  // etiquetas de prórroga/penaltis, para el widget "hero" de js/app.js.
  window.getUltimoPartidoGeneral = getUltimoPartidoGeneral;
  window.getEstadoPartido = getEstado;
  window.getExtrasResultadoHTML = extrasResultadoHTML;
  // Mismo formateo de fecha/hora (con "(aprox.)" cuando corresponda) que
  // ya usan las tarjetas del calendario, para que el widget "hero" de
  // index.html (js/app.js) no tenga que duplicar esta lógica.
  window.getEtiquetaFecha = etiquetaFecha;
  // Partidos del Oviedo aún sin resultado (liga + Copa), para la cuenta
  // atrás de la portada (js/cuenta-atras.js).
  window.getPartidosPendientesOviedo = function () {
    return getPartidosOviedo()
      .concat(getPartidosEspeciales())
      .filter((p) => !p.jugado && !p.aplazado && p.fecha);
  };

  // ── Estilos inline para el widget home ──────────────
  const homeStyles = document.createElement('style');
  homeStyles.textContent = `
        .home-match-result,
        .home-match-next {
            background: #fff;
            border-radius: 14px;
            padding: 20px 18px 14px;
            margin-bottom: 10px;
            border: 1px solid #eef0f8;
            box-shadow: 0 2px 8px rgba(0,0,0,0.05);
        }

        .home-match-next {
            border-left: 4px solid #ffcc00;
            background: linear-gradient(135deg, #fffbea 0%, #fff 60%);
            /* .match-item (styles.css) lo pone todo en fila y los nombres se
               quedaban sin sitio: aquí va apilado (equipos / precedente / pie) */
            display: block;
        }

        .home-match-teams {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 8px;
        }

        .home-team {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 8px;
            flex: 1;
            min-width: 0;
        }

        .home-escudo-md {
            width: 54px;
            height: 54px;
            object-fit: contain;
            flex-shrink: 0;
        }

        .home-team-nombre {
            font-size: 0.82em;
            font-weight: 600;
            color: #333;
            text-align: center;
            line-height: 1.2;
            white-space: normal;
            /* que nunca se parta una palabra ("Ovied-o", "Fortun-a") */
            overflow-wrap: normal;
            word-break: normal;
            hyphens: none;
            max-width: 100%;
        }

        .home-team.oviedo .home-team-nombre {
            color: #001a6e;
            font-weight: 700;
        }

        .home-match-center {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 6px;
            min-width: 60px;
        }

        .home-score-vs {
            font-family: 'Oswald', sans-serif;
            font-size: 1.2em;
            font-weight: 700;
            color: #ccd6ff;
            letter-spacing: 2px;
        }

        .home-localidad-badge {
            font-size: 0.70em;
            font-weight: 700;
            padding: 3px 10px;
            border-radius: 10px;
            background: #e8eeff;
            color: #0033cc;
            text-transform: uppercase;
            letter-spacing: 0.4px;
        }

        .home-match-footer {
            margin-top: 14px;
            padding-top: 10px;
            border-top: 1px solid #f0f2fa;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 8px;
        }

        .home-match-label {
            font-size: 0.75em;
            font-weight: 600;
            color: #999;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            display: flex;
            align-items: center;
            gap: 5px;
            text-align: center;
        }

        .home-match-label i { color: #ccd6ff; }

        .home-match-alineacion {
            font-size: 0.78em;
            font-weight: 700;
            color: #001a6e;
            text-decoration: none;
            display: inline-flex;
            align-items: center;
            gap: 5px;
        }

        .home-match-alineacion:hover { text-decoration: underline; }
        .home-match-alineacion i { font-size: 0.75em; }
    `;
  document.head.appendChild(homeStyles);
})();
