export interface BusinessData {
  brand: {
    name: string;
    shortName: string;
    tagline: string;
    manifesto: string;
    description: string;
    url: string;
  };
  contact: {
    email: string;
    whatsapp: string; // raw number: "529981689399"
    whatsappUrl: string; // "https://wa.me/529981689399"
    whatsappDisplay: string; // "+52 998 168 9399"
    calBookingUrl?: string; // placeholder
  };
  credentials: {
    iataNumber: string;
    hostAgency: string;
    founderName: string;
    foundedYear: number;
    city: string;
    region: string;
    country: string;
  };
  stats: Array<{
    value: string;
    label: string;
    sublabel: string;
  }>;
  process: Array<{ number: string; title: string; body: string; items?: string[] }>;
  // Proceso operativo de 10 pasos, reutilizado por /grupos-escolares y /equipos-deportivos.
  fullProcess: Array<{ number: string; title: string; body: string }>;
  aboutParagraphs: string[];
  // Imagen del hero de la home. image vacío = degradado de marca como fallback.
  hero: {
    image?: string;
    imageAlt: string;
  };
  services: Array<{
    slug: string; // "grupos-escolares" | "equipos-deportivos" | "ejecutivos"
    eyebrow: string;
    title: string;
    description: string;
    bullets: string[];
    cta: { label: string; href: string };
    featured: boolean; // true = highlighted card
    image?: string; // portada de la tarjeta (temática; reemplazar por foto real)
    imageAlt?: string;
  }>;
  cases: Array<{
    slug: string;
    tag: string;
    title: string;
    client: string;
    date?: string;
    highlights: string;
    image?: string; // placeholder por ahora
    imageAlt?: string;
  }>;
  socialMedia: {
    instagram?: string;
    linkedin?: string;
    facebook?: string;
  };
  seo: {
    defaultOgImage: string;
    siteLocale: string;
    defaultKeywords: string[];
  };
  pages: {
    [slug: string]: {
      title: string;
      description: string;
      keywords?: string[];
      heroImage?: string;
      heroImageAlt?: string;
    };
  };
}

