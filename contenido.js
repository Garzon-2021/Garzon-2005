// =====================================================================
//  CONTENIDO DEL CALENDARIO  ✏️  (edita SOLO este archivo)
// =====================================================================
//
//  Cada día tiene un "tipo":
//    "carta"   -> una cartita (texto)
//    "cancion" -> una canción (titulo, artista, mensaje y enlace o spotify)
//    "cupon"   -> un vale canjeable (ej: "Vale por una cena")
//    "foto"    -> una foto (pon la imagen en la carpeta /fotos)
//    "poster"  -> una imagen a todo el ancho de la tarjeta, con botón para guardarla
//    "reto"    -> un pequeño reto o pregunta
//    "regalos" -> los regalos envueltos, numerados en el orden en que los va a abrir
//    "lista"   -> ella escribe una lista (se guarda en su celular, la manda por WhatsApp o como imagen)
//
//  Campos opcionales:
//    enlace  : cualquier link (YouTube, Spotify, etc.)
//    spotify : el ID de una canción de Spotify para mostrar el reproductor.
//              Ej: en https://open.spotify.com/track/4iV5W9uYEdYUVa79Axb7Rh
//              el ID es 4iV5W9uYEdYUVa79Axb7Rh
//    imagen  : ruta de la foto, ej: "fotos/dia5.jpg"
//
//    oculto  : true -> la puertita ni siquiera aparece en el calendario hasta su fecha
//
//  Usa \n para hacer saltos de línea en los textos.
// =====================================================================

const CONFIG = {
  nombre: "mi noviecita",     // 👈 cambia por su nombre o apodo
  firma: "Tu novio que te adora", // 👈 cómo firmas
  anio: 2026,                  // año del calendario
  whatsapp: "573246699629",    // tu número de WhatsApp (sin + ni espacios) para que te lleguen sus respuestas
  diasListos: 25,              // cada día se abre solo a las 12:00 a. m. de su fecha (hora del celular).
                               //    Bájalo si quieres mantener cerrados los días que aún no están listos.
};

const yt = (q) => "https://www.youtube.com/results?search_query=" + encodeURIComponent(q);

