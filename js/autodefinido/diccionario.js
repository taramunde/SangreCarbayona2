/* ===================================
   AUTODEFINIDO / DICCIONARIO.JS
   Palabras generales (cultura general, no datos del Oviedo) para
   rellenar los cruces del autodefinido. Las palabras del Oviedo salen
   de los datos de la web: ver js/autodefinido/banco-oviedo.js, que se
   genera solo con `npm run generar`.

   Formato: una palabra por línea, PALABRA|definición|otra definición…
   - La palabra en mayúsculas, sin tildes (la Ñ sí se escribe).
   - Definiciones cortas, como en los autodefinidos de los periódicos.
     Si hay varias, el juego elige una al azar.
   - Las líneas que empiezan por # son comentarios.

   Se escribe sin import/export a propósito (igual que runs.js), para
   que sirva tanto en el navegador como en Node.
   =================================== */

(function (raiz) {
  const TEXTO = `
# ── Dos letras ──
AS|Carta de valor uno|Número uno en lo suyo|Símbolo del arsénico
AL|Contracción de a y el|Símbolo del aluminio|Matrícula de Almería
DE|Preposición de origen|Nombre de la letra D
EN|Preposición de lugar|Nombre de la letra N
ES|Tercera persona de ser|Nombre de la letra S
EL|Artículo masculino|Pronombre de tercera persona
LA|Nota musical|Artículo femenino
LO|Artículo neutro|Matrícula de Logroño
LE|Pronombre de dativo|Matrícula de León
ME|Pronombre de primera persona
TE|Infusión|Nombre de la letra T|Matrícula de Teruel|Símbolo del telurio
SE|Pronombre reflexivo|Matrícula de Sevilla|Símbolo del selenio
SI|Nota musical|Conjunción condicional|Símbolo del silicio
NO|Negación
YA|Ahora mismo|Al instante
YO|Pronombre de primera persona
TU|Pronombre de segunda persona
MI|Nota musical|Posesivo de primera persona
RE|Nota musical
DO|Nota musical
FA|Nota musical
OS|Pronombre de vosotros|Símbolo del osmio
UN|Artículo indeterminado
NI|Conjunción negativa|Símbolo del níquel
HA|Del verbo haber|Abreviatura de hectárea
HE|Del verbo haber|Símbolo del helio
VA|Del verbo ir|Matrícula de Valladolid
DA|Del verbo dar
DI|Imperativo de decir|Pretérito de dar
VE|Imperativo de ir|Nombre de la letra V
FE|Creencia religiosa|Símbolo del hierro
OH|Interjección de asombro
AH|Interjección de sorpresa
EH|Interjección para llamar
UF|Interjección de cansancio
AY|Interjección de dolor
AU|Símbolo del oro
AG|Símbolo de la plata
CU|Símbolo del cobre|Matrícula de Cuenca
NA|Símbolo del sodio|Matrícula de Navarra
CA|Símbolo del calcio|Matrícula de Cádiz
AR|Símbolo del argón
NE|Símbolo del neón
LI|Símbolo del litio|Cincuenta y uno romano
BE|Símbolo del berilio|Nombre de la letra B
MG|Símbolo del magnesio
CL|Símbolo del cloro|Ciento cincuenta romano
CR|Símbolo del cromo|Matrícula de Ciudad Real
MN|Símbolo del manganeso
CO|Símbolo del cobalto|Matrícula de Córdoba
ZN|Símbolo del cinc
SN|Símbolo del estaño
PB|Símbolo del plomo
PT|Símbolo del platino
HG|Símbolo del mercurio
RA|Símbolo del radio
RN|Símbolo del radón
KR|Símbolo del kriptón
XE|Símbolo del xenón
TI|Símbolo del titanio|Pronombre tras preposición
BA|Símbolo del bario|Matrícula de Badajoz
SR|Símbolo del estroncio|Señor, abreviado
IR|Símbolo del iridio|Moverse hacia un lugar
TA|Símbolo del tántalo
BI|Símbolo del bismuto|Matrícula de Bilbao
PO|Símbolo del polonio|Matrícula de Pontevedra
BR|Símbolo del bromo
GA|Símbolo del galio
GE|Símbolo del germanio|Matrícula de Gerona
ER|Símbolo del erbio
EU|Símbolo del europio
IN|Símbolo del indio
CS|Símbolo del cesio|Matrícula de Castellón
RB|Símbolo del rubidio
RU|Símbolo del rutenio
SB|Símbolo del antimonio
TL|Símbolo del talio
NB|Símbolo del niobio
MO|Símbolo del molibdeno
PD|Símbolo del paladio
CD|Símbolo del cadmio|Cuatrocientos romano
II|Dos romano
IV|Cuatro romano
VI|Seis romano|Matrícula de Vitoria
IX|Nueve romano
XI|Once romano|Once de un equipo
XX|Veinte romano
XL|Cuarenta romano|Talla muy grande
LX|Sesenta romano
XC|Noventa romano
CI|Ciento uno romano
DC|Seiscientos romano
CM|Novecientos romano|Centímetro, abreviado
MC|Mil cien romano
MM|Dos mil romano|Milímetro, abreviado
CC|Doscientos romano|Centímetro cúbico
LV|Cincuenta y cinco romano
SA|Matrícula de Salamanca|Sociedad anónima
ZA|Matrícula de Zamora
LU|Matrícula de Lugo
OU|Matrícula de Ourense
MA|Matrícula de Málaga
GR|Matrícula de Granada|Gramo, abreviado
JA|Matrícula de Jaén|Risa escrita
HU|Matrícula de Huesca
AB|Matrícula de Albacete
TO|Matrícula de Toledo
GU|Matrícula de Guadalajara
SG|Matrícula de Segovia
AV|Matrícula de Ávila|Avenida, abreviado
SO|Matrícula de Soria|Voz para parar a las caballerías
PA|Matrícula de Palencia
SS|Matrícula de San Sebastián
LL|Matrícula de Lérida
PM|Matrícula de Palma|Por la tarde, en inglés
TF|Matrícula de Tenerife
GC|Matrícula de Las Palmas
ML|Matrícula de Melilla|Mililitro, abreviado
CE|Matrícula de Ceuta|Nombre de la letra C
MU|Matrícula de Murcia|Nombre de la letra griega M
OR|Antigua matrícula de Orense|Oro, en heráldica
KM|Kilómetro, abreviado
KG|Kilogramo, abreviado
HL|Hectolitro, abreviado
DL|Decilitro, abreviado
CV|Caballo de vapor|Currículum, abreviado
NE|Nordeste, abreviado|Símbolo del neón
SE|Sudeste, abreviado|Pronombre reflexivo
NO|Noroeste, abreviado|Negación
SO|Sudoeste, abreviado|Matrícula de Soria
EA|Interjección para animar
OX|Voz para espantar aves
PI|Número de la circunferencia|Letra griega
FI|Letra griega
XI|Letra griega|Once romano
NU|Letra griega
RO|Letra griega
TA|Símbolo del tántalo
UE|Unión Europea, en siglas
ON|Encendido, en inglés
OK|Conforme, en inglés
UP|Arriba, en inglés
IT|Eso, en inglés
TV|Televisión, en siglas
DJ|Pinchadiscos, en siglas
CE|Marca de la Unión Europea|Matrícula de Ceuta
AT|Arroba, en inglés
EP|Disco corto, en siglas
UD|Usted, abreviado
VD|Usted, abreviado
DT|Director técnico, abreviado
GP|Gran Premio, en siglas
FM|Frecuencia modulada
AM|Antes del mediodía, en inglés|Amplitud modulada
AC|Antes de Cristo, abreviado
DR|Doctor, abreviado
OM|Sílaba sagrada hindú
RH|Factor sanguíneo
IA|Inteligencia artificial
# ── Tres letras ──
OSO|Mamífero plantígrado|Símbolo de Madrid con el madroño
OSA|Hembra del oso|Mayor o Menor, constelación
ASA|Agarradera de una vasija|Del verbo asar
ARA|Altar|Del verbo arar|Guacamayo
ERA|Período histórico|Del verbo ser|Terreno para trillar
ORA|Del verbo orar|Unas veces
ORO|Metal precioso|Palo de la baraja
OLA|Onda del mar|La que hace la grada
ALA|Extremidad para volar|Puesto del extremo
AMA|Dueña de la casa|Del verbo amar
AMO|Dueño|Del verbo amar
ARO|Anillo|Del verbo arar
ATO|Del verbo atar
ATA|Del verbo atar
ATE|Del verbo atar
ESE|Demostrativo masculino|Nombre de la letra S
ESA|Demostrativo femenino
ESO|Demostrativo neutro
RIO|Corriente de agua|Del verbo reír
MAR|Gran masa de agua salada
SOL|Astro rey|Nota musical
LUZ|Claridad|Lo contrario de la oscuridad
PAN|Alimento de harina|Dios griego de los pastores
PIE|Extremidad inferior|Unidad de medida inglesa
SAL|Condimento|Gracia, salero
SED|Ganas de beber
RED|Malla de la portería|Malla para pescar
REY|Monarca|Pieza del ajedrez
LEY|Norma jurídica
VOZ|Sonido humano
DIA|Jornada|Lo contrario de la noche
MES|Doceava parte del año
AÑO|Doce meses
HOY|En este día
AUN|Todavía
MAS|Adverbio de cantidad|Signo de sumar
TAL|Así, de ese modo
SUR|Punto cardinal|Mediodía
SER|Existir|Ente
VER|Mirar|Percibir con los ojos
DAR|Entregar|Regalar
TES|Infusiones
LOS|Artículo masculino plural
LAS|Artículo femenino plural
LES|Pronombre plural de dativo
NOS|Pronombre de primera persona plural
SUS|Posesivo plural
MIS|Posesivo plural
TUS|Posesivo plural
UNA|Artículo indeterminado femenino
UNO|Primer número
DOS|Uno más uno
SEIS|Cinco más uno
TRES|Dos más uno
OCHO|Siete más uno
DIEZ|Dorsal mítico del fútbol|Decena
ONCE|Número de un equipo de fútbol|Diez más uno
CIEN|Diez decenas
MIL|Diez centenas
POR|Preposición|Signo de multiplicar
SIN|Preposición de carencia
CON|Preposición de compañía
QUE|Pronombre relativo
MUY|Adverbio de intensidad
ROL|Papel que se representa
GOL|Tanto en el fútbol|Lo que celebra la grada
TIRO|Disparo a puerta|Disparo
PASE|Entrega del balón
TOR|Puerta, en alemán
OCA|Ave palmípeda|Juego de mesa con dados
ECO|Repetición del sonido
EGO|El yo
ELE|Nombre de la letra L
EME|Nombre de la letra M
ENE|Nombre de la letra N|Enero, abreviado
ERE|Nombre de la letra R
EÑE|Letra muy española
EFE|Nombre de la letra F
CAE|Del verbo caer
LEE|Del verbo leer
VEO|Del verbo ver
VES|Del verbo ver
VAS|Del verbo ir
VAN|Del verbo ir|Furgoneta
VOY|Del verbo ir
DOY|Del verbo dar
SOY|Del verbo ser
ERES|Del verbo ser
IRA|Enfado|Cólera
IRE|Del verbo ir
IRAN|País asiático|Del verbo ir
IDA|Partido de la primera vuelta|Marcha
IDO|Del verbo ir|Chiflado
OIR|Percibir sonidos
OID|Imperativo de oír
OSE|Del verbo osar
OSAR|Atreverse
ASO|Del verbo asar
ASAR|Cocinar al fuego
AJO|Condimento de olor fuerte
ACA|Aquí
ALLI|En aquel lugar
AQUI|En este lugar
AHI|En ese lugar
ATAR|Anudar
ARAR|Labrar la tierra
AMAR|Querer
ORAR|Rezar
ORAL|De la boca|Examen hablado
OSAS|Hembras del oso
OLAS|Ondas del mar
ALAS|Extremidades para volar
ARAS|Altares
ERAS|Épocas
AROS|Anillos
ASAS|Agarraderas
AMOS|Dueños
AMAS|Dueñas
OTRO|Distinto
OTRA|Distinta
ESTE|Punto cardinal|Demostrativo
OESTE|Punto cardinal|Poniente
NORTE|Punto cardinal|Septentrión
ALTO|De gran estatura|Elevado
ALTA|Elevada
BAJO|De poca estatura|Instrumento de cuerda grave
TOS|Expulsión brusca de aire
TEA|Antorcha
TIA|Hermana del padre
TIO|Hermano del padre
RIA|Entrada del mar en la costa
RIE|Del verbo reír
RIN|Río alemán
RUSO|De Rusia
LUNA|Satélite de la Tierra
LUNES|Primer día de la semana
MARTES|Segundo día de la semana
JUEVES|Cuarto día de la semana
VIERNES|Quinto día de la semana
SABADO|Día de partido
ENERO|Primer mes del año
MAYO|Quinto mes del año
JUNIO|Sexto mes del año
JULIO|Séptimo mes del año
ABRIL|Cuarto mes del año
MARZO|Tercer mes del año
AGOSTO|Octavo mes del año
OTOÑO|Estación de las hojas caídas
VERANO|Estación del calor
NIEVE|Agua helada que cae
LLUVIA|Agua que cae del cielo
ORBAYO|Lluvia fina asturiana
NUBE|Masa de vapor en el cielo
NIEBLA|Nube a ras de suelo
ARCO|Portería, en jerga|Arma de flechas
ARCA|Caja grande|La de Noé
ARTE|Habilidad|Las bellas lo son
ACTA|Documento de un partido|Escrito oficial
ACTO|Hecho|Parte de una obra teatral
ALBA|Amanecer
ALMA|Espíritu
ANCA|Cadera del caballo
ANDA|Del verbo andar
ANTE|Preposición|Piel curtida
AÑIL|Color azul oscuro
ASTA|Cuerno|Palo de la bandera
ATAS|Del verbo atar
AVE|Animal con plumas|Tren de alta velocidad
AVES|Animales con plumas
BAR|Cafetería|Unidad de presión
BOTA|Calzado del futbolista|Recipiente de vino
BOTE|Salto del balón|Embarcación pequeña
CAL|Polvo blanco para marcar el campo
CAMA|Mueble para dormir
CANA|Pelo blanco
CARA|Rostro|De precio alto
CASA|Vivienda|Partido en el propio campo
CATA|Prueba de un vino
CAZA|Persecución de animales
CENA|Comida de la noche
CERO|Número nulo|Marcador inicial
CIMA|Cumbre
CINE|Séptimo arte
CITA|Encuentro acordado
COLA|Fila de espera|Pegamento
COMA|Signo de puntuación|Pérdida de conciencia
COPA|Trofeo|Torneo del KO
COSA|Objeto
COSTA|Orilla del mar
CRAC|Figura del fútbol|Quiebra
CUNA|Camita del bebé|Origen
DAMA|Señora|Pieza del ajedrez
DATO|Información
DEDO|Parte de la mano
DIOS|Ser supremo
DUNA|Montón de arena
DURO|Firme|Antigua moneda de cinco pesetas
ECHA|Del verbo echar
EDAD|Años vividos
ELLA|Pronombre femenino
ELLO|Pronombre neutro
ELLOS|Pronombre plural
ERRE|Nombre de la letra R
ESOS|Demostrativo plural
ESAS|Demostrativo plural
ESTO|Demostrativo neutro
FARO|Torre con luz en la costa
FASE|Etapa
FILA|Hilera
FOCO|Lámpara potente
FOTO|Imagen
GALA|Fiesta elegante
GATO|Felino doméstico
GIRA|Viaje por varios lugares
GOMA|Caucho
GOTA|Pequeña porción de líquido
GRADA|Donde se sienta la afición
HADA|Ser mágico de los cuentos
HIELO|Agua congelada
HILO|Hebra
HORA|Sesenta minutos
IDEA|Pensamiento
ISLA|Tierra rodeada de agua
LAGO|Masa de agua interior
LANA|Pelo de oveja
LATA|Envase metálico|Fastidio
LEMA|Divisa
LENTO|Pausado
LIGA|Competición regular
LIMA|Herramienta|Capital de Perú|Fruto ácido
LIRA|Instrumento de cuerda|Moneda italiana antigua
LISO|Sin arrugas
LOBO|Cánido salvaje
LOMA|Colina
LORO|Ave parlanchina
LOTE|Conjunto de cosas
MAGO|Ilusionista
MALO|Sin calidad
MANO|Falta del balón en el brazo|Parte del cuerpo
MAPA|Representación de la Tierra
MATA|Planta
META|Portería|Final de la carrera
MESA|Mueble con tablero
MIEL|Producto de las abejas
MINA|Explotación de carbón|Yacimiento
MODA|Tendencia
MONO|Primate|Prenda de trabajo
MOTO|Vehículo de dos ruedas
MURO|Pared
NADA|Ninguna cosa|Del verbo nadar
NANA|Canción de cuna
NATA|Crema de la leche
NAVE|Barco|Almacén grande
NIDO|Casa del pájaro
NOTA|Calificación|Sonido musical
NUDO|Lazo apretado
OCAS|Aves palmípedas
OJO|Órgano de la vista
OJOS|Órganos de la vista
OLER|Percibir olores
OLMO|Árbol de ribera
ONDA|Ola
OPERA|Obra musical cantada
ORCA|Cetáceo carnívoro
OREJA|Órgano del oído
OSOS|Mamíferos plantígrados
OTRO|Distinto
PALA|Herramienta para cavar
PALO|Poste de la portería|Trozo de madera
PAPA|Sumo pontífice|Patata
PARA|Preposición|Del verbo parar
PARO|Desempleo
PASO|Movimiento al andar
PATA|Pierna de animal
PATO|Ave palmípeda
PAZ|Ausencia de guerra
PELO|Cabello
PENA|Tristeza|Castigo
PERA|Fruta
PESO|Lo que marca la báscula
PICO|Boca de ave|Cumbre
PINO|Árbol de hoja perenne
PIPA|Semilla de girasol|Utensilio para fumar
PISO|Vivienda
PLAN|Proyecto
POLO|Extremo de la Tierra|Helado
POZO|Hoyo profundo|Mina, en Asturias
PUMA|Felino americano
RAMA|Parte del árbol
RANA|Anfibio saltador
RATA|Roedor
RATO|Espacio corto de tiempo
RAYO|Descarga eléctrica|Equipo de Vallecas
REMO|Pala para remar|Deporte de barcas
RIMA|Coincidencia de sonidos
ROCA|Piedra grande
RODA|Proa del barco
ROMA|Capital de Italia
ROPA|Prendas de vestir
ROSA|Flor|Color
RUEDA|Pieza circular
RUTA|Camino
SACO|Bolsa grande
SALA|Habitación grande|Fútbol de cinco
SANO|Con salud
SAPO|Anfibio
SECO|Sin agua
SEDA|Tejido fino
SEÑA|Gesto
SETA|Hongo
SILLA|Asiento
SOLO|Sin compañía
SOPA|Plato de caldo
TACO|Tapón de la bota|Palabrota
TELA|Tejido
TEMA|Asunto
TIPO|Clase|Individuo
TODO|Entero
TOMA|Del verbo tomar
TORO|Bóvido bravo
TREN|Ferrocarril
TUBO|Cilindro hueco
UVA|Fruto de la vid
UÑA|Parte del dedo
VACA|Hembra del toro
VASO|Recipiente para beber
VELA|Cirio|Lona del barco
VIDA|Existencia
VINO|Bebida de uva|Del verbo venir
VISO|Reflejo
VOTO|Elección en las urnas
ZONA|Área
ZETA|Última letra
RETO|Desafío
REAL|Del rey|Como el Oviedo
NACER|Venir al mundo
TALO|Torta de maíz
SOTO|Arboleda junto al río
TERA|Prefijo de billón
ALE|Interjección para animar
OLE|Grito de ánimo
OLE|Exclamación de aprobación
ALELI|Flor de jardín
ARENA|Polvo de la playa
ARIA|Pieza de ópera
ASNO|Burro
ATLAS|Libro de mapas|Cordillera africana
AREA|Zona de la portería|Superficie
AREAS|Zonas de la portería
ARETE|Pendiente
AROMA|Olor agradable
ARROZ|Cereal de la paella
ASTRO|Cuerpo celeste|Estrella del deporte
ATRAS|Hacia detrás
AUTO|Coche|Resolución judicial
AVION|Aeroplano
AYER|El día anterior
AZAR|Casualidad
BALA|Proyectil
BANCO|Asiento de los suplentes|Entidad financiera
BARCO|Embarcación
BARRO|Lodo
BESO|Caricia con los labios
BOCA|Abertura para comer
BODA|Casamiento
BOLA|Cuerpo esférico
BOLSA|Saco pequeño|Mercado de valores
BUENO|De calidad
CABO|Punta de tierra|Grado militar
CAMPO|Terreno de juego
CANTO|Lado|Acción de cantar
CAPA|Prenda sin mangas|Estrato
CARNE|Alimento animal
CARTA|Escrito enviado|Naipe
CEPA|Tronco de la vid
CERCA|Próximo|Valla
CESTA|Canasta
CHUT|Disparo a puerta
CIELO|Firmamento
CINCO|Número de dedos de una mano
CLAVE|Código|Fundamental
CLUB|Sociedad deportiva
COCO|Fruto tropical
CODO|Articulación del brazo
CORO|Grupo que canta
CORTE|Herida|Sede del rey
CREMA|Nata
CRUZ|Signo de dos rayas
CUBO|Recipiente|Hexaedro
DERBI|Partido entre vecinos
DUELO|Enfrentamiento|Pena
ENANO|Muy pequeño
ENTRE|Preposición
ERROR|Fallo
ESCALA|Serie graduada
FALTA|Infracción en el campo
FINAL|Último partido del torneo
FLOR|Parte bella de la planta
FUEGO|Llamas
GENIO|Talento|Carácter
GIRO|Vuelta
GLOBO|Bola de aire|Vaselina, en fútbol
GOLES|Tantos en el fútbol
GRUPO|Conjunto
HIMNO|Canción del club
HUEVO|Lo pone la gallina
IDOLO|Figura admirada
IGUAL|Idéntico|Empatados
ISLAS|Tierras rodeadas de agua
JUEGO|Partida
LADO|Costado
LARGO|De mucha longitud
LECHE|Bebida de la vaca
LEON|Rey de la selva|Provincia vecina
LETRA|Signo del alfabeto
LIBRO|Volumen impreso
LIMON|Fruto ácido
LINEA|Raya|Banda del campo
LISTA|Relación|Inteligente
LOCAL|Equipo que juega en casa
LUCHA|Pelea
MADRE|Progenitora
MANTA|Cobertor
MARCA|Señal|Diario deportivo
MATE|Final del ajedrez|Infusión
MEDIA|Calcetín largo|Promedio
METRO|Medida de longitud|Tren urbano
MIEDO|Temor
MONTE|Elevación del terreno
MUNDO|Planeta|Torneo de selecciones
NARIZ|Órgano del olfato
NAVAL|Del mar
NEGRO|Color oscuro
NIÑO|Chaval
NOCHE|Tras el día
NOVIO|Pareja
NUEVO|Reciente
ORDEN|Mandato|Disposición
OREO|Ventilación
ORLA|Cenefa
OSADO|Atrevido
OTERO|Cerro aislado
PADRE|Progenitor
PALCO|Asiento de autoridades
PARED|Muro
PARTE|Fragmento|Informe médico
PASTO|Hierba
PATIO|Espacio abierto de una casa
PECHO|Torso
PIEDRA|Roca
PISTA|Indicio|Ayuda del juego
PLATA|Metal precioso|Segundo puesto
PLAYA|Orilla de arena
PLAZA|Espacio urbano
POSTE|Palo de la portería
PRADO|Terreno con hierba
PRISA|Urgencia
PUNTO|Lo que da el empate
RADIO|Transistor|Símbolo Ra
RAMO|Conjunto de flores
RATON|Roedor pequeño
REINA|Esposa del rey|Pieza del ajedrez
REMATE|Tiro final
RITMO|Cadencia
ROBLE|Árbol del carbayón
ROJA|Tarjeta de expulsión
SALTO|Brinco
SANTO|Beato
SELLO|Timbre de correos
SENDA|Camino estrecho
SERIE|Sucesión
SIDRA|Bebida asturiana de manzana
SIETE|Seis más uno
SOCIO|Miembro del club
SUAVE|Liso
SUELO|Pavimento
SUEÑO|Lo que se tiene de noche
TALLA|Estatura
TARDE|Después del mediodía
TECHO|Parte de arriba de la casa
TIGRE|Felino rayado
TIEMPO|Clima|Duración
TORRE|Edificio alto|Pieza del ajedrez
TRONO|Asiento del rey
TURNO|Vez
VALLA|Cerca
VERDE|Color de la hierba
VIEJO|Anciano
VIENTO|Aire en movimiento
ZORRO|Cánido astuto
ZUMO|Jugo
AMARILLA|Tarjeta de amonestación
PORTERO|Guardameta
ARBITRO|Juez del partido
ESCUDO|Emblema del club
BANDERA|Enseña
CAPITAN|Lleva el brazalete
EMPATE|Igualada en el marcador
DERROTA|Lo contrario de victoria
VICTORIA|Triunfo
ASCENSO|Subida de categoría
DESCENSO|Bajada de categoría
CORNER|Saque de esquina
PENALTI|Pena máxima
LARGUERO|Travesaño
CESPED|Hierba del campo
ESTADIO|Recinto deportivo
AFICION|Hinchada
CANTERA|Escuela de jugadores
FICHAJE|Incorporación de un jugador
DORSAL|Número de la camiseta
PICHICHI|Máximo goleador de la Liga
ZAMORA|Trofeo al portero menos goleado|Ciudad del Duero
PRORROGA|Tiempo extra
REGATE|Finta con el balón
TALON|Parte del pie|Taconazo
TACON|Parte del zapato
SAQUE|Puesta en juego del balón
BANDA|Línea lateral|Grupo musical
DEFENSA|Zaguero
DELANTERO|Atacante
MEDIO|Centrocampista|Mitad
EXTREMO|Jugador de banda
LATERAL|Defensa de banda
CENTRAL|Defensa del centro
EQUIPO|Conjunto de jugadores
LIDER|Primero de la tabla
TABLA|Clasificación
JORNADA|Fecha de la liga
TEMPORADA|Curso futbolístico
PLANTILLA|Jugadores del equipo
TECNICO|Entrenador
MISTER|Entrenador, en jerga
HINCHA|Aficionado
PEÑA|Grupo de aficionados
BUFANDA|Prenda de la grada
CAMISETA|Elástica
ELASTICA|Camiseta del equipo
AZULES|Así visten los del Oviedo
# ── Asturias (cultura general) ──
OVIEDO|Capital de Asturias
ASTURIAS|Principado del norte
NARANCO|Monte que domina Oviedo
VETUSTA|Nombre literario de Oviedo
CLARIN|Autor de La Regenta
REGENTA|Novela de Clarín
NALON|Río asturiano
NORA|Río asturiano
SELLA|Río del descenso en canoa
GIJON|Ciudad asturiana costera
AVILES|Villa asturiana de la ría
MIERES|Concejo minero asturiano
LANGREO|Concejo minero asturiano
SIERO|Concejo de Pola
LLANES|Villa costera asturiana
LUARCA|Villa blanca de la costa
CANGAS|Concejo asturiano
GRADO|Concejo asturiano|Escalón
TINEO|Concejo asturiano
NAVIA|Río y concejo asturiano
NOREÑA|Villa chacinera asturiana
LENA|Concejo asturiano
ALLER|Concejo asturiano
CABRALES|Queso asturiano
FABADA|Plato asturiano de fabes
CACHOPO|Filete empanado asturiano
CARBAYON|Roble, en Asturias|Ovetense
CARBAYO|Roble, en asturiano
GAITA|Instrumento asturiano
LLAGAR|Lugar donde se hace la sidra
HORREO|Granero asturiano
COVADONGA|Santuario asturiano
PELAYO|Primer rey de Asturias
XANA|Ninfa de la mitología asturiana
CUELEBRE|Serpiente de la mitología asturiana
ESCANCIAR|Servir la sidra
BOLLO|Pieza de bollería|Preñao, con chorizo dentro
MOSCOVITA|Dulce típico de Oviedo
# ── Más palabras cortas ──
ABETO|Árbol de Navidad
ACERA|Orilla de la calle para peatones
ACERO|Hierro con carbono
ADIOS|Despedida
AGUA|Líquido de la vida
AIRE|Lo que respiramos
AJENO|De otro
ALAMO|Árbol de ribera
ALERO|Borde del tejado
ALMEJA|Molusco bivalvo
ALTAR|Ara
AMIGO|Compañero
ANADE|Pato
ANCHO|Amplio
ANGEL|Ser celestial
ANIS|Licor dulce
ANSIA|Deseo intenso
APIO|Hortaliza de tallo
ARAÑA|Arácnido que teje
ARBOL|Planta con tronco
ARCOS|Porterías, en jerga
ARDOR|Calor intenso
ARMA|Instrumento de ataque
ARPA|Instrumento de cuerdas
ASADO|Carne al fuego
ASEO|Cuarto de baño|Limpieza
ASIA|Continente más grande
ATOMO|Partícula de materia
ATUN|Pez de lata
AULA|Clase
AVENA|Cereal del desayuno
AZOTE|Látigo
BAILE|Danza
BARBA|Pelo de la cara
BARRA|Mostrador del bar
BASE|Fundamento
BATA|Prenda de casa
BEBE|Recién nacido|Del verbo beber
BIEN|Correctamente
BOLO|Pieza que se derriba
BOSQUE|Arboleda grande
BRAZO|Miembro superior
BRISA|Viento suave
BURRO|Asno
CABRA|Rumiante de monte
CACAO|Semilla del chocolate
CAFE|Bebida estimulante
CAJA|Recipiente
CALLE|Vía urbana
CALMA|Tranquilidad
CALOR|Temperatura alta
CANAL|Cauce artificial
CANOA|Embarcación ligera
CAÑA|Vaso de cerveza|Tallo hueco
CAOS|Desorden total
CAPO|Jefe mafioso
CERDO|Gocho, en Asturias
CERA|Lo que hacen las abejas
CESTO|Canasto
CIEGO|Sin vista
CINTA|Tira de tela
CIRCO|Espectáculo con payasos
CLARO|Luminoso|Evidente
CLIMA|Tiempo habitual de un lugar
COBRE|Metal rojizo
COCHE|Automóvil
COFRE|Arca
COLOR|Lo que da el arco iris
CORAL|Del coro|Pólipo marino
CORAZON|Órgano del pecho
CORTO|De poca longitud
COSTE|Precio
CUERDA|Soga
CUEVA|Gruta
CULPA|Falta
CURA|Sacerdote|Remedio
DADO|Cubo para jugar|Del verbo dar
DAÑO|Perjuicio
DEBIL|Sin fuerza
DIANA|Blanco del tiro
DIENTE|Pieza de la boca
DIETA|Régimen alimenticio
DOLOR|Sufrimiento
DONDE|En qué lugar
DUDA|Incertidumbre
DUQUE|Título nobiliario
EDEN|Paraíso
EJE|Línea de giro
ENTE|Ser
ERIZO|Mamífero con púas
ESPIA|Agente secreto
ETAPA|Fase
EURO|Moneda europea
FAMA|Popularidad
FECHA|Día del calendario
FERIA|Mercado|Fiesta
FIERA|Animal salvaje
FILO|Borde cortante
FINO|Delgado|Vino de Jerez
FIRMA|Rúbrica
FLACO|Delgado
FONDO|Parte más baja
FRIO|Temperatura baja
FRUTA|Producto del árbol
FUEGO|Llamas
GAFAS|Anteojos
GALLO|Ave de corral
GANSO|Ave palmípeda
GASA|Tela fina
GENTE|Personas
GIGANTE|Muy grande
GOLFO|Brazo de mar
GORRA|Prenda para la cabeza
GRANO|Semilla
GRASA|Manteca
GRIFO|Llave del agua
GRIS|Color ceniza
GUAPO|Bien parecido
GUIA|Quien enseña el camino
HACHA|Herramienta para cortar
HAMBRE|Ganas de comer
HARINA|Polvo del trigo
HECHO|Suceso
HIERBA|Césped
HIJO|Descendiente
HOJA|Parte de la planta|Página
HOMBRE|Varón
HONOR|Honra
HORNO|Aparato para asar
HOTEL|Alojamiento
HUESO|Parte del esqueleto
HUMO|Lo que sale del fuego
IDEAL|Perfecto
IGLESIA|Templo
IMAN|Atrae el hierro
INDIO|Nativo americano
ISLA|Tierra rodeada de agua
JAMON|Pata curada del cerdo
JARRA|Recipiente con asa
JEFE|Superior
JOYA|Alhaja
JUEZ|Árbitro
JUGO|Zumo
LABIO|Borde de la boca
LADRON|Quien roba
LAGO|Masa de agua interior
LAMPARA|Foco de luz
LANZA|Arma de asta larga
LAPIZ|Útil para escribir
LATON|Aleación de cobre y cinc
LAVA|Roca fundida del volcán
LECHO|Cama|Cauce del río
LEJOS|A gran distancia
LENTE|Cristal óptico
LEÑA|Madera para quemar
LIEBRE|Mamífero de orejas largas
LIGA|Competición regular
LILA|Color violeta claro
LINO|Planta textil
LISTO|Inteligente|Preparado
LLAMA|Fuego|Camélido andino
LLAVE|Abre la puerta
LOBO|Cánido salvaje
LOCO|Demente
LOGRO|Éxito
LUPA|Lente de aumento
MADERA|Material de los árboles
MAIZ|Cereal de mazorca
MALLA|Red
MANCHA|Señal de suciedad
MANZANA|Fruta de la sidra
MAPA|Representación de la Tierra
MARCO|Borde del cuadro
MAREA|Subida y bajada del mar
MARINO|Del mar
MASA|Pasta
MAZO|Martillo de madera
MELON|Fruta de verano
MENTA|Hierba aromática
MERO|Pez de roca|Simple
MESON|Posada
METAL|Hierro o cobre, por ejemplo
MIEMBRO|Socio
MITAD|Una de dos partes iguales
MITO|Leyenda
MOLINO|Máquina de moler
MONEDA|Pieza de dinero
MORAL|Ética
MORSA|Mamífero marino con colmillos
MOSCA|Insecto volador
MOTOR|Máquina que mueve
MUELA|Diente de atrás
MULA|Cría de asno y yegua
MUSEO|Sala de arte
MUSICA|Arte de los sonidos
NACION|País
NARANJA|Fruta cítrica
NEON|Gas de los letreros
NIDO|Casa del pájaro
NIETO|Hijo del hijo
NIVEL|Altura
NOBLE|Aristócrata
NOVELA|Libro de ficción
NUCA|Parte de atrás del cuello
NUEZ|Fruto seco|Bulto del cuello
OASIS|Agua en el desierto
OBRA|Trabajo|Creación
OCASO|Puesta del sol
OCIO|Tiempo libre
ODIO|Aversión
OFERTA|Propuesta
OLIVA|Aceituna
OLIVO|Árbol de la aceituna
OMBLIGO|Centro de la barriga
ONZA|Porción de chocolate
OPACO|Que no deja pasar la luz
ORILLA|Borde
ORUGA|Larva de mariposa
OVEJA|Rumiante lanudo
PADRE|Progenitor
PAGO|Abono
PAIS|Nación
PAJA|Tallo seco del cereal
PAJARO|Ave pequeña
PALACIO|Casa real
PALMA|Árbol tropical|Mano abierta
PANDA|Oso blanco y negro
PANTANO|Embalse
PAPEL|Hoja para escribir
PARQUE|Jardín público
PASTEL|Tarta
PATATA|Tubérculo
PAVO|Ave de Navidad
PECES|Animales acuáticos
PEINE|Para el pelo
PERLA|Joya de la ostra
PERRO|Mejor amigo del hombre
PIANO|Instrumento de teclas
PILA|Batería|Montón
PINZA|Para tender la ropa
PIRATA|Ladrón del mar
PISCINA|Vaso para nadar
PLANTA|Vegetal
PLATO|Recipiente de comida
PLUMA|Lo que cubre al ave
POEMA|Composición en verso
POETA|Autor de versos
POLEN|Polvo de las flores
POLLO|Cría de la gallina
POTE|Guiso asturiano
PRECIO|Coste
PRIMO|Hijo del tío
PUEBLO|Aldea
PUENTE|Paso sobre el río
PUERTA|Entrada|Portería
PUERTO|Muelle
PULGA|Insecto saltador
PURO|Cigarro|Sin mezcla
QUESO|Lácteo curado
RAIZ|Parte enterrada de la planta
RANGO|Categoría
RAPIDO|Veloz
RASGO|Característica
RAZA|Linaje
RAZON|Juicio
RECTA|Línea derecha
REGLA|Norma
RELOJ|Marca la hora
RESTO|Lo que queda
RIESGO|Peligro
RIÑON|Órgano que filtra
ROCIO|Gotas de la mañana
ROSAL|Planta de las rosas
ROSTRO|Cara
RUBIO|De pelo claro
RUIDO|Sonido molesto
SABIO|Muy culto
SABOR|Gusto
SALON|Sala grande
SALUD|Bienestar
SAPO|Anfibio
SARTEN|Para freír
SELVA|Jungla
SEMANA|Siete días
SENO|Pecho
SEÑAL|Indicio
SETA|Hongo
SIGLO|Cien años
SIGNO|Símbolo
SILLA|Asiento
SITIO|Lugar
SOBRE|Encima|Envoltorio de una carta
SOLAR|Del sol|Terreno edificable
SOMBRA|Silueta oscura
SONIDO|Lo que se oye
SOPA|Plato de caldo
SUDOR|Transpiración
SUEGRA|Madre del cónyuge
SUERTE|Fortuna
TABACO|Planta que se fuma
TALLO|Tronco de la planta
TAMBOR|Instrumento de percusión
TAPA|Cubierta|Aperitivo
TAREA|Trabajo
TARTA|Pastel
TAZA|Recipiente para el café
TEATRO|Escenario
TECLA|Pieza del piano
TELON|Cortina del teatro
TENIS|Deporte de raqueta
TESORO|Riqueza oculta
TIERRA|Planeta azul
TIJERA|Para cortar
TINTA|Líquido para escribir
TOALLA|Para secarse
TOMATE|Fruto rojo
TONO|Matiz
TORTA|Bofetada|Pastel
TRAJE|Vestido
TRIGO|Cereal del pan
TRUCO|Engaño
TUMBA|Sepulcro
UNION|Alianza
URNA|Caja de votos
VAGO|Perezoso
VALOR|Coraje|Precio
VAPOR|Gas del agua
VECINO|El de al lado
VENA|Vaso sanguíneo
VIAJE|Desplazamiento
VIDRIO|Cristal
VILLA|Pueblo grande
VIOLIN|Instrumento de arco
VISTA|Sentido de la vista
VIUDO|Que perdió a su cónyuge
VOLCAN|Montaña que expulsa lava
YATE|Barco de recreo
YEGUA|Hembra del caballo
YEMA|Lo amarillo del huevo
YERNO|Marido de la hija
YESO|Polvo blanco de construcción
ZAPATO|Calzado
ZORRA|Hembra del zorro
ACEITE|Grasa de la oliva
ALDEA|Pueblo pequeño
AMIGA|Compañera
ANTES|Previamente
ARENAL|Terreno de arena
ASIENTO|Silla
ASTUR|De Asturias
ATAJO|Camino más corto
AVISO|Advertencia
AYUDA|Auxilio
AZUCAR|Endulzante
BALA|Proyectil
BAÑO|Aseo
BARRIO|Zona de una ciudad
BOLETO|Billete
BORDE|Orilla
BOTIN|Calzado corto|Lo robado
BRUJA|Hechicera
CABEZA|Parte superior del cuerpo
CADENA|Serie de eslabones
CAIDA|Bajada brusca
CAMINO|Senda
CANCION|Pieza cantada
CASCO|Protección para la cabeza
CAUSA|Motivo
CEBO|Comida para pescar
CELDA|Calabozo
CENIZA|Resto del fuego
CERRO|Colina
CHISTE|Broma
CIERVO|Rumiante con cornamenta
CLAVO|Punta metálica
COCINA|Lugar donde se guisa
CODO|Articulación del brazo
COLINA|Elevación pequeña
COMETA|Astro con cola|Juguete de viento
CONEJO|Roedor de orejas largas
COPO|Trozo de nieve
CORONA|Aro del rey
CRISIS|Momento difícil
CUENTO|Relato corto
DESEO|Anhelo
DIARIO|Periódico
DINERO|Lo que se paga
DISCO|Música grabada
DOCENA|Doce unidades
DUCHA|Baño de agua a chorro
ENANA|Muy pequeña
ENEMIGO|Rival
ESPADA|Arma blanca
ESPEJO|Refleja la imagen
ESTRELLA|Astro brillante
FIESTA|Celebración
FINCA|Terreno
FUENTE|Manantial
GANADO|Reses
GLORIA|Fama|Cielo
GOLPE|Choque
GRANJA|Casa de labranza
HELADO|Postre frío
HUERTA|Terreno de cultivo
INVIERNO|Estación del frío
JARDIN|Terreno con flores
LADERA|Falda del monte
LENGUA|Idioma|Órgano del gusto
LIMITE|Frontera
LLANO|Plano
LLUVIA|Agua que cae del cielo
MAESTRO|Profesor
MEDALLA|Premio de metal
MENSAJE|Recado
MERCADO|Plaza de abastos
MINERO|Trabajador de la mina
MONTAÑA|Gran elevación
NEGOCIO|Comercio
OFICIO|Profesión
PAISAJE|Vista del campo
PALOMA|Ave de la paz
PASILLO|Corredor
PELOTA|Balón
PERSONA|Individuo
PLANETA|Astro que gira
PREMIO|Galardón
RAQUETA|Para el tenis
REGALO|Obsequio
REMEDIO|Solución
RIBERA|Orilla del río
SEMILLA|Germen de planta
SIERRA|Cordillera|Herramienta de dientes
SOLDADO|Militar
TERRAZA|Balcón grande
TORMENTA|Tempestad
TRABAJO|Empleo
VENTANA|Abertura de la pared
`;

  // ── Formas de verbos regulares ("Del verbo amar") ──
  // Solo verbos sin cambios raros en presente ni en el participio.
  const TEXTO_VERBOS = [];
  const VERBOS = `
AMAR|Querer
ATAR|Anudar
ARAR|Labrar la tierra
ASAR|Cocinar al fuego
ORAR|Rezar
OSAR|Atreverse
NADAR|Moverse en el agua
PASAR|Entregar el balón
PISAR|Poner el pie encima
TOMAR|Coger
SANAR|Curarse
LAVAR|Limpiar con agua
LLAMAR|Telefonear
MIRAR|Observar
TIRAR|Chutar|Lanzar
SALTAR|Brincar
CANTAR|Entonar
BAILAR|Danzar
GANAR|Vencer
TAPAR|Cubrir
PARAR|Detener
CENAR|Tomar la última comida
CALAR|Mojar del todo
TALAR|Cortar árboles
SALAR|Echar sal
MATAR|Quitar la vida
REMAR|Mover los remos
RIMAR|Hacer versos
LIMAR|Pulir
ANOTAR|Marcar un gol|Apuntar
EVITAR|Esquivar
ANIMAR|Alentar
ARMAR|Montar
AVISAR|Advertir
BESAR|Dar un beso
BOTAR|Saltar el balón
CASAR|Unir en matrimonio
CAVAR|Hacer un hoyo
CORTAR|Partir
CURAR|Sanar
DOTAR|Equipar
DURAR|Permanecer
ECHAR|Tirar
ENTRAR|Pasar dentro
FIRMAR|Rubricar
FUMAR|Echar humo
GASTAR|Consumir
GRITAR|Chillar
HABLAR|Decir palabras
LUCHAR|Pelear
MANDAR|Ordenar
NOTAR|Percibir
PELAR|Quitar la piel
PESAR|Medir el peso
PINTAR|Dar color
PITAR|Arbitrar
RETAR|Desafiar
ROBAR|Hurtar
SALVAR|Rescatar
SUDAR|Transpirar
TRATAR|Intentar
UNTAR|Extender
USAR|Utilizar
VOTAR|Elegir en las urnas
ADORAR|Venerar
ANDAR|Caminar
AYUDAR|Auxiliar
DEJAR|Soltar
ESPERAR|Aguardar
LLEVAR|Transportar
LLORAR|Derramar lágrimas
OPINAR|Dar el parecer
TASAR|Valorar
EMPATAR|Igualar el marcador
REMATAR|Tirar a puerta
CHUTAR|Disparar
FICHAR|Contratar a un jugador
PASEAR|Dar una vuelta
COMER|Alimentarse
BEBER|Tomar líquido
LEER|Pasar la vista por un texto
CREER|Tener fe
METER|Introducir|Marcar un gol
TEMER|Tener miedo
VENDER|Traspasar
CORRER|Ir deprisa
BARRER|Limpiar con escoba
TOSER|Expulsar aire con fuerza
CEDER|Prestar
DEBER|Tener que
TEJER|Hacer punto
COSER|Unir con hilo
ARDER|Quemarse
VIVIR|Existir
SUBIR|Ascender
UNIR|Juntar
PARTIR|Dividir|Marcharse
BATIR|Derrotar|Remover
SUFRIR|Padecer
ASISTIR|Dar el último pase
EXISTIR|Ser
DECIDIR|Resolver
ADMITIR|Aceptar
OMITIR|Callar
EMITIR|Retransmitir
ASUMIR|Aceptar
CUMPLIR|Realizar
`;
  const TERMINACIONES = {
    ar: ['a', 'o', 'as', 'an', 'e', 'es', 'en', 'ado', 'ada', 'aba'],
    er: ['e', 'o', 'es', 'en', 'a', 'as', 'an', 'ido', 'ida', 'ia'],
    ir: ['e', 'o', 'es', 'en', 'a', 'as', 'an', 'ido', 'ida', 'ia'],
  };
  VERBOS.split('\n').forEach((linea) => {
    linea = linea.trim();
    if (!linea) return;
    const [verbo, ...defs] = linea.split('|');
    const tipo = verbo.slice(-2).toLowerCase();
    const raizVerbo = verbo.slice(0, -2);
    TEXTO_VERBOS.push(verbo + '|' + defs.join('|'));
    (TERMINACIONES[tipo] || []).forEach((t) => {
      const forma = raizVerbo + t.toUpperCase();
      if (forma.length >= 2) TEXTO_VERBOS.push(forma + '|Del verbo ' + verbo.toLowerCase());
    });
  });

  const entradas = [];
  const vistos = new Set();
  (TEXTO + '\n' + TEXTO_VERBOS.join('\n')).split('\n').forEach((linea) => {
    linea = linea.trim();
    if (!linea || linea.startsWith('#')) return;
    const partes = linea.split('|');
    const palabra = partes[0].trim();
    const defs = partes.slice(1).map((d) => d.trim()).filter(Boolean);
    if (!palabra || !defs.length) return;
    if (vistos.has(palabra)) {
      // Repetida: suma sus definiciones a la primera.
      const e = entradas.find((x) => x.p === palabra);
      defs.forEach((d) => {
        if (!e.d.includes(d)) e.d.push(d);
      });
      return;
    }
    vistos.add(palabra);
    entradas.push({ p: palabra, d: defs, tipo: 'general' });
  });

  const api = { entradas };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else raiz.AutodefinidoDiccionario = api;
})(typeof window !== 'undefined' ? window : globalThis);
