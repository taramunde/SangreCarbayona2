/* ===================================
   DATA-CAMPOS.JS
   Campos de fútbol en los que ha jugado el Real Oviedo, para la
   página "Mapa de campos" (campos.html) y las fichas de partido.

   CÓMO SE SABE EL CAMPO DE CADA PARTIDO
   No hace falta ponerlo en cada partido: sale solo del equipo
   LOCAL y la fecha.
     1. CLUB_DATA.camposExcepciones: partidos sueltos jugados en un
        campo distinto del habitual (por fecha 'AAAA-MM-DD').
     2. CLUB_DATA.camposClubes: el campo habitual de cada equipo
        local. Si un club se mudó, va una lista con fechas:
          'Real Zaragoza': [
            { campo: 'la-romareda', hasta: '2024-06-30' },
            { campo: 'ibercaja-estadio', desde: '2024-07-01' },
          ],

   AL METER UNA TEMPORADA NUEVA
     - Si aparece un equipo local que no está en camposClubes, la
       página lo avisa en la consola del navegador y ese partido no
       sale en el mapa: hay que añadir el club (y su campo en
       CLUB_DATA.campos si es nuevo).
     - El nombre del club se compara sin tildes, mayúsculas, puntos
       ni espacios ("Cádiz CF" = "Cádiz C.F.").

   NOMBRES DEL CAMPO A LO LARGO DEL TIEMPO
     "nombres" lleva cada nombre con las fechas en que se usó
     (desde/hasta, opcionales). Cada partido muestra el nombre que
     tenía el campo ESE día.

   FOTO DEL CAMPO (opcional)
     Basta con dejarla en img/campos/ con el id sin guiones
     (elmolinon.webp) o el nombre del campo (hermanos llana.jpg):
     `npm run subir` la encuentra sola. Si se quiere otra ruta:
     foto: 'img/carpeta/archivo.webp'. Ver img/campos/LEEME.md.

   UBICACIÓN
     lat/lon del campo (OpenStreetMap / Wikipedia). "aprox: true" =
     solo se conoce la localidad, no el punto exacto del campo.
   =================================== */

/* global CLUB_DATA */