const DIAS = [
  { dia: 1, tipo: "carta", titulo: "Nuestra cuarta Navidad",
    texto: "Hola, señora.\n\nComienza diciembre y me gustaría darte un pequeño detalle cada día. Hoy comienzo con una carta chiquita para ti.\n\nTe amo. A pesar de todo, vamos a pasar otra Navidad juntos, ya nuestra cuarta Navidad compartiéndola los dos. Sé que muchas veces no nos entendemos, pero todos los días elegimos estar juntos, decidimos seguir adelante.\n\nYa son cuatro navidades donde hemos discutido, donde no nos hemos entendido, pero también cuatro comienzos de año con muchas metas en conjunto, cuatro navidades donde decidimos seguir creciendo juntos.\n\nY por eso, estoy agradecido. Porque si amarte es un error, que el mundo me juzgue.\n\nQué suerte tengo de tenerte en mi vida.\n\nP.D.: Este es el primero de 24 días. Prométeme que solo abrirás una ventanita cada día 😌" },

  { dia: 2, tipo: "cancion", titulo: "M.A.I", artista: "Milo J",
    mensaje: "Gracias por salvarme, te amo mi niña ❤️", spotify: "35ttE4t8lQZA2vuCYDg4G7" },

  { dia: 3, tipo: "foto", titulo: "Nuestra primera Navidad juntos",
    imagen: "fotos/dia3.jpg",
    texto: "¿Te acuerdas de nuestra primera Navidad juntos?\n\nNo sabíamos por todo lo que íbamos a pasar, éramos más chiquitos y con tantas cosas por vivir.\n\nQuién lo diría que íbamos a pasar tantas navidades juntos 🤍." },

  { dia: 4, tipo: "valecomida", titulo: "Vale por una comida",
    imagen: "fotos/dia4-vale.webp", premio: "Una comida donde tú quieras",
    texto: "Tú eliges el lugar y yo invito. Es de un solo uso, así que escoge bien 😌" },

  { dia: 5, tipo: "moto", titulo: "Voy en camino",
    salida: "00:00", llegada: "20:30",   // la moto llega a tu casa exactamente a esta hora
    enCamino: ["Ya salí, mi amor", "Voy en camino...", "Voy en camino...", "Ya casi llego", "¡Estoy muy cerca!"],
    alLlegar: "¡Ya llegué! Sal a la puerta, mi niña",
    texto: "Hoy tu regalo no está aquí... va en camino.\n\nTienes que esperar un poco porque no te voy a llevar a trabajar, ya no es mi culpa jsjsjs 😜\n\nMira cómo me voy acercando a tu casa, y cuando llegue, sal a la puerta 🤍" },

  { dia: 6, tipo: "carta", titulo: "Cosas que amo de ti (parte 1)",
    texto: "• Tu risa, sobre todo cuando no puedes parar.\n• La forma en que te expresas.\n• Cuando me cuentas las cosas que te pasan.\n• Me encanta cuando eres feliz.\n• Que siempre sabes qué decir.\n• Tus abrazos, que arreglan cualquier día malo." },

  { dia: 7, tipo: "cancion", titulo: "San Lucas", artista: "Kevin Kaarl",
    mensaje: "Algún día solo seremos los dos", spotify: "3aZxnqYFM8UI2jLgUD3B2a" },

  { dia: 8, tipo: "valecomida", titulo: "Vale por un libro", clave: "libro",
    imagen: "fotos/dia8-vale-libro.webp", premio: "Un libro, el que tú quieras",
    validez: "Válido después del 25 de diciembre",
    texto: "Tú escoges el libro y yo te lo regalo. Es válido después del 25 de diciembre y es de un solo uso, así que piénsalo bien 📚",
    pregunta: "¿Qué libro quieres?", pista: "Escribe el nombre del libro (y el autor si lo sabes)…",
    botonElegir: "Elegir este libro", marca: "📖", emoji: "📚",
    textoElegido: "Buena elección, mi vida. Mándamelo y te lo consigo 🤍",
    textoUsado: "Este vale ya lo usamos. ¡Que disfrutes tu libro! 🤍" },

  { dia: 9, tipo: "foto", titulo: "Un día muy bonito",
    imagen: "fotos/dia9.jpg",
    texto: "Recuerdo tanto este día, fue muy bonito, casi lloro con el regalo que me diste\nGracias por ser tan especial conmigo mi vida" },

  { dia: 10, tipo: "valecomida", titulo: "Vale por un postre", clave: "postre",
    imagen: "fotos/dia10-vale-postre.webp", premio: "Un postre donde tú quieras",
    texto: "Tú eliges el postre y el lugar, y yo invito. Es de un solo uso, así que escoge bien 🍰",
    pregunta: "¿Qué postre quieres y dónde?", pista: "Escribe el lugar y el postre que se te antoje…",
    botonElegir: "Elegir este postre", marca: "📍", emoji: "🍰",
    textoElegido: "Qué rico, mi vida. Solo dime la fecha y vamos por tu postre 🤍",
    textoUsado: "Este vale ya lo usamos. ¡Espero que tu postre haya estado delicioso! 🤍" },

  { dia: 11, tipo: "carta", titulo: "Cosas que amo de ti (parte 2)",
    texto: "¿En serio creías que podía hacer una lista de las cosas que me gustan de ti? La verdad es que no tengo un ranking, ni siquiera un top: me encanta todo de ti. Tu forma de ser, la forma en que me miras… todo de ti me gusta.\n\nSé que no eres perfecta ni pretendes serlo, y tampoco me gustaría que lo fueras, porque sería aburrido. Pero sí eres todo lo que busco, lo que me complementa, lo que me llena. Eres lo mejor que me ha pasado en la vida. No sé cómo hacerte entender que eres lo mejor de mí, y que gracias a ti soy quien soy hoy en día.\n\nEres todo lo bueno que me pudo haber pasado, la persona más brillante y maravillosa que pude conocer, lo mejor de la vida. Te amo, te amo mucho, como no te imaginas.\n\nBesitos y abrazos, mi vida. Espero que te esté gustando este calendario jsjsjs, lo hice con mucho amor." },

  { dia: 12, tipo: "lista", titulo: "Nuestra lista para 2027", clave: "planes2027",
    texto: "Hoy te toca a ti: escribe todas las cosas que sí o sí quieres que hagamos juntos el otro año. Lugares, planes, comidas, locuras… lo que sea.\n\nAsí dejamos el plan hecho de una vez, y en 2027 las vamos tachando una por una 🤍",
    pista: "Ej: ir a la playa juntos",
    textoListo: "Mándamela y la guardo como nuestro plan para 2027. Cuando cumplamos una, la tachas aquí ✓" },

  { dia: 13, tipo: "foto", titulo: "Unos tulipanes para ti", etiqueta: "Flores",
    imagen: "fotos/dia13-tulipanes.webp",
    texto: "Hoy solo te puedo dar unas florecitas en imagen, después te doy el ramito completo.\n\nTe amo mucho 🌷" },

  { dia: 14, tipo: "valecomida", titulo: "Vale por una noche de película", clave: "pelicula",
    imagen: "fotos/dia14-vale-pelicula.webp", premio: "Una noche de película",
    texto: "Hoy eliges tú la película y yo pongo la comida. Tú solo escoge qué vemos y ponte cómoda 🎬🍿",
    pregunta: "¿Qué película quieres ver?", pista: "Escribe el nombre de la película…",
    botonElegir: "Elegir esta película", marca: "🎬", emoji: "🍿",
    textoElegido: "Buena elección, mi vida. Mándamela y yo me encargo de la comida 🤍",
    textoUsado: "Este vale ya lo usamos. ¡Gracias por la noche de película juntos! 🤍" },

  { dia: 15, tipo: "cancion", titulo: "Sparks", artista: "Coldplay",
    mensaje: "No importa lo que pase, yo me quedo contigo.", spotify: "7D0RhFcb3CrfPuTJ0obrod" },

  { dia: 16, tipo: "foto", titulo: "Cuando trabajábamos juntos",
    imagen: "fotos/dia16.jpg",
    texto: "Recuerdo tanto cuando trabajaba contigo, extraño esos tiempos cuando sonreíamos a cada rato, también peleábamos pero de mi parte éramos felices" },

  { dia: 17, tipo: "moto", titulo: "Voy en camino con un postre",
    salida: "00:00", llegada: "19:00",   // la moto llega a tu casa exactamente a las 7:00 p. m.
    enCamino: ["Ya salí, mi amor", "Voy en camino...", "Voy en camino...", "Ya casi llego (y el postre va bien guardado)", "¡Estoy muy cerca!"],
    alLlegar: "¡Ya llegué con tu postre! Sal a la puerta, mi niña",
    texto: "Hoy tu regalito es un postre, espera que salga de trabajar y voy y te lo llevo, te amo mi niña" },

  // Día 18: toda la página se pone en modo DoomsDay SOLO ese día (el 19 vuelve a la normalidad)
  { dia: 18, tipo: "valecomida", titulo: "Vale por nuestros sacos navideños", clave: "sacos",
    temaPagina: "doomsday", etiqueta: "Vale · Doomsday",
    sinFormulario: true,   // sin cuadro de texto: el vale es solo para guardar/mandar
    imagen: "fotos/dia18-vale-sacos.webp", premio: "Ir juntos a comprar nuestros sacos de Navidad",
    texto: "Hoy es Doomsday, pero tranquila, el único destino inevitable es este: tú y yo con sacos navideños iguales.\n\nVamos juntos a escogerlos y yo invito. Guárdalo bien, que es de un solo uso 🎄",
    emoji: "🎄",
    textoUsado: "Este vale ya lo usamos. ¡Qué lindos nos vemos con nuestros sacos! 🤍" },

  { dia: 19, tipo: "cancion", titulo: "Si Supieras", artista: "Kevin Kaarl",
    mensaje: "No sabes cuánto te amo mi niña.", spotify: "0bRo3KV2Ocmpa7N6HWEyiH" },

  { dia: 20, tipo: "valecomida", titulo: "Vale por un mug navideño", clave: "mug",
    sinFormulario: true,   // sin cuadro de texto: no escoge nada, solo lo guarda/manda
    imagen: "fotos/dia20-vale-mug.webp", premio: "Un mug navideño para ti",
    texto: "Hoy te toca un mug navideño, para tus chocolatitos calientes de diciembre (y para que cada vez que lo uses te acuerdes de mí).\n\nYo me encargo de escogerlo, tú solo guarda bien este vale 🎄",
    emoji: "☕",
    textoUsado: "Este vale ya lo usamos. ¡Que lo disfrutes con un chocolatico caliente! 🤍" },

  { dia: 21, tipo: "carta", titulo: "Gracias por todo",
    texto: "Ya casi es 24, mi vida, y para ir terminando este calendario me gustaría darte una última carta.\n\nSolo te quería agradecer por todo lo que haces por mí, por ser tan especial conmigo. Eres lo mejor que la vida me ha dado. Te amo muchísimo.\n\nY de verdad no tengo palabras para explicarte cuán agradecido estoy contigo por todo. Eres el centro de mi universo, eres lo más bonito que tengo y que Dios me ha dado. Te amo mucho, mi vida. Te amo de tal forma que no sé cómo explicarlo. A pesar de los malos momentos, seguimos juntos y seguimos adelante.\n\nEres el regalo más bonito que Dios me ha dado. Te amo mucho, mi niña." },

  { dia: 22, tipo: "foto", titulo: "Nuestro viaje al Eje Cafetero",
    imagen: "fotos/dia22.jpg",
    texto: "Un recuerdito de cuando fuimos al Eje Cafetero, para mí el mejor viaje que hemos tenido juntos\nVamos por más aventuras de la manito" },

  // Día 23: "wrapped" de los dos, en historias a pantalla completa (se dibuja en wrapped.js)
  { dia: 23, tipo: "wrapped", titulo: "El regalo del día de hoy es un wrapped",
    boton: "Ir a nuestro wrapped",   // la cajita lleva a wrapped.html
    para: "Alison", de: "Santiago", anio: 2026,
    saludo: "Mi vida, te preparé este wrapped",
    desde: "2023-09-21",   // los días juntos se cuentan solos desde esta fecha
    horas: "aguantándome",
    // Canción de fondo (video de YouTube): arranca cuando ella toca "Toca para abrir". El volumen va de 0 a 100.
    musica: { youtube: "M-AMu_iAcf8", titulo: "Turning Page", volumen: 35 },
    portada: { titulo: "Nuestra vida juntos", foto: "fotos/dia23-portada.jpg", pie: "Alison y Santiago" },
    cifras: [
      { intro: "Primero…", n: 3100, texto: "besos (aprox.)" },
      { intro: "Y también…", n: 5120, texto: "minutos en llamadas" },
      { intro: "Y además…", n: 6710, texto: "veces que te dije «te\u00a0amo»" },
    ],
    momentos: [   // salen en este orden, del 1 en adelante
      { titulo: "Viajando por el Eje Cafetero", mes: "julio", foto: "fotos/dia23-eje-cafetero.jpg" },
      { titulo: "Nuestra segunda noche de velitas", mes: "diciembre", foto: "fotos/dia23-velitas.jpg" },
      { titulo: "Tu primer cumpleaños juntos", mes: "marzo", foto: "fotos/dia23-cumple-ella.jpg" },
      { titulo: "Nuestro primer viaje", mes: "julio", foto: "fotos/dia23-viaje.jpg" },
      { titulo: "Conociendo Villa de Leyva", mes: "julio", foto: "fotos/dia23-villa-de-leyva.jpg" },
      { titulo: "El primer cumpleaños que me celebraste", mes: "septiembre", foto: "fotos/dia23-cumple-el.jpg" },
    ],
    mes: { nombre: "marzo", porque: "Porque es tu cumpleaños, y nada me hace más feliz que darte detallitos." },
    somos: { nombre: "los foodies", texto: "Nuestra relación se mide en restaurantes probados." },
    premios: [
      { premio: "Premio a quien tarda más en arreglarse", gana: "Alison" },
      { premio: "Premio a quien se enoja con hambre", gana: "Alison" },
      { premio: "Premio a quien se duerme en las pelis", gana: "Los dos" },
      { premio: "Premio a quien duerme más", gana: "Santiago" },
    ],
    planes: ["Subir un nevado", "Ir a cenar en la noche", "Ir a un barcito bonito"],
    carta: [
      "La verdad no sé cómo agradecerte por tan linda compañía que me haces, eres lo mejor que la vida me ha dado, y espero seguir contigo por muchos años más.",
      "Lo siento por todas las peleas que hemos tenido y los malentendidos que no hemos sabido resolver, solo quiero decirte que te amo con toda mi alma.",
    ] },

  // Día 24: póster "AMOR" con sus fotos y 1 Corintios 13:4-8 (NVI). Todo el texto va dentro de la imagen.
  { dia: 24, tipo: "poster", titulo: "Amor",
    imagen: "fotos/dia24-amor.jpg",
    texto: "AMOR [sustantivo]. El amor es paciente, es bondadoso. El amor no es envidioso ni presumido ni orgulloso. No se comporta con rudeza, no es egoísta, no se enoja fácilmente, no guarda rencor. El amor no se deleita en la maldad, sino que se regocija con la verdad. Todo lo disculpa, todo lo cree, todo lo espera, todo lo soporta. El amor jamás se extingue. 1 Corintios 13:4-8",
    boton: "Guardar el póster" },

  // Día 25: no aparece en el calendario hasta el 25 de diciembre a las 12:00 a. m.
  { dia: 25, tipo: "regalos", oculto: true, titulo: "Espero te gusten tus regalitos, mi vida",
    texto: "Este es el orden en el que los vas a abrir:",
    regalos: [
      "fotos/dia25-regalo-1.webp",
      "fotos/dia25-regalo-2.webp",
      "fotos/dia25-regalo-3.webp",
      "fotos/dia25-regalo-4.webp",
      "fotos/dia25-regalo-5.webp",
      "fotos/dia25-regalo-6.webp",
    ],
    final: "Yo también te puedo ayudar a saber cuál tienes que abrir" },
];
