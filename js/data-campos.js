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

   PROVINCIA
     provincia: 'León' — sirve para agrupar la lista de campos por
     comunidad y provincia. La comunidad sale sola de la tabla
     CLUB_DATA.camposComunidades (más abajo). Si un campo nuevo no
     lleva provincia, sale en el grupo "Sin provincia".

   UBICACIÓN
     lat/lon del campo (OpenStreetMap / Wikipedia). "aprox: true" =
     solo se conoce la localidad, no el punto exacto del campo.
     "desaparecido: true" = el campo ya no existe (sale "Ya no existe" y
     no se ofrece el botón «Cómo llegar»).
   =================================== */

/* global CLUB_DATA */

CLUB_DATA.campos = [
  { id: 'carlos-tartiere', nombres: [{ nombre: "Estadio Carlos Tartiere" }], ciudad: 'Oviedo', provincia: 'Asturias', lat: 43.36087, lon: -5.87033 },
  { id: 'carlos-tartiere-antiguo', nombres: [{ nombre: "Estadio Carlos Tartiere (antiguo)" }], ciudad: 'Oviedo', provincia: 'Asturias', lat: 43.3579111, lon: -5.8608194, desaparecido: true },
  { id: 'el-molinon', nombres: [{ nombre: "Estadio El Molinón", hasta: '2018-02-28' }, { nombre: "Estadio El Molinón-Enrique Castro «Quini»", desde: '2018-03-01' }], ciudad: 'Gijón', provincia: 'Asturias', lat: 43.53627, lon: -5.63748 },
  { id: 'mareo', nombres: [{ nombre: "Escuela de Fútbol de Mareo" }], ciudad: 'Gijón', provincia: 'Asturias', lat: 43.49643, lon: -5.68202 },
  { id: 'roman-suarez-puerta', nombres: [{ nombre: "Estadio Muro de Zaro", hasta: '1990-06-30' }, { nombre: "Estadio Román Suárez Puerta", desde: '1990-07-01' }], ciudad: 'Avilés', provincia: 'Asturias', lat: 43.55751, lon: -5.93056 },
  { id: 'ganzabal', nombres: [{ nombre: "Estadio Nuevo Ganzábal" }], ciudad: 'Langreo', provincia: 'Asturias', lat: 43.30204, lon: -5.68975 },
  { id: 'hermanos-antuna', nombres: [{ nombre: "Estadio Hermanos Antuña" }], ciudad: 'Mieres', provincia: 'Asturias', lat: 43.25657, lon: -5.78077 },
  { id: 'miramar', nombres: [{ nombre: "Estadio Miramar" }], ciudad: 'Luanco', provincia: 'Asturias', lat: 43.61302, lon: -5.79989 },
  { id: 'les-caleyes', nombres: [{ nombre: "Estadio Les Caleyes" }], ciudad: 'Villaviciosa', provincia: 'Asturias', lat: 43.48634, lon: -5.43212 },
  { id: 'san-jose-llanes', nombres: [{ nombre: "Estadio San José" }], ciudad: 'Llanes', provincia: 'Asturias', lat: 43.42099, lon: -4.76375 },
  { id: 'san-gregorio', nombres: [{ nombre: "Campo de San Gregorio" }], ciudad: 'Oviedo', provincia: 'Asturias', lat: 43.3549, lon: -5.85297 },
  { id: 'hermanos-llana', nombres: [{ nombre: "Estadio Hermanos Llana" }], ciudad: 'Oviedo', provincia: 'Asturias', lat: 43.36269, lon: -5.87042 },
  { id: 'alvarez-rabanal', nombres: [{ nombre: "Campo Juan Antonio Álvarez Rabanal" }], ciudad: 'Oviedo', provincia: 'Asturias', lat: 43.378693, lon: -5.837081 },
  { id: 'el-candin', nombres: [{ nombre: "Campo El Candín" }], ciudad: 'Tuilla (Langreo)', provincia: 'Asturias', lat: 43.32639, lon: -5.64385 },
  { id: 'la-mata-candas', nombres: [{ nombre: "Estadio La Mata" }], ciudad: 'Candás', provincia: 'Asturias', lat: 43.58975, lon: -5.77618 },
  { id: 'el-bayu', nombres: [{ nombre: "Estadio El Bayu" }], ciudad: 'Pola de Siero', provincia: 'Asturias', lat: 43.38407, lon: -5.66025 },
  { id: 'alejandro-ortea', nombres: [{ nombre: "Campo Alejandro Ortea" }], ciudad: 'Noreña', provincia: 'Asturias', lat: 43.39203, lon: -5.70433 },
  { id: 'campo-castrillon', nombres: [{ nombre: "Campo de El Ferrota" }], ciudad: 'Castrillón', provincia: 'Asturias', lat: 43.55719, lon: -5.97753 },
  { id: 'campo-cudillero', nombres: [{ nombre: "Estadio La Roja" }], ciudad: 'Cudillero', provincia: 'Asturias', lat: 43.561546, lon: -6.164156 },
  { id: 'campo-colloto', nombres: [{ nombre: "Campo de la S.D. Colloto" }], ciudad: 'Colloto (Siero)', provincia: 'Asturias', lat: 43.37949, lon: -5.79207, aprox: true },
  { id: 'campo-navarro', nombres: [{ nombre: "Campo de Tabiella" }], ciudad: 'Avilés', provincia: 'Asturias', lat: 43.5702, lon: -5.8928 },
  { id: 'la-cruz-ceares', nombres: [{ nombre: "Campo de La Cruz" }], ciudad: 'Ceares (Gijón)', provincia: 'Asturias', lat: 43.53038, lon: -5.65529, aprox: true },
  { id: 'san-pedro-andes', nombres: [{ nombre: "Campo de San Pedro" }], ciudad: 'Andés (Navia)', provincia: 'Asturias', lat: 43.5275, lon: -6.6985, aprox: true },
  { id: 'campo-gijon-industrial', nombres: [{ nombre: "Campo del Gijón Industrial" }], ciudad: 'Gijón', provincia: 'Asturias', lat: 43.53537, lon: -5.69716, aprox: true },
  { id: 'vega-de-anzo', nombres: [{ nombre: "Estadio Marqués de la Vega de Anzo" }], ciudad: 'Grado', provincia: 'Asturias', lat: 43.38989, lon: -6.01017 },
  { id: 'campo-olloniego', nombres: [{ nombre: "Campo del Nalón C.F." }], ciudad: 'Olloniego (Oviedo)', provincia: 'Asturias', lat: 43.29878, lon: -5.82882, aprox: true },
  { id: 'la-xungueira', nombres: [{ nombre: "Campo La Xungueira" }], ciudad: 'Tapia de Casariego', provincia: 'Asturias', lat: 43.565492, lon: -6.940656 },
  { id: 'campo-ribadesella', nombres: [{ nombre: "Campo de Oreyana" }], ciudad: 'Ribadesella', provincia: 'Asturias', lat: 43.45796, lon: -5.047601 },
  { id: 'sergio-sanchez-berron', nombres: [{ nombre: "Campo Sergio Sánchez" }], ciudad: 'El Berrón (Siero)', provincia: 'Asturias', lat: 43.38187, lon: -5.69584 },
  { id: 'el-floran', nombres: [{ nombre: "Estadio El Florán" }], ciudad: 'Sotrondio (San Martín del Rey Aurelio)', provincia: 'Asturias', lat: 43.275399, lon: -5.5951 },
  { id: 'les-tolvas', nombres: [{ nombre: "Estadio Les Tolvas" }], ciudad: 'Pola de Laviana', provincia: 'Asturias', lat: 43.251987, lon: -5.56751 },
  { id: 'el-sardinero', nombres: [{ nombre: "Campos de Sport de El Sardinero" }], ciudad: 'Santander', provincia: 'Cantabria', lat: 43.47669, lon: -3.79157 },
  { id: 'la-albericia', nombres: [{ nombre: "Instalaciones Nando Yosu (La Albericia)" }], ciudad: 'Santander', provincia: 'Cantabria', lat: 43.46238, lon: -3.84885 },
  { id: 'el-malecon', nombres: [{ nombre: "Estadio El Malecón" }], ciudad: 'Torrelavega', provincia: 'Cantabria', lat: 43.35045, lon: -4.06278 },
  { id: 'la-caseta', nombres: [{ nombre: "Campo La Caseta" }], ciudad: 'Noja', provincia: 'Cantabria', lat: 43.48133, lon: -3.52101, aprox: true },
  { id: 'la-planilla', nombres: [{ nombre: "La Planilla" }], ciudad: 'Calahorra', provincia: 'La Rioja', lat: 42.30354, lon: -1.97536 },
  { id: 'santa-ana-tanos', nombres: [{ nombre: "Campo Santa Ana" }], ciudad: 'Tanos (Torrelavega)', provincia: 'Cantabria', lat: 43.33246, lon: -4.0438, aprox: true },
  { id: 'riazor', nombres: [{ nombre: "Estadio Abanca-Riazor" }], ciudad: 'La Coruña', provincia: 'La Coruña', lat: 43.36872, lon: -8.41751 },
  { id: 'balaidos', nombres: [{ nombre: "Estadio Abanca-Balaídos" }], ciudad: 'Vigo', provincia: 'Pontevedra', lat: 42.21281, lon: -8.73929 },
  { id: 'barreiro', nombres: [{ nombre: "Estadio de Barreiro" }], ciudad: 'Vigo', provincia: 'Pontevedra', lat: 42.22861, lon: -8.68078 },
  { id: 'anxo-carro', nombres: [{ nombre: "Estadio Anxo Carro" }], ciudad: 'Lugo', provincia: 'Lugo', lat: 43.00334, lon: -7.57098 },
  { id: 'a-malata', nombres: [{ nombre: "Estadio de A Malata" }], ciudad: 'Ferrol', provincia: 'La Coruña', lat: 43.49122, lon: -8.23941 },
  { id: 'o-couto', nombres: [{ nombre: "Estadio de O Couto" }], ciudad: 'Orense', provincia: 'Orense', lat: 42.34002, lon: -7.87618 },
  { id: 'pasaron', nombres: [{ nombre: "Estadio Municipal de Pasarón" }], ciudad: 'Pontevedra', provincia: 'Pontevedra', lat: 42.43859, lon: -8.64136 },
  { id: 'san-lazaro', nombres: [{ nombre: "Estadio Multiusos de San Lázaro" }], ciudad: 'Santiago de Compostela', provincia: 'La Coruña', lat: 42.88271, lon: -8.51684 },
  { id: 'o-vao', nombres: [{ nombre: "Campo de O Vao" }], ciudad: 'Vigo', provincia: 'Pontevedra', lat: 42.19722, lon: -8.79007, aprox: true },
  { id: 'pardinas', nombres: [{ nombre: "Campo Municipal de Pardiñas" }], ciudad: 'Somozas', provincia: 'La Coruña', lat: 43.52747, lon: -7.9216, aprox: true },
  { id: 'elvina', nombres: [{ nombre: "Campo de Elviña" }], ciudad: 'La Coruña', provincia: 'La Coruña', lat: 43.34223, lon: -8.4127, aprox: true },
  { id: 'jose-zorrilla', nombres: [{ nombre: "Estadio José Zorrilla" }], ciudad: 'Valladolid', provincia: 'Valladolid', lat: 41.64458, lon: -4.76126 },
  { id: 'anexos-zorrilla', nombres: [{ nombre: "Anexos del José Zorrilla" }], ciudad: 'Valladolid', provincia: 'Valladolid', lat: 41.6455, lon: -4.759, aprox: true },
  { id: 'reino-de-leon', nombres: [{ nombre: "Estadio Reino de León" }], ciudad: 'León', provincia: 'León', lat: 42.58734, lon: -5.57691 },
  { id: 'el-toralin', nombres: [{ nombre: "Estadio El Toralín" }], ciudad: 'Ponferrada', provincia: 'León', lat: 42.55759, lon: -6.59941 },
  { id: 'dehesa-de-san-juan', nombres: [{ nombre: "Campo La Dehesa de San Juan" }], ciudad: 'Fuentesnuevas (Ponferrada)', provincia: 'León', lat: 42.568383, lon: -6.64102, desaparecido: true },
  { id: 'la-eragudina', nombres: [{ nombre: "Estadio La Eragudina" }], ciudad: 'Astorga', provincia: 'León', lat: 42.45117, lon: -6.05783 },
  { id: 'anduva', nombres: [{ nombre: "Estadio Municipal de Anduva" }], ciudad: 'Miranda de Ebro', provincia: 'Burgos', lat: 42.68083, lon: -2.93556 },
  { id: 'el-plantio', nombres: [{ nombre: "Estadio Municipal de El Plantío" }], ciudad: 'Burgos', provincia: 'Burgos', lat: 42.34436, lon: -3.68089 },
  { id: 'los-pajaritos', nombres: [{ nombre: "Estadio Municipal Los Pajaritos" }], ciudad: 'Soria', provincia: 'Soria', lat: 41.75457, lon: -2.46792 },
  { id: 'ruta-de-la-plata', nombres: [{ nombre: "Estadio Ruta de la Plata" }], ciudad: 'Zamora', provincia: 'Zamora', lat: 41.4867, lon: -5.7478 },
  { id: 'nueva-balastera', nombres: [{ nombre: "Estadio Nueva Balastera" }], ciudad: 'Palencia', provincia: 'Palencia', lat: 42.0118, lon: -4.51549 },
  { id: 'helmantico', nombres: [{ nombre: "Estadio Helmántico" }], ciudad: 'Villares de la Reina (Salamanca)', provincia: 'Salamanca', lat: 40.99544, lon: -5.66568 },
  { id: 'municipal-guijuelo', nombres: [{ nombre: "Estadio Municipal de Guijuelo" }], ciudad: 'Guijuelo', provincia: 'Salamanca', lat: 40.55788, lon: -5.67044, aprox: true },
  { id: 'adolfo-suarez', nombres: [{ nombre: "Estadio Adolfo Suárez" }], ciudad: 'Ávila', provincia: 'Ávila', lat: 40.64623, lon: -4.70099 },
  { id: 'san-mames-antiguo', nombres: [{ nombre: "Estadio de San Mamés (antiguo)" }], ciudad: 'Bilbao', provincia: 'Vizcaya', lat: 43.26387, lon: -2.94795, aprox: true },
  { id: 'san-mames', nombres: [{ nombre: "Estadio de San Mamés" }], ciudad: 'Bilbao', provincia: 'Vizcaya', lat: 43.2642, lon: -2.94937 },
  { id: 'lezama', nombres: [{ nombre: "Instalaciones de Lezama" }], ciudad: 'Lezama', provincia: 'Vizcaya', lat: 43.2775, lon: -2.83932 },
  { id: 'luigi-ferraris', nombres: [{ nombre: "Stadio Luigi Ferraris" }], ciudad: 'Génova', provincia: 'Génova', lat: 44.416431, lon: 8.952428 },
  { id: 'atocha', nombres: [{ nombre: "Estadio de Atocha" }], ciudad: 'San Sebastián', provincia: 'Guipúzcoa', lat: 43.3173, lon: -1.9737, aprox: true, desaparecido: true },
  { id: 'anoeta', nombres: [{ nombre: "Estadio de Anoeta", hasta: '2019-06-30' }, { nombre: "Reale Arena", desde: '2019-07-01' }], ciudad: 'San Sebastián', provincia: 'Guipúzcoa', lat: 43.30139, lon: -1.97357 },
  { id: 'zubieta', nombres: [{ nombre: "Instalaciones de Zubieta" }], ciudad: 'Zubieta (San Sebastián)', provincia: 'Guipúzcoa', lat: 43.2589, lon: -2.02382, aprox: true },
  { id: 'ipurua', nombres: [{ nombre: "Estadio Municipal de Ipurua" }], ciudad: 'Éibar', provincia: 'Guipúzcoa', lat: 43.18172, lon: -2.47588 },
  { id: 'mendizorroza', nombres: [{ nombre: "Estadio de Mendizorroza" }], ciudad: 'Vitoria', provincia: 'Álava', lat: 42.837111, lon: -2.688044 },
  { id: 'lasesarre', nombres: [{ nombre: "Estadio de Lasesarre" }], ciudad: 'Baracaldo', provincia: 'Vizcaya', lat: 43.30293, lon: -2.98654 },
  { id: 'las-llanas', nombres: [{ nombre: "Campo de Las Llanas" }], ciudad: 'Sestao', provincia: 'Vizcaya', lat: 43.31127, lon: -3.00925 },
  { id: 'arlonagusia', nombres: [{ nombre: "Campo de Arlonagusia" }], ciudad: 'Lemona', provincia: 'Vizcaya', lat: 43.20993, lon: -2.77691 },
  { id: 'urritxe', nombres: [{ nombre: "Campo Municipal de Urritxe" }], ciudad: 'Amorebieta-Echano', provincia: 'Vizcaya', lat: 43.22149, lon: -2.72553 },
  { id: 'larrinaga', nombres: [{ nombre: "Campo de Larrinaga" }], ciudad: 'Amurrio', provincia: 'Álava', lat: 43.053, lon: -3.0018 },
  { id: 'stadium-gal', nombres: [{ nombre: "Stadium Gal" }], ciudad: 'Irún', provincia: 'Guipúzcoa', lat: 43.3453, lon: -1.78639 },
  { id: 'el-sadar', nombres: [{ nombre: "Estadio El Sadar" }], ciudad: 'Pamplona', provincia: 'Navarra', lat: 42.79666, lon: -1.63713 },
  { id: 'tajonar', nombres: [{ nombre: "Instalaciones de Tajonar" }], ciudad: 'Tajonar', provincia: 'Navarra', lat: 42.76905, lon: -1.61004, aprox: true },
  { id: 'san-francisco-tafalla', nombres: [{ nombre: "Campo de San Francisco" }], ciudad: 'Tafalla', provincia: 'Navarra', lat: 42.51297, lon: -1.70683, aprox: true },
  { id: 'las-gaunas', nombres: [{ nombre: "Estadio Municipal de Las Gaunas" }], ciudad: 'Logroño', provincia: 'La Rioja', lat: 42.45318, lon: -2.45262 },
  { id: 'el-mazo', nombres: [{ nombre: "Campo El Mazo" }], ciudad: 'Haro', provincia: 'La Rioja', lat: 42.56706, lon: -2.85131 },
  { id: 'la-molineta', nombres: [{ nombre: "Campo La Molineta" }], ciudad: 'Alfaro', provincia: 'La Rioja', lat: 42.15346, lon: -1.74191 },
  { id: 'la-romareda', nombres: [{ nombre: "Estadio de La Romareda" }], ciudad: 'Zaragoza', provincia: 'Zaragoza', lat: 41.63667, lon: -0.90194 },
  { id: 'ibercaja-estadio', nombres: [{ nombre: "Ibercaja Estadio" }], ciudad: 'Zaragoza', provincia: 'Zaragoza', lat: 41.68413, lon: -0.89561 },
  { id: 'el-alcoraz', nombres: [{ nombre: "Estadio El Alcoraz" }], ciudad: 'Huesca', provincia: 'Huesca', lat: 42.13184, lon: -0.42415 },
  { id: 'campo-la-muela', nombres: [{ nombre: "Campo Municipal de La Muela" }], ciudad: 'La Muela', provincia: 'Zaragoza', lat: 41.58047, lon: -1.1162, aprox: true },
  { id: 'bernabeu', nombres: [{ nombre: "Estadio Santiago Bernabéu" }], ciudad: 'Madrid', provincia: 'Madrid', lat: 40.45304, lon: -3.6882 },
  { id: 'metropolitano', nombres: [{ nombre: "Wanda Metropolitano", hasta: '2022-06-30' }, { nombre: "Cívitas Metropolitano", desde: '2022-07-01', hasta: '2024-06-30' }, { nombre: "Riyadh Air Metropolitano", desde: '2024-07-01' }], ciudad: 'Madrid', provincia: 'Madrid', lat: 40.43601, lon: -3.5997 },
  { id: 'cerro-del-espino', nombres: [{ nombre: "Estadio Cerro del Espino" }], ciudad: 'Majadahonda', provincia: 'Madrid', lat: 40.45756, lon: -3.86029 },
  { id: 'alfredo-di-stefano', nombres: [{ nombre: "Estadio Alfredo Di Stéfano" }], ciudad: 'Madrid (Valdebebas)', provincia: 'Madrid', lat: 40.47694, lon: -3.61506 },
  { id: 'vallecas', nombres: [{ nombre: "Estadio de Vallecas" }], ciudad: 'Madrid', provincia: 'Madrid', lat: 40.39176, lon: -3.65874 },
  { id: 'cd-rayo', nombres: [{ nombre: "Ciudad Deportiva del Rayo Vallecano" }], ciudad: 'Madrid', provincia: 'Madrid', lat: 40.37711, lon: -3.61269, aprox: true },
  { id: 'coliseum', nombres: [{ nombre: "Coliseum Alfonso Pérez" }], ciudad: 'Getafe', provincia: 'Madrid', lat: 40.32572, lon: -3.71493 },
  { id: 'cd-getafe', nombres: [{ nombre: "Ciudad Deportiva del Getafe C.F." }], ciudad: 'Getafe', provincia: 'Madrid', lat: 40.32412, lon: -3.71096, aprox: true },
  { id: 'butarque', nombres: [{ nombre: "Estadio Municipal de Butarque" }], ciudad: 'Leganés', provincia: 'Madrid', lat: 40.34056, lon: -3.76064 },
  { id: 'santo-domingo', nombres: [{ nombre: "Estadio Santo Domingo" }], ciudad: 'Alcorcón', provincia: 'Madrid', lat: 40.33888, lon: -3.84051 },
  { id: 'fernando-torres', nombres: [{ nombre: "Estadio Fernando Torres" }], ciudad: 'Fuenlabrada', provincia: 'Madrid', lat: 40.29111, lon: -3.82669 },
  { id: 'el-val', nombres: [{ nombre: "Estadio Municipal del Val" }], ciudad: 'Alcalá de Henares', provincia: 'Madrid', lat: 40.48293, lon: -3.34714 },
  { id: 'matapinonera', nombres: [{ nombre: "Estadio Nuevo Matapiñonera" }], ciudad: 'San Sebastián de los Reyes', provincia: 'Madrid', lat: 40.58824, lon: -3.67345 },
  { id: 'pedro-escartin', nombres: [{ nombre: "Estadio Pedro Escartín" }], ciudad: 'Guadalajara', provincia: 'Guadalajara', lat: 40.63452, lon: -3.18241 },
  { id: 'camp-d-esports', nombres: [{ nombre: "Camp d'Esports" }], ciudad: 'Lleida', provincia: 'Lérida', lat: 41.6195, lon: 0.6185, aprox: true },
  { id: 'salto-del-caballo', nombres: [{ nombre: "Estadio Salto del Caballo" }], ciudad: 'Toledo', provincia: 'Toledo', lat: 39.86902, lon: -4.01809 },
  { id: 'la-fuensanta', nombres: [{ nombre: "Estadio Municipal de La Fuensanta" }], ciudad: 'Cuenca', provincia: 'Cuenca', lat: 40.07568, lon: -2.14583 },
  { id: 'carlos-belmonte', nombres: [{ nombre: "Estadio Carlos Belmonte" }], ciudad: 'Albacete', provincia: 'Albacete', lat: 38.98108, lon: -1.85214 },
  { id: 'municipal-la-roda', nombres: [{ nombre: "Estadio Municipal de La Roda" }], ciudad: 'La Roda', provincia: 'Albacete', lat: 39.201, lon: -2.15043, aprox: true },
  { id: 'ciudad-de-puertollano', nombres: [{ nombre: "Estadio Ciudad de Puertollano" }], ciudad: 'Puertollano', provincia: 'Ciudad Real', lat: 38.68289, lon: -4.08875 },
  { id: 'principe-felipe', nombres: [{ nombre: "Estadio Príncipe Felipe" }], ciudad: 'Cáceres', provincia: 'Cáceres', lat: 39.48705, lon: -6.41239 },
  { id: 'romero-cuerda', nombres: [{ nombre: "Estadio Romero Cuerda" }], ciudad: 'Villanueva de la Serena', provincia: 'Badajoz', lat: 38.97476, lon: -5.78629 },
  { id: 'francisco-de-la-hera', nombres: [{ nombre: "Estadio Francisco de la Hera" }], ciudad: 'Almendralejo', provincia: 'Badajoz', lat: 38.68438, lon: -6.41468 },
  { id: 'la-isla-coria', nombres: [{ nombre: "Estadio La Isla" }], ciudad: 'Coria', provincia: 'Cáceres', lat: 39.97936, lon: -6.53771, aprox: true },
  { id: 'campo-cerro-de-reyes', nombres: [{ nombre: "Campo del Cerro de Reyes" }], ciudad: 'Badajoz', provincia: 'Badajoz', lat: 38.86787, lon: -6.96107, aprox: true },
  { id: 'camp-nou', nombres: [{ nombre: "Spotify Camp Nou" }], ciudad: 'Barcelona', provincia: 'Barcelona', lat: 41.38078, lon: 2.11565 },
  { id: 'vilatenim', nombres: [{ nombre: "Estadi Municipal de Vilatenim" }], ciudad: 'Figueres', provincia: 'Gerona', lat: 42.2667, lon: 2.9617, aprox: true },
  { id: 'linarejos', nombres: [{ nombre: "Estadio Municipal de Linarejos" }], ciudad: 'Linares', provincia: 'Jaén', lat: 38.0951, lon: -3.6364, aprox: true },
  { id: 'los-carmenes-antiguo', nombres: [{ nombre: "Estadio de Los Cármenes (antiguo)" }], ciudad: 'Granada', provincia: 'Granada', lat: 37.19049, lon: -3.60586, desaparecido: true },
  { id: 'ciudad-deportiva-real-madrid', nombres: [{ nombre: "Ciudad Deportiva del Real Madrid" }], ciudad: 'Madrid', provincia: 'Madrid', lat: 40.4775, lon: -3.688056, desaparecido: true },
  { id: 'el-almarjal', nombres: [{ nombre: "Estadio de El Almarjal" }], ciudad: 'Cartagena', provincia: 'Murcia', lat: 37.6075, lon: -0.9845, aprox: true, desaparecido: true },
  { id: 'javier-marquina', nombres: [{ nombre: "Campo Javier Marquina" }], ciudad: 'El Grao (Castellón de la Plana)', provincia: 'Castellón', lat: 39.9735, lon: 0.0135, aprox: true },
  { id: 'ciudad-deportiva-real-zaragoza', nombres: [{ nombre: "Ciudad Deportiva del Real Zaragoza" }], ciudad: 'Cuarte de Huerva', provincia: 'Zaragoza', lat: 41.594625, lon: -0.94899722 },
  { id: 'los-carmenes-antiguo', nombres: [{ nombre: "Estadio de Los Cármenes" }], ciudad: 'Granada', provincia: 'Granada', lat: 37.19049, lon: -3.60586, desaparecido: true },
  { id: 'el-mirador-antiguo', nombres: [{ nombre: "Estadio El Mirador" }], ciudad: 'Algeciras', provincia: 'Cádiz', lat: 36.1408, lon: -5.4562, aprox: true, desaparecido: true },
  { id: 'la-balastera-antigua', nombres: [{ nombre: "Estadio La Balastera" }], ciudad: 'Palencia', provincia: 'Palencia', lat: 42.0096, lon: -4.5288, aprox: true, desaparecido: true },
  { id: 'empetrol-puertollano', nombres: [{ nombre: "Campo de Deportes Empetrol" }], ciudad: 'Puertollano', provincia: 'Ciudad Real', lat: 38.6871, lon: -4.1073, aprox: true },
  { id: 'mini-estadi', nombres: [{ nombre: "Mini Estadi" }], ciudad: 'Barcelona', provincia: 'Barcelona', lat: 41.3783, lon: 2.1186, aprox: true },
  { id: 'rcde-stadium', nombres: [{ nombre: "RCDE Stadium" }], ciudad: 'Cornellá de Llobregat', provincia: 'Barcelona', lat: 41.34786, lon: 2.07646 },
  { id: 'montjuic', nombres: [{ nombre: "Estadi Olímpic Lluís Companys" }], ciudad: 'Barcelona', provincia: 'Barcelona', lat: 41.36472, lon: 2.15556 },
  { id: 'montilivi', nombres: [{ nombre: "Estadi Municipal de Montilivi" }], ciudad: 'Gerona', provincia: 'Gerona', lat: 41.96123, lon: 2.829 },
  { id: 'nou-estadi-tarragona', nombres: [{ nombre: "Nou Estadi de Tarragona" }], ciudad: 'Tarragona', provincia: 'Tarragona', lat: 41.12701, lon: 1.27364 },
  { id: 'municipal-reus', nombres: [{ nombre: "Estadi Municipal de Reus" }], ciudad: 'Reus', provincia: 'Tarragona', lat: 41.15511, lon: 1.08669 },
  { id: 'nova-creu-alta', nombres: [{ nombre: "Estadi de la Nova Creu Alta" }], ciudad: 'Sabadell', provincia: 'Barcelona', lat: 41.55472, lon: 2.09133 },
  { id: 'municipal-badalona', nombres: [{ nombre: "Estadi Municipal de Badalona" }], ciudad: 'Badalona', provincia: 'Barcelona', lat: 41.45625, lon: 2.23685 },
  { id: 'nou-congost', nombres: [{ nombre: "Nou Estadi del Congost" }], ciudad: 'Manresa', provincia: 'Barcelona', lat: 41.72535, lon: 1.80952, aprox: true },
  { id: 'palamos', nombres: [{ nombre: "Nou Estadi Municipal de Palamós" }], ciudad: 'Palamós', provincia: 'Gerona', lat: 41.8536, lon: 3.12138 },
  { id: 'son-moix', nombres: [{ nombre: "Estadi de Son Moix" }], ciudad: 'Palma de Mallorca', provincia: 'Baleares', lat: 39.58993, lon: 2.63012 },
  { id: 'luis-sitjar', nombres: [{ nombre: "Estadio Lluís Sitjar" }], ciudad: 'Palma de Mallorca', provincia: 'Baleares', lat: 39.5808778, lon: 2.6407694 },
  { id: 'son-bibiloni', nombres: [{ nombre: "Ciudad Deportiva Son Bibiloni" }], ciudad: 'Palma de Mallorca', provincia: 'Baleares', lat: 39.64395, lon: 2.66643, aprox: true },
  { id: 'sa-plana', nombres: [{ nombre: "Camp de Sa Plana" }], ciudad: 'Andrache', provincia: 'Baleares', lat: 39.59677, lon: 2.42363, aprox: true },
  { id: 'can-misses', nombres: [{ nombre: "Estadio de Can Misses" }], ciudad: 'Ibiza', provincia: 'Baleares', lat: 38.9131, lon: 1.4236 },
  { id: 'estadi-nacional-andorra', nombres: [{ nombre: "Estadi Nacional" }], ciudad: 'Andorra la Vieja', provincia: 'Andorra', lat: 42.50466, lon: 1.51758 },
  { id: 'mestalla', nombres: [{ nombre: "Campo de Mestalla", hasta: '1969-12-31' }, { nombre: "Estadio Luis Casanova", desde: '1970-01-01', hasta: '1994-12-31' }, { nombre: "Camp de Mestalla", desde: '1995-01-01' }], ciudad: 'Valencia', provincia: 'Valencia', lat: 39.47472, lon: -0.35833 },
  { id: 'ciutat-de-valencia', nombres: [{ nombre: "Estadi Ciutat de València" }], ciudad: 'Valencia', provincia: 'Valencia', lat: 39.49464, lon: -0.36386 },
  { id: 'la-ceramica', nombres: [{ nombre: "El Madrigal", hasta: '2017-01-07' }, { nombre: "Estadio de la Cerámica", desde: '2017-01-08' }], ciudad: 'Villarreal', provincia: 'Castellón', lat: 39.94421, lon: -0.1034 },
  { id: 'mini-estadi-villarreal', nombres: [{ nombre: "Mini Estadi (Ciudad Deportiva del Villarreal)" }], ciudad: 'Villarreal', provincia: 'Castellón', lat: 39.9535, lon: -0.1165, aprox: true },
  { id: 'martinez-valero', nombres: [{ nombre: "Estadio Martínez Valero" }], ciudad: 'Elche', provincia: 'Alicante', lat: 38.26704, lon: -0.66331 },
  { id: 'pepico-amat', nombres: [{ nombre: "Estadio Nuevo Pepico Amat" }], ciudad: 'Elda', provincia: 'Alicante', lat: 38.46985, lon: -0.79412 },
  { id: 'foietes', nombres: [{ nombre: "Estadio Municipal de Foietes" }], ciudad: 'Benidorm', provincia: 'Alicante', lat: 38.5445, lon: -0.1265, aprox: true },
  { id: 'castalia', nombres: [{ nombre: "Estadio Castalia", hasta: '2023-06-30' }, { nombre: "SkyFi Castalia", desde: '2023-07-01' }], ciudad: 'Castellón de la Plana', provincia: 'Castellón', lat: 39.99614, lon: -0.03864 },
  { id: 'cartagonova', nombres: [{ nombre: "Estadio Cartagonova" }], ciudad: 'Cartagena', provincia: 'Murcia', lat: 37.60967, lon: -0.99604 },
  { id: 'nueva-condomina', nombres: [{ nombre: "Estadio Nueva Condomina" }], ciudad: 'Murcia', provincia: 'Murcia', lat: 38.04222, lon: -1.14473 },
  { id: 'la-condomina', nombres: [{ nombre: "Estadio La Condomina" }], ciudad: 'Murcia', provincia: 'Murcia', lat: 37.9863, lon: -1.12148 },
  { id: 'artes-carrasco', nombres: [{ nombre: "Estadio Francisco Artés Carrasco" }], ciudad: 'Lorca', provincia: 'Murcia', lat: 37.63882, lon: -1.73518 },
  { id: 'san-jose-lorca', nombres: [{ nombre: "Estadio Municipal de San José" }], ciudad: 'Lorca', provincia: 'Murcia', lat: 37.66692, lon: -1.70361 },
  { id: 'estadio-romano', nombres: [{ nombre: "Estadio Romano José Fouto" }], ciudad: 'Mérida', provincia: 'Badajoz', lat: 38.9139333, lon: -6.3364056 },
  { id: 'el-morao', nombres: [{ nombre: "Estadio El Morao" }], ciudad: 'Caravaca de la Cruz', provincia: 'Murcia', lat: 38.09747, lon: -1.86773 },
  { id: 'carranza', nombres: [{ nombre: "Estadio Ramón de Carranza", hasta: '2021-08-31' }, { nombre: "Estadio Nuevo Mirandilla", desde: '2021-09-01' }], ciudad: 'Cádiz', provincia: 'Cádiz', lat: 36.5026, lon: -6.27302 },
  { id: 'nuevo-arcangel', nombres: [{ nombre: "Estadio Nuevo Arcángel" }], ciudad: 'Córdoba', provincia: 'Córdoba', lat: 37.87212, lon: -4.76352 },
  { id: 'los-carmenes', nombres: [{ nombre: "Estadio Nuevo Los Cármenes" }], ciudad: 'Granada', provincia: 'Granada', lat: 37.15289, lon: -3.59589 },
  { id: 'juegos-mediterraneos', nombres: [{ nombre: "Estadio de los Juegos Mediterráneos" }], ciudad: 'Almería', provincia: 'Almería', lat: 36.84, lon: -2.43528 },
  { id: 'la-rosaleda', nombres: [{ nombre: "Estadio La Rosaleda" }], ciudad: 'Málaga', provincia: 'Málaga', lat: 36.73494, lon: -4.42653 },
  { id: 'sanchez-pizjuan', nombres: [{ nombre: "Estadio Ramón Sánchez-Pizjuán" }], ciudad: 'Sevilla', provincia: 'Sevilla', lat: 37.38409, lon: -5.97063 },
  { id: 'jesus-navas', nombres: [{ nombre: "Estadio Jesús Navas" }], ciudad: 'Sevilla', provincia: 'Sevilla', lat: 37.35223, lon: -5.9461 },
  { id: 'la-cartuja', nombres: [{ nombre: "Estadio de La Cartuja" }], ciudad: 'Sevilla', provincia: 'Sevilla', lat: 37.41724, lon: -6.00461 },
  { id: 'villamarin', nombres: [{ nombre: "Estadio Benito Villamarín", hasta: '1997-06-30' }, { nombre: "Estadio Manuel Ruiz de Lopera", desde: '1997-07-01', hasta: '2010-06-30' }, { nombre: "Estadio Benito Villamarín", desde: '2010-07-01' }], ciudad: 'Sevilla', provincia: 'Sevilla', lat: 37.35648, lon: -5.98172 },
  { id: 'alfonso-murube', nombres: [{ nombre: "Estadio Alfonso Murube" }], ciudad: 'Ceuta', provincia: 'Ceuta', lat: 35.8856, lon: -5.32804 },
  { id: 'heliodoro', nombres: [{ nombre: "Estadio Heliodoro Rodríguez López" }], ciudad: 'Santa Cruz de Tenerife', provincia: 'Santa Cruz de Tenerife', lat: 28.46324, lon: -16.26055 },
  { id: 'campo-tenerife-b', nombres: [{ nombre: "Campo del C.D. Tenerife B" }], ciudad: 'Tenerife', provincia: 'Santa Cruz de Tenerife', lat: 28.49517, lon: -16.31936, aprox: true },
  { id: 'antonio-dominguez', nombres: [{ nombre: "Estadio Antonio Domínguez Alfonso" }], ciudad: 'Arona', provincia: 'Santa Cruz de Tenerife', lat: 28.05972, lon: -16.72611 },
  { id: 'gran-canaria', nombres: [{ nombre: "Estadio de Gran Canaria" }], ciudad: 'Las Palmas de Gran Canaria', provincia: 'Las Palmas', lat: 28.10023, lon: -15.45672 },
  { id: 'municipal-vecindario', nombres: [{ nombre: "Estadio Municipal de Vecindario" }], ciudad: 'Vecindario', provincia: 'Las Palmas', lat: 27.84815, lon: -15.44817, aprox: true },
  { id: 'campo-ulpgc', nombres: [{ nombre: "Campo de la Universidad de Las Palmas" }], ciudad: 'Las Palmas de Gran Canaria', provincia: 'Las Palmas', lat: 28.12887, lon: -15.4349, aprox: true },
  { id: 'ciudad-deportiva-lanzarote', nombres: [{ nombre: "Ciudad Deportiva de Lanzarote" }], ciudad: 'Arrecife', provincia: 'Las Palmas', lat: 28.9725, lon: -13.561 },
  { id: 'estadio-insular', nombres: [{ nombre: "Estadio Insular" }], ciudad: 'Las Palmas de Gran Canaria', provincia: 'Las Palmas', lat: 28.128978, lon: -15.433814 },
  { id: 'juan-rojas', nombres: [{ nombre: "Estadio Juan Rojas" }], ciudad: 'Almería', provincia: 'Almería', lat: 36.86208, lon: -2.44542 },
  { id: 'olimpic-terrassa', nombres: [{ nombre: "Estadi Olímpic de Terrassa" }], ciudad: 'Terrassa', provincia: 'Barcelona', lat: 41.576133, lon: 2.011142 },
  { id: 'el-vivero', nombres: [{ nombre: "Estadio El Vivero" }], ciudad: 'Badajoz', provincia: 'Badajoz', lat: 38.8853294, lon: -6.9937945, desaparecido: true },
  { id: 'sarria', nombres: [{ nombre: "Estadi de Sarrià" }], ciudad: 'Barcelona', provincia: 'Barcelona', lat: 41.3953, lon: 2.1364, aprox: true, desaparecido: true },
  { id: 'jose-rico-perez', nombres: [{ nombre: "Estadio José Rico Pérez" }], ciudad: 'Alicante', provincia: 'Alicante', lat: 38.3459, lon: -0.4889, aprox: true },
  { id: 'nuevo-vivero', nombres: [{ nombre: "Estadio Nuevo Vivero" }], ciudad: 'Badajoz', provincia: 'Badajoz', lat: 38.858922, lon: -7.005886 },
  { id: 'chapin', nombres: [{ nombre: "Estadio Municipal de Chapín" }], ciudad: 'Jerez de la Frontera', provincia: 'Cádiz', lat: 36.689167, lon: -6.120278 },
  { id: 'santo-domingo-ejido', nombres: [{ nombre: "Estadio Municipal de Santo Domingo" }], ciudad: 'El Ejido', provincia: 'Almería', lat: 36.764189, lon: -2.800494 },
  { id: 'vicente-calderon', nombres: [{ nombre: "Estadio Vicente Calderón" }], ciudad: 'Madrid', provincia: 'Madrid', lat: 40.40167, lon: -3.72056, desaparecido: true },
  { id: 'colombino', nombres: [{ nombre: "Estadio Colombino" }], ciudad: 'Huelva', provincia: 'Huelva', lat: 37.258855, lon: -6.93704, desaparecido: true },
  { id: 'nuevo-colombino', nombres: [{ nombre: "Estadio Nuevo Colombino" }], ciudad: 'Huelva', provincia: 'Huelva', lat: 37.246389, lon: -6.954167 },
  { id: 'nueva-victoria-jaen', nombres: [{ nombre: "Nuevo Estadio de La Victoria" }], ciudad: 'Jaén', provincia: 'Jaén', lat: 37.775417, lon: -3.7675 },
];

