import type { Messages } from "@/data/locales/types";

/** Japanese. Names of people, projects and technologies stay in English. */
export const ja: Messages = {
  language: {
    code: "ja",
    htmlLang: "ja",
    ogLocale: "ja_JP",
    label: "日本語",
    flag: "jp",
    dir: "ltr",
  },

  ui: {
    meta: {
      title: "Muhammad Qasim — Agentic AI Engineer | MCPアプリ・AIエージェント開発",
      description:
        "パキスタン・カラチのAgentic AI Engineer。MCPアプリ、マルチエージェントシステム、自律型AIエージェントを開発。AIプロジェクト8件 · うち6件リリース済み、MCP Appsのスコアは965/1000。",
      ogDescription:
        "24時間365日稼働する自律型AIシステム。AIプロジェクト8件 · うち6件リリース済み、200以上のテストに合格、クラウドで稼働中。",
      twitterDescription:
        "24時間365日稼働する自律型AIシステム。AIプロジェクト8件 · うち6件リリース済み、テスト200以上、クラウドで稼働中。",
      siteName: "Muhammad Qasim — ポートフォリオ",
      imageAlt:
        "Muhammad Qasim — Agentic AI Engineer。MCPアプリ、マルチエージェントシステム、AIプロジェクト8件 · うち6件リリース済み。",
    },
    nav: {
      home: "ホーム",
      systems: "開発実績",
      skills: "スキル",
      about: "自己紹介",
      achievements: "成果・認定",
      faq: "よくある質問",
      contact: "連絡先",
      more: "その他",
      closeMenu: "メニューを閉じる",
      primaryLabel: "メインナビゲーション",
      sectionsLabel: "セクション",
      footerLabel: "フッター",
      homeLink: "Muhammad Qasim — ホーム",
      language: "言語",
    },
    theme: {
      toggle: "テーマを切り替える",
      toLight: "ライトモードに切り替える",
      toDark: "ダークモードに切り替える",
    },
    preloader: {
      accent: "起動",
      headline: "自律型システムを構築中",
      status: "ポートフォリオ起動中",
    },
    hero: {
      viewWork: "開発実績を見る ↓",
      askAgent: "AIエージェントに質問",
      downloadCv: "英文レジュメをダウンロード",
    },
    systems: {
      title: "手がけたAIシステム",
      accent: "実績",
      showEarlier: "以前の制作物を見る",
      hideEarlier: "以前の制作物を隠す",
      preview: "{name}のプレビュー",
      live: "公開サイト",
      private: "非公開",
      privateRepository: "非公開リポジトリ",
    },
    status: {
      LIVE: "稼働中",
      SHIPPED: "リリース済み",
      ACTIVE: "開発中",
      APPLIED: "応募済み",
    },
    skills: { title: "技術スタック", accent: "技術" },
    about: {
      title: "プロフィール",
      accent: "自己紹介",
      portrait: "Muhammad Qasimの写真",
      current: "在籍中",
      program: "プログラム：",
    },
    achievements: {
      title: "成果・認定",
      accent: "実力",
      view: "{title}の証明書を表示",
      certificate: "{title}の証明書",
      preview: "{title}の証明書プレビュー",
      close: "証明書を閉じる",
      viewResult: "{title}の試験結果を表示",
      result: "{title}の試験結果",
      previewResult: "{title}の試験結果プレビュー",
      closeResult: "試験結果を閉じる",
      previous: "前の実績",
      next: "次の実績",
    },
    faq: { title: "よくある質問", accent: "質問" },
    contact: {
      title: "一緒につくりましょう",
      intro:
        "AIエンジニアをお探しの方、エージェント開発でご一緒したい方、ひとことご挨拶だけという方も、お気軽にメッセージをお送りください。",
      name: "お名前",
      email: "メールアドレス",
      message: "メッセージ",
      send: "送信",
      sending: "送信中…",
      nameRequired: "お名前を入力してください",
      emailRequired: "メールアドレスを入力してください",
      emailInvalid: "正しいメールアドレスを入力してください",
      messageRequired: "メッセージを入力してください",
      sent: "ありがとうございます。メッセージを送信しました。",
      failed: "問題が発生しました。もう一度お試しください。",
      offline: "通信エラーが発生しました。もう一度お試しください。",
      comingSoon: "近日公開",
      copyEmail: "メールアドレスをコピー",
      emailCopied: "コピーしました",
      dismiss: "閉じる",
    },
    chat: {
      ask: "QasimのAIに質問",
      hint: "お困りですか？AIに質問できます 🤖",
      open: "チャットを開く",
      close: "チャットを閉じる",
      windowLabel: "QasimのAIとのチャット",
      online: "オンライン",
      newChat: "新しいチャットを始める",
      newChatShort: "新規",
      minimize: "チャットを最小化",
      footer: "AIアシスタント · 会話はこのセッション中のみ保持",
      welcome:
        "QasimのAIアシスタントです。プロジェクト、技術スタック、お仕事のご相談について、何でもお聞きください。",
      tryAsking: "質問の例",
      suggestions: [
        "どんなシステムを開発しましたか？",
        "技術スタックを教えてください",
        "仕事の依頼はできますか？",
        "MCPサーバーについて教えてください",
      ],
      placeholder: "Qasimの仕事について質問…",
      inputLabel: "メッセージを入力",
      send: "メッセージを送信",
      thinking: "考え中",
      failed: "（失敗）",
      retry: "再試行",
      contactDirectly: "またはQasimに直接連絡する",
      errors: {
        invalidInput: "メッセージを入力してください。",
        tooLong: "メッセージは500文字までです。",
        rateLimited:
          "1時間あたりの上限に達しました。しばらくしてからもう一度お試しください。",
        unavailable:
          "AIは一時的に利用できません。しばらくしてからもう一度お試しください。",
        internal: "問題が発生しました。もう一度お試しください。",
        network: "通信エラーが発生しました。もう一度お試しください。",
        empty: "応答がありませんでした。",
        interrupted: "応答が途中で切れました。",
      },
    },
    footer: {
      note: "このサイトにはAIエージェントが組み込まれています。私の仕事について質問してみてください。",
    },
    errorPage: {
      heading: "エラー",
      title: "問題が発生しました",
      text: "予期しないエラーが発生しました。もう一度試すか、ホームに戻ってください。",
      retry: "もう一度試す",
      home: "ホームに戻る",
    },
    notFound: {
      title: "ページが見つかりません",
      text: "このページは存在しないか、移動しました。ホームに戻ってください。",
      home: "ホームに戻る",
    },
  },

  personal: {
    tagline: "エージェントをひとつずつ積み重ね、自律型システムをつくる",
    location: "パキスタン・カラチ",
    heroDescription:
      "24時間365日稼働する自律型AIシステムを開発しています。MCPサーバー、マルチエージェントのオーケストレーション、SaaSの自動化、本番品質のエージェントワークフローまで手がけます。",
    heroMetrics:
      "AIプロジェクト8件 · うち6件リリース済み · 200以上のテストに合格 · クラウドで稼働",
    aboutBio:
      "パキスタン・カラチを拠点とするAgentic AI Engineerです。日中は社会人として働きながら、常にエージェント型AIシステムを開発しています。現在はGIAICに在籍し、Spec-Kit Plus（仕様駆動開発）を用いて、自律型エージェント、MCPサーバー、SaaSの自動化、クラウドネイティブなオーケストレーションなど、本番品質のAIシステムを6件リリースしました。技術は試して終わりではなく、製品として届けます。",
    quote: {
      text: "限界を超えろ。今、ここで。",
      attribution: "ヤミ・スケヒロ",
    },
    educationDates: ["2024年 – 現在", "2020年 – 2023年", "2015年 – 2017年"],
  },

  systems: {
    "stockroom-inventory": {
      tagline: "ClaudeとChatGPTで使える、複数企業対応の在庫・購買管理MCPアプリ",
      description:
        "マルチテナント構成の、本番品質のModel Context Protocolアプリケーション。MCP対応のAIアシスタントに自然な言葉で話しかけるだけで、商品、仕入先、発注書、在庫の動きを管理できます。行レベルセキュリティ、ロールに基づくアクセス制御、承認ワークフロー、Stripe課金連携（テストモード）を備えています。",
      metrics: [
        { label: "自動テスト", value: "275" },
        { label: "CIの設計ルール", value: "9" },
        { label: "リリース環境", value: "ステージング＋本番" },
        { label: "リリース条件", value: "管理者の承認" },
      ],
      liveLabel: "MCPサーバー",
    },
    xyron: {
      tagline:
        "ウルドゥー語を話すAI PCオペレーター。音声操作を中心とし、オフラインでも使えるデスクトップアシスタントで、100以上のシステムツールと2言語に対応。Alibaba Cloud Hackathon全国大会ファイナリスト。",
      roleBadge: "共同開発者",
      liveLabel: "デモ",
      metrics: [
        { label: "システムツール", value: "100+" },
        { label: "AIエージェント", value: "9" },
        { label: "メモリ階層", value: "6" },
        { label: "登録総数", value: "16,000" },
      ],
    },
    "crm-digital-fte": {
      tagline:
        "Gmail、WhatsApp、Webからの問い合わせに対応する自律型エージェント。チャネルをまたいで同じ顧客を識別します。",
      metrics: [
        { label: "テスト", value: "101" },
        { label: "MCPツール", value: "7" },
        { label: "エージェントスキル", value: "5" },
        { label: "チャネル", value: "3" },
      ],
    },
    "personal-ai-employee": {
      tagline:
        "Claude CodeとObsidianで、24時間365日タスクを実行。WhatsAppの自動返信、自然な言葉での指示、Odoo会計との連携に対応。",
      liveLabel: "デモ",
      metrics: [
        { label: "コミット", value: "122" },
        { label: "テストカバレッジ", value: "97%" },
        { label: "エージェントスキル", value: "7" },
        { label: "MCPサーバー", value: "5" },
      ],
    },
    "physical-ai-textbook": {
      tagline: "インタラクティブなAI教育プラットフォーム",
      metrics: [
        { label: "種類", value: "教科書" },
        { label: "プラットフォーム", value: "Docusaurus" },
        { label: "状態", value: "公開済み" },
      ],
    },
    taskflow: {
      tagline:
        "コンソールアプリから、イベント駆動アーキテクチャを備えたKubernetes上のシステムへ、5段階で発展。",
      metrics: [
        { label: "発展の段階", value: "5" },
        { label: "アーキテクチャ", value: "K8s" },
        { label: "パターン", value: "イベント駆動" },
      ],
    },
    "factory-de-odoo": {
      tagline:
        "PRDからOdoo ERP全体を生成する、33,200行以上のGSDオーケストレーションフレームワークのアーキテクチャレビューを担当。",
      roleBadge: "アーキテクチャレビュー・MCPアドバイザー",
      metrics: [
        { label: "コード行数", value: "33,200+" },
        { label: "AIエージェント", value: "28" },
        { label: "テンプレート", value: "60" },
        { label: "テスト", value: "4,048" },
      ],
    },
    "mcp-native-developer-tool": {
      tagline:
        "PRレビュー、テスト生成、プロジェクトのひな形作成を自動化する、複数MCPのオーケストレーション。Claude Codeを拡張します。",
      metrics: [
        { label: "状態", value: "提案済み" },
        { label: "対象範囲", value: "複数MCP" },
      ],
    },
  },

  earlierWork: {
    "E-commerce FullStack Platform": {
      description:
        "管理画面、注文追跡、Clerk認証、SendGridによる確認メールを備えた、高機能なフルスタックECサイト。",
      category: "EC",
    },
    "Chicken E-commerce Website": {
      description:
        "商品、注文、分析、顧客からのメッセージを管理画面で扱える、動的なECプラットフォーム。",
      category: "EC",
    },
    "Dynamic Blog Platform": {
      description:
        "ヘッドレスCMSで記事の作成と管理がスムーズにできる、モダンなレスポンシブブログ。",
      category: "ブログ・CMS",
    },
    "Hackathon E-commerce Website": {
      description:
        "Figmaのプロトタイプをもとに設計した、動的な商品管理ができるレスポンシブなオンラインストア。",
      category: "EC",
    },
    "Dawat Nama — Wedding Invitation Website": {
      description:
        "封筒のアニメーション、削ると現れる日付、舞う花びら、出欠の返信機能を備えた、モバイル優先で2言語対応の映画のような結婚式招待サイト。実際の家族行事のために制作しました。",
      category: "Webアプリ",
    },
  },

  achievements: {
    "Build and Sell MCP Apps (CCDV-F Bootcamp Part I)": {
      date: "2026年12月",
      description:
        "PanaversityのMCP Appsブートキャンプで、全21の開発ステップを修了。本番環境で動くマルチテナントのMCPアプリケーションを開発・公開し、The AI Examination Boardの採点を受けました。スコアは公開ランキングで第三者が確認できます。",
      links: ["提出した作品を見る", "公式ランキングを見る"],
    },
    "Panaversity Certified Associate Foundations (PCAO-F)": {
      date: "2026年10月",
      highlight: "816/1000、合格（合格点720）",
    },
    "AI Hackathon National Finalist": {
      date: "2026年10月",
      highlight: "登録数16,000から上位300に選出",
    },
    "OpenClaw with General Agents": { date: "2026年7月" },
    "Prompt & Context Engineering: Level 1 Developer": { date: "2026年1月" },
  },

  faqs: [
    {
      question: "専門分野は何ですか？",
      answer:
        "本番品質のエージェント型AIシステムを開発しています。MCPサーバー、マルチエージェントのオーケストレーション、24時間365日稼働する自律型エージェントワークフローが専門です。",
    },
    {
      question: "どんな技術を使っていますか？",
      answer:
        "Python、TypeScript、FastAPI、Next.js、OpenAI Agents SDK、Claude Code、MCP（Model Context Protocol）、Docker、Kubernetes、Kafka、Oracle Cloudです。",
    },
    {
      question: "採用やフリーランスの依頼はできますか？",
      answer:
        "AIエンジニアリングの仕事や共同開発のお話を歓迎しています。お問い合わせフォームまたはLinkedInからご連絡ください。",
    },
    {
      question: "どのような開発手法を使っていますか？",
      answer:
        "Spec-Kit Plus（仕様駆動開発）を使い、constitution → specify → plan → tasks → implementという決まった流れで進めます。リリースするシステムはすべてテストしています。",
    },
    {
      question: "最大の成果は何ですか？",
      answer:
        "XyronでAlibaba Cloud AI Hackathon Pakistan 2026の全国決勝に進出したことです。16,000件の登録から上位300のファイナリストに選ばれ、イスラマバードのPakistan-China Friendship Centerで発表しました。",
    },
    {
      question: "Xyronとは何ですか？",
      answer:
        "Xyronは、音声操作を中心とし、オフラインでも使えるWindows向けのAI PCアシスタントです。100以上のシステムツール、9つの専門エージェント、6層のメモリを備え、ウルドゥー語と英語に対応しています。Tayyab Azizと共同で開発しました。",
    },
  ],

  skills: {
    "ai-agents": { label: "AI・エージェント", kanji: "知能" },
    "languages-frameworks": {
      label: "言語・フレームワーク",
      kanji: "言語",
    },
    "infrastructure-devops": { label: "インフラ・DevOps", kanji: "基盤" },
    "data-storage": { label: "データ・ストレージ", kanji: "情報" },
    frontend: { label: "フロントエンド", kanji: "画面" },
  },
};
