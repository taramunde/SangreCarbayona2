-- Contador de visitas de Sangre Carbayona (Cloudflare D1)
-- Solo se guardan totales agregados: ni IPs, ni cookies, ni nada que
-- identifique a nadie. El país lo pone Cloudflare (código ISO de 2 letras).

CREATE TABLE IF NOT EXISTS visitas_pais (
  pais  TEXT PRIMARY KEY,          -- 'ES', 'AR', 'MX'... ('XX' = desconocido)
  total INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS visitas_dia (
  dia   TEXT PRIMARY KEY,          -- 'AAAA-MM-DD' (hora de Madrid)
  total INTEGER NOT NULL DEFAULT 0
);

-- Ciudad / zona aproximada (la deduce Cloudflare de la IP; la IP no se
-- guarda). Coordenadas redondeadas a ~10 km, solo para el mapa.
-- El Worker crea esta tabla solo si no existe, no hace falta pegarla.
CREATE TABLE IF NOT EXISTS visitas_ciudad (
  pais   TEXT NOT NULL,
  region TEXT NOT NULL,            -- 'Asturias', 'Madrid'... ('' si no se sabe)
  ciudad TEXT NOT NULL,            -- 'Oviedo', 'Gijón'... ('' si no se sabe)
  lat    REAL,
  lon    REAL,
  total  INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (pais, region, ciudad)
);
