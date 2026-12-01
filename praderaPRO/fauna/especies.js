/* =====================================================================
   FAUNA DE LA PRADERA · Información de las especies
   ---------------------------------------------------------------------
   Este es el único archivo que hace falta tocar para corregir o
   mejorar los textos de las fichas. Cada especie es un bloque { ... }.

   Campos:
     id            → NO CAMBIAR. Es el mismo identificador que usa el juego.
     nombre        → nombre que se muestra.
     cientifico    → nombre científico (si se deja "", no se muestra).
     clase         → "mamifero" | "ave" | "reptil" | "anfibio"
     alimentacion  → "herbivoro" | "carnivoro" | "insectivoro" | "omnivoro"
     actividad     → "diurno" | "nocturno" | "crepuscular"
     conservacion  → "LC" | "NT" | "VU" | "EN" | "CR" | "amenazada" |
                     "prioritaria" | "sin-datos" | "domestico"
     como, donde, come → textos cortos (una o dos oraciones).
     sabias        → lista de datos curiosos ("¿Sabías que…?").
     investigar    → pregunta para el recuadro «¡A investigar!».
     enElJuego     → cómo y cuándo aparece en Pradera en calma.
     foto          → (opcional) foto real. Si no se escribe, se usa fotos/ID.jpg
                     (por ejemplo fotos/vaca.jpg). Si la foto no existe, no se muestra nada.
     credito       → (opcional) autor o fuente de la foto, se muestra debajo.

   FOTOS: para cambiar una foto, reemplazá el archivo en la carpeta fotos/
   con el mismo nombre (vaca.jpg, tero.jpg…). El urutaú todavía no tiene foto:
   agregá fotos/urutau.jpg y aparece sola.

   El orden de esta lista es el orden de las figuritas en la portada.
   Se puede cambiar sin problema (no afecta los códigos de la clase).
   Cuidado con las comillas: si un texto lleva comillas, usá « ».
   ===================================================================== */

