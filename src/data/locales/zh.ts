import type { Messages } from "@/data/locales/types";

/** Simplified Chinese. Names of people, projects and tools stay in English. */
export const zh: Messages = {
  language: {
    code: "zh",
    htmlLang: "zh-Hans",
    ogLocale: "zh_CN",
    label: "简体中文",
    flag: "cn",
    dir: "ltr",
  },

  ui: {
    meta: {
      title: "Muhammad Qasim — Agentic AI Engineer | MCP 应用与 AI 智能体开发",
      description:
        "来自巴基斯坦卡拉奇的 Agentic AI Engineer，开发 MCP 应用、多智能体系统和自主 AI 智能体。8 个 AI 项目 · 已交付 6 个，MCP Apps 得分 965/1000。",
      ogDescription:
        "7×24 小时运行的自主 AI 系统。8 个 AI 项目 · 已交付 6 个，通过 200+ 项测试，部署在云端。",
      twitterDescription:
        "7×24 小时运行的自主 AI 系统。8 个 AI 项目 · 已交付 6 个，200+ 项测试，部署在云端。",
      siteName: "Muhammad Qasim — 作品集",
      imageAlt:
        "Muhammad Qasim — Agentic AI Engineer。MCP 应用、多智能体系统，8 个 AI 项目 · 已交付 6 个。",
    },
    nav: {
      home: "首页",
      systems: "项目",
      skills: "技能",
      about: "关于",
      achievements: "成就",
      faq: "常见问题",
      contact: "联系",
      more: "更多",
      closeMenu: "关闭菜单",
      primaryLabel: "主导航",
      sectionsLabel: "页面版块",
      footerLabel: "页脚",
      homeLink: "Muhammad Qasim — 首页",
      language: "语言",
    },
    theme: {
      toggle: "切换主题",
      toLight: "切换到浅色模式",
      toDark: "切换到深色模式",
    },
    preloader: {
      accent: "启动",
      headline: "构建自主系统",
      status: "作品集启动中",
    },
    hero: {
      viewWork: "查看我的项目 ↓",
      askAgent: "向我的 AI 智能体提问",
      downloadCv: "下载简历（英文）",
    },
    systems: {
      title: "我的 AI 系统",
      accent: "成果",
      showEarlier: "查看早期作品",
      hideEarlier: "收起早期作品",
      preview: "{name} 预览图",
      live: "在线访问",
      private: "私有",
      privateRepository: "私有仓库",
    },
    status: {
      LIVE: "运行中",
      SHIPPED: "已交付",
      ACTIVE: "进行中",
      APPLIED: "已申请",
    },
    skills: { title: "技术栈", accent: "技术" },
    about: {
      title: "关于我",
      accent: "简介",
      portrait: "Muhammad Qasim 的照片",
      current: "在读",
      program: "课程：",
    },
    achievements: {
      title: "成就与证书",
      accent: "实力",
      view: "查看 {title} 证书",
      certificate: "{title} 证书",
      preview: "{title} 证书预览图",
      close: "关闭证书",
      viewResult: "查看 {title} 考试成绩",
      result: "{title} 考试成绩",
      previewResult: "{title} 考试成绩预览图",
      closeResult: "关闭考试成绩",
      previous: "上一项成就",
      next: "下一项成就",
    },
    faq: { title: "常见问题", accent: "问答" },
    contact: {
      title: "一起做点什么吧",
      intro:
        "正在寻找 AI 工程师？想合作开发智能体项目？或者只是想打个招呼？欢迎给我留言。",
      name: "姓名",
      email: "电子邮箱",
      message: "留言",
      send: "发送",
      sending: "发送中…",
      nameRequired: "请填写姓名",
      emailRequired: "请填写电子邮箱",
      emailInvalid: "请填写有效的电子邮箱",
      messageRequired: "请填写留言内容",
      sent: "谢谢，您的留言已发送。",
      failed: "出现问题，请重试。",
      offline: "网络异常，请重试。",
      comingSoon: "即将推出",
      copyEmail: "复制邮箱地址",
      emailCopied: "已复制邮箱地址",
      dismiss: "关闭",
    },
    chat: {
      ask: "向 Qasim 的 AI 提问",
      hint: "需要帮助？问问 AI 🤖",
      open: "打开聊天",
      close: "关闭聊天",
      windowLabel: "与 Qasim 的 AI 聊天",
      online: "在线",
      newChat: "开始新的聊天",
      newChatShort: "新聊天",
      minimize: "最小化聊天",
      footer: "AI 助手 · 仅在本次会话中保留记录",
      welcome:
        "我是 Qasim 的 AI 助手。关于他的项目、技术栈或合作意向，欢迎随时提问。",
      tryAsking: "可以这样问",
      suggestions: [
        "他开发过哪些系统？",
        "他使用哪些技术？",
        "可以聘请他吗？",
        "请介绍一下 MCP 服务器",
      ],
      placeholder: "询问 Qasim 的工作…",
      inputLabel: "输入消息",
      send: "发送消息",
      thinking: "思考中",
      failed: "（失败）",
      retry: "重试",
      contactDirectly: "或直接联系 Qasim",
      errors: {
        invalidInput: "请输入消息。",
        tooLong: "消息最多 500 个字符。",
        rateLimited: "已达到每小时上限，请稍后再试。",
        unavailable: "AI 暂时无法使用，请稍后再试。",
        internal: "出现问题，请重试。",
        network: "网络错误，请重试。",
        empty: "没有收到回复。",
        interrupted: "回复中断。",
      },
    },
    footer: {
      note: "本作品集内置了 AI 智能体，欢迎向它了解我的工作。",
    },
    errorPage: {
      heading: "出错了",
      title: "出现问题",
      text: "发生了意外错误。您可以重试，或返回首页。",
      retry: "重试",
      home: "返回首页",
    },
    notFound: {
      title: "找不到页面",
      text: "此页面不存在或已移动，请返回首页。",
      home: "返回首页",
    },
  },

  personal: {
    tagline: "从一个个智能体开始，构建自主系统",
    location: "巴基斯坦卡拉奇",
    heroDescription:
      "我开发 7×24 小时运行的自主 AI 系统，包括 MCP 服务器、多智能体编排、SaaS 自动化，以及生产级智能体工作流。",
    heroMetrics: "8 个 AI 项目 · 已交付 6 个 · 通过 200+ 项测试 · 部署在云端",
    aboutBio:
      "我是一名 Agentic AI Engineer，常驻巴基斯坦卡拉奇。白天上班，其余时间持续构建智能体 AI 系统。目前就读于 GIAIC，并使用 Spec-Kit Plus（规范驱动开发）交付了 6 个生产级 AI 系统，涵盖自主智能体、MCP 服务器、SaaS 自动化和云原生编排。对于技术，我不止于尝试，而是真正交付。",
    quote: {
      text: "突破极限，就在此时，就在此地。",
      attribution: "夜见介大",
    },
    educationDates: ["2024 – 至今", "2020 – 2023", "2015 – 2017"],
  },

  systems: {
    "stockroom-inventory": {
      tagline: "适用于 Claude 和 ChatGPT 的多公司库存与采购 MCP 应用",
      description:
        "采用多租户架构的生产级 Model Context Protocol 应用。各公司可通过任何兼容 MCP 的 AI 助手，用自然语言管理产品、供应商、采购订单和库存变动。具备行级安全、基于角色的访问控制、审批流程，并集成 Stripe 计费（测试模式）。",
      metrics: [
        { label: "自动化测试", value: "275" },
        { label: "CI 架构规则", value: "9" },
        { label: "发布环境", value: "预发布+生产" },
        { label: "发布条件", value: "经理审批" },
      ],
      liveLabel: "MCP 服务器",
    },
    xyron: {
      tagline:
        "会说乌尔都语的 AI 电脑操作助手。以语音为主、可离线使用的桌面助手，提供 100+ 个系统工具并支持双语。Alibaba Cloud Hackathon 全国决赛入围者。",
      roleBadge: "共同开发者",
      liveLabel: "演示",
      metrics: [
        { label: "系统工具", value: "100+" },
        { label: "AI 智能体", value: "9" },
        { label: "记忆层", value: "6" },
        { label: "报名总数", value: "16,000" },
      ],
    },
    "crm-digital-fte": {
      tagline:
        "处理来自 Gmail、WhatsApp 和网页的支持工单的自主智能体，可跨渠道识别同一位客户。",
      metrics: [
        { label: "测试", value: "101" },
        { label: "MCP 工具", value: "7" },
        { label: "智能体技能", value: "5" },
        { label: "渠道", value: "3" },
      ],
    },
    "personal-ai-employee": {
      tagline:
        "使用 Claude Code + Obsidian，7×24 小时执行任务。支持 WhatsApp 自动回复、自然语言指令和 Odoo 会计集成。",
      liveLabel: "演示",
      metrics: [
        { label: "提交", value: "122" },
        { label: "测试覆盖率", value: "97%" },
        { label: "智能体技能", value: "7" },
        { label: "MCP 服务器", value: "5" },
      ],
    },
    "physical-ai-textbook": {
      tagline: "互动式 AI 教育平台",
      metrics: [
        { label: "类型", value: "教科书" },
        { label: "平台", value: "Docusaurus" },
        { label: "状态", value: "已发布" },
      ],
    },
    taskflow: {
      tagline:
        "历经 5 个阶段，从控制台应用演进为部署在 Kubernetes 上、采用事件驱动架构的系统。",
      metrics: [
        { label: "演进阶段", value: "5" },
        { label: "架构", value: "K8s" },
        { label: "模式", value: "事件驱动" },
      ],
    },
    "factory-de-odoo": {
      tagline:
        "为一个超过 33,200 行代码的 GSD 编排框架担任架构评审，该框架可根据 PRD 生成完整的 Odoo ERP。",
      roleBadge: "架构评审与 MCP 顾问",
      metrics: [
        { label: "代码行数", value: "33,200+" },
        { label: "AI 智能体", value: "28" },
        { label: "模板", value: "60" },
        { label: "测试", value: "4,048" },
      ],
    },
    "mcp-native-developer-tool": {
      tagline:
        "编排多个 MCP，自动完成 PR 评审、测试生成和项目脚手架搭建，扩展 Claude Code 的能力。",
      metrics: [
        { label: "状态", value: "已提案" },
        { label: "范围", value: "多 MCP" },
      ],
    },
  },

  earlierWork: {
    "E-commerce FullStack Platform": {
      description:
        "功能完善的全栈电商平台，包含管理后台、订单跟踪、Clerk 身份验证和 SendGrid 确认邮件。",
      category: "电商",
    },
    "Chicken E-commerce Website": {
      description:
        "动态电商平台，可在管理后台处理产品、订单、数据分析和客户私信。",
      category: "电商",
    },
    "Dynamic Blog Platform": {
      description: "现代响应式博客，通过无头 CMS 轻松创建和管理内容。",
      category: "博客/CMS",
    },
    "Hackathon E-commerce Website": {
      description: "根据 Figma 原型设计的响应式网店，支持动态产品管理。",
      category: "电商",
    },
    "Dawat Nama — Wedding Invitation Website": {
      description:
        "电影感十足、移动端优先的双语婚礼邀请网站，包含信封动画、刮开显示日期、飘落花瓣和出席回复功能。为一场真实的家庭活动制作。",
      category: "Web 应用",
    },
  },

  achievements: {
    "Build and Sell MCP Apps (CCDV-F Bootcamp Part I)": {
      date: "2026 年 12 月",
      description:
        "完成 Panaversity 的 MCP Apps 训练营全部 21 个构建步骤。开发并部署了一个生产级多租户 MCP 应用，由 The AI Examination Board 评分。得分可在公开排名中独立查证。",
      links: ["查看提交的作品", "查看官方排名"],
    },
    "Panaversity Certified Associate Foundations (PCAO-F)": {
      date: "2026 年 10 月",
      highlight: "816/1000，已通过（及格分数 720）",
    },
    "AI Hackathon National Finalist": {
      date: "2026 年 10 月",
      highlight: "从 16,000 份报名中进入前 300",
    },
    "OpenClaw with General Agents": { date: "2026 年 7 月" },
    "Prompt & Context Engineering: Level 1 Developer": {
      date: "2026 年 1 月",
    },
  },

  faqs: [
    {
      question: "你擅长什么？",
      answer:
        "我开发生产级智能体 AI 系统，包括 MCP 服务器、多智能体编排，以及 7×24 小时运行的自主智能体工作流。",
    },
    {
      question: "你使用哪些技术？",
      answer:
        "Python、TypeScript、FastAPI、Next.js、OpenAI Agents SDK、Claude Code、MCP（Model Context Protocol）、Docker、Kubernetes、Kafka、Oracle Cloud。",
    },
    {
      question: "可以聘请你或委托自由职业项目吗？",
      answer:
        "欢迎 AI 工程方面的工作机会与合作。请通过联系表单或 LinkedIn 与我联系。",
    },
    {
      question: "你采用什么开发方法？",
      answer:
        "我使用 Spec-Kit Plus（规范驱动开发），按照 constitution → specify → plan → tasks → implement 的结构化流程推进。我交付的每个系统都经过测试。",
    },
    {
      question: "你最大的成就是什么？",
      answer:
        "凭借 Xyron 进入 Alibaba Cloud AI Hackathon Pakistan 2026 全国决赛：从 16,000 份报名中入选前 300 名决赛入围者，并在伊斯兰堡的 Pakistan-China Friendship Center 进行展示。",
    },
    {
      question: "Xyron 是什么？",
      answer:
        "Xyron 是一款面向 Windows、以语音为主、可离线使用的 AI 电脑助手，拥有 100+ 个系统工具、9 个专业智能体和 6 层记忆，并支持乌尔都语和英语双语。由我与 Tayyab Aziz 共同开发。",
    },
  ],

  skills: {
    "ai-agents": { label: "AI 与智能体", kanji: "智能" },
    "languages-frameworks": { label: "语言与框架", kanji: "语言" },
    "infrastructure-devops": { label: "基础设施与 DevOps", kanji: "基础" },
    "data-storage": { label: "数据与存储", kanji: "数据" },
    frontend: { label: "前端", kanji: "界面" },
  },
};
