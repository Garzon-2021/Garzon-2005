// =====================================================================
//  CONTENIDO DEL CALENDARIO  ✏️  (edita SOLO este archivo)
// =====================================================================
//
//  Cada día tiene un "tipo":
//    "carta"   -> una cartita (texto)
//    "cancion" -> una canción (titulo, artista, mensaje y enlace o spotify)
//    "cupon"   -> un vale canjeable (ej: "Vale por una cena")
//    "foto"    -> una foto (pon la imagen en la carpeta /fotos)
//    "reto"    -> un pequeño reto o pregunta
//
//  Campos opcionales:
//    enlace  : cualquier link (YouTube, Spotify, etc.)
//    spotify : el ID de una canción de Spotify para mostrar el reproductor.
//              Ej: en https://open.spotify.com/track/4iV5W9uYEdYUVa79Axb7Rh
//              el ID es 4iV5W9uYEdYUVa79Axb7Rh
//    imagen  : ruta de la foto, ej: "fotos/dia5.jpg"
//    textoBoton : texto del botón del enlace (en cartas y retos)
//    it      : { titulo, texto, firma } versión en italiano, con botón para traducir
//    empiezaEn : "it" o "es", idioma en que se abre un día con versión en italiano
//
//  Usa \n para hacer saltos de línea en los textos.
// =====================================================================

const CONFIG = {
  nombre: "mi vida",          // 👈 cambia por su nombre o apodo
  firma: "Tu novio que te adora", // 👈 cómo firmas
  anio: 2026,                  // año del calendario
};

const yt = (q) => "https://www.youtube.com/results?search_query=" + encodeURIComponent(q);