CLUB_DATA.camposClubes = {
  'Real Oviedo': [{ campo: 'carlos-tartiere-antiguo', hasta: '2000-06-30' }, { campo: 'carlos-tartiere', desde: '2000-07-01' }],
  'Real Sporting de Gijón': 'el-molinon',
  'Real Sporting de Gijón B': 'mareo',
  'Real Avilés C.F.': 'roman-suarez-puerta',
  'Real Avilés Industrial C.F.': 'roman-suarez-puerta',
  'Terrassa F.C.': 'olimpic-terrassa',
  'C.D. Badajoz': [{ campo: 'el-vivero', hasta: '1998-12-01' }, { campo: 'nuevo-vivero', desde: '1998-12-02' }],
  'Xerez C.D.': 'chapin',
  'Club Polideportivo Ejido': 'santo-domingo-ejido',
  'U.P. de Langreo': 'ganzabal',
  'Caudal Deportivo': 'hermanos-antuna',
  'Club Marino de Luanco': 'miramar',
  'C.D. Marino': 'antonio-dominguez',
  'C.D. Lealtad de Villaviciosa': 'les-caleyes',
  'C.D. Llanes': 'san-jose-llanes',
  'C.D. Universidad de Oviedo': 'san-gregorio',
  'Astur C.F.': 'hermanos-llana',
  'Oviedo A.C.F.': 'hermanos-llana',
  'C.D. Covadonga': 'alvarez-rabanal',
  'C.D. Tuilla': 'el-candin',
  'Candás C.F.': 'la-mata-candas',
  'Club Siero': 'el-bayu',
  'Condal C.F.': 'alejandro-ortea',
  'Club Hispano de Castrillón': 'campo-castrillon',
  'C.D. Cudillero': 'campo-cudillero',
  'C.D. Marino de Cudillero': 'campo-cudillero', // nombre del club desde 2014
  'S.D. Colloto': 'campo-colloto',
  'S.D. Navarro C.F.': 'campo-navarro',
  'U. Ceares': 'la-cruz-ceares',
  'Gijón Industrial': 'campo-gijon-industrial',
  'Andés C.F.': 'san-pedro-andes',
  'C.D. Mosconia': 'vega-de-anzo',
  'Nalón C.F.': 'campo-olloniego',
  'Real Tapia C.F.': 'la-xungueira',
  'Ribadesella C.F.': 'campo-ribadesella',
  'Berrón C.F.': 'sergio-sanchez-berron',
  'C.D. San Martín': 'el-floran',
  'Real Titánico de Laviana': 'les-tolvas',
  'Racing de Santander': 'el-sardinero',
  'Racing de Santander B': 'la-albericia',
  'R.S. Gimnástica de Torrelavega': 'el-malecon',
  'S.D. Noja': 'la-caseta',
  'C.D. Calahorra': 'la-planilla',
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
  'Montañeros C.F.': 'elvina',
  'Real Valladolid': 'jose-zorrilla',
  'Real Valladolid B': 'anexos-zorrilla',
  'R. Valladolid B': 'anexos-zorrilla',
  'Cultural y Deportiva Leonesa': 'reino-de-leon',
  'S.D. Ponferradina': 'el-toralin',
  'C.F. Promesas Ponferrada': 'dehesa-de-san-juan',
  'Atlético Astorga F.C.': 'la-eragudina',
  'Burgos C.F.': 'el-plantio',
  'Real Burgos C.F.': 'el-plantio',
  'C.D. Mirandés': 'anduva',
  'C.D. Numancia': 'los-pajaritos',
  'Zamora C.F.': 'ruta-de-la-plata',
  'C.F. Palencia': 'nueva-balastera',
  'U.D. Salamanca': 'helmantico',
  'C.D. Guijuelo': 'municipal-guijuelo',
  'Real Ávila': 'adolfo-suarez',
  'Athletic Club': [{ campo: 'san-mames-antiguo', hasta: '2013-06-30' }, { campo: 'san-mames', desde: '2013-07-01' }],
  'Bilbao Athletic': 'lezama',
  'Real Sociedad': [{ campo: 'atocha', hasta: '1993-08-12' }, { campo: 'anoeta', desde: '1993-08-13' }],
  'Real Sociedad B': 'zubieta',
  'S.D. Eibar': 'ipurua',
  'Deportivo Alavés': 'mendizorroza',
  'Barakaldo C.F.': 'lasesarre',
  'Sestao River Club': 'las-llanas',
  'Sestao Sport Club': 'las-llanas',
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
  'Castilla C.F.': 'bernabeu',
  'Real Madrid C': 'alfredo-di-stefano',
  'Club Atlético de Madrid': [{ campo: 'vicente-calderon', hasta: '2017-06-30' }, { campo: 'metropolitano', desde: '2017-07-01' }],
  'C.F. Extremadura': 'francisco-de-la-hera',
  'Real Jaén C.F.': 'nueva-victoria-jaen',
  'R.C. Recreativo de Huelva': [{ campo: 'colombino', hasta: '2001-12-31' }, { campo: 'nuevo-colombino', desde: '2002-01-01' }],
  'Club Atlético de Madrid B': 'cerro-del-espino',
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
  'U.E. Lleida': 'camp-d-esports',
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
  'Barcelona Atlético': 'mini-estadi',
  'U.E. Figueres': 'vilatenim',
  'Linares C.F.': 'linarejos',
  'Cartagena F.C.': 'cartagonova',
  'R.C.D. Espanyol': [{ campo: 'sarria', hasta: '1997-06-30' }, { campo: 'montjuic', desde: '1997-07-01', hasta: '2009-06-30' }, { campo: 'rcde-stadium', desde: '2009-07-01' }],
  'Girona F.C.': 'montilivi',
  'Gimnàstic de Tarragona': 'nou-estadi-tarragona',
  'Gimnàstic': 'nou-estadi-tarragona',
  'C.F. Reus Deportiu': 'municipal-reus',
  'C.E. Sabadell': 'nova-creu-alta',
  'C.F. Badalona': 'municipal-badalona',
  'U.E. Manresa': 'nou-congost',
  'U.E. Llagostera': 'palamos',
  'R.C.D. Mallorca': [{ campo: 'luis-sitjar', hasta: '1999-06-30' }, { campo: 'son-moix', desde: '1999-07-01' }],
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
  'Benidorm C.F.': 'foietes',
  'C.D. Castellón': 'castalia',
  'F.C. Cartagena': 'cartagonova',
  'Real Murcia': [{ campo: 'la-condomina', hasta: '2006-10-10' }, { campo: 'nueva-condomina', desde: '2006-10-11' }],
  'U.C.A.M. Murcia': 'la-condomina',
  'Lorca F.C.': 'artes-carrasco',
  'Lorca C.F.': 'san-jose-lorca',
  'C.F. Lorca Deportiva': 'san-jose-lorca',
  'C.F. Calvo Sotelo': 'empetrol-puertollano',
  'Deportivo Turón': 'hermanos-antuna',
  'Algeciras C.F.': 'el-mirador-antiguo',
  'Palencia C.F.': 'la-balastera-antigua',
  'Atlético Madrileño': 'vicente-calderon',
  'C.P. Mérida': 'estadio-romano',
  'Hércules C.F.': 'jose-rico-perez',
  'C.F. Atlético Ciudad': 'artes-carrasco',
  'Caravaca C.F.': 'el-morao',
  'Cádiz C.F.': 'carranza',
  'Cádiz CF': 'carranza',
  'Córdoba C.F.': 'nuevo-arcangel',
  'Granada C.F.': 'los-carmenes',
  'U.D. Almería': [{ campo: 'juan-rojas', hasta: '2004-06-30' }, { campo: 'juegos-mediterraneos', desde: '2004-07-01' }],
  'Málaga C.F.': 'la-rosaleda',
  'Sevilla F.C.': 'sanchez-pizjuan',
  'Sevilla Atlético': 'jesus-navas',
  'Real Betis': [{ campo: 'villamarin', hasta: '2025-06-30' }, { campo: 'la-cartuja', desde: '2025-07-01' }],
  'A.D. Ceuta F.C.': 'alfonso-murube',
  'C.D. Tenerife': 'heliodoro',
  'C.D. Tenerife B': 'campo-tenerife-b',
  'U.D. Las Palmas': [{ campo: 'estadio-insular', hasta: '2003-06-30' }, { campo: 'gran-canaria', desde: '2003-07-01' }],
  'U.D. Vecindario': 'municipal-vecindario',
  'Universidad de Las Palmas de Gran Canaria C.F.': 'campo-ulpgc',
  'U.D. Lanzarote': 'ciudad-deportiva-lanzarote',
  'Genoa C.F.C.': 'luigi-ferraris',
};

