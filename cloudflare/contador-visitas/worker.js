/* ===================================
   CONTADOR DE VISITAS — Cloudflare Worker
   Sangre Carbayona

   Endpoints:
     POST /hit    -> suma una visita (país + día) y devuelve las estadísticas
                     ?dia=AAAA-MM-DD opcional: visita que no se pudo enviar
                     en su momento (bloqueos de LaLiga) y llega más tarde;
                     se acepta hasta MAX_DIAS_ATRAS días atrás
     GET  /stats  -> solo devuelve las estadísticas (cacheadas 30 s)
     GET  /ciudades?pais=ES -> ciudades/zonas aproximadas de ese país, con
                     coordenadas redondeadas (~1 km), para el mapa

   Necesita una base de datos D1 enlazada con el nombre de variable "DB"
   (ver LEEME.md). No guarda IPs ni nada personal: solo totales por país,
   por día y por ciudad aproximada (la que Cloudflare deduce de la IP).
   La tabla de ciudades la crea el propio Worker la primera vez.
   =================================== */

// Solo cuentan las visitas que vengan de la web publicada.
const ORIGEN_WEB = 'https://taramunde.github.io';

// Orígenes a los que se les deja LEER las estadísticas (la web y pruebas
// en local con Live Server, etc.). Desde local se ven, pero no cuentan.
const ORIGENES_LECTURA = [
  ORIGEN_WEB,
  'http://localhost',
  'http://127.0.0.1',
];

// Bots, crawlers y previsualizadores de enlaces: no cuentan como visita.
const BOTS =
  /bot|crawl|spider|slurp|facebookexternalhit|whatsapp|telegram|discord|preview|headless|lighthouse|pagespeed|curl|wget|python|axios|node-fetch|go-http/i;

const MAX_PAISES = 10;
const MAX_CIUDADES = 60;
const MAX_DIAS_ATRAS = 30;

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    const cors = cabecerasCors(origin);

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: cors });
    }

    const url = new URL(request.url);

    try {
      if (url.pathname === '/hit' && request.method === 'POST') {
        const ua = request.headers.get('User-Agent') || '';
        if (origin === ORIGEN_WEB && !BOTS.test(ua)) {
          const pais = normalizarPais(request.cf && request.cf.country);
          const dia = diaValido(url.searchParams.get('dia'));
          await env.DB.batch([
            env.DB.prepare(
              'INSERT INTO visitas_pais (pais, total) VALUES (?1, 1) ' +
                'ON CONFLICT(pais) DO UPDATE SET total = total + 1',
            ).bind(pais),
            env.DB.prepare(
              'INSERT INTO visitas_dia (dia, total) VALUES (?1, 1) ' +
                'ON CONFLICT(dia) DO UPDATE SET total = total + 1',
            ).bind(dia),
          ]);
          // Aparte y sin que un fallo aquí estropee el contador principal.
          try {
            await sumarCiudad(env, pais, request.cf || {});
          } catch (err) {
            console.error('ciudad', err);
          }
        }
        return responderJson(await estadisticas(env), cors, 'no-store');
      }

      if (url.pathname === '/stats' && request.method === 'GET') {
        return responderJson(
          await estadisticas(env),
          cors,
          'public, max-age=30',
        );
      }

      if (url.pathname === '/ciudades' && request.method === 'GET') {
        const pais = normalizarPais(
          (url.searchParams.get('pais') || '').toUpperCase(),
        );
        return responderJson(
          await ciudades(env, pais),
          cors,
          'public, max-age=60',
        );
      }

      return new Response('No encontrado', { status: 404, headers: cors });
    } catch (err) {
      console.error(err);
      return responderJson({ error: 'error' }, cors, 'no-store', 500);
    }
  },
};

async function estadisticas(env) {
  const dia = hoyMadrid();
  const [paises, resumen, hoy, desde] = await env.DB.batch([
    env.DB.prepare(
      'SELECT pais, total FROM visitas_pais ORDER BY total DESC LIMIT ?1',
    ).bind(MAX_PAISES),
    env.DB.prepare(
      'SELECT COALESCE(SUM(total), 0) AS total, COUNT(*) AS num FROM visitas_pais',
    ),
    env.DB.prepare('SELECT total FROM visitas_dia WHERE dia = ?1').bind(dia),
    env.DB.prepare('SELECT MIN(dia) AS desde FROM visitas_dia'),
  ]);

  const r = resumen.results[0] || {};
  return {
    total: r.total || 0,
    numPaises: r.num || 0,
    hoy: (hoy.results[0] && hoy.results[0].total) || 0,
    desde: (desde.results[0] && desde.results[0].desde) || null,
    paises: paises.results,
  };
}