const DIAS = [
  { dia: 1, tipo: "carta", titulo: "Nuestra cuarta Navidad",
    texto: "Hola, señora.\n\nComienza diciembre y me gustaría darte un pequeño detalle cada día. Hoy comienzo con una carta chiquita para ti.\n\nTe amo. A pesar de todo, vamos a pasar otra Navidad juntos, ya nuestra cuarta Navidad compartiéndola los dos. Sé que muchas veces no nos entendemos, pero todos los días elegimos estar juntos, decidimos seguir adelante.\n\nYa son cuatro navidades donde hemos discutido, donde no nos hemos entendido, pero también cuatro comienzos de año con muchas metas en conjunto, cuatro navidades donde decidimos seguir creciendo juntos.\n\nY por eso, estoy agradecido. Porque si amarte es un error, que el mundo me juzgue.\n\nQué suerte tengo de tenerte en mi vida.\n\nP.D.: Este es el primero de 24 días. Prométeme que solo abrirás una ventanita cada día 😌",
    // Versión en italiano: la carta se abre en italiano y tiene un botón para traducirla.
    // Cambia empiezaEn a "es" si prefieres que se abra en español.
    empiezaEn: "it",
    it: {
      titulo: "Il nostro quarto Natale",
      texto: "Ciao, signora.\n\nInizia dicembre e mi piacerebbe farti un piccolo regalo ogni giorno. Oggi comincio con una letterina per te.\n\nTi amo. Nonostante tutto, passeremo un altro Natale insieme, ormai il nostro quarto Natale condiviso noi due. So che molte volte non ci capiamo, ma ogni giorno scegliamo di stare insieme, decidiamo di andare avanti.\n\nSono già quattro Natali in cui abbiamo litigato, in cui non ci siamo capiti, ma anche quattro inizi d'anno con tanti obiettivi insieme, quattro Natali in cui abbiamo deciso di continuare a crescere insieme.\n\nE per questo sono grato. Perché se amarti è un errore, che il mondo mi giudichi.\n\nChe fortuna ho ad averti nella mia vita.\n\nP.S.: Questo è il primo di 24 giorni. Promettimi che aprirai solo una finestrella al giorno 😌",
      firma: "Il tuo ragazzo che ti adora",
    } },

  { dia: 2, tipo: "cancion", titulo: "Mi persona favorita", artista: "Alejandro Sanz & Camila Cabello",
    mensaje: "Porque eso eres tú: mi persona favorita.", enlace: yt("Mi persona favorita Alejandro Sanz Camila Cabello") },

  { dia: 3, tipo: "cupon", titulo: "Vale por un abrazo infinito",
    texto: "Canjeable en cualquier momento. No caduca. No tiene límite de tiempo. 🤗" },

  { dia: 4, tipo: "reto", titulo: "Pregunta del día",
    texto: "¿Cuál es tu recuerdo favorito de nosotros? Mándamelo por mensaje y yo te mando el mío 💌" },

  { dia: 5, tipo: "foto", titulo: "Uno de mis recuerdos favoritos",
    imagen: "fotos/dia5.jpg", texto: "Cada vez que veo esta foto sonrío como tonto." },

  { dia: 6, tipo: "carta", titulo: "Cosas que amo de ti (parte 1)",
    texto: "• Tu risa, sobre todo cuando no puedes parar.\n• Cómo me miras cuando crees que no me doy cuenta.\n• Que siempre sabes qué decir.\n• Tus abrazos, que arreglan cualquier día malo." },

  { dia: 7, tipo: "cancion", titulo: "Perfect", artista: "Ed Sheeran",
    mensaje: "Bailemos esta algún día en la sala, sin música de fondo más que nosotros.", enlace: yt("Ed Sheeran Perfect") },

  { dia: 8, tipo: "cupon", titulo: "Vale por una cita sorpresa",
    texto: "Yo planeo todo. Tú solo te pones bonita (aunque ya lo eres). ✨" },

  { dia: 9, tipo: "reto", titulo: "Reto del día",
    texto: "Hoy tienes que mandarme una selfie haciendo la cara más fea que puedas. Sin excusas 😂" },

  { dia: 10, tipo: "carta", titulo: "El día que te conocí",
    texto: "Todavía me acuerdo de ese día... [escribe aquí cómo se conocieron y qué pensaste la primera vez que la viste]." },

  { dia: 11, tipo: "cancion", titulo: "Bonito", artista: "Jarabe de Palo",
    mensaje: "Así se siente todo cuando estoy contigo: bonito.", enlace: yt("Jarabe de Palo Bonito") },

  { dia: 12, tipo: "cupon", titulo: "Vale por un masaje",
    texto: "20 minutos de masaje, con musiquita relajante incluida 💆‍♀️" },

  { dia: 13, tipo: "foto", titulo: "Nosotros",
    imagen: "fotos/dia13.jpg", texto: "Mi lugar favorito en el mundo es a tu lado." },

  { dia: 14, tipo: "carta", titulo: "Cosas que amo de ti (parte 2)",
    texto: "• Lo buena persona que eres con todos.\n• Tus manías raritas (sí, esas).\n• Que me haces querer ser mejor.\n• Que contigo hasta el silencio es cómodo." },

  { dia: 15, tipo: "reto", titulo: "Noche de película",
    texto: "Hoy eliges tú la peli navideña y yo pongo las palomitas y el chocolate caliente 🎬🍿" },

  { dia: 16, tipo: "cancion", titulo: "Me gustas tú", artista: "Manu Chao",
    mensaje: "Me gusta el invierno, me gusta diciembre... pero me gustas tú.", enlace: yt("Manu Chao Me gustas tu") },

  { dia: 17, tipo: "cupon", titulo: "Vale por un desayuno en la cama",
    texto: "Con todo lo que te gusta. Tú solo despierta 🥞☕" },

  { dia: 18, tipo: "carta", titulo: "Gracias",
    texto: "Gracias por tu paciencia, por tu cariño, por estar en los días buenos y en los no tan buenos. Gracias por elegirme cada día." },

  { dia: 19, tipo: "reto", titulo: "Lista de deseos",
    texto: "Escribe 3 cosas que quieras que hagamos juntos el próximo año. Yo haré mi lista también y las comparamos 📝" },

  { dia: 20, tipo: "cancion", titulo: "All I Want for Christmas Is You", artista: "Mariah Carey",
    mensaje: "Clásico, pero es la verdad: lo único que quiero esta Navidad eres tú 🎄", enlace: yt("Mariah Carey All I Want for Christmas Is You") },

  { dia: 21, tipo: "foto", titulo: "Nuestra aventura",
    imagen: "fotos/dia21.jpg", texto: "Y las que nos faltan por vivir." },

  { dia: 22, tipo: "cupon", titulo: "Vale por un 'tienes razón'",
    texto: "Úsalo sabiamente en cualquier discusión. Solo uno. 😏" },

  { dia: 23, tipo: "carta", titulo: "Lo que viene",
    texto: "Pienso en el futuro y en todos mis planes estás tú. Ojalá muchas navidades más juntos." },

  { dia: 24, tipo: "carta", titulo: "Feliz Navidad, mi amor ❤️",
    texto: "Llegamos al último día.\n\nEspero que cada puertita te haya sacado una sonrisa, porque tú me sacas mil todos los días.\n\nTe amo más de lo que cabe en 24 cartitas.\n\nFeliz Navidad." },
];
