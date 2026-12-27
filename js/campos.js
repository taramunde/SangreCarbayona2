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
  const filtro = { temporada: '', competicion: '', comunidad: '', texto: '' };

  // ── Provincia y comunidad de cada campo ───────────────
  const SIN_PROVINCIA = 'Sin provincia';
  function provinciaDe(idCampo) {
    const c = window.CAMPOS_POR_ID[idCampo];
    return (c && c.provincia) || SIN_PROVINCIA;
  }
  function comunidadDe(idCampo) {
    const prov = provinciaDe(idCampo);
    const tabla = (window.CLUB_DATA && CLUB_DATA.camposComunidades) || {};
    return tabla[prov] || (prov === SIN_PROVINCIA ? 'Otros' : prov);
  }

  function filtrados() {
    return TODOS.filter(
      (p) =>
        (!filtro.temporada || p.temporada === filtro.temporada) &&
        (!filtro.competicion || p.competicion === filtro.competicion) &&
        (!filtro.comunidad || comunidadDe(p.campo) === filtro.comunidad),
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

  // Enlace de Google Maps para llegar al campo. Con coordenadas exactas se
  // va al punto; si son aproximadas, se busca por nombre y localidad.
  function urlComoLlegar(c, nombre) {
    const destino = c.aprox
      ? [nombre, c.ciudad, c.provincia].filter(Boolean).join(', ')
      : `${c.lat},${c.lon}`;
    return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destino)}`;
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
      `<div class="cp-cab">` +
      `<span class="cp-foto-hueco" data-campo="${esc(g.id)}"></span>` +
      `<div class="cp-cab-txt"><h3>${esc(titulo)}</h3>` +
      (antes.length ? `<p class="cp-antes">También: ${esc(antes.join(' / '))}</p>` : '') +
      `</div></div>` +
      `<p class="cp-lugar"><i class="fas fa-map-marker-alt"></i> ${esc(c.ciudad)}${c.aprox ? ' <span class="cp-aprox" title="Ubicación aproximada">≈</span>' : ''}` +
      `</p>` +
      (c.desaparecido
        ? `<p class="cp-desaparecido"><i class="fas fa-history"></i> Aquí estuvo este campo; hoy ya no existe.</p>`
        : '') +
      (c.desaparecido ? '' : `<p class="cp-llegar"><a href="${esc(urlComoLlegar(c, titulo))}" target="_blank" rel="noopener">` +
      `<i class="fas fa-route"></i> Cómo llegar</a></p>`) +
      `<p class="cp-club">${esc(clubesDelCampo(g.partidos).join(', '))}</p>` +
      `<p class="cp-balance"><b>${g.partidos.length}</b> ${g.partidos.length === 1 ? 'partido' : 'partidos'} · ` +
      `<span class="v">${b.v}V</span> <span class="e">${b.e}E</span> <span class="d">${b.d}D</span></p>` +
      `<ul class="cp-partidos">${filas}</ul>` +
      `</div>`
    );
  }

  // ── Fotos de los campos ───────────────────────────────
  // La lista de fotos la hace sola generador/generar-fotos-campos.js
  // (js/data-fotos-campos.js) al hacer `npm run subir`, a partir de lo
  // que haya en img/campos/. Si el campo lleva "foto" en data-campos.js
  // se usa esa ruta. Si no hay foto, simplemente no sale nada.
  const fotosCache = new Map(); // id campo → ruta encontrada | null

  function candidatasFoto(id) {
    const c = window.CAMPOS_POR_ID[id] || {};
    if (c.foto) return [c.foto];
    const lista = window.FOTOS_CAMPOS;
    if (lista) return lista[id] ? [encodeURI(lista[id])] : [];
    // Sin la lista generada: se prueba con el id sin guiones.
    const base = id.replace(/-/g, '');
    return ['webp', 'jpg', 'png'].map((ext) => `img/campos/${base}.${ext}`);
  }

  function buscarFoto(id) {
    if (fotosCache.has(id)) return Promise.resolve(fotosCache.get(id));
    const rutas = candidatasFoto(id);
    return new Promise((ok) => {
      const probar = (i) => {
        if (i >= rutas.length) {
          fotosCache.set(id, null);
          return ok(null);
        }
        const img = new Image();
        img.onload = () => {
          fotosCache.set(id, rutas[i]);
          ok(rutas[i]);
        };
        img.onerror = () => probar(i + 1);
        img.src = rutas[i];
      };
      probar(0);
    });
  }

  function htmlFoto(id, ruta) {
    const c = window.CAMPOS_POR_ID[id] || {};
    const nombre = c.nombre || '';
    return (
      `<span class="cp-foto-hueco con-foto" data-campo="${esc(id)}">` +
      `<button type="button" class="cp-foto" title="Ver foto más grande" ` +
      `data-foto="${esc(ruta)}" data-nombre="${esc(nombre)}">` +
      `<img src="${esc(ruta)}" alt="${esc(nombre)}" /></button></span>`
    );
  }

  // Leaflet vuelve a pintar la ventana desde su contenido (texto), así
  // que la foto se mete en ese contenido, no directamente en la página.
  async function ponerFotoEnPopup(popup) {
    const contenido = popup.getContent();
    if (typeof contenido !== 'string') return;
    const m = contenido.match(/<span class="cp-foto-hueco" data-campo="([^"]+)"><\/span>/);
    if (!m) return;
    const ruta = await buscarFoto(m[1]);
    if (!ruta) return;
    popup.setContent(contenido.replace(m[0], htmlFoto(m[1], ruta)));
  }

  function abrirFoto(ruta, nombre) {
    const capaFoto = document.createElement('div');
    capaFoto.className = 'cp-visor';
    capaFoto.innerHTML =
      `<figure><img src="${esc(ruta)}" alt="${esc(nombre)}" />` +
      `<figcaption>${esc(nombre)}</figcaption></figure>` +
      `<button type="button" class="cp-visor-cerrar" aria-label="Cerrar">&times;</button>`;
    const cerrar = () => {
      capaFoto.remove();
      document.removeEventListener('keydown', teclas);
    };
    const teclas = (e) => {
      if (e.key === 'Escape') cerrar();
    };
    capaFoto.addEventListener('click', (e) => {
      if (e.target === capaFoto || e.target.closest('.cp-visor-cerrar')) cerrar();
    });
    document.addEventListener('keydown', teclas);
    document.body.appendChild(capaFoto);
  }

  // ── Capas del mapa: normal / satélite ─────────────────
  const CLAVE_CAPA = 'sc-campos-capa';
  let capasBase = null;

  function crearCapasBase() {
    const normal = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    });
    // Imágenes de satélite de Esri (gratis, sin clave) + nombres de
    // ciudades encima para no perderse.
    const satelite = L.layerGroup([
      L.tileLayer(
        'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
        {
          maxZoom: 19,
          attribution: 'Imágenes &copy; Esri, Maxar, Earthstar Geographics',
        },
      ),
      L.tileLayer(
        'https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}',
        { maxZoom: 19 },
      ),
    ]);
    return { normal, satelite };
  }

  function ponerCapa(tipo) {
    if (!mapa || !capasBase) return;
    if (!capasBase[tipo]) tipo = 'normal';
    Object.values(capasBase).forEach((c) => mapa.removeLayer(c));
    capasBase[tipo].addTo(mapa);
    document.querySelectorAll('.cp-capa-btn').forEach((b) => {
      const activo = b.dataset.capa === tipo;
      b.classList.toggle('activo', activo);
      b.setAttribute('aria-pressed', activo ? 'true' : 'false');
    });
    try {
      localStorage.setItem(CLAVE_CAPA, tipo);
    } catch (e) {
      /* sin almacenamiento: da igual */
    }
  }

  function capaGuardada() {
    try {
      return localStorage.getItem(CLAVE_CAPA) || 'normal';
    } catch (e) {
      return 'normal';
    }
  }

  // En pantallas estrechas la ventana es más pequeña y se aparta de
  // los botones de arriba (Mapa/Satélite, Península, Canarias).
  // Con la ficha de un campo abierta, el zoom (rueda, doble clic, botones
  // + / − y pellizco en el móvil) se hace sobre ese campo, para que no se
  // pierda de vista al acercarse.
  function fijarZoomEnCampo() {
    let ancla = null; // posición del campo con la ficha abierta
    let antes = null; // dónde estaba en pantalla al empezar el pellizco
    // Dedos sobre el mapa (en captura, para saberlo antes que Leaflet).
    const dedos = new Set();
    const cont = mapa.getContainer();
    const pellizcando = () => dedos.size > 1;
    cont.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'touch') dedos.add(e.pointerId);
    }, true);
    ['pointerup', 'pointercancel'].forEach((t) =>
      cont.addEventListener(t, (e) => dedos.delete(e.pointerId), true),
    );
    cont.addEventListener('touchstart', (e) => {
      if (e.touches.length > 1) dedos.add('t2');
    }, { capture: true, passive: true });
    cont.addEventListener('touchend', (e) => {
      if (!e.touches.length) dedos.clear();
    }, { capture: true, passive: true });
    mapa.on('popupopen', (e) => {
      ancla = e.popup.getLatLng();
    });
    mapa.on('popupclose', () => {
      ancla = null;
    });
    // Rueda y doble clic usan setZoomAround; los botones, setZoom.
    const zoomAround = mapa.setZoomAround.bind(mapa);
    const zoomNormal = mapa.setZoom.bind(mapa);
    mapa.setZoomAround = (punto, zoom, opciones) => zoomAround(ancla || punto, zoom, opciones);
    mapa.setZoom = (zoom, opciones) => (ancla ? zoomAround(ancla, zoom, opciones) : zoomNormal(zoom, opciones));
    // El pellizco no pasa por ahí: al terminar, se recoloca el campo donde estaba.
    mapa.on('zoomstart', () => {
      antes = ancla && pellizcando() ? mapa.latLngToContainerPoint(ancla) : null;
    });
    mapa.on('zoomend', () => {
      if (!ancla || !antes) return;
      const ahora = mapa.latLngToContainerPoint(ancla);
      const dif = ahora.subtract(antes);
      if (Math.abs(dif.x) > 2 || Math.abs(dif.y) > 2) mapa.panBy(dif, { animate: false });
      antes = null;
    });
  }

  function opcionesPopup() {
    const ancho = document.getElementById('camposMapa').clientWidth || 400;
    const movil = ancho < 560;
    return {
      maxWidth: Math.min(320, ancho - 80),
      minWidth: Math.min(240, ancho - 80),
      autoPanPaddingTopLeft: L.point(10, movil ? 84 : 54),
      autoPanPaddingBottomRight: L.point(10, 10),
    };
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
        // Campo desaparecido: gris y con el borde discontinuo.
        color: esTartiere ? '#0f2340' : c.desaparecido ? '#4a4f57' : '#ffffff',
        dashArray: c.desaparecido ? '3 3' : null,
        weight: esTartiere ? 3 : 1.5,
        fillColor: esTartiere ? '#1a365d' : c.desaparecido ? '#9aa0a8' : colorBalance(balance(g.partidos)),
        fillOpacity: 0.9,
      })
        .bindTooltip(`${c.nombreActual || c.nombre}${c.desaparecido ? ' (ya no existe)' : ''} · ${n}`, { direction: 'top' })
        .bindPopup(htmlPopup(g), opcionesPopup());
      m.addTo(capa);
      marcadores.set(g.id, m);
    });
  }

  // Grupos de la lista que están desplegados (se respeta al refiltrar).
  const abiertos = new Set();

  function htmlFila(g) {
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
  }

  // Cabecera de un grupo: nombre, nº de campos, partidos y balance.
  function htmlResumenGrupo(nombre, gs) {
    const ps = gs.flatMap((g) => g.partidos);
    const b = balance(ps);
    return (
      `<span class="cp-grupo-nombre">${esc(nombre)}</span>` +
      `<span class="cp-grupo-datos">${gs.length} ${gs.length === 1 ? 'campo' : 'campos'} · ` +
      `${ps.length} ${ps.length === 1 ? 'partido' : 'partidos'} · ` +
      `<span class="v">${b.v}V</span> <span class="e">${b.e}E</span> <span class="d">${b.d}D</span></span>` +
      `<i class="fas fa-chevron-down cp-grupo-flecha" aria-hidden="true"></i>`
    );
  }

  // Agrupa por clave y ordena por nº de partidos (y luego por nombre).
  function repartir(gs, claveDe) {
    const m = new Map();
    gs.forEach((g) => {
      const k = claveDe(g.id);
      if (!m.has(k)) m.set(k, []);
      m.get(k).push(g);
    });
    const total = (lista) => lista.reduce((n, g) => n + g.partidos.length, 0);
    return [...m.entries()].sort(
      (a, b) => total(b[1]) - total(a[1]) || a[0].localeCompare(b[0], 'es'),
    );
  }

  function pintarLista(grupos) {
    const norm = (s) =>
      String(s || '')
        .normalize('NFD')
        .replace(/[̀-ͯ]/g, '')
        .toLowerCase();
    const t = norm(filtro.texto);
    const visibles = grupos.filter(
      (g) =>
        !t ||
        norm(g.campo.ciudad).includes(t) ||
        norm(provinciaDe(g.id)).includes(t) ||
        norm(comunidadDe(g.id)).includes(t) ||
        nombresHistoricos(g.campo).some((n) => norm(n).includes(t)) ||
        clubesDelCampo(g.partidos).some((n) => norm(n).includes(t)),
    );
    const lista = document.getElementById('camposLista');
    if (!visibles.length) {
      lista.innerHTML = '<p class="cp-vacio">No hay campos con esos filtros.</p>';
      return;
    }
    // Buscando, o con una sola comunidad elegida, se despliega todo lo que sale.
    const todoAbierto = !!t || !!filtro.comunidad;
    const abierto = (k) => (todoAbierto || abiertos.has(k) ? ' open' : '');
    lista.innerHTML = repartir(visibles, comunidadDe)
      .map(([com, gsCom]) => {
        const provincias = repartir(gsCom, provinciaDe);
        // Comunidades de una sola provincia (Asturias, Cantabria…):
        // los campos van directamente, sin otro desplegable dentro.
        const dentro =
          provincias.length === 1
            ? `<div class="cp-filas">${gsCom.map(htmlFila).join('')}</div>`
            : provincias
                .map(([prov, gsProv]) => {
                  const k = `${com}|${prov}`;
                  return (
                    `<details class="cp-grupo cp-subgrupo" data-clave="${esc(k)}"${abierto(k)}>` +
                    `<summary>${htmlResumenGrupo(prov, gsProv)}</summary>` +
                    `<div class="cp-filas">${gsProv.map(htmlFila).join('')}</div>` +
                    `</details>`
                  );
                })
                .join('');
        return (
          `<details class="cp-grupo" data-clave="${esc(com)}"${abierto(com)}>` +
          `<summary>${htmlResumenGrupo(com, gsCom)}</summary>` +
          `<div class="cp-grupo-cuerpo">${dentro}</div>` +
          `</details>`
        );
      })
      .join('');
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
    const selCom = document.getElementById('camposComunidad');
    const comunidades = [...new Set(TODOS.map((p) => comunidadDe(p.campo)))].sort((a, b) => a.localeCompare(b, 'es'));
    selCom.innerHTML =
      '<option value="">Todas las comunidades</option>' +
      comunidades.map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join('');
    selCom.addEventListener('change', () => {
      filtro.comunidad = selCom.value;
      actualizar();
      encuadrar();
    });
    // Recordar qué grupos de la lista están desplegados.
    document.getElementById('camposLista').addEventListener(
      'toggle',
      (e) => {
        const d = e.target;
        if (!d.matches || !d.matches('details.cp-grupo')) return;
        if (filtro.texto || filtro.comunidad) return; // ahí se despliega todo solo
        if (d.open) abiertos.add(d.dataset.clave);
        else abiertos.delete(d.dataset.clave);
      },
      true,
    );
    const plegarTodo = (abrir) => {
      document.querySelectorAll('#camposLista details.cp-grupo').forEach((d) => {
        d.open = abrir;
        if (abrir) abiertos.add(d.dataset.clave);
        else abiertos.delete(d.dataset.clave);
      });
    };
    document.getElementById('camposDesplegar').addEventListener('click', () => plegarTodo(true));
    document.getElementById('camposPlegar').addEventListener('click', () => plegarTodo(false));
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

  // Encuadre: los campos de la península (Canarias tiene su botón; los
  // de fuera de España, como el de Génova, tampoco cuentan).
  // Con una comunidad elegida, todos sus campos (Canarias incluida).
  function encuadrar() {
    if (!mapa) return;
    const todos = [];
    const peninsula = [];
    marcadores.forEach((m) => {
      const ll = m.getLatLng();
      todos.push(ll);
      if (ll.lat > 34 && ll.lng < 5) peninsula.push(ll);
    });
    const puntos = filtro.comunidad || !peninsula.length ? todos : peninsula;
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
      capasBase = crearCapasBase();
      ponerCapa(capaGuardada());
      document.querySelectorAll('.cp-capa-btn').forEach((b) =>
        b.addEventListener('click', () => ponerCapa(b.dataset.capa)),
      );
      mapa.on('popupopen', (e) => ponerFotoEnPopup(e.popup));
      fijarZoomEnCampo();
      document.getElementById('camposMapa').addEventListener('click', (e) => {
        const f = e.target.closest('.cp-foto');
        if (f) abrirFoto(f.dataset.foto, f.dataset.nombre);
      });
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
