/* ===================================
   DATA-HISTORIA.JS
   Historia del Real Oviedo, capítulo a capítulo.

   Fuentes contrastadas: realoviedo.es (los capítulos oficiales
   del club "LOS ORÍGENES 1900-1926", "THE BIRTH 1926-1933" y
   "THE STRUGGLE FOR SURVIVAL 2001-2012", más varias noticias de
   su propia hemeroteca), realoviedo.info (liga1.htm, asturias.htm),
   Wikipedia (ES/EN, incl. Anexo:Palmarés ya usado en data-palmares.js
   y el artículo sobre el Sitio de Oviedo de 1936), laliga.com
   (historia del Carlos Tartiere) y hemeroteca reciente (COPE, El
   Español, RPC, La Opinión) para los sucesos de 2025-26.

   Revisado el 28/12/2026 con los capítulos de realoviedo.es/historia,
   realoviedo.info/historia.htm, es.wikipedia (Real Oviedo y Estadio
   Carlos Tartiere (1932)), RSSSF (Genoa 1991), laliga.com, Vozpópuli y
   el BORME (ampliación de 2012), y los propios datos de la web
   (data-palmares.js, data-competiciones.js, data-historico.js).

   Las fotos son todas de Wikimedia Commons (dominio público o
   CC-BY, con enlace a la fuente de cada una) salvo la del antiguo
   Buenavista, que ya estaba en el proyecto. Donde no se ha
   encontrado una foto histórica verificada se usa solo el escudo
   de época correspondiente (los mismos ya usados en
   data-derbis.js/data-oviesportinguistas.js).
   =================================== */