CLUB_DATA.campos = [
  { id: 'carlos-tartiere', nombres: [{ nombre: "Estadio Carlos Tartiere" }], ciudad: 'Oviedo', lat: 43.36087, lon: -5.87033 },
  { id: 'el-molinon', nombres: [{ nombre: "Estadio El Molinón", hasta: '2018-02-28' }, { nombre: "Estadio El Molinón-Enrique Castro «Quini»", desde: '2018-03-01' }], ciudad: 'Gijón', lat: 43.53627, lon: -5.63748 },
  { id: 'mareo', nombres: [{ nombre: "Escuela de Fútbol de Mareo" }], ciudad: 'Gijón', lat: 43.49643, lon: -5.68202 },
  { id: 'roman-suarez-puerta', nombres: [{ nombre: "Estadio Román Suárez Puerta" }], ciudad: 'Avilés', lat: 43.55751, lon: -5.93056 },
  { id: 'ganzabal', nombres: [{ nombre: "Estadio Nuevo Ganzábal" }], ciudad: 'Langreo', lat: 43.30204, lon: -5.68975 },
  { id: 'hermanos-antuna', nombres: [{ nombre: "Estadio Hermanos Antuña" }], ciudad: 'Mieres', lat: 43.25657, lon: -5.78077 },
  { id: 'miramar', nombres: [{ nombre: "Estadio Miramar" }], ciudad: 'Luanco', lat: 43.61302, lon: -5.79989 },
  { id: 'les-caleyes', nombres: [{ nombre: "Estadio Les Caleyes" }], ciudad: 'Villaviciosa', lat: 43.48634, lon: -5.43212 },
  { id: 'san-jose-llanes', nombres: [{ nombre: "Estadio San José" }], ciudad: 'Llanes', lat: 43.42099, lon: -4.76375 },
  { id: 'san-gregorio', nombres: [{ nombre: "Campo de San Gregorio" }], ciudad: 'Oviedo', lat: 43.3549, lon: -5.85297 },
  { id: 'hermanos-llana', nombres: [{ nombre: "Estadio Hermanos Llana" }], ciudad: 'Oviedo', lat: 43.36269, lon: -5.87042 },
  { id: 'alvarez-rabanal', nombres: [{ nombre: "Campo Juan Antonio Álvarez Rabanal" }], ciudad: 'Oviedo', lat: 43.3744, lon: -5.83146 },
  { id: 'el-candin', nombres: [{ nombre: "Campo El Candín" }], ciudad: 'Tuilla (Langreo)', lat: 43.32639, lon: -5.64385 },
  { id: 'la-mata-candas', nombres: [{ nombre: "Estadio La Mata" }], ciudad: 'Candás', lat: 43.58975, lon: -5.77618 },
  { id: 'el-bayu', nombres: [{ nombre: "Estadio El Bayu" }], ciudad: 'Pola de Siero', lat: 43.38407, lon: -5.66025 },
  { id: 'alejandro-ortea', nombres: [{ nombre: "Campo Alejandro Ortea" }], ciudad: 'Noreña', lat: 43.39203, lon: -5.70433 },
  { id: 'campo-castrillon', nombres: [{ nombre: "Campo del Club Hispano" }], ciudad: 'Castrillón', lat: 43.55646, lon: -5.97549, aprox: true },
  { id: 'campo-cudillero', nombres: [{ nombre: "Campo del C.D. Cudillero" }], ciudad: 'Cudillero', lat: 43.56156, lon: -6.1641, aprox: true },
  { id: 'campo-colloto', nombres: [{ nombre: "Campo de la S.D. Colloto" }], ciudad: 'Colloto (Siero)', lat: 43.37949, lon: -5.79207, aprox: true },
  { id: 'campo-navarro', nombres: [{ nombre: "Campo del Navarro C.F." }], ciudad: 'Valliniello (Avilés)', lat: 43.57438, lon: -5.90481, aprox: true },
  { id: 'la-cruz-ceares', nombres: [{ nombre: "Campo de La Cruz" }], ciudad: 'Ceares (Gijón)', lat: 43.53038, lon: -5.65529, aprox: true },
  { id: 'campo-gijon-industrial', nombres: [{ nombre: "Campo del Gijón Industrial" }], ciudad: 'Gijón', lat: 43.53537, lon: -5.69716, aprox: true },
  { id: 'vega-de-anzo', nombres: [{ nombre: "Estadio Marqués de la Vega de Anzo" }], ciudad: 'Grado', lat: 43.38989, lon: -6.01017 },
  { id: 'campo-olloniego', nombres: [{ nombre: "Campo del Nalón C.F." }], ciudad: 'Olloniego (Oviedo)', lat: 43.29878, lon: -5.82882, aprox: true },
  { id: 'la-xungueira', nombres: [{ nombre: "Campo La Xungueira" }], ciudad: 'Tapia de Casariego', lat: 43.56723, lon: -6.94529 },
  { id: 'campo-ribadesella', nombres: [{ nombre: "Campo Municipal de Ribadesella" }], ciudad: 'Ribadesella', lat: 43.44566, lon: -5.08355, aprox: true },
  { id: 'el-sardinero', nombres: [{ nombre: "Campos de Sport de El Sardinero" }], ciudad: 'Santander', lat: 43.47669, lon: -3.79157 },
  { id: 'la-albericia', nombres: [{ nombre: "Instalaciones Nando Yosu (La Albericia)" }], ciudad: 'Santander', lat: 43.46238, lon: -3.84885 },
  { id: 'el-malecon', nombres: [{ nombre: "Estadio El Malecón" }], ciudad: 'Torrelavega', lat: 43.35045, lon: -4.06278 },
  { id: 'la-caseta', nombres: [{ nombre: "Campo La Caseta" }], ciudad: 'Noja', lat: 43.48133, lon: -3.52101, aprox: true },
  { id: 'santa-ana-tanos', nombres: [{ nombre: "Campo Santa Ana" }], ciudad: 'Tanos (Torrelavega)', lat: 43.33246, lon: -4.0438, aprox: true },
  { id: 'riazor', nombres: [{ nombre: "Estadio Abanca-Riazor" }], ciudad: 'A Coruña', lat: 43.36872, lon: -8.41751 },
  { id: 'balaidos', nombres: [{ nombre: "Estadio Abanca-Balaídos" }], ciudad: 'Vigo', lat: 42.21281, lon: -8.73929 },
  { id: 'barreiro', nombres: [{ nombre: "Estadio de Barreiro" }], ciudad: 'Vigo', lat: 42.22861, lon: -8.68078 },
  { id: 'anxo-carro', nombres: [{ nombre: "Estadio Anxo Carro" }], ciudad: 'Lugo', lat: 43.00334, lon: -7.57098 },
  { id: 'a-malata', nombres: [{ nombre: "Estadio de A Malata" }], ciudad: 'Ferrol', lat: 43.49122, lon: -8.23941 },
  { id: 'o-couto', nombres: [{ nombre: "Estadio de O Couto" }], ciudad: 'Ourense', lat: 42.34002, lon: -7.87618 },
  { id: 'pasaron', nombres: [{ nombre: "Estadio Municipal de Pasarón" }], ciudad: 'Pontevedra', lat: 42.43859, lon: -8.64136 },
  { id: 'san-lazaro', nombres: [{ nombre: "Estadio Multiusos de San Lázaro" }], ciudad: 'Santiago de Compostela', lat: 42.88271, lon: -8.51684 },
  { id: 'o-vao', nombres: [{ nombre: "Campo de O Vao" }], ciudad: 'Vigo', lat: 42.19722, lon: -8.79007, aprox: true },
  { id: 'pardinas', nombres: [{ nombre: "Campo Municipal de Pardiñas" }], ciudad: 'As Somozas', lat: 43.52747, lon: -7.9216, aprox: true },
  { id: 'elvina', nombres: [{ nombre: "Campo de Elviña" }], ciudad: 'A Coruña', lat: 43.34223, lon: -8.4127, aprox: true },
  { id: 'jose-zorrilla', nombres: [{ nombre: "Estadio José Zorrilla" }], ciudad: 'Valladolid', lat: 41.64458, lon: -4.76126 },
  { id: 'anexos-zorrilla', nombres: [{ nombre: "Anexos del José Zorrilla" }], ciudad: 'Valladolid', lat: 41.6455, lon: -4.759, aprox: true },
  { id: 'reino-de-leon', nombres: [{ nombre: "Estadio Reino de León" }], ciudad: 'León', lat: 42.58734, lon: -5.57691 },
  { id: 'el-toralin', nombres: [{ nombre: "Estadio El Toralín" }], ciudad: 'Ponferrada', lat: 42.55759, lon: -6.59941 },
  { id: 'la-eragudina', nombres: [{ nombre: "Estadio La Eragudina" }], ciudad: 'Astorga', lat: 42.45117, lon: -6.05783 },
  { id: 'anduva', nombres: [{ nombre: "Estadio Municipal de Anduva" }], ciudad: 'Miranda de Ebro', lat: 42.68083, lon: -2.93556 },
  { id: 'el-plantio', nombres: [{ nombre: "Estadio Municipal de El Plantío" }], ciudad: 'Burgos', lat: 42.34436, lon: -3.68089 },
  { id: 'los-pajaritos', nombres: [{ nombre: "Estadio Municipal Los Pajaritos" }], ciudad: 'Soria', lat: 41.75457, lon: -2.46792 },
  { id: 'ruta-de-la-plata', nombres: [{ nombre: "Estadio Ruta de la Plata" }], ciudad: 'Zamora', lat: 41.4867, lon: -5.7478 },
  { id: 'nueva-balastera', nombres: [{ nombre: "Estadio Nueva Balastera" }], ciudad: 'Palencia', lat: 42.0118, lon: -4.51549 },
  { id: 'helmantico', nombres: [{ nombre: "Estadio Helmántico" }], ciudad: 'Villares de la Reina (Salamanca)', lat: 40.99544, lon: -5.66568 },
  { id: 'municipal-guijuelo', nombres: [{ nombre: "Estadio Municipal de Guijuelo" }], ciudad: 'Guijuelo', lat: 40.55788, lon: -5.67044, aprox: true },
  { id: 'adolfo-suarez', nombres: [{ nombre: "Estadio Adolfo Suárez" }], ciudad: 'Ávila', lat: 40.64623, lon: -4.70099 },
  { id: 'san-mames-antiguo', nombres: [{ nombre: "Estadio de San Mamés (antiguo)" }], ciudad: 'Bilbao', lat: 43.26387, lon: -2.94795, aprox: true },
  { id: 'san-mames', nombres: [{ nombre: "Estadio de San Mamés" }], ciudad: 'Bilbao', lat: 43.2642, lon: -2.94937 },
  { id: 'lezama', nombres: [{ nombre: "Instalaciones de Lezama" }], ciudad: 'Lezama', lat: 43.2775, lon: -2.83932 },
  { id: 'anoeta', nombres: [{ nombre: "Estadio de Anoeta", hasta: '2019-06-30' }, { nombre: "Reale Arena", desde: '2019-07-01' }], ciudad: 'San Sebastián', lat: 43.30139, lon: -1.97357 },
  { id: 'zubieta', nombres: [{ nombre: "Instalaciones de Zubieta" }], ciudad: 'Zubieta (San Sebastián)', lat: 43.2589, lon: -2.02382, aprox: true },
  { id: 'ipurua', nombres: [{ nombre: "Estadio Municipal de Ipurua" }], ciudad: 'Eibar', lat: 43.18172, lon: -2.47588 },
  { id: 'mendizorroza', nombres: [{ nombre: "Estadio de Mendizorroza" }], ciudad: 'Vitoria', lat: 42.83742, lon: -2.6909 },
  { id: 'lasesarre', nombres: [{ nombre: "Estadio de Lasesarre" }], ciudad: 'Barakaldo', lat: 43.30293, lon: -2.98654 },
  { id: 'las-llanas', nombres: [{ nombre: "Campo de Las Llanas" }], ciudad: 'Sestao', lat: 43.31127, lon: -3.00925 },
  { id: 'arlonagusia', nombres: [{ nombre: "Campo de Arlonagusia" }], ciudad: 'Lemoa', lat: 43.20993, lon: -2.77691 },
  { id: 'urritxe', nombres: [{ nombre: "Campo Municipal de Urritxe" }], ciudad: 'Amorebieta', lat: 43.22149, lon: -2.72553 },
  { id: 'larrinaga', nombres: [{ nombre: "Campo de Larrinaga" }], ciudad: 'Amurrio', lat: 43.053, lon: -3.0018 },
  { id: 'stadium-gal', nombres: [{ nombre: "Stadium Gal" }], ciudad: 'Irun', lat: 43.3453, lon: -1.78639 },
  { id: 'el-sadar', nombres: [{ nombre: "Estadio El Sadar" }], ciudad: 'Pamplona', lat: 42.79666, lon: -1.63713 },
  { id: 'tajonar', nombres: [{ nombre: "Instalaciones de Tajonar" }], ciudad: 'Tajonar', lat: 42.76905, lon: -1.61004, aprox: true },
  { id: 'san-francisco-tafalla', nombres: [{ nombre: "Campo de San Francisco" }], ciudad: 'Tafalla', lat: 42.51297, lon: -1.70683, aprox: true },
  { id: 'las-gaunas', nombres: [{ nombre: "Estadio Municipal de Las Gaunas" }], ciudad: 'Logroño', lat: 42.45318, lon: -2.45262 },
  { id: 'el-mazo', nombres: [{ nombre: "Campo El Mazo" }], ciudad: 'Haro', lat: 42.56706, lon: -2.85131 },
  { id: 'la-molineta', nombres: [{ nombre: "Campo La Molineta" }], ciudad: 'Alfaro', lat: 42.15346, lon: -1.74191 },
  { id: 'la-romareda', nombres: [{ nombre: "Estadio de La Romareda" }], ciudad: 'Zaragoza', lat: 41.63667, lon: -0.90194 },
  { id: 'ibercaja-estadio', nombres: [{ nombre: "Ibercaja Estadio" }], ciudad: 'Zaragoza', lat: 41.68413, lon: -0.89561 },
  { id: 'el-alcoraz', nombres: [{ nombre: "Estadio El Alcoraz" }], ciudad: 'Huesca', lat: 42.13184, lon: -0.42415 },
  { id: 'campo-la-muela', nombres: [{ nombre: "Campo Municipal de La Muela" }], ciudad: 'La Muela', lat: 41.58047, lon: -1.1162, aprox: true },
  { id: 'bernabeu', nombres: [{ nombre: "Estadio Santiago Bernabéu" }], ciudad: 'Madrid', lat: 40.45304, lon: -3.6882 },
  { id: 'metropolitano', nombres: [{ nombre: "Wanda Metropolitano", hasta: '2022-06-30' }, { nombre: "Cívitas Metropolitano", desde: '2022-07-01', hasta: '2024-06-30' }, { nombre: "Riyadh Air Metropolitano", desde: '2024-07-01' }], ciudad: 'Madrid', lat: 40.43601, lon: -3.5997 },
  { id: 'cerro-del-espino', nombres: [{ nombre: "Estadio Cerro del Espino" }], ciudad: 'Majadahonda', lat: 40.45756, lon: -3.86029 },
  { id: 'alfredo-di-stefano', nombres: [{ nombre: "Estadio Alfredo Di Stéfano" }], ciudad: 'Madrid (Valdebebas)', lat: 40.47694, lon: -3.61506 },
  { id: 'vallecas', nombres: [{ nombre: "Estadio de Vallecas" }], ciudad: 'Madrid', lat: 40.39176, lon: -3.65874 },
  { id: 'cd-rayo', nombres: [{ nombre: "Ciudad Deportiva del Rayo Vallecano" }], ciudad: 'Madrid', lat: 40.37711, lon: -3.61269, aprox: true },
  { id: 'coliseum', nombres: [{ nombre: "Coliseum Alfonso Pérez" }], ciudad: 'Getafe', lat: 40.32572, lon: -3.71493 },
  { id: 'cd-getafe', nombres: [{ nombre: "Ciudad Deportiva del Getafe C.F." }], ciudad: 'Getafe', lat: 40.32412, lon: -3.71096, aprox: true },
  { id: 'butarque', nombres: [{ nombre: "Estadio Municipal de Butarque" }], ciudad: 'Leganés', lat: 40.34056, lon: -3.76064 },
  { id: 'santo-domingo', nombres: [{ nombre: "Estadio Santo Domingo" }], ciudad: 'Alcorcón', lat: 40.33888, lon: -3.84051 },
  { id: 'fernando-torres', nombres: [{ nombre: "Estadio Fernando Torres" }], ciudad: 'Fuenlabrada', lat: 40.29111, lon: -3.82669 },
  { id: 'el-val', nombres: [{ nombre: "Estadio Municipal del Val" }], ciudad: 'Alcalá de Henares', lat: 40.48293, lon: -3.34714 },
  { id: 'matapinonera', nombres: [{ nombre: "Estadio Nuevo Matapiñonera" }], ciudad: 'San Sebastián de los Reyes', lat: 40.58824, lon: -3.67345 },
  { id: 'pedro-escartin', nombres: [{ nombre: "Estadio Pedro Escartín" }], ciudad: 'Guadalajara', lat: 40.63452, lon: -3.18241 },
  { id: 'salto-del-caballo', nombres: [{ nombre: "Estadio Salto del Caballo" }], ciudad: 'Toledo', lat: 39.86902, lon: -4.01809 },
  { id: 'la-fuensanta', nombres: [{ nombre: "Estadio Municipal de La Fuensanta" }], ciudad: 'Cuenca', lat: 40.07568, lon: -2.14583 },
  { id: 'carlos-belmonte', nombres: [{ nombre: "Estadio Carlos Belmonte" }], ciudad: 'Albacete', lat: 38.98108, lon: -1.85214 },
  { id: 'municipal-la-roda', nombres: [{ nombre: "Estadio Municipal de La Roda" }], ciudad: 'La Roda', lat: 39.201, lon: -2.15043, aprox: true },
  { id: 'ciudad-de-puertollano', nombres: [{ nombre: "Estadio Ciudad de Puertollano" }], ciudad: 'Puertollano', lat: 38.68289, lon: -4.08875 },
  { id: 'principe-felipe', nombres: [{ nombre: "Estadio Príncipe Felipe" }], ciudad: 'Cáceres', lat: 39.48705, lon: -6.41239 },
  { id: 'romero-cuerda', nombres: [{ nombre: "Estadio Romero Cuerda" }], ciudad: 'Villanueva de la Serena', lat: 38.97476, lon: -5.78629 },
  { id: 'francisco-de-la-hera', nombres: [{ nombre: "Estadio Francisco de la Hera" }], ciudad: 'Almendralejo', lat: 38.68438, lon: -6.41468 },
  { id: 'la-isla-coria', nombres: [{ nombre: "Estadio La Isla" }], ciudad: 'Coria', lat: 39.97936, lon: -6.53771, aprox: true },
  { id: 'campo-cerro-de-reyes', nombres: [{ nombre: "Campo del Cerro de Reyes" }], ciudad: 'Badajoz', lat: 38.86787, lon: -6.96107, aprox: true },
  { id: 'camp-nou', nombres: [{ nombre: "Spotify Camp Nou" }], ciudad: 'Barcelona', lat: 41.38078, lon: 2.11565 },
  { id: 'mini-estadi', nombres: [{ nombre: "Mini Estadi" }], ciudad: 'Barcelona', lat: 41.3783, lon: 2.1186, aprox: true },
  { id: 'rcde-stadium', nombres: [{ nombre: "RCDE Stadium" }], ciudad: 'Cornellà de Llobregat', lat: 41.34786, lon: 2.07646 },
  { id: 'montilivi', nombres: [{ nombre: "Estadi Municipal de Montilivi" }], ciudad: 'Girona', lat: 41.96123, lon: 2.829 },
  { id: 'nou-estadi-tarragona', nombres: [{ nombre: "Nou Estadi de Tarragona" }], ciudad: 'Tarragona', lat: 41.12701, lon: 1.27364 },
  { id: 'municipal-reus', nombres: [{ nombre: "Estadi Municipal de Reus" }], ciudad: 'Reus', lat: 41.15511, lon: 1.08669 },
  { id: 'nova-creu-alta', nombres: [{ nombre: "Estadi de la Nova Creu Alta" }], ciudad: 'Sabadell', lat: 41.55472, lon: 2.09133 },
  { id: 'municipal-badalona', nombres: [{ nombre: "Estadi Municipal de Badalona" }], ciudad: 'Badalona', lat: 41.45625, lon: 2.23685 },
  { id: 'nou-congost', nombres: [{ nombre: "Nou Estadi del Congost" }], ciudad: 'Manresa', lat: 41.72535, lon: 1.80952, aprox: true },
  { id: 'palamos', nombres: [{ nombre: "Nou Estadi Municipal de Palamós" }], ciudad: 'Palamós', lat: 41.8536, lon: 3.12138 },
  { id: 'son-moix', nombres: [{ nombre: "Estadi de Son Moix" }], ciudad: 'Palma', lat: 39.58993, lon: 2.63012 },
  { id: 'son-bibiloni', nombres: [{ nombre: "Ciudad Deportiva Son Bibiloni" }], ciudad: 'Palma', lat: 39.64395, lon: 2.66643, aprox: true },
  { id: 'sa-plana', nombres: [{ nombre: "Camp de Sa Plana" }], ciudad: 'Andratx', lat: 39.59677, lon: 2.42363, aprox: true },
  { id: 'can-misses', nombres: [{ nombre: "Estadio de Can Misses" }], ciudad: 'Ibiza', lat: 38.9131, lon: 1.4236 },
  { id: 'estadi-nacional-andorra', nombres: [{ nombre: "Estadi Nacional" }], ciudad: 'Andorra la Vella', lat: 42.50466, lon: 1.51758 },
  { id: 'mestalla', nombres: [{ nombre: "Estadio de Mestalla" }], ciudad: 'Valencia', lat: 39.47472, lon: -0.35833 },
  { id: 'ciutat-de-valencia', nombres: [{ nombre: "Estadi Ciutat de València" }], ciudad: 'Valencia', lat: 39.49464, lon: -0.36386 },
  { id: 'la-ceramica', nombres: [{ nombre: "Estadio de la Cerámica" }], ciudad: 'Vila-real', lat: 39.94421, lon: -0.1034 },
  { id: 'mini-estadi-villarreal', nombres: [{ nombre: "Mini Estadi (Ciudad Deportiva del Villarreal)" }], ciudad: 'Vila-real', lat: 39.9535, lon: -0.1165, aprox: true },
  { id: 'martinez-valero', nombres: [{ nombre: "Estadio Martínez Valero" }], ciudad: 'Elche', lat: 38.26704, lon: -0.66331 },
  { id: 'pepico-amat', nombres: [{ nombre: "Estadio Nuevo Pepico Amat" }], ciudad: 'Elda', lat: 38.46985, lon: -0.79412 },
  { id: 'castalia', nombres: [{ nombre: "Estadio Castalia", hasta: '2023-06-30' }, { nombre: "SkyFi Castalia", desde: '2023-07-01' }], ciudad: 'Castellón de la Plana', lat: 39.99614, lon: -0.03864 },
  { id: 'cartagonova', nombres: [{ nombre: "Estadio Cartagonova" }], ciudad: 'Cartagena', lat: 37.60967, lon: -0.99604 },
  { id: 'nueva-condomina', nombres: [{ nombre: "Estadio Nueva Condomina" }], ciudad: 'Murcia', lat: 38.04222, lon: -1.14473 },
  { id: 'la-condomina', nombres: [{ nombre: "Estadio La Condomina" }], ciudad: 'Murcia', lat: 37.9863, lon: -1.12148 },
  { id: 'artes-carrasco', nombres: [{ nombre: "Estadio Francisco Artés Carrasco" }], ciudad: 'Lorca', lat: 37.63882, lon: -1.73518 },
  { id: 'el-morao', nombres: [{ nombre: "Estadio El Morao" }], ciudad: 'Caravaca de la Cruz', lat: 38.09747, lon: -1.86773 },
  { id: 'carranza', nombres: [{ nombre: "Estadio Ramón de Carranza", hasta: '2021-08-31' }, { nombre: "Estadio Nuevo Mirandilla", desde: '2021-09-01' }], ciudad: 'Cádiz', lat: 36.5026, lon: -6.27302 },
  { id: 'nuevo-arcangel', nombres: [{ nombre: "Estadio Nuevo Arcángel" }], ciudad: 'Córdoba', lat: 37.87212, lon: -4.76352 },
  { id: 'los-carmenes', nombres: [{ nombre: "Estadio Nuevo Los Cármenes" }], ciudad: 'Granada', lat: 37.15289, lon: -3.59589 },
  { id: 'juegos-mediterraneos', nombres: [{ nombre: "Estadio de los Juegos Mediterráneos" }], ciudad: 'Almería', lat: 36.84, lon: -2.43528 },
  { id: 'la-rosaleda', nombres: [{ nombre: "Estadio La Rosaleda" }], ciudad: 'Málaga', lat: 36.73494, lon: -4.42653 },
  { id: 'sanchez-pizjuan', nombres: [{ nombre: "Estadio Ramón Sánchez-Pizjuán" }], ciudad: 'Sevilla', lat: 37.38409, lon: -5.97063 },
  { id: 'jesus-navas', nombres: [{ nombre: "Estadio Jesús Navas" }], ciudad: 'Sevilla', lat: 37.35223, lon: -5.9461 },
  { id: 'la-cartuja', nombres: [{ nombre: "Estadio de La Cartuja" }], ciudad: 'Sevilla', lat: 37.41724, lon: -6.00461 },
  { id: 'alfonso-murube', nombres: [{ nombre: "Estadio Alfonso Murube" }], ciudad: 'Ceuta', lat: 35.8856, lon: -5.32804 },
  { id: 'heliodoro', nombres: [{ nombre: "Estadio Heliodoro Rodríguez López" }], ciudad: 'Santa Cruz de Tenerife', lat: 28.46324, lon: -16.26055 },
  { id: 'campo-tenerife-b', nombres: [{ nombre: "Campo del C.D. Tenerife B" }], ciudad: 'Tenerife', lat: 28.49517, lon: -16.31936, aprox: true },
  { id: 'gran-canaria', nombres: [{ nombre: "Estadio de Gran Canaria" }], ciudad: 'Las Palmas de Gran Canaria', lat: 28.10023, lon: -15.45672 },
  { id: 'municipal-vecindario', nombres: [{ nombre: "Estadio Municipal de Vecindario" }], ciudad: 'Vecindario', lat: 27.84815, lon: -15.44817, aprox: true },
  { id: 'campo-ulpgc', nombres: [{ nombre: "Campo de la Universidad de Las Palmas" }], ciudad: 'Las Palmas de Gran Canaria', lat: 28.12887, lon: -15.4349, aprox: true },
  { id: 'ciudad-deportiva-lanzarote', nombres: [{ nombre: "Ciudad Deportiva de Lanzarote" }], ciudad: 'Arrecife', lat: 28.9725, lon: -13.561 },
];

