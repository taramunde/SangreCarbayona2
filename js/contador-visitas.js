/* ===================================
   CONTADOR-VISITAS.JS
   Cuenta la visita (una por sesión de navegador) y pinta:
     - el widget de la portada  (#visitasSection / #contadorVisitas)
     - la línea del footer      (#footerVisitas)

   Lo carga js/main.js en TODAS las páginas, así cuentan también las
   visitas que entran directamente a una ficha, un partido, etc.

   Los datos viven en un Cloudflare Worker + D1
   (ver cloudflare/contador-visitas/LEEME.md). Sin IPs ni cookies.
   =================================== */

(function () {
  // ⬇️ PEGA AQUÍ la URL de tu Worker (sin "/" al final) cuando lo crees.
  const API_VISITAS = 'https://contador-visitas.taramunde1974.workers.dev';

  const CLAVE_SESION = 'sc_visita_contada';
  const PAISES_VISIBLES = 6;

  let datos = null;
  let datosDeHace = null; // timestamp si se muestran cifras guardadas
  let bloqueado = false; // el Worker no responde (fallo de red / timeout)

  const TEXTOS = {
    es: {
      total: 'Visitas totales',
      hoy: 'Hoy',
      paises: 'Países',
      top: 'Desde dónde nos visitan',
      otros: 'Otros países',
      desconocido: 'Desconocido',
      footer: 'visitas',
      desde: 'Contando desde el',
      cache: 'Datos de hace',
      min: 'min',
      h: 'h',
      d: 'días',
      bloqueo:
        'El contador no está disponible ahora mismo, seguramente por los bloqueos de LaLiga a Cloudflare durante los partidos. Si quieres verlo, usa una VPN.',
      bloqueoCache:
        'No se puede actualizar ahora mismo, seguramente por los bloqueos de LaLiga a Cloudflare durante los partidos. Para ver las cifras al día, usa una VPN.',
      verMapa: 'Toca un país para ver desde qué zonas nos visitan',
      cerrar: 'Cerrar',
      visitasDe: 'visitas',
      cargando: 'Cargando…',
      sinCiudades:
        'Aún no hay datos por ciudad de este país. Se guardan desde que se añadió el mapa.',
      errorCiudades:
        'No se pueden cargar las zonas ahora mismo (puede ser un bloqueo de LaLiga a Cloudflare).',
      aproximado:
        'Ubicación aproximada: la deduce la red desde la que se conecta cada visita, así que a veces sale la ciudad del operador.',
      zonaDesconocida: 'Zona sin identificar',
      capaMapa: 'Mapa',
      capaSatelite: 'Satélite',
    },
    en: {
      total: 'Total visits',
      hoy: 'Today',
      paises: 'Countries',
      top: 'Where our visitors come from',
      otros: 'Other countries',
      desconocido: 'Unknown',
      footer: 'visits',
      desde: 'Counting since',
      cache: 'Data from',
      min: 'min ago',
      h: 'h ago',
      d: 'days ago',
      bloqueo:
        'The counter is unavailable right now, most likely because of LaLiga’s blocking of Cloudflare in Spain during matches. Use a VPN if you want to see it.',
      bloqueoCache:
        'Can’t update right now, most likely because of LaLiga’s blocking of Cloudflare in Spain during matches. Use a VPN to see the latest figures.',
      verMapa: 'Tap a country to see which areas our visitors come from',
      cerrar: 'Close',
      visitasDe: 'visits',
      cargando: 'Loading…',
      sinCiudades:
        'No city data for this country yet. It is collected since the map was added.',
      errorCiudades:
        'Can’t load the areas right now (it may be LaLiga’s blocking of Cloudflare).',
      aproximado:
        'Approximate location: it comes from each visitor’s network, so sometimes it shows the provider’s city.',
      zonaDesconocida: 'Unidentified area',
      capaMapa: 'Map',
      capaSatelite: 'Satellite',
    },
  };

  function idioma() {
    const l = window.currentLang || localStorage.getItem('lang') || 'es';
    return TEXTOS[l] ? l : 'es';
  }

  function tx(clave) {
    return TEXTOS[idioma()][clave];
  }

  function numero(n) {
    return Number(n || 0).toLocaleString(idioma() === 'en' ? 'en-GB' : 'es-ES');
  }

  function nombrePais(codigo) {
    if (codigo === 'XX') return tx('desconocido');
    try {
      const dn = new Intl.DisplayNames([idioma()], { type: 'region' });
      return dn.of(codigo) || codigo;
    } catch (e) {
      return codigo;
    }
  }

  function bandera(codigo) {
    if (codigo === 'XX') {
      return '<span class="visitas-bandera visitas-bandera-globo"><i class="fas fa-globe"></i></span>';
    }
    const c = codigo.toLowerCase();
    return `<img class="visitas-bandera" src="https://flagcdn.com/w40/${c}.png" srcset="https://flagcdn.com/w80/${c}.png 2x" alt="" width="28" height="21" loading="lazy" />`;
  }

  function fechaLarga(iso) {
    if (!iso) return '';
    const [a, m, d] = iso.split('-').map(Number);
    return new Date(a, m - 1, d).toLocaleDateString(
      idioma() === 'en' ? 'en-GB' : 'es-ES',
      { day: 'numeric', month: 'long', year: 'numeric' },
    );
  }

  // ---------- Pintado ----------

  function renderWidget() {
    const seccion = document.getElementById('visitasSection');
    const cont = document.getElementById('contadorVisitas');
    if (!seccion || !cont) return;

    if (!datos) {
      if (!bloqueado) return;
      cont.innerHTML = notaBloqueo(tx('bloqueo'));
      cont.classList.add('visitas-widget-bloqueado');
      seccion.hidden = false;
      return;
    }
    cont.classList.remove('visitas-widget-bloqueado');

    const total = datos.total || 0;
    const lista = (datos.paises || []).slice(0, PAISES_VISIBLES);
    const sumaVisibles = lista.reduce((s, p) => s + p.total, 0);
    const otros = total - sumaVisibles;
    const max = lista.length ? lista[0].total : 1;

    const filas = lista
      .map((p) =>
        fila(bandera(p.pais), nombrePais(p.pais), p.total, total, max, p.pais),
      )
      .join('');
    const filaOtros =
      otros > 0
        ? fila(
            '<span class="visitas-bandera visitas-bandera-globo"><i class="fas fa-earth-europe"></i></span>',
            tx('otros'),
            otros,
            total,
            max,
          )
        : '';

    cont.innerHTML = `
      <div class="visitas-cifras">
        <div class="visitas-cifra visitas-cifra-principal">
          <span class="visitas-num">${numero(total)}</span>
          <span class="visitas-label">${tx('total')}</span>
        </div>
        <div class="visitas-cifra">
          <span class="visitas-num">${numero(datos.hoy)}</span>
          <span class="visitas-label">${tx('hoy')}</span>
        </div>
        <div class="visitas-cifra">
          <span class="visitas-num">${numero(datos.numPaises)}</span>
          <span class="visitas-label">${tx('paises')}</span>
        </div>
      </div>
      ${
        filas
          ? `<h3 class="visitas-subtitulo">${tx('top')}</h3>
             <p class="visitas-pista"><i class="fas fa-map-location-dot"></i> ${tx('verMapa')}</p>
             <ul class="visitas-paises">${filas}${filaOtros}</ul>`
          : ''
      }
      ${pie()}
      ${bloqueado ? notaBloqueo(tx('bloqueoCache')) : ''}`;

    seccion.hidden = false;
  }

  function haceCuanto(ts) {
    const min = Math.max(1, Math.round((Date.now() - ts) / 60000));
    if (min < 60) return `${min} ${tx('min')}`;
    const h = Math.round(min / 60);
    if (h < 48) return `${h} ${tx('h')}`;
    return `${Math.round(h / 24)} ${tx('d')}`;
  }

  function notaBloqueo(texto) {
    return `<p class="visitas-nota-bloqueo"><i class="fas fa-circle-info"></i> ${texto}</p>`;
  }

  function pie() {
    const partes = [];
    if (datosDeHace) {
      partes.push(`<i class="fas fa-clock-rotate-left"></i> ${tx('cache')} ${haceCuanto(datosDeHace)}`);
    }
    if (datos.desde) partes.push(`${tx('desde')} ${fechaLarga(datos.desde)}`);
    return partes.length ? `<p class="visitas-desde">${partes.join(' · ')}</p>` : '';
  }

  function fila(icono, nombre, n, total, max, codigo) {
    const pct = total ? Math.round((n / total) * 1000) / 10 : 0;
    const ancho = Math.max(2, Math.round((n / max) * 100));
    const clicable = codigo && codigo !== 'XX';
    const attrs = clicable
      ? ` class="visitas-pais visitas-pais-clicable" data-pais="${codigo}" role="button" tabindex="0" aria-haspopup="dialog" title="${nombre}"`
      : ' class="visitas-pais"';
    return `
      <li${attrs}>
        ${icono}
        <span class="visitas-pais-nombre">${nombre}</span>
        <span class="visitas-barra"><span style="width:${ancho}%"></span></span>
        <span class="visitas-pais-num">${numero(n)}</span>
        <span class="visitas-pais-pct">${pct.toLocaleString(idioma() === 'en' ? 'en-GB' : 'es-ES')}%</span>
      </li>`;
  }

  function renderFooter() {
    const el = document.getElementById('footerVisitas');
    if (!el || !datos) return;
    el.innerHTML = `<i class="fas fa-eye"></i> ${numero(datos.total)} ${tx('footer')}`;
    el.hidden = false;
  }

  function render() {
    renderWidget();
    renderFooter();
    if (paisAbierto) pintarModal();
  }

  // ---------- Mapa por país (recuadro emergente) ----------
  //
  // Al tocar un país se abre un recuadro con un mapa (Leaflet +
  // teselas de OpenStreetMap, gratis y sin clave) y las ciudades o zonas
  // aproximadas desde donde se ha visitado. Leaflet solo se descarga
  // la primera vez que se abre.

  const LEAFLET_CSS = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css';
  const LEAFLET_JS = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js';

  const CLAVE_CAPA = 'sc_visitas_capa'; // 'mapa' o 'satelite' (se recuerda)

  let paisAbierto = null;
  let estadoCiudades = null; // { pais, estado: 'cargando'|'ok'|'error', ciudades }
  let mapa = null;
  let promesaLeaflet = null;
  let focoPrevio = null;

  function esc(t) {
    return String(t == null ? '' : t).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
    })[c]);
  }

  function cargarLeaflet() {
    if (window.L) return Promise.resolve(window.L);
    if (promesaLeaflet) return promesaLeaflet;
    promesaLeaflet = new Promise((ok, mal) => {
      const css = document.createElement('link');
      css.rel = 'stylesheet';
      css.href = LEAFLET_CSS;
      document.head.appendChild(css);
      const js = document.createElement('script');
      js.src = LEAFLET_JS;
      js.onload = () => ok(window.L);
      js.onerror = () => {
        promesaLeaflet = null;
        mal(new Error('leaflet'));
      };
      document.head.appendChild(js);
    });
    return promesaLeaflet;
  }

  function crearModal() {
    let m = document.getElementById('visitasModal');
    if (m) return m;
    m = document.createElement('div');
    m.id = 'visitasModal';
    m.className = 'visitas-modal';
    m.hidden = true;
    m.innerHTML = `
      <div class="visitas-modal-fondo" data-cerrar></div>
      <div class="visitas-modal-caja" role="dialog" aria-modal="true" aria-labelledby="visitasModalTitulo">
        <div class="visitas-modal-cabecera">
          <span class="visitas-modal-bandera"></span>
          <h3 id="visitasModalTitulo" class="visitas-modal-titulo"></h3>
          <span class="visitas-modal-total"></span>
          <button type="button" class="visitas-modal-cerrar" data-cerrar><i class="fas fa-xmark"></i></button>
        </div>
        <div class="visitas-mapa" id="visitasMapa"></div>
        <div class="visitas-modal-cuerpo"></div>
      </div>`;
    m.addEventListener('click', (e) => {
      if (e.target.closest('[data-cerrar]')) cerrarModal();
    });
    document.body.appendChild(m);
    return m;
  }

  function abrirModal(codigo) {
    focoPrevio = document.activeElement;
    paisAbierto = codigo;
    const m = crearModal();
    m.hidden = false;
    document.body.classList.add('visitas-modal-abierto');
    pintarModal();
    m.querySelector('.visitas-modal-cerrar').focus();

    if (!estadoCiudades || estadoCiudades.pais !== codigo || estadoCiudades.estado === 'error') {
      estadoCiudades = { pais: codigo, estado: 'cargando', ciudades: [] };
      pintarModal();
      pedir('/ciudades?pais=' + encodeURIComponent(codigo))
        .then((r) => {
          if (paisAbierto !== codigo) return;
          estadoCiudades = { pais: codigo, estado: 'ok', ciudades: r.ciudades || [] };
          pintarModal();
        })
        .catch(() => {
          if (paisAbierto !== codigo) return;
          estadoCiudades = { pais: codigo, estado: 'error', ciudades: [] };
          pintarModal();
        });
    }
  }

  function cerrarModal() {
    const m = document.getElementById('visitasModal');
    if (m) m.hidden = true;
    document.body.classList.remove('visitas-modal-abierto');
    paisAbierto = null;
    if (mapa) {
      mapa.remove();
      mapa = null;
    }
    if (focoPrevio && focoPrevio.focus) focoPrevio.focus();
  }

  function nombreZona(c) {
    if (c.ciudad && c.region && c.region !== c.ciudad) return `${esc(c.ciudad)} <small>(${esc(c.region)})</small>`;
    return esc(c.ciudad || c.region) || tx('zonaDesconocida');
  }

  function pintarModal() {
    const m = document.getElementById('visitasModal');
    if (!m || !paisAbierto) return;
    const codigo = paisAbierto;
    const p = datos && (datos.paises || []).find((x) => x.pais === codigo);

    m.querySelector('.visitas-modal-bandera').innerHTML = bandera(codigo);
    m.querySelector('.visitas-modal-titulo').textContent = nombrePais(codigo);
    m.querySelector('.visitas-modal-total').textContent = p ? `${numero(p.total)} ${tx('visitasDe')}` : '';
    m.querySelector('.visitas-modal-cerrar').setAttribute('aria-label', tx('cerrar'));

    const cuerpo = m.querySelector('.visitas-modal-cuerpo');
    const divMapa = m.querySelector('#visitasMapa');
    const est = estadoCiudades && estadoCiudades.pais === codigo ? estadoCiudades : null;

    if (!est || est.estado === 'cargando') {
      divMapa.hidden = true;
      cuerpo.innerHTML = `<p class="visitas-modal-nota"><i class="fas fa-spinner fa-spin"></i> ${tx('cargando')}</p>`;
      return;
    }
    if (est.estado === 'error') {
      divMapa.hidden = true;
      cuerpo.innerHTML = `<p class="visitas-modal-nota"><i class="fas fa-circle-info"></i> ${tx('errorCiudades')}</p>`;
      return;
    }
    if (!est.ciudades.length) {
      divMapa.hidden = true;
      cuerpo.innerHTML = `<p class="visitas-modal-nota"><i class="fas fa-circle-info"></i> ${tx('sinCiudades')}</p>`;
      return;
    }

    const max = est.ciudades[0].total || 1;
    const sumaCiudades = est.ciudades.reduce((s, c) => s + c.total, 0);
    cuerpo.innerHTML = `
      <ol class="visitas-ciudades">
        ${est.ciudades
          .map((c, i) => `
            <li class="visitas-ciudad" data-i="${i}">
              <span class="visitas-ciudad-nombre">${c.ciudad ? esc(c.ciudad) : esc(c.region) || tx('zonaDesconocida')}${c.ciudad && c.region && c.region !== c.ciudad ? ` <small>${esc(c.region)}</small>` : ''}</span>
              <span class="visitas-barra"><span style="width:${Math.max(3, Math.round((c.total / max) * 100))}%"></span></span>
              <span class="visitas-ciudad-num">${numero(c.total)}</span>
            </li>`)
          .join('')}
      </ol>
      <p class="visitas-modal-nota visitas-modal-aprox"><i class="fas fa-circle-info"></i> ${tx('aproximado')}</p>`;

    const conCoords = est.ciudades.filter((c) => c.lat != null && c.lon != null);
    if (!conCoords.length) {
      divMapa.hidden = true;
      return;
    }
    divMapa.hidden = false;
    cargarLeaflet()
      .then((L) => {
        if (paisAbierto !== codigo) return;
        if (mapa) mapa.remove();
        mapa = L.map(divMapa, { scrollWheelZoom: true, attributionControl: true, maxZoom: 17 });
        // Dos fondos gratis y sin clave: mapa normal (OpenStreetMap) y
        // satélite (Esri) con los nombres de ciudades y fronteras encima.
        const capas = {
          mapa: L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 17,
            attribution:
              '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>',
          }),
          satelite: L.layerGroup([
            L.tileLayer(
              'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
              {
                maxZoom: 17,
                attribution:
                  'Imágenes &copy; <a href="https://www.esri.com" target="_blank" rel="noopener">Esri</a>, Maxar, Earthstar Geographics',
              },
            ),
            L.tileLayer(
              'https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}',
              { maxZoom: 17 },
            ),
          ]),
        };
        let capaActual = leerJSON(CLAVE_CAPA, 'mapa') === 'satelite' ? 'satelite' : 'mapa';
        capas[capaActual].addTo(mapa);

        const Selector = L.Control.extend({
          options: { position: 'topright' },
          onAdd() {
            const div = L.DomUtil.create('div', 'visitas-capas');
            div.innerHTML = ['mapa', 'satelite']
              .map(
                (k) =>
                  `<button type="button" data-capa="${k}" class="${k === capaActual ? 'activa' : ''}">` +
                  `<i class="fas ${k === 'mapa' ? 'fa-map' : 'fa-earth-europe'}"></i> ${tx(k === 'mapa' ? 'capaMapa' : 'capaSatelite')}</button>`,
              )
              .join('');
            L.DomEvent.disableClickPropagation(div);
            div.addEventListener('click', (e) => {
              const btn = e.target.closest('button[data-capa]');
              if (!btn || btn.dataset.capa === capaActual) return;
              mapa.removeLayer(capas[capaActual]);
              capaActual = btn.dataset.capa;
              capas[capaActual].addTo(mapa);
              guardarJSON(CLAVE_CAPA, capaActual);
              div.querySelectorAll('button').forEach((b) =>
                b.classList.toggle('activa', b.dataset.capa === capaActual),
              );
            });
            return div;
          },
        });
        new Selector().addTo(mapa);

        const marcadores = conCoords.map((c) => {
          const radio = 6 + Math.round(Math.sqrt(c.total / max) * 16);
          const mk = L.circleMarker([c.lat, c.lon], {
            radius: radio,
            color: '#FFD700',
            weight: 2,
            fillColor: '#003DA5',
            fillOpacity: 0.75,
          })
            .bindPopup(`<strong>${nombreZona(c)}</strong><br>${numero(c.total)} ${tx('visitasDe')}`)
            .addTo(mapa);
          mk._scCiudad = c;
          return mk;
        });

        const grupo = L.featureGroup(marcadores);
        mapa.fitBounds(grupo.getBounds(), { padding: [30, 30], maxZoom: conCoords.length === 1 ? 12 : 11 });
        setTimeout(() => mapa && mapa.invalidateSize(), 50);

        // Tocar una ciudad de la lista la centra en el mapa.
        cuerpo.querySelectorAll('.visitas-ciudad').forEach((li) => {
          li.addEventListener('click', () => {
            const c = est.ciudades[Number(li.dataset.i)];
            const mk = marcadores.find((x) => x._scCiudad === c);
            if (mk && mapa) {
              mapa.setView(mk.getLatLng(), Math.max(mapa.getZoom(), 13));
              mk.openPopup();
            }
          });
        });
      })
      .catch(() => {
        divMapa.hidden = true;
      });
  }

  document.addEventListener('click', (e) => {
    const li = e.target.closest && e.target.closest('.visitas-pais-clicable');
    if (li) abrirModal(li.dataset.pais);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && paisAbierto) {
      cerrarModal();
      return;
    }
    const li = e.target.closest && e.target.closest('.visitas-pais-clicable');
    if (li && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      abrirModal(li.dataset.pais);
    }
  });

  // main.js (al inyectar el footer) e i18n.js (al cambiar de idioma)
  // llaman a esto para repintar.
  window.renderContadorVisitas = render;

  // ---------- Conteo ----------
  //
  // Los días de partido, los operadores españoles bloquean muchas IPs de
  // Cloudflare por orden de LaLiga y el Worker no responde. Para no
  // perder esas visitas:
  //   - cada visita nueva se apunta primero como "pendiente" (con su día)
  //     en localStorage, y se borra cuando el Worker confirma que la contó;
  //   - si no se pudo enviar, se reintenta en la siguiente visita;
  //   - mientras tanto se enseñan las últimas cifras que vio ese
  //     navegador, con una nota de "Datos de hace X".

  const CLAVE_PENDIENTES = 'sc_visitas_pendientes';
  const CLAVE_CACHE = 'sc_visitas_cache';
  const MAX_PENDIENTES = 20;
  const TIMEOUT_MS = 8000;
  const HOST_WEB = 'taramunde.github.io'; // solo cuenta la web publicada

  function leerJSON(clave, defecto) {
    try {
      const v = JSON.parse(localStorage.getItem(clave));
      return v == null ? defecto : v;
    } catch (e) {
      return defecto;
    }
  }

  function guardarJSON(clave, valor) {
    try {
      localStorage.setItem(clave, JSON.stringify(valor));
    } catch (e) {
      /* almacenamiento lleno o bloqueado: no pasa nada */
    }
  }

  function yaContada() {
    try {
      return sessionStorage.getItem(CLAVE_SESION) === '1';
    } catch (e) {
      return false;
    }
  }

  function marcarContada() {
    try {
      sessionStorage.setItem(CLAVE_SESION, '1');
    } catch (e) {
      /* modo privado estricto: no pasa nada */
    }
  }

  // Fecha de hoy en hora de Madrid (AAAA-MM-DD), igual que el Worker.
  function hoyMadrid() {
    try {
      return new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Europe/Madrid',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
      }).format(new Date());
    } catch (e) {
      return new Date().toISOString().slice(0, 10);
    }
  }

  function pedir(ruta, opciones) {
    const ctrl = typeof AbortController === 'function' ? new AbortController() : null;
    const t = ctrl ? setTimeout(() => ctrl.abort(), TIMEOUT_MS) : null;
    return fetch(API_VISITAS + ruta, { ...opciones, signal: ctrl && ctrl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .finally(() => t && clearTimeout(t));
  }

  // Envía las visitas pendientes una a una (la más antigua primero).
  // Si una falla, para y deja el resto para la próxima vez.
  async function enviarPendientes() {
    let ultimo = null;
    let pendientes = leerJSON(CLAVE_PENDIENTES, []);
    while (pendientes.length) {
      const dia = pendientes[0];
      ultimo = await pedir('/hit?dia=' + encodeURIComponent(dia), {
        method: 'POST',
        keepalive: true,
      });
      pendientes = leerJSON(CLAVE_PENDIENTES, []);
      const i = pendientes.indexOf(dia);
      if (i !== -1) pendientes.splice(i, 1);
      guardarJSON(CLAVE_PENDIENTES, pendientes);
    }
    return ultimo;
  }

  function mostrar(d, desdeCache) {
    datos = d;
    datosDeHace = desdeCache || null;
    render();
  }

  async function iniciar() {
    if (!API_VISITAS || API_VISITAS.includes('CAMBIAR')) return; // sin configurar

    // Una visita por sesión, solo en la web publicada y nunca de
    // navegadores automatizados. Se apunta ANTES de enviarla, así que
    // si hay bloqueo queda guardada para la próxima vez.
    if (!yaContada() && !navigator.webdriver && location.hostname === HOST_WEB) {
      const pendientes = leerJSON(CLAVE_PENDIENTES, []);
      pendientes.push(hoyMadrid());
      guardarJSON(CLAVE_PENDIENTES, pendientes.slice(-MAX_PENDIENTES));
      marcarContada();
    }

    try {
      const d = (await enviarPendientes()) || (await pedir('/stats'));
      guardarJSON(CLAVE_CACHE, { datos: d, ts: Date.now() });
      mostrar(d);
    } catch (e) {
      // Sin respuesta (fallo de red o timeout) = casi seguro un bloqueo de
      // LaLiga: se avisa. Si el Worker respondió con un error HTTP (e es
      // un número), no es un bloqueo y no se culpa a nadie.
      bloqueado = typeof e !== 'number';
      const cache = leerJSON(CLAVE_CACHE, null);
      if (cache && cache.datos) mostrar(cache.datos, cache.ts);
      else render();
    }
  }

  iniciar();
})();
