import type { Messages } from "@/data/locales/types";

/**
 * Modern Standard Arabic with the digits 0-9. Names of people, projects and
 * technologies stay in Latin letters. `\u200f` (right-to-left mark) follows a
 * comma or full stop between two Latin names: without it the browser would lay
 * the whole list out from left to right.
 */
export const ar: Messages = {
  language: {
    code: "ar",
    htmlLang: "ar",
    ogLocale: "ar_AR",
    label: "العربية",
    flag: "ar",
    dir: "rtl",
    accentLang: "ja",
  },

  ui: {
    meta: {
      title:
        "Muhammad Qasim — Agentic AI Engineer | تطبيقات MCP ووكلاء الذكاء الاصطناعي",
      description:
        "Agentic AI Engineer في كراتشي، باكستان، يطوّر تطبيقات MCP وأنظمة متعددة الوكلاء ووكلاء ذكاء اصطناعي مستقلين. 8 مشاريع ذكاء اصطناعي · 6 منجزة. حصل على 965/1000 في MCP Apps.",
      ogDescription:
        "أنظمة ذكاء اصطناعي ذاتية التشغيل تعمل على مدار الساعة طوال أيام الأسبوع. 8 مشاريع ذكاء اصطناعي · 6 منجزة، وأكثر من 200 اختبار ناجح، ومنشورة على السحابة.",
      twitterDescription:
        "أنظمة ذكاء اصطناعي ذاتية التشغيل تعمل على مدار الساعة طوال أيام الأسبوع. 8 مشاريع ذكاء اصطناعي · 6 منجزة، وأكثر من 200 اختبار، ومنشورة على السحابة.",
      siteName: "Muhammad Qasim — معرض الأعمال",
      imageAlt:
        "Muhammad Qasim — Agentic AI Engineer. تطبيقات MCP، وأنظمة متعددة الوكلاء، و8 مشاريع ذكاء اصطناعي · 6 منجزة.",
    },
    nav: {
      home: "الرئيسية",
      systems: "الأنظمة",
      skills: "التقنيات",
      about: "نبذة عني",
      achievements: "الإنجازات",
      faq: "الأسئلة الشائعة",
      contact: "تواصل معي",
      more: "المزيد",
      closeMenu: "إغلاق القائمة",
      primaryLabel: "التنقل الرئيسي",
      sectionsLabel: "الأقسام",
      footerLabel: "تذييل الصفحة",
      homeLink: "Muhammad Qasim — الصفحة الرئيسية",
      language: "اللغة",
    },
    theme: {
      toggle: "تبديل المظهر",
      toLight: "التبديل إلى الوضع الفاتح",
      toDark: "التبديل إلى الوضع الداكن",
    },
    preloader: {
      accent: "起動",
      headline: "بناء أنظمة ذاتية التشغيل",
      status: "ポートフォリオ起動中",
    },
    hero: {
      viewWork: "شاهد أعمالي ↓",
      askAgent: "اسأل وكيلي الذكي",
      downloadCv: "تنزيل السيرة الذاتية (بالإنجليزية)",
    },
    systems: {
      title: "أنظمتي في الذكاء الاصطناعي",
      accent: "実績",
      showEarlier: "عرض الأعمال السابقة",
      hideEarlier: "إخفاء الأعمال السابقة",
      preview: "معاينة {name}",
      live: "زيارة الموقع",
      private: "خاص",
      privateRepository: "مستودع خاص",
    },
    status: {
      LIVE: "متاح الآن",
      SHIPPED: "منجز",
      ACTIVE: "قيد العمل",
      APPLIED: "تم التقديم",
    },
    skills: { title: "التقنيات", accent: "技術" },
    about: {
      title: "نبذة عني",
      accent: "自己紹介",
      portrait: "صورة Muhammad Qasim",
      current: "مستمر",
      program: "البرنامج:",
    },
    achievements: {
      title: "الإنجازات",
      accent: "実力",
      view: "عرض شهادة {title}",
      certificate: "شهادة {title}",
      preview: "معاينة شهادة {title}",
      close: "إغلاق الشهادة",
      viewResult: "عرض نتيجة {title}",
      result: "نتيجة {title}",
      previewResult: "معاينة نتيجة {title}",
      closeResult: "إغلاق النتيجة",
      previous: "الإنجاز السابق",
      next: "الإنجاز التالي",
    },
    faq: { title: "الأسئلة الشائعة", accent: "質問" },
    contact: {
      title: "لنبنِ شيئًا معًا",
      intro:
        "هل تبحث عن مهندس ذكاء اصطناعي؟ هل ترغب في التعاون على مشروع وكلاء؟ أم تودّ إلقاء السلام فحسب؟ راسلني.",
      name: "الاسم",
      email: "البريد الإلكتروني",
      message: "الرسالة",
      send: "إرسال",
      sending: "جارٍ الإرسال…",
      nameRequired: "الاسم مطلوب",
      emailRequired: "البريد الإلكتروني مطلوب",
      emailInvalid: "يرجى إدخال بريد إلكتروني صحيح",
      messageRequired: "الرسالة مطلوبة",
      sent: "شكرًا لك، رسالتك في طريقها إليّ.",
      failed: "حدث خطأ ما. يرجى المحاولة مرة أخرى.",
      offline: "توجد مشكلة في الاتصال. يرجى المحاولة مرة أخرى.",
      comingSoon: "قريبًا",
      copyEmail: "نسخ عنوان البريد الإلكتروني",
      emailCopied: "تم نسخ عنوان البريد الإلكتروني",
      dismiss: "إغلاق",
    },
    chat: {
      ask: "اسأل مساعد Qasim",
      hint: "هل تحتاج إلى مساعدة؟ اسأل الذكاء الاصطناعي 🤖",
      open: "فتح المحادثة",
      close: "إغلاق المحادثة",
      windowLabel: "محادثة مع مساعد Qasim الذكي",
      online: "متصل",
      newChat: "بدء محادثة جديدة",
      newChatShort: "جديدة",
      minimize: "تصغير المحادثة",
      footer: "مساعد ذكاء اصطناعي · يتذكر هذه الجلسة فقط",
      welcome:
        "أنا مساعد الذكاء الاصطناعي الخاص بـ Qasim. اسألني عن مشاريعه أو التقنيات التي يستخدمها أو مدى تفرغه للعمل.",
      tryAsking: "أسئلة مقترحة",
      suggestions: [
        "ما الأنظمة التي بناها؟",
        "ما التقنيات التي يستخدمها؟",
        "هل هو متاح للعمل؟",
        "أخبرني عن خوادم MCP",
      ],
      placeholder: "اسأل عن أعمال Qasim…",
      inputLabel: "اكتب رسالتك",
      send: "إرسال الرسالة",
      thinking: "جارٍ التفكير",
      failed: "(فشل الإرسال)",
      retry: "إعادة المحاولة",
      contactDirectly: "أو تواصل مع Qasim مباشرة",
      errors: {
        invalidInput: "يرجى كتابة رسالة.",
        tooLong: "الحد الأقصى للرسالة هو 500 حرف.",
        rateLimited: "لقد بلغت الحد المسموح به في الساعة. يرجى المحاولة لاحقًا.",
        unavailable: "المساعد الذكي غير متاح مؤقتًا. يرجى المحاولة لاحقًا.",
        internal: "حدث خطأ ما. يرجى المحاولة مرة أخرى.",
        network: "خطأ في الشبكة. يرجى المحاولة مرة أخرى.",
        empty: "لم يصل أي رد.",
        interrupted: "انقطع الرد.",
      },
    },
    footer: {
      note: "يضم هذا الموقع وكيل ذكاء اصطناعي. اسأله عن أعمالي.",
    },
    errorPage: {
      heading: "عذرًا",
      title: "حدث خطأ ما",
      text: "حدث خطأ غير متوقع. يمكنك المحاولة مرة أخرى أو العودة إلى الصفحة الرئيسية.",
      retry: "إعادة المحاولة",
      home: "العودة إلى الرئيسية",
    },
    notFound: {
      title: "الصفحة غير موجودة",
      text: "هذه الصفحة غير موجودة أو تم نقلها. يمكنك العودة إلى الصفحة الرئيسية.",
      home: "العودة إلى الرئيسية",
    },
  },

  personal: {
    tagline: "أبني أنظمة ذاتية التشغيل، وكيلًا تلو الآخر",
    location: "كراتشي، باكستان",
    heroDescription:
      "أطوّر أنظمة ذكاء اصطناعي ذاتية التشغيل تعمل على مدار الساعة طوال أيام الأسبوع: خوادم MCP، وتنسيق الوكلاء المتعددين، وأتمتة خدمات SaaS، ومسارات عمل قائمة على الوكلاء وجاهزة للإنتاج.",
    heroMetrics: "8 مشاريع ذكاء اصطناعي · 6 منجزة · أكثر من 200 اختبار ناجح · منشورة على السحابة",
    aboutBio:
      "أنا Agentic AI Engineer مقيم في كراتشي، باكستان. أمارس مهنتي نهارًا، وأبني أنظمة الذكاء الاصطناعي القائمة على الوكلاء في كل وقت. أدرس حاليًا في GIAIC، حيث أنجزت 6 أنظمة ذكاء اصطناعي جاهزة للإنتاج، تشمل وكلاء مستقلين وخوادم MCP وأتمتة خدمات SaaS والتنسيق المصمَّم للسحابة، باستخدام Spec-Kit Plus (التطوير الموجَّه بالمواصفات). لا أكتفي بتجربة التقنيات، بل أحوّلها إلى منتجات.",
    quote: {
      text: "تجاوز حدودك. هنا والآن.",
      attribution: "يامي سوكيهيرو",
    },
    educationDates: ["2024 – الآن", "2020 – 2023", "2015 – 2017"],
  },

  systems: {
    "stockroom-inventory": {
      tagline:
        "تطبيق MCP لإدارة المخزون والمشتريات لعدة شركات، يعمل مع Claude وChatGPT",
      description:
        "تطبيق جاهز للإنتاج مبني على Model Context Protocol ببنية متعددة المستأجرين. تدير الشركات المنتجات والموردين وأوامر الشراء وحركة المخزون باللغة الطبيعية عبر أي مساعد ذكاء اصطناعي متوافق مع MCP. يتضمن أمانًا على مستوى الصفوف، وصلاحيات وصول حسب الدور، ومسارات موافقة، وتكاملًا مع مدفوعات Stripe (وضع الاختبار).",
      metrics: [
        { label: "اختبارات آلية", value: "275" },
        { label: "قواعد للبنية في CI", value: "9" },
        { label: "بيئات الإصدار", value: "تجريبية + إنتاج" },
        { label: "شرط الإصدار", value: "موافقة المدير" },
      ],
      liveLabel: "خادم MCP",
    },
    xyron: {
      tagline:
        "مشغّل حاسوب بالذكاء الاصطناعي يتحدث الأردية: مساعد لسطح المكتب يعتمد على الصوت أولًا ويمكنه العمل دون اتصال بالإنترنت، مع أكثر من 100 أداة للنظام ودعم للغتين. متأهل إلى النهائي الوطني في Alibaba Cloud Hackathon.",
      roleBadge: "شريك في التطوير",
      liveLabel: "عرض توضيحي",
      metrics: [
        { label: "أدوات النظام", value: "100+" },
        { label: "وكلاء الذكاء الاصطناعي", value: "9" },
        { label: "طبقات الذاكرة", value: "6" },
        { label: "إجمالي التسجيلات", value: "16,000" },
      ],
    },
    "crm-digital-fte": {
      tagline:
        "وكيل مستقل يعالج طلبات الدعم عبر Gmail وWhatsApp والويب، ويتعرّف على العميل نفسه عبر مختلف القنوات.",
      metrics: [
        { label: "اختبارات", value: "101" },
        { label: "أدوات MCP", value: "7" },
        { label: "مهارات الوكيل", value: "5" },
        { label: "قنوات", value: "3" },
      ],
    },
    "personal-ai-employee": {
      tagline:
        "تنفيذ المهام على مدار الساعة طوال أيام الأسبوع باستخدام Claude Code + Obsidian. رد تلقائي على WhatsApp، وأوامر باللغة الطبيعية، وتكامل مع محاسبة Odoo.",
      liveLabel: "عرض توضيحي",
      metrics: [
        { label: "إيداعات Git", value: "122" },
        { label: "تغطية الاختبارات", value: "97%" },
        { label: "مهارات الوكيل", value: "7" },
        { label: "خوادم MCP", value: "5" },
      ],
    },
    "physical-ai-textbook": {
      tagline: "منصة تفاعلية لتعليم الذكاء الاصطناعي",
      metrics: [
        { label: "النوع", value: "كتاب دراسي" },
        { label: "المنصة", value: "Docusaurus" },
        { label: "الحالة", value: "منشور" },
      ],
    },
    taskflow: {
      tagline:
        "تطوّر عبر 5 مراحل من تطبيق سطر أوامر إلى نظام منشور على Kubernetes ببنية قائمة على الأحداث.",
      metrics: [
        { label: "مراحل التطوّر", value: "5" },
        { label: "البنية", value: "K8s" },
        { label: "النمط", value: "قائم على الأحداث" },
      ],
    },
    "factory-de-odoo": {
      tagline:
        "مراجعة بنية إطار عمل GSD للتنسيق يضم أكثر من 33,200 سطر، ويُنشئ أنظمة Odoo ERP كاملة انطلاقًا من وثيقة PRD.",
      roleBadge: "مراجع البنية البرمجية ومستشار MCP",
      metrics: [
        { label: "أسطر برمجية", value: "33,200+" },
        { label: "وكلاء الذكاء الاصطناعي", value: "28" },
        { label: "قوالب", value: "60" },
        { label: "اختبارات", value: "4,048" },
      ],
    },
    "mcp-native-developer-tool": {
      tagline:
        "تنسيق عدة خوادم MCP لأتمتة مراجعة طلبات الدمج وتوليد الاختبارات وتجهيز هياكل المشاريع، امتدادًا لقدرات Claude Code.",
      metrics: [
        { label: "الحالة", value: "مقترح" },
        { label: "النطاق", value: "عدة خوادم MCP" },
      ],
    },
  },

  earlierWork: {
    "E-commerce FullStack Platform": {
      description:
        "متجر إلكتروني متكامل ومتقدم يضم لوحة إدارة، وتتبعًا للطلبات، وتسجيل دخول عبر Clerk، ورسائل تأكيد بالبريد عبر SendGrid.",
      category: "تجارة إلكترونية",
    },
    "Chicken E-commerce Website": {
      description:
        "منصة تجارة إلكترونية ديناميكية بلوحة إدارة للمنتجات والطلبات والتحليلات ورسائل العملاء المباشرة.",
      category: "تجارة إلكترونية",
    },
    "Dynamic Blog Platform": {
      description:
        "مدونة حديثة متجاوبة مع مختلف الشاشات، مع إنشاء المحتوى وإدارته بسهولة عبر نظام CMS منفصل عن الواجهة.",
      category: "مدونة ونظام CMS",
    },
    "Hackathon E-commerce Website": {
      description:
        "متجر إلكتروني متجاوب مع مختلف الشاشات، صُمم انطلاقًا من نموذج أولي في Figma، مع إدارة ديناميكية للمنتجات.",
      category: "تجارة إلكترونية",
    },
    "Dawat Nama — Wedding Invitation Website": {
      description:
        "دعوة زفاف بلغتين بأسلوب سينمائي، صُممت للهاتف أولًا، مع ظرف متحرك، وتاريخ يظهر بالكشط، وبتلات متساقطة، وتأكيد للحضور. أُنشئت لمناسبة عائلية حقيقية.",
      category: "تطبيق ويب",
    },
  },

  achievements: {
    "Build and Sell MCP Apps (CCDV-F Bootcamp Part I)": {
      date: "ديسمبر 2026",
      description:
        "أكملت جميع خطوات البناء، وعددها 21، في برنامج MCP Apps التدريبي المكثف من Panaversity. طوّرت ونشرت تطبيق MCP متعدد المستأجرين في بيئة الإنتاج، وقيّمه The AI Examination Board. يمكن التحقق من النتيجة بشكل مستقل في الترتيب المنشور علنًا.",
      links: ["عرض العمل المقدَّم", "عرض الترتيب الرسمي"],
    },
    "Panaversity Certified Associate Foundations (PCAO-F)": {
      date: "أكتوبر 2026",
      highlight: "اجتزت الاختبار بدرجة 816/1000 (درجة النجاح 720)",
    },
    "AI Hackathon National Finalist": {
      date: "أكتوبر 2026",
      highlight: "ضمن أفضل 300 من بين 16,000 تسجيل",
    },
    "OpenClaw with General Agents": { date: "يوليو 2026" },
    "Prompt & Context Engineering: Level 1 Developer": {
      date: "يناير 2026",
    },
  },

  faqs: [
    {
      question: "ما مجال تخصصك؟",
      answer:
        "أطوّر أنظمة ذكاء اصطناعي قائمة على الوكلاء وجاهزة للإنتاج: خوادم MCP، وتنسيق الوكلاء المتعددين، ومسارات عمل لوكلاء مستقلين تعمل على مدار الساعة طوال أيام الأسبوع.",
    },
    {
      question: "ما التقنيات التي تستخدمها؟",
      answer:
        "Python،\u200f TypeScript،\u200f FastAPI،\u200f Next.js،\u200f OpenAI Agents SDK،\u200f Claude Code،\u200f MCP (Model Context Protocol)،\u200f Docker،\u200f Kubernetes،\u200f Kafka،\u200f Oracle Cloud.",
    },
    {
      question: "هل أنت متاح للتوظيف أو العمل الحر؟",
      answer:
        "أرحّب بفرص العمل والتعاون في هندسة الذكاء الاصطناعي. راسلني عبر نموذج التواصل أو عبر LinkedIn.",
    },
    {
      question: "ما منهجيتك في التطوير؟",
      answer:
        "أستخدم Spec-Kit Plus (التطوير الموجَّه بالمواصفات)، وهو دورة منظمة تتبع الخطوات: constitution → specify → plan → tasks → implement. وأختبر كل نظام أنجزه.",
    },
    {
      question: "ما أكبر إنجاز حققته؟",
      answer:
        "الوصول إلى النهائي الوطني في Alibaba Cloud AI Hackathon Pakistan 2026 بمشروع Xyron، إذ اختير ضمن أفضل 300 متأهل من بين 16,000 تسجيل، وعُرض في Pakistan-China Friendship Center في إسلام آباد.",
    },
    {
      question: "ما هو Xyron؟",
      answer:
        "Xyron مساعد ذكاء اصطناعي لأجهزة Windows يعتمد على الصوت أولًا ويمكنه العمل دون اتصال بالإنترنت، ويضم أكثر من 100 أداة للنظام و9 وكلاء متخصصين وذاكرة من 6 طبقات، ويدعم الأردية والإنجليزية. طوّرته بالاشتراك مع Tayyab Aziz.",
    },
  ],

  skills: {
    "ai-agents": { label: "الذكاء الاصطناعي والوكلاء", kanji: "知能" },
    "languages-frameworks": { label: "اللغات وأطر العمل", kanji: "言語" },
    "infrastructure-devops": { label: "البنية التحتية وDevOps", kanji: "基盤" },
    "data-storage": { label: "البيانات والتخزين", kanji: "情報" },
    frontend: { label: "الواجهات الأمامية", kanji: "画面" },
  },
};
