/* =====================================================
   js/penas.js
   Página penas.html: peñas del Real Oviedo (oficiales y no
   oficiales) agrupadas por país, comunidad, provincia y
   municipio, con mapa, enlace a Google Maps y contacto.

   - Datos: js/data-penas.js (window.PENAS).
   - Logos: img/penas/{codigo}.webp. Si no existe, se pinta un
     escudo con las iniciales de la peña.
   - Mapa: Leaflet + OpenStreetMap (gratis, sin clave).
   ===================================================== */

(function () {
  const cont = document.getElementById('penasApp');
  if (!cont || !Array.isArray(window.PENAS)) return;

  const LEAFLET_CSS =
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css';
  const LEAFLET_JS =
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js';
  const ESPANA = 'España';
  const ASTURIAS = 'Principado de Asturias';
  const COORDS = window.COORDS_LUGARES_PENAS || {};
  const FUENTES = window.FUENTES_PENAS || {};

  const esc = (t) =>
    String(t ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const norm = (t) =>
    String(t || '')
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .toLowerCase();

  const cmp = (a, b) => a.localeCompare(b, 'es', { sensitivity: 'base' });

  // ── Datos preparados ─────────────────────────────────
  const PENAS = window.PENAS.map((p) => {
    const lugar = p.localidad || p.municipio;
    let lat = p.lat;
    let lng = p.lng;
    let aprox = false;
    if (typeof lat !== 'number' || typeof lng !== 'number') {
      const c = COORDS[lugar] || COORDS[p.municipio];
      if (c) {
        [lat, lng] = c;
        aprox = true;
      } else {
        lat = lng = null;
      }
    }
    return {
      ...p,
      pais: p.pais || ESPANA,
      comunidad: p.comunidad || p.pais || '',
      provincia: p.provincia || '',
      municipio: p.municipio || p.localidad || '',
      oficial: p.oficial !== false,
      lat,
      lng,
      aprox,
      texto: norm(
        [p.nombre, p.sede, p.direccion, p.localidad, p.municipio, p.provincia, p.comunidad, p.pais, p.nota].join(' '),
      ),
    };
  });

  // Desplaza un poco los puntos aproximados que caen en el mismo sitio
  // (p. ej. todas las peñas de Oviedo sin dirección exacta) para que no
  // se tapen unos a otros.
  (function repartirPuntos() {
    const porSitio = {};
    PENAS.forEach((p) => {
      if (p.lat == null) return;
      const k = `${p.lat.toFixed(4)},${p.lng.toFixed(4)}`;
      (porSitio[k] = porSitio[k] || []).push(p);
    });
    Object.values(porSitio).forEach((grupo) => {
      if (grupo.length < 2) return;
      grupo.forEach((p, i) => {
        // espiral: cada vuelta un poco más lejos
        const ang = i * 2.4;
        const r = 0.0012 * Math.sqrt(i + 1);
        p.lat += r * Math.cos(ang);
        p.lng += r * Math.sin(ang) * 1.35;
        p.aprox = true;
      });
    });
  })();

  // ── Utilidades de presentación ───────────────────────
  function iniciales(nombre) {
    const sobran = new Set(['pena', 'azul', 'oviedista', 'de', 'del', 'la', 'el', 'los', 'las', 'y']);
    const palabras = String(nombre)
      .replace(/[«»"'().]/g, ' ')
      .split(/\s+/)
      .filter(Boolean);
    const utiles = palabras.filter((w) => !sobran.has(norm(w)));
    const base = utiles.length ? utiles : palabras;
    return base
      .slice(0, 2)
      .map((w) => w[0])
      .join('')
      .toUpperCase();
  }

  function lugarTexto(p) {
    const partes = [];
    if (p.localidad && p.localidad !== p.municipio) partes.push(p.localidad);
    if (p.municipio) partes.push(p.municipio);
    if (p.pais === ESPANA) {
      if (p.provincia && p.provincia !== p.municipio) partes.push(p.provincia);
    } else {
      if (p.comunidad && p.comunidad !== p.municipio) partes.push(p.comunidad);
      partes.push(p.pais);
    }
    return partes.join(', ');
  }

  function urlMaps(p) {
    const partes = [];
    if (p.sede) partes.push(p.sede);
    if (p.direccion) partes.push(p.direccion);
    if (!p.sede && !p.direccion) partes.push(p.nombre);
    if (p.cp) partes.push(p.cp);
    partes.push(p.localidad || p.municipio);
    if (p.provincia && p.provincia !== p.municipio) partes.push(p.provincia);
    partes.push(p.pais);
    return (
      'https://www.google.com/maps/search/?api=1&query=' +
      encodeURIComponent(partes.filter(Boolean).join(', '))
    );
  }

  function urlFuente(p) {
    if (!p.fuente) return null;
    if (/^https?:\/\//.test(p.fuente)) return p.fuente;
    return FUENTES[p.fuente] || null;
  }

  const telHref = (t) => 'tel:' + String(t).replace(/[^\d+]/g, '');

  function escudo(p) {
    return `<div class="pn-escudo" data-ini="${esc(iniciales(p.nombre))}">
      <img src="img/penas/${esc(p.codigo)}.webp" alt="Escudo de ${esc(p.nombre)}" loading="lazy"
        onerror="this.remove()" />
    </div>`;
  }

  function etiquetas(p) {
    const t = [];
    t.push(
      p.oficial
        ? '<span class="pn-tag pn-tag-ofi"><i class="fas fa-check"></i> Oficial</span>'
        : '<span class="pn-tag pn-tag-nof">No oficial</span>',
    );
    if (p.federada === true) t.push('<span class="pn-tag pn-tag-fed">Federada APARO</span>');
    else if (p.federada === false && p.oficial)
      t.push('<span class="pn-tag pn-tag-nofed">No asociada a la APARO</span>');
    return t.join('');
  }

  function tarjeta(p) {
    const datos = [];
    if (p.sede) datos.push(`<li><i class="fas fa-beer-mug-empty"></i><span>${esc(p.sede)}</span></li>`);
    if (p.direccion || p.cp)
      datos.push(
        `<li><i class="fas fa-location-dot"></i><span>${esc([p.direccion, p.cp].filter(Boolean).join(' · '))}</span></li>`,
      );
    datos.push(`<li><i class="fas fa-city"></i><span>${esc(lugarTexto(p))}</span></li>`);
    if (p.telefono)
      datos.push(
        `<li><i class="fas fa-phone"></i><a href="${telHref(p.telefono)}">${esc(p.telefono)}</a></li>`,
      );
    if (p.email)
      datos.push(
        `<li><i class="fas fa-envelope"></i><a href="mailto:${esc(p.email)}">${esc(p.email)}</a></li>`,
      );
    const extra = [];
    if (p.fundada) extra.push(`Fundada en ${p.fundada}`);
    if (p.socios) extra.push(`${p.socios} socios aprox.`);
    if (p.nota) extra.push(p.nota);

    const botones = [
      `<a class="pn-btn pn-btn-maps" href="${urlMaps(p)}" target="_blank" rel="noopener"><i class="fas fa-route"></i> Cómo llegar</a>`,
    ];
    if (p.telefono)
      botones.push(`<a class="pn-btn" href="${telHref(p.telefono)}"><i class="fas fa-phone"></i> Llamar</a>`);
    if (p.web)
      botones.push(
        `<a class="pn-btn" href="${esc(p.web)}" target="_blank" rel="noopener"><i class="fas fa-globe"></i> Web</a>`,
      );
    if (p.lat != null)
      botones.push(
        `<button type="button" class="pn-btn pn-btn-mapa" data-codigo="${esc(p.codigo)}"><i class="fas fa-map-pin"></i> En el mapa</button>`,
      );

    const fuente = urlFuente(p);
    return `<article class="pn-tarjeta${p.oficial ? '' : ' pn-no-oficial'}" id="pena-${esc(p.codigo)}">
      <div class="pn-tarjeta-cab">
        ${escudo(p)}
        <div>
          <h3>${esc(p.nombre)}</h3>
          <div class="pn-tags">${etiquetas(p)}</div>
        </div>
      </div>
      <ul class="pn-datos">${datos.join('')}</ul>
      ${extra.length ? `<p class="pn-extra">${esc(extra.join(' · '))}</p>` : ''}
      <div class="pn-botones">${botones.join('')}</div>
      ${fuente ? `<a class="pn-fuente" href="${esc(fuente)}" target="_blank" rel="noopener">Fuente</a>` : ''}
    </article>`;
  }

  // ── Filtros ──────────────────────────────────────────
  const $ = (id) => document.getElementById(id);
  const selTipo = $('penasTipo');
  const selPais = $('penasPais');
  const selCom = $('penasComunidad');
  const selProv = $('penasProvincia');
  const selMun = $('penasMunicipio');
  const inpBuscar = $('penasBuscar');

  function cumpleTipo(p) {
    switch (selTipo.value) {
      case 'oficial':
        return p.oficial;
      case 'federada':
        return p.federada === true;
      case 'no-oficial':
        return !p.oficial;
      default:
        return true;
    }
  }

  function rellenar(sel, valores, textoTodos) {
    const antes = sel.value;
    sel.innerHTML =
      `<option value="">${textoTodos}</option>` +
      valores.map((v) => `<option value="${esc(v)}">${esc(v)}</option>`).join('');
    sel.value = valores.includes(antes) ? antes : '';
    sel.disabled = valores.length === 0;
  }

  const unicos = (arr) => [...new Set(arr.filter(Boolean))];

  function ordenarPaises(lista) {
    return lista.sort((a, b) => (a === ESPANA ? -1 : b === ESPANA ? 1 : cmp(a, b)));
  }
  function ordenarComunidades(lista) {
    return lista.sort((a, b) => (a === ASTURIAS ? -1 : b === ASTURIAS ? 1 : cmp(a, b)));
  }

  function actualizarSelects() {
    const base = PENAS.filter(cumpleTipo);
    rellenar(selPais, ordenarPaises(unicos(base.map((p) => p.pais))), 'Todos los países');
    const b1 = base.filter((p) => !selPais.value || p.pais === selPais.value);
    rellenar(
      selCom,
      ordenarComunidades(unicos(b1.map((p) => p.comunidad))),
      selPais.value && selPais.value !== ESPANA ? 'Todas las regiones' : 'Todas las comunidades',
    );
    const b2 = b1.filter((p) => !selCom.value || p.comunidad === selCom.value);
    rellenar(selProv, unicos(b2.map((p) => p.provincia)).sort(cmp), 'Todas las provincias');
    const b3 = b2.filter((p) => !selProv.value || p.provincia === selProv.value);
    rellenar(selMun, unicos(b3.map((p) => p.municipio)).sort(cmp), 'Todos los municipios');
  }

  function filtradas() {
    const q = norm(inpBuscar.value.trim());
    return PENAS.filter(
      (p) =>
        cumpleTipo(p) &&
        (!selPais.value || p.pais === selPais.value) &&
        (!selCom.value || p.comunidad === selCom.value) &&
        (!selProv.value || p.provincia === selProv.value) &&
        (!selMun.value || p.municipio === selMun.value) &&
        (!q || q.split(/\s+/).every((t) => p.texto.includes(t))),
    );
  }

  // ── Resumen ──────────────────────────────────────────
  function pintarResumen(lista) {
    const ofi = lista.filter((p) => p.oficial).length;
    const fed = lista.filter((p) => p.federada === true).length;
    const mun = unicos(lista.map((p) => p.pais + '|' + p.municipio)).length;
    const paises = unicos(lista.map((p) => p.pais)).length;
    $('penasResumen').innerHTML = [
      [lista.length, lista.length === 1 ? 'peña' : 'peñas'],
      [ofi, ofi === 1 ? 'oficial' : 'oficiales'],
      [fed, fed === 1 ? 'federada APARO' : 'federadas APARO'],
      [mun, mun === 1 ? 'municipio' : 'municipios'],
      [paises, paises === 1 ? 'país' : 'países'],
    ]
      .map(([n, t]) => `<div class="pn-dato"><b>${n}</b><span>${t}</span></div>`)
      .join('');
  }

  // ── Lista agrupada ───────────────────────────────────
  // España:     comunidad › provincia › municipio
  //             (si la comunidad tiene una sola provincia, se salta ese nivel)
  // Extranjero: país › municipio (con la región en el título)
  const agrupar = (lista, clave) =>
    lista.reduce((m, p) => {
      const k = clave(p);
      (m[k] = m[k] || []).push(p);
      return m;
    }, {});

  const cuenta = (n) => `<span class="pn-grupo-datos">${n} ${n === 1 ? 'peña' : 'peñas'}</span>`;
  const flecha = '<i class="fas fa-chevron-down pn-grupo-flecha"></i>';

  function bloqueMunicipios(lista, abrir) {
    const porMun = agrupar(lista, (p) => p.municipio);
    const nombres = Object.keys(porMun).sort((a, b) => porMun[b].length - porMun[a].length || cmp(a, b));
    return nombres
      .map((m) => {
        const ps = porMun[m].sort((a, b) => cmp(a.nombre, b.nombre));
        return `<details class="pn-grupo pn-subgrupo pn-municipio"${abrir ? ' open' : ''}>
          <summary><span class="pn-grupo-nombre"><i class="fas fa-location-dot"></i> ${esc(m)}</span>${cuenta(ps.length)}${flecha}</summary>
          <div class="pn-tarjetas">${ps.map(tarjeta).join('')}</div>
        </details>`;
      })
      .join('');
  }

  function pintarLista(lista) {
    const caja = $('penasLista');
    if (!lista.length) {
      caja.innerHTML = '<p class="pn-vacio">No hay peñas con esos filtros.</p>';
      return;
    }
    const pocas = lista.length <= 6;
    const html = [];

    // España por comunidades
    const esp = lista.filter((p) => p.pais === ESPANA);
    const porCom = agrupar(esp, (p) => p.comunidad);
    ordenarComunidades(Object.keys(porCom)).forEach((com) => {
      const ps = porCom[com];
      const porProv = agrupar(ps, (p) => p.provincia || '—');
      const provs = Object.keys(porProv).sort(cmp);
      const abrir = pocas || com === ASTURIAS || Object.keys(porCom).length === 1;
      let cuerpo;
      let titulo = esc(com);
      if (provs.length === 1) {
        if (provs[0] !== com && provs[0] !== '—') titulo += ` <small>(${esc(provs[0])})</small>`;
        cuerpo = bloqueMunicipios(ps, pocas);
      } else {
        cuerpo = provs
          .map(
            (pr) => `<details class="pn-grupo pn-subgrupo"${pocas ? ' open' : ''}>
              <summary><span class="pn-grupo-nombre">${esc(pr)}</span>${cuenta(porProv[pr].length)}${flecha}</summary>
              <div class="pn-grupo-cuerpo">${bloqueMunicipios(porProv[pr], pocas)}</div>
            </details>`,
          )
          .join('');
      }
      html.push(`<details class="pn-grupo"${abrir ? ' open' : ''}>
        <summary><span class="pn-grupo-nombre">${titulo}</span>${cuenta(ps.length)}${flecha}</summary>
        <div class="pn-grupo-cuerpo">${cuerpo}</div>
      </details>`);
    });

    // Extranjero por países
    const fuera = lista.filter((p) => p.pais !== ESPANA);
    if (fuera.length) {
      const porPais = agrupar(fuera, (p) => p.pais);
      const cuerpo = Object.keys(porPais)
        .sort(cmp)
        .map(
          (pa) => `<details class="pn-grupo pn-subgrupo"${pocas ? ' open' : ''}>
            <summary><span class="pn-grupo-nombre"><i class="fas fa-earth-europe"></i> ${esc(pa)}</span>${cuenta(porPais[pa].length)}${flecha}</summary>
            <div class="pn-grupo-cuerpo">${bloqueMunicipios(porPais[pa], true)}</div>
          </details>`,
        )
        .join('');
      html.push(`<details class="pn-grupo"${pocas || !esp.length ? ' open' : ''}>
        <summary><span class="pn-grupo-nombre">Fuera de España</span>${cuenta(fuera.length)}${flecha}</summary>
        <div class="pn-grupo-cuerpo">${cuerpo}</div>
      </details>`);
    }
    caja.innerHTML = html.join('');
  }

  // ── Mapa ─────────────────────────────────────────────
  let mapa = null;
  let capaPuntos = null;
  const marcadores = {};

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

  function popup(p) {
    return `<div class="pn-popup">
      <h3>${esc(p.nombre)}</h3>
      ${p.sede ? `<p><b>${esc(p.sede)}</b></p>` : ''}
      <p>${esc([p.direccion, lugarTexto(p)].filter(Boolean).join(' · '))}</p>
      ${p.aprox ? '<p class="pn-aprox">≈ ubicación aproximada</p>' : ''}
      <p><a href="${urlMaps(p)}" target="_blank" rel="noopener">Cómo llegar (Google Maps)</a>
      · <a href="#pena-${esc(p.codigo)}" class="pn-ir-ficha">Ver ficha</a></p>
    </div>`;
  }

  function pintarMapa(lista, encuadrar) {
    if (!mapa) return;
    capaPuntos.clearLayers();
    Object.keys(marcadores).forEach((k) => delete marcadores[k]);
    const puntos = [];
    lista.forEach((p) => {
      if (p.lat == null) return;
      const m = L.circleMarker([p.lat, p.lng], {
        radius: 8,
        weight: 2,
        color: '#fff',
        fillColor: p.oficial ? '#003DA5' : '#e0a800',
        fillOpacity: 0.92,
      }).bindPopup(popup(p));
      m.addTo(capaPuntos);
      marcadores[p.codigo] = m;
      puntos.push([p.lat, p.lng]);
    });
    if (encuadrar && puntos.length) {
      mapa.fitBounds(L.latLngBounds(puntos).pad(0.15), { maxZoom: 12 });
    }
  }

  // ── Capas del mapa: normal / satélite (como en campos.html) ──
  const CLAVE_CAPA = 'sc-penas-capa';
  let capasBase = null;

  function crearCapasBase() {
    const normal = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    });
    // Satélite de Esri (gratis, sin clave) + nombres de lugares encima
    const satelite = L.layerGroup([
      L.tileLayer(
        'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
        { maxZoom: 19, attribution: 'Imágenes &copy; Esri, Maxar, Earthstar Geographics' },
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
    document.querySelectorAll('.pn-capa-btn').forEach((b) => {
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

  const VISTAS = {
    asturias: [[43.0, -7.2], [43.7, -4.5]],
    espana: [[35.8, -9.6], [44.0, 4.4]],
    mundo: [[-40, -125], [60, 30]],
  };

  function iniciarMapa() {
    cargarLeaflet()
      .then(() => {
        mapa = L.map('penasMapa', { scrollWheelZoom: false });
        capasBase = crearCapasBase();
        ponerCapa(capaGuardada());
        document.querySelectorAll('.pn-capa-btn').forEach((b) =>
          b.addEventListener('click', () => ponerCapa(b.dataset.capa)),
        );
        capaPuntos = L.layerGroup().addTo(mapa);
        mapa.fitBounds(VISTAS.asturias);
        pintarMapa(filtradas(), false);
        $('penasVerAsturias').onclick = () => mapa.fitBounds(VISTAS.asturias);
        $('penasVerEspana').onclick = () => mapa.fitBounds(VISTAS.espana);
        $('penasVerMundo').onclick = () => mapa.fitBounds(VISTAS.mundo);
      })
      .catch(() => {
        $('penasMapa').innerHTML = '<p class="pn-vacio">No se pudo cargar el mapa.</p>';
      });
  }

  // ── Eventos ──────────────────────────────────────────
  function refrescar(encuadrar) {
    const lista = filtradas();
    pintarResumen(lista);
    pintarLista(lista);
    pintarMapa(lista, encuadrar);
  }

  [selTipo, selPais, selCom, selProv, selMun].forEach((sel) =>
    sel.addEventListener('change', () => {
      actualizarSelects();
      refrescar(true);
    }),
  );
  let tBuscar = null;
  inpBuscar.addEventListener('input', () => {
    clearTimeout(tBuscar);
    tBuscar = setTimeout(() => refrescar(false), 150);
  });

  $('penasDesplegar').onclick = () =>
    cont.querySelectorAll('#penasLista details').forEach((d) => (d.open = true));
  $('penasPlegar').onclick = () =>
    cont.querySelectorAll('#penasLista details').forEach((d) => (d.open = false));

  // "En el mapa": centra el punto y abre su globo
  $('penasLista').addEventListener('click', (e) => {
    const b = e.target.closest('.pn-btn-mapa');
    if (!b || !mapa) return;
    const m = marcadores[b.dataset.codigo];
    if (!m) return;
    $('penasMapa').scrollIntoView({ behavior: 'smooth', block: 'center' });
    mapa.setView(m.getLatLng(), Math.max(mapa.getZoom(), 14));
    m.openPopup();
  });

  // "Ver ficha" desde el globo del mapa: abre sus desplegables
  $('penasMapa').addEventListener('click', (e) => {
    const a = e.target.closest('.pn-ir-ficha');
    if (!a) return;
    e.preventDefault();
    const ficha = document.querySelector(a.getAttribute('href'));
    if (!ficha) return;
    for (let d = ficha.closest('details'); d; d = d.parentElement.closest('details')) d.open = true;
    ficha.scrollIntoView({ behavior: 'smooth', block: 'center' });
    ficha.classList.add('pn-resaltada');
    setTimeout(() => ficha.classList.remove('pn-resaltada'), 1800);
  });

  // ?municipio=Gijón o #pena-codigo en la URL
  const params = new URLSearchParams(location.search);
  actualizarSelects();
  ['pais', 'comunidad', 'provincia', 'municipio'].forEach((k, i) => {
    const v = params.get(k);
    const sel = [selPais, selCom, selProv, selMun][i];
    if (v && [...sel.options].some((o) => o.value === v)) {
      sel.value = v;
      actualizarSelects();
    }
  });
  refrescar(false);
  iniciarMapa();

  if (location.hash.startsWith('#pena-')) {
    const ficha = document.querySelector(location.hash);
    if (ficha) {
      for (let d = ficha.closest('details'); d; d = d.parentElement.closest('details')) d.open = true;
      setTimeout(() => ficha.scrollIntoView({ block: 'center' }), 300);
    }
  }
})();
