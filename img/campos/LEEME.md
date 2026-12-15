# Fotos de los campos (Mapa de campos)

Mete aquí una foto de cada campo y saldrá sola en la ventana del campo
del mapa (campos.html), junto al nombre. Al pulsarla se ve en grande.
Después, `npm run subir` como siempre: él solo detecta las fotos nuevas.

## Cómo llamar la foto

Vale **.webp**, **.jpg** o **.png**, y da igual mayúsculas, tildes,
espacios o guiones. Sirve cualquiera de estas formas:

- El nombre corto de la tabla de abajo: `elmolinon.webp`, `hermanosllana.webp`
- El nombre del campo, con o sin "Estadio"/"Campo": `hermanos llana.jpg`,
  `Estadio Carlos Tartiere.webp`, `El Candín.png`

Al hacer `npm run subir` sale por pantalla cuántas fotos ha encontrado y,
si alguna tiene un nombre que no reconoce, te la dice para que la
renombres.

Consejos: mejor apaisadas (horizontales), de unos 1200 px de ancho; en
.webp pesan mucho menos. Ojo con los derechos: mejor fotos propias o de
Wikimedia Commons.

## Si aparece un campo nuevo

1. En `js/data-campos.js`, dentro de `CLUB_DATA.campos`, añade una línea
   copiando otra (id, nombre, ciudad y lat/lon del campo, que se sacan de
   Google Maps: botón derecho sobre el campo → la primera línea son las
   coordenadas).
2. En `CLUB_DATA.camposClubes`, del mismo archivo, pon el equipo con ese
   id: `'Nombre del club': 'id-del-campo',` (el nombre del club igual que
   en los partidos).
3. (Opcional) La foto aquí, con el nombre corto o el del campo.
4. `npm run subir`.

Si es un partido suelto jugado fuera del campo habitual del rival, en vez
del paso 2 va en `CLUB_DATA.camposExcepciones`, con la fecha del partido.

## Lista de campos

