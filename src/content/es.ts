// ============================================================
// TEXTO DEL SITIO EN ESPAÑOL
//
// Misma estructura y claves que `en.ts` (la paridad está cubierta por
// `src/test/i18n.test.ts`). Los datos oficiales del tour —S/ 90, S/ 6,
// salida 5:30–5:45 a.m., regreso ~1:00 p.m., cancelación <24 h y pago
// total por adelantado— deben coincidir exactamente con el original.
// ============================================================

import { images } from "./images";
import type { TourContent } from "./en";

export const es: TourContent = {
  brand: {
    name: "SALINAS 4x4 EXPERIENCE",
    by: "por Lonko Hostal",
    tourName: "Salinas — Desayuno con llamas y alpacas",
    logoAlt: "Logo de Lonko Hostal",
  },
  meta: {
    title: "Salinas 4x4 Experience — Tour 4x4 a la laguna de Salinas desde Arequipa",
    description:
      "Tour de una mañana en 4x4 desde Arequipa a la laguna de Salinas: desayuno con llamas y alpacas, flamencos andinos y mirador de Caccahuasi. S/ 90 por persona.",
  },
  nav: {
    journey: "El recorrido",
    landscape: "El paisaje",
    price: "Precio",
    faq: "Preguntas",
    book: "Reservar ahora",
    mainLabel: "Principal",
    mobileLabel: "Móvil",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    skipToContent: "Ir al contenido",
    languageLabel: "Idioma",
  },
  hero: {
    slides: [
      {
        label: "AREQUIPA · PERÚ",
        headline: "Una mañana fuera de lo común",
        subheadline:
          "Un viaje en 4x4 al salar, fauna andina y un desayuno rodeado de llamas y alpacas.",
        alt: "La laguna de Salinas enmarcada por volcanes andinos al amanecer",
        image: images.heroSalar,
      },
      {
        label: "AREQUIPA · PERÚ",
        headline: "Despierta por encima de lo común",
        subheadline:
          "Amanecer sobre la laguna de Salinas, flamencos en el agua y un desayuno local en compañía de llamas y alpacas.",
        alt: "Un 4x4 recorriendo una carretera andina abierta con volcanes nevados en el horizonte",
        image: images.heroRoadVolcanoes,
      },
    ],
    price: "S/ 90 por persona",
    priceNote: "Desayuno y entrada a la laguna se pagan aparte",
    ctaPrimary: "Reserva tu experiencia",
    ctaSecondary: "Descubre el recorrido",
    scrollHint: "Desliza para explorar",
    pauseSlideshow: "Pausar presentación",
    playSlideshow: "Reproducir presentación",
    showSlide: "Mostrar diapositiva {current} de {total}: {title}",
  },
  intro: {
    label: "LA EXPERIENCIA",
    title: "Antes de que la ciudad despierte, los Andes ya te esperan.",
    paragraphs: [
      "Mucho antes del amanecer dejamos Arequipa y subimos a los Andes de la reserva Salinas y Aguada Blanca. El camino se abre a uno de los paisajes más extraordinarios del sur del Perú: una inmensa laguna salada blanca enmarcada por volcanes.",
      "Esto es más que un traslado: es una mañana hecha para los sentidos. Un desayuno local rodeado de llamas y alpacas, el silencio del salar, flamencos alimentándose en aguas poco profundas y un mirador frente al Pichu Pichu, el Misti y el Ubinas.",
      "Regresamos a Arequipa alrededor de la 1:00 p.m., antes de que se levante el viento del altiplano.",
    ],
    stats: [
      { value: "4.300 m+", label: "Altitud en la laguna" },
      { value: "2 h 30", label: "Recorrido escénico, por tramo" },
      { value: "S/ 90", label: "Por persona" },
    ],
    image: images.truckSaltFlat,
    imageCaption: "Nuestro 4x4 en el salar blanco de Salinas",
  },
  highlights: {
    label: "LO MEJOR DE LA EXPERIENCIA",
    title: "Cuatro momentos que recordarás",
    items: [
      {
        title: "Desayuno con llamas y alpacas",
        text: "Un desayuno local en un entorno natural andino, con la oportunidad de alimentar a estos animales y compartir una mañana tranquila con ellos. La comida se paga aparte en el lugar.",
        image: images.llamaBreakfast,
      },
      {
        title: "Exploración de la laguna de Salinas",
        text: "Camina por la orilla de la laguna salada y fotografía la interminable extensión blanca del salar, uno de los paisajes más impactantes de los Andes.",
        image: images.lagoonMirrorPortrait,
      },
      {
        title: "Avistamiento de flamencos",
        text: "Hasta tres especies —flamencos de James, andino y chileno— visitan la laguna. Su presencia nunca está garantizada: es naturaleza, no un espectáculo.",
        image: images.flamingosLagoon,
      },
      {
        title: "Mirador de Caccahuasi",
        text: "Una parada panorámica sobre el salar y el paisaje volcánico andino, con vistas al Pichu Pichu, el Misti y el Ubinas en el horizonte.",
        image: images.llamaHerdSalar,
      },
    ],
  },
  journey: {
    label: "EL RECORRIDO",
    title: "Una mañana, de la oscuridad de la ciudad a la luz blanca",
    intro:
      "Itinerario aproximado. El punto de recogida y la hora exacta de cada parada están aún por confirmar: lo confirmamos todo al reservar.",
    tbc: "Por confirmar",
    image: images.feedingLlamas,
    imageCaption: "Alimentando a las llamas en la parada del desayuno",
    steps: [
      {
        time: "5:30 – 5:45 a.m. (aprox.)",
        title: "Salida desde Arequipa",
        text: "Recojo temprano en un 4x4 turístico y ascenso escénico hacia los Andes.",
      },
      {
        time: "Por confirmar",
        title: "Desayuno con llamas y alpacas",
        text: "Una parada para desayunar en un entorno natural, rodeado de animales. Se paga aparte.",
      },
      {
        time: "Por confirmar",
        title: "Exploración de la laguna de Salinas",
        text: "Camina por la orilla de la laguna salada y admira el paisaje blanco a más de 4.300 m.",
      },
      {
        time: "Por confirmar",
        title: "Observación de flamencos",
        text: "Busca flamencos de James, andinos y chilenos alimentándose en aguas poco profundas.",
      },
      {
        time: "Por confirmar",
        title: "Mirador de Caccahuasi",
        text: "Vistas panorámicas del salar y de los volcanes Pichu Pichu, Misti y Ubinas.",
      },
      {
        time: "~1:00 p.m. (aprox.)",
        title: "Regreso a Arequipa",
        text: "De vuelta en la ciudad antes de que arrecie el viento del altiplano. El trayecto dura unas 2 h 30 por tramo.",
      },
    ],
  },
  landscape: {
    label: "EL PAISAJE",
    title: "Un mundo blanco por encima de las nubes",
    paragraphs: [
      "La laguna de Salinas se extiende en lo alto del altiplano andino; su costra de sal blanca llega hasta el horizonte y cambia con las estaciones: agua como un espejo en los meses húmedos, sal agrietada en los secos.",
      "Desde el mirador de Caccahuasi todo el salar se abre bajo tus pies, con la silueta volcánica del Pichu Pichu, el Misti y el Ubinas vigilando la reserva.",
    ],
    facts: [
      "Más de 4.300 metros sobre el nivel del mar",
      "Volcanes en el horizonte: Pichu Pichu, Misti y Ubinas",
      "Flamencos andinos y aves del altiplano",
      "Salares que cambian con cada estación",
    ],
    image: images.saltMirrorGroup,
    imageCaption: "El espejo de sal de Salinas con los Andes reflejados",
  },
  pricing: {
    label: "PRECIO Y QUÉ INCLUYE",
    title: "Precio claro, sin sorpresas",
    price: "S/ 90",
    priceUnit: "por persona",
    usdNote:
      "Los precios están en soles peruanos. El equivalente en dólares y las tarifas para niños, grupos o tour privado están por confirmar: consúltanos al reservar.",
    includedTitle: "Qué incluye",
    included: ["Transporte turístico (4x4)", "Guía profesional"],
    notIncludedTitle: "Qué no incluye",
    notIncluded: [
      { text: "Desayuno", note: "se paga aparte — precio por confirmar" },
      { text: "Entrada a la laguna", note: "S/ 6 por persona" },
      { text: "Entrada a las aguas termales", note: "precio por confirmar" },
    ],
    paymentsTitle: "Formas de pago",
    payments:
      "Aceptamos todas las formas de pago. Confirmamos contigo el método exacto al reservar.",
    cta: "Reservar ahora",
  },
  booking: {
    label: "RESERVA",
    title: "Reserva directamente por WhatsApp",
    whatsappMessage:
      "¡Hola! Quisiera reservar el tour SALINAS 4x4 EXPERIENCE (Salinas — Desayuno con llamas y alpacas).",
    steps: [
      {
        title: "1 · Escríbenos",
        text: "Envíanos un mensaje por WhatsApp para consultar disponibilidad para tu fecha.",
      },
      {
        title: "2 · Paga el total",
        text: "Se requiere el pago total por adelantado para confirmar tu reserva.",
      },
      {
        title: "3 · Recibe la confirmación",
        text: "Tu reserva queda confirmada en cuanto recibimos el pago.",
      },
    ],
    policyTitle: "Política de cancelación",
    policy: "Las reservas canceladas con menos de 24 horas de anticipación no son reembolsables.",
    policyNote: "Las cancelaciones de última hora y las ausencias no son reembolsables.",
    infoTitle: "Bueno saber",
    info: [
      "Días de operación y tamaño mínimo/máximo del grupo: por confirmar.",
      "Punto de recogida en Arequipa: por confirmar.",
      "El desayuno y las entradas se pagan aparte durante el tour.",
    ],
    cta: "Reservar por WhatsApp",
    ctaPending: "Reserva por WhatsApp próximamente",
    pendingNote:
      "Nuestra línea de reservas por WhatsApp se está configurando y estará disponible aquí muy pronto.",
  },
  tips: {
    label: "CONSEJOS ESENCIALES",
    title: "Prepárate para los Andes",
    items: [
      {
        title: "Altitud",
        points: [
          "Arequipa está a unos 2.300 m; la laguna supera los 4.300 m.",
          "Tómate uno o dos días en Arequipa para aclimatarte antes del tour.",
          "Mantente hidratado, ve despacio y consulta a un profesional de la salud sobre la prevención del mal de altura cuando sea necesario.",
          "El mate de coca o los medicamentos pueden ayudar, pero nada garantiza evitar el mal de altura.",
        ],
      },
      {
        title: "Qué llevar puesto",
        points: [
          "Viste varias capas abrigadas.",
          "Las mañanas pueden estar bajo cero en el altiplano.",
          "Usa zapatos cómodos y cerrados para caminar.",
          "Una chaqueta cortavientos ayuda cuando sale el sol y se levanta el viento.",
        ],
      },
      {
        title: "Protección solar",
        points: [
          "Protector solar de alto SPF: el sol andino es intenso en altura.",
          "Bálsamo labial con protección solar.",
          "Lentes de sol polarizados.",
          "Sombrero o gorra para el salar abierto.",
        ],
      },
    ],
    disclaimer:
      "Estos consejos son orientación general y no sustituyen la consulta con un profesional de la salud.",
  },
  faq: {
    label: "PREGUNTAS FRECUENTES",
    title: "Preguntas frecuentes",
    items: [
      {
        q: "¿Cuánto cuesta el tour a Salinas?",
        a: "S/ 90 por persona, más S/ 6 de entrada a la laguna por persona. El desayuno se paga aparte en el lugar. El equivalente en dólares y las tarifas para niños, grupos o tour privado están por confirmar.",
      },
      {
        q: "¿Qué incluye el precio?",
        a: "Transporte turístico en 4x4 y guía profesional. Todo lo demás —desayuno, entrada a la laguna (S/ 6) y entrada a las aguas termales— se paga aparte.",
      },
      {
        q: "¿El desayuno está incluido?",
        a: "No. La experiencia incluye la parada de desayuno rodeada de llamas y alpacas, pero la comida se paga aparte. El precio del desayuno está por confirmar.",
      },
      {
        q: "¿A qué hora empieza el tour?",
        a: "La salida desde Arequipa es entre las 5:30 y las 5:45 a.m. (aprox.). Regresamos a la ciudad alrededor de la 1:00 p.m.",
      },
      {
        q: "¿Qué debo vestir?",
        a: "Varias capas abrigadas —las mañanas pueden estar bajo cero en el altiplano—, zapatos cómodos para caminar, protector solar, bálsamo labial y lentes de sol polarizados.",
      },
      {
        q: "¿Puedo ver flamencos?",
        a: "Hasta tres especies visitan la laguna: flamencos de James, andino y chileno. Verlos nunca está garantizado: son aves silvestres.",
      },
      {
        q: "¿El tour es apto para personas sensibles a la altura?",
        a: "La laguna está por encima de los 4.300 m, así que la altura es un factor real. Recomendamos aclimatarte primero en Arequipa y consultar a un profesional de la salud antes del tour si eres sensible a la altura.",
      },
      {
        q: "¿Las aguas termales están incluidas?",
        a: "No. La entrada a las aguas termales se paga aparte y su precio está por confirmar.",
      },
      {
        q: "¿Cómo confirmo mi reserva?",
        a: "Las reservas se hacen por WhatsApp y se confirman con el pago total por adelantado. Una vez recibido el pago, tu plaza queda confirmada.",
      },
      {
        q: "¿Cuál es la política de cancelación?",
        a: "Las reservas canceladas con menos de 24 horas de anticipación no son reembolsables. Las cancelaciones de última hora y las ausencias no son reembolsables.",
      },
    ],
  },
  finalCta: {
    title: "Tu próxima aventura andina empieza antes del amanecer.",
    text: "Salinas — Desayuno con llamas y alpacas · S/ 90 por persona",
    cta: "Reserva tu experiencia",
    image: images.travelersTruck,
    imageCaption: "Viajeros celebrando en el 4x4 sobre el salar",
  },
  footer: {
    tagline:
      "Un tour de una mañana en 4x4 desde Arequipa a la laguna de Salinas, con llamas, alpacas y flamencos.",
    navTitle: "Explora",
    contactTitle: "Contacto",
    contactWhatsapp: "WhatsApp",
    contactPending: "WhatsApp, correo y teléfono — próximamente.",
    legalTitle: "Política de reserva",
    legal:
      "Pago total por adelantado. Confirmación al recibir el pago. Las cancelaciones con menos de 24 horas no son reembolsables.",
    rights: "Todos los derechos reservados.",
    creditLine: "Todas las fotografías de esta página son imágenes originales de nuestros tours.",
  },
};
