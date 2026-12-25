import type { Messages } from "@/data/locales/types";

/**
 * Spanish for Spain and Latin America alike: "tú", and no words that belong to
 * one region. Large numbers use a no-break space, because a comma means a
 * decimal in some countries and a thousand in others.
 */
export const es: Messages = {
  language: {
    code: "es",
    htmlLang: "es",
    ogLocale: "es_ES",
    label: "Español",
    flag: "es",
    dir: "ltr",
    accentLang: "ja",
  },

  ui: {
    meta: {
      title: "Muhammad Qasim — Agentic AI Engineer | Apps MCP y agentes de IA",
      description:
        "Agentic AI Engineer en Karachi, Pakistán. Desarrolla apps MCP, sistemas multiagente y agentes de IA autónomos. 8 proyectos de IA · 6 entregados. 965/1000 en MCP Apps.",
      ogDescription:
        "Sistemas de IA autónomos que funcionan 24/7. 8 proyectos de IA · 6 entregados, más de 200 pruebas superadas, desplegados en la nube.",
      twitterDescription:
        "Sistemas de IA autónomos que funcionan 24/7. 8 proyectos de IA · 6 entregados, más de 200 pruebas, desplegados en la nube.",
      siteName: "Muhammad Qasim — Portafolio",
      imageAlt:
        "Muhammad Qasim — Agentic AI Engineer. Apps MCP, sistemas multiagente, 8 proyectos de IA · 6 entregados.",
    },
    nav: {
      home: "Inicio",
      systems: "Sistemas",
      skills: "Tecnologías",
      about: "Sobre mí",
      achievements: "Logros",
      faq: "Preguntas",
      contact: "Contacto",
      more: "Más",
      closeMenu: "Cerrar menú",
      primaryLabel: "Navegación principal",
      sectionsLabel: "Secciones",
      footerLabel: "Pie de página",
      homeLink: "Muhammad Qasim — inicio",
      language: "Idioma",
    },
    theme: {
      toggle: "Cambiar tema",
      toLight: "Cambiar al modo claro",
      toDark: "Cambiar al modo oscuro",
    },
    preloader: {
      accent: "起動",
      headline: "Construyendo sistemas autónomos",
      status: "ポートフォリオ起動中",
    },
    hero: {
      viewWork: "Ver mis proyectos ↓",
      askAgent: "Preguntar a mi agente de IA",
      downloadCv: "Descargar CV (en inglés)",
    },
    systems: {
      title: "Mis sistemas de IA",
      accent: "実績",
      showEarlier: "Ver trabajos anteriores",
      hideEarlier: "Ocultar trabajos anteriores",
      preview: "Vista previa de {name}",
      live: "Ver en línea",
      private: "Privado",
      privateRepository: "Repositorio privado",
    },
    status: {
      LIVE: "En línea",
      SHIPPED: "Entregado",
      ACTIVE: "En curso",
      APPLIED: "Solicitud enviada",
    },
    skills: { title: "Tecnologías", accent: "技術" },
    about: {
      title: "Sobre mí",
      accent: "自己紹介",
      portrait: "Retrato de Muhammad Qasim",
      current: "En curso",
      program: "Programa:",
    },
    achievements: {
      title: "Logros",
      accent: "実力",
      view: "Ver el certificado de {title}",
      certificate: "Certificado de {title}",
      preview: "Vista previa del certificado de {title}",
      close: "Cerrar certificado",
      viewResult: "Ver el resultado de {title}",
      result: "Resultado de {title}",
      previewResult: "Vista previa del resultado de {title}",
      closeResult: "Cerrar resultado",
      previous: "Logro anterior",
      next: "Logro siguiente",
    },
    faq: { title: "Preguntas frecuentes", accent: "質問" },
    contact: {
      title: "Construyamos algo juntos",
      intro:
        "¿Buscas un ingeniero de IA? ¿Quieres colaborar en un proyecto de agentes? ¿O simplemente saludar? Escríbeme.",
      name: "Nombre",
      email: "Correo electrónico",
      message: "Mensaje",
      send: "Enviar",
      sending: "Enviando…",
      nameRequired: "El nombre es obligatorio",
      emailRequired: "El correo electrónico es obligatorio",
      emailInvalid: "Escribe un correo electrónico válido",
      messageRequired: "El mensaje es obligatorio",
      sent: "Gracias, tu mensaje está en camino.",
      failed: "Algo salió mal. Inténtalo de nuevo.",
      offline: "Problema de conexión. Inténtalo de nuevo.",
      comingSoon: "Próximamente",
      copyEmail: "Copiar correo electrónico",
      emailCopied: "Correo electrónico copiado",
      dismiss: "Cerrar",
    },
    chat: {
      ask: "Pregunta a mi IA",
      hint: "¿Necesitas ayuda? Pregunta a la IA 🤖",
      open: "Abrir chat",
      close: "Cerrar chat",
      windowLabel: "Chat con la IA de Qasim",
      online: "En línea",
      newChat: "Iniciar un chat nuevo",
      newChatShort: "Nuevo",
      minimize: "Minimizar chat",
      footer: "Asistente de IA · solo recuerda esta sesión",
      welcome:
        "Soy el asistente de IA de Qasim. Pregúntame lo que quieras sobre sus proyectos, sus tecnologías o su disponibilidad.",
      tryAsking: "Prueba a preguntar",
      suggestions: [
        "¿Qué sistemas ha creado?",
        "¿Qué tecnologías usa?",
        "¿Está disponible para trabajar?",
        "Háblame de los servidores MCP",
      ],
      placeholder: "Pregunta sobre Qasim…",
      inputLabel: "Escribe tu mensaje",
      send: "Enviar mensaje",
      thinking: "Pensando",
      failed: "(error)",
      retry: "Reintentar",
      contactDirectly: "O contacta directamente con Qasim",
      errors: {
        invalidInput: "Escribe un mensaje.",
        tooLong: "Los mensajes tienen un límite de 500 caracteres.",
        rateLimited:
          "Has alcanzado el límite por hora. Inténtalo de nuevo más tarde.",
        unavailable:
          "La IA no está disponible en este momento. Inténtalo de nuevo más tarde.",
        internal: "Algo salió mal. Inténtalo de nuevo.",
        network: "Error de red. Inténtalo de nuevo.",
        empty: "No se recibió respuesta.",
        interrupted: "La respuesta se interrumpió.",
      },
    },
    footer: {
      note: "Este portafolio incluye un agente de IA. Pregúntale por mi trabajo.",
    },
    errorPage: {
      heading: "¡Vaya!",
      title: "Algo salió mal",
      text: "Se produjo un error inesperado. Puedes intentarlo de nuevo o volver al inicio.",
      retry: "Intentar de nuevo",
      home: "Volver al inicio",
    },
    notFound: {
      title: "Página no encontrada",
      text: "Esta página no existe o ha cambiado de dirección. Vuelve al inicio.",
      home: "Volver al inicio",
    },
  },

  personal: {
    tagline: "Construyo sistemas autónomos, agente a agente",
    location: "Karachi, Pakistán",
    heroDescription:
      "Desarrollo sistemas de IA autónomos que funcionan 24/7: servidores MCP, orquestación multiagente, automatización SaaS y flujos de trabajo con agentes listos para producción.",
    heroMetrics:
      "8 proyectos de IA · 6 entregados · Más de 200 pruebas superadas · Desplegados en la nube",
    aboutBio:
      "Soy Agentic AI Engineer y trabajo desde Karachi, Pakistán. De día ejerzo mi profesión; a todas horas creo sistemas de IA basados en agentes. Actualmente estudio en GIAIC, donde he entregado 6 sistemas de IA listos para producción (agentes autónomos, servidores MCP, automatización SaaS y orquestación nativa de la nube) con Spec-Kit Plus (desarrollo guiado por especificaciones). No me limito a probar tecnologías: entrego productos con ellas.",
    quote: {
      text: "Supera tus límites. Aquí y ahora.",
      attribution: "Yami Sukehiro",
    },
    educationDates: ["2024 – actualidad", "2020 – 2023", "2015 – 2017"],
  },

  systems: {
    "stockroom-inventory": {
      tagline:
        "App MCP de inventario y compras para varias empresas, compatible con Claude y ChatGPT",
      description:
        "Aplicación de Model Context Protocol lista para producción, con arquitectura multiinquilino. Las empresas gestionan productos, proveedores, órdenes de compra y movimientos de inventario en lenguaje natural desde cualquier asistente de IA compatible con MCP. Incluye seguridad a nivel de fila, acceso basado en roles, flujos de aprobación e integración de cobros con Stripe (modo de prueba).",
      metrics: [
        { label: "pruebas automáticas", value: "275" },
        { label: "reglas de arquitectura en CI", value: "9" },
        { label: "entornos", value: "Staging + prod." },
        { label: "aprueba cada publicación", value: "Gerente" },
      ],
      liveLabel: "Servidor MCP",
    },
    xyron: {
      tagline:
        "Operador de PC con IA que habla urdu: asistente de escritorio controlado por voz, capaz de funcionar sin conexión, con más de 100 herramientas del sistema y soporte bilingüe. Finalista nacional del Alibaba Cloud Hackathon.",
      roleBadge: "Cocreador",
      liveLabel: "Demostración",
      metrics: [
        { label: "Herramientas del sistema", value: "100+" },
        { label: "Agentes de IA", value: "9" },
        { label: "Capas de memoria", value: "6" },
        { label: "Finalista entre", value: "16\u00a0000" },
      ],
    },
    "crm-digital-fte": {
      tagline:
        "Agente autónomo que atiende solicitudes de soporte por Gmail, WhatsApp y web, y reconoce al mismo cliente en todos los canales.",
      metrics: [
        { label: "pruebas", value: "101" },
        { label: "herramientas MCP", value: "7" },
        { label: "habilidades del agente", value: "5" },
        { label: "canales", value: "3" },
      ],
    },
    "personal-ai-employee": {
      tagline:
        "Ejecución de tareas 24/7 con Claude Code + Obsidian. Respuesta automática en WhatsApp, órdenes en lenguaje natural e integración con la contabilidad de Odoo.",
      liveLabel: "Demostración",
      metrics: [
        { label: "commits", value: "122" },
        { label: "cobertura de pruebas", value: "97%" },
        { label: "habilidades del agente", value: "7" },
        { label: "servidores MCP", value: "5" },
      ],
    },
    "physical-ai-textbook": {
      tagline: "Plataforma interactiva de educación en IA",
      metrics: [
        { label: "Tipo", value: "Libro de texto" },
        { label: "Plataforma", value: "Docusaurus" },
        { label: "Estado", value: "Publicado" },
      ],
    },
    taskflow: {
      tagline:
        "Evolución en 5 fases: de una aplicación de consola a un sistema desplegado en Kubernetes con arquitectura orientada a eventos.",
      metrics: [
        { label: "fases de evolución", value: "5" },
        { label: "arquitectura", value: "K8s" },
        { label: "patrón", value: "Orientado a eventos" },
      ],
    },
    "factory-de-odoo": {
      tagline:
        "Revisor de arquitectura de un framework de orquestación GSD de más de 33\u00a0200 líneas que genera ERP completos de Odoo a partir de un PRD.",
      roleBadge: "Revisor de arquitectura y asesor de MCP",
      metrics: [
        { label: "líneas de código", value: "33\u00a0200+" },
        { label: "agentes de IA", value: "28" },
        { label: "plantillas", value: "60" },
        { label: "pruebas", value: "4048" },
      ],
    },
    "mcp-native-developer-tool": {
      tagline:
        "Orquestación de varios MCP para automatizar la revisión de PR, la generación de pruebas y la estructura inicial de proyectos, como extensión de Claude Code.",
      metrics: [
        { label: "estado", value: "Propuesto" },
        { label: "alcance", value: "Varios MCP" },
      ],
    },
  },

  earlierWork: {
    "E-commerce FullStack Platform": {
      description:
        "Tienda en línea full-stack avanzada con panel de administración, seguimiento de pedidos, autenticación con Clerk y confirmaciones por correo con SendGrid.",
      category: "Tienda en línea",
    },
    "Chicken E-commerce Website": {
      description:
        "Plataforma dinámica de comercio electrónico con panel de administración para gestionar productos, pedidos, analíticas y mensajes directos de clientes.",
      category: "Tienda en línea",
    },
    "Dynamic Blog Platform": {
      description:
        "Blog moderno y adaptable, con creación y gestión sencilla de contenido mediante un CMS headless.",
      category: "Blog y CMS",
    },
    "Hackathon E-commerce Website": {
      description:
        "Tienda en línea adaptable, diseñada a partir de un prototipo de Figma, con gestión dinámica de productos.",
      category: "Tienda en línea",
    },
    "Dawat Nama — Wedding Invitation Website": {
      description:
        "Invitación de boda bilingüe con estilo cinematográfico, pensada primero para el teléfono: animación de sobre, fecha que se descubre al raspar, pétalos que caen y confirmación de asistencia. Creada para un evento familiar real.",
      category: "Aplicación web",
    },
  },

  achievements: {
    "Build and Sell MCP Apps (CCDV-F Bootcamp Part I)": {
      date: "Diciembre de 2026",
      description:
        "Completé los 21 pasos del bootcamp MCP Apps de Panaversity. Desarrollé y desplegué una aplicación MCP multiinquilino en producción, calificada por The AI Examination Board. La puntuación se puede verificar de forma independiente en la clasificación pública.",
      links: ["Ver el trabajo presentado", "Ver la clasificación oficial"],
    },
    "Panaversity Certified Associate Foundations (PCAO-F)": {
      date: "Octubre de 2026",
      highlight: "816/1000, aprobado (mínimo para aprobar: 720)",
    },
    "AI Hackathon National Finalist": {
      date: "Octubre de 2026",
      highlight: "Entre los 300 mejores de 16\u00a0000 inscripciones",
    },
    "OpenClaw with General Agents": { date: "Julio de 2026" },
    "Prompt & Context Engineering: Level 1 Developer": {
      date: "Enero de 2026",
    },
  },

  faqs: [
    {
      question: "¿En qué te especializas?",
      answer:
        "Desarrollo sistemas de IA basados en agentes y listos para producción: servidores MCP, orquestación multiagente y flujos de trabajo con agentes autónomos que funcionan 24/7.",
    },
    {
      question: "¿Qué tecnologías usas?",
      answer:
        "Python, TypeScript, FastAPI, Next.js, OpenAI Agents SDK, Claude Code, MCP (Model Context Protocol), Docker, Kubernetes, Kafka y Oracle Cloud.",
    },
    {
      question: "¿Estás disponible para un empleo o proyectos freelance?",
      answer:
        "Estoy abierto a oportunidades y colaboraciones en ingeniería de IA. Escríbeme desde el formulario de contacto o por LinkedIn.",
    },
    {
      question: "¿Cuál es tu metodología de desarrollo?",
      answer:
        "Uso Spec-Kit Plus (desarrollo guiado por especificaciones), un ciclo estructurado: constitution → specify → plan → tasks → implement. Pruebo cada sistema que entrego.",
    },
    {
      question: "¿Cuál ha sido tu mayor logro?",
      answer:
        "Llegar a la final nacional del Alibaba Cloud AI Hackathon Pakistan 2026 con Xyron: entre 16\u00a0000 inscripciones, fuimos uno de los 300 finalistas y lo presentamos en el Pakistan-China Friendship Center de Islamabad.",
    },
    {
      question: "¿Qué es Xyron?",
      answer:
        "Xyron es un asistente de IA para PC con Windows, controlado por voz y capaz de funcionar sin conexión, con más de 100 herramientas del sistema, 9 agentes especializados, memoria de 6 capas y soporte bilingüe en urdu e inglés. Lo creé junto con Tayyab Aziz.",
    },
  ],

  skills: {
    "ai-agents": { label: "IA y agentes", kanji: "知能" },
    "languages-frameworks": { label: "Lenguajes y frameworks", kanji: "言語" },
    "infrastructure-devops": {
      label: "Infraestructura y DevOps",
      kanji: "基盤",
    },
    "data-storage": { label: "Datos y almacenamiento", kanji: "情報" },
    frontend: { label: "Desarrollo frontend", kanji: "画面" },
  },
};
