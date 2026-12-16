/* =====================================================
   js/precedentes.js
   Precedentes del Real Oviedo contra el rival de un partido: el
   último enfrentamiento como protagonista y, si se quiere, todos los
   anteriores.

   Se usa en:
   - alineacion.html → tarjeta completa debajo del marcador
   - calendario.html → píldora "Último: ..." en los partidos pendientes
   - index.html      → línea en el widget "Próximo partido"

   Depende de js/data-precedentes.js, que NO se escribe a mano: lo
   genera generador/generar-partidos.js (npm run generar / npm run
   subir) a partir de los partidos de las fichas. Los cambios de nombre
   de los clubes salen de js/data-equipos.js (p. ej. el Celta Fortuna
   encuentra sus partidos de cuando era el R.C. Celta de Vigo B) y los
   escudos de js/data-escudos.js.

   Si algún día no está data-precedentes.js, no se pinta nada (ni da
   error).
   ===================================================== */

(function () {
  const OVIEDO = 'Real Oviedo';
  const DATOS = typeof PRECEDENTES !== 'undefined' ? PRECEDENTES : null;

  // ── Utilidades ──────────────────────────────────────
  // Igual que claveEquipo() del generador: sin mayúsculas, tildes,
  // puntos ni espacios ("C.D.Tenerife" == "C.D. Tenerife").
  function clave(nombre) {
    return String(nombre || '')
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]/g, '');
  }

  function esc(txt) {
    return String(txt ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function tr(key, fallback, vars) {
    let txt =
      (typeof t === 'function' && t(key) !== key && t(key)) || fallback || key;
    Object.entries(vars || {}).forEach(([k, v]) => {
      txt = txt.replace(`{${k}}`, v);
    });
    return txt;
  }

  function lang() {
    return localStorage.getItem('lang') || 'es';
  }

  function fecha(iso, larga) {
    const [y, m, d] = iso.split('-');
    return new Date(y, m - 1, d).toLocaleDateString(
      lang() === 'en' ? 'en-GB' : 'es-ES',
      larga
        ? { day: 'numeric', month: 'long', year: 'numeric' }
        : { day: 'numeric', month: 'short', year: 'numeric' },
    );
  }

  function competicion(c) {
    const corta = /^Copa del Rey/i.test(c || '') ? 'Copa del Rey' : c || '';
    return window.translateCompeticion ? translateCompeticion(corta) : corta;
  }

  function jornada(j) {
    if (j === null || j === undefined || j === '') return '';
    if (/^\d+$/.test(String(j).trim())) return `${tr('jornada', 'Jornada')} ${j}`;
    return window.translateRonda ? translateRonda(j) : String(j);
  }

  // ── Búsqueda del club ───────────────────────────────
  // Mismas reglas que el generador: un nombre (antiguo o actual) →
  // club. Un alias con periodo (caso Real Avilés) gana a uno sin él.
  function buscarClub(nombre) {
    if (!DATOS || !nombre) return null;
    const k = clave(nombre);
    const tid =
      (window.CLUB_DATA && CLUB_DATA.temporadaActualId) || null;
    const candidatas = (DATOS.reglas || []).filter(
      ([c, , desde, hasta]) =>
        c === k &&
        (!desde || !tid || tid >= desde) &&
        (!hasta || !tid || tid <= hasta),
    );
    candidatas.sort(
      (a, b) => Number(Boolean(b[2] || b[3])) - Number(Boolean(a[2] || a[3])),
    );
    const k2 = candidatas.length ? candidatas[0][1] : k;
    return DATOS.clubes[k2] || null;
  }

  // ── Resultado desde el lado del Oviedo ──────────────
  // Criterio de la web: los goles de la tanda de penaltis no suman,
  // pero el partido cuenta como victoria o derrota según quién la gane.
  function info(p, club) {
    const [gl, gv] = p.m;
    const gO = p.l ? gl : gv;
    const gR = p.l ? gv : gl;
    let res = '';
    if (gO !== null && gO !== undefined && gR !== null && gR !== undefined) {
      res = gO > gR ? 'V' : gO < gR ? 'D' : 'E';
      if (res === 'E' && p.pen) {
        const pO = p.l ? p.pen[0] : p.pen[1];
        const pR = p.l ? p.pen[1] : p.pen[0];
        res = pO > pR ? 'V' : 'D';
      }
    }
    const rival = p.r || club.n;
    return {
      ...p,
      gO: gO || 0,
      gR: gR || 0,
      res,
      rival,
      local: p.l ? OVIEDO : rival,
      visitante: p.l ? rival : OVIEDO,
      marcador:
        `${gl ?? '-'}-${gv ?? '-'}` +
        (p.pen ? ` (${p.pen[0]}-${p.pen[1]} ${tr('prec_pen', 'pen.')})` : ''),
    };
  }

  // Partidos contra ese rival ANTERIORES a una fecha (la del partido
  // que se está mirando), del más reciente al más antiguo.
  function precedentes(nombreRival, antesDe) {
    const club = buscarClub(nombreRival);
    if (!club) return { club: null, partidos: [] };
    const partidos = club.p
      .filter((p) => !antesDe || p.f < antesDe)
      .map((p) => info(p, club))
      .reverse();
    return { club, partidos };
  }

  function balance(lista) {
    const r = { pj: 0, v: 0, e: 0, d: 0, gf: 0, gc: 0 };
    lista.forEach((p) => {
      r.pj++;
      if (p.res === 'V') r.v++;
      else if (p.res === 'E') r.e++;
      else if (p.res === 'D') r.d++;
      r.gf += p.gO;
      r.gc += p.gR;
    });
    return r;
  }

  // ── Escudos ─────────────────────────────────────────
  // Primero el de la lista de la liga/Copa actual (js/calendario.js),
  // luego el de js/data-escudos.js y, si no hay, las iniciales.
  const PREFIJOS = new Set([
    'cd', 'cf', 'ud', 'sd', 'fc', 'rcd', 'rc', 'ad', 'ca', 'ce', 'ue', 'ae',
    'club', 'real',
  ]);
  function escudo(nombre, club, clase) {
    let src =
      typeof window.getEscudoEquipo === 'function'
        ? window.getEscudoEquipo(nombre)
        : '';
    if (!src && nombre === OVIEDO) src = 'img/escudos/realoviedo-2019-actualidad.webp';
    if (!src && club && club.e) src = club.e;
    if (src) {
      return `<img src="${esc(src)}" alt="${esc(nombre)}" class="${clase}" loading="lazy">`;
    }
    const iniciales = String(nombre || '')
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .toLowerCase()
      .replace(/[.,']/g, '')
      .split(/[^a-z0-9]+/)
      .filter((p) => p && !PREFIJOS.has(p) && p.length > 2)
      .slice(0, 2)
      .map((p) => p[0].toUpperCase())
      .join('');
    return `<span class="${clase} prec-escudo-generico" aria-hidden="true">${esc(iniciales || '?')}</span>`;
  }

  const TXT_RES = {
    V: () => tr('victoria', 'Victoria'),
    E: () => tr('empate', 'Empate'),
    D: () => tr('derrota', 'Derrota'),
  };

  function urlPartido(p) {
    return `partidos/${p.u}.html`;
  }
  function urlRival(club) {
    return `partidos/${club.u}.html`;
  }

  // ═════════════════════════════════════════════════════
  //   1. TARJETA COMPLETA (alineacion.html)
  // ═════════════════════════════════════════════════════
  function filaPartido(p, club) {
    const lado = (n) =>
      n === OVIEDO ? `<strong>${esc(n)}</strong>` : esc(n);
    const detalle = [competicion(p.c), jornada(p.j)].filter(Boolean).join(' · ');
    return `
      <li data-lado="${p.l ? 'local' : 'visitante'}" data-comp="${esc(competicion(p.c))}">
        <a class="prec-fila" href="${urlPartido(p)}">
          <span class="prec-fila-fecha">${esc(fecha(p.f))}</span>
          <span class="prec-fila-cruce">${lado(p.local)} – ${lado(p.visitante)}<small>${esc(detalle)}</small></span>
          <span class="prec-res prec-res-${p.res}" title="${esc(TXT_RES[p.res] ? TXT_RES[p.res]() : '')}">${esc(p.marcador)}</span>
        </a>
      </li>`;
  }

  function htmlTarjeta(nombreRival, antesDe) {
    if (!DATOS) return '';
    const { club, partidos } = precedentes(nombreRival, antesDe);
    const cabecera = (derecha) => `
      <div class="prec-head">
        <h2 class="prec-titulo"><i class="fas fa-clock-rotate-left"></i>${esc(tr('prec_titulo', 'Precedentes'))}</h2>
        ${derecha || ''}
      </div>`;

    if (!club || !partidos.length) {
      const desde = String(DATOS.desde || '').replace('-', '/');
      return `
        <section class="prec-card prec-vacia">
          ${cabecera()}
          <div class="prec-primera">
            ${escudo(nombreRival, club, 'prec-escudo-lg')}
            <div>
              <strong>${esc(tr('prec_primero', 'Primer enfrentamiento'))}</strong>
              <p>${esc(tr('prec_primero_texto', 'No hay ningún partido del Real Oviedo contra {rival} en la web (datos desde la temporada {desde}).', { rival: nombreRival, desde }))}</p>
            </div>
          </div>
        </section>`;
    }

    const u = partidos[0];
    const r = balance(partidos);
    const total = r.pj || 1;
    const nombreCambiado = clave(u.rival) !== clave(nombreRival);
    const comps = [...new Set(partidos.map((p) => competicion(p.c)))];
    const goles = u.g && u.g.length ? u.g.join(', ') : '';

    const filtros = `
      <div class="prec-filtros" role="group">
        <button type="button" class="prec-filtro active" data-f="todos">${esc(tr('calendario_todos', 'Todos'))}</button>
        <button type="button" class="prec-filtro" data-f="local">${esc(tr('en_casa', 'En casa'))}</button>
        <button type="button" class="prec-filtro" data-f="visitante">${esc(tr('fuera', 'Fuera'))}</button>
        ${comps.length > 1 ? comps.map((c) => `<button type="button" class="prec-filtro" data-f="comp" data-comp="${esc(c)}">${esc(c)}</button>`).join('') : ''}
      </div>`;

    return `
      <section class="prec-card">
        ${cabecera(`<a class="prec-historial" href="${urlRival(club)}">${esc(tr('prec_historial', 'Historial completo'))} <i class="fas fa-arrow-right"></i></a>`)}

        <a class="prec-ultimo prec-borde-${u.res}" href="${urlPartido(u)}">
          <span class="prec-etiqueta">${esc(tr('prec_ultimo', 'Último precedente'))} · ${esc([competicion(u.c), jornada(u.j)].filter(Boolean).join(' · '))} · ${esc(fecha(u.f, true))}</span>
          <div class="prec-marcador">
            <div class="prec-equipo${u.local === OVIEDO ? ' es-oviedo' : ''}">
              ${escudo(u.local === OVIEDO ? OVIEDO : nombreRival, club, 'prec-escudo')}
              <span>${esc(u.local)}</span>
            </div>
            <div class="prec-centro">
              <span class="prec-score">${u.m[0] ?? '-'} - ${u.m[1] ?? '-'}</span>
              ${u.pen ? `<span class="prec-penaltis">${u.pen[0]}-${u.pen[1]} ${esc(tr('prec_pen', 'pen.'))}</span>` : ''}
              ${u.res ? `<span class="prec-chip prec-chip-${u.res}">${esc(TXT_RES[u.res]())}</span>` : ''}
            </div>
            <div class="prec-equipo${u.visitante === OVIEDO ? ' es-oviedo' : ''}">
              ${escudo(u.visitante === OVIEDO ? OVIEDO : nombreRival, club, 'prec-escudo')}
              <span>${esc(u.visitante)}</span>
            </div>
          </div>
          ${goles ? `<span class="prec-goles"><i class="fas fa-futbol"></i>${esc(goles)}</span>` : ''}
          ${nombreCambiado ? `<span class="prec-nombre-antes">${esc(tr('prec_entonces', 'Entonces se llamaba'))} ${esc(u.rival)}</span>` : ''}
        </a>

        <div class="prec-balance">
          <div class="prec-balance-cifras">
            <span><strong>${r.pj}</strong> ${esc(r.pj === 1 ? tr('prec_partido', 'partido') : tr('prec_partidos', 'partidos'))}</span>
            <span class="v"><strong>${r.v}</strong> ${esc(tr('prec_v', 'V'))}</span>
            <span class="e"><strong>${r.e}</strong> ${esc(tr('prec_e', 'E'))}</span>
            <span class="d"><strong>${r.d}</strong> ${esc(tr('prec_d', 'D'))}</span>
            <span><strong>${r.gf}-${r.gc}</strong> ${esc(tr('prec_goles', 'goles'))}</span>
          </div>
          <div class="prec-barra" aria-hidden="true">
            <span class="v" style="width:${(r.v / total) * 100}%"></span>
            <span class="e" style="width:${(r.e / total) * 100}%"></span>
            <span class="d" style="width:${(r.d / total) * 100}%"></span>
          </div>
        </div>

        ${
          partidos.length > 1
            ? `<button type="button" class="prec-toggle" aria-expanded="false">
          <span>${esc(tr('prec_ver_todos', 'Ver los {n} precedentes', { n: partidos.length }))}</span>
          <i class="fas fa-chevron-down"></i>
        </button>
        <div class="prec-lista-wrap" hidden>
          ${filtros}
          <ul class="prec-lista">${partidos.map((p) => filaPartido(p, club)).join('')}</ul>
          <p class="prec-vacio-filtro" hidden>${esc(tr('prec_sin_filtro', 'Ningún precedente con ese filtro.'))}</p>
        </div>`
            : ''
        }
      </section>`;
  }

  // Botón de desplegar y filtros. Se engancha al contenedor una sola vez
  // (aunque se vuelva a pintar al cambiar de idioma).
  function activar(contenedor) {
    if (!contenedor || contenedor.dataset.precActivo) return;
    contenedor.dataset.precActivo = '1';
    contenedor.addEventListener('click', (ev) => {
      const toggle = ev.target.closest('.prec-toggle');
      if (toggle) {
        const wrap = toggle.nextElementSibling;
        const abrir = wrap.hidden;
        wrap.hidden = !abrir;
        toggle.setAttribute('aria-expanded', String(abrir));
        toggle.classList.toggle('abierto', abrir);
        return;
      }
      const btn = ev.target.closest('.prec-filtro');
      if (!btn) return;
      const card = btn.closest('.prec-card');
      card
        .querySelectorAll('.prec-filtro')
        .forEach((b) => b.classList.toggle('active', b === btn));
      let visibles = 0;
      card.querySelectorAll('.prec-lista li').forEach((li) => {
        const f = btn.dataset.f;
        const ver =
          f === 'todos' ||
          (f === 'comp' ? li.dataset.comp === btn.dataset.comp : li.dataset.lado === f);
        li.hidden = !ver;
        if (ver) visibles++;
      });
      card.querySelector('.prec-vacio-filtro').hidden = visibles > 0;
    });
  }

  function renderTarjeta(contenedor, nombreRival, antesDe) {
    if (!contenedor) return;
    contenedor.innerHTML = nombreRival ? htmlTarjeta(nombreRival, antesDe) : '';
    activar(contenedor);
  }

  // ═════════════════════════════════════════════════════
  //   2. LÍNEA CORTA (calendario y portada)
  // ═════════════════════════════════════════════════════
  // "Último precedente: [escudo] Real Oviedo 5-1 Celta B · 19 oct 2014 · +5"
  function htmlLinea(nombreRival, antesDe, clase) {
    if (!DATOS || !nombreRival) return '';
    const { club, partidos } = precedentes(nombreRival, antesDe);
    if (!club || !partidos.length) {
      return `<span class="prec-linea ${clase || ''} prec-linea-vacia"><i class="fas fa-clock-rotate-left"></i>${esc(tr('prec_primero', 'Primer enfrentamiento'))}</span>`;
    }
    const u = partidos[0];
    const resto = partidos.length - 1;
    return `
      <span class="prec-linea ${clase || ''}">
        <a class="prec-linea-ultimo" href="${urlPartido(u)}">
          <span class="prec-linea-label"><i class="fas fa-clock-rotate-left"></i>${esc(tr('prec_ultimo_corto', 'Último precedente'))}</span>
          ${escudo(nombreRival, club, 'prec-escudo-xs')}
          <span class="prec-res prec-res-${u.res}">${esc(u.marcador)}</span>
          <span class="prec-linea-fecha">${esc(u.l ? tr('en_casa', 'En casa') : tr('fuera', 'Fuera'))} · ${esc(fecha(u.f))}</span>
        </a>
        ${resto > 0 ? `<a class="prec-linea-mas" href="${urlRival(club)}" title="${esc(tr('prec_historial', 'Historial completo'))}">${esc(tr('prec_mas', '+{n} más', { n: resto }))}</a>` : ''}
      </span>`;
  }

  // Versión compacta para el bloque grande de la portada (fondo
  // oscuro): una sola línea, sin "En casa/Fuera" y con fecha corta.
  // "ÚLTIMO PRECEDENTE  [escudo] 1-4  mar 2015  +5 ›"
  function htmlFranja(nombreRival, antesDe) {
    if (!DATOS || !nombreRival) return '';
    const { club, partidos } = precedentes(nombreRival, antesDe);
    if (!club || !partidos.length) {
      return `<div class="prec-franja"><span class="prec-franja-label">${esc(tr('prec_primero', 'Primer enfrentamiento'))}</span></div>`;
    }
    const u = partidos[0];
    const [y, m, d] = u.f.split('-');
    const mesAno = new Date(y, m - 1, d).toLocaleDateString(
      lang() === 'en' ? 'en-GB' : 'es-ES',
      { month: 'short', year: 'numeric' },
    );
    const resto = partidos.length - 1;
    return `
      <div class="prec-franja">
        <a class="prec-franja-ultimo" href="${urlPartido(u)}">
          <span class="prec-franja-label">${esc(tr('prec_ultimo_corto', 'Último precedente'))}</span>
          ${escudo(nombreRival, club, 'prec-escudo-xs')}
          <span class="prec-res prec-res-${u.res}">${esc(u.m[0] ?? '-')}-${esc(u.m[1] ?? '-')}</span>
          <span class="prec-franja-fecha">${esc(mesAno)}</span>
        </a>
        ${resto > 0 ? `<a class="prec-franja-mas" href="${urlRival(club)}" title="${esc(tr('prec_historial', 'Historial completo'))}">+${resto} <i class="fas fa-chevron-right"></i></a>` : ''}
      </div>`;
  }

  window.Precedentes = {
    htmlFranja,
    disponible: Boolean(DATOS),
    buscar: precedentes,
    renderTarjeta,
    htmlLinea,
  };
})();