// Provincia → comunidad autónoma (para agrupar la lista de campos).
CLUB_DATA.camposComunidades = {
  'Asturias': 'Asturias',
  'Cantabria': 'Cantabria',
  'La Coruña': 'Galicia', 'Lugo': 'Galicia', 'Orense': 'Galicia', 'Pontevedra': 'Galicia',
  'Ávila': 'Castilla y León', 'Burgos': 'Castilla y León', 'León': 'Castilla y León', 'Palencia': 'Castilla y León',
  'Salamanca': 'Castilla y León', 'Segovia': 'Castilla y León', 'Soria': 'Castilla y León', 'Valladolid': 'Castilla y León', 'Zamora': 'Castilla y León',
  'Álava': 'País Vasco', 'Vizcaya': 'País Vasco', 'Guipúzcoa': 'País Vasco',
  'Navarra': 'Navarra',
  'La Rioja': 'La Rioja',
  'Huesca': 'Aragón', 'Teruel': 'Aragón', 'Zaragoza': 'Aragón',
  'Madrid': 'Comunidad de Madrid',
  'Albacete': 'Castilla-La Mancha', 'Ciudad Real': 'Castilla-La Mancha', 'Cuenca': 'Castilla-La Mancha', 'Guadalajara': 'Castilla-La Mancha', 'Toledo': 'Castilla-La Mancha',
  'Badajoz': 'Extremadura', 'Cáceres': 'Extremadura',
  'Barcelona': 'Cataluña', 'Gerona': 'Cataluña', 'Lérida': 'Cataluña', 'Tarragona': 'Cataluña',
  'Baleares': 'Islas Baleares',
  'Génova': 'Italia',
  'Alicante': 'Comunidad Valenciana', 'Castellón': 'Comunidad Valenciana', 'Valencia': 'Comunidad Valenciana',
  'Murcia': 'Región de Murcia',
  'Almería': 'Andalucía', 'Cádiz': 'Andalucía', 'Córdoba': 'Andalucía', 'Granada': 'Andalucía',
  'Huelva': 'Andalucía', 'Jaén': 'Andalucía', 'Málaga': 'Andalucía', 'Sevilla': 'Andalucía',
  'Santa Cruz de Tenerife': 'Canarias', 'Las Palmas': 'Canarias',
  'Ceuta': 'Ceuta', 'Melilla': 'Melilla',
  'Andorra': 'Andorra',
};