// ---------- Ciudades (mapa) ----------

let tablaCiudadesLista = false;

async function asegurarTablaCiudades(env) {
  if (tablaCiudadesLista) return;
  await env.DB.prepare(
    'CREATE TABLE IF NOT EXISTS visitas_ciudad (' +
      'pais TEXT NOT NULL, region TEXT NOT NULL, ciudad TEXT NOT NULL, ' +
      'lat REAL, lon REAL, total INTEGER NOT NULL DEFAULT 0, ' +
      'PRIMARY KEY (pais, region, ciudad))',
  ).run();
  tablaCiudadesLista = true;
}

// Cloudflare deduce ciudad, región y coordenadas de la IP (aproximado).
// Las coordenadas (las del centro de la ciudad que da Cloudflare, no las
// de la persona) se redondean a 2 decimales (~1 km): solo sirven para
// pintar el punto en el mapa.
async function sumarCiudad(env, pais, cf) {
  if (pais === 'XX') return;
  const ciudad = limpiarTexto(cf.city);
  const region = limpiarTexto(cf.region);
  if (!ciudad && !region) return;
  const lat = redondear(cf.latitude);
  const lon = redondear(cf.longitude);
  await asegurarTablaCiudades(env);
  await env.DB.prepare(
    'INSERT INTO visitas_ciudad (pais, region, ciudad, lat, lon, total) ' +
      'VALUES (?1, ?2, ?3, ?4, ?5, 1) ' +
      'ON CONFLICT(pais, region, ciudad) DO UPDATE SET total = total + 1, ' +
      'lat = COALESCE(excluded.lat, lat), lon = COALESCE(excluded.lon, lon)',
  )
    .bind(pais, region, ciudad, lat, lon)
    .run();
}

async function ciudades(env, pais) {
  await asegurarTablaCiudades(env);
  const res = await env.DB.prepare(
    'SELECT ciudad, region, lat, lon, total FROM visitas_ciudad ' +
      'WHERE pais = ?1 ORDER BY total DESC LIMIT ?2',
  )
    .bind(pais, MAX_CIUDADES)
    .all();
  return { pais, ciudades: res.results || [] };
}

function limpiarTexto(t) {
  return String(t || '').trim().slice(0, 80);
}

function redondear(n) {
  const v = parseFloat(n);
  return Number.isFinite(v) ? Math.round(v * 100) / 100 : null;
}

// Cloudflare da 'XX' si no sabe el país y 'T1' para la red Tor.
function normalizarPais(codigo) {
  return /^[A-Z]{2}$/.test(codigo || '') && codigo !== 'T1' ? codigo : 'XX';
}

// Fecha en hora de Madrid, formato AAAA-MM-DD (por defecto, hoy).
function hoyMadrid(fecha = new Date()) {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Madrid',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(fecha);
}

// El día que manda la web para una visita atrasada, si es razonable
// (entre hace MAX_DIAS_ATRAS días y hoy). Si no, cuenta como de hoy.
function diaValido(dia) {
  const hoy = hoyMadrid();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dia || '')) return hoy;
  const minimo = hoyMadrid(new Date(Date.now() - MAX_DIAS_ATRAS * 86400000));
  return dia >= minimo && dia <= hoy ? dia : hoy;
}

function cabecerasCors(origin) {
  const permitido = ORIGENES_LECTURA.some(
    (o) => origin === o || origin.startsWith(o + ':'),
  );
  return {
    'Access-Control-Allow-Origin': permitido ? origin : ORIGEN_WEB,
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Max-Age': '86400',
    Vary: 'Origin',
  };
}

function responderJson(datos, cors, cache, status = 200) {
  return new Response(JSON.stringify(datos), {
    status,
    headers: {
      ...cors,
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': cache,
    },
  });
}