window.ESPECIES = [
  {
    id: "vaca",
    nombre: "Vaca",
    cientifico: "Bos taurus",
    clase: "mamifero", alimentacion: "herbivoro", actividad: "diurno", conservacion: "domestico",
    como: "Es un animal grande y pesado, de patas fuertes terminadas en pezuñas. Su pelaje puede ser blanco, negro, marrón o con manchas, y las vacas lecheras suelen ser blancas y negras.",
    donde: "Vive en los campos de todo Uruguay, donde las personas la crían en grupos llamados rodeos. Llegó a nuestro territorio hace más de 300 años, traída por los europeos.",
    come: "Come pasto durante muchas horas al día. Después lo vuelve a masticar con calma, echada o de pie: eso se llama rumiar.",
    sabias: [
      "Su estómago está dividido en cuatro compartimentos que la ayudan a aprovechar mejor los nutrientes del pasto.",
      "De la vaca obtenemos leche, carne y cuero. Por eso la ganadería es tan importante en nuestro país."
    ],
    investigar: "¿Qué alimentos se fabrican con la leche de vaca? Escribí al menos tres.",
    enElJuego: "Es una visitante común: puede aparecer de día y de noche. Muchas veces se detiene a pastar."
  },
  {
    id: "mulita",
    nombre: "Mulita",
    cientifico: "Dasypus hybridus",
    clase: "mamifero", alimentacion: "insectivoro", actividad: "diurno", conservacion: "amenazada",
    como: "Su cuerpo está protegido por un caparazón formado por placas duras y bandas móviles, que le permiten moverse con flexibilidad. Tiene orejas largas, hocico fino y uñas fuertes.",
    donde: "Vive en los pastizales abiertos, donde cava cuevas con sus fuertes uñas para refugiarse. Allí pasa las horas de más calor o de más frío.",
    come: "Busca hormigas, termitas, larvas y otros pequeños bichos, que encuentra con su excelente olfato. Con sus uñas rompe la tierra y los hormigueros.",
    sabias: [
      "Tiene varias crías a la vez… ¡y todas son idénticas!",
      "Aunque tiene caparazón, no puede hacerse una bolita. Para escapar, corre y se mete en su cueva."
    ],
    investigar: "¿Por qué está amenazada la mulita? Pensá en qué cosas pueden afectar su hogar.",
    enElJuego: "Aparece sobre todo de día. Al atardecer y de noche es más difícil verla."
  },
  {
    id: "tero",
    nombre: "Tero",
    cientifico: "Vanellus chilensis",
    clase: "ave", alimentacion: "omnivoro", actividad: "diurno", conservacion: "LC",
    como: "Es un ave de patas largas y rojizas, con un penacho de plumas negras en la cabeza y el pecho negro. Cuando vuela, se ven en sus alas manchas blancas y negras.",
    donde: "Vive en campos abiertos, praderas, bañados y también en plazas, canchas y canteros con pasto. Se lo puede ver en casi todo el país.",
    come: "Se alimenta sobre todo de insectos, lombrices y otros pequeños animales que encuentra en el suelo. Camina unos pasos, se detiene y picotea.",
    sabias: [
      "Construye su nido en el suelo, donde pone huevos camuflados entre los pastos. Si alguien se acerca, grita muy fuerte para proteger a sus crías.",
      "Tiene unos espolones rojos en las alas, como pequeñas espinas, que usa para defenderse."
    ],
    investigar: "¿Por qué los huevos del tero tienen manchas? ¿Cómo lo ayuda eso?",
    enElJuego: "Aparece de día y casi nunca de noche. Fijate cómo baja la cabeza para picotear."
  },
  {
    id: "zorro",
    nombre: "Zorro de campo",
    cientifico: "Lycalopex gymnocercus",
    clase: "mamifero", alimentacion: "omnivoro", actividad: "crepuscular", conservacion: "prioritaria",
    como: "Tiene el pelaje gris con tonos rojizos, el hocico fino, orejas grandes y una cola larga y tupida con la punta oscura. Es del tamaño de un perro chico.",
    donde: "Vive en pastizales, montes y bordes de cultivos. Descansa en cuevas o entre la vegetación y suele recorrer el campo cuando empieza a oscurecer.",
    come: "Come de todo: pequeños roedores, insectos, huevos y también frutos. Cambia su alimentación según lo que encuentra en cada estación del año.",
    sabias: [
      "Tiene un excelente oído y olfato. Su cola larga lo ayuda a mantener el equilibrio y a comunicarse con otros zorros.",
      "Al comer frutos, ayuda a esparcir las semillas por el campo."
    ],
    investigar: "¿Qué significa que un animal sea crepuscular? ¿En qué momentos del día está activo?",
    enElJuego: "Casi no aparece de día. Buscalo al atardecer, de noche o al amanecer."
  },
  {
    id: "carancho",
    nombre: "Carancho",
    cientifico: "Caracara plancus",
    clase: "ave", alimentacion: "carnivoro", actividad: "diurno", conservacion: "LC",
    como: "Es un ave grande, con un gorro negro, la cara de piel anaranjada sin plumas, el pico curvo y las patas amarillas. Cuando vuela, se ven manchas claras en las puntas de sus alas.",
    donde: "Vive en campos abiertos con algunos árboles. Suele posarse en postes y alambrados para vigilar, y muchas veces camina por el suelo buscando comida.",
    come: "Come pequeños animales, insectos y también animales muertos que encuentra en el campo o al costado de las rutas.",
    sabias: [
      "Construye grandes nidos con ramas, que puede reutilizar durante varios años.",
      "Al comer animales muertos, ayuda a mantener limpio el campo."
    ],
    investigar: "¿Qué otras aves de nuestro país comen animales muertos? Buscá el nombre de una.",
    enElJuego: "Vuela sobre la pradera solamente de día, y nunca hay más de uno a la vez."
  },
  {
    id: "lechuza",
    nombre: "Lechuza de campanario",
    cientifico: "Tyto furcata",
    clase: "ave", alimentacion: "carnivoro", actividad: "nocturno", conservacion: "LC",
    como: "Tiene una cara blanca con forma de corazón, ojos negros y el plumaje color canela con pintitas. Mide unos 35 centímetros de alto.",
    donde: "Vive en el campo y también cerca de las personas: en galpones, campanarios y huecos de árboles. De día descansa escondida en lugares oscuros y tranquilos.",
    come: "Caza ratones y otros pequeños animales durante la noche. Se traga sus presas enteras y después devuelve por la boca unas bolitas con los huesos y pelos que no puede digerir.",
    sabias: [
      "Su cara con forma de corazón ayuda a dirigir los sonidos hacia sus oídos. ¡Puede encontrar una presa solo escuchándola!",
      "Gracias a sus plumas especiales, vuela casi sin hacer ruido."
    ],
    investigar: "¿Por qué la lechuza es una buena amiga de quienes trabajan en el campo?",
    enElJuego: "Sale de noche. A veces se posa en el poste del medio del alambrado y gira la cabeza."
  },
  {
    id: "comadreja",
    nombre: "Comadreja mora",
    cientifico: "Didelphis albiventris",
    clase: "mamifero", alimentacion: "omnivoro", actividad: "nocturno", conservacion: "sin-datos",
    como: "Tiene el pelaje gris, la cara clara, el hocico fino con nariz rosada, orejas oscuras y una cola larga sin pelo. Es más o menos del tamaño de un gato.",
    donde: "Vive en montes, praderas y también cerca de las casas, en el campo y en la ciudad. Es buena trepadora y muchas veces se refugia en árboles o techos.",
    come: "Come de todo: frutas, insectos, huevos y pequeños animales. Busca su comida de noche, guiándose sobre todo por el olfato.",
    sabias: [
      "Es un marsupial: sus crías nacen muy pequeñas y siguen creciendo sujetas a las mamas de su madre.",
      "¡Tiene 50 dientes! Una persona adulta tiene 32.",
      "Su cola prensil la ayuda a sujetarse cuando trepa."
    ],
    investigar: "¿Qué otros animales marsupiales conocés? ¿En qué países viven?",
    enElJuego: "Es nocturna: aparece de noche y al atardecer o amanecer. Casi nunca de día."
  },
  {
    id: "oveja",
    nombre: "Oveja",
    cientifico: "Ovis aries",
    clase: "mamifero", alimentacion: "herbivoro", actividad: "diurno", conservacion: "domestico",
    como: "Su cuerpo está cubierto de lana, que la protege del frío y de la lluvia. Tiene la cara y las patas más claras u oscuras según la raza, y sus crías se llaman corderos.",
    donde: "Vive en los campos, donde las personas la crían para obtener lana, carne y leche. En Uruguay hay muchas ovejas, sobre todo en el norte y el centro del país.",
    come: "Come pasto y otras plantas bajas, que corta muy cerca del suelo. Como la vaca, también rumia.",
    sabias: [
      "Suele vivir en grupos llamados rebaños, donde encuentra compañía y protección.",
      "Una vez al año se le corta la lana (eso se llama esquila) y después le vuelve a crecer."
    ],
    investigar: "¿Qué cosas se pueden fabricar con lana de oveja?",
    enElJuego: "Puede aparecer en cualquier momento del día o de la noche."
  },
  {
    id: "zorrillo",
    nombre: "Zorrillo",
    cientifico: "Conepatus chinga",
    clase: "mamifero", alimentacion: "omnivoro", actividad: "nocturno", conservacion: "sin-datos",
    como: "Tiene el pelaje negro con dos franjas blancas en el lomo y una cola muy esponjosa. Sus patas son cortas y tiene uñas largas para escarbar.",
    donde: "Vive en pastizales y campos abiertos. Durante el día descansa en cuevas, que cava él mismo o que dejaron otros animales.",
    come: "Escarba el suelo con sus uñas y su hocico buscando insectos y larvas, y por eso deja pequeños pozos en el pasto. También come huevos y frutos.",
    sabias: [
      "Cuando se siente amenazado, levanta la cola como advertencia. Si el peligro sigue, lanza un líquido de olor muy intenso.",
      "Ese líquido puede llegar a más de dos metros de distancia."
    ],
    investigar: "¿Por qué crees que el zorrillo tiene colores tan llamativos, blanco y negro?",
    enElJuego: "Sale de noche y al atardecer o amanecer. De día casi nunca."
  },
  {
    id: "nandu",
    nombre: "Ñandú",
    cientifico: "Rhea americana",
    clase: "ave", alimentacion: "omnivoro", actividad: "diurno", conservacion: "LC",
    como: "Es el ave más grande de América. Tiene el cuello largo, las patas fuertes y el plumaje gris parduzco, y puede ser casi tan alto como una persona adulta.",
    donde: "Vive en las praderas y pastizales abiertos, donde puede ver a lo lejos. Suele andar en grupos, a veces junto a vacas o venados.",
    come: "Come plantas, semillas, frutos, insectos y a veces pequeños animales, como lagartijas. También traga piedritas que lo ayudan a triturar la comida.",
    sabias: [
      "Aunque tiene alas, no puede volar. Pero corre muy rápido.",
      "El macho construye el nido, incuba los huevos y cuida a los pichones.",
      "Un huevo de ñandú es tan grande como unos diez huevos de gallina."
    ],
    investigar: "¿Qué otras aves del mundo no pueden volar? Escribí dos.",
    enElJuego: "Aparece de día. Mirá cómo baja el largo cuello para picotear."
  },
  {
    id: "tucutucu",
    nombre: "Tucu-tucu",
    cientifico: "Ctenomys",
    clase: "mamifero", alimentacion: "herbivoro", actividad: "diurno", conservacion: "prioritaria",
    como: "Es un roedor de cuerpo compacto, pelaje pardo, ojos y orejas pequeños y grandes dientes anaranjados. Su cola es corta y sus patas delanteras tienen uñas fuertes.",
    donde: "Pasa gran parte de su vida bajo tierra, en una red de túneles que excava con sus patas delanteras y sus dientes. Prefiere suelos arenosos o blandos, donde es más fácil cavar.",
    come: "Come raíces, tallos y hojas de las plantas que crecen cerca de su madriguera. Muchas veces tira de las plantas desde abajo, sin salir de su túnel.",
    sabias: [
      "Su nombre viene del sonido que hace bajo tierra: «tuc-tuc».",
      "Los montoncitos de tierra que ves en el campo pueden ser la entrada de sus túneles."
    ],
    investigar: "¿Por qué crees que el tucu-tucu tiene los ojos y las orejas tan pequeños?",
    enElJuego: "Vive en la madriguera de la izquierda. Asoma la cabeza, sale unos pasos y vuelve a entrar."
  },
  {
    id: "churrinche",
    nombre: "Churrinche",
    cientifico: "Pyrocephalus rubinus",
    clase: "ave", alimentacion: "insectivoro", actividad: "diurno", conservacion: "LC",
    como: "Es un pájaro pequeño, apenas más chico que un gorrión. El macho tiene la cabeza y el pecho rojo intenso, y el lomo y las alas oscuros.",
    donde: "Vive en campos abiertos con árboles, alambrados y postes, donde se posa a vigilar. Muchas veces se lo ve cerca de arroyos y lagunas.",
    come: "Atrapa insectos en pleno vuelo y vuelve a posarse en el mismo lugar. Desde su percha vigila con atención cada movimiento.",
    sabias: [
      "El macho tiene un plumaje rojo intenso, mientras que la hembra presenta colores mucho más discretos.",
      "Llega a Uruguay en primavera y en otoño viaja hacia el norte, donde hace más calor."
    ],
    investigar: "¿Qué significa que un ave sea migratoria? Buscá otra ave que también migre.",
    enElJuego: "Llega volando de día y se posa en el alambrado. Nunca hay más de uno a la vez."
  },
  {
    id: "caballo",
    nombre: "Caballo",
    cientifico: "Equus caballus",
    clase: "mamifero", alimentacion: "herbivoro", actividad: "diurno", conservacion: "domestico",
    como: "Es un animal esbelto, de cuello largo y patas largas, con crin y cola de pelo largo. Sus patas terminan en un casco duro y sus crías se llaman potrillos.",
    donde: "Vive en los campos junto a las personas, que lo usan para trabajar, pasear y hacer deporte. Necesita espacio para correr y la compañía de otros caballos.",
    come: "Come pasto, heno y granos. A diferencia de la vaca no rumia, pero pasa gran parte del día comiendo de a poco.",
    sabias: [
      "Puede descansar de pie gracias a un mecanismo especial de sus patas.",
      "Es muy sociable: usa las orejas, la cola y los movimientos del cuerpo para comunicarse con otros caballos."
    ],
    investigar: "¿Qué trabajos hacían los caballos en el campo uruguayo en la época de los gauchos?",
    enElJuego: "Puede aparecer en cualquier momento. A veces pasta unos segundos y levanta la cabeza."
  },
  {
    id: "lagarto",
    nombre: "Lagarto overo",
    cientifico: "Salvator merianae",
    clase: "reptil", alimentacion: "omnivoro", actividad: "diurno", conservacion: "LC",
    como: "Es el lagarto más grande de Uruguay: puede medir más de un metro, contando la cola. Su piel tiene escamas oscuras con bandas claras y su cola es larga y fuerte.",
    donde: "Vive en pastizales, montes y zonas con piedras, donde hace cuevas para refugiarse. Es buen nadador y a veces se lo ve cerca de los arroyos.",
    come: "Come de todo: insectos, huevos, frutas y pequeños animales. Encuentra la comida sacando y metiendo la lengua para sentir los olores.",
    sabias: [
      "Tiene una lengua larga y bifurcada que le permite captar sustancias del entorno y reconocer olores.",
      "En invierno, cuando hace frío, se queda en su cueva durante varios meses."
    ],
    investigar: "¿Por qué los reptiles necesitan el calor del sol?",
    enElJuego: "Aparece de día. Le gusta quedarse quieto tomando sol y a veces saca la lengua."
  },
  {
    id: "parejera",
    nombre: "Parejera",
    cientifico: "Philodryas patagoniensis",
    clase: "reptil", alimentacion: "carnivoro", actividad: "diurno", conservacion: "LC",
    como: "Es una culebra delgada y larga, de color pardo verdoso con manchitas oscuras y el vientre claro. Puede medir alrededor de un metro.",
    donde: "Vive en pastizales y campos abiertos, escondida entre los pastos. Está activa durante el día, sobre todo cuando hace calor.",
    come: "Caza lagartijas, ranas, sapos, pequeños roedores y pichones de aves. Se traga sus presas enteras.",
    sabias: [
      "Cuando percibe un peligro, se escapa rápidamente buscando refugio entre la vegetación.",
      "No es peligrosa como la yarará, pero igual es mejor mirarla de lejos y no tocarla."
    ],
    investigar: "¿Qué conviene hacer si encontrás una culebra en el campo? Investigá cómo cuidarte y cómo cuidarla a ella.",
    enElJuego: "Aparece de día y se mueve ondulando entre los pastos. A veces saca la lengua."
  },
  {
    id: "hornero",
    nombre: "Hornero",
    cientifico: "Furnarius rufus",
    clase: "ave", alimentacion: "insectivoro", actividad: "diurno", conservacion: "LC",
    como: "Es un pájaro de color marrón rojizo, con el vientre más claro y el pico fino. Mide unos 20 centímetros y su cola es de color rojizo.",
    donde: "Vive en el campo y en las ciudades. Construye su nido en postes, árboles y hasta en columnas de luz, y vive en pareja todo el año.",
    come: "Camina por el suelo con pasos firmes buscando insectos, lombrices y larvas. A veces da vuelta hojas o terrones para encontrarlos.",
    sabias: [
      "Construye un nido de barro y fibras vegetales que parece un pequeño horno. Adentro tiene una entrada y una cámara protegida.",
      "La pareja de horneros canta a dúo."
    ],
    investigar: "¿Qué materiales usa el hornero para construir su nido? ¿Cómo lo arma y cuánto tiempo tarda?",
    enElJuego: "Aparece de día. A veces camina por el suelo picoteando y otras se posa en el alambrado."
  },
  {
    id: "tijereta",
    nombre: "Tijereta",
    cientifico: "Tyrannus savana",
    clase: "ave", alimentacion: "insectivoro", actividad: "diurno", conservacion: "LC",
    como: "Es un pájaro gris y blanco, con la cabeza negra y una cola larguísima abierta como una tijera. Con la cola, el macho puede medir unos 40 centímetros.",
    donde: "Vive en campos abiertos con árboles y alambrados. Se la ve posada en alambres y ramas secas, desde donde vigila.",
    come: "Atrapa insectos en el aire con vuelos rápidos y acrobáticos. También come algunos frutos pequeños.",
    sabias: [
      "Su nombre se relaciona con las dos plumas muy largas de su cola, que la ayudan a volar. Los machos tienen la cola más larga que las hembras.",
      "Pasa la primavera y el verano en Uruguay, y en otoño viaja hacia el norte."
    ],
    investigar: "Medí con una regla tu mano. La cola de la tijereta macho mide unos 25 cm: ¿cuántas manos tuyas son?",
    enElJuego: "Aparece de día: a veces cruza volando y otras se posa en el alambrado."
  },
  {
    id: "venado",
    nombre: "Venado de campo",
    cientifico: "Ozotoceros bezoarticus",
    clase: "mamifero", alimentacion: "herbivoro", actividad: "diurno", conservacion: "amenazada",
    como: "Es esbelto, de color arena, con patas largas y finas. Los machos tienen astas y la cola es corta, blanca por debajo.",
    donde: "Vive en pastizales abiertos. En Uruguay quedan pocos, sobre todo en Salto y en Rocha, en lugares donde está protegido.",
    come: "Come pastos, hojas, brotes tiernos y flores. Mientras come, levanta la cabeza a cada rato para vigilar.",
    sabias: [
      "Las astas de los machos se desprenden y vuelven a crecer periódicamente.",
      "Es Monumento Natural de Uruguay: una forma de protegerlo por ley.",
      "Los machos tienen un olor muy fuerte que se siente desde lejos."
    ],
    investigar: "¿Qué podemos hacer las personas para que el venado de campo no desaparezca?",
    enElJuego: "Es un visitante raro. Aparece de día, mira alrededor y baja la cabeza para pastar."
  },
  {
    id: "lagartija",
    nombre: "Lagartija verde",
    cientifico: "Teius oculatus",
    clase: "reptil", alimentacion: "insectivoro", actividad: "diurno", conservacion: "LC",
    como: "Es pequeña y alargada, de color verde con rayas y manchitas, y tiene una cola larga y fina. Sus patas son delgadas y le permiten correr muy rápido.",
    donde: "Vive en pastizales, zonas con piedras y suelos arenosos. De noche y en invierno se esconde en cuevas o debajo de las piedras.",
    come: "Come insectos, arañas y otros pequeños bichos. Los busca de día, cuando el sol la calienta.",
    sabias: [
      "Necesita el calor del sol para mantenerse activa. Cuando detecta un peligro, corre rápidamente y se esconde entre los pastos o debajo de las piedras.",
      "Si un enemigo la atrapa de la cola, puede soltarla y escaparse. Después la cola le vuelve a crecer."
    ],
    investigar: "¿En qué se parecen y en qué se diferencian la lagartija verde y el lagarto overo?",
    enElJuego: "Es poco frecuente. A veces va derecho a una piedra a tomar sol."
  },
  {
    id: "gato",
    nombre: "Gato de pajonal",
    cientifico: "Leopardus munoai",
    clase: "mamifero", alimentacion: "carnivoro", actividad: "nocturno", conservacion: "amenazada",
    como: "Es un gato salvaje, apenas un poco más grande que un gato de casa, de pelaje gris con rayas y una cola anillada. Tiene orejas puntiagudas y ojos grandes.",
    donde: "Vive en pastizales altos y pajonales, donde se esconde muy bien. En Uruguay vive en pocos lugares y quedan muy pocos ejemplares.",
    come: "Caza pequeños roedores, aves y otros animales. Se acerca despacio, agachado entre los pastos, y salta sobre su presa.",
    sabias: [
      "Es un animal difícil de observar, ya que suele desplazarse de manera sigilosa y esconderse entre la vegetación.",
      "Aunque se parece a un gato doméstico, es un animal silvestre y no se puede tener como mascota."
    ],
    investigar: "¿Por qué es tan difícil encontrar un gato de pajonal en la naturaleza?",
    enElJuego: "Es muy raro. Aparece de noche y se agacha a acechar entre los pastos."
  },
  {
    id: "aguara",
    nombre: "Aguará guazú",
    cientifico: "Chrysocyon brachyurus",
    clase: "mamifero", alimentacion: "omnivoro", actividad: "crepuscular", conservacion: "amenazada",
    como: "Tiene patas larguísimas y negras, pelaje rojizo, una crin oscura en el cuello y orejas grandes. Es el cánido más grande de América del Sur.",
    donde: "Vive en pastizales altos y humedales. En Uruguay es muy escaso, y cada aguará recorre un territorio muy grande.",
    come: "Come frutos, pequeños roedores, aves e insectos. Con sus grandes orejas escucha a los animales escondidos entre los pastos.",
    sabias: [
      "Sus patas muy largas le permiten ver por encima de los pastos altos y recorrer grandes extensiones de territorio.",
      "Su nombre viene del guaraní y significa «zorro grande», aunque no es un zorro."
    ],
    investigar: "Buscá en un mapa en qué países de América del Sur vive el aguará guazú.",
    enElJuego: "¡Es el visitante más difícil de ver! Aparece al atardecer o de noche."
  },
  {
    id: "laucha",
    nombre: "Laucha de campo",
    cientifico: "Calomys laucha",
    clase: "mamifero", alimentacion: "omnivoro", actividad: "nocturno", conservacion: "sin-datos",
    como: "Es un ratoncito diminuto, de pelaje pardo grisáceo, vientre claro, orejas redondas y cola fina. Pesa apenas unos 15 gramos.",
    donde: "Vive entre los pastos, en cuevas y refugios que construye cerca del suelo. Prefiere los lugares con pasto alto, donde puede esconderse.",
    come: "Come semillas, brotes y pequeños invertebrados. Busca su comida de noche, cuando es más difícil que la vean.",
    sabias: [
      "Construye refugios entre los pastos para esconderse.",
      "Es alimento de muchos animales, como la lechuza y el zorro. Por eso es muy importante en la pradera."
    ],
    investigar: "Dibujá una cadena alimentaria de la pradera en la que aparezca la laucha.",
    enElJuego: "Sale de noche. Corre a esconderse detrás de una piedra o un montículo y asoma la cabeza."
  },
  {
    id: "sapo",
    nombre: "Sapo común",
    cientifico: "Rhinella arenarum",
    clase: "anfibio", alimentacion: "insectivoro", actividad: "nocturno", conservacion: "LC",
    como: "Tiene el cuerpo ancho y la piel seca, con verrugas. Sus ojos son grandes y dorados, y sus patas traseras son cortas, por eso da saltos pequeños.",
    donde: "Suele refugiarse en lugares húmedos y escondidos, y necesita charcos o lagunas para poner sus huevos. De noche se lo ve cerca de las luces, donde hay insectos.",
    come: "Caza insectos, arañas, lombrices y caracoles. Los atrapa con su lengua pegajosa, ¡muy rápido!",
    sabias: [
      "Su piel tiene glándulas que producen sustancias para defenderse. Si tocás un sapo, lavate bien las manos.",
      "Nace en el agua como renacuajo y, cuando crece, sale a vivir a la tierra."
    ],
    investigar: "Dibujá las etapas de la vida de un sapo, desde el huevo hasta el adulto.",
    enElJuego: "Sale de noche y avanza a saltos. A veces se acerca al charco."
  },
  {
    id: "murcielago",
    nombre: "Murciélago escarchado",
    cientifico: "Lasiurus villosissimus",
    clase: "mamifero", alimentacion: "insectivoro", actividad: "nocturno", conservacion: "sin-datos",
    como: "Es pequeño y peludo, de color gris parduzco, con el pelaje suave y espeso. Sus alas son de piel fina estirada entre los dedos.",
    donde: "De día descansa colgado entre las hojas de los árboles, como pinos y eucaliptos. De noche sale a volar sobre los campos, casi siempre solo.",
    come: "Caza polillas, mosquitos y otros insectos que vuelan de noche. Los atrapa en pleno vuelo.",
    sabias: [
      "Utiliza la ecolocalización: emite sonidos y escucha sus ecos para orientarse y detectar pequeños objetos, incluso en la oscuridad.",
      "Se llama «escarchado» porque las puntas de sus pelos son blancas y parece cubierto de escarcha.",
      "Los murciélagos son los únicos mamíferos que pueden volar de verdad."
    ],
    investigar: "¿Por qué los murciélagos ayudan a las personas que tienen huertas y cultivos?",
    enElJuego: "Solo aparece de noche, volando rápido sobre la pradera."
  },
  {
    id: "urutau",
    nombre: "Urutaú",
    cientifico: "Nyctibius griseus",
    clase: "ave", alimentacion: "insectivoro", actividad: "nocturno", conservacion: "LC",
    como: "Es un ave de plumaje gris parduzco que parece corteza, con una cabeza grande y enormes ojos amarillos. Su pico se ve pequeño, pero su boca es muy grande.",
    donde: "Vive en montes y bordes de campo. En Uruguay es muy raro y se ve sobre todo en el norte. Pasa el día quieto sobre ramas o troncos secos.",
    come: "Caza insectos que vuelan de noche, como polillas y escarabajos. Sale volando desde su percha, los atrapa con su gran boca y vuelve a posarse.",
    sabias: [
      "De día se queda quieto en la punta de un tronco o una rama, ¡y parece parte del árbol! Eso se llama camuflaje.",
      "Su canto es tan triste y misterioso que inspiró leyendas guaraníes."
    ],
    investigar: "Buscá la leyenda del urutaú. ¿Qué cuenta?",
    enElJuego: "¡Muy, muy raro! Aparece de noche en la punta del tronco seco, quieto como una rama."
  }
];
