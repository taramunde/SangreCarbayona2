# Guía de mantenimiento — Sangre Carbayona 2

Este documento explica, archivo a archivo, cómo meter o cambiar datos en la
web: jugadores, partidos, estadios, historia, palmarés, derbis, noticias,
vídeos, y qué hay que tocar si el club asciende o desciende de categoría.

Está pensado para consultarlo cuando necesites hacer un cambio y no
recuerdes en qué archivo va o qué formato exacto lleva. **No hace falta
que sepas programar** para la mayoría de estos cambios: son objetos de
datos con una forma fija, solo hay que copiar un bloque existente y
cambiar los valores.

> Cada vez que termines de editar algo, guarda y ejecuta **`npm run
> subir`** desde la terminal (en la carpeta del proyecto): regenera las
> páginas Y lo sube todo a GitHub en un solo paso — es el comando que
> deberías usar casi siempre. `npm run generar` solo regenera en local
> sin subir nada; úsalo únicamente si quieres previsualizar antes de
> subir.

---

## Índice

1. [Dos cosas que hay que recordar siempre](#1-dos-cosas-que-hay-que-recordar-siempre)
2. [Jugadores y entrenadores (temporada actual e histórico)](#2-jugadores-y-entrenadores-temporada-actual-e-histórico)
3. [Datos de cada partido (el campo más importante)](#3-datos-de-cada-partido-el-campo-más-importante)
4. [Clasificación y calendario de la categoría](#4-clasificación-y-calendario-de-la-categoría)
5. [Alineación del próximo partido](#5-alineación-del-próximo-partido)
6. [Cambiar de categoría (ascenso o descenso)](#6-cambiar-de-categoría-ascenso-o-descenso) ⚠️
7. [Cómo Llegar (estadios rivales)](#7-cómo-llegar-estadios-rivales)
8. [Palmarés](#8-palmarés)
9. [Historia del club](#9-historia-del-club)
10. [Derbis Asturianos](#10-derbis-asturianos)
11. [Oviesportinguistas](#11-oviesportinguistas)
12. [Noticias](#12-noticias)
13. [Vídeos (resúmenes)](#13-vídeos-resúmenes)
14. [Buscador avanzado](#14-buscador-avanzado)
15. [Imágenes de cabecera de cada sección](#15-imágenes-de-cabecera-de-cada-sección)
16. [Añadir una página nueva al menú](#16-añadir-una-página-nueva-al-menú)
17. [Traducciones (español/inglés)](#17-traducciones-españolinglés)
18. [Generar, formatear y subir los cambios](#18-generar-formatear-y-subir-los-cambios)
19. [Si aparece un conflicto al hacer git pull](#19-si-aparece-un-conflicto-al-hacer-git-pull)
20. [Goles en propia puerta y goles sin autor](#20-goles-en-propia-puerta-y-goles-sin-autor)
21. [Precedentes contra el rival](#21-precedentes-contra-el-rival)
22. [Revisar que cada partido diga lo mismo en todas las fichas](#22-revisar-que-cada-partido-diga-lo-mismo-en-todas-las-fichas)
23. [Peñas](#23-peñas)
24. [Revisar todo antes de subir](#24-revisar-todo-antes-de-subir)

---

## 1. Dos cosas que hay que recordar siempre

### ⚠️ En los porteros, "goles" significa goles ENCAJADOS, no marcados

En el objeto de cada partido (ver sección 3), el campo `goles` normalmente
es "goles marcados por el jugador". Pero si el jugador es un **portero**
(`posicion: "Portero"` en su ficha maestra), ese mismo campo pasa a
significar **goles encajados por el equipo** en ese partido. Es una
diferencia de significado según la posición, no un error. Ya nos
confundimos con esto dos veces en el proyecto — si algún día un portero
"marca muchos goles" según los datos, revisa si en realidad son los
encajados.

### Después de editar datos, hay que regenerar

Editar `js/data-historico.js`, `js/data-temporada-actual.js`, etc. **no
actualiza las páginas de fichas por sí solo**. Hace falta ejecutar
`npm run subir` para que se reescriban todos los HTML de `/fichas/` y el
`sitemap.xml` a partir de los datos nuevos, y además se suban a GitHub
(ver sección 18). Si solo quieres previsualizar en local sin subir
todavía, usa `npm run generar`.

---

## 2. Jugadores y entrenadores (temporada actual e histórico)

Cada jugador tiene **dos partes** separadas que hay que mantener
coherentes entre sí (mismo `codigo`):

### a) Ficha maestra — `js/data-jugadores.js`

Datos que no cambian partido a partido: nombre, foto, posición,
nacionalidad... Se guardan en `CLUB_DATA.jugadoresMaestro`, con el
`codigo` del jugador como clave:

```js
'haissem-hassan': {
  nombre: 'Haissem',
  apellidos: 'Hassan',
  nombreCompleto: 'Haissem Hassan',
  apodo: 'Hassan',
  posicion: 'Centrocampista',
  posicionCorta: 'MC',
  altura: 1.78,
  nacionalidad: ['Española'],
  lugarNacimiento: 'Oviedo',
  provinciaNacimiento: 'Asturias',
  fechaNacimiento: '1998-03-12',
  imagen: 'img/jugadores/Hassan.webp',
},
```

Para entrenadores es igual pero en `CLUB_DATA.entrenadorMaestro`, con
`cargo` en vez de `posicion` (y a veces `seleccionComoEntrenador` si ha
dirigido a una selección nacional).

- **Imagen**: si la tienes subida al proyecto, usa una ruta local
  (`img/jugadores/Nombre.webp`). Si no, puedes usar una URL externa
  (`https://i.postimg.cc/...` o `https://i.ibb.co/...`) como se hace con
  varios jugadores ya en el archivo — son servicios gratuitos de
  alojamiento de imágenes.

### b) Partidos de la temporada — `js/data-temporada-actual.js` (actual) o `js/data-historico.js` (temporadas pasadas)

Aquí es donde se mete, temporada a temporada, quién estuvo en la
plantilla y **qué partidos jugó cada uno** (ver sección 3 para el detalle
de cada partido):

```js
CLUB_DATA.temporadas['2026-27'] = {
  competicion: 'Segunda División',
  grupo: 'null',
  estadisticasEquipo: {}, // Se calcula solo, no tocar a mano
  jugadores: [
    {
      id: 'haissem-hassan',
      codigo: 'haissem-hassan', // debe coincidir con jugadoresMaestro
      dorsal: 8,
      enClubDesde: '2023',
      contratoHasta: '2027',
      stats: {},
      partidos: [ /* ver sección 3 */ ],
    },
  ],
  cuerpoTecnico: [
    {
      codigo: 'julian-calero-fernandez',
      dorsal: '-',
      cargo: 'Entrenador',
      enClubDesde: '2026',
      contratoHasta: '2028',
    },
  ],
};
```

**`js/data-historico.js`** tiene el mismo formato, un bloque
`CLUB_DATA.temporadas['YYYY-YY'] = {...}` por cada temporada pasada. Para
añadir una temporada vieja nueva, copia el bloque de otra temporada y
cambia el año y los datos.

> Un jugador puede "no existir" en `jugadoresMaestro` todavía si es muy
> antiguo y no tienes su ficha completa — en ese caso solo saldrá con el
> código como nombre hasta que rellenes su ficha maestra.

### c) Temporadas pasadas desde Excel (lo más cómodo)

En vez de escribir a mano cada partido en `js/data-historico.js`, se
puede rellenar un Excel en el que **cada partido se escribe una sola
vez** y luego, por cada jugador, solo se pone en qué partidos jugó:

```
npm run plantilla-partidos -- 2007-08
```

Crea `excel/partidos-2007-08.xlsx`. Si la temporada ya existe en la web,
sale **relleno con todo lo que ya hay** (partidos, plantilla y
actuaciones) para seguir desde ahí. Nunca pisa un Excel que ya exista
(con `--sobrescribir` sí). Hojas:

- **Temporada**: el año y, solo si la temporada es nueva, liga, grupo y
  posición final.
- **Partidos**: todos los partidos del equipo (liga, copa, ascenso), uno
  por fila, con su Nº. El resultado V/E/D sale solo (con penaltis, según
  la tanda). Columna *Entrenador* para saber quién dirigió cada partido.
- **Plantilla** y **Entrenadores**: nombre (desplegable con los de
  `data-jugadores.js`), código interno automático, dorsal, posición,
  años en el club y si causó baja o estaba cedido (y dónde).
- **Actuaciones**: una fila por jugador y partido jugado: el partido (se
  elige en un desplegable tipo "25 · J19 · 06/01/2008 · C.D. Cudillero 1-1
  Real Oviedo", buscando por fecha o rival), jugador, minutos, goles, asistencias, tarjetas (amarilla, roja
  directa, doble amarilla, o amarilla y luego roja directa) y goles en
  propia puerta. Fecha, partido y resultado aparecen solos para
  comprobar. Minutos vacíos = 90 (120 con prórroga). En **porteros**,
  "Goles" = goles encajados, y si se deja vacío y jugó entero se ponen
  solos los del rival.

Un Excel hecho con una versión anterior de la plantilla se pone al día
sin perder nada con:

```
npm run plantilla-partidos -- --desde "excel/partidos-2007-08.xlsx"
```

Con `--ordenar` además coloca las filas de Actuaciones de cada jugador
juntas y en orden de partido (no cambia ningún dato).

Para meterlo en la web:

```
npm run importar-partidos -- "excel/partidos-2007-08.xlsx"            (solo revisa)
npm run importar-partidos -- "excel/partidos-2007-08.xlsx" --aplicar  (escribe y regenera fichas)
npm run subir
```

La revisión avisa de partidos con Nº inexistente, jugadores que no están
en la plantilla, filas repetidas, goles de los jugadores que no cuadran
con el marcador, porteros cuyos encajados no cuadran, equipos con nombre
nuevo (¿errata?), y compara las estadísticas del equipo con las que hay
en la web. Al aplicar, la temporada se reescribe entera con lo que hay en
el Excel (por eso conviene crear el Excel desde la temporada existente);
si en la web hay jugadores de esa temporada que no están en el Excel, se
para y avisa.

---

## 3. Datos de cada partido (el campo más importante)

Cada partido dentro del array `partidos` de un jugador tiene esta forma:

```js
{
  id: 1,
  jornada: 7,
  competicion: 'Segunda División',
  fecha: '2026-10-06',
  local: 'Real Oviedo',
  visitante: 'Real Sporting de Gijón',
  golesLocal: 2,
  golesVisitante: 0,
  resultado: 'V',          // 'V' victoria, 'E' empate, 'D' derrota (desde el punto de vista del Oviedo)
  minutos: 90,
  goles: 0,                // Goles MARCADOS por el jugador — EXCEPTO en porteros, ver sección 1
  asistencias: 0,
  amarilla: false,
  roja: false,
}
```

Para partidos de Copa que se deciden por penaltis, añade además:

```js
  penaltisLocal: 4,
  penaltisVisitante: 2,
```

**Jornada en rondas de Copa**: en vez de un número, puede ser un texto
("Primera Ronda", "Dieciseisavos", "Final"...).

**Nombres de competición ya usados** (para no inventar variantes nuevas
por error): "Primera División", "Segunda División", "Segunda División B",
"Primera RFEF", "Copa de la Liga", "Supercopa", "Copa Federación",
"Promoción a 1ª", y para la Copa del Rey, el nombre cambia según el rey
de la época: "Copa del Rey (Alfonso XIII)" hasta 1930, "Copa de la
República" 1931-36, "Copa del Generalísimo" 1939-75, "Copa del Rey (Juan
Carlos I)" 1976 hasta el 19 de junio de 2014, "Copa del Rey (Felipe VI)"
desde entonces.

**Un mismo partido se repite en el `partidos[]` de cada jugador que lo
jugó** — no hay una lista única de partidos del equipo, cada jugador
lleva la suya. El buscador avanzado (sección 14) ya se encarga de juntar
todo eso solo; tú no tienes que deduplicar nada a mano.

---

## 4. Clasificación y calendario de la categoría

Archivo: **`js/clasificacion.js`**. Aquí viven los equipos rivales de la
categoría actual y el calendario completo de liga (no solo los partidos
del Oviedo).

### Lista de equipos (`equipos`)

```js
const equipos = [
  { nombre: 'Real Oviedo', escudo: 'img/escudos/realoviedo-2019-actualidad.webp' },
  { nombre: 'Real Sporting de Gijón', escudo: 'img/escudos/Sporting.webp' },
  // ...todos los equipos de la categoría
];
```

### Calendario de la liga (`enfrentamientos`)

```js
const enfrentamientos = [
  // Jornada 1 (16/08/2026)   ← comentario solo informativo, no se lee por código
  { equipo1: 'U.D. Almería', equipo2: 'C.D. Eldense', goles1: 3, goles2: 0 },
  // ...once partidos (o los que correspondan) por jornada
];
```

⚠️ **Muy importante**: la jornada de cada partido **no es un campo, se
calcula según la posición dentro del array** (bloques fijos de N
partidos, ver `POR_JORNADA` en `js/calendario.js`). Eso significa:

- Nunca muevas un partido de sitio en el array. Si un partido se
  **aplaza**, dale el campo `aplazado: true` y déjalo donde está:

  ```js
  { equipo1: 'Real Oviedo', equipo2: 'C.D. Eldense', goles1: null, goles2: null, aplazado: true },
  ```

  El sitio (home y calendario) lo señala como "Aplazado" y salta al
  siguiente partido real de forma automática. Cuando se juegue de
  verdad, solo rellena `goles1`/`goles2` con el resultado — no hace falta
  quitar `aplazado: true`, deja de tener efecto solo.

- Un partido que aún no se ha jugado lleva `goles1: null, goles2: null`.

### Fecha y hora de los partidos del Oviedo (`fecha` / `hora` / `aproximada`)

Solo en los partidos donde juega el Oviedo (no en el resto de la
liga) se puede añadir `fecha: 'AAAA-MM-DD'` y, si se sabe, `hora:
'HH:MM'`:

```js
{ equipo1: 'Real Oviedo', equipo2: 'C.D. Eldense', fecha: '2026-10-02', hora: '20:30', aproximada: false, goles1: 4, goles2: 1 },
```

- En un partido **ya jugado**, pon la fecha/hora real y `aproximada:
  false` — ya no va a cambiar.
- En un partido **todavía sin jugar**, aunque pongas la fecha oficial
  del calendario, dale `aproximada: true` — así en la web sale un
  aviso de "(aprox.)" recordando que todavía podría aplazarse o
  cambiar de horario. En cuanto se juegue de verdad, pásalo a `false`
  y ajusta la fecha si hizo falta.
- Si un partido de Oviedo no tiene `fecha`, simplemente no se muestra
  ninguna fecha para él (no rompe nada), pero conviene rellenarla en
  cuanto se sepa.

### Copa del Rey y otras eliminatorias (`partidosEspeciales`)

Archivo: **`js/calendario.js`**, constante `partidosEspeciales` (cerca
del principio del archivo). A diferencia de la liga, estos partidos sí
llevan la fecha real desde el principio (se anuncian de uno en uno):

```js
const partidosEspeciales = [
  {
    competicion: 'Copa del Rey',
    ronda: 'Primera Ronda',
    equipo1: 'Real Oviedo',
    equipo2: 'C.D. Numancia',
    fecha: '2026-10-28',
    hora: '20:00',
    goles1: null,
    goles2: null,
  },
];
```

Se coloca solo en su sitio en el Calendario (entre las dos jornadas de
liga que le correspondan según su fecha) y en el widget de "Próximo
Partido" de la portada, comparando fechas reales — no hay que decirle
dónde va.

Si el rival de esa eliminatoria **no juega en la categoría actual**
(por eso no tiene escudo en la lista `equipos`), añade su escudo en el
objeto `escudosExtra`, un poco más abajo en el mismo archivo:

```js
const escudosExtra = {
  'C.D. Numancia': 'img/escudos/Numancia.webp',
};
```

(sube antes la imagen a `img/escudos/`).

---

## 5. Alineación del próximo partido

Archivo: **`js/data-alineacion.js`**. Es el único archivo que hay que
tocar para la página `alineacion.html` — no hace falta abrir
`js/alineacion.js` para nada. El propio archivo lleva una guía de 7
pasos al principio con todo el detalle; aquí va el resumen:

1. En cuanto se anuncia el partido (aunque no haya once todavía):
   rellena `equipoLocal`, `equipoVisitante`, `competicion`, `jornada`,
   `estadio`, `fecha`, `hora`; deja `golesLocal`/`golesVisitante` en
   `null`, `estado: 'pendiente'` y `titulares`/`suplentes` en `[]`.
2. Cuando haya una alineación probable o la oficial: cambia `estado` a
   `'probable'` o `'confirmada'`, pon `formacion` (`'442'`, `'433'`,
   `'343'`, `'451'`, `'4141'`, `'4231'` o `'4132'`) y rellena `titulares` con un
   objeto por jugador: `{ slot: 'def1', jugadorId: '...' }`.
3. El `jugadorId` es el mismo id que usa el jugador en el resto del
   proyecto (búscalo por dorsal en `js/data-temporada-actual.js` si no
   lo recuerdas) — de ahí se cogen solas la foto y el nombre.
4. Para marcar al capitán, añade `capitan: true` a su objeto dentro de
   `titulares`.
5. `suplentes` es opcional: una lista simple de `jugadorId`.
6. Al terminar el partido, rellena `golesLocal`/`golesVisitante`.
7. Para el siguiente partido, se pisan todos los datos desde el punto 1
   — este archivo no guarda historial, siempre es el próximo/último
   partido.

---

## 6. Cambiar de categoría (ascenso o descenso) ⚠️

Esto es lo que más sitios toca a la vez. Lista de comprobación completa,
en orden:

1. **`js/data-club.js`** → `competicionActual` (ej. `'LaLiga Hypermotion'`
   o `'LaLiga EA Sports'`).
2. **`js/data-temporada-actual.js`** → el `competicion` del bloque de la
   temporada en curso (`CLUB_DATA.temporadas['XXXX-YY'].competicion`).
3. **`js/clasificacion.js`**:
   - Reemplaza el array `equipos` por los rivales de la nueva categoría
     (nombre + escudo; añade los escudos que falten en `img/escudos/`).
   - Reescribe `enfrentamientos` con el calendario nuevo.
   - Revisa `calcularZonaYDG()`: los cortes de posición para "ascenso
     directo" / "playoff" / "descenso" (Segunda) son distintos a los de
     Primera (zonas de Champions/Europa/Conference + descenso). Si vas a
     Primera, esta función y la leyenda (punto 5 de esta lista) hay que
     adaptarlas a puestos europeos en vez de ascenso.
4. **`js/calendario.js`** → constante `POR_JORNADA`: tiene que ser
   `(número de equipos de la categoría) / 2`. Con 22 equipos son 11
   partidos por jornada; con 20 equipos (Primera) serían 10. Si no
   cambias este número al cambiar de categoría, **la jornada de cada
   partido saldrá mal calculada**.
5. **Leyenda de la clasificación** — hay que cambiarla **en los dos
   sitios a la vez** (es fácil olvidarse de uno, ya nos pasó):
   - `clasificacion.html` (la tabla completa)
   - `index.html` (el widget pequeño de la portada)

   Los colores de los puntos (`.dot`) están repartidos en **dos**
   archivos — hay que tocar los dos para que no se desincronicen otra
   vez: `css/clasificacion.css` (la tabla completa de
   `clasificacion.html`) y `css/styles.css` (el widget pequeño de
   `index.html`, que no carga `clasificacion.css`). Si cambias a zonas
   europeas, habría que añadir ahí clases tipo `.dot.champions`,
   `.dot.europa`, etc. en ambos sitios.
6. **`js/data-estadios.js`** (sección "Cómo Llegar") → sustituir la lista
   de clubes por los de la nueva categoría (ver sección 7).
7. Los partidos que se vayan jugando a partir de ahora, con el
   `competicion` correcto de la nueva categoría (ver sección 3).

---

## 7. Cómo Llegar (estadios rivales)

Archivo: **`js/data-estadios.js`**. Un objeto por equipo:

```js
{
  equipo: 'Real Sporting de Gijón',
  escudo: 'img/escudos/Sporting.webp',
  estadio: 'Estadio El Molinón',
  ciudad: 'Gijón',
},
```

No hace falta dirección exacta ni coordenadas: el botón "Cómo llegar" usa
el nombre del estadio + la ciudad para abrir Google Maps directamente, así
que siempre acierta aunque no sepas la dirección postal exacta. Si en
algún momento consigues la dirección y el teléfono reales de un club (como
ya se hizo con el Bernabéu), puedes añadir `direccion` y `telefono` y se
mostrarán en la tarjeta — pero son opcionales.

---

## 8. Palmarés

Archivo: **`js/data-palmares.js`**. Dos listas —`nacionales` (títulos de
la RFEF) y `regionales` (época amateur, antes de la Liga)— más un objeto
`precedente` para menciones históricas que no cuentan como título del
club:

```js
{
  competicion: 'Segunda División',
  icono: 'fa-trophy',            // nombre de un icono de Font Awesome
  escudo: 'https://...',          // escudo de la época del primer título
  foto: '...', fotoPie: '...', fotoFuente: '...',  // opcional, solo si tienes una foto real verificada
  temporadas: ['1932-33', '1951-52', '1957-58', '1971-72', '1974-75'],
},
```

Para añadir un título nuevo, busca el bloque de su competición y añade la
temporada al array `temporadas`. Si es una competición que todavía no
está en la lista, copia un bloque entero y cámbialo.

⚠️ No pongas fotos ni fechas que no hayas podido confirmar en una fuente
fiable (Wikipedia, la web oficial del club, Wikimedia Commons con
licencia libre...) — es mejor dejar el campo `foto` vacío que poner algo
incorrecto.

---

## 9. Historia del club

Archivo: **`js/data-historia.js`**. Es un array de capítulos,
`CLUB_DATA.historia`, cada uno con esta forma:

```js
{
  id: 'nombre-unico-sin-espacios',   // se usa para enlazar directo a este capítulo (historia.html#id)
  periodo: '1926-1936',
  titulo: 'Los años dorados de preguerra',
  texto: [
    'Primer párrafo...',
    'Segundo párrafo...',
  ],
  escudo: 'https://...',             // escudo de época (opcional)
  imagenes: [
    { src: '...', pie: 'Pie de foto', fuente: 'https://...' }, // opcional, solo fotos verificadas
  ],
},
```

Para añadir un capítulo nuevo, cópialo donde corresponda cronológicamente
dentro del array (el orden del array es el orden en que aparecen en la
página).

---

## 10. Derbis Asturianos

Archivo: **`js/data-derbis.js`** (`window.DERBIS_DATA`). Es el esquema
más detallado del proyecto: incluye alineaciones completas con eventos
(goles, tarjetas) por jugador. Lo más seguro es **copiar un derbi
entero existente** y cambiar los datos, en vez de escribirlo desde cero.

⚠️ A diferencia del resto de secciones, esto **no se regenera solo** con
`npm run generar`/`npm run subir` — hay que ejecutar este comando aparte
cada vez que edites un derbi, antes de subir:

```
node generador/generar-derbis.js
```

---

## 11. Oviesportinguistas

Archivo: **`js/data-oviesportinguistas.js`**. Dos listas, `jugadores` y
`entrenadores`, con esta forma:

```js
{
  nombre: 'Hassan',
  imagen: 'img/jugadores/Hassan.webp',  // opcional — si no la tienes, sale un icono genérico
  clubes: [
    { escudo: 'https://...escudo-sporting...' },
    { escudo: 'https://...escudo-oviedo...' },
  ],
  texto: 'Hassan jugó 1 temporada con el Real Sporting, la (2023/24)',
},
```

`clubes` es la cadena cronológica de equipos (algunos jugadores fueron y
volvieron varias veces, en ese caso se repiten escudos en el orden
correcto). Si tienes la foto del jugador ya en el proyecto (en
`data-jugadores.js`), reutilízala; si no, déjalo sin `imagen`.

---

## 12. Noticias

Archivo: **`js/noticias.js`**, array `NOTICIAS_DATA` (máximo 4 noticias
visibles). El índice 0 es siempre la noticia destacada:

```js
{
  medio: 'lavozdeasturias',   // clave de MEDIOS_CONFIG, en el mismo archivo
  url: 'https://...',
  titulo: 'Título de la noticia',
  // imagen y descripcion son opcionales: si se dejan vacíos,
  // el script intenta sacarlos solo de la propia noticia
},
```

Si la noticia es de un medio que no está en `MEDIOS_CONFIG` (arriba del
todo del archivo), añade ahí su logo y color antes de usarlo.

---

## 13. Vídeos (resúmenes)

Archivo: **`js/data-videos.js`**, `CLUB_DATA.videos`:

```js
{
  id: 6,
  jornada: 6,
  titulo: 'Real Oviedo Vs Real Sporting de Gijón',
  fecha: '2026-09-20',
  videoId: 'XXXXXXXXXXX',   // el código del vídeo de YouTube (lo que va después de "watch?v=")
},
```

### Resúmenes de partidos antiguos

Archivo: **`js/data-resumenes.js`**, `CLUB_DATA.resumenes`. Un objeto
por partido; la fecha tiene que ser la del partido en los datos:

```js
{ fecha: '2007-08-25', videoId: 'MTLAkZPiw4g' },
```

Vale el código o la URL de YouTube entera. Sale un bloque "Resumen en
vídeo" en la página del partido (`partidos/...html`) y un icono ▶ en
los listados de temporada y rival, y una etiqueta roja "▶ Vídeo" en la
pestaña Partidos de cada jugador y entrenador. El vídeo no se descarga: se ve desde
YouTube y solo se carga al pulsar play. Después, `npm run subir`.

---

## 14. Buscador avanzado

Archivo **`buscador.html`** + **`js/buscador.js`**. Este apartado **no
necesita mantenimiento**: lee en vivo todos los archivos de datos
anteriores (jugadores, partidos, títulos, estadios, historia, derbis,
oviesportinguistas) y construye el índice de búsqueda solo, cada vez que
se carga la página. Cualquier cosa que añadas siguiendo esta guía
aparece allí automáticamente, sin tocar nada del buscador.

---

## 15. Imágenes de cabecera de cada sección

Cada página interior (Historia, Palmarés, Cómo Llegar,
Oviesportinguistas, Derbis, Noticias, Buscador...) tiene una imagen de
fondo en la cabecera. Para cambiarla:

1. Sube la imagen nueva a `img/varios/` (formato `.webp` recomendado).
2. En el HTML de esa página, busca el bloque:
   ```html
   <div class="page-header-bg">
     <img src="img/varios/NombreActual.webp" alt="..." />
   </div>
   ```
3. Cambia la ruta por la de tu imagen nueva.

(`noticias.html` es la excepción: su cabecera se pone por CSS en
`css/noticias.css`, dentro de la regla `.page-hero-bg`, no con una
etiqueta `<img>`.)

---

## 16. Añadir una página nueva al menú

Edita **`header.html`**, dentro de `<ul class="nav-list">`. Para un enlace
suelto (no desplegable):

```html
<li class="nav-item">
  <a href="mi-pagina.html" data-i18n="nav_mi_pagina">Mi Página</a>
</li>
```

Para añadirlo dentro de un desplegable existente (Club, Equipo,
Competiciones, Multimedia), busca su `<ul class="submenu">` y añade el
`<li>` ahí dentro.

No olvides:
- Añadir la clave `nav_mi_pagina` en `js/i18n.js` (sección 17).
- Añadir la página a `PAGINAS_ESTATICAS` en
  `generador/generar-sitemap.js` para que Google la indexe.

---

## 17. Traducciones (español/inglés)

Archivo: **`js/i18n.js`**. Hay dos bloques grandes, uno para `es` y otro
para `en`, cada uno con una lista plana de `clave: 'Texto'`. Para que un
texto cambie de idioma automáticamente:

1. Añade la misma clave en **ambos** bloques (es y en), con su
   traducción correspondiente.
2. En el HTML, pon `data-i18n="esa_clave"` en la etiqueta que tenga el
   texto.

---

## 18. Generar, formatear y subir los cambios

En la carpeta del proyecto, por terminal:

| Comando | Qué hace |
|---|---|
| `npm run generar` | Regenera las páginas de partidos (`/partidos/`), las fichas y el sitemap a partir de los datos, sin subir nada a GitHub. Úsalo para previsualizar en local. |
| `npm run subir` | Primero descarga lo nuevo de GitHub, corrige solo lo seguro de `revisar-partidos` (sección 22), luego genera, hace commit y sube. El comando normal del día a día. |
| `npm run revisar` | Revisa el proyecto entero y explica cada fallo y su solución, sin cambiar nada (sección 24). `subir` ya lo hace solo. |
| `npm run revisar-datos` | Lista los datos que pudieran estar mal o duplicados (sección 24). `revisar` y `subir` ya lo hacen solos. |
| `npm run forzar` | Como `subir`, pero con `git push --force`. Solo si sabes lo que haces — sobrescribe lo que haya en GitHub. |
| `node generador/generar-derbis.js` | Regenera las fichas de derbis. **No** está incluido en `generar`/`subir`: hay que ejecutarlo aparte si has tocado `data-derbis.js`, antes de subir. |

**Tarjeta al compartir el próximo partido.** Al generar también se crea
`img/compartir/partido-<fecha>-<rival>.jpg` (escudo del Oviedo y del
rival, jornada, fecha y estadio) y se escriben el título, la descripción
y esa imagen en `alineacion.html` y `calendario.html`, entre las marcas
`previa-partido:inicio` y `previa-partido:fin` (no las toques a mano: se
reescriben solas). Es lo que muestran WhatsApp, Telegram o X al pegar el
enlace. Sale del próximo partido del calendario y del estado de
`data-alineacion.js`, así que basta con tener esos datos al día y subir.
En un ordenador nuevo hace falta `npm install` una vez (librería sharp).

Si quieres previsualizar en el navegador antes de subir, puedes servir la
carpeta en local (por ejemplo con `npx http-server`) y abrir
`http://localhost:8080` (o el puerto que indique).

El proyecto usa Prettier para mantener el formato del código consistente.
No hace falta que lo ejecutes a mano normalmente, pero si quieres
comprobar que un archivo quedó bien formateado:

```
npx prettier --check js/el-archivo-que-edites.js
npx prettier --write js/el-archivo-que-edites.js   # lo corrige automáticamente
```

### Páginas de partidos (`/partidos/`)

`generador/generar-partidos.js` (incluido en `generar` y `subir`) crea
páginas HTML **estáticas** —con el contenido ya escrito, sin depender de
JavaScript— para que Google las pueda leer:

- `partidos/index.html` → portada de resultados (enlace "Resultados" en
  el menú Competiciones y en el footer).
- `partidos/temporada-2014-15.html` → una por temporada: resumen,
  partidos, entrenadores y plantilla.
- `partidos/rivales.html` → todos los rivales de la A a la Z, con
  índice de letras y buscador (la portada solo muestra los 12 más
  habituales).
- `partidos/rival-real-sporting-de-gijon.html` → historial contra cada
  rival.
- `partidos/real-oviedo-cd-tenerife-2024-11-17.html` → una por partido:
  marcador, goleadores, entrenador y los jugadores que participaron.

Además, cada ficha de jugador/entrenador lleva al final una lista
desplegable con enlaces a todos sus partidos.

**No hay que tocar nada a mano**: todo sale de los `partidos[]` de cada
jugador (sección 3). Como un mismo partido está repetido en cada
jugador, el generador los junta por temporada + fecha y, si alguna copia
tiene una errata (nombre del rival, marcador o fecha distintos al resto),
usa el valor que más se repite. Al terminar muestra un aviso `⚠` con la
lista de esas erratas para que puedas corregirlas en los datos. La lógica
común está en `generador/partidos-comun.js`.

No edites los HTML de `/partidos/`: se borran y se reescriben enteros
cada vez que se genera.

### Escudos de los rivales — `js/data-escudos.js`

Las páginas de `/partidos/` sacan el escudo de cada equipo de la lista
de `js/data-escudos.js` (nombre del equipo → imagen). Para añadir uno:

1. Sube la imagen `.webp` a `img/escudos/` (el nombre del archivo da
   igual; mejor sin espacios ni tildes).
2. En `js/data-escudos.js`, descomenta su línea en el bloque
   "PENDIENTES" (están ordenados por número de partidos) o añade una
   nueva: `'C.D. Mirandés': 'img/escudos/Mirandes.webp',`
3. `npm run subir`.

Los filiales sin escudo propio usan el de su primer equipo: los que
acaban en " B" o " C" se detectan solos, y los de otro nombre
(Castilla, Sevilla Atlético, Bilbao Athletic) están en
`CLUB_DATA.filiales`, en el mismo archivo. Si una línea apunta a una
imagen que no existe, el generador avisa con un `⚠` y en la web se ven
las iniciales del equipo en lugar de una imagen rota.

Estas páginas están **en los dos idiomas**: el HTML lleva el texto en
español (el que lee Google) y su traducción inglesa en un atributo
`data-en`, que `js/i18n.js` intercambia al pulsar la bandera. Las
competiciones, rondas y posiciones se traducen con las mismas claves
de `i18n.js` (`comp_...`, `copa_ronda_...`, `pos_...`): si añades una
competición nueva a `i18n.js`, regenera y saldrá traducida también aquí.

### Clubes que cambiaron de nombre — `js/data-equipos.js`

Si un rival jugó con otro nombre en el pasado (por ejemplo, el Sporting
como "Real Gijón"), añádelo en `js/data-equipos.js`:

```js
{
  nombre: 'Real Sporting de Gijón',      // nombre actual
  otrosNombres: ['Real Gijón', 'Sporting de Gijón'],
},
```

En cada partido se sigue viendo el nombre de esa época (con un "hoy
Real Sporting de Gijón" debajo), pero el historial contra el rival
junta todos los partidos bajo el nombre actual y muestra con qué
nombres se jugó y en qué temporadas. El buscador de
`partidos/rivales.html` también encuentra al club por sus nombres
antiguos. No importan tildes, mayúsculas ni puntos, y los filiales
("... B") siguen siendo equipos aparte.

Si un **mismo nombre** fue de clubes distintos según la época (el
"Real Avilés C.F." de 1903-1983 y el Real Avilés Industrial, que se
llamó igual entre 2012 y 2020), ese nombre se escribe con su periodo de
temporadas: `{ nombre: 'Real Avilés C.F.', desde: '2012-13', hasta:
'2019-20' }`. Un club que ya no existe lleva `desaparecido: true`, y
cualquier club puede llevar una `nota` que sale en su página de
historial (y `notaEn` con la misma nota en inglés). El ejemplo completo está en el propio `js/data-equipos.js`.

---

## 19. Si aparece un conflicto al hacer git pull

Lo más habitual es que el conflicto salga en **`sitemap.xml`** o
**`generador/.sitemap-cache.json`** (por trabajar desde dos ordenadores
sin sincronizar antes). Son archivos que se generan solos, así que
**no hay que fusionarlos a mano**: basta con quedarte con cualquiera de
las dos versiones y regenerarlo de nuevo:

```
git checkout --theirs sitemap.xml generador/.sitemap-cache.json
node generador/generar-sitemap.js
git add sitemap.xml generador/.sitemap-cache.json
git rebase --continue
```

Si el conflicto está en un archivo de datos real (`data-historico.js`,
etc.), hay que mirar las marcas `<<<<<<<` / `=======` / `>>>>>>>` a mano y
decidir qué parte de cada lado conservar — en ese caso, mejor pide ayuda
en vez de resolverlo a ciegas, para no perder datos de ningún lado.

---

## 20. Goles en propia puerta y goles sin autor

### Por qué hace falta

Los goles del Oviedo salen del campo `goles` del `partidos[]` de cada
jugador (sección 3). Un gol **en propia puerta de un rival** no es de
ningún jugador del Oviedo, así que no está en el `partidos[]` de nadie y
el partido se quedaría sin autor (p. ej. el Sporting 0-1 Oviedo de 2022,
gol en propia de Berrocal).

Esos goles se apuntan aparte, en **`js/data-goles-propia.js`**. Desde
ahí salen en la página de cada partido ("Berrocal (Real Sporting de
Gijón), en propia puerta"), en el buscador y en el chat "Pregúntale al
Carbayón". **No** cuentan para los rankings de goleadores ni para las
estadísticas de ningún jugador.

### Paso 1 — Ver qué partidos tienen goles sin autor

En la terminal, en la carpeta del proyecto:

```
npm run revisar-goles            (todas las temporadas)
npm run revisar-goles 2009-10    (solo una temporada)
```

Saca la lista de partidos en los que el Oviedo marcó más goles de los
que tienen apuntados sus jugadores (y los goles en propia ya metidos),
con el enlace a la página de esa temporada en realoviedo.info. No cambia
nada, solo avisa. Si sale "✅ Ningún partido con goles sin autor", no
hay nada que hacer.

> Si la temporada aún está a medias (pocos jugadores metidos), saldrán
> casi todos sus partidos: es normal, faltan goles de jugadores que aún
> no están. Usa este comando cuando la temporada esté completa.

### Paso 2 — Averiguar si fue gol en propia (realoviedo.info)

Abre la página de la temporada en realoviedo.info (la que da el
comando, p. ej. `https://realoviedo.info/14-15.html`):

- En la línea del partido, los goles en propia salen como
  **`Soto (en p.p.)`**.
- Al final de la página hay un resumen: **`goles p.p.: SOTO (R.C. CELTA
  "B"), CONDE (TROPEZÓN)`**.

Según lo que ponga:

- **Es un "(en p.p.)"** → paso 3.
- **Es un jugador del Oviedo** → no es gol en propia: falta el gol en
  su ficha. Súmalo en el campo `goles` de ese partido, en el
  `partidos[]` de ese jugador (sección 3).

### Paso 3 — Apuntarlo en `js/data-goles-propia.js`

Añade un bloque dentro de `CLUB_DATA.golesEnPropia = [ ... ]`, en el
apartado de su temporada (están ordenados por fecha):

```js
  {
    fecha: '2014-10-19',              // la del partido, igual que en los datos
    jugador: 'Soto',                  // como lo escribe realoviedo.info
    equipo: 'R.C. Celta de Vigo B',   // su equipo
    minuto: 30,                       // opcional
    goles: 2,                         // opcional, solo si marcó DOS en propia
    fuente: 'https://realoviedo.info/14-15.html', // opcional
  },
```

- La **fecha** basta para saber de qué partido es (el Oviedo no juega
  dos el mismo día). Si no coincide con ningún partido, al regenerar sale
  un aviso `⚠ Gol en propia puerta con fecha sin partido`.
- El **equipo** se pone con el mismo nombre que tiene el rival en los
  datos del partido.

### Paso 4 — Regenerar y subir

```
npm run revisar-goles    (comprobar que ese partido ya no sale)
npm run subir
```

### Al revés: un jugador del Oviedo marca en su propia puerta

Ese gol sube al marcador del **rival**, así que no va en
`js/data-goles-propia.js` ni cuenta como gol suyo. Se apunta en el
partido de ese jugador (en su `partidos[]`), con el campo `golesPropia`:

```js
{ id: 5, ..., golesLocal: 2, golesVisitante: 3, resultado: "D", minutos: 117,
  goles: 0, golesPropia: 1, asistencias: 0, amarilla: false, roja: false }
```

Sale en la página del partido ("En propia puerta (a favor del rival)") y
en la lista de partidos de su ficha. Ejemplo: Mario Prieto en el Oviedo
2-3 Ponferradina de Copa (03/09/2008).

### Estado actual

Todos los goles en propia de **2008/09 a 2025/26** están metidos y
comprobados con realoviedo.info.

---

## 21. Precedentes contra el rival

En **Alineación** (debajo del marcador), en el **Calendario** (en cada
partido pendiente) y en el **próximo partido de la portada** sale el
último enfrentamiento contra ese rival, con su escudo, y el balance. En
Alineación se pueden desplegar todos los anteriores, con filtros de
casa/fuera y competición.

**No hay que meter nada a mano.** Sale solo de los partidos de las
fichas: `npm run generar` / `npm run subir` escriben
`js/data-precedentes.js` (archivo generado, no editar).

- Si un rival se llama hoy distinto que en los partidos antiguos (Celta
  Fortuna = antiguo R.C. Celta de Vigo B), basta con que esté en
  `js/data-equipos.js` (sección 'Filiales que han cambiado de nombre' o
  la general). Si no, saldrá "Primer enfrentamiento".
- El escudo sale de la lista de la liga actual (`js/clasificacion.js`) o
  de `js/data-escudos.js`; si no hay, un círculo con las iniciales. Un
  filial con nombre propio (Celta Fortuna, Sporting Atlético...) se
  indica en `CLUB_DATA.filiales` para que use el escudo de su primer
  equipo.
- Tandas de penaltis: el partido cuenta como victoria o derrota según
  quién gane la tanda, pero esos goles no suman.

## 22. Revisar que cada partido diga lo mismo en todas las fichas

Cada partido está copiado en el `partidos[]` de cada jugador y entrenador
que estuvo en él. Si una copia tiene una errata (otro marcador, el rival
escrito distinto, otra ronda…), esa ficha y las estadísticas que salen
de ella quedan mal. Lo revisa:

```
npm run revisar-partidos                  (solo avisa, no cambia nada)
npm run revisar-partidos 2011-12          (solo una temporada)
npm run revisar-partidos -- --aplicar     (corrige lo seguro)
```

Junta las copias por fecha (el Oviedo no juega dos partidos el mismo
día) y compara competición, jornada/ronda, local, visitante, goles y
penaltis. Saca tres listas:

- **🔧 Se corrigen solos:** la mayoría de copias dice claramente una cosa
  (al menos 2 copias y el doble que todas las demás juntas). Ejemplo: 13
  fichas dicen 1-1 y una dice 4-3 → se pone 1-1. También el resultado
  V/E/D, que se recalcula siempre desde el marcador (con penaltis queda
  en `E`; quién pasa lo dicen `penaltisLocal`/`penaltisVisitante`).
- **⚠ Sin mayoría clara:** está igualado (2 contra 1, 1 contra 1…). No se
  toca: míralo en realoviedo.info y corrígelo a mano.
- **⚠ No cuadran:** penaltis a medias o empatados, penaltis sin empate
  (salvo en una vuelta, donde el empate es en el global), o el Oviedo no
  es ni local ni visitante.

`npm run subir` lo pasa siempre con `--aplicar` antes de generar: lo
seguro lo corrige solo y lo dudoso lo enseña, pero no para la subida.

> Lo que **no** puede saber es si la ronda o el marcador son los de la
> realidad cuando todas las copias coinciden en el error (p. ej. todas
> con "Previa Regional"). Eso hay que comprobarlo contra RSSSF o
> realoviedo.info.

---

## 23. Peñas

Página **`penas.html`** (menú Club → Peñas). Los datos están en
**`js/data-penas.js`**, un bloque por peña. Para añadir una, copia un
bloque parecido y cambia los valores; lo que no sepas, déjalo fuera.

- **Dónde sale**: se agrupa sola por comunidad → provincia → municipio
  (y las de fuera de España por país). Basta con rellenar bien `pais`,
  `comunidad`, `provincia`, `municipio` y, si es un pueblo dentro del
  concejo, `localidad` (p. ej. municipio `Siero`, localidad `Lugones`).
  Siempre en castellano.
- **Oficial o no**: `oficial: true` si el club la reconoce;
  `oficial: false` si se llama peña oviedista pero no es oficial.
  `federada: true` si está en la APARO.
- **Logo**: mete la imagen en `img/penas/` con el mismo nombre que el
  `codigo` de la peña y extensión `.webp` (p. ej.
  `img/penas/pena-azul-olivares.webp`). Sale sola; mientras no esté, se
  ve un escudo azul con las iniciales.
- **Cómo llegar**: el botón abre Google Maps con la sede + dirección +
  localidad. No hace falta poner ningún enlace.
- **Mapa**: si pones `lat` y `lng` (en Google Maps, clic derecho sobre el
  bar → copiar las coordenadas) el punto va al sitio exacto. Si no, va al
  centro del municipio (marcado como aproximado). Si la peña está en un
  municipio nuevo que aún no sale en el mapa, añade sus coordenadas en
  `COORDS_LUGARES_PENAS`, al principio del mismo archivo.
- Se puede enlazar a un municipio con `penas.html?municipio=Gijón` y a
  una peña concreta con `penas.html#pena-{codigo}`.

---

## 24. Revisar todo antes de subir

`npm run subir` revisa el proyecto entero justo antes de subir. También
se puede lanzar suelto:

```
npm run revisar                      (todo)
npm run revisar -- --sin-navegador   (sin abrir páginas, más rápido)
npm run revisar -- --completo        (lista entera, sin recortar)
```

Dice dónde está cada fallo, qué pasa y qué solución propone. **No cambia
nada.** Hay dos niveles:

- **✖ Grave**: código mal escrito, conflictos de git, archivos que no
  existen, jugadores sin ficha maestra, páginas que dan error al abrirse.
  `npm run subir` se para y no sube nada.
- **⚠ Aviso**: conviene mirarlo, pero no impide subir.

Para abrir las páginas usa Edge o Chrome; hace falta `npm install` una vez.

### Datos que pudieran estar mal o duplicados

`npm run revisar-datos` (o `npm run revisar-datos 2014-15` para una sola
temporada) compara las fichas con «Ligas y Copas» y la clasificación:
marcadores, goles y tarjetas de cada jugador, minutos y duplicados. Son
solo avisos: dice que dos sitios no coinciden, no cuál es el bueno.

Si lo compruebas y está bien así, se apunta en
`generador/datos-comprobados.json` y deja de avisar:

```json
[{ "donde": "(tal cual sale)", "que": "(tal cual sale)", "motivo": "crónica de La Nueva España" }]
```

En una urgencia se puede subir sin revisar con
`npm run subir -- --sin-revisar`.

> No detecta todo: algo que funciona pero se ve mal, o un dato equivocado
> que está igual en todas partes, no lo ve.
