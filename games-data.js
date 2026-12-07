/**
 * Gravity Games - Registro Central de Juegos
 * spanish.gravitygamez.fun
 * Almacén de datos ES6+ en Vanilla JavaScript
 */

const CATEGORY_LABELS_ES = {
  Action: "Acción",
  Arcade: "Arcade",
  Puzzle: "Puzles",
  Skill: "Habilidad",
  Adventure: "Aventura"
};

const GAMES_DATA = [
  {
    slug: "dont-trust-the-floor",
    folder: "Don't-Trust-The-Floor",
    title: "Don't Trust The Floor",
    tagline: "Un engañoso plataformas pixel 2D de 50 niveles donde el suelo te traiciona.",
    category: "Action",
    badge: "Tendencia",
    featured: true,
    trending: true,
    rating: 4.9,
    plays: "142K",
    dailyMission: "Supera 3 cámaras engañosas sin pisar un suelo falso.",
    tags: ["Acción", "Plataformas", "Rage", "Pixel Art", "Gravedad", "Engañoso"],
    description: "Don't Trust The Floor es un engañoso plataformas rage de estética pixel-art minimalista con 50 cámaras de prueba diseñadas a mano donde cada casilla busca tenderte una trampa. Pensado para amantes de los saltos de precisión y el diseño ingenioso de trampas, cada sala parece sencilla a primera vista, hasta que cambia las reglas justo cuando te lanzas a saltar. El suelo desaparece bajo tus botas, las cornisas firmes se derrumban sin aviso, brotan pinchos ocultos en pasillos limpios y hasta la gravedad puede invertirse en pleno salto para lanzarte hacia el techo.\n\nLa progresión a través de los 50 niveles pone a prueba tanto tu memoria como tu capacidad de adaptación. Las primeras salas te enseñan a desconfiar de puentes aparentemente seguros, puntos de control falsos y monedas o huecos demasiado generosos. Las cámaras avanzadas combinan varios peligros a la vez, obligándote a encadenar microsaltos, control aéreo preciso y amagos antes de entrar en la puerta de salida. Como los fallos ocurren rápido, pulsar R en ordenador o tocar el botón de reinicio rápido en móvil te devuelve a la acción al instante sin tiempos de carga.\n\nTanto si buscas hacer speedrun en salas superadas como sobrevivir a tu primer intento a ciegas, la paciencia y la observación son tus mejores armas. Presta atención a sutiles pistas visuales, comprueba el suelo sospechoso pisando solo el borde y avanza únicamente cuando hayas provocado la trampa. Con controles ágiles por teclado (A/D o flechas y W/Arriba/Espacio para saltar) y una cruceta táctil muy precisa en móvil, Don't Trust The Floor funciona fluido en teléfonos, portátiles y Chromebooks sin descargas ni registros.\n\nCreado en HTML5 ligero para abrirse al instante en tu navegador, es ideal tanto para retos rápidos de cinco minutos como para largas sesiones de superación. Activa el modo Cine o Pantalla Completa cuando quieras mayor visibilidad en pasillos estrechos y guarda localmente tu puntuación personal, favoritos y racha diaria en cada partida.",
    controls: {
      movement: "A / D o Flechas Izquierda / Derecha para correr",
      jump: "W, Flecha Arriba o Barra Espaciadora para saltar",
      restart: "R para reinicio rápido",
      mobile: "Cruceta táctil y botón de salto en pantalla"
    },
    paths: {
      game: "Don't-Trust-The-Floor/index.html",
      icon: "Don't-Trust-The-Floor/icon.jpg",
      banner: "Don't-Trust-The-Floor/banner.jpg",
      cover: "Don't-Trust-The-Floor/cover.jpg"
    }
  },
  {
    slug: "neon-wave-legends",
    folder: "Neon-Wave-Legends",
    title: "Neon Wave Legends",
    tagline: "Arcade de onda de precisión con un solo botón en una cibercaverna luminosa.",
    category: "Arcade",
    badge: "POPULAR",
    featured: true,
    trending: true,
    rating: 4.8,
    plays: "98K",
    dailyMission: "Atraviesa 15 corredores láser de neón en una sola carrera sin choques.",
    tags: ["Arcade", "Habilidad", "Un Botón", "Ciberpunk", "Ritmo", "Récord"],
    description: "Neon Wave Legends es un frenético runner arcade de precisión con un solo botón ambientado en una brillante caverna ciberpunk repleta de geometría afilada y muros láser dinámicos. Reducido a una única entrada de altísima respuesta, el juego gira en torno a una trayectoria diagonal milimétrica: mantén pulsado Espacio, clic izquierdo o la pantalla táctil para ascender, y suelta para picar en caída libre. Dominar esa oscilación convierte túneles estrechos en un flujo rítmico cargado de adrenalina.\n\nCada segundo dentro de la caverna exige más reflejos a medida que los pasillos se estrechan, las crestas dentadas se alternan con rapidez y las barreras láser móviles exigen microtoques precisos en lugar de pulsaciones largas. Como la velocidad nunca frena, sobrevivir depende de leer las siluetas de los obstáculos dos o tres compases por delante y centrar tu onda en cuanto se abre un corredor. Un error envía tu nave a estallar en chispas de neón, pero pulsar R o volver a tocar la pantalla te lanza de inmediato a un nuevo intento.\n\nDiseñado para batir récords al instante tanto en escritorio como en navegador móvil, Neon Wave Legends premia el ritmo constante frente al aporreo nervioso. Toques breves y controlados te permiten planear recto junto a techos y suelos estrechos, mientras que soltar con suavidad te lleva limpio por caídas pronunciadas. Ya tengas dos minutos libres o busques una maratón para superar tu marca personal, ofrece precisión HTML5 sin latencia ni descargas.\n\nCambia al modo Cine o Pantalla Completa para ampliar tu visibilidad en túneles láser ajustados y ganar margen de reacción. Sin barreras de registro, con alto contraste neón y rendimiento estable en móviles, tabletas, Chromebooks y portátiles modestos, cada reinicio instantáneo te invita a llegar unos metros más lejos.",
    controls: {
      movement: "Mantén Espacio, Clic Izquierdo o Tacto para subir; suelta para bajar",
      restart: "R para reinicio rápido",
      mobile: "Toca y mantén pulsado en cualquier punto de la pantalla"
    },
    paths: {
      game: "Neon-Wave-Legends/index.html",
      icon: "Neon-Wave-Legends/icon.jpg",
      banner: "Neon-Wave-Legends/banner.jpg",
      cover: "Neon-Wave-Legends/cover.jpg"
    }
  },
  {
    slug: "one-button-hell",
    folder: "One-Button-Hell",
    title: "One Button Hell",
    tagline: "Un brutal plataformas rage de 50 niveles controlado con un único botón.",
    category: "Skill",
    badge: "Extremo",
    featured: true,
    trending: true,
    rating: 4.9,
    plays: "215K",
    dailyMission: "Completa 4 cámaras de un solo botón usando pura sincronización de salto.",
    tags: ["Habilidad", "Acción", "Rage", "Difícil", "Minimalista", "Un Botón"],
    description: "One Button Hell es un brutal plataformas de precisión rage de 50 niveles reducido a una sola mecánica: calcular el instante exacto de tu salto. Con un impulso automático que empuja a tu corredor cuadrado sin descanso hacia la salida, no tienes frenos ni control horizontal para retroceder. Cada sierra giratoria, grupo de pinchos ocultos, puente que se derrumba y hueco estrecho debe superarse usando la barra espaciadora, un clic del ratón o un toque en cualquier parte de la pantalla.\n\nA lo largo de 50 cámaras de dificultad creciente, el juego transforma esa entrada solitaria en una prueba sorprendente de ritmo y percepción espacial. Las primeras fases enseñan saltos simples y dobles limpios, mientras que los niveles avanzados exigen saltos al último píxel del borde, aterrizajes milimétricos entre sierras y toques rápidos consecutivos sobre bloques quebradizos. Como la velocidad es fija, aprender cada sala se convierte en una gratificante secuencia de memoria muscular.\n\nLos reintentos instantáneos mantienen el ritmo vivo: pulsa R o toca la pantalla justo tras caer para reaparecer al principio de la cámara sin tiempos muertos. En los tramos duros, fija la mirada un poco por delante de tu corredor en vez de mirarlo directamente para que tu dedo reaccione antes del peligro. Ajustado para ofrecer respuesta inmediata en teclados, ratones, Android e iOS, One Button Hell demuestra que un solo botón basta para crear un desafío inolvidable.\n\nSu diseño minimalista lo convierte en uno de los juegos difíciles más cómodos para disfrutar con una mano en móvil o en pantalla completa horizontal. Sin instalaciones, cuentas ni descargas pesadas entre tú y las 50 cámaras: solo reflejos puros, geometría nítida y rejugabilidad instantánea en tu navegador.",
    controls: {
      movement: "Avance automático hacia adelante",
      jump: "Espacio, Clic Izquierdo o Toque en pantalla para saltar",
      restart: "R para reiniciar nivel",
      mobile: "Un solo toque en cualquier lugar de la pantalla"
    },
    paths: {
      game: "One-Button-Hell/index.html",
      icon: "One-Button-Hell/icon.jpg",
      banner: "One-Button-Hell/banner.jpg",
      cover: "One-Button-Hell/cover.jpg"
    }
  },
  {
    slug: "prism-rush",
    folder: "Prism-Rush",
    title: "Prism Rush",
    tagline: "Frenético juego 3D en primera persona de reflejos por un túnel caleidoscópico.",
    category: "Action",
    badge: "3D",
    featured: true,
    trending: true,
    rating: 4.7,
    plays: "116K",
    dailyMission: "Sobrevive 60 segundos dentro del túnel hiperespacial acelerado.",
    tags: ["Acción", "3D", "Arcade", "Túnel", "Velocidad", "Pantalla Dividida"],
    description: "Prism Rush te lanza de cabeza a un túnel hiperespacial 3D infinito y caleidoscópico donde sobrevivir depende de rotar en milésimas de segundo y mantener la calma. Construido en fluido WebGL, el corredor gira entre paletas de neón cambiantes mientras pilares cinéticos, compuertas rotatorias y huecos repentinos se acercan a toda velocidad. En lugar de moverte a izquierda o derecha sobre un plano fijo, haces girar todo el cilindro a tu alrededor para alinear carriles libres antes del impacto.\n\nEn solitario puedes encadenar largas rachas combinando rotaciones suaves con impulsos y saltos oportunos usando W, Flecha Arriba o Espacio. Conforme pasan los segundos, aumenta la densidad de obstáculos y los cambios cromáticos se intensifican, premiando una visión periférica serena frente a giros precipitados. Además del modo infinito individual, Prism Rush incluye pantalla dividida local para 2 jugadores en un solo teclado: el J1 gira con A, D y W mientras el J2 pilota con Flechas Izquierda, Derecha y Arriba.\n\nEn móvil y tableta puedes deslizar suavemente o inclinar el dispositivo para girar el eje del túnel a 60 fotogramas por segundo directo en el navegador. Para lograr las mejores marcas, alinea tu cámara ligeramente por delante de los grupos de pilares y reserva los saltos para anillos bajos inevitables. Sin instalaciones y con renderizado WebGL inmediato, está hecho tanto para partidas rápidas de reflejos como para piques locales.\n\nAl ampliar al modo Cine o Pantalla Completa se multiplica la inmersión en primera persona manteniendo gestos táctiles limpios y sin estorbos. Tanto si buscas completar los 60 segundos del desafío diario como retar a un amigo lado a lado en el mismo teclado, Prism Rush te da velocidad 3D pura sin esperas.",
    controls: {
      movement: "A / D o Flechas Izquierda / Derecha para rotar el túnel",
      boost: "W, Flecha Arriba o Espacio para impulso / salto",
      twoPlayer: "J1: A/D/W | J2: Flechas Izq/Der/Arriba",
      mobile: "Inclina el dispositivo o desliza a izquierda/derecha"
    },
    paths: {
      game: "Prism-Rush/index.html",
      icon: "Prism-Rush/icon.jpg",
      banner: "Prism-Rush/banner.jpg",
      cover: "Prism-Rush/cover.jpg"
    }
  },
  {
    slug: "stealth-ninja",
    folder: "Stealth-Ninja",
    title: "Stealth Ninja",
    tagline: "Infiltración táctica ciberpunk vista desde arriba con shurikens y pasos sombra.",
    category: "Action",
    badge: "Táctico",
    featured: false,
    trending: true,
    rating: 4.8,
    plays: "87K",
    dailyMission: "Infíltrate en una fortaleza de neón y logra 3 derribos silenciosos.",
    tags: ["Acción", "Habilidad", "Sigilo", "Ninja", "Vista Cenital", "Ciberpunk"],
    description: "Stealth Ninja es un juego táctico de ciberinfiltración desde vista cenital donde la paciencia, la lectura de sombras y las esquivas precisas sustituyen al combate directo. Deslizándote por complejos de seguridad iluminados con neón, guías a un ciberasesino silencioso entre conos de visión móviles, centinelas armados y barreras láser temporizadas. Entrar en la línea de visión de un guardia o rozar un haz activa una respuesta letal, premiando a quienes estudian las patrullas antes de actuar.\n\nTu arsenal combina disciplina cuerpo a cuerpo con gran movilidad. Muévete con fluidez usando W, A, S, D en PC o el joystick virtual en móvil, y activa un veloz Paso Sombra con Espacio o Shift para atravesar pasillos láser o acortar distancia antes de que un guardia se gire. Acércate por la espalda o el flanco para ejecutar eliminaciones silenciosas con Clic Izquierdo, o apunta shurikens a distancia con E o Clic Derecho para neutralizar amenazas lejanas.\n\nLos infiltrados expertos reservan los impulsos para cruces arriesgados y utilizan muros y columnas para romper líneas de visión. Si un plan falla, pulsar R reinicia la fase al instante para pulir tu ruta en segundos. Con botones táctiles específicos para Impulso y Lanzamiento junto a un control preciso con ratón y teclado, Stealth Ninja ofrece acción táctica directa en el navegador sin descargas ni cuentas.\n\nCada misión equilibra planificación sigilosa y ejecución veloz, fomentando rutas creativas conforme los complejos se vuelven más densos. Tanto si persigues partidas fantasma sin disparar como limpiezas rápidas con shurikens, activa Pantalla Completa y juega fluido en ordenadores, Chromebooks y móviles.",
    controls: {
      movement: "W, A, S, D para moverte",
      dash: "Espacio o Shift para Paso Sombra (impulso)",
      attack: "Clic Izquierdo para eliminar / E o Clic Derecho para shuriken",
      restart: "R para reinicio rápido",
      mobile: "Joystick virtual con botones táctiles de Impulso y Shuriken"
    },
    paths: {
      game: "Stealth-Ninja/index.html",
      icon: "Stealth-Ninja/icon.jpg",
      banner: "Stealth-Ninja/banner.jpg",
      cover: "Stealth-Ninja/cover.jpg"
    }
  },
  {
    slug: "stickman-bullet-warriors",
    folder: "stickman-bullet-warriors",
    title: "Stickman Bullet Warriors",
    tagline: "Frenético shooter puzle 2D de rebotes con físicas ragdoll explosivas.",
    category: "Action",
    badge: "Popular",
    featured: false,
    trending: true,
    rating: 4.8,
    plays: "178K",
    dailyMission: "Supera 3 cámaras de rebotes usando tiros con banda o barriles.",
    tags: ["Acción", "Puzle", "Shooter", "Física", "Ragdoll", "Stickman"],
    description: "Stickman Bullet Warriors combina disparos puzle de rebotes tácticos con caos ragdoll 2D explosivo a lo largo de 25 cámaras físicas artesanales. Armado con munición limitada en cada nivel, no puedes disparar a lo loco por un pasillo: cada bala es un rompecabezas de geometría. Con la guía láser de trayectoria, calcula ángulos de rebote contra vigas de acero, cajas de madera y muros inclinados para alcanzar a stickmans enemigos ocultos tras coberturas.\n\nCada nivel introduce elementos interactivos que transforman la buena puntería en espectaculares reacciones en cadena. Dispara a barriles rojos explosivos para derribar varios objetivos de golpe, corta cuerdas superiores para dejar caer yunques de hierro y haz rebotar una sola bala por conductos en zig-zag para barrer toda una sala con un único disparo. Ver volar a los enemigos derrotados con física ragdoll exagerada hace que cada carambola sea muy gratificante.\n\nSi te quedas sin balas o fallas un rebote complejo, pulsar R reinicia la cámara en el acto para corregir el ángulo un solo grado. Apunta con el ratón y dispara con Clic Izquierdo en PC, o toca, arrastra la línea láser y suelta en móvil. Para lograr las máximas estrellas, analiza toda la sala antes del primer tiro: busca barriles encadenados y rebotes dobles antes de gastar tiros directos.\n\nComo no hay relojes injustos metiendo prisa, Stickman Bullet Warriors funciona igual de bien para pensar con calma como para experimentar tiros imposibles. Activa Pantalla Completa para ver mejor las líneas láser en rebotes múltiples y juega al instante en HTML5 sin descargas ni registros.",
    controls: {
      aim: "Cursor del ratón para apuntar trayectoria",
      shoot: "Clic Izquierdo para disparar bala con rebote",
      restart: "R para reiniciar cámara",
      mobile: "Toca, arrastra la guía de tiro y suelta para disparar"
    },
    paths: {
      game: "stickman-bullet-warriors/index.html",
      icon: "stickman-bullet-warriors/icon.jpg",
      banner: "stickman-bullet-warriors/banner.jpg",
      cover: "stickman-bullet-warriors/cover.jpg"
    }
  },
  {
    slug: "vector-flip",
    folder: "vector-flip",
    title: "Vector Flip",
    tagline: "Plataformas runner de gravedad multieje a gran velocidad por 12 sectores.",
    category: "Arcade",
    badge: "Speedrun",
    featured: false,
    trending: false,
    rating: 4.7,
    plays: "65K",
    dailyMission: "Completa 2 sectores historia y recoge un orbe secreto en la pista superior.",
    tags: ["Arcade", "Acción", "Gravedad", "Runner", "Multijugador", "Ciencia Ficción"],
    description: "Vector Flip es un veloz runner de plataformas con gravedad multieje repartido en 12 sectores historia de ciencia ficción, una pista infinita de supervivencia y multijugador local competitivo de 1 a 4 jugadores. En vez de saltar obstáculos de forma tradicional, inviertes la gravedad en plena carrera para cambiar al instante entre suelo y techo mientras esquivas compuertas láser, sierras giratorias y barreras bajas a toda velocidad.\n\nA medida que avanzas en la campaña, rotaciones dinámicas de cámara inclinan y voltean pasillos enteros, retando a tu cerebro a adaptarse de golpe a perspectivas laterales o invertidas. Los coleccionistas pueden buscar 7 orbes secretos escondidos en arriesgadas rutas superiores, mientras que el modo infinito permite batir marcas de distancia con patrones cada vez más intensos. Además, hasta cuatro amigos pueden compartir un teclado en carreras locales.\n\nLos controles son nítidos en cualquier dispositivo: pulsa Espacio, Flecha Arriba o Clic Izquierdo para invertir la gravedad, Flecha Abajo o S para deslizarte bajo barreras, o toca la mitad superior e inferior de la pantalla móvil. Para superar sectores con limpieza, invierte la gravedad un poco antes de llegar a pilares altos y así caer con margen antes de la siguiente barrera baja. Vector Flip carga al instante en HTML5 sin instalaciones.\n\nCon reinicios ultrarrápidos con la tecla R, contraste vectorial brillante y modos tanto en solitario como competitivos en el mismo teclado, ofrece gran rejugabilidad en teléfonos, portátiles y Chromebooks. Abre Cine o Pantalla Completa para ampliar el campo de visión al buscar los siete orbes secretos.",
    controls: {
      flip: "Espacio, Flecha Arriba o Clic Izquierdo para invertir gravedad",
      slide: "Flecha Abajo o S para deslizarte bajo barreras",
      restart: "R para reinicio rápido",
      mobile: "Toca la mitad superior para invertir y la inferior para deslizarte"
    },
    paths: {
      game: "vector-flip/index.html",
      icon: "vector-flip/icon.jpg",
      banner: "vector-flip/banner.jpg",
      cover: "vector-flip/cover.jpg"
    }
  },
  {
    slug: "swingline",
    folder: "swingline",
    title: "Swingline",
    tagline: "Ágil plataformas de péndulo en 50 niveles con física de gancho.",
    category: "Arcade",
    badge: "Física",
    featured: false,
    trending: true,
    rating: 4.8,
    plays: "92K",
    dailyMission: "Encadena 5 sueltas en el punto óptimo sin tocar ningún suelo láser.",
    tags: ["Arcade", "Habilidad", "Gancho", "Física", "Stickman", "Plataformas"],
    description: "Swingline es un ágil plataformas físico de 50 niveles centrado por completo en el impulso pendular y la suelta limpia del gancho. Controlando a un veloz stickman suspendido sobre mortales suelos láser y fosos de pinchos, te enganchas a anclajes superiores manteniendo pulsado Espacio, Clic Izquierdo o tocando la pantalla. Una vez sujeto, la gravedad te balancea por un arco circular: soltar en el momento justo te lanza volando sobre amplios abismos conservando toda tu velocidad.\n\nDurante sus 50 fases progresivas, Swingline amplía su patio de física con anclajes más separados, peligros móviles, estrechas ventanas láser y estrellas adicionales ubicadas en arcos superiores arriesgados. Reunir estrellas desbloquea nuevos aspectos para tu stickman mientras perfeccionas trayectorias más rápidas y tensas. A diferencia de los plataformas rígidos, Swingline premia el ritmo continuo: enganchar pronto evita botes torpes y soltar justo tras el punto más bajo maximiza el alcance horizontal.\n\nSi un lanzamiento sale desviado o rozas una barrera láser, pulsar R en escritorio o reiniciar en móvil te devuelve al punto de salida al momento. Quienes empiezan deberían practicar enganches cortos y rítmicos en vez de quedarse colgados pasado el ápice, lo que balancea hacia atrás y mata la inercia. Totalmente jugable con un dedo en móvil o un botón de ratón en PC, brinda pura física de gancho HTML5 en tu navegador.\n\nCada fase dura apenas unos segundos en cuanto pillas el compás del balanceo, convirtiéndolo en un favorito tanto para pausas rápidas como para completar las 50 pantallas con todas las estrellas. Cambia a pantalla completa horizontal en móvil para ver con antelación los próximos puntos de anclaje, sin descargas ni registros.",
    controls: {
      grapple: "Mantén Espacio, Clic Izquierdo o Tacto para engancharte",
      release: "Suelta para salir propulsado conservando el impulso",
      restart: "R para reiniciar nivel",
      mobile: "Mantén pulsado para usar el gancho y suelta para volar"
    },
    paths: {
      game: "swingline/index.html",
      icon: "swingline/icon.jpg",
      banner: "swingline/banner.jpg",
      cover: "swingline/cover.jpg"
    }
  },
  {
    slug: "terravox-3d-sandbox",
    folder: "terravox-3d-sandbox",
    title: "TerraVox 3D Sandbox",
    tagline: "Sandbox vóxel 3D en WebGL con terreno procedural y construcción creativa.",
    category: "Arcade",
    badge: "WebGL 3D",
    featured: false,
    trending: false,
    rating: 4.6,
    plays: "74K",
    dailyMission: "Construye un puesto elevado o puente usando 3 tipos distintos de bloques.",
    tags: ["Arcade", "3D", "Sandbox", "Vóxel", "Construcción", "Exploración"],
    description: "TerraVox 3D Sandbox es un ligero motor sandbox vóxel en WebGL totalmente procedural que pone la minería de bloques y la construcción creativa en 3D directamente en una pestaña del navegador. Al aterrizar en un terreno ondulado con colinas, árboles e iluminación ambiental dinámica, TerraVox te deja explorar libremente, excavar túneles en piedra y tierra o levantar torres, puentes y fortalezas bloque a bloque sin descargas ni lanzadores externos.\n\nAlternar entre exploración y vuelo creativo resulta natural. Haz clic en el lienzo para bloquear el ratón en escritorio, camina con W, A, S, D, pulsa dos veces Espacio para elevarte en modo vuelo y cambia entre 9 texturas distintas con las teclas numéricas del 1 al 9. Con Clic Izquierdo picas bloques del terreno y con Clic Derecho colocas el bloque elegido sobre cualquier cara adyacente para levantar muros, escaleras y plataformas aéreas con rapidez.\n\nEn pantallas táctiles cuentas con dos joysticks virtuales fluidos para caminar y girar la cámara junto a botones dedicados de Picar y Construir. Ya sea probando pixel art volumétrico, levantando un refugio en la ladera para el reto diario o acercando la construcción 3D en un Chromebook sin instalar programas pesados, TerraVox 3D Sandbox rinde suave en Chrome, Safari y Edge.\n\nActiva Pantalla Completa o modo Cine para disfrutar vistas panorámicas de valles, riscos y monumentos vóxel propios. Con inicio instantáneo en navegador, iluminación direccional limpia y controles adaptados tanto a teclado/ratón como a móvil, convierte cualquier equipo en un estudio portátil de construcción por bloques.",
    controls: {
      movement: "W, A, S, D para caminar | Espacio para saltar (doble toque para volar)",
      look: "Ratón para mirar alrededor (clic en pantalla para bloquear puntero)",
      mine: "Clic Izquierdo para picar bloque",
      build: "Clic Derecho para colocar bloque seleccionado",
      hotbar: "Teclas 1-9 para elegir tipo de bloque",
      mobile: "Joysticks virtuales de cámara y paso con botones de picar y construir"
    },
    paths: {
      game: "terravox-3d-sandbox/index.html",
      icon: "terravox-3d-sandbox/icon.jpg",
      banner: "terravox-3d-sandbox/banner.jpg",
      cover: "terravox-3d-sandbox/cover.jpg"
    }
  },
  {
    slug: "the-fake-exit",
    folder: "the-fake-exit",
    title: "The Fake Exit",
    tagline: "Un plataformas puzle rage de 40 niveles donde las salidas mienten y la gravedad engaña.",
    category: "Action",
    badge: "Puzle",
    featured: false,
    trending: true,
    rating: 4.9,
    plays: "155K",
    dailyMission: "Burla 3 puertas señuelo y descubre la cámara de salida real.",
    tags: ["Acción", "Plataformas", "Puzle", "Rage", "Ingenio", "Troll"],
    description: "The Fake Exit es un plataformas puzle psicológico de estilo rage con 40 niveles donde la puerta brillante al final del pasillo casi nunca es tu amiga. Combinando un control 2D preciso con ingeniosos acertijos del entorno, cada cámara te invita a caminar hacia una salida tentadora... solo para activar puertas falsas, pinchos que caen del techo, cornisas invisibles o giros bruscos de gravedad que vuelven en tu contra la costumbre de cualquier jugador.\n\nLo que distingue a The Fake Exit del simple ensayo y error es que toda sala esconde una solución lógica y resoluble. Algunas fases exigen pulsar interruptores fuera de orden, pegarse a muros falsos para hallar pasadizos ocultos, interpretar pistas del fondo al revés o ignorar la salida obvia para localizar el portal real en un rincón insospechado. A lo largo de las 40 habitaciones, los retos evolucionan de bromas visuales simpáticas a rompecabezas de varios pasos.\n\nEn escritorio corres con A/D o Flechas Izquierda/Derecha, saltas con W, Flecha Arriba o Espacio y reinicias al instante con R; en móvil dispones de cruceta táctil y botón de salto muy cómodos. Cuando una sala parezca imposible, detente cinco segundos antes de pulsar nada e inspecciona cada esquina, techo y cartel: la escapatoria auténtica siempre está a la vista si sabes mirar.\n\nCada truco descubierto regala un gran momento de satisfacción que hace a The Fake Exit adictivo en solitario y divertidísimo para jugar por turnos con amigos. Gracias a sus reinicios en milisegundos, nunca pierdes el ritmo al experimentar: ábrelo directo en HTML5 sin descargas, anuncios en mitad del nivel ni registros.",
    controls: {
      movement: "A / D o Flechas Izquierda / Derecha para moverte",
      jump: "W, Flecha Arriba o Barra Espaciadora para saltar",
      restart: "R para reinicio rápido",
      mobile: "Cruceta táctil y botón de salto"
    },
    paths: {
      game: "the-fake-exit/index.html",
      icon: "the-fake-exit/icon.jpg",
      banner: "the-fake-exit/banner.jpg",
      cover: "the-fake-exit/cover.jpg"
    }
  },
  {
    slug: "threshold-shift",
    folder: "threshold-shift",
    title: "Threshold // Shift",
    tagline: "Juego psicológico en primera persona de corredores liminales e ilusiones ópticas.",
    category: "Skill",
    badge: "Atmósfera",
    featured: false,
    trending: false,
    rating: 4.8,
    plays: "52K",
    dailyMission: "Cambia frecuencias armónicas para superar 3 ilusiones de pasillos liminales.",
    tags: ["Habilidad", "3D", "Atmosférico", "Liminal", "Psicológico", "Primera Persona"],
    description: "Threshold // Shift es un juego en primera persona desarrollado en Three.js de pasillos liminales psicológicos e ilusiones arquitectónicas acompañado de inquietantes paisajes sonoros generativos en Web Audio. Al adentrarte en corredores minimalistas y surrealistas que tuercen la geometría espacial normal, debes recorrer galerías cambiantes, interpretar portales de perspectiva forzada y escapar de un vacío que avanza detrás de ti.\n\nA diferencia de los juegos de reflejos convencionales basados solo en saltar, Threshold // Shift integra la percepción directamente en el movimiento. Con W, A, S, D para caminar, Shift para esprintar y el ratón o controles táctiles para orientar la vista, pulsas E o Clic Izquierdo para cambiar tu frecuencia armónica, alterando al instante qué barreras arquitectónicas se solidifican o se vuelven atravesables. Leer las juntas de los muros, gradientes de luz y tonos sonoros es clave para cruzar corredores imposibles.\n\nCada secuencia prioriza la atmósfera y la concentración sin interfaces sobrecargadas. Si una pared cambiante te corta el paso o el vacío te alcanza, pulsar R reinicia la secuencia al momento para afinar tu carrera y tus cambios de fase. Recomendado con sonido activado o auriculares, demuestra cómo la geometría WebGL y el audio procedural crean auténtica tensión indie sin descargas.\n\nAbre el visor en modo Cine o Pantalla Completa en PC o móvil para sumergirte en la arquitectura liminal sin distracciones periféricas. Quienes disfrutan de ilusiones espaciales, puzles de perspectiva y exploración ágil en primera persona encontrarán cada tramo absorbente en cualquier navegador moderno.",
    controls: {
      movement: "W, A, S, D para moverte | Shift para esprintar",
      look: "Cursor del ratón para orientar la perspectiva",
      interact: "E o Clic Izquierdo para cambiar frecuencia",
      restart: "R para reiniciar secuencia",
      mobile: "Controles táctiles en pantalla para avanzar y mirar"
    },
    paths: {
      game: "threshold-shift/index.html",
      icon: "threshold-shift/icon.jpg",
      banner: "threshold-shift/banner.jpg",
      cover: "threshold-shift/cover.jpg"
    }
  },
  {
    slug: "trust-issues",
    folder: "trust-issues",
    title: "Trust Issues",
    tagline: "Un plataformas troll minimalista donde absolutamente nada es lo que parece.",
    category: "Action",
    badge: "Trampas",
    featured: false,
    trending: true,
    rating: 4.9,
    plays: "189K",
    dailyMission: "Provoca pinchos descendentes y supera 3 salas troll con temple frío.",
    tags: ["Acción", "Plataformas", "Rage", "Troll", "Retro", "Ensayo y Error"],
    description: "Trust Issues es un plataformas troll de estilo retro minimalista diseñado para castigar el piloto automático y premiar la desconfianza inteligente. Cada casilla limpia es sospechosa, las flechas amables apuntan directo a fosos de pinchos y tu memoria muscular habitual se convierte en tu peor enemiga. Construido alrededor de intensas salas de ensayo y error, disfruta subvirtiendo expectativas con techos que caen, zonas de impulso inverso, apoyos que colapsan, muros invisibles y cambios repentinos de gravedad.\n\nSin embargo, bajo las bromas despiadadas se esconde un diseño de niveles justo y determinista. Las trampas se activan siempre en coordenadas exactas: una vez descubres el truco de una sala —ya sea provocar pinchos desde el borde, dar un paso atrás tras cruzar un sensor o saltar antes sobre un hueco falso—, puedes repetirlo con limpieza en cada intento. Los reinicios instantáneos con R o toque eliminan esperas entre fallos.\n\nMuévete con precisión usando Flechas o W, A, S, D, salta con Flecha Arriba, W o Espacio, o juega en móvil con la cruceta táctil responsiva. Los veteranos del género recomiendan tantear los bloques nuevos paso a paso antes de lanzarse en carrera, vigilar los bordes del techo y desconfiar siempre de cualquier atajo demasiado generoso. Funciona fluido en cualquier navegador HTML5.\n\nTanto si te gusta hacer speedrun en salas memorizadas, contar cuántos intentos necesitas para superar el reto o poner a prueba tu intuición a ciegas, Trust Issues ofrece personalidad retro afilada con carga inmediata y cero registros.",
    controls: {
      movement: "Flechas o W, A, S, D para desplazarte",
      jump: "Flecha Arriba, W o Barra Espaciadora para saltar",
      restart: "R para reinicio rápido",
      mobile: "Panel táctil de control de alta respuesta"
    },
    paths: {
      game: "trust-issues/index.html",
      icon: "trust-issues/icon.jpg",
      banner: "trust-issues/banner.jpg",
      cover: "trust-issues/cover.jpg"
    }
  },
  {
    slug: "savannah-sovereign",
    folder: "Savannah-Sovereign",
    title: "Savannah Sovereign",
    tagline: "Simulador 3D low-poly de vida de león con caza dinámica y crecimiento de manada.",
    category: "Adventure",
    badge: "Simulación",
    featured: false,
    trending: true,
    rating: 4.7,
    plays: "112K",
    dailyMission: "Acecha una manada en la llanura y completa 2 cacerías exitosas.",
    tags: ["Aventura", "3D", "Simulación", "Animal", "Supervivencia", "Mundo Abierto"],
    description: "Savannah Sovereign es un envolvente simulador 3D low-poly de la vida de un león que te permite recorrer, cazar y defender territorio por una vibrante sabana africana directamente desde el navegador. Poniéndote en la piel de un joven soberano que merodea llanuras soleadas, abrevaderos, acacias y peñascos rocosos, vives un ecosistema 3D abierto con transiciones de día y noche, clima cambiante y manadas que reaccionan con naturalidad sobre el terreno.\n\nSobrevivir exige paciencia y buena gestión de resistencia antes que persecuciones ciegas. Camina y acecha en silencio entre la hierba alta con W, A, S, D, mantén Shift para lanzar una carrera veloz al acortar distancias, gira la cámara 3D con el ratón para localizar presas rezagadas y ataca con Espacio o Clic Izquierdo para abalanzarte en el momento decisivo. Cada cacería exitosa repone tu energía y fortalece a tu manada frente a depredadores rivales.\n\nEn teléfonos y tabletas cuentas con doble joystick analógico virtual en pantalla junto a botones de Esprintar y Abalanzarse muy cómodos. Para cazar mejor, acércate desde lomas o zonas cubiertas, estudia el rumbo de la manada antes de gastar resistencia y lanza el ataque final cuando una presa quede aislada. Desarrollado en WebGL ligero, carga rápido sin descargas ni cuentas.\n\nActiva Cine o Pantalla Completa para disfrutar vistas doradas al atardecer mientras cruzan tormentas y las manadas se dispersan por las praderas. Una rara aventura de supervivencia salvaje en 3D lista al instante en escritorio, Chromebook o móvil.",
    controls: {
      movement: "W, A, S, D para caminar y acechar",
      sprint: "Mantén Shift para esprintar",
      pounce: "Espacio o Clic Izquierdo para abalanzarte / atacar",
      camera: "Ratón para rotar la cámara 3D",
      mobile: "Controles táctiles duales con botones de esprintar y atacar"
    },
    paths: {
      game: "Savannah-Sovereign/index.html",
      icon: "Savannah-Sovereign/icon.jpg",
      banner: "Savannah-Sovereign/banner.jpg",
      cover: "Savannah-Sovereign/cover.jpg"
    }
  },
  {
    slug: "reality-changes",
    folder: "Reality-Changes",
    title: "Reality Changes",
    tagline: "Un plataformas pixel 2D en un mundo inestable donde la gravedad cambia sin parar.",
    category: "Action",
    badge: "Glitch",
    featured: false,
    trending: false,
    rating: 4.7,
    plays: "61K",
    dailyMission: "Usa pulsos de realidad para superar 3 fases con física glitch.",
    tags: ["Acción", "Plataformas", "Gravedad", "Glitch", "Puzle", "Pixel Art"],
    description: "Reality Changes es un plataformas pixel 2D ambientado dentro de una simulación inestable cuyas leyes físicas se descomponen en tiempo real. Mientras corres y saltas por cámaras de estética glitch minimalista, las plataformas sólidas parpadean hasta desvanecerse, los campos gravitatorios se invierten sin aviso y hasta el portal de destino se teletransporta por anomalías temporales justo cuando vas a cruzarlo.\n\nPara sobrevivir en este mundo cambiante no basta con reaccionar: manipulas el entorno activamente mediante el pulso de realidad. Junto a un movimiento horizontal preciso (A/D o Flechas Izq/Der) y saltos ágiles (W, Flecha Arriba o Espacio), pulsar Flecha Abajo o S dispara un pulso de realidad que estabiliza o cambia de fase elementos alterados de la sala. Saber cuándo pulsar en el aire o desde suelo firme transforma salas caóticas en rutas ingeniosas.\n\nEn teléfonos y tabletas, los botones direccionales virtuales y de pulso mantienen la precisión al milímetro, mientras que en ordenador puedes pulsar R para reiniciar al instante tras cualquier fallo. Si un salto parece imposible o el portal desaparece ante ti, prueba lanzar un pulso justo antes de saltar y fíjate en los contornos parpadeantes y pistas del espacio. Mezcla plataformas clásico con puzles mentales sin descargas.\n\nCada cámara premia la experimentación tranquila, el control del salto y la memoria espacial para darle un giro fresco a la manipulación gravitatoria. Abre el modo Cine o Pantalla Completa para distinguir mejor las líneas glitch y juega fluido en Chrome, Safari, Edge o Chromebook sin cuenta.",
    controls: {
      movement: "A / D o Flechas Izquierda / Derecha para moverte",
      jump: "W, Flecha Arriba o Barra Espaciadora para saltar",
      flip: "Flecha Abajo o S para lanzar pulso de realidad",
      restart: "R para reiniciar nivel",
      mobile: "Botones direccionales virtuales en pantalla"
    },
    paths: {
      game: "Reality-Changes/index.html",
      icon: "Reality-Changes/icon.jpg",
      banner: "Reality-Changes/banner.jpg",
      cover: "Reality-Changes/cover.jpg"
    }
  },
  {
    slug: "obsidian-chess",
    folder: "Obsidian-Chess",
    title: "Obsidian Chess",
    tagline: "Ajedrez HTML5 con reglas FIDE oficiales, IA Alfa-Beta y audio procedural.",
    category: "Puzzle",
    badge: "Estrategia",
    featured: false,
    trending: false,
    rating: 4.9,
    plays: "135K",
    dailyMission: "Enrócate pronto y gana una partida FIDE completa contra la IA Alfa-Beta.",
    tags: ["Puzle", "Estrategia", "Ajedrez", "Tablero", "IA", "Reglas FIDE"],
    description: "Obsidian Chess ofrece un tablero de ajedrez HTML5 elegante y libre de distracciones programado con las reglas oficiales completas de la FIDE y una IA determinista de búsqueda Alfa-Beta directo en tu navegador. Ya sea repasando finales durante una pausa o probando aperturas contra niveles de cálculo más profundos, su estética oscura obsidiana mantiene tu concentración en la coordinación de piezas, seguridad del rey y dominio del centro sin anuncios molestos.\n\nTodas las normas clásicas se aplican con rigor: enroque corto y largo, captura al paso, coronación de peón (incluyendo subpromoción), detección de jaque mate, ahogado y regla de los cincuenta movimientos, además de resaltado claro de casillas legales. Haz clic en una pieza o arrástrala suavemente, sigue cada jugada en el historial de notación algebraica y usa Deshacer o Pista en la barra lateral para estudiar variantes tácticas.\n\nLas señales sonoras sintetizadas en Web Audio hacen que cada jaque y captura resulten táctiles tanto en escritorio como en móvil. En teléfono basta tocar una pieza para iluminar sus destinos válidos y tocar la casilla elegida para jugar cómodo con una mano. Quienes empiezan pueden practicar sacar caballos y alfiles y enrocar antes de la jugada diez, mientras que jugadores de club pueden subir la profundidad de la IA sin registros.\n\nAl ejecutarse íntegramente en local sin colas de emparejamiento, muros de pago ni relojes agresivos que fuercen errores, Obsidian Chess es ideal tanto para estudio táctico tranquilo como para partidas diarias en portátiles, Chromebooks, tabletas y móviles.",
    controls: {
      interact: "Clic en pieza para ver casillas legales y clic en destino",
      drag: "Arrastra y suelta piezas directamente en el tablero",
      undo: "Botones Deshacer y Pista en el panel lateral",
      mobile: "Toca una pieza para ver jugadas y toca el destino"
    },
    paths: {
      game: "Obsidian-Chess/index.html",
      icon: "Obsidian-Chess/icon.jpg",
      banner: "Obsidian-Chess/banner.jpg",
      cover: "Obsidian-Chess/cover.jpg"
    }
  },
  {
    slug: "connect-four",
    folder: "Connect-Four",
    title: "Connect Four",
    tagline: "Conecta 4 animado con física, IA Alfa-Beta y modo local para 2 jugadores.",
    category: "Puzzle",
    badge: "Clásico",
    featured: false,
    trending: false,
    rating: 4.8,
    plays: "103K",
    dailyMission: "Domina la columna central y logra una doble amenaza contra la IA.",
    tags: ["Puzle", "Estrategia", "Tablero", "Clásico", "2 Jugadores", "Casual"],
    description: "Connect Four lleva el atemporal duelo estratégico vertical a tu navegador con caídas de fichas animadas por física, una inteligente IA minimax Alfa-Beta y modo local instantáneo para 2 jugadores en el mismo dispositivo. En cada turno, los participantes sueltan fichas rojas o amarillas en un tablero de 7 columnas y 6 filas buscando alinear cuatro iguales en horizontal, vertical o diagonal mientras bloquean las amenazas rivales.\n\nAunque las reglas se aprenden en cinco segundos, vencer a la IA exige verdadera visión táctica. En lugar de tirar fichas al azar por los bordes, los jugadores fuertes luchan de inmediato por la columna central —clave en la mayoría de líneas ganadoras— y construyen dobles amenazas simultáneas (trampas en 7) donde el rival solo puede tapar un hueco por turno. Controlar la paridad de filas pares e impares también decide los finales ajustados.\n\nJugar resulta comodísimo en cualquier pantalla: haz clic o toca cualquier columna en PC o móvil para soltar tu ficha con suavidad, alterna en cualquier momento entre 1J contra IA y 2J local (Pasa y Juega), y pulsa Nueva Partida para revanchas inmediatas. Sin descargas, con física nítida y excelente claridad visual, está listo para entrenar la mente o retar a alguien donde sea.\n\nGuárdalo en tu estantería de favoritos para duelos rápidos de dos jugadores en un mismo móvil, tableta o portátil, o pon a prueba tus aperturas centrales y trampas dobles partida tras partida contra la IA táctica sin cuentas ni esperas.",
    controls: {
      drop: "Haz clic o toca cualquier columna para soltar ficha",
      mode: "Alterna entre 1J (vs IA) y 2J (Local Pasa y Juega)",
      restart: "Botón Nueva Partida en la barra superior",
      mobile: "Toca directamente la columna deseada"
    },
    paths: {
      game: "Connect-Four/index.html",
      icon: "Connect-Four/icon.jpg",
      banner: "Connect-Four/banner.jpg",
      cover: "Connect-Four/cover.jpg"
    }
  },
  {
    slug: "neon-grid-tic-tac-toe",
    folder: "Neon-Grid-Tic-Tac-Toe",
    title: "Neon Grid Tic-Tac-Toe",
    tagline: "Tres en raya ciberpunk de neón con IA Minimax invencible y Modo Infinito.",
    category: "Puzzle",
    badge: "Arcade",
    featured: false,
    trending: false,
    rating: 4.6,
    plays: "82K",
    dailyMission: "Gana una partida en Modo Infinito de 3 fichas sin caer en horquillas.",
    tags: ["Puzle", "Casual", "Neón", "Minimax", "Modo Infinito", "Retro"],
    description: "Neon Grid Tic-Tac-Toe reinventa el clásico duelo estratégico de 3x3 con estética ciberpunk luminosa, tres niveles de dificultad de IA incluido un motor Minimax invencible, partidas locales para 2 jugadores y el ingenioso Modo Infinito de 3 fichas que elimina para siempre los empates aburridos. Elige cualquier casilla vacía con un clic o toque y supera a tu rival en rondas ágiles directo en el navegador.\n\nEn el modo estándar 3x3 puedes calentar en Fácil, medir tu visión en Medio o intentar resistir ante Minimax Invencible, un algoritmo óptimo que te obliga a controlar centro y esquinas para sostener las tablas. Si buscas juegos mentales de mayor tensión, activa el Modo Infinito de 3 fichas: cada jugador solo conserva tres marcas activas a la vez. Al colocar la cuarta ficha desaparece automáticamente tu marca más antigua, manteniendo el tablero en movimiento constante.\n\nComo cada ronda dura menos de un minuto y funciona con un solo toque en móviles o clics en portátil, resulta ideal para duelos rápidos entre amigos o calentamientos breves de lógica. En Modo Infinito conviene asegurar pronto el centro o esquinas opuestas sin descuidar qué ficha tuya está a punto de desvanecerse.\n\nSin descargas, con cambio instantáneo de dificultad y modo, y con brillantes efectos neón, siempre está listo para una partida rápida en escritorio, Chromebook o teléfono sin necesidad de registro.",
    controls: {
      place: "Haz clic o toca cualquier casilla neón vacía",
      difficulty: "Elige entre Fácil, Medio y Minimax Invencible",
      mode: "Alterna entre modo Estándar 3x3 o Infinito 3 fichas",
      mobile: "Toca directamente la casilla"
    },
    paths: {
      game: "Neon-Grid-Tic-Tac-Toe/index.html",
      icon: "Neon-Grid-Tic-Tac-Toe/icon.jpg",
      banner: "Neon-Grid-Tic-Tac-Toe/banner.jpg",
      cover: "Neon-Grid-Tic-Tac-Toe/cover.jpg"
    }
  },
  {
    slug: "8-ball-pool",
    folder: "8-ball-pool",
    title: "8 Ball Pool",
    tagline: "Física de billar 2D por subpasos con efecto en la blanca, reglas WPA e IA.",
    category: "Skill",
    badge: "Billar",
    featured: false,
    trending: true,
    rating: 4.8,
    plays: "164K",
    dailyMission: "Emboca todas tus bolas y mete la bola 8 limpiamente contra la IA Pro.",
    tags: ["Habilidad", "Arcade", "Física", "Casual", "Clásico", "IA"],
    description: "8 Ball Pool lleva el auténtico billar americano directo a tu navegador mediante un motor de física rígida 2D por subpasos, control de efecto en la bola blanca y reglas oficiales WPA de Bola 8. Ejecuta un saque limpio sobre el tapete, elige lisas o rayadas con la mesa abierta y prepara carambolas, cortes finos y defensas precisas con ayuda de la guía visual de tiro.\n\nA diferencia de los clones arcade simplificados, cada choque responde al giro de la bola, la restitución de las bandas y la fuerza del taco. Toca o arrastra el selector de Efecto para aplicar corrido superior, retroceso seco o efecto lateral que coloque la blanca en la posición perfecta para tu siguiente bola. Antes de tirar puedes cambiar entre IA Club e IA Torneo Pro o escoger tapete Verde, Pizarra o Azul Real.\n\nEl manejo es natural tanto con ratón como en pantalla táctil: desliza por la mesa para apuntar el taco, tira suavemente del medidor de potencia hacia atrás y suelta para golpear, o activa Aim Boost en cortes largos complicados. La síntesis acústica Web Audio reproduce golpes secos de madera, botes en banda y caídas en tronera sin descargas externas.\n\nTanto si entrenas colocación de la blanca en descansos de cinco minutos como si buscas partidas completas sin fallo ante la IA, 8 Ball Pool rinde suave en móviles, portátiles y Chromebooks. Abre Cine o Pantalla Completa para ver cada ángulo de tronera con máxima nitidez y cero registros.",
    controls: {
      aim: "Mueve el puntero o desliza por la mesa para apuntar",
      shoot: "Desliza la barra de potencia o arrastra el taco atrás y suelta",
      spin: "Usa el panel de Efecto para corrido, retroceso o efecto lateral",
      mobile: "Toca y arrastra para apuntar; desliza el medidor de fuerza para tirar"
    },
    paths: {
      game: "8-ball-pool/index.html",
      icon: "8-ball-pool/icon.jpg",
      banner: "8-ball-pool/cover.jpg",
      cover: "8-ball-pool/banner.jpg"
    }
  },
  {
    slug: "2048-neon-arcade",
    folder: "2048-neon-arcade",
    title: "2048 Neon Arcade",
    tagline: "Elegante puzle numérico deslizante 4x4 ciberpunk con Deshacer y Modo Infinito.",
    category: "Puzzle",
    badge: "Clásico",
    featured: false,
    trending: false,
    rating: 4.8,
    plays: "148K",
    dailyMission: "Alcanza una ficha de 512 o más manteniendo tu mayor número en una esquina.",
    tags: ["Puzle", "Casual", "Neón", "Clásico", "Lógica", "Récord"],
    description: "2048 Neon Arcade perfecciona el icónico rompecabezas deslizante 4x4 con brillantes fichas ciberpunk, transiciones CSS fluidas, registro local de récords y cargas tácticas de Deshacer. Junta potencias iguales —2, 4, 8, 16, hasta alcanzar 2048 y más allá— administrando bien los huecos para que una aparición inesperada no bloquee tu tablero.\n\nCada deslizamiento o pulsación mueve todo el tablero en una dirección y fusiona parejas iguales en su valor doble mientras aparece un nuevo 2 o 4 en una casilla libre. Llegar a 2048 no termina la partida: pulsa Seguir jugando para pasar al Modo Infinito y perseguir 4096, 8192 y récords monumentales. Además, cada partida ofrece 3 cargas tácticas de Deshacer (tecla Z o botón Deshacer) para corregir movimientos forzados.\n\nEn escritorio desliza con Flechas o W, A, S, D y pulsa Z cuando necesites retroceder un turno. En teléfonos y tabletas, gestos rápidos en cualquier dirección facilitan jugar con una sola mano. Los expertos en 2048 recomiendan anclar la ficha mayor en una esquina fija y ordenar cadenas decrecientes por un borde para desencadenar cascadas limpias.\n\nSin descargas, con reinicios instantáneos y alto contraste neón, 2048 Neon Arcade es perfecto para calentar la mente entre clases o maratones de puntuación en cualquier portátil, Chromebook o móvil sin iniciar sesión.",
    controls: {
      move: "Flechas o W, A, S, D para deslizar fichas",
      undo: "Z o botón Deshacer para retroceder (hasta 3 por partida)",
      mobile: "Desliza Arriba, Abajo, Izquierda o Derecha en el tablero"
    },
    paths: {
      game: "2048-neon-arcade/index.html",
      icon: "2048-neon-arcade/icon.jpg",
      banner: "2048-neon-arcade/cover.jpg",
      cover: "2048-neon-arcade/banner.jpg"
    }
  },
  {
    slug: "carrom-club",
    folder: "carrom-club",
    title: "Carrom Club",
    tagline: "Clásico juego de mesa 2D de fichas con Reina Roja, IA y 1v1 en un dispositivo.",
    category: "Puzzle",
    badge: "Tablero",
    featured: false,
    trending: true,
    rating: 4.8,
    plays: "129K",
    dailyMission: "Emboca y cubre la Reina Roja de 30 puntos en una partida de Carrom.",
    tags: ["Puzle", "Tablero", "Física", "2 Jugadores", "Multijugador", "Clásico"],
    description: "Carrom Club lleva el popular juego de mesa asiático de golpeo y troneras a tu navegador con nítida física rígida 2D de discos, cálida acústica de madera, rivales de IA inteligentes y modo local 1 contra 1. Siguiendo las reglas clásicas por color, el Jugador 1 busca embocar las 9 fichas blancas mientras el Jugador 2 o la IA persigue las negras en las cuatro esquinas, mientras ambos compiten por la codiciada Reina Roja de 30 puntos.\n\nCada tiro empieza en tu línea de base: desliza la barra posicionadora o toca la línea para hallar ángulos limpios y luego arrastra hacia atrás desde el striker para ajustar dirección y potencia antes de soltar. Meter una de tus fichas te concede turno extra para encadenar rachas en una sola visita. Si embocas la Reina Roja de 30 puntos, asegúrate de cubrirla metiendo una ficha propia en el mismo tiro o en el inmediato siguiente, o volverá al centro.\n\nLa precisión cuenta tanto como la fuerza. Colar por error el pesado striker en una tronera comete falta, finaliza tu turno y devuelve una de tus fichas embocadas al centro, así que calcula bien los rebotes cerca de las esquinas. Alterna sin esfuerzo entre Solo vs IA y 1v1 Pasa y Juega para compartir móvil, tableta o portátil con un amigo.\n\nCon carga inmediata, sonido de madera al chocar discos y apuntado táctil muy natural, Carrom Club ofrece diversión de sobremesa en cualquier parte sin instalaciones ni cuentas.",
    controls: {
      position: "Desliza la barra inferior o toca la línea base para situar el striker",
      shoot: "Arrastra hacia atrás desde el striker para apuntar y dar potencia; suelta",
      mode: "Alterna entre Solo vs IA y 1v1 Pasa y Juega",
      mobile: "Mueve el deslizador para alinear, arrastra atrás y suelta para lanzar"
    },
    paths: {
      game: "carrom-club/index.html",
      icon: "carrom-club/icon.jpg",
      banner: "carrom-club/cover.jpg",
      cover: "carrom-club/banner.jpg"
    }
  },
  {
    slug: "fruit-merger",
    folder: "fruit-merger",
    title: "Fruit Merger",
    tagline: "Suelta, apila y fusiona 11 niveles de frutas brillantes en un frasco neón.",
    category: "Puzzle",
    badge: "Fusión",
    featured: false,
    trending: true,
    rating: 4.9,
    plays: "172K",
    dailyMission: "Encadena un combo múltiple y fusiona dos sandías en una Supernova.",
    tags: ["Puzle", "Casual", "Física", "Arcade", "Récord", "Neón"],
    description: "Fruit Merger es un adictivo puzle físico estilo Suika ambientado en un brillante frasco de cristal neón oscuro donde 11 frutas lucientes evolucionan desde diminutas cerezas hasta enormes sandías. Apunta la columna de caída sobre el recipiente, suelta cada fruta con limpieza sobre la pila y observa cómo las iguales chocan, estallan en destellos neón y se fusionan en el siguiente nivel de la cadena evolutiva.\n\nOrdenar bien el espacio marca la diferencia cuando el frasco sube de nivel. En lugar de dejar caer piezas al azar en el centro, los jugadores expertos agrupan las frutas grandes en un lateral y mantienen cerezas, fresas y uvas donde puedan desencadenar fusiones en cadena al rodar. Llega al nivel 11 y junta dos sandías completas para detonar una espectacular Supernova de +1000 puntos que libera gran volumen.\n\nCuando la gravedad llena el frasco cerca de la línea roja superior, dos ayudas integradas —Agitar Frasco y Estallar Pequeñas— te rescatan reacomodando huecos o eliminando piezas diminutas bloqueadas. Juega cómodo con ratón y clic, A/D o Flechas más Espacio en PC, o tocando y deslizando sobre el frasco en móviles y tabletas.\n\nCon inicio instantáneo sin descargas, física fluida a 60 fps y combos altamente adictivos, Fruit Merger es perfecto tanto para pausas breves como para largas rachas de puntuación máxima.",
    controls: {
      aim: "Mueve el ratón, desliza el dedo o pulsa A / D / Flechas Izq/Der",
      drop: "Clic Izquierdo, suelta el toque o pulsa Espacio / Flecha Abajo",
      powerups: "Pulsa Agitar Frasco o Estallar 1-2 para rescates de emergencia",
      mobile: "Desliza sobre el frasco para alinear y suelta para dejar caer"
    },
    paths: {
      game: "fruit-merger/index.html",
      icon: "fruit-merger/icon.jpg",
      banner: "fruit-merger/cover.jpg",
      cover: "fruit-merger/banner.jpg"
    }
  },
  {
    slug: "hexorb-arcade",
    folder: "hexorb-arcade",
    title: "HexOrb Arcade",
    tagline: "Disparador de burbujas hexagonal neón con láser de rebote y 24 fases puzle.",
    category: "Arcade",
    badge: "24 Niveles",
    featured: false,
    trending: false,
    rating: 4.7,
    plays: "94K",
    dailyMission: "Provoca una avalancha cortando el techo y carga un Orbe de Racha.",
    tags: ["Arcade", "Puzle", "Neón", "Física", "Shooter", "Récord"],
    description: "HexOrb Arcade eleva el clásico disparador de burbujas hexagonal gracias a su puntería láser de rebotes milimétrica, estética ciberneón, cestas inferiores multiplicadoras y dos modos completos: Arcade Infinito y 24 Fases Puzle artesanales. Calcula tiros con banda contra las paredes laterales de neón para conectar tres o más orbes luminosos y ver caer racimos sueltos directo a las cajas de bonificación.\n\nCada disparo consecutivo que limpia orbes carga tu medidor de racha 0/5; al llenarlo desbloqueas potentes Orbes de Racha capaces de atravesar barreras densas o liberar Núcleos Estrella atrapados en fases puzle ajustadas. Además puedes intercambiar el orbe cargado con el siguiente en cola en cualquier instante pulsando Espacio, Clic Derecho o el botón Cambiar Orbe.\n\nEn Arcade Infinito, las filas descienden sin tregua para poner a prueba tu velocidad y puntería con banda; en Fases Puzle, cada tiro cuenta mientras despejas formaciones fijas o rescatas Núcleos Estrella con munición limitada. Apunta con ratón o deslizando en móvil, rebota limpio en las paredes con la guía punteada y dispara.\n\nCambia a Cine o Pantalla Completa en PC o teléfono para lograr ángulos amplios en todas las filas hexagonales y disfruta efectos Web Audio nítidos sin descargas ni registros.",
    controls: {
      aim: "Mueve el ratón o desliza el dedo para apuntar la mira de rebote",
      shoot: "Haz clic o levanta el dedo para lanzar el orbe",
      swap: "Espacio, Clic Derecho o botón Cambiar para alternar el orbe siguiente",
      mobile: "Toca y arrastra para apuntar; suelta para disparar"
    },
    paths: {
      game: "hexorb-arcade/index.html",
      icon: "hexorb-arcade/icon.jpg",
      banner: "hexorb-arcade/cover.jpg",
      cover: "hexorb-arcade/banner.jpg"
    }
  },
  {
    slug: "ludo",
    folder: "ludo",
    title: "Ludo Arcade",
    tagline: "Clásico parchís estratégico de 2 a 4 jugadores con dado 3D y bots inteligentes.",
    category: "Puzzle",
    badge: "4 Jugadores",
    featured: false,
    trending: false,
    rating: 4.7,
    plays: "136K",
    dailyMission: "Lleva tus 4 fichas a la meta capturando al menos una ficha rival en el circuito.",
    tags: ["Puzle", "Tablero", "Estrategia", "Multijugador", "2 Jugadores", "Clásico"],
    description: "Ludo Arcade traslada el atemporal juego familiar de circuito y cruces a tu navegador con animaciones táctiles de dado 3D, de 2 a 4 puestos configurables, bots inteligentes y efectos sonoros sintetizados. Antes de tirar, configura cualquier puesto como Jugador Humano o Bot IA inteligente, permitiéndote retar a rivales automáticos o pasar el mismo móvil o portátil entre amigos.\n\nSaca un 6 para desplegar una ficha de tu casa al circuito principal, gana tiradas extra con 6 o capturas y lleva tus cuatro fichas en sentido horario hasta tu pasillo final seguro antes que nadie. Las casillas de estrella protegen tus piezas frente a ataques, mientras que caer sobre una ficha rival expuesta la devuelve a su base y te impulsa con un turno adicional.\n\nCada partida equilibra riesgo y táctica gracias a los controles de Nueva Tirada Suerte y Pasar cuando la recta final aprieta. En vez de avanzar a ciegas con una sola ficha dejando tres atrapadas en casa, los mejores jugadores reparten dos o tres piezas entre casillas seguras para tener siempre jugadas productivas y emboscadas listas.\n\nLa selección responsiva por clic o toque ilumina automáticamente todas las fichas legales para que cada ronda sea ágil y clara en teléfonos, tabletas, Chromebooks y ordenadores sin descargas ni cuentas.",
    controls: {
      roll: "Haz clic o toca el dado 3D (o pulsa Espacio) para tirar",
      move: "Haz clic o toca cualquier ficha iluminada para avanzar",
      setup: "Configura 2, 3 o 4 jugadores entre Humanos o Bots IA",
      mobile: "Toca el dado para tirar y toca la ficha brillante para moverla"
    },
    paths: {
      game: "ludo/index.html",
      icon: "ludo/icon.jpg",
      banner: "ludo/cover.jpg",
      cover: "ludo/banner.jpg"
    }
  },
  {
    slug: "water-color-sort",
    folder: "Water-Color-Sort",
    title: "Water Color Sort",
    tagline: "Relajante rompecabezas de clasificar líquidos con Deshacer y tubo extra.",
    category: "Puzzle",
    badge: "Lógica",
    featured: false,
    trending: false,
    rating: 4.7,
    plays: "118K",
    dailyMission: "Resuelve 3 niveles seguidos de clasificación de colores sin quedarte sin huecos.",
    tags: ["Puzle", "Casual", "Estrategia", "Minimalista", "Lógica", "Relajante"],
    description: "Water Color Sort es un relajante y nítido puzle lógico donde tu objetivo es ordenar tubos de ensayo mezclados hasta que cada frasco contenga un único color puro. Toca un tubo para levantar su capa superior y toca otro para verter: los líquidos del mismo tono se combinan suavemente siempre que el tubo destino tenga espacio disponible.\n\nLo que empieza como un calentamiento sencillo de dos colores pronto exige planificación espacial conforme aumentan los pigmentos y capas de cuatro niveles. Como solo puedes verter sobre un color idéntico o en un frasco vacío, llenar tubos vacíos sin pensar puede dejar colores enterrados al fondo. Piensa dos o tres movimientos por delante, conserva un tubo tampón vacío siempre que puedas y agrupa tonos visibles primero.\n\nSi un camino se bloquea, cada pantalla incluye hasta 5 pasos de Deshacer, un botón instantáneo de Reiniciar para repetir el mismo tablero desde cero y una ayuda de Tubo Extra cuando necesites un recipiente auxiliar de emergencia. Las animaciones suaves y el sonido relajante del agua (con botón de silencio) lo hacen perfecto para desconectar.\n\nPensado de forma nativa para jugar con un solo toque en móviles verticales, tabletas o ratón en escritorio, Water Color Sort arranca en HTML5 al instante sin cronómetros ni descargas.",
    controls: {
      pour: "Haz clic o toca el tubo origen y luego el destino para verter",
      undo: "Usa Deshacer (hasta 5) o Tubo Extra (+1 frasco) en la barra",
      restart: "Toca Reiniciar cuando quieras repetir el nivel actual",
      mobile: "Selección y vertido de tubos con un solo toque"
    },
    paths: {
      game: "Water-Color-Sort/index.html",
      icon: "Water-Color-Sort/icon.jpg",
      banner: "Water-Color-Sort/banner.jpg",
      cover: "Water-Color-Sort/cover.jpg"
    }
  },
  {
    slug: "terrashift-io",
    folder: "terrashift.io",
    title: "TerraShift.io",
    tagline: "Veloz arena neón de conquista territorial con bucles de relleno y cortes de estela.",
    category: "Arcade",
    badge: "Arena",
    featured: false,
    trending: true,
    rating: 4.8,
    plays: "141K",
    dailyMission: "Supera el 25% de territorio en la cuadrícula y corta 3 estelas rivales.",
    tags: ["Arcade", "Acción", "Neón", "Runner", "Récord", "Territorio"],
    description: "TerraShift.io te sumerge en una brillante cuadrícula neón de conquista donde la ambición y el cálculo chocan en batallas territoriales en tiempo real. Partiendo de un pequeño bastión propio, sales al espacio libre dejando una estela luminosa expuesta tras tu nave: vuelve a cerrar el bucle dentro de tu zona para desencadenar un relleno instantáneo que absorbe todo el área encerrada.\n\nCada salida fuera de casa conlleva alta tensión. Mientras tu estela sigue abierta, cualquier piloto rival que la cruce te elimina al instante, aunque tú dispones exactamente de la misma arma letal contra todo oponente en pista. Vigila la clasificación en vivo y tu porcentaje de territorio, corta las estelas largas de rivales codiciosos y consolida bucles medianos seguros en vez de arriesgar recorridos enormes con peligro cerca.\n\nAntes de salir, personaliza tu nombre de piloto y aspectos neón desbloqueables, y maneja con soltura usando W, A, S, D o Flechas en escritorio, o deslizando suavemente por cualquier zona táctil en móvil. Pulsar P pausa la acción cuando necesites un respiro y el audio sintetizado realza cada captura y eliminación.\n\nActiva Pantalla Completa para disfrutar visión periférica total del mapa sin que nadie sorprenda tu cola expuesta y compite al instante a 60 fps en HTML5 sin descargas ni registros.",
    controls: {
      move: "W, A, S, D o Flechas para girar por la cuadrícula",
      pause: "P para pausar o reanudar la partida",
      mobile: "Arrastra o desliza en cualquier zona para dirigir la nave"
    },
    paths: {
      game: "terrashift.io/index.html",
      icon: "terrashift.io/icon.jpg",
      banner: "terrashift.io/cover.jpg",
      cover: "terrashift.io/banner.jpg"
    }
  },
  {
    slug: "neon-dojo-slicer",
    folder: "neon-dojo-slicer",
    title: "Neon Dojo Slicer",
    tagline: "Veloz corte de fruta con espada neón: modos Clásico, Zen y Arcade más hojas desbloqueables.",
    category: "Action",
    badge: "Combo",
    featured: false,
    trending: true,
    rating: 4.8,
    plays: "152K",
    dailyMission: "Encadena un corte combo de 4+ frutas y desbloquea un nuevo estilo de hoja.",
    tags: ["Acción", "Habilidad", "Arcade", "Neón", "Récord", "Reflejos"],
    description: "Neon Dojo Slicer lleva el corte cibernético de fruta a tu navegador con física de deslizamiento sedosa, bonificaciones por combos múltiples, plátanos potenciadores y estilos de hoja neón desbloqueables. Arrastra el cursor o desliza el dedo por arcos de frutas luminosas en el aire para partirlas por la mitad e intenta cortar 3 o más objetivos de un solo trazo continuo para activar multiplicadores.\n\nTres modos de dojo distintos se adaptan al ritmo que busques. El modo Clásico te da 3 vidas donde cada fruta caída cuesta un corazón y una sola bomba termina la partida al instante. El modo Zen elimina bombas y fallos durante 90 segundos de flujo rítmico puro. Y el modo Arcade desata 60 segundos de caos acelerado con plátanos de Congelación, Frenesí y Puntuación 2X donde las bombas restan 10 puntos sin detener el reloj.\n\nA medida que suben tu total de frutas cortadas y tus marcas personales, desbloqueas nuevos trazos visuales —de Lima Neón a Violeta Ciber y Llama Carmesí— que puedes probar incluso sobre el menú del dojo antes de empezar. Los silbidos de katana y destellos sintetizados vuelven táctil cada racha.\n\nAdaptado de forma natural tanto para trazos fluidos con el dedo en móviles como para arrastres rápidos de ratón en escritorio o Chromebook, carga en segundos sin descargas.",
    controls: {
      slice: "Haz clic y arrastra el ratón sobre la fruta en el aire",
      combos: "Corta 3 o más frutas en un solo trazo para ganar combos extra",
      pause: "Botón Pausa o Espacio para pausar la partida",
      mobile: "Desliza el dedo con rapidez por la pantalla para cortar y encadenar combos"
    },
    paths: {
      game: "neon-dojo-slicer/index.html",
      icon: "neon-dojo-slicer/icon.jpg",
      banner: "neon-dojo-slicer/cover.jpg",
      cover: "neon-dojo-slicer/banner.jpg"
    }
  }
];