CLUB_DATA.camposClubes = {
  'Real Oviedo': 'carlos-tartiere',
  'Real Sporting de Gijón': 'el-molinon',
  'Real Sporting de Gijón B': 'mareo',
  'Real Avilés C.F.': 'roman-suarez-puerta',
  'Real Avilés Industrial C.F.': 'roman-suarez-puerta',
  'U.P. de Langreo': 'ganzabal',
  'Caudal Deportivo': 'hermanos-antuna',
  'Club Marino de Luanco': 'miramar',
  'C.D. Marino': 'miramar',
  'C.D. Lealtad de Villaviciosa': 'les-caleyes',
  'C.D. Llanes': 'san-jose-llanes',
  'C.D. Universidad de Oviedo': 'san-gregorio',
  'Astur C.F.': 'hermanos-llana',
  'C.D. Covadonga': 'alvarez-rabanal',
  'C.D. Tuilla': 'el-candin',
  'Candás C.F.': 'la-mata-candas',
  'Club Siero': 'el-bayu',
  'Condal C.F.': 'alejandro-ortea',
  'Club Hispano de Castrillón': 'campo-castrillon',
  'C.D. Cudillero': 'campo-cudillero',
  'S.D. Colloto': 'campo-colloto',
  'S.D. Navarro C.F.': 'campo-navarro',
  'U. Ceares': 'la-cruz-ceares',
  'Gijón Industrial': 'campo-gijon-industrial',
  'C.D. Mosconia': 'vega-de-anzo',
  'Nalón C.F.': 'campo-olloniego',
  'Real Tapia C.F.': 'la-xungueira',
  'Ribadesella C.F.': 'campo-ribadesella',
  'Racing de Santander': 'el-sardinero',
  'Racing de Santander B': 'la-albericia',
  'R.S. Gimnástica de Torrelavega': 'el-malecon',
  'S.D. Noja': 'la-caseta',
  'C.D. Tropezón': 'santa-ana-tanos',
  'R.C. Deportivo de La Coruña': 'riazor',
  'R.C. Celta de Vigo': 'balaidos',
  'R.C. Celta de Vigo B': 'barreiro',
  'C.D. Lugo': 'anxo-carro',
  'Racing de Ferrol': 'a-malata',
  'C.D. Ourense': 'o-couto',
  'Ourense C.F.': 'o-couto',
  'Pontevedra C.F.': 'pasaron',
  'S.D. Compostela': 'san-lazaro',
  'Coruxo F.C.': 'o-vao',
  'U.D. Somozas': 'pardinas',
  'Atlético Coruña Montañeros C.F.': 'elvina',
  'Real Valladolid': 'jose-zorrilla',
  'Real Valladolid B': 'anexos-zorrilla',
  'R. Valladolid B': 'anexos-zorrilla',
  'Cultural y Deportiva Leonesa': 'reino-de-leon',
  'S.D. Ponferradina': 'el-toralin',
  'Atlético Astorga F.C.': 'la-eragudina',
  'Burgos C.F.': 'el-plantio',
  'C.D. Mirandés': 'anduva',
  'C.D. Numancia': 'los-pajaritos',
  'Zamora C.F.': 'ruta-de-la-plata',
  'C.F. Palencia': 'nueva-balastera',
  'U.D. Salamanca': 'helmantico',
  'C.D. Guijuelo': 'municipal-guijuelo',
  'Real Ávila': 'adolfo-suarez',
  'Athletic Club': [{ campo: 'san-mames-antiguo', hasta: '2013-06-30' }, { campo: 'san-mames', desde: '2013-07-01' }],
  'Bilbao Athletic': 'lezama',
  'Real Sociedad': 'anoeta',
  'Real Sociedad B': 'zubieta',
  'S.D. Eibar': 'ipurua',
  'Deportivo Alavés': 'mendizorroza',
  'Barakaldo C.F.': 'lasesarre',
  'Sestao River Club': 'las-llanas',
  'S.D. Lemona': 'arlonagusia',
  'S.D. Amorebieta': 'urritxe',
  'Amurrio Club': 'larrinaga',
  'Real Unión Club': 'stadium-gal',
  'C.A. Osasuna': 'el-sadar',
  'C.A. Osasuna B': 'tajonar',
  'Peña Sport F.C.': 'san-francisco-tafalla',
  'Logroñés C.F.': 'las-gaunas',
  'C.D. Logroñés': 'las-gaunas',
  'U.D. Logroñés': 'las-gaunas',
  'S.D. Logroñés': 'las-gaunas',
  'Haro Deportivo': 'el-mazo',
  'C.D. Alfaro': 'la-molineta',
  'Real Zaragoza': [{ campo: 'la-romareda', hasta: '2024-06-30' }, { campo: 'ibercaja-estadio', desde: '2024-07-01' }],
  'S.D. Huesca': 'el-alcoraz',
  'C.D. La Muela': 'campo-la-muela',
  'Real Madrid': 'bernabeu',
  'Real Madrid Castilla': 'alfredo-di-stefano',
  'Real Madrid C': 'alfredo-di-stefano',
  'Atlético de Madrid': 'metropolitano',
  'Atlético de Madrid B': 'cerro-del-espino',
  'C.F. Rayo Majadahonda': 'cerro-del-espino',
  'Rayo Vallecano': 'vallecas',
  'Rayo Vallecano B': 'cd-rayo',
  'Getafe C.F.': 'coliseum',
  'Getafe C.F. B': 'cd-getafe',
  'C.D. Leganés': 'butarque',
  'A.D. Alcorcón': 'santo-domingo',
  'C.F. Fuenlabrada': 'fernando-torres',
  'R.S.D. Alcalá': 'el-val',
  'U.D. San Sebastián de Los Reyes': 'matapinonera',
  'C.D. Guadalajara': 'pedro-escartin',
  'C.D. Toledo': 'salto-del-caballo',
  'U.B. Conquense': 'la-fuensanta',
  'Albacete Balompié': 'carlos-belmonte',
  'La Roda C.F.': 'municipal-la-roda',
  'U.D. Puertollano': 'ciudad-de-puertollano',
  'C.P. Cacereño': 'principe-felipe',
  'C.F. Villanovense': 'romero-cuerda',
  'Extremadura U.D.': 'francisco-de-la-hera',
  'C.D. Coria': 'la-isla-coria',
  'A.D. Cerro de Reyes Badajoz Atlético': 'campo-cerro-de-reyes',
  'F.C. Barcelona': 'camp-nou',
  'F.C. Barcelona B': 'mini-estadi',
  'R.C.D. Espanyol': 'rcde-stadium',
  'Girona F.C.': 'montilivi',
  'Gimnàstic de Tarragona': 'nou-estadi-tarragona',
  'Gimnàstic': 'nou-estadi-tarragona',
  'C.F. Reus Deportiu': 'municipal-reus',
  'C.E. Sabadell': 'nova-creu-alta',
  'C.F. Badalona': 'municipal-badalona',
  'U.E. Manresa': 'nou-congost',
  'U.E. Llagostera': 'palamos',
  'R.C.D. Mallorca': 'son-moix',
  'R.C.D. Mallorca B': 'son-bibiloni',
  'C.E. Andratx': 'sa-plana',
  'U.D. Ibiza': 'can-misses',
  'F.C. Andorra': 'estadi-nacional-andorra',
  'Valencia C.F.': 'mestalla',
  'Levante U.D.': 'ciutat-de-valencia',
  'Villarreal C.F.': 'la-ceramica',
  'Villarreal C.F. B': 'mini-estadi-villarreal',
  'Elche C.F.': 'martinez-valero',
  'C.D. Eldense': 'pepico-amat',
  'C.D. Castellón': 'castalia',
  'F.C. Cartagena': 'cartagonova',
  'Real Murcia': 'nueva-condomina',
  'U.C.A.M. Murcia': 'la-condomina',
  'Lorca F.C.': 'artes-carrasco',
  'C.F. Atlético Ciudad': 'artes-carrasco',
  'Caravaca C.F.': 'el-morao',
  'Cádiz C.F.': 'carranza',
  'Cádiz CF': 'carranza',
  'Córdoba C.F.': 'nuevo-arcangel',
  'Granada C.F.': 'los-carmenes',
  'U.D. Almería': 'juegos-mediterraneos',
  'Málaga C.F.': 'la-rosaleda',
  'Sevilla F.C.': 'sanchez-pizjuan',
  'Sevilla Atlético': 'jesus-navas',
  'Real Betis': 'la-cartuja',
  'A.D. Ceuta F.C.': 'alfonso-murube',
  'C.D. Tenerife': 'heliodoro',
  'C.D. Tenerife B': 'campo-tenerife-b',
  'U.D. Las Palmas': 'gran-canaria',
  'U.D. Vecindario': 'municipal-vecindario',
  'Universidad de Las Palmas de Gran Canaria C.F.': 'campo-ulpgc',
  'U.D. Lanzarote': 'ciudad-deportiva-lanzarote',
};