| Nombre corto para la foto | Campo | Localidad |
| --- | --- | --- |
| carlostartiere | Estadio Carlos Tartiere | Oviedo |
| elmolinon | Estadio El Molinón-Enrique Castro «Quini» | Gijón |
| mareo | Escuela de Fútbol de Mareo | Gijón |
| romansuarezpuerta | Estadio Román Suárez Puerta | Avilés |
| ganzabal | Estadio Nuevo Ganzábal | Langreo |
| hermanosantuna | Estadio Hermanos Antuña | Mieres |
| miramar | Estadio Miramar | Luanco |
| lescaleyes | Estadio Les Caleyes | Villaviciosa |
| sanjosellanes | Estadio San José | Llanes |
| sangregorio | Campo de San Gregorio | Oviedo |
| hermanosllana | Estadio Hermanos Llana | Oviedo |
| alvarezrabanal | Campo Juan Antonio Álvarez Rabanal | Oviedo |
| elcandin | Campo El Candín | Tuilla (Langreo) |
| lamatacandas | Estadio La Mata | Candás |
| elbayu | Estadio El Bayu | Pola de Siero |
| alejandroortea | Campo Alejandro Ortea | Noreña |
| elferrota | Campo de El Ferrota | Castrillón |
| campocudillero | Estadio La Roja | Cudillero |
| campocolloto | Campo de la S.D. Colloto | Colloto (Siero) |
| tabiella | Campo de Tabiella | Avilés |
| lacruzceares | Campo de La Cruz | Ceares (Gijón) |
| campogijonindustrial | Campo del Gijón Industrial | Gijón |
| vegadeanzo | Estadio Marqués de la Vega de Anzo | Grado |
| campoolloniego | Campo del Nalón C.F. | Olloniego (Oviedo) |
| laxungueira | Campo La Xungueira | Tapia de Casariego |
| camporibadesella | Campo de Oreyana | Ribadesella |
| sergiosanchezberron | Campo Sergio Sánchez | El Berrón (Siero) |
| elfloran | Estadio El Florán | Sotrondio (San Martín del Rey Aurelio) |
| lestolvas | Estadio Les Tolvas | Pola de Laviana |
| elsardinero | Campos de Sport de El Sardinero | Santander |
| laalbericia | Instalaciones Nando Yosu (La Albericia) | Santander |
| elmalecon | Estadio El Malecón | Torrelavega |
| lacaseta | Campo La Caseta | Noja |
| laplanilla | La Planilla | Calahorra |
| santaanatanos | Campo Santa Ana | Tanos (Torrelavega) |
| riazor | Estadio Abanca-Riazor | A Coruña |
| balaidos | Estadio Abanca-Balaídos | Vigo |
| barreiro | Estadio de Barreiro | Vigo |
| anxocarro | Estadio Anxo Carro | Lugo |
| amalata | Estadio de A Malata | Ferrol |
| ocouto | Estadio de O Couto | Ourense |
| pasaron | Estadio Municipal de Pasarón | Pontevedra |
| sanlazaro | Estadio Multiusos de San Lázaro | Santiago de Compostela |
| ovao | Campo de O Vao | Vigo |
| pardinas | Campo Municipal de Pardiñas | As Somozas |
| elvina | Campo de Elviña | A Coruña |
| josezorrilla | Estadio José Zorrilla | Valladolid |
| anexoszorrilla | Anexos del José Zorrilla | Valladolid |
| reinodeleon | Estadio Reino de León | León |
| eltoralin | Estadio El Toralín | Ponferrada |
| dehesadesanjuan | Campo La Dehesa de San Juan | Fuentesnuevas (Ponferrada) |
| laeragudina | Estadio La Eragudina | Astorga |
| anduva | Estadio Municipal de Anduva | Miranda de Ebro |
| elplantio | Estadio Municipal de El Plantío | Burgos |
| lospajaritos | Estadio Municipal Los Pajaritos | Soria |
| rutadelaplata | Estadio Ruta de la Plata | Zamora |
| nuevabalastera | Estadio Nueva Balastera | Palencia |
| helmantico | Estadio Helmántico | Villares de la Reina (Salamanca) |
| municipalguijuelo | Estadio Municipal de Guijuelo | Guijuelo |
| adolfosuarez | Estadio Adolfo Suárez | Ávila |
| sanmamesantiguo | Estadio de San Mamés (antiguo) | Bilbao |
| sanmames | Estadio de San Mamés | Bilbao |
| lezama | Instalaciones de Lezama | Lezama |
| anoeta | Reale Arena | San Sebastián |
| zubieta | Instalaciones de Zubieta | Zubieta (San Sebastián) |
| ipurua | Estadio Municipal de Ipurua | Eibar |
| mendizorroza | Estadio de Mendizorroza | Vitoria |
| lasesarre | Estadio de Lasesarre | Barakaldo |
| lasllanas | Campo de Las Llanas | Sestao |
| arlonagusia | Campo de Arlonagusia | Lemoa |
| urritxe | Campo Municipal de Urritxe | Amorebieta |
| larrinaga | Campo de Larrinaga | Amurrio |
| stadiumgal | Stadium Gal | Irun |
| elsadar | Estadio El Sadar | Pamplona |
| tajonar | Instalaciones de Tajonar | Tajonar |
| sanfranciscotafalla | Campo de San Francisco | Tafalla |
| lasgaunas | Estadio Municipal de Las Gaunas | Logroño |
| elmazo | Campo El Mazo | Haro |
| lamolineta | Campo La Molineta | Alfaro |
| laromareda | Estadio de La Romareda | Zaragoza |
| ibercajaestadio | Ibercaja Estadio | Zaragoza |
| elalcoraz | Estadio El Alcoraz | Huesca |
| campolamuela | Campo Municipal de La Muela | La Muela |
| bernabeu | Estadio Santiago Bernabéu | Madrid |
| metropolitano | Riyadh Air Metropolitano | Madrid |
| cerrodelespino | Estadio Cerro del Espino | Majadahonda |
| alfredodistefano | Estadio Alfredo Di Stéfano | Madrid (Valdebebas) |
| vallecas | Estadio de Vallecas | Madrid |
| cdrayo | Ciudad Deportiva del Rayo Vallecano | Madrid |
| coliseum | Coliseum Alfonso Pérez | Getafe |
| cdgetafe | Ciudad Deportiva del Getafe C.F. | Getafe |
| butarque | Estadio Municipal de Butarque | Leganés |
| santodomingo | Estadio Santo Domingo | Alcorcón |
| fernandotorres | Estadio Fernando Torres | Fuenlabrada |
| elval | Estadio Municipal del Val | Alcalá de Henares |
| matapinonera | Estadio Nuevo Matapiñonera | San Sebastián de los Reyes |
| pedroescartin | Estadio Pedro Escartín | Guadalajara |
| saltodelcaballo | Estadio Salto del Caballo | Toledo |
| lafuensanta | Estadio Municipal de La Fuensanta | Cuenca |
| carlosbelmonte | Estadio Carlos Belmonte | Albacete |
| municipallaroda | Estadio Municipal de La Roda | La Roda |
| ciudaddepuertollano | Estadio Ciudad de Puertollano | Puertollano |
| principefelipe | Estadio Príncipe Felipe | Cáceres |
| romerocuerda | Estadio Romero Cuerda | Villanueva de la Serena |
| franciscodelahera | Estadio Francisco de la Hera | Almendralejo |
| laislacoria | Estadio La Isla | Coria |
| campocerrodereyes | Campo del Cerro de Reyes | Badajoz |
| campnou | Spotify Camp Nou | Barcelona |
| miniestadi | Mini Estadi | Barcelona |
| rcdestadium | RCDE Stadium | Cornellà de Llobregat |
| montilivi | Estadi Municipal de Montilivi | Girona |
| nouestaditarragona | Nou Estadi de Tarragona | Tarragona |
| municipalreus | Estadi Municipal de Reus | Reus |
| novacreualta | Estadi de la Nova Creu Alta | Sabadell |
| municipalbadalona | Estadi Municipal de Badalona | Badalona |
| noucongost | Nou Estadi del Congost | Manresa |
| palamos | Nou Estadi Municipal de Palamós | Palamós |
| sonmoix | Estadi de Son Moix | Palma |
| sonbibiloni | Ciudad Deportiva Son Bibiloni | Palma |
| saplana | Camp de Sa Plana | Andratx |
| canmisses | Estadio de Can Misses | Ibiza |
| estadinacionalandorra | Estadi Nacional | Andorra la Vella |
| mestalla | Estadio de Mestalla | Valencia |
| ciutatdevalencia | Estadi Ciutat de València | Valencia |
| laceramica | Estadio de la Cerámica | Vila-real |
| miniestadivillarreal | Mini Estadi (Ciudad Deportiva del Villarreal) | Vila-real |
| martinezvalero | Estadio Martínez Valero | Elche |
| pepicoamat | Estadio Nuevo Pepico Amat | Elda |
| castalia | SkyFi Castalia | Castellón de la Plana |
| cartagonova | Estadio Cartagonova | Cartagena |
| nuevacondomina | Estadio Nueva Condomina | Murcia |
| lacondomina | Estadio La Condomina | Murcia |
| artescarrasco | Estadio Francisco Artés Carrasco | Lorca |
| elmorao | Estadio El Morao | Caravaca de la Cruz |
| carranza | Estadio Nuevo Mirandilla | Cádiz |
| nuevoarcangel | Estadio Nuevo Arcángel | Córdoba |
| loscarmenes | Estadio Nuevo Los Cármenes | Granada |
| juegosmediterraneos | Estadio de los Juegos Mediterráneos | Almería |
| larosaleda | Estadio La Rosaleda | Málaga |
| sanchezpizjuan | Estadio Ramón Sánchez-Pizjuán | Sevilla |
| jesusnavas | Estadio Jesús Navas | Sevilla |
| lacartuja | Estadio de La Cartuja | Sevilla |
| alfonsomurube | Estadio Alfonso Murube | Ceuta |
| heliodoro | Estadio Heliodoro Rodríguez López | Santa Cruz de Tenerife |
| campotenerifeb | Campo del C.D. Tenerife B | Tenerife |
| grancanaria | Estadio de Gran Canaria | Las Palmas de Gran Canaria |
| municipalvecindario | Estadio Municipal de Vecindario | Vecindario |
| campoulpgc | Campo de la Universidad de Las Palmas | Las Palmas de Gran Canaria |
| ciudaddeportivalanzarote | Ciudad Deportiva de Lanzarote | Arrecife |
| estadioinsular | Estadio Insular | Las Palmas de Gran Canaria |
| juanrojas | Estadio Juan Rojas | Almería |
| olimpicterrassa | Estadi Olímpic de Terrassa | Terrassa |
| nuevovivero | Estadio Nuevo Vivero | Badajoz |
| chapin | Estadio Municipal de Chapín | Jerez de la Frontera |
| santodomingoejido | Estadio Municipal de Santo Domingo | El Ejido |
| vicentecalderon | Estadio Vicente Calderón | Madrid |
| colombino | Estadio Colombino | Huelva |
| nuevocolombino | Estadio Nuevo Colombino | Huelva |
| nuevavictoriajaen | Nuevo Estadio de La Victoria | Jaén |