export const business: BusinessData = {
  brand: {
    name: "Poc Chuc",
    shortName: "Poc Chuc",
    tagline: "Viajar bien no es suerte. Depende de quién lo arme.",
    manifesto: "Los viajes que no eliges pero tienes que hacer, armados para que salgan como reloj suizo.",
    description: "Agencia de viajes boutique mexicana especialista en viajes de deber: competencias deportivas, viajes de trabajo recurrentes, obligaciones familiares y profesionales.",
    url: "https://pocchuc.mx",
  },
  contact: {
    email: "roberto@pocchuc.mx",
    whatsapp: "529981689399",
    whatsappUrl: "https://wa.me/529981689399",
    whatsappDisplay: "+52 998 168 9399",
  },
  credentials: {
    iataNumber: "33520476",
    hostAgency: "Fora Travel",
    founderName: "Roberto Calderón Guillemot",
    foundedYear: 2026,
    city: "Guadalajara",
    region: "Jalisco",
    country: "MX",
  },
  stats: [
    { value: "50+", label: "viajes organizados", sublabel: "desde que empezamos" },
    { value: "10+", label: "clientes frecuentes", sublabel: "que regresan con nosotros" },
    { value: "0", label: "incidencias logísticas", sublabel: "en todos los viajes" },
  ],
  process: [
    {
      number: "01",
      title: "Nos cuentas",
      body: "Nos escribes por WhatsApp y una automatización captura lo esencial de tu viaje, sin llamadas:",
      items: ["Destino", "Fechas", "# de personas", "Presupuesto", "No-negociables"],
    },
    {
      number: "02",
      title: "Te proponemos",
      body: "Cotización estándar en 48 h o express en 24 h (+$500 MXN). Ambas incluyen:",
      items: ["2–3 opciones de hospedaje", "Presupuesto desglosado", "Preview del hub digital"],
    },
    {
      number: "03",
      title: "Confirmamos",
      body: "Firma de propuesta, el anticipo acordado para ese viaje, y procedemos a reservas en firme con comprobantes.",
    },
    {
      number: "04",
      title: "Te acompañamos",
      body: "Hub digital con todo el itinerario, documento de contingencias, y soporte vía WhatsApp durante el viaje.",
    },
  ],
  // DRAFT (Sesión 2) — proceso de 10 pasos redactado on-brand, pendiente de validar con Roberto.
  fullProcess: [
    {
      number: "01",
      title: "Llamada de descubrimiento",
      body: "30 minutos para entender destino, fechas, número de personas, presupuesto y no-negociables. Sin compromiso.",
    },
    {
      number: "02",
      title: "Propuesta formal",
      body: "En 48 horas te entregamos 2-3 opciones de hospedaje, presupuesto desglosado y un preview del hub digital. Express en 24 h por $500 MXN adicionales.",
    },
    {
      number: "03",
      title: "Ajustes y confirmación",
      body: "Revisamos la propuesta juntos, afinamos lo que haga falta y cerramos la opción definitiva.",
    },
    {
      number: "04",
      title: "Anticipo y reservas en firme",
      body: "Con la propuesta firmada y el anticipo, bloqueamos hospedaje, vuelos y traslados con comprobantes oficiales.",
    },
    {
      number: "05",
      title: "Recolección de pagos",
      body: "Si aplica depósito directo de padres o integrantes, cada quien paga su parte y recibe su comprobante. El coordinador no carga la colecta.",
    },
    {
      number: "06",
      title: "Hub digital personalizado",
      body: "Armamos el link con todo el viaje — itinerario, vuelos, mapas, contactos y QR de boarding — con la identidad del grupo.",
    },
    {
      number: "07",
      title: "Documento de contingencias",
      body: "Definimos protocolos para los qué-pasa-si: vuelo perdido, enfermedad, falla de proveedor. Con contactos de emergencia por rol.",
    },
    {
      number: "08",
      title: "Briefing previo al viaje",
      body: "Repasamos contigo el itinerario completo y resolvemos dudas antes de salir. Todos saben qué esperar.",
    },
    {
      number: "09",
      title: "Soporte durante el viaje",
      body: "Acompañamiento por WhatsApp durante todo el viaje mientras el grupo está fuera. Cualquier cambio, lo resolvemos en el momento.",
    },
    {
      number: "10",
      title: "Cierre y retroalimentación",
      body: "Al regreso, cerramos cuentas, entregamos facturas pendientes y escuchamos qué mejorar para el próximo viaje.",
    },
  ],
  aboutParagraphs: [
    "Hay viajes que no eliges hacer, pero tienes que hacer sí o sí. Un torneo escolar fuera de la ciudad. Un ejecutivo que presenta en otra plaza. Una boda de prima a la que no puedes faltar. Esos viajes no son escape — son compromiso. Y cada hora que gastas armándolos es una hora que no le dedicas a lo que sí es tu trabajo.",
    "Poc Chuc existe para resolverlos. Te entregamos el viaje completo listo para ejecutar: vuelos, hospedaje, traslados, actividades y un hub digital con todo lo que necesitas en la mano. Tú firmas y supervisas. Nosotros operamos.",
  ],
  // PLACEHOLDER (Sesión 2) — fotografía stock de Unsplash (licencia libre, sin
  // atribución obligatoria) para marcar los slots de imagen. Reemplazar por las
  // fotos finales cambiando solo estas URLs. Todas las imágenes del sitio se
  // controlan desde aquí: hero (abajo), heroImage por página y cases[].image.
  hero: {
    image:
      "https://images.unsplash.com/photo-1647004936856-9ba111b90594?auto=format&fit=crop&w=1920&q=72",
    imageAlt: "Valle de montaña al amanecer entre la niebla",
  },
  services: [
    {
      slug: "grupos-escolares",
      eyebrow: "PRODUCTO FLAGSHIP",
      title: "Grupos escolares y universitarios",
      description: "Para escuelas y universidades que mueven equipos representativos, excursiones académicas o grupos culturales. Hospedaje, traslados, hub digital — y opción de depósito directo de padres de familia para que el coordinador no cargue la colecta.",
      bullets: [
        "Equipos y grupos representativos",
        "10-40 personas por viaje",
        "Depósito directo de padres de familia",
      ],
      cta: { label: "Ver cómo funciona →", href: "/grupos-escolares" },
      featured: true,
      image:
        "https://images.unsplash.com/photo-1758270705657-f28eec1a5694?auto=format&fit=crop&w=1200&q=72",
      imageAlt: "Grupo de estudiantes juntos",
    },
    {
      slug: "equipos-deportivos",
      eyebrow: "CLUBES Y SELECCIONES",
      title: "Equipos deportivos privados",
      description: "Para clubes como Lobos Rugby, selecciones y equipos privados que viajan a torneos nacionales e internacionales. Logística integral del equipo completo, del vuelo a la cancha.",
      bullets: [
        "Clubes y selecciones",
        "Torneos nacionales e internacionales",
        "Logística del equipo completo",
      ],
      cta: { label: "Ver cómo funciona →", href: "/equipos-deportivos" },
      featured: false,
      image:
        "https://images.unsplash.com/photo-1480099225005-2513c8947aec?auto=format&fit=crop&w=1200&q=72",
      imageAlt: "Jugadores de rugby en una melé",
    },
    {
      slug: "ejecutivos",
      eyebrow: "SERVICIO INDIVIDUAL",
      title: "Para ejecutivos que viajan mucho",
      description: "Resolvemos la logística de tus viajes de trabajo con un solo mensaje. Hospedaje, cambios de último minuto, factura a tu empresa o facturas individuales para tu reembolso. Un contacto directo que responde rápido.",
      bullets: [
        "Directivos y gerentes",
        "Reservas recurrentes",
        "Dos modelos de pago disponibles",
      ],
      cta: { label: "Conocer más →", href: "/ejecutivos" },
      featured: false,
      image:
        "https://images.unsplash.com/photo-1768793096346-6d84e93e4195?auto=format&fit=crop&w=1200&q=72",
      imageAlt: "Ejecutivo trabajando con laptop en el aeropuerto",
    },
  ],
  cases: [
    {
      slug: "ciencias-torreon",
      tag: "RUGBY ESCOLAR",
      title: "Instituto de Ciencias · Torreón",
      client: "Instituto de Ciencias",
      date: "octubre 2026",
      highlights: "25 jugadores · 3 noches · Logística integral GDL→TRC",
      image:
        "https://images.unsplash.com/photo-1609921884539-25ebe1c6bd33?auto=format&fit=crop&w=1000&q=72",
      imageAlt: "Valle de montaña con picos nevados",
    },
    {
      slug: "ciencias-la-marquesa",
      tag: "RUGBY ESCOLAR",
      title: "Instituto de Ciencias · La Marquesa",
      client: "Instituto de Ciencias",
      date: "diciembre 2026",
      highlights: "20 jugadores · 4 noches · GDL→CDMX con traslado terrestre",
      image:
        "https://images.unsplash.com/photo-1543510518-9d8afe002596?auto=format&fit=crop&w=1000&q=72",
      imageAlt: "Bosque de pinos entre la niebla",
    },
    {
      slug: "cancun-7s-lobos",
      tag: "TORNEO INTERNACIONAL",
      title: "Cancún 7s · Lobos Rugby",
      client: "Lobos Rugby",
      highlights: "Logística anual del club en su torneo bandera internacional",
      image:
        "https://images.unsplash.com/photo-1630252421399-ddde79af47b3?auto=format&fit=crop&w=1000&q=72",
      imageAlt: "Vista aérea de playa turquesa en Cancún",
    },
  ],
  socialMedia: {},
  seo: {
    defaultOgImage: "/og-default.png",
    siteLocale: "es_MX",
    defaultKeywords: [
      "agencia de viajes mexicana",
      "viajes grupos escolares",
      "viajes equipos deportivos",
      "agencia viajes ejecutivos",
      "logística viajes grupales mexico",
      "agente IATA guadalajara",
    ],
  },
  pages: {
    home: {
      title: "Viajes bien armados para competencias, trabajo y compromisos",
      description: "Agencia de viajes mexicana especialista en viajes de deber: competencias deportivas, viajes de trabajo y compromisos familiares. Cotiza en 48 h, express en 24 h.",
    },
    "grupos-escolares": {
      title: "Viajes para grupos escolares y universitarios",
      description: "Para escuelas y universidades que mueven equipos representativos, excursiones académicas o grupos culturales. Opción de depósito directo de padres de familia.",
      heroImage:
        "https://images.unsplash.com/photo-1539635278303-d4002c07eae3?auto=format&fit=crop&w=1920&q=72",
      heroImageAlt: "Grupo de jóvenes viajeros con mochilas en la montaña",
    },
    "equipos-deportivos": {
      title: "Viajes para equipos deportivos privados y clubes",
      description: "Armamos la logística completa de tu club deportivo: vuelos, hospedaje, traslados, hub digital. Para torneos nacionales e internacionales.",
      heroImage:
        "https://images.unsplash.com/photo-1760163506380-2be2a2f8bf0a?auto=format&fit=crop&w=1920&q=72",
      heroImageAlt: "Estadio lleno de noche durante un partido",
    },
    ejecutivos: {
      title: "Viajes de trabajo para ejecutivos que viajan mucho",
      description: "Resolvemos tus viajes de trabajo con un solo mensaje. Facturamos a tu empresa o facturas individuales para reembolso. Respuesta <4h.",
      heroImage:
        "https://images.unsplash.com/photo-1517400508447-f8dd518b86db?auto=format&fit=crop&w=1920&q=72",
      heroImageAlt: "Viajero frente al tablero de salidas en un aeropuerto",
    },
    "como-trabajamos": {
      title: "Nuestro proceso: cómo armamos cada viaje",
      description: "Un proceso probado en 4 fases: descubrimiento, propuesta, pre-viaje, durante y post. Cotización estándar 48h, express 24h por $500 MXN.",
      heroImage:
        "https://images.unsplash.com/photo-1670166738821-5dd8fa0b302f?auto=format&fit=crop&w=1920&q=72",
      heroImageAlt: "Carretera sinuosa vista desde el aire entre montañas",
    },
    casos: {
      title: "Casos reales de viajes que hemos armado",
      description: "Instituto de Ciencias, Lobos Rugby y más. Viajes reales con logística completa y hubs digitales personalizados.",
    },
    sobre: {
      title: "Sobre Poc Chuc y Roberto Calderón",
      description: "Nacimos ayudando a amigos a viajar bien. Hoy agencia profesional certificada IATA #33520476 vía Fora Travel. Desde Guadalajara.",
    },
    contacto: {
      title: "Cotiza tu viaje · Contacto",
      description: "Cuéntanos tu viaje y te contestamos en menos de 4 horas. Formulario, WhatsApp o agenda una llamada.",
    },
    "aviso-de-privacidad": {
      title: "Aviso de privacidad",
      description: "Aviso de privacidad de Poc Chuc.",
    },
    terminos: {
      title: "Términos y condiciones",
      description: "Términos y condiciones de Poc Chuc.",
    },
  },
};