CLUB_DATA.camposExcepciones = {
  '2021-10-17': { campo: 'anoeta', nota: 'La Real Sociedad B jugaba en Anoeta sus partidos de Segunda.' },
  '2016-05-07': { campo: 'palamos', nota: 'El Llagostera jugaba en Palamós sus partidos de Segunda.' },
  '2018-10-14': { campo: 'metropolitano', nota: 'El Rayo Majadahonda jugó en el Metropolitano la primera vuelta de 2018/19.' },
  '2023-10-21': { campo: 'lezama', nota: 'El Amorebieta jugó en Lezama sus partidos de Segunda en 2023/24.' },
};

// ── Ayudas (las usan campos.html y el generador de partidos) ──
(function () {
  const clave = (t) =>
    String(t || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]/g, '');

  const porId = {};
  CLUB_DATA.campos.forEach((c) => {
    porId[c.id] = c;
  });
  const clubes = {};
  Object.entries(CLUB_DATA.camposClubes).forEach(([club, v]) => {
    clubes[clave(club)] = v;
  });

  // Nombre que tenía el campo en esa fecha.
  function nombreEnFecha(campo, fecha) {
    const n =
      campo.nombres.find(
        (x) => (!x.desde || fecha >= x.desde) && (!x.hasta || fecha <= x.hasta),
      ) || campo.nombres[campo.nombres.length - 1];
    return n.nombre;
  }

  // { campo: id, nombre, datos } del partido, o null si no se sabe.
  function campoDePartido(local, fecha) {
    const exc = CLUB_DATA.camposExcepciones[fecha];
    let id = exc ? exc.campo : null;
    if (!id) {
      const v = clubes[clave(local)];
      if (!v) return null;
      if (Array.isArray(v)) {
        const t = v.find(
          (x) => (!x.desde || fecha >= x.desde) && (!x.hasta || fecha <= x.hasta),
        );
        id = t ? t.campo : null;
      } else id = v;
    }
    const campo = porId[id];
    if (!campo) return null;
    return { campo: id, nombre: nombreEnFecha(campo, fecha), datos: campo };
  }

  const raiz = typeof window !== 'undefined' ? window : globalThis;
  raiz.CAMPOS_POR_ID = porId;
  raiz.campoDePartido = campoDePartido;
  CLUB_DATA.campos.forEach((c) => {
    c.nombre = c.nombres[c.nombres.length - 1].nombre;
  });
})();
