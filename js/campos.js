/* =====================================================
   js/campos.js
   Página campos.html: mapa con todos los campos donde ha
   jugado el Real Oviedo (según los partidos registrados).

   - El campo de cada partido sale de js/data-campos.js
     (window.campoDePartido): campo habitual del equipo local
     en esa fecha, o la excepción si ese partido se jugó en otro.
   - Los partidos salen del mismo índice que el buscador
     (window.SCIndice, js/buscador.js), así que el mapa crece
     solo cada vez que se meten partidos nuevos.
   - Mapa: Leaflet + teselas de OpenStreetMap (gratis, sin clave).
   ===================================================== */

(function () {
  const cont = document.getElementById('camposApp');
  if (!cont) return;

  const OVIEDO = 'Real Oviedo';
  const LEAFLET_CSS =
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css';
  const LEAFLET_JS =
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js';

  const esc = (t) =>
    String(t ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  function slug(texto) {
    return String(texto || '')
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .toLowerCase()
      .replace(/[.,'´`’]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  const MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
  function fechaCorta(iso) {
    const [a, m, d] = iso.split('-');
    return `${+d} ${MESES[+m - 1]} ${a}`;
  }

  function cargarLeaflet() {
    if (window.L) return Promise.resolve();
    const css = document.createElement('link');
    css.rel = 'stylesheet';
    css.href = LEAFLET_CSS;
    document.head.appendChild(css);
    return new Promise((ok, mal) => {
      const s = document.createElement('script');
      s.src = LEAFLET_JS;
      s.onload = ok;
      s.onerror = mal;
      document.head.appendChild(s);
    });
  }

  // ── Datos: partidos con su campo ──────────────────────
  function partidosConCampo() {
    const indice = window.SCIndice.construir();
    const lista = [];
    const sinCampo = new Set();
    indice
      .filter((i) => i.tipo === 'partido' && i.fecha)
      .forEach((p) => {
        const local = p.esLocal ? OVIEDO : p.rival;
        const visitante = p.esLocal ? p.rival : OVIEDO;
        const c = window.campoDePartido(local, p.fecha);
        if (!c) {
          sinCampo.add(local);
          return;
        }
        const gf = p.golesFavor;
        const gc = p.golesContra;
        lista.push({
          ...p,
          local,
          visitante,
          campo: c.campo,
          nombreCampo: c.nombre,
          marcador:
            typeof gf === 'number' && typeof gc === 'number'
              ? p.esLocal
                ? `${gf}-${gc}`
                : `${gc}-${gf}`
              : '',
          url: `partidos/${slug(local)}-${slug(visitante)}-${p.fecha}.html`,
        });
      });
    if (sinCampo.size)
      console.warn('[campos] Equipos locales sin campo asignado:', [...sinCampo]);
    return lista.sort((a, b) => (a.fecha < b.fecha ? -1 : 1));
  }

  // ── Estado y filtros ──────────────────────────────────
  let TODOS = [];
  let mapa = null;
  let capa = null;
  const marcadores = new Map(); // id campo → marcador
  const filtro = { temporada: '', competicion: '', tartiere: false, texto: '' };

  function filtrados() {
    return TODOS.filter(
      (p) =>
        (!filtro.temporada || p.temporada === filtro.temporada) &&
        (!filtro.competicion || p.competicion === filtro.competicion) &&
        (filtro.tartiere || !p.esLocal),
    );
  }

  function agrupar(lista) {
    const porCampo = new Map();
    lista.forEach((p) => {
      if (!porCampo.has(p.campo)) porCampo.set(p.campo, []);
      porCampo.get(p.campo).push(p);
    });
    return [...porCampo.entries()]
      .map(([id, ps]) => ({ id, campo: window.CAMPOS_POR_ID[id], partidos: ps }))
      .filter((g) => g.campo)
      .sort((a, b) => b.partidos.length - a.partidos.length || a.campo.ciudad.localeCompare(b.campo.ciudad, 'es'));
  }

  function balance(ps) {
    const b = { v: 0, e: 0, d: 0 };
    ps.forEach((p) => {
      if (p.resultado === 'V') b.v++;
      else if (p.resultado === 'E') b.e++;
      else if (p.resultado === 'D') b.d++;
    });
    return b;
  }

  // Color según el balance del Oviedo en ese campo.
  function colorBalance(b) {
    if (b.v > b.d) return '#1f9d55';
    if (b.d > b.v) return '#d64545';
    return '#e0a800';
  }

  function nombresHistoricos(campo) {
    return (campo.nombres || []).map((n) => n.nombre);
  }

  function clubesDelCampo(ps) {
    return [...new Set(ps.map((p) => (p.esLocal ? OVIEDO : p.local)))];
  }

  function htmlPopup(g) {
    const c = g.campo;
    const b = balance(g.partidos);
    // Nombres que tuvo mientras el Oviedo jugó allí (del más reciente).
    const usados = [...new Set(g.partidos.map((p) => p.nombreCampo))].reverse();
    const titulo = usados[0] || c.nombre;
    const antes = usados.slice(1);
    const filas = g.partidos
      .slice()
      .reverse()
      .map(
        (p) =>
          `<li><a href="${esc(p.url)}">${esc(p.local)} <b>${esc(p.marcador)}</b> ${esc(p.visitante)}</a>` +
          `<small>${esc(fechaCorta(p.fecha))} · ${esc(p.competicion)}</small></li>`,
      )
      .join('');
    return (
      `<div class="cp-popup">` +
      `<h3>${esc(titulo)}</h3>` +
      (antes.length ? `<p class="cp-antes">También: ${esc(antes.join(' / '))}</p>` : '') +
      `<p class="cp-lugar"><i class="fas fa-map-marker-alt"></i> ${esc(c.ciudad)}${c.aprox ? ' <span class="cp-aprox" title="Ubicación aproximada">≈</span>' : ''}</p>` +
      `<p class="cp-club">${esc(clubesDelCampo(g.partidos).join(', '))}</p>` +
      `<p class="cp-balance"><b>${g.partidos.length}</b> ${g.partidos.length === 1 ? 'partido' : 'partidos'} · ` +
      `<span class="v">${b.v}V</span> <span class="e">${b.e}E</span> <span class="d">${b.d}D</span></p>` +
      `<ul class="cp-partidos">${filas}</ul>` +
      `</div>`
    );
  }

  function pintarMapa(grupos) {
    if (!mapa) return;
    capa.clearLayers();
    marcadores.clear();
    const max = Math.max(1, ...grupos.filter((g) => g.id !== 'carlos-tartiere').map((g) => g.partidos.length));
    grupos.forEach((g) => {
      const c = g.campo;
      const n = g.partidos.length;
      const esTartiere = g.id === 'carlos-tartiere';
      const radio = esTartiere ? 11 : 6 + Math.round(8 * Math.sqrt(Math.min(n, max) / max));
      const m = L.circleMarker([c.lat, c.lon], {
        radius: radio,
        color: esTartiere ? '#0f2340' : '#ffffff',
        weight: esTartiere ? 3 : 1.5,
        fillColor: esTartiere ? '#1a365d' : colorBalance(balance(g.partidos)),
        fillOpacity: 0.9,
      })
        .bindTooltip(`${c.nombreActual || c.nombre} · ${n}`, { direction: 'top' })
        .bindPopup(htmlPopup(g), { maxWidth: 320, minWidth: 240 });
      m.addTo(capa);
      marcadores.set(g.id, m);
    });
  }

  function pintarLista(grupos) {
    const t = filtro.texto
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .toLowerCase();
    const norm = (s) =>
      String(s || '')
        .normalize('NFD')
        .replace(/[̀-ͯ]/g, '')
        .toLowerCase();
    const visibles = grupos.filter(
      (g) =>
        !t ||
        norm(g.campo.ciudad).includes(t) ||
        nombresHistoricos(g.campo).some((n) => norm(n).includes(t)) ||
        clubesDelCampo(g.partidos).some((n) => norm(n).includes(t)),
    );
    const lista = document.getElementById('camposLista');
    lista.innerHTML = visibles.length
      ? visibles
          .map((g) => {
            const b = balance(g.partidos);
            const ultimo = g.partidos[g.partidos.length - 1];
            return (
              `<button type="button" class="cp-fila" data-campo="${esc(g.id)}">` +
              `<span class="cp-punto" style="background:${g.id === 'carlos-tartiere' ? '#1a365d' : colorBalance(b)}"></span>` +
              `<span class="cp-fila-txt"><b>${esc(ultimo.nombreCampo)}</b>` +
              `<small>${esc(g.campo.ciudad)} · ${esc(clubesDelCampo(g.partidos).join(', '))}</small></span>` +
              `<span class="cp-fila-num">${g.partidos.length}<small>${b.v}V ${b.e}E ${b.d}D</small></span>` +
              `</button>`
            );
          })
          .join('')
      : '<p class="cp-vacio">No hay campos con esos filtros.</p>';
  }

  function pintarResumen(lista, grupos) {
    const r = document.getElementById('camposResumen');
    const fuera = lista.filter((p) => !p.esLocal);
    const ciudades = new Set(grupos.filter((g) => g.id !== 'carlos-tartiere').map((g) => g.campo.ciudad));
    const b = balance(fuera);
    r.innerHTML =
      `<div class="cp-dato"><b>${grupos.filter((g) => g.id !== 'carlos-tartiere').length}</b><span>campos visitados</span></div>` +
      `<div class="cp-dato"><b>${ciudades.size}</b><span>localidades</span></div>` +
      `<div class="cp-dato"><b>${fuera.length}</b><span>partidos fuera</span></div>` +
      `<div class="cp-dato"><b>${b.v}-${b.e}-${b.d}</b><span>V-E-D fuera</span></div>`;
  }

  function actualizar() {
    const lista = filtrados();
    const grupos = agrupar(lista);
    pintarResumen(lista, grupos);
    pintarMapa(grupos);
    pintarLista(grupos);
  }

  function rellenarFiltros() {
    const selT = document.getElementById('camposTemporada');
    const selC = document.getElementById('camposCompeticion');
    const temporadas = [...new Set(TODOS.map((p) => p.temporada))].sort().reverse();
    selT.innerHTML =
      '<option value="">Todas las temporadas</option>' +
      temporadas.map((t) => `<option value="${esc(t)}">${esc(t.replace('-', '/'))}</option>`).join('');
    const comps = [...new Set(TODOS.map((p) => p.competicion).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'es'));
    selC.innerHTML =
      '<option value="">Todas las competiciones</option>' +
      comps.map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join('');
    selT.addEventListener('change', () => {
      filtro.temporada = selT.value;
      actualizar();
      encuadrar();
    });
    selC.addEventListener('change', () => {
      filtro.competicion = selC.value;
      actualizar();
      encuadrar();
    });
    document.getElementById('camposTartiere').addEventListener('change', (e) => {
      filtro.tartiere = e.target.checked;
      actualizar();
    });
    document.getElementById('camposBuscar').addEventListener('input', (e) => {
      filtro.texto = e.target.value.trim();
      pintarLista(agrupar(filtrados()));
    });
    document.getElementById('camposLista').addEventListener('click', (e) => {
      const b = e.target.closest('.cp-fila');
      if (!b || !mapa) return;
      const m = marcadores.get(b.dataset.campo);
      if (!m) return;
      mapa.setView(m.getLatLng(), Math.max(mapa.getZoom(), 12));
      m.openPopup();
      document.getElementById('camposMapa').scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
    document.getElementById('camposCanarias').addEventListener('click', () => {
      if (mapa) mapa.setView([28.3, -15.6], 8);
    });
    document.getElementById('camposPeninsula').addEventListener('click', encuadrar);
  }

  // Encuadre: los campos de la península (Canarias tiene su botón).
  function encuadrar() {
    if (!mapa) return;
    const puntos = [];
    marcadores.forEach((m) => {
      const ll = m.getLatLng();
      if (ll.lat > 34) puntos.push(ll);
    });
    if (puntos.length) mapa.fitBounds(L.latLngBounds(puntos).pad(0.08), { maxZoom: 11 });
  }

  async function iniciar() {
    try {
      TODOS = partidosConCampo();
    } catch (e) {
      console.error(e);
      cont.innerHTML = '<p class="cp-vacio">No se han podido cargar los partidos.</p>';
      return;
    }
    rellenarFiltros();
    try {
      await cargarLeaflet();
      mapa = L.map('camposMapa', { scrollWheelZoom: false, worldCopyJump: false });
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 18,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      }).addTo(mapa);
      capa = L.layerGroup().addTo(mapa);
      // La rueda del ratón solo hace zoom tras pulsar el mapa (si no,
      // al bajar por la página se queda "enganchado" en el mapa).
      mapa.on('click', () => mapa.scrollWheelZoom.enable());
      mapa.on('mouseout', () => mapa.scrollWheelZoom.disable());
    } catch (e) {
      document.getElementById('camposMapa').innerHTML =
        '<p class="cp-vacio">No se ha podido cargar el mapa. La lista de campos sigue disponible abajo.</p>';
    }
    actualizar();
    encuadrar();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})();
