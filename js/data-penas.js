/* =====================================================
   js/data-penas.js
   Peñas del Real Oviedo (página penas.html).

   CÓMO AÑADIR O CAMBIAR UNA PEÑA
   Copia un bloque y cambia los datos. Solo son obligatorios
   `codigo`, `nombre`, `pais` y `municipio` (o `localidad`);
   lo que no sepas, déjalo fuera o en null.

   - codigo:     identificador sin tildes ni espacios (a-z, 0-9, -).
                 El LOGO se busca en img/penas/{codigo}.webp: basta con
                 meter ahí la imagen con ese nombre y sale sola. Si no
                 está, se pinta un escudo con las iniciales.
   - oficial:    true  = reconocida por el club (sale en sus listados).
                 false = se llama peña oviedista pero no figura como
                 oficial en los listados del club.
   - federada:   true  = asociada a la APARO; false = no asociada;
                 null  = no consta.
   - pais, comunidad, provincia, municipio, localidad: siempre en
     castellano si existe la forma castellana (Vizcaya, no Bizkaia).
   - sede:       bar, sidrería o local donde se reúnen.
   - direccion:  calle y número (sin la localidad).
   - telefono, email, web: de contacto de la peña.
   - fundada:    año de fundación (número).
   - socios:     número de socios (aprox.).
   - lat, lng:   coordenadas EXACTAS de la sede, si las tienes (en
                 Google Maps: clic derecho sobre el sitio → copiar las
                 coordenadas). Si no se ponen, el punto del mapa va al
                 centro del municipio y se marca como aproximado.
   - fuente:     dónde se ha sacado la información.
   ===================================================== */

window.FUENTES_PENAS = {
  club: 'https://www.realoviedo.es/penyas',
  clubAntiguo: 'https://www.realoviedo.es/en/oviedistas/supporters',
  fundacion: 'https://www.fundacionrealoviedo.com/proyectos/penas-azules/',
  laliga: 'https://aficionesunidas.laliga.com/directorio/oviedo',
};

// Centro aproximado de cada municipio/localidad (para el mapa cuando
// la peña no tiene coordenadas exactas). Clave: localidad o municipio.
window.COORDS_LUGARES_PENAS = {
  Oviedo: [43.3614, -5.8494],
  Olloniego: [43.3189, -5.8156],
  Veguín: [43.3046, -5.7871],
  Grado: [43.3887, -6.0736],
  'Piedras Blancas': [43.5608, -5.9761],
  'Pola de Laviana': [43.2447, -5.5636],
  Santullano: [43.3952, -5.9734],
  Llanes: [43.4199, -4.7549],
  'Lugo de Llanera': [43.4237, -5.8389],
  Lugones: [43.4031, -5.8117],
  'El Berrón': [43.3864, -5.7271],
  'Sama de Langreo': [43.2976, -5.6844],
  Mieres: [43.25, -5.7769],
  Villaviciosa: [43.4806, -5.4353],
  Tineo: [43.3383, -6.4158],
  Navia: [43.5372, -6.7192],
  Noreña: [43.3953, -5.7067],
  Morcín: [43.26, -5.86],
  Riosa: [43.2225, -5.901],
  Colunga: [43.4855, -5.2694],
  Ribadesella: [43.4626, -5.0596],
  'La Caridad': [43.5487, -6.827],
  Gijón: [43.5357, -5.6615],
  'Posada de Llanera': [43.4424, -5.8544],
  Ujo: [43.1886, -5.7745],
  'Santa Cruz': [43.193, -5.771],
  Turón: [43.2041, -5.7279],
  Nava: [43.3575, -5.5075],
  Arriondas: [43.389, -5.1854],
  Ponga: [43.2216, -5.1898],
  Peñaullán: [43.4912, -6.0962],
  Salas: [43.4087, -6.2569],
  Pumarabule: [43.3511, -5.6287],
  Colloto: [43.378, -5.795],
  Marbella: [36.5101, -4.8825],
  Madrid: [40.4296, -3.7],
  Barcelona: [41.3955, 2.1666],
  'Palma de Mallorca': [39.5768, 2.645],
  Torrevieja: [37.9787, -0.6822],
  Ámsterdam: [52.3676, 4.9041],
  'Las Condes': [-33.4089, -70.567],
  Rosario: [-32.9468, -60.6393],
  Portland: [45.5152, -122.6784],
  'Ciudad de México': [19.4326, -99.1332],
};

// Atajos para no repetir la geografía de Asturias
const PENAS_AST = {
  pais: 'España',
  comunidad: 'Principado de Asturias',
  provincia: 'Asturias',
};