CLUB_DATA.historia = [
  {
    id: 'origenes',
    periodo: '1900-1926',
    titulo: 'Los orígenes y la fundación',
    texto: [
      'A principios del siglo XX, en Oviedo competían por el favor de la afición dos clubes: el Real Stadium Club Ovetense, nacido hacia 1914, y el Real Club Deportivo de Oviedo, fundado el 4 de abril de 1919 a raíz de una escisión del propio Stadium.',
      'La pobre campaña de ambos en el Campeonato Regional de 1925-26, y la necesidad de plantar cara de una vez al Real Sporting de Gijón, empujó a sus directivas a negociar una fusión. El 14 de marzo de 1926 se reunieron para fijar las condiciones, y el 26 de marzo firmaron el acta fundacional del nuevo club: nacía el Real Oviedo. Se adoptaron los colores y el escudo de la propia ciudad —el azul y la Cruz de los Ángeles— y Carlos Tartiere fue su primer presidente.',
      'El 1 de mayo de 1926 el Real Oviedo jugó su primer partido, ante el Arenas de Guecho: perdió 4-6, pero Justo marcó el primer gol de la historia del club. Al día siguiente, en la revancha, llegó la primera victoria (2-1). Su primer nombre oficial fue Real Oviedo Foot-ball Club.',
    ],
    escudo: 'https://i.postimg.cc/C57HwSWk/Real-Oviedo-FC-1926-30.png',
    imagenes: [
      {
        src: 'https://upload.wikimedia.org/wikipedia/commons/5/56/Bases_fusi%C3%B3n_Real_Oviedo_1926.jpg',
        pie: 'Acta fundacional del Real Oviedo, 26 de marzo de 1926',
        fuente: 'https://commons.wikimedia.org/wiki/File:Bases_fusión_Real_Oviedo_1926.jpg',
      },
    ],
  },
  {
    id: 'preguerra',
    periodo: '1926-1936',
    titulo: 'Los años dorados de preguerra',
    texto: [
      'En apenas siete años, el club recién fundado se convirtió en el primer equipo asturiano en llegar a Primera División: el 19 de marzo de 1933, en la penúltima jornada, ganó 5-1 al Athletic de Madrid en Buenavista y se proclamó campeón de Segunda. En el fútbol regional sumó siete títulos antes de la guerra: cinco Campeonatos de Asturias (1927-28, 1928-29, 1932-33, 1933-34 y 1934-35), el Astur-Cántabro (1931-32) y el Astur-Gallego (1935-36).',
      'En 1932 se inauguró el estadio de Buenavista, que sería la casa del Real Oviedo durante más de setenta años: el partido inaugural, el 24 de abril de ese año, enfrentó a las selecciones de España y Yugoslavia.',
      'El estreno en Primera, el 5 de noviembre de 1933, fue un 7-3 al Barcelona. Aquel primer año acabó sexto y llegó a semifinales de Copa, y en las dos temporadas siguientes (1934-35 y 1935-36) terminó tercero. Era la época de la «delantera eléctrica» —Casuco, Gallart, Lángara, Galé e Inciarte— y del guipuzcoano Isidro Lángara, fichado del Tolosa en 1930: fue el primer jugador en ganar tres trofeos Pichichi seguidos (1933-34, 1934-35 y 1935-36) y el primero que jugó con España perteneciendo a un equipo de Segunda.',
    ],
    escudo: 'https://i.postimg.cc/15KYzZpW/Oviedo-F-C-1934-40.png',
    imagenes: [
      {
        src: 'https://upload.wikimedia.org/wikipedia/commons/a/ac/Real_Oviedo_team_in_the_1932-33_season.jpg',
        pie: 'Plantilla del Real Oviedo en la 1932-33, temporada del ascenso a Primera',
        fuente: 'https://commons.wikimedia.org/wiki/File:Real_Oviedo_team_in_the_1932-33_season.jpg',
      },
      {
        src: 'img/varios/EstadioBuenavista.webp',
        pie: 'El estadio de Buenavista, inaugurado el 24 de abril de 1932',
      },
    ],
  },
  {
    id: 'guerra-civil',
    periodo: '1936-1950',
    titulo: 'La Guerra Civil y la reconstrucción',
    texto: [
      'La Guerra Civil truncó por completo aquellos años dorados. Oviedo sufrió un largo asedio y los bombardeos dejaron el estadio de Buenavista en ruinas, como buena parte de la ciudad.',
      'Los daños fueron tan graves que el Real Oviedo no pudo competir en la temporada 1939-40 por falta de campo: recibió una dispensa especial, se le reservó su plaza en Primera y sus jugadores fueron cedidos a otros equipos —Herrerita y Emilín, al Barcelona— mientras se reconstruía el estadio. Volvió a la competición en la 1940-41.',
      'En los años 40 llegó la tercera «delantera eléctrica» —Antón, Goyín, Echevarría, Herrerita y Emilín— e incluso el regreso de Lángara en 1946. El 31 de julio de 1950 murió Carlos Tartiere, presidente desde la fundación, y ese mismo verano el equipo bajó por primera vez a Segunda tras perder la promoción con el Real Murcia.',
    ],
    escudo: 'https://i.postimg.cc/fbSKY49Q/Real-Oviedo-cf-1941-42.png',
    imagenes: [],
  },
  {
    id: 'entre-primera-segunda',
    periodo: '1950-1990',
    titulo: 'Entre Primera y Segunda',
    texto: [
      'Durante las cuatro décadas siguientes, el Real Oviedo alternó etapas en Primera con paso por Segunda División, categoría de la que fue campeón en cuatro ocasiones —1951-52, 1957-58, 1971-72 y 1974-75—. Tras el ascenso de 1958 llegó su tercer tercer puesto en Primera, en 1962-63.',
      'En 1954 el estadio de Buenavista pasó a manos del Ayuntamiento y en 1958 se rebautizó como Carlos Tartiere, en honor al primer presidente del club. Fue reformado para el Mundial de 1982 y reinaugurado el 29 de abril de ese año con un 0-0 ante Chile.',
      'Desde 1965 el club vivió más de veinte años casi siempre en Segunda —con detalles como el gol 1.000 en Primera, obra de Marianín el 28 de enero de 1973 en el Vicente Calderón— e incluso bajó por primera vez a Segunda B en 1977-78. En 1984-85 ganó la Copa de la Liga de Segunda División, y en 1988, con Vicente Miera en el banquillo, volvió a Primera tras ganar la promoción al Mallorca.',
    ],
    escudo: 'https://i.postimg.cc/kGqvrBh7/Real-Oviedo-CF-1957-87.png',
    imagenes: [],
  },
  {
    id: 'sueno-europeo',
    periodo: '1990-1992',
    titulo: 'El sueño europeo',
    texto: [
      'El curso 1990-91 es uno de los más recordados por la afición carbayona: el Real Oviedo terminó sexto en Primera División y, al ganar la Copa del Rey de ese año el Atlético de Madrid (subcampeón liguero), se ganó el derecho a debutar en competición europea.',
      'El 19 de septiembre de 1991, dirigido por Jabo Irureta, el Real Oviedo ganó 1-0 al Genoa en el viejo Carlos Tartiere gracias a un gol de Bango, en su primer partido europeo de la historia. En la vuelta, el 3 de octubre en el Luigi Ferraris de Génova, Carlos empató el gol inicial de Skuhravý, pero el Oviedo se quedó con diez y el Genoa ganó 3-1 con goles de Caricola y de nuevo Skuhravý en el minuto 89: el equipo asturiano quedó eliminado por un global de 3-2. Sigue siendo la única participación europea del club.',
      'En 1992 el club se convirtió en sociedad anónima deportiva, y aquella etapa en Primera se prolongó hasta completar trece temporadas seguidas.',
    ],
    escudo: 'https://i.postimg.cc/c4dX25Vf/Real-Oviedo-1988-1995.png',
    imagenes: [],
  },
  {
    id: 'nuevo-estadio',
    periodo: '1998-2003',
    titulo: 'Un nuevo estadio para un nuevo siglo',
    texto: [
      'A finales de los años 90, con el viejo Carlos Tartiere ya envejecido, el Real Oviedo levantó un estadio completamente nuevo en el Parque del Oeste, en la calle que hoy lleva el nombre de Isidro Lángara. El último partido en el viejo estadio fue el 20 de mayo de 2000, ante la Real Sociedad. El nuevo Carlos Tartiere, con unas 30.500 localidades, se estrenó en Liga el 17 de septiembre de 2000 ante la U.D. Las Palmas (2-2, con el primer gol azul de Losada) y se inauguró oficialmente tres días después, el 20 de septiembre, con un amistoso ante el Partizán de Belgrado (0-2).',
      'El viejo estadio de Buenavista, testigo de casi setenta años de historia carbayona, cerró sus puertas y fue derribado en 2003.',
    ],
    escudo: 'https://i.postimg.cc/Hs3Bg9gR/Real-Oviedo-1996-99.png',
    imagenes: [
      {
        src: 'https://upload.wikimedia.org/wikipedia/commons/e/e2/Viejo_Carlos_Tartiere%2C_2002_%289509311383%29.jpg',
        pie: 'El viejo Carlos Tartiere en septiembre de 2002, un año antes de su derribo',
        fuente: 'https://commons.wikimedia.org/wiki/File:Viejo_Carlos_Tartiere,_2002_(9509311383).jpg',
      },
    ],
  },
  {
    id: 'lucha-supervivencia',
    periodo: '2001-2012',
    titulo: 'La lucha por la supervivencia',
    texto: [
      'Tras trece temporadas consecutivas en Primera División, el Real Oviedo descendió en 2001, en la última jornada, en Mallorca. Lo que parecía un simple bache deportivo derivó en una pesadilla institucional: en la calamitosa temporada 2002-03 el equipo acabó penúltimo, lo que provocó un doble descenso —deportivo a Segunda B y, además, administrativo a Tercera División, al no poder hacer frente a las deudas con los jugadores—.',
      'El 1 de agosto de 2003 el Real Oviedo estaba oficialmente en Tercera, sin plantilla y con una deuda asfixiante que obligó al club a entrar en concurso de acreedores para evitar la disolución. La afición, sin embargo, no lo permitió: incluso en Tercera, el Real Oviedo tuvo más abonados y público que algunos equipos de Primera, con partidos de más de 25.000 espectadores. En 2005 volvió a Segunda B.',
      'Pero en 2006-07 llegó lo que el propio club llama «el mayor borrón de la historia azul»: esta vez por motivos deportivos, el equipo acabó 19º en Segunda B y bajó otra vez a Tercera. Tardó dos temporadas en salir: campeón de grupo en 2007-08 y en 2008-09, el ascenso llegó en 2009 en la tanda de penaltis ante el Mallorca B.',
    ],
    escudo: 'https://i.postimg.cc/nhzTc9Vz/Real-Oviedo-2000-18.png',
    imagenes: [],
  },
  {
    id: 'salvacion-accionistas',
    periodo: '2012',
    titulo: 'La salvación: la campaña de accionistas',
    texto: [
      'En noviembre de 2012, el Real Oviedo se enfrentaba a su hora más crítica: necesitaba reunir 1,9 millones de euros antes del día 17 o entraría en liquidación. Nació entonces la campaña #SOSRealOviedo, que se hizo viral en todo el mundo a través de las redes sociales.',
      'Miles de aficionados —y muchos que no lo eran— de toda España y de todos los continentes compraron acciones de 10,75 euros para salvar al club: más de 30.000 pequeños accionistas. En aquella operación entró también como inversor el mexicano Carlos Slim, a través de Grupo Carso, que se mantendría como principal accionista durante la década siguiente.',
    ],
    escudo: 'https://i.postimg.cc/nhzTc9Vz/Real-Oviedo-2000-18.png',
    imagenes: [],
  },
  {
    id: 'grupo-pachuca',
    periodo: '2012-2025',
    titulo: 'Grupo Pachuca y la reconstrucción',
    texto: [
      'En 2022, Grupo Pachuca —la empresa del mexicano Jesús Martínez, propietaria también del C.F. Pachuca— adquirió el 51% de las acciones del club y desplazó a Grupo Carso como máximo accionista, que conservó un 20% del capital; el resto sigue repartido entre miles de pequeños accionistas, herencia directa de la campaña de 2012.',
      'Antes, en 2014-15, el equipo había salido por fin de Segunda B: campeón de su grupo, el ascenso a Segunda llegó el 31 de mayo de 2015 en Cádiz (0-1, gol de David Fernández), con Sergio Egea en el banquillo.',
      'Con la nueva propiedad, presidida en el club por Martín Peláez, el Real Oviedo puso en marcha su futura ciudad deportiva —primera piedra en marzo de 2023— y siguió compitiendo en Segunda División, sentando las bases del proyecto que llevaría de nuevo al equipo a Primera.',
    ],
    escudo: 'https://i.postimg.cc/rwPjdyz9/Real-Oviedo-2019-actualidad.png',
    imagenes: [],
  },
  {
    id: 'regreso-primera',
    periodo: '2025-2026',
    titulo: 'El regreso a Primera y la actualidad',
    texto: [
      'El 21 de junio de 2025, tras eliminar a la U.D. Almería en semifinales (1-2 en Almería y 1-1 en el Tartiere), el Real Oviedo remontó al Mirandés en la final del playoff de ascenso: había perdido 1-0 en Anduva y ganó 3-1 en la vuelta, con goles de Cazorla (de penalti), Ilyas y Portillo, este último en la prórroga. El conjunto dirigido por Veljko Paunovic devolvía al club a Primera División 24 años después de su último descenso.',
      'La alegría duró poco: la directiva destituyó a Paunovic en octubre, tras ocho jornadas; su sucesor, Luis Carrión, tampoco logró ganar en sus ocho partidos de Liga, y Guillermo Almada terminó la temporada. El equipo acabó último, con 29 puntos (6 victorias y 11 empates). El descenso se confirmó matemáticamente en mayo de 2026, y el Real Oviedo regresó a Segunda División —esa temporada rebautizada LaLiga Hypermotion— para la campaña 2026-27, la que está disputando actualmente.',
    ],
    escudo: 'https://i.postimg.cc/rwPjdyz9/Real-Oviedo-2019-actualidad.png',
    imagenes: [
      {
        src: 'https://upload.wikimedia.org/wikipedia/commons/2/23/Estadio_Municipal_Carlos_Tartiere_%28Real_Oviedo_S.A.D.%29.jpg',
        pie: 'El Carlos Tartiere actual, inaugurado en 2000',
        fuente: 'https://commons.wikimedia.org/wiki/File:Estadio_Municipal_Carlos_Tartiere_(Real_Oviedo_S.A.D.).jpg',
        credito: 'Jsmq / Wikimedia Commons (CC BY 3.0)',
      },
    ],
  },
];