const GENRE_METADATA = [
  {
    slug: "action",
    name: "Acción",
    headline: "Juegos Gratis de Acción y Plataformas Rage en Navegador",
    seoTitle: "Juegos de Acción Gratis en Navegador — Jugar Ya | Gravity Games",
    metaDescription: "Juega gratis en línea a 8 juegos HTML5 de acción y plataformas rage con controles táctiles al instante, corte de fruta, disparos físicos y cero descargas en Gravity Games.",
    intro: "Pon a prueba tus reflejos en plataformas rage engañosos, corte cibernético de fruta, misiones de sigilo, túneles 3D vertiginosos y disparos con física de rebotes sin latencia.",
    ogImage: "Don't-Trust-The-Floor/cover.jpg",
    faqs: [
      {
        q: "¿Puedo jugar a estos juegos de acción en el teléfono móvil?",
        a: "Sí. Todos los juegos de acción en Gravity Games incluyen controles táctiles responsivos o crucetas en pantalla junto al modo de pantalla completa."
      },
      {
        q: "¿Necesito crear una cuenta o descargar archivos para guardar mi progreso?",
        a: "No hace falta registro ni descargas. Tus favoritos, racha diaria y valoraciones personales permanecen guardados localmente en tu navegador."
      },
      {
        q: "¿Qué juegos de acción ofrecen reinicio rápido para speedruns?",
        a: "Plataformas como Don't Trust The Floor, The Fake Exit, Trust Issues y Reality Changes ofrecen reinicio instantáneo con una sola tecla o toque."
      }
    ]
  },
  {
    slug: "arcade",
    name: "Arcade",
    headline: "Juegos Gratis Arcade, de Física y Sandbox 3D en Navegador",
    seoTitle: "Juegos Arcade Gratis en Navegador — 3D y Física | Gravity Games",
    metaDescription: "Disfruta gratis de ágiles juegos arcade HTML5, arenas territoriales, disparadores hexagonales, mundos vóxel 3D WebGL, carreras gravitatorias y retos de gancho físico.",
    intro: "Persigue récords en cavernas de ondas neón, cuadrículas territoriales, arenas de burbujas hexagonales, carreras de gravedad multieje y mundos vóxel 3D procedurales.",
    ogImage: "Neon-Wave-Legends/cover.jpg",
    faqs: [
      {
        q: "¿Los juegos arcade 3D funcionan sin instalar complementos?",
        a: "Sí. TerraVox 3D Sandbox y todos los títulos WebGL se ejecutan de forma nativa dentro de navegadores modernos mediante HTML5 y WebGL."
      },
      {
        q: "¿Qué juegos arcade van mejor para partidas rápidas de 2 minutos?",
        a: "Neon Wave Legends y Swingline cargan en menos de dos segundos y te sumergen al momento en carreras ágiles de un botón o soltar y volar."
      },
      {
        q: "¿Se pueden jugar en pantalla completa desde iOS y Android?",
        a: "Sí. Pulsa Pantalla Completa en cualquier visor para expandir la partida de borde a borde con un control rápido para salir."
      }
    ]
  },
  {
    slug: "puzzle",
    name: "Puzles",
    headline: "Juegos Gratis de Puzles, Ajedrez y Estrategia de Tablero",
    seoTitle: "Juegos de Puzles y Ajedrez Gratis en Navegador | Gravity Games",
    metaDescription: "Juega gratis en línea a puzles, tableros y fusión en HTML5 como 2048 Neon, Fruit Merger, Carrom Club, Ludo, Water Color Sort, Ajedrez FIDE y Conecta 4.",
    intro: "Afina tu visión táctica en ajedrez FIDE, Carrom, parchís Ludo, 2048, Fruit Merger, clasificación de agua y Conecta 4 con IA inteligente y modos locales.",
    ogImage: "Obsidian-Chess/cover.jpg",
    faqs: [
      {
        q: "¿Obsidian Chess sigue las reglas oficiales de la FIDE?",
        a: "Sí. Obsidian Chess implementa enroques, captura al paso, coronación de peones, resaltado de casillas legales, notación de jugadas y un oponente IA Alfa-Beta."
      },
      {
        q: "¿Pueden jugar dos personas a Conecta 4 o Tres en Raya en un mismo aparato?",
        a: "Sí. Tanto Connect Four como Neon Grid Tic-Tac-Toe incluyen modo local Pasa y Juega para 2 jugadores además de distintos niveles de IA."
      },
      {
        q: "¿Qué hace especial al Modo Infinito de 3 fichas en Tres en Raya?",
        a: "Cada jugador solo puede mantener tres marcas activas a la vez, de modo que al colocar la cuarta desaparece la más antigua y se acaban los empates."
      }
    ]
  },
  {
    slug: "skill",
    name: "Habilidad",
    headline: "Juegos Gratis de Habilidad y Precisión de Un Botón",
    seoTitle: "Juegos de Habilidad y Precisión Gratis | Gravity Games",
    metaDescription: "Domina la física de taco en 8 Ball Pool, plataformas milimétricos de un solo botón e ilusiones psicológicas 3D gratis en móvil y PC.",
    intro: "Diseñados para medir reflejos puros, control del efecto y percepción espacial, estos retos premian la ejecución limpia desde el primer toque.",
    ogImage: "One-Button-Hell/cover.jpg",
    faqs: [
      {
        q: "¿Cómo funcionan los juegos de un solo botón en pantallas táctiles?",
        a: "En One Button Hell el avance es automático, así que tocar en cualquier punto de la pantalla ejecuta el salto con latencia mínima."
      },
      {
        q: "¿Qué es Threshold // Shift?",
        a: "Es un runner liminal en primera persona creado con Three.js que combina ilusiones de perspectiva, cambios de frecuencia armónica y audio procedural."
      },
      {
        q: "¿Cómo se ordenan los juegos por Mejor Valorados?",
        a: "Mejor Valorados prioriza los títulos con mayor puntuación comunitaria e integra cualquier nota personal de 1 a 5 estrellas que hayas guardado."
      }
    ]
  },
  {
    slug: "adventure",
    name: "Aventura",
    headline: "Juegos Gratis de Aventura y Simulación 3D en Navegador",
    seoTitle: "Juegos de Aventura y Simulación 3D Gratis | Gravity Games",
    metaDescription: "Explora supervivencia salvaje en 3D estilizado y aventuras abiertas de navegador con clima dinámico, caza y cero descargas en Gravity Games.",
    intro: "Adéntrate en entornos 3D abiertos con ciclos de día y noche, defensa de territorio y fauna reactiva directamente en tu navegador web.",
    ogImage: "Savannah-Sovereign/cover.jpg",
    faqs: [
      {
        q: "¿Qué puedes hacer en Savannah Sovereign?",
        a: "Acechas manadas en una sabana low-poly abierta, gestionas tu resistencia durante cacerías, defiendes territorio y haces crecer tu manada entre cambios climáticos."
      },
      {
        q: "¿Savannah Sovereign funciona en pantallas táctiles?",
        a: "Sí. Al jugar desde móvil o tableta aparecen automáticamente joysticks analógicos duales con botones de esprintar y abalanzarse."
      },
      {
        q: "¿Hay más juegos 3D de exploración en Gravity Games?",
        a: "Sí. También puedes excavar mundos vóxel en TerraVox 3D Sandbox o recorrer corredores surrealistas en Threshold // Shift."
      }
    ]
  }
];