window.PENAS = [
  // ─────────────── ASTURIAS · OVIEDO ───────────────
  { codigo: 'pena-azul-1926', nombre: 'Peña Azul 1926', oficial: true, federada: true, ...PENAS_AST, municipio: 'Oviedo', direccion: 'C/ Menéndez y Pelayo, 1', telefono: '695 395 596', email: 'pazul1926@gmail.com', fuente: 'club' },
  { codigo: 'pena-azul-aitor-nieto', nombre: 'Peña Azul Aitor «El Diamante» Nieto', oficial: true, federada: true, ...PENAS_AST, municipio: 'Oviedo', direccion: 'C/ Granados', telefono: '699 924 764', email: 'pazulaitornieto@hotmail.com', fuente: 'club' },
  { codigo: 'pena-azul-albeniz', nombre: 'Peña Azul Albéniz', oficial: true, federada: true, ...PENAS_AST, municipio: 'Oviedo', direccion: 'C/ Albéniz, 19', telefono: '676 302 177', email: 'alvarolladines@gmail.com', fuente: 'club' },
  { codigo: 'pena-azul-bar-las-delicias', nombre: 'Peña Azul Bar Las Delicias', oficial: true, federada: true, ...PENAS_AST, municipio: 'Oviedo', sede: 'Bar Las Delicias', direccion: 'C/ Comandante Vallespín, 57', email: 'guisa27@hotmail.com', fuente: 'club' },
  { codigo: 'pena-azul-colloto', nombre: 'Peña Azul Colloto', oficial: true, federada: true, ...PENAS_AST, municipio: 'Oviedo', localidad: 'Colloto', direccion: 'C/ Luis Suárez «Ximielga», 21', telefono: '696 161 236', email: 'manuelremis@hotmail.com', fuente: 'club' },
  { codigo: 'pena-azul-doble-a', nombre: 'Peña Azul Doble A', oficial: true, federada: true, ...PENAS_AST, municipio: 'Oviedo', direccion: 'C/ Argañosa, 41', telefono: '684 631 319', email: 'juaovi_28@hotmail.com', fuente: 'club' },
  { codigo: 'pena-azul-esteban', nombre: 'Peña Azul Esteban', oficial: true, federada: true, ...PENAS_AST, municipio: 'Oviedo', direccion: 'C/ Catedrático Miguel Traviesas', telefono: '676 012 812', email: 'p.azulesteban@gmail.com', fuente: 'club' },
  { codigo: 'pena-azul-frixuelos', nombre: 'Peña Azul Frixuelos', oficial: true, federada: true, ...PENAS_AST, municipio: 'Oviedo', direccion: 'C/ Gozón, 7', telefono: '686 592 347', email: 'azulfrixuelos@gmail.com', fuente: 'club' },
  { codigo: 'pena-azul-herrero', nombre: 'Peña Azul Herrero', oficial: true, federada: true, ...PENAS_AST, municipio: 'Oviedo', direccion: 'C/ Marcelino Suárez, 4', telefono: '630 873 616', email: 'p.azulherrero@hotmail.com', fuente: 'club' },
  { codigo: 'pena-azul-la-12-carbayona', nombre: 'Peña Azul La 12 Carbayona', oficial: true, federada: true, ...PENAS_AST, municipio: 'Oviedo', direccion: 'C/ Ignacio Álvarez Castelao, 3', telefono: '636 731 016', email: 'la12carbayona@hotmail.com', fuente: 'club' },
  { codigo: 'pena-azul-la-bala', nombre: 'Peña Azul La Bala', oficial: true, federada: true, ...PENAS_AST, municipio: 'Oviedo', direccion: 'C/ Valdés Salas, 2', email: 'p_azul_labala@hotmail.com', fuente: 'club' },
  { codigo: 'pena-azul-la-colonia', nombre: 'Peña Azul La Colonia', oficial: true, federada: true, ...PENAS_AST, municipio: 'Oviedo', direccion: 'C/ Bermúdez de Castro, 24', telefono: '627 809 668', email: 'placoloniafs@gmail.com', fuente: 'club' },
  { codigo: 'pena-azul-la-esquina', nombre: 'Peña Azul La Esquina', oficial: true, federada: true, ...PENAS_AST, municipio: 'Oviedo', direccion: 'C/ Comandante Vallespín, 2-4', telefono: '637 974 035', email: 'asturtur12345@gmail.com', fuente: 'club' },
  { codigo: 'pena-azul-la-regenta', nombre: 'Peña Azul La Regenta', oficial: true, federada: true, ...PENAS_AST, municipio: 'Oviedo', direccion: 'C/ Corvera, 17-B', telefono: '666 792 950', email: 'safraile@hotmail.com', fuente: 'club' },
  { codigo: 'pena-azul-la-vega', nombre: 'Peña Azul La Vega', oficial: true, federada: true, ...PENAS_AST, municipio: 'Oviedo', direccion: 'C/ Julio Álvarez Mendo, 18', telefono: '634 577 263', email: 'bego.david.luci@gmail.com', fuente: 'club' },
  { codigo: 'pena-azul-miriaki', nombre: 'Peña Azul Miriaki', oficial: true, federada: true, ...PENAS_AST, municipio: 'Oviedo', direccion: 'C/ Martínez Vigil, 9', telefono: '666 979 258', email: 'bmalaejos@hotmail.com', fuente: 'club' },
  { codigo: 'pena-azul-monte-naranco', nombre: 'Peña Azul Monte Naranco', oficial: true, federada: true, ...PENAS_AST, municipio: 'Oviedo', telefono: '655 859 294', email: 'azulmontenaranco@gmail.com', fuente: 'club' },
  { codigo: 'pena-azul-rebeldes', nombre: 'Peña Azul Rebeldes', oficial: true, federada: true, ...PENAS_AST, municipio: 'Oviedo', direccion: 'C/ Leopoldo Alas Hijo, 1', telefono: '645 988 574', email: 'pazulrebeldes@gmail.com', fuente: 'club' },
  { codigo: 'pena-azul-vallobin', nombre: 'Peña Azul Vallobín', oficial: true, federada: true, ...PENAS_AST, municipio: 'Oviedo', direccion: 'C/ Vázquez de Mella, 68, bajo', telefono: '984 085 273', email: 'lanasroci1926@gmail.com', nota: 'Barrio de Vallobín', fuente: 'club' },
  { codigo: 'pena-azul-bluebrothers', nombre: 'Peña Bluebrothers Oviedo', oficial: true, federada: true, ...PENAS_AST, municipio: 'Oviedo', direccion: 'C/ Rector Leopoldo Alas Hijo, 7', telefono: '985 080 361', email: 'bluebrothersoviedo@gmail.com', fuente: 'club' },
  { codigo: 'pena-azul-cadillac', nombre: 'Peña Azul Cadillac', oficial: true, federada: true, ...PENAS_AST, municipio: 'Oviedo', sede: 'Cafetería Cadillac', direccion: 'C/ Tito Bustillo, 1', fuente: 'club', telefono: '636 567 194', email: 'ivanct14@gmail.com' },
  { codigo: 'pena-azul-cao', nombre: 'Peña Azul Centro Asturiano de Oviedo', oficial: true, federada: true, ...PENAS_AST, municipio: 'Oviedo', sede: 'Centro Asturiano de Oviedo', email: 'yangori@hotmail.com', web: 'https://caoviedo.es/pena-azul-cao/', fundada: 1987, fuente: 'club' },
  { codigo: 'pena-azul-chiribi-el-jorobu', nombre: 'Peña Azul Chiribí «El Jorobu»', oficial: true, federada: true, ...PENAS_AST, municipio: 'Oviedo', sede: 'El Quinto de la Tarde', direccion: 'Plaza del Riego, 10', telefono: '636 565 660', email: 'chiribieljorobu@gmail.com', fundada: 2014, fuente: 'club' },
  { codigo: 'pena-azul-diego-cervero', nombre: 'Peña Azul Diego Cervero', oficial: true, federada: true, ...PENAS_AST, municipio: 'Oviedo', direccion: 'C/ Tomás Crespo, 16', telefono: '605 942 580', email: 'soyazul9@gmail.com', fuente: 'club' },
  { codigo: 'pena-bochum', nombre: 'Peña Bochum', oficial: true, federada: true, ...PENAS_AST, municipio: 'Oviedo', direccion: 'C/ Manolo Ponteo, 2, 5º B', telefono: '678 016 032', email: 'p.bochum@hotmail.com', fuente: 'club' },
  { codigo: 'pena-cultural-y-recreativa-manolin', nombre: 'Peña Cultural y Recreativa Manolín', oficial: true, federada: true, ...PENAS_AST, municipio: 'Oviedo', direccion: 'Avda. de Torrelavega, 43', telefono: '620 279 548', email: 'pcrmanolin@hotmail.com', fuente: 'club' },
  { codigo: 'pena-el-buque-azul', nombre: 'Peña El Buque Azul', oficial: true, federada: null, ...PENAS_AST, municipio: 'Oviedo', sede: 'Bar Sacavera (casco antiguo)', fundada: 2025, fuente: 'https://mioviedo.com/inaugurada-la-nueva-pena-el-buque-azul-en-oviedo/' },
  { codigo: 'pena-embajada-azul', nombre: 'Peña Embajada Azul', oficial: true, federada: true, ...PENAS_AST, municipio: 'Oviedo', direccion: 'C/ Cimadevilla, 2', telefono: '652 804 375', email: 'embajada-azul@hotmail.es', fuente: 'club' },
  { codigo: 'pena-azul-fanaguetu', nombre: 'Peña Azul Fañagüetu', oficial: true, federada: true, ...PENAS_AST, municipio: 'Oviedo', sede: 'Bar Castillo', direccion: 'C/ Carpio, 8', telefono: '639 582 523', email: 'azulfanaguetu@gmail.com', fundada: 2009, fuente: 'club' },
  { codigo: 'pena-los-pelayos', nombre: 'Peña Los Pelayos', oficial: true, federada: true, ...PENAS_AST, municipio: 'Oviedo', direccion: 'C/ Gaspar Jovellanos, 2', telefono: '615 941 788', fuente: 'club' },
  { codigo: 'pena-maniac-rockers', nombre: 'Peña Maniac Rockers', oficial: true, federada: true, ...PENAS_AST, municipio: 'Oviedo', direccion: 'C/ Monte Naranco, 14', telefono: '658 299 957', email: 'josefuente@telecable.es', fuente: 'club' },
  { codigo: 'pena-mario-prieto', nombre: 'Peña Mario Prieto', oficial: true, federada: true, ...PENAS_AST, municipio: 'Oviedo', direccion: 'C/ Argañosa, 67', telefono: '639 228 804', email: 'josefuente@telecable.es', fuente: 'club' },
  { codigo: 'pena-oviedista-beryma', nombre: 'Peña Oviedista Beryma', oficial: true, federada: true, ...PENAS_AST, municipio: 'Oviedo', direccion: 'La Monxina, s/n', telefono: '687 541 803', email: 'p.beryma@gmail.com', nota: 'Barrio de La Monxina', fuente: 'club' },
  { codigo: 'pena-oviedista-el-trasgu-azul', nombre: 'Peña Oviedista El Trasgu Azul', oficial: true, federada: true, ...PENAS_AST, municipio: 'Oviedo', direccion: 'C/ Puerto Pajares, 9, bajo', telefono: '697 182 735', email: 'poviedistaeltrasguazul@hotmail.com', fuente: 'club' },
  { codigo: 'pena-oviedista-garra-azul', nombre: 'Peña Oviedista Garra Azul', oficial: true, federada: true, ...PENAS_AST, municipio: 'Oviedo', direccion: 'C/ Manuel Pedregal, 29', telefono: '647 646 857', email: 'jlgo39@hotmail.com', web: 'https://garraazul2012.wixsite.com/garraazul', fundada: 2012, fuente: 'club' },
  { codigo: 'pena-azul-la-parpayuela', nombre: 'Peña Azul La Parpayuela', oficial: true, federada: false, ...PENAS_AST, municipio: 'Oviedo', direccion: 'C/ Fierro, 2', telefono: '658 664 764', email: 'p.a.laparpayuela@gmail.com', fuente: 'club' },
  { codigo: 'pena-azul-les-campes', nombre: 'Peña Azul Les Campes', oficial: true, federada: true, ...PENAS_AST, municipio: 'Oviedo', direccion: 'Plaza Les Campes, 7', telefono: '629 749 306', email: 'azulcampes@gmail.com', fuente: 'club' },
  { codigo: 'pena-azul-luismi', nombre: 'Peña Azul Luismi', oficial: true, federada: true, ...PENAS_AST, municipio: 'Oviedo', direccion: 'C/ Víctor Quintanal, 1', telefono: '686 386 181', email: 'penazuluismi@hotmail.com', fuente: 'club' },
  { codigo: 'pena-azul-mada-montecerrao', nombre: 'Peña Azul Mada Montecerrao', oficial: true, federada: true, ...PENAS_AST, municipio: 'Oviedo', localidad: 'Oviedo', nota: 'Barrio de Montecerrao', telefono: '615 443 159', email: 'ldelpozo@lubrotek.com', fuente: 'club' },
  { codigo: 'pena-naranco-afayaizu', nombre: 'Peña Naranco Afayaizu', oficial: true, federada: true, ...PENAS_AST, municipio: 'Oviedo', nota: 'Zona del Naranco', fuente: 'club', direccion: 'C/ Juan Antonio Vallejo-Nágera Botas', telefono: '653 524 026', email: 'afayaizos@gmail.com' },
  { codigo: 'pena-azul-olivares', nombre: 'Peña Azul Olivares', oficial: true, federada: true, ...PENAS_AST, municipio: 'Oviedo', sede: 'Bar Cafetus', direccion: 'C/ Julián Clavería, 7', telefono: '603 174 213', email: 'pazulolivares@gmail.com', fundada: 2014, socios: 400, fuente: 'club' },
  { codigo: 'pena-azul-otero-crew', nombre: 'Peña Azul Otero Crew', oficial: true, federada: true, ...PENAS_AST, municipio: 'Oviedo', nota: 'Barrio de Otero', fuente: 'club', sede: 'Taberna de Nacho y Teto', direccion: 'C/ Nicolás y Pepín Rivero', telefono: '625 332 290', email: 'oterocrew@gmail.com' },
  { codigo: 'pena-azul-oviedin', nombre: 'Peña Azul Oviedín', oficial: true, federada: true, ...PENAS_AST, municipio: 'Oviedo', direccion: 'C/ Facetos, 36', telefono: '637 735 942', email: 'p.a.oviedin.com@hotmail.com', fundada: 2003, fuente: 'club' },
  { codigo: 'pena-azul-piguena', nombre: 'Peña Azul Pigüeña', oficial: true, federada: null, ...PENAS_AST, municipio: 'Oviedo', sede: 'Sidrería El Pigüeña', direccion: 'C/ Gascona, 2', fundada: 2025, fuente: 'https://mioviedo.com/inaugurada-la-pena-azul-piguena-la-primera-de-gascona/' },
  { codigo: 'pena-azul-pumarin', nombre: 'Peña Azul Pumarín', oficial: true, federada: true, ...PENAS_AST, municipio: 'Oviedo', sede: 'Sidrería Fuente Pando', nota: 'Barrio de Pumarín', fuente: 'club', direccion: 'Avda. de Pando, 34', telefono: '697 357 925', email: 'pazulpumarin@gmail.com' },
  { codigo: 'pena-azul-versalles', nombre: 'Peña Azul Versalles', oficial: true, federada: true, ...PENAS_AST, municipio: 'Oviedo', direccion: 'C/ Pelayo, 9', email: 'ricardo.rodil@gmail.com', fuente: 'club' },
  { codigo: 'pena-oviedista-orgullo-carbayon', nombre: 'Peña Oviedista Orgullo Carbayón', oficial: true, federada: true, ...PENAS_AST, municipio: 'Oviedo', direccion: 'C/ Fuertes Acevedo, 120', telefono: '630 561 168', email: 'orgullocarbayon@hotmail.com', fuente: 'club' },
  { codigo: 'pena-oviedista-siempre-campa', nombre: 'Peña Oviedista Siempre Campa', oficial: true, federada: true, ...PENAS_AST, municipio: 'Oviedo', direccion: 'C/ Carpio, 12', telefono: '626 620 365', email: 'oviedistasiemprecampa@gmail.com', fuente: 'club' },
  { codigo: 'rost', nombre: 'ROST', oficial: true, federada: true, ...PENAS_AST, municipio: 'Oviedo', direccion: 'C/ Foncalada, 16', email: 'realoviedowfc@gmail.com', fuente: 'club' },
  { codigo: 'vetusta-103', nombre: 'Vetusta 103', oficial: true, federada: true, ...PENAS_AST, municipio: 'Oviedo', sede: 'Bar El Almacén', direccion: 'C/ Juan Ramón Jiménez, 3', telefono: '684 607 733', socios: 63, fuente: 'club' },
  { codigo: 'pena-azul-olloniego', nombre: 'Peña Azul Olloniego', oficial: true, federada: true, ...PENAS_AST, municipio: 'Oviedo', localidad: 'Olloniego', fuente: 'club', direccion: 'Edificio El Parque, 110', telefono: '637 404 285', email: 'p.azulolloniego@hotmail.es' },
  { codigo: 'pena-azul-veguin', nombre: 'Peña Azul Veguín', oficial: true, federada: true, ...PENAS_AST, municipio: 'Oviedo', localidad: 'Veguín', direccion: 'C/ Paulino García, 43', telefono: '617 577 168', email: 'veguinazul@gmail.com', fuente: 'club' },

  // ─────────────── ASTURIAS · RESTO ───────────────
  { codigo: 'pena-azul-castrillon', nombre: 'Peña Azul Castrillón', oficial: true, federada: true, ...PENAS_AST, municipio: 'Castrillón', localidad: 'Piedras Blancas', direccion: 'C/ Nalón, 2', telefono: '626 616 958', email: 'azulcastrillon@gmail.com', fuente: 'club' },
  { codigo: 'pena-azul-sonso-colunga', nombre: 'Peña Azul Sonso Colunga', oficial: true, federada: true, ...PENAS_AST, municipio: 'Colunga', fuente: 'club', direccion: 'C/ Reconquista, 15', telefono: '637 313 485', email: 'azul_sonso@colunga.org', lat: 43.48472, lng: -5.27115 },
  { codigo: 'pena-oviedista-occidente', nombre: 'Peña Oviedista Occidente', oficial: true, federada: true, ...PENAS_AST, municipio: 'El Franco', localidad: 'La Caridad', direccion: 'Avda. Enrique Valentín Iglesias', telefono: '661 767 667', email: 'oviedistaoccidente@gmail.com', fuente: 'club' },
  { codigo: 'pena-azul-juan-manuel', nombre: 'Peña Azul Juan Manuel', oficial: true, federada: true, ...PENAS_AST, municipio: 'Aller', localidad: 'Cabañaquinta', sede: 'Café Bar Daybe', direccion: 'Avda. de la Constitución, 21', cp: '33686', telefono: '626 980 828', email: 'pa_juanmanuel@hotmail.com', fundada: 1981, fuente: 'club', lat: 43.16181, lng: -5.62379 },
  { codigo: 'pena-azul-moscona', nombre: 'Peña Azul Moscona', oficial: true, federada: true, ...PENAS_AST, municipio: 'Grado', direccion: 'C/ Marqueses de la Vega de Anzo, 6', email: 'azulmoscona@gmail.com', fundada: 1986, fuente: 'club' },
  { codigo: 'pena-azul-minuto-51', nombre: 'Peña Azul Minuto 51 Llangreu', oficial: true, federada: true, ...PENAS_AST, municipio: 'Langreo', localidad: 'Sama de Langreo', sede: 'Cervecería La Fábrica', direccion: 'C/ Víctor Felgueroso, 4', telefono: '684 642 924', email: 'saquilo-7@hotmail.com', fuente: 'club' },
  { codigo: 'pena-azul-las-regueras', nombre: 'Peña Azul Las Regueras', oficial: true, federada: true, ...PENAS_AST, municipio: 'Las Regueras', localidad: 'Santullano', sede: 'Bar Restaurante La Cabaña de Conce', direccion: 'Santullano, 26', telefono: '607 631 155', email: 'reguerasazul@gmail.com', fuente: 'club' },
  { codigo: 'pena-azul-laviana', nombre: 'Peña Azul Laviana', oficial: true, federada: true, ...PENAS_AST, municipio: 'Laviana', localidad: 'Pola de Laviana', direccion: 'C/ Libertad, 69', telefono: '635 597 602', email: 'abilosuar@hotmail.com', fuente: 'club' },
  { codigo: 'pena-azul-iris', nombre: 'Peña Azul Iris', oficial: true, federada: true, ...PENAS_AST, municipio: 'Llanera', localidad: 'Posada de Llanera', direccion: 'Avda. Prudencio González, 59', telefono: '606 314 653', email: 'javitrulli_23@hotmail.es', fuente: 'club' },
  { codigo: 'pena-azul-lugo-de-llanera', nombre: 'Peña Azul Lugo de Llanera', oficial: true, federada: true, ...PENAS_AST, municipio: 'Llanera', localidad: 'Lugo de Llanera', direccion: 'C/ Naranjo de Bulnes, 24', telefono: '630 522 157', email: 'pazullugollanera@hotmail.com', fuente: 'club' },
  { codigo: 'pena-azul-irreductibles-oviedistas', nombre: 'Peña Azul Irreductibles Oviedistas', oficial: true, federada: true, ...PENAS_AST, municipio: 'Llanera', localidad: 'San Cucao', direccion: 'Los Gafares, 67', cp: '33425', telefono: '670 338 883', email: 'irreductiblesoviedistas@gmail.com', fundada: 2007, fuente: 'club', lat: 43.42831, lng: -5.889553 },
  { codigo: 'pena-azul-llanisca', nombre: 'Peña Azul Llanisca', oficial: true, federada: true, ...PENAS_AST, municipio: 'Llanes', direccion: 'C/ Pidal, 17, bajo', telefono: '689 406 760', email: 'pallanisca@hotmail.com', fuente: 'club' },
  { codigo: 'pena-azul-armando-barbon-turon', nombre: 'Peña Azul Armando Barbón - Turón', oficial: true, federada: true, ...PENAS_AST, municipio: 'Mieres', localidad: 'Turón', direccion: 'C/ Gozón, 24, bajo', telefono: '665 669 536', fuente: 'club' },
  { codigo: 'pena-azul-la-fuentina', nombre: 'Peña Azul La Fuentina', oficial: true, federada: true, ...PENAS_AST, municipio: 'Mieres', localidad: 'Ujo', direccion: 'C/ Doctor Julio Rodríguez Vigil, 6', telefono: '679 220 214', email: 'lafuentinaujo@hotmail.com', fuente: 'club' },
  { codigo: 'pena-azul-santa-cruz', nombre: 'Peña Azul Santa Cruz', oficial: true, federada: true, ...PENAS_AST, municipio: 'Mieres', localidad: 'Santa Cruz', direccion: 'C/ Las Llanas, s/n', telefono: '606 944 739', email: 'campom@telecable.es', fuente: 'club' },
  { codigo: 'pena-mieres-blues', nombre: 'Peña Mieres Blues', oficial: true, federada: true, ...PENAS_AST, municipio: 'Mieres', direccion: 'Polígono de Vega de Arriba', telefono: '654 668 314', email: 'mieresblues@gmail.com', fuente: 'club' },
  { codigo: 'pena-azul-morcin', nombre: 'Peña Azul Morcín', oficial: true, federada: true, ...PENAS_AST, municipio: 'Morcín', fuente: 'club', direccion: 'Avda. Monsacro, 4', telefono: '690 198 030', email: 'isaacgn14@gmail.com' },
  { codigo: 'pena-azul-naveta', nombre: 'Peña Azul Naveta', oficial: true, federada: true, ...PENAS_AST, municipio: 'Nava', direccion: 'Plaza Dominganes, 7', telefono: '696 021 233', email: 'azulnaveta@gmail.com', fuente: 'club' },
  { codigo: 'pena-azul-la-muralla', nombre: 'Peña Azul La Muralla', oficial: true, federada: true, ...PENAS_AST, municipio: 'Navia', fuente: 'club', direccion: 'C/ Carlos Peláez, 4', telefono: '666 362 104', email: 'danifernavia@hotmail.com' },
  { codigo: 'pena-azul-casa-el-sastre', nombre: 'Peña Azul Casa El Sastre', oficial: true, federada: true, ...PENAS_AST, municipio: 'Noreña', direccion: 'C/ Justo Rodríguez, 3', telefono: '626 920 481', email: 'juanjejunquera15@gmail.com', fuente: 'club' },
  { codigo: 'pena-azul-norena', nombre: 'Peña Azul Noreña', oficial: true, federada: true, ...PENAS_AST, municipio: 'Noreña', fuente: 'club', direccion: 'C/ Justo Rodríguez, 3', telefono: '685 742 116', email: 'jose271281@hotmail.com' },
  { codigo: 'pena-oviedista-cielo-azul', nombre: 'Peña Oviedista Cielo Azul', oficial: true, federada: true, ...PENAS_AST, municipio: 'Parres', localidad: 'Arriondas', direccion: 'C/ Ramón del Valle, bajo', telefono: '690 238 044', email: 'pocieloazul@hotmail.com', fuente: 'club' },
  { codigo: 'pena-azul-reconquista', nombre: 'Peña Azul Reconquista', oficial: true, federada: true, ...PENAS_AST, municipio: 'Ponga', direccion: 'Calzada de Ponga, 16', telefono: '985 848 184', fuente: 'club' },
  { codigo: 'pena-oviedista-cuervos-azules', nombre: 'Peña Oviedista Cuervos Azules', oficial: true, federada: true, ...PENAS_AST, municipio: 'Pravia', localidad: 'Peñaullán', direccion: 'Peñaullán, 186', telefono: '649 105 812', email: 'cuervosazulespravia@hotmail.com', fuente: 'club' },
  { codigo: 'pena-azul-riosellana', nombre: 'Peña Azul Riosellana', oficial: true, federada: true, ...PENAS_AST, municipio: 'Ribadesella', fuente: 'club', direccion: 'Plaza Nueva', telefono: '696 453 416', email: 'ca60pi@hotmail.com' },
  { codigo: 'pena-azul-riosa', nombre: 'Peña Azul Riosa', oficial: true, federada: true, ...PENAS_AST, municipio: 'Riosa', fuente: 'club', direccion: 'C/ La Mina, 36', email: 'pazulriosa@gmail.com' },
  { codigo: 'pena-oviedista-de-salas', nombre: 'Peña Oviedista de Salas', oficial: true, federada: true, ...PENAS_AST, municipio: 'Salas', direccion: 'Paseo de la Veiga del Rey, 30', telefono: '678 701 631', email: 'oviedista.de.salas@gmail.com', fuente: 'club' },
  { codigo: 'pena-azul-lugones', nombre: 'Peña Azul Lugones', oficial: true, federada: false, ...PENAS_AST, municipio: 'Siero', localidad: 'Lugones', direccion: 'C/ Leopoldo Lugones, s/n', telefono: '649 552 751', email: 'p.azullugones@hotmail.com', fuente: 'club' },
  { codigo: 'pena-oviedista-dianos-blues', nombre: 'Peña Oviedista Diaños Blues', oficial: true, federada: true, ...PENAS_AST, municipio: 'Siero', localidad: 'Pumarabule', direccion: 'Barriada de Pumarabule, 2, 1º izq.', telefono: '678 346 189', email: 'arroyo_90_4@hotmail.com', fuente: 'club' },
  { codigo: 'pena-oviedista-el-berron', nombre: 'Peña Oviedista El Berrón', oficial: true, federada: true, ...PENAS_AST, municipio: 'Siero', localidad: 'El Berrón', direccion: 'Avda. de Oviedo, 48, bajo', telefono: '630 285 447', email: 'penaazulelberron@hotmail.es', fuente: 'club' },
  { codigo: 'pena-oviedista-de-tineo', nombre: 'Peña Oviedista de Tineo', oficial: true, federada: true, ...PENAS_AST, municipio: 'Tineo', fuente: 'club', direccion: 'C/ Eugenia Astur, 4', telefono: '650 438 934', email: 'floristeriadomingo@gmail.com' },
  { codigo: 'pena-azul-alea', nombre: 'Peña Azul Alea', oficial: true, federada: null, ...PENAS_AST, municipio: 'Villaviciosa', fundada: 2025, fuente: 'https://villaviciosahermosa.com/noticias-de-villaviciosa/actualidad/50-fotos-aficionados-del-real-oviedo-inauguran-la-peaa-azul-alea-en-villaviciosa' },

  // ─────────────── RESTO DE ESPAÑA ───────────────
  { codigo: 'pena-oviedista-barcelona', nombre: 'Peña Oviedista Barcelona', oficial: true, federada: false, pais: 'España', comunidad: 'Cataluña', provincia: 'Barcelona', municipio: 'Barcelona', direccion: 'C/ Bruc, 97', telefono: '619 733 472', email: 'p.oviedista.bcn@gmail.com', fuente: 'club' },
  { codigo: 'pena-azul-madrid', nombre: 'Peña Azul Madrid', oficial: true, federada: true, pais: 'España', comunidad: 'Comunidad de Madrid', provincia: 'Madrid', municipio: 'Madrid', direccion: 'C/ Eguilaz, 10 (metro Bilbao)', cp: '28010', telefono: '+34 615 902 080', email: 'pazulmadrid@gmail.com', fuente: 'club' },
  { codigo: 'pena-azul-marbella', nombre: 'Peña Azul Marbella', oficial: true, federada: true, pais: 'España', comunidad: 'Andalucía', provincia: 'Málaga', municipio: 'Marbella', direccion: 'C/ Fernando Alonso, 27', telefono: '693 640 949', email: 'penaazulmarbella@gmail.com', fuente: 'club' },
  { codigo: 'pena-azul-mallorca', nombre: 'Peña Azul Mallorca', oficial: true, federada: true, pais: 'España', comunidad: 'Islas Baleares', provincia: 'Islas Baleares', municipio: 'Palma de Mallorca', sede: "Centro Cultural de S'Escorxador", cp: '07005', telefono: '727 767 283', email: 'oviedistasmallorca@yahoo.es', fuente: 'club' },
  { codigo: 'pena-azul-torrevieja', nombre: 'Peña Azul Torrevieja', oficial: true, federada: true, pais: 'España', comunidad: 'Comunidad Valenciana', provincia: 'Alicante', municipio: 'Torrevieja', fuente: 'club', direccion: 'Avda. Delfina Viudes, 124', telefono: '616 498 204', email: 'info@theabbeytavern.com' },

  // ─────────────── EXTRANJERO ───────────────
  { codigo: 'pena-azul-amsterdam', nombre: 'Peña Azul Ámsterdam', oficial: true, federada: false, pais: 'Países Bajos', comunidad: 'Holanda Septentrional', municipio: 'Ámsterdam', telefono: '+31 623 125 415', email: 'oviedistasams@gmail.com', fuente: 'club' },
  { codigo: 'pena-latina-jose-jaime-oviedo-cavada', nombre: 'Peña Latina José Jaime Oviedo Cavada', oficial: true, federada: false, pais: 'Chile', comunidad: 'Región Metropolitana', provincia: 'Santiago', municipio: 'Las Condes', direccion: 'Los Carpinteros, 10174', telefono: '+56 9 7644 2666', email: 'realoviedofansjjoc@gmail.com', fuente: 'club' },
  { codigo: 'pena-oviedista-argentina-tito-pompei', nombre: 'Peña Oviedista Argentina Roberto «Tito» Pompei', oficial: true, federada: true, pais: 'Argentina', comunidad: 'Santa Fe', municipio: 'Rosario', nota: 'Se reúnen en un bar del barrio del Abasto', fuente: 'club', direccion: 'Dorrego, 1999', telefono: '+54 341 155 907 404', email: 'oviedistas.ar@hotmail.com' },
  { codigo: 'pena-azul-cascadia', nombre: 'Peña Azul Cascadia', oficial: true, federada: null, pais: 'Estados Unidos', comunidad: 'Oregón', municipio: 'Portland', nota: 'Primera peña oficial del Real Oviedo en Estados Unidos', fuente: 'https://oviedo-perf.llt-services.com/en/news/the-first-official-real-oviedo-pena-in-the-usa-is-born' },
  { codigo: 'pena-azul-isidro-langara', nombre: 'Peña Azul Isidro Lángara', oficial: false, federada: null, pais: 'México', comunidad: 'Ciudad de México', municipio: 'Ciudad de México', socios: 170, nota: 'Fundada hacia 2014. No figura en los listados del club consultados.', fuente: 'https://www.clarosports.com/futbol/laliga/la-pasion-por-el-real-oviedo-pinta-la-cdmx-durante-la-final-de-vuelta-por-el-ascenso-a-la-primera-division/' },
];
