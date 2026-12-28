import type { Dictionary } from "../types";

// Draft translation (Spain Spanish, "vosotros"): to be reviewed by a native speaker.
export const es: Dictionary = {
  meta: {
    title: "Valia & Modestas · 19 de septiembre de 2027 · Atenas",
    description:
      "Celebra con Valia y Modestas su boda el 19 de septiembre de 2027 en Ktima Aeithales, cerca de Atenas (Grecia).",
  },
  nav: {
    day: "El día",
    location: "Lugar",
    travel: "Viaje",
    dress: "Vestimenta",
    faq: "Preguntas",
    rsvp: "Confirmar",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    language: "Idioma",
    sections: "Secciones",
  },
  mobileMenu: {
    tagline: "Empieza nuestro para siempre",
    date: "19 · 09 · 2027 · Atenas",
    links: {
      day: { label: "El día", hint: "Nuestro plan para el 19 de septiembre" },
      location: { label: "Lugar", hint: "Ktima Aeithales, Keratea" },
      travel: { label: "Viaje y alojamiento", hint: "Vuelos y dónde dormir" },
      dress: { label: "Vestimenta", hint: "Formal de jardín mediterráneo" },
      faq: { label: "Preguntas", hint: "Todo lo demás que os podáis preguntar" },
    },
    cta: "Confirmar asistencia",
    replyBy: "Por favor, responded antes del **31 de marzo de 2027**",
    daysToGo: "Faltan {days} días",
  },
  hero: {
    kicker: "Empieza nuestro para siempre",
    date: "19 de septiembre de 2027",
    place: "Atenas, Grecia",
    invitation:
      "Con el corazón lleno de alegría, os invitamos a celebrar con nosotros un día de amor, risas y momentos inolvidables bajo el cielo griego.",
    cta: "Confirmar asistencia",
    photoAlt: "Valia y Modestas sonriendo justo después de la pedida, Valia enseñando su anillo de compromiso",
    caption: "«El anillo le quedaba un poco grande… pero la respuesta siempre fue SÍ».",
  },
  countdown: {
    kicker: "Cuenta atrás para siempre",
    days: "Días",
    hours: "Horas",
    minutes: "Minutos",
    seconds: "Segundos",
    outro: "Nuestro gran día se acerca. ¡Tenemos muchas ganas de celebrarlo con vosotros!",
  },
  day: {
    kicker: "Un día para celebrar",
    title: "El día de la boda",
    date: "Domingo · 19 de septiembre de 2027",
    schedule: [
      { time: "17:45", title: "Llegada de los invitados", text: "De 17:45 a 18:00: llegad con calma, disfrutad del jardín y buscad vuestro sitio." },
      { time: "18:15", title: "La ceremonia", text: "El momento que tanto hemos esperado. Acompañadnos mientras decimos «sí, quiero»." },
      { time: "18:45", title: "Cóctel de bienvenida y fotos con los novios", text: "¡Levantad la copa, tomad algo y celebrad con nosotros!" },
      {
        time: "19:00",
        title: "Fotos de los novios",
        text: "Mientras nos hacemos algunas fotos, id al jardín principal para disfrutar de los juegos, buscar vuestro sitio y charlar un rato con nuestro videógrafo, que grabará mensajes especiales de nuestra gente favorita.",
      },
      { time: "19:30", title: "Entrada de los novios y brindis", text: "Unas palabras, alguna lágrima de felicidad y muchas risas." },
      { time: "19:45", title: "Cena bajo las estrellas", text: "Una velada de buena comida, buena compañía y luz de velas." },
      { time: "20:30", title: "¡A bailar!", text: "Empieza la música y se abre la barra." },
      { time: "22:00", title: "La noche continúa", text: "Copas, baile y recuerdos para toda la vida." },
    ],
    dinnerPhotoAlt: "Invitados cenando en mesas largas en el jardín de noche, bajo guirnaldas de luces",
  },
  about: {
    kicker: "Un poco sobre nuestro día",
    title: "Muchos idiomas, una celebración",
    paragraphs: [
      "¡Nuestra boda será un poco diferente a una celebración griega tradicional! Reuniremos a nuestra gente favorita de todo el mundo, con orígenes, idiomas e historias diferentes.",
      "En lugar de una ceremonia ortodoxa griega tradicional, tendremos una ceremonia más relajada, al estilo americano, en la que intercambiaremos nuestros votos y celebraremos nuestro amor.",
      "Algunos ya os conocéis y otros os veréis por primera vez. Esperamos que todos os sintáis como en casa, hagáis nuevos amigos, compartáis historias y disfrutéis de formar parte de algo especial.",
    ],
    closing:
      "Y lo más importante: venid con el corazón abierto y preparaos para un día lleno de amor, risas y nuevas amistades.",
  },
  location: {
    kicker: "El lugar",
    title: "¡Nos vemos en Atenas!",
    intro:
      "Hemos elegido un lugar muy especial en la preciosa Atenas para celebrar nuestra boda. Rodeados de vegetación, bajo la luz de las guirnaldas y con las personas que más queremos, estamos deseando compartir esta noche con vosotros.",
    photoAlt: "El jardín de la ceremonia con su arco de tela y sillas blancas",
    venueLabel: "Lugar",
    addressLabel: "Dirección",
    address: "39th km Lavriou Avenue, Kouvaras, Keratea 190 03, Grecia",
    parkingLabel: "Aparcamiento",
    parking: "Servicio de aparcacoches justo a la entrada",
    transportLabel: "Transporte",
    transport:
      "Se puede llegar en coche. Si no vais a tener coche, avisadnos: os ayudaremos encantados a organizar un taxi o un servicio de traslado compartido para la ida y la vuelta.",
    mapsCta: "Abrir en Google Maps",
    coordinates: "Coordenadas",
  },
  travel: {
    kicker: "Cómo llegar y dónde alojarse",
    title: "Vuestro viaje a Grecia",
    intro:
      "¡Tenemos muchas ganas de daros la bienvenida en Grecia! Si tenéis alguna pregunta o necesitáis ayuda con el viaje o el alojamiento, no dudéis en contactarnos directamente. ¡Os ayudaremos encantados!",
    fly: { title: "En avión", text: "El aeropuerto más cercano es el Aeropuerto Internacional de Atenas (ATH)." },
    seaside: {
      title: "Junto al mar",
      text: "Os recomendamos buscar alojamiento en Anavyssos, Lagonisi o Porto Rafti.",
    },
    city: {
      title: "En la ciudad",
      text: "También podéis alojaros en el centro de Atenas, aunque queda un poco más lejos del lugar de la boda.",
    },
  },
  dress: {
    kicker: "Código de vestimenta",
    title: "Formal de jardín mediterráneo",
    intro:
      "Os invitamos a vestiros para una elegante noche de verano en Grecia: conjuntos de verano elegantes, vestidos bonitos, camisas ligeras y calzado cómodo para un jardín. ¡Queremos que todos estéis guapísimos, pero cómodos y relajados!",
    note: "**Un pequeño apunte:** la celebración será en un jardín, así que elegid un calzado adecuado para caminar sobre césped. Las noches de septiembre pueden ser frescas, así que una prenda ligera de abrigo siempre es buena idea.",
    paletteLabel: "Inspiración de colores",
    swatches: { champagne: "Champán", sage: "Salvia", olive: "Oliva", lemon: "Limón suave", beige: "Beis" },
  },
  rsvp: {
    kicker: "Confirmad vuestra asistencia",
    title: "¿Nos acompañáis?",
    date: "19 de septiembre de 2027 · Atenas",
    intro:
      "¡Nos encantaría celebrar este día tan especial con vosotros! Decidnos si vendréis antes del **31 de marzo de 2027**. Incluid el nombre completo de todas las personas que asistirán, también los niños, y cualquier necesidad alimentaria o alergia.",
    nameLabel: "Tu nombre completo",
    attendingLegend: "¿Nos acompañarás?",
    accept: "Acepta con alegría",
    decline: "Lamenta no poder asistir",
    guestsLabel: "Nombres completos de los demás invitados, niños incluidos",
    dietLabel: "Necesidades alimentarias o alergias",
    submit: "Enviar mi respuesta",
    sending: "Enviando…",
    deadline: "Fecha límite: 31 de marzo de 2027",
    thanksTitle: "¡Gracias!",
    thanksAccept: "Tenemos muchas ganas de celebrarlo contigo.",
    thanksDecline: "Te echaremos de menos ese día. Gracias por avisarnos.",
    errors: {
      name: "Por favor, indícanos tu nombre completo.",
      attending: "Por favor, dinos si nos acompañarás.",
      generic: "Algo ha fallado y tu respuesta no se ha enviado. Inténtalo de nuevo o contáctanos directamente.",
    },
  },
  music: {
    title: "Ayúdanos a llenar la pista de baile",
    text: "Estamos preparando la banda sonora de nuestro gran día y nos encantaría que nos ayudarais. ¿Tenéis una canción favorita, un clásico de la pista de baile o un tema que siempre os hace bailar? Añadidlo a nuestra lista y ayudadnos a que la noche sea inolvidable.",
    cardLabel: "Abrir nuestra lista de la boda en Spotify",
    cardTitle: "Nuestra lista de la boda",
    saveTheDate: "RESERVA LA FECHA",
    saveTheDateDate: "19 DE SEPTIEMBRE DE 2027",
    playlistName: "Our Love Story - Wedding Edition",
    addSong: "Añadir canción",
    cta: "Añade tu canción a nuestra lista",
    photoAlt: "Modestas besando a Valia en la mejilla mientras ella sonríe y enseña su anillo de compromiso",
  },
  gifts: {
    kicker: "Un apunte sobre los regalos",
    title: "Vuestra presencia es nuestro regalo",
    text: "¡Que nos acompañéis en nuestra boda ya es el mejor regalo que podríamos pedir! Si aun así queréis regalarnos algo, cualquier detalle será bienvenido. Siguiendo la tradición griega, un regalo en dinero también es una opción preciosa. Si lo preferís, podéis traerlo el mismo día o usar uno de los datos bancarios de abajo.",
    greece: "Transferencias dentro de Grecia",
    international: "Transferencias internacionales · Revolut",
  },
  faq: {
    kicker: "Bueno saberlo",
    title: "Preguntas y respuestas",
    items: [
      {
        q: "¿A qué hora debemos llegar?",
        a: "Intentad llegar entre las 17:45 y las 18:00. Os pedimos puntualidad, porque la luz de septiembre es un tesoro y queremos aprovecharla al máximo juntos.",
      },
      {
        q: "¿Cuál es el código de vestimenta?",
        a: "Nuestro código de vestimenta es formal de jardín mediterráneo: conjuntos elegantes de fiesta en el jardín, vestidos bonitos y ropa de verano arreglada. Por favor, evitad los tacones de aguja, porque la celebración será sobre césped. También os recomendamos traer una chaqueta ligera, ya que el lugar está en la montaña y por la noche puede refrescar.",
      },
      {
        q: "¿La boda será al aire libre?",
        a: "¡Sí! Tanto la ceremonia como el banquete serán al aire libre. El lugar tiene una zona interior por si hiciera falta, ¡pero todos estamos deseando un día precioso y despejado!",
      },
      {
        q: "¿Hay aparcamiento?",
        a: "¡Sí! Habrá servicio de aparcacoches justo a la entrada, para que podáis llegar y marcharos sin complicaciones.",
      },
      {
        q: "¿Puedo traer acompañante?",
        a: "Como queremos una boda íntima, las invitaciones son nominales. Si quieres venir con acompañante y no estaba incluido en tu invitación, contáctanos directamente.",
      },
      {
        q: "¿Podéis adaptaros a necesidades alimentarias o alergias?",
        a: "¡Por supuesto! Haremos todo lo posible por adaptarnos a necesidades alimentarias y alergias. Indicad todos los detalles al confirmar vuestra asistencia antes del 31 de marzo de 2027, para que tengamos tiempo de organizarlo todo.",
      },
      {
        q: "¿Habrá comida y bebida?",
        a: "¡Claro! Habrá un bufé completo, con vino y cerveza a discreción durante toda la celebración.",
      },
      {
        q: "¿Habrá barra libre?",
        a: "¡Sí! También tendremos barra libre con una carta de bebidas especial para la fiesta, ¡así que preparaos para celebrarlo!",
      },
      {
        q: "¿Dónde puedo alojarme?",
        a: "Si os apetece estar junto al mar, os recomendamos Anavyssos, Lagonisi o Porto Rafti. El centro de Atenas también es una opción, aunque queda un poco más lejos del lugar de la boda.",
      },
      {
        q: "¿Cómo llego al lugar?",
        a: "Se puede llegar en coche y habrá servicio de aparcacoches. Si no vais a tener coche, contactad con nosotros y os ayudaremos encantados a organizar un taxi o un traslado compartido.",
      },
      {
        q: "¿Tengo que confirmar mi asistencia?",
        a: "Sí, por favor, decidnos algo antes del 31 de marzo de 2027. Recordad incluir el nombre completo de todas las personas que vendrán, también los niños, para ayudarnos a organizar las mesas.",
      },
    ],
  },
  footer: {
    title: "Hasta que lo celebremos juntos…",
    text: "Gracias por formar parte de nuestras vidas y por hacer el viaje para celebrarlo con nosotros. Nos sentimos increíblemente afortunados de compartir este momento tan especial con las personas que queremos.",
    withLove: "Con cariño,",
    date: "19 · 09 · 2027 · Atenas",
    countdown: "{d} días · {h} h · {m} min · {s} s",
  },
};