const TAG_METADATA = [
  {
    slug: "platformer",
    name: "Plataformas",
    matchTags: ["Plataformas", "Platformer"],
    headline: "Juegos Gratis de Plataformas en Navegador — Jugar Al Instante",
    seoTitle: "Juegos de Plataformas Gratis en Navegador | Gravity Games",
    metaDescription: "Juega gratis en línea a 5 juegos de plataformas HTML5 con suelos que colapsan, balanceo con gancho, puertas falsas y mundos glitch sin descargas.",
    intro: "Salta entre trampas engañosas, arenas pendulares con gancho y cámaras pixel multieje pensadas para teclado y pantalla táctil.",
    ogImage: "Don't-Trust-The-Floor/cover.jpg",
    faqs: [
      {
        q: "¿Se pueden jugar los plataformas de Gravity Games en el móvil?",
        a: "Sí. Cada juego de plataformas incluye controles táctiles en pantalla o mecánicas de un solo toque junto a modo pantalla completa."
      },
      {
        q: "¿Cuál es el mejor plataformas para empezar?",
        a: "Swingline resulta muy accesible gracias a su fluido impulso con gancho, mientras Don't Trust The Floor y The Fake Exit suben la exigencia."
      }
    ]
  },
  {
    slug: "rage",
    name: "Rage",
    matchTags: ["Rage", "Difícil", "Hardcore"],
    headline: "Juegos Rage Extremos en Navegador — Retos Sin Latencia",
    seoTitle: "Mejores Juegos Rage Gratis en Navegador | Gravity Games",
    metaDescription: "Pon a prueba tus nervios con 4 brutales plataformas rage en HTML5 con suelos falsos, pruebas de un botón y reinicio instantáneo con la tecla R.",
    intro: "Salas de trampas deterministas, obstáculos implacables y reinicios al milisegundo pensados para speedrunners y perfeccionistas pacientes.",
    ogImage: "One-Button-Hell/cover.jpg",
    faqs: [
      {
        q: "¿Qué juego rage tiene los controles más sencillos?",
        a: "One Button Hell utiliza una única acción de salto: pulsa Espacio, haz clic o toca cualquier lugar de la pantalla para superar sus 50 cámaras."
      },
      {
        q: "¿Qué tan rápido puedo reintentar tras caer en una trampa?",
        a: "Pulsa R en ordenador o toca el control de reinicio en móvil para restablecer cualquier cámara al instante."
      }
    ]
  },
  {
    slug: "3d",
    name: "3D y WebGL",
    matchTags: ["3D", "WebGL", "Primera Persona", "First-Person"],
    headline: "Juegos 3D y WebGL Gratis en Navegador — Sin Descargas",
    seoTitle: "Juegos 3D y WebGL Gratis en Navegador | Gravity Games",
    metaDescription: "Juega gratis en línea a 4 juegos nativos 3D WebGL: túnel hiperespacial, construcción vóxel, supervivencia de león e ilusiones liminales.",
    intro: "Disfruta mundos Three.js y WebGL en tiempo real ejecutándose fluidos en Chrome, Safari y Edge sin instalar nada.",
    ogImage: "Prism-Rush/cover.jpg",
    faqs: [
      {
        q: "¿Los juegos 3D de navegador funcionan en móviles sin instalar aplicación?",
        a: "Sí. Títulos WebGL como Prism Rush, TerraVox 3D Sandbox y Savannah Sovereign renderizan nativamente en navegadores móviles actuales."
      },
      {
        q: "¿Pueden jugar dos personas a Prism Rush 3D en un mismo PC?",
        a: "Sí. Prism Rush incluye un modo local de pantalla dividida para 2 jugadores usando un único teclado."
      }
    ]
  },
  {
    slug: "physics",
    name: "Física",
    matchTags: ["Física", "Gancho", "Ragdoll", "Physics", "Grapple"],
    headline: "Juegos Gratis HTML5 de Física e Impulso en Navegador",
    seoTitle: "Juegos de Física Gratis en Navegador — Jugar Online | Gravity Games",
    metaDescription: "Domina rebotes balísticos, impulso pendular con gancho y caos ragdoll en juegos HTML5 de física gratuitos para PC y móvil.",
    intro: "Calcula carambolas contra vigas de acero, aprovecha lanzamientos pendulares y controla colisiones con precisión real.",
    ogImage: "stickman-bullet-warriors/cover.jpg",
    faqs: [
      {
        q: "¿Qué juego de física se centra en puzles de disparos?",
        a: "Stickman Bullet Warriors te reta a limpiar 25 cámaras ragdoll mediante tiros con rebote y barriles explosivos."
      },
      {
        q: "¿Cómo funciona la física pendular en Swingline?",
        a: "Mantén pulsado para engancharte a un anclaje superior y suelta justo tras la parte baja del arco para salir lanzado a máxima velocidad."
      }
    ]
  },
  {
    slug: "multiplayer",
    name: "Multijugador",
    matchTags: ["Multijugador", "2 Jugadores", "Pantalla Dividida", "Multiplayer", "2-Player", "Split-Screen"],
    headline: "Mejores Juegos Locales para 2 Jugadores y Pantalla Dividida",
    seoTitle: "Juegos Gratis para 2 Jugadores en un Mismo Dispositivo | Gravity Games",
    metaDescription: "Juega gratis en modo local para 2 jugadores y Pasa y Juega en un solo aparato: carreras 3D divididas, gravedad compartida y Conecta 4.",
    intro: "Comparte un mismo teclado o pasa un teléfono de mano en mano para duelos locales instantáneos sin esperas de emparejamiento.",
    ogImage: "Connect-Four/cover.jpg",
    faqs: [
      {
        q: "¿Qué juegos permiten 2 jugadores en un solo teléfono?",
        a: "Connect Four, Carrom Club, Ludo Arcade y Neon Grid Tic-Tac-Toe cuentan con modo local Pasa y Juega adaptado a pantalla táctil."
      },
      {
        q: "¿Qué títulos ofrecen pantalla dividida simultánea en PC?",
        a: "Prism Rush incluye pantalla dividida para 2 jugadores y Vector Flip admite hasta 4 jugadores compartiendo teclado."
      }
    ]
  },
  {
    slug: "one-button",
    name: "Un Botón",
    matchTags: ["Un Botón", "One Button"],
    headline: "Mejores Juegos de Un Solo Botón para Móvil y PC",
    seoTitle: "Juegos Gratis de Un Botón en Navegador | Gravity Games",
    metaDescription: "Juega títulos nítidos de un solo botón pensados para jugar con una mano en móvil y máxima precisión rítmica en Gravity Games.",
    intro: "Máxima precisión a partir de una sola entrada: ideales para jugar con una mano en móvil o concentrarte al cien por cien en portátil.",
    ogImage: "Neon-Wave-Legends/cover.jpg",
    faqs: [
      {
        q: "¿En qué se diferencia Neon Wave Legends de One Button Hell?",
        a: "Neon Wave Legends usa vuelo continuo de mantener para subir y soltar para bajar, mientras One Button Hell propone saltos puntuales en 50 salas."
      }
    ]
  },
  {
    slug: "strategy",
    name: "Estrategia y Tablero",
    matchTags: ["Estrategia", "Ajedrez", "Tablero", "Minimax", "Strategy", "Chess", "Board"],
    headline: "Juegos Gratis de Ajedrez y Estrategia de Mesa en Navegador",
    seoTitle: "Ajedrez y Juegos de Estrategia Gratis en Navegador | Gravity Games",
    metaDescription: "Juega gratis en tu navegador a Obsidian Chess FIDE, Conecta 4 Alfa-Beta, Ludo, Carrom Club y Tres en Raya Minimax en móvil o escritorio.",
    intro: "Entrena el cálculo táctico frente a motores Alfa-Beta y Minimax deterministas sin muros de pago ni registros.",
    ogImage: "Obsidian-Chess/cover.jpg",
    faqs: [
      {
        q: "¿Necesito una cuenta para jugar a Obsidian Chess?",
        a: "No. Abre Obsidian Chess al instante para disfrutar reglas FIDE completas, historial de jugadas y pistas integradas sin registro."
      }
    ]
  },
  {
    slug: "troll",
    name: "Troll y Engañosos",
    matchTags: ["Troll", "Engañoso", "Deceptive"],
    headline: "Juegos de Plataformas Troll y Niveles Engañosos",
    seoTitle: "Juegos Plataformas Troll Gratis en Navegador | Gravity Games",
    metaDescription: "Burla puertas mentirosas, carteles falsos y suelos que desaparecen en nuestros plataformas troll HTML5 más astutos en Gravity Games.",
    intro: "Prepárate para trampas tras flechas amables, puertas de salida falsas y baldosas traicioneras que premian la observación.",
    ogImage: "the-fake-exit/cover.jpg",
    faqs: [
      {
        q: "¿Qué juego troll tiene más niveles?",
        a: "Don't Trust The Floor abarca 50 cámaras y The Fake Exit ofrece 40 salas de acertijos engañosos."
      }
    ]
  },
  {
    slug: "gravity",
    name: "Gravedad y Runners",
    matchTags: ["Gravedad", "Runner", "Túnel", "Gravity", "Tunnel Dodger"],
    headline: "Juegos de Cambio de Gravedad y Runners Rápidos en Navegador",
    seoTitle: "Juegos de Gravedad y Runners Gratis | Gravity Games",
    metaDescription: "Invierte la gravedad en pleno salto, esquiva túneles giratorios y escapa de anomalías glitch en ágiles runners HTML5 de Gravity Games.",
    intro: "Runners de reflejos veloces y mundos gravitatorios inestables donde alternar techo y suelo mantiene la tensión al máximo.",
    ogImage: "vector-flip/cover.jpg",
    faqs: [
      {
        q: "¿Qué juego de gravedad tiene modo infinito de récords?",
        a: "Vector Flip incluye 12 sectores historia, una pista de supervivencia infinita con 7 orbes secretos y modo local de 1 a 4 jugadores."
      }
    ]
  },
  {
    slug: "casual",
    name: "Casuales y Creativos",
    matchTags: ["Casual", "Clásico", "Sandbox", "Vóxel", "Sigilo", "Classic", "Voxel", "Stealth"],
    headline: "Juegos Casuales, Sandbox y de Sigilo en Navegador",
    seoTitle: "Juegos Casuales y Sandbox Gratis en Navegador | Gravity Games",
    metaDescription: "Relájate o planifica cada paso con TerraVox 3D Voxel Sandbox, Stealth Ninja, Conecta 4, Water Color Sort y Tres en Raya Infinito.",
    intro: "Desconecta creando mundos vóxel, jugando partidas tácticas rápidas o superando niveles de sigilo cenital a tu propio ritmo.",
    ogImage: "terravox-3d-sandbox/cover.jpg",
    faqs: [
      {
        q: "¿Hay juegos creativos de construcción sin descargas?",
        a: "Sí. TerraVox 3D Sandbox ejecuta minería vóxel WebGL nativa y vuelo creativo directo en tu pestaña del navegador."
      }
    ]
  }
];