CLUB_DATA.camposExcepciones = {
  '1983-09-11': { campo: 'hermanos-antuna', nota: 'El Oviedo jugó en Mieres por las obras en el terreno del Carlos Tartiere.' },
  '1983-10-02': { campo: 'los-carmenes-antiguo', nota: 'El Granada jugaba en el antiguo Los Cármenes (el nuevo se abrió en 1995).' },
  '1983-11-13': { campo: 'san-mames-antiguo', nota: 'El Bilbao Athletic jugó este partido en San Mamés.' },
  '1984-03-25': { campo: 'el-almarjal', nota: 'El Cartagena jugaba en El Almarjal (el Cartagonova se abrió en 1988).' },
  '1984-05-12': { campo: 'ciudad-deportiva-real-madrid', nota: 'El Castilla jugó este partido en la Ciudad Deportiva del Real Madrid (Paseo de la Castellana, 259), demolida en 2004.' },
  '1984-06-03': { campo: 'san-mames-antiguo', nota: 'El Bilbao Athletic jugó este partido en San Mamés.' },
  '1984-11-18': { campo: 'el-almarjal', nota: 'El Cartagena jugaba en El Almarjal (el Cartagonova se abrió en 1988).' },
  '1985-01-14': { campo: 'san-mames-antiguo', nota: 'El Bilbao Athletic jugó este partido en San Mamés.' },
  '1985-01-26': { campo: 'ciudad-deportiva-real-madrid', nota: 'El Castilla jugó este partido en la Ciudad Deportiva del Real Madrid (Paseo de la Castellana, 259), demolida en 2004.' },
  '1985-04-07': { campo: 'los-carmenes-antiguo', nota: 'El Granada jugaba en el antiguo Los Cármenes (el nuevo se abrió en 1995).' },
  '1985-05-30': { campo: 'san-mames-antiguo', nota: 'El Bilbao Athletic jugó este partido en San Mamés.' },
  '1985-09-18': { campo: 'el-molinon', nota: 'El Sporting de Gijón Atlético jugó este partido en El Molinón.' },
  '1985-10-06': { campo: 'ciudad-deportiva-real-zaragoza', nota: 'El Deportivo Aragón jugó este partido en la Ciudad Deportiva del Real Zaragoza (carretera de Valencia, km 8).' },
  '1985-12-01': { campo: 'el-almarjal', nota: 'El Cartagena jugaba en El Almarjal (el Cartagonova se abrió en 1988).' },
  '1986-02-23': { campo: 'vicente-calderon', nota: 'En esa época el Atlético Madrileño jugaba en el Vicente Calderón.' },
  '1986-03-23': { campo: 'san-mames-antiguo', nota: 'El Bilbao Athletic jugó este partido en San Mamés.' },
  '1986-05-04': { campo: 'ciudad-deportiva-real-madrid', nota: 'El Castilla jugó este partido en el campo principal de la Ciudad Deportiva del Real Madrid (Paseo de la Castellana, 259), demolida en 2004.' },
  '1986-08-31': { campo: 'san-mames-antiguo', nota: 'El Bilbao Athletic jugó este partido en San Mamés.' },
  '1986-09-21': { campo: 'el-almarjal', nota: 'El Cartagena jugaba en El Almarjal (el Cartagonova se abrió en 1988).' },
  '1986-10-01': { campo: 'el-sardinero', nota: 'El Rayo Cantabria jugó este partido en El Sardinero.' },
  '1986-10-22': { campo: 'estadio-insular', nota: 'El Las Palmas Atlético jugó este partido en el Estadio Insular.' },
  '1987-01-04': { campo: 'javier-marquina', nota: 'Según el acta de BDFutbol, el Castellón jugó este partido en el Javier Marquina.' },
  '1987-01-17': { campo: 'ciudad-deportiva-real-madrid', nota: 'El Castilla jugó este partido en el campo principal de la Ciudad Deportiva del Real Madrid (Paseo de la Castellana, 259), demolida en 2004.' },
  '1987-05-17': { campo: 'el-almarjal', nota: 'El Cartagena jugaba en El Almarjal (el Cartagonova se abrió en 1988).' },
  '1987-12-13': { campo: 'los-carmenes-antiguo', nota: 'El Granada jugaba en el antiguo Los Cármenes (el nuevo se abrió en 1995).' },
  '1988-03-13': { campo: 'san-mames-antiguo', nota: 'El Bilbao Athletic jugó este partido en San Mamés.' },
  '1996-05-08': { campo: 'nova-creu-alta', nota: 'Sarrià estaba clausurado; el Espanyol jugó en Sabadell.' },
  '2003-06-28': { campo: 'roman-suarez-puerta', nota: 'El Tartiere estaba clausurado tras la avalancha del derbi de mayo de 2003; el Oviedo jugó en Avilés.' },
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