function parsePlaysCount(playsStr) {
  if (typeof playsStr === "number") return playsStr;
  const raw = String(playsStr || "").trim().toUpperCase();
  if (!raw) return 0;
  const num = parseFloat(raw.replace(/[^0-9.]/g, "")) || 0;
  if (raw.endsWith("M")) return Math.round(num * 1000000);
  if (raw.endsWith("K")) return Math.round(num * 1000);
  return Math.round(num);
}

// Métodos auxiliares del registro
const GamesRegistry = {
  getAll() {
    return GAMES_DATA;
  },
  getCategoryLabel(category) {
    if (!category) return "";
    const key = Object.keys(CATEGORY_LABELS_ES).find(
      k => k.toLowerCase() === String(category).toLowerCase().trim()
    );
    return key ? CATEGORY_LABELS_ES[key] : category;
  },
  getBySlug(slug) {
    if (!slug) return null;
    const cleanSlug = slug.toLowerCase().trim();
    return GAMES_DATA.find(g => g.slug.toLowerCase() === cleanSlug) || null;
  },
  getByCategory(category) {
    if (!category || category === "all") return GAMES_DATA;
    return GAMES_DATA.filter(g => g.category.toLowerCase() === category.toLowerCase());
  },
  getGenres() {
    return GENRE_METADATA;
  },
  getGenre(slug) {
    if (!slug) return null;
    const clean = String(slug).toLowerCase().trim();
    return GENRE_METADATA.find(g => g.slug === clean) || null;
  },
  getTags() {
    return TAG_METADATA;
  },
  getTag(slug) {
    if (!slug) return null;
    const clean = String(slug).toLowerCase().trim();
    return TAG_METADATA.find(t => t.slug === clean) || null;
  },
  getTagByLabel(label) {
    if (!label) return null;
    const lower = String(label).toLowerCase().trim();
    return TAG_METADATA.find(t =>
      t.slug === lower ||
      t.name.toLowerCase() === lower ||
      (t.matchTags || []).some(mt => mt.toLowerCase() === lower)
    ) || null;
  },
  getByTag(tagSlug) {
    const tagMeta = this.getTag(tagSlug);
    if (!tagMeta) return [];
    const matchSet = new Set((tagMeta.matchTags || []).map(t => t.toLowerCase()));
    return GAMES_DATA.filter(g => (g.tags || []).some(t => matchSet.has(String(t).toLowerCase())));
  },
  getFeatured() {
    return GAMES_DATA.filter(g => g.featured);
  },
  getTrending() {
    return GAMES_DATA.filter(g => g.trending);
  },
  parsePlays(playsStr) {
    return parsePlaysCount(playsStr);
  },
  sortGames(list, sortMode = "featured", personalRatings = {}) {
    const copy = Array.isArray(list) ? [...list] : [];
    const indexOrder = new Map(GAMES_DATA.map((g, i) => [g.slug, i]));
    if (sortMode === "rating") {
      return copy.sort((a, b) => {
        const aScore = personalRatings && personalRatings[a.slug] ? Number(personalRatings[a.slug]) : a.rating;
        const bScore = personalRatings && personalRatings[b.slug] ? Number(personalRatings[b.slug]) : b.rating;
        if (bScore !== aScore) return bScore - aScore;
        return parsePlaysCount(b.plays) - parsePlaysCount(a.plays);
      });
    }
    if (sortMode === "plays") {
      return copy.sort((a, b) => parsePlaysCount(b.plays) - parsePlaysCount(a.plays));
    }
    if (sortMode === "alpha") {
      return copy.sort((a, b) => a.title.localeCompare(b.title, "es"));
    }
    return copy.sort((a, b) => (indexOrder.get(a.slug) ?? 999) - (indexOrder.get(b.slug) ?? 999));
  },
  search(query) {
    if (!query) return GAMES_DATA;
    const q = query.toLowerCase().trim();
    return GAMES_DATA.filter(g =>
      g.title.toLowerCase().includes(q) ||
      g.category.toLowerCase().includes(q) ||
      this.getCategoryLabel(g.category).toLowerCase().includes(q) ||
      g.tagline.toLowerCase().includes(q) ||
      g.tags.some(t => t.toLowerCase().includes(q))
    );
  },
  getRelated(slug, limit = 6) {
    const current = this.getBySlug(slug);
    if (!current) return GAMES_DATA.slice(0, limit);
    return GAMES_DATA
      .filter(g => g.slug !== current.slug)
      .sort((a, b) => {
        const aMatches = a.tags.filter(t => current.tags.includes(t)).length + (a.category === current.category ? 2 : 0);
        const bMatches = b.tags.filter(t => current.tags.includes(t)).length + (b.category === current.category ? 2 : 0);
        return bMatches - aMatches;
      })
      .slice(0, limit);
  }
};

// Exportar a window para uso global en el navegador
if (typeof window !== "undefined") {
  window.CATEGORY_LABELS_ES = CATEGORY_LABELS_ES;
  window.GAMES_DATA = GAMES_DATA;
  window.GENRE_METADATA = GENRE_METADATA;
  window.TAG_METADATA = TAG_METADATA;
  window.GamesRegistry = GamesRegistry;
}
