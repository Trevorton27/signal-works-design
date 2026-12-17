'use client';

import Link from 'next/link';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import ConsultationForm from '@/modules/consultation/ConsultationForm';

type Bi = { en: string; ja: string };

type Service = {
  name: Bi;
  desc: Bi;
  bestFor: Bi;
  price: string;
  tag?: Bi;
};

type ServiceCategory = {
  icon: string;
  title: Bi;
  intro: Bi;
  services: Service[];
};

const ENTERPRISE_TAG: Bi = { en: 'Enterprise', ja: '法人向け' };

const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    icon: '🌐',
    title: { en: 'Websites & Online Presence', ja: 'ウェブサイト・集客' },
    intro: {
      en: 'Get found, look professional, and turn visitors into customers.',
      ja: '見つけてもらい、信頼され、問い合わせにつなげる。',
    },
    services: [
      {
        name: { en: 'Modern Landing Page Website', ja: 'モダンランディングページ' },
        desc: {
          en: 'A single, polished page that explains what you do and makes it easy for customers to contact or visit you.',
          ja: 'サービス内容を分かりやすく伝え、問い合わせ・来店につなげる1ページのサイト。',
        },
        bestFor: { en: 'Cafes, salons, gyms, tutors, local shops', ja: 'カフェ、サロン、ジム、個人塾、地元店舗' },
        price: '¥120,000–¥250,000',
      },
      {
        name: { en: 'Small Business Website (5–10 pages)', ja: '中規模ビジネスサイト（5〜10ページ）' },
        desc: {
          en: 'A full company site with service pages, staff/company info, news and contact — easy for you to update.',
          ja: 'サービス紹介、会社情報、お知らせ、問い合わせまで揃った、更新しやすい企業サイト。',
        },
        bestFor: { en: 'Schools, clinics, consultants, companies', ja: 'スクール、クリニック、コンサルタント、企業' },
        price: '¥300,000–¥600,000',
      },
      {
        name: { en: 'Bilingual Website (EN/JP)', ja: '英日バイリンガルサイト' },
        desc: {
          en: 'Natural English and Japanese written by a bilingual developer — not machine translation — so overseas customers trust you.',
          ja: '機械翻訳ではなく、バイリンガル開発者による自然な英語・日本語で海外のお客様にも信頼される。',
        },
        bestFor: { en: 'Tourism, international businesses', ja: '観光業、インターナショナルビジネス' },
        price: '+¥100,000–¥300,000',
        tag: { en: 'Add-on', ja: 'アドオン' },
      },
      {
        name: { en: 'Online Shop / E-commerce', ja: 'ネットショップ構築' },
        desc: {
          en: 'Sell products online 24/7 with card payments, stock levels and order notifications built in.',
          ja: 'カード決済・在庫表示・注文通知付きで、24時間オンライン販売。',
        },
        bestFor: { en: 'Food makers, craft & retail shops', ja: '食品メーカー、工芸品・小売店' },
        price: '¥250,000–¥700,000',
      },
      {
        name: { en: 'Portfolio / Personal Brand Site', ja: 'ポートフォリオ・個人ブランドサイト' },
        desc: {
          en: 'Showcase your work and credentials in a way that wins clients.',
          ja: '実績や経歴を魅力的に見せ、仕事の依頼につなげるサイト。',
        },
        bestFor: { en: 'Creators, freelancers, professionals', ja: 'クリエイター、フリーランサー、専門家' },
        price: '¥80,000–¥200,000',
      },
      {
        name: { en: 'Local SEO + Google Maps Setup', ja: 'ローカルSEO・Googleマップ設定' },
        desc: {
          en: 'Show up when nearby customers search "near me" — Google Business Profile, reviews and search optimization.',
          ja: '「近くの〇〇」で検索された時に表示されるよう、Googleビジネスプロフィールや口コミを最適化。',
        },
        bestFor: { en: 'Restaurants, local businesses', ja: 'レストラン、地域密着型ビジネス' },
        price: '¥30,000–¥100,000',
      },
    ],
  },
  {
    icon: '🗂️',
    title: { en: 'Business Systems & Digitization', ja: '業務システム・DX' },
    intro: {
      en: 'Replace paper, fax, phone and Excel with simple tools your staff actually want to use.',
      ja: '紙・FAX・電話・Excelの業務を、現場が使いやすいシンプルなツールへ。',
    },
    services: [
      {
        name: { en: 'Custom Internal Business System', ja: '業務システム開発（カスタム）' },
        desc: {
          en: 'A web app built around how your company actually works — orders, deliveries, customers, staff — accessible from any PC, tablet or phone.',
          ja: '受発注・配送・顧客・スタッフ管理など、御社の業務に合わせて作るWebアプリ。PC・タブレット・スマホから利用可能。',
        },
        bestFor: { en: 'Manufacturers, distributors, logistics, wholesalers', ja: '製造・卸・物流・卸売業' },
        price: '¥1,000,000〜',
        tag: ENTERPRISE_TAG,
      },
      {
        name: { en: 'Inventory & Expiry Management', ja: '在庫・賞味期限管理システム' },
        desc: {
          en: 'Know exactly what you have, where it is and when it expires — with alerts before stock runs out or goes to waste.',
          ja: '何が・どこに・いつまで在庫があるかを一目で把握。欠品や廃棄の前にアラートでお知らせ。',
        },
        bestFor: { en: 'Food, retail, warehouses', ja: '食品、小売、倉庫' },
        price: '¥500,000〜',
        tag: ENTERPRISE_TAG,
      },
      {
        name: { en: 'Online Ordering for B2B Customers', ja: '法人向けWeb受注システム' },
        desc: {
          en: 'Let your business customers place orders online instead of by phone or fax — fewer mistakes, no late-night calls.',
          ja: '取引先が電話やFAXではなくWebで発注。聞き間違いや時間外の電話対応を削減。',
        },
        bestFor: { en: 'Wholesalers, suppliers, food distributors', ja: '卸売、仕入先、食品卸' },
        price: '¥600,000〜',
        tag: ENTERPRISE_TAG,
      },
      {
        name: { en: 'Customer Database (CRM)', ja: '顧客管理システム（CRM）' },
        desc: {
          en: 'Every customer, contact and past order in one place, so anyone on your team can pick up where someone else left off.',
          ja: '顧客情報・やり取り・注文履歴を一元管理。担当者が変わってもスムーズに引き継げる。',
        },
        bestFor: { en: 'Sales teams, schools, service businesses', ja: '営業チーム、スクール、サービス業' },
        price: '¥300,000〜',
      },
      {
        name: { en: 'Booking / Reservation Integration', ja: '予約・リザベーションシステム' },
        desc: {
          en: 'Customers book online at any hour; your calendar updates automatically and reminders cut no-shows.',
          ja: '24時間オンライン予約。カレンダーに自動反映し、リマインダーで無断キャンセルを削減。',
        },
        bestFor: { en: 'Salons, tutors, consultations', ja: 'サロン、家庭教師、コンサルティング' },
        price: '¥50,000–¥150,000',
      },
      {
        name: { en: 'Excel & Paper Data Migration', ja: 'Excel・紙データの移行' },
        desc: {
          en: 'We move years of spreadsheets and paper records into your new system, cleaned up and searchable.',
          ja: '長年のExcelや紙の記録を整理し、検索できる形で新システムへ移行。',
        },
        bestFor: { en: 'Any business going digital', ja: 'デジタル化を進めるすべての企業' },
        price: '¥100,000〜',
      },
    ],
  },
  {
    icon: '🤖',
    title: { en: 'AI & Automation', ja: 'AI・業務自動化' },
    intro: {
      en: 'Let AI handle the repetitive work so your people can focus on customers and growth.',
      ja: '繰り返し作業はAIに任せ、スタッフはお客様対応と成長に集中。',
    },
    services: [
      {
        name: { en: 'AI Chatbot / Inquiry Assistant', ja: 'AIチャットボット・問い合わせアシスタント' },
        desc: {
          en: 'Answers common customer questions instantly, day or night, in English and Japanese — and hands off to staff when needed.',
          ja: 'よくある質問に24時間、英語・日本語で即答。必要に応じてスタッフへ引き継ぎ。',
        },
        bestFor: { en: 'Schools, clinics, service businesses', ja: 'スクール、クリニック、サービス業' },
        price: '¥100,000–¥400,000',
      },
      {
        name: { en: 'AI Document Reading (Fax / PDF / Forms)', ja: 'AI帳票読取（FAX・PDF・申込書）' },
        desc: {
          en: 'AI reads faxed orders, invoices and forms and types the data into your system for you — no more manual re-entry.',
          ja: 'FAXの注文書・請求書・申込書をAIが読み取り、システムへ自動入力。手入力の二度手間をなくす。',
        },
        bestFor: { en: 'Offices still handling fax & paper', ja: 'FAX・紙業務が残る事業所' },
        price: '¥300,000〜',
        tag: ENTERPRISE_TAG,
      },
      {
        name: { en: 'AI Workflow Automation', ja: 'AI業務自動化' },
        desc: {
          en: 'Automate hand-offs between people and tools — approvals, notifications, follow-ups — so nothing slips through the cracks.',
          ja: '承認・通知・フォローアップなど、人とツールの間の作業を自動化し、抜け漏れを防止。',
        },
        bestFor: { en: 'Back office, admin, operations teams', ja: '事務・管理・現場オペレーション' },
        price: '¥300,000〜',
        tag: ENTERPRISE_TAG,
      },
      {
        name: { en: 'Company Knowledge AI ("Ask Our Manuals")', ja: '社内ナレッジAI（マニュアル検索AI）' },
        desc: {
          en: 'Staff ask questions in plain language and get answers from your own manuals, rules and past documents — great for training new hires.',
          ja: '社内マニュアル・規程・過去資料から、普段の言葉で質問して回答を得られるAI。新人教育にも最適。',
        },
        bestFor: { en: 'Growing teams, multi-site businesses', ja: '人員が増えている企業、複数拠点の企業' },
        price: '¥400,000〜',
        tag: ENTERPRISE_TAG,
      },
      {
        name: { en: 'Automated Reports', ja: 'レポート自動作成' },
        desc: {
          en: 'Daily, weekly or monthly reports written and sent automatically — with an AI summary of what changed and why it matters.',
          ja: '日報・週報・月報を自動作成・配信。何が変わり、何が重要かをAIが要約。',
        },
        bestFor: { en: 'Managers and owners', ja: '経営者・管理職' },
        price: '¥150,000〜',
      },
      {
        name: { en: 'AI Data Analytics & Dashboards', ja: 'AIデータ分析・ダッシュボード' },
        desc: {
          en: 'See sales, stock and operations on one screen. AI spots trends and forecasts demand so you order smarter and waste less.',
          ja: '売上・在庫・業務状況を一画面で確認。AIが傾向を見つけ需要を予測し、仕入れ最適化と廃棄削減へ。',
        },
        bestFor: { en: 'Owners who want data-driven decisions', ja: 'データに基づく経営判断をしたい方' },
        price: '¥300,000〜',
        tag: ENTERPRISE_TAG,
      },
      {
        name: { en: 'LINE / Email / Slack Integration', ja: 'LINE・メール・Slack連携' },
        desc: {
          en: 'Send order updates, alerts and reminders through the apps your staff and customers already use every day.',
          ja: '注文状況・アラート・リマインダーを、普段使っているアプリへ自動通知。',
        },
        bestFor: { en: 'Any team that lives in chat apps', ja: 'チャットアプリ中心で動くチーム' },
        price: '¥80,000〜',
      },
      {
        name: { en: 'AI Translation Workflow', ja: 'AI翻訳ワークフロー' },
        desc: {
          en: 'AI drafts English/Japanese translations of documents, emails and product info; a bilingual human checks the important ones.',
          ja: '資料・メール・商品情報をAIが英日翻訳し、重要な内容はバイリンガルが最終確認。',
        },
        bestFor: { en: 'Exporters, tourism, international teams', ja: '輸出企業、観光業、海外取引のある企業' },
        price: '¥100,000〜',
      },
    ],
  },
  {
    icon: '🤝',
    title: { en: 'Support, Consulting & Training', ja: 'サポート・コンサルティング・研修' },
    intro: {
      en: "We stay with you after launch — and help your team get comfortable with new tools.",
      ja: '公開後も継続サポート。スタッフが新しいツールに慣れるまでお手伝いします。',
    },
    services: [
      {
        name: { en: 'Website Maintenance Plan', ja: 'ウェブサイト保守プラン' },
        desc: {
          en: 'Updates, backups, security and monitoring handled for you, so your site just keeps working.',
          ja: '更新・バックアップ・セキュリティ・監視をお任せ。サイトを安定稼働。',
        },
        bestFor: { en: 'Existing clients', ja: '既存のクライアント様' },
        price: '¥10,000–¥30,000/月',
      },
      {
        name: { en: 'DX / AI Strategy Consulting', ja: 'DX・AI導入コンサルティング' },
        desc: {
          en: 'We look at how your business runs today, find where time and money are being lost, and plan what to fix first.',
          ja: '現在の業務を分析し、時間とコストのムダを見つけ、優先順位をつけた改善計画を策定。',
        },
        bestFor: { en: "Companies that don't know where to start", ja: '何から始めればよいか分からない企業' },
        price: '¥50,000〜',
      },
      {
        name: { en: 'Subsidy-Ready Project Planning', ja: '補助金活用を見据えた計画支援' },
        desc: {
          en: 'Project plans, cost estimates and documentation prepared so your DX project can qualify for local government subsidies.',
          ja: '自治体のDX補助金・助成金の申請に使える計画書・見積書・資料の作成をサポート。',
        },
        bestFor: { en: 'SMEs applying for DX/IT subsidies', ja: 'IT・DX補助金を検討中の中小企業' },
        price: '¥50,000〜',
      },
      {
        name: { en: 'AI Engineering Retainer', ja: 'AIエンジニアリング顧問' },
        desc: {
          en: 'Your on-call AI engineer: ongoing improvements, new features and advice as your business and AI tools evolve.',
          ja: '社外のAIエンジニアとして、継続的な改善・機能追加・技術相談に対応。',
        },
        bestFor: { en: 'Companies with ongoing AI/DX needs', ja: '継続的にAI・DXを進める企業' },
        price: '¥100,000〜/月',
        tag: ENTERPRISE_TAG,
      },
      {
        name: { en: 'Staff AI Training Workshop', ja: '社員向けAI活用研修' },
        desc: {
          en: 'Hands-on sessions (in Japanese or English) teaching your team to use ChatGPT, Claude and your new tools safely and effectively.',
          ja: 'ChatGPT・Claudeや導入ツールを安全・効果的に使うための実践研修（日本語・英語対応）。',
        },
        bestFor: { en: 'Teams new to AI tools', ja: 'AIツールに不慣れなチーム' },
        price: '¥50,000〜/回',
      },
    ],
  },
];

const PACKAGES = [
  {
    rank: '🥇',
    badge: { en: 'Most Popular', ja: '最人気' },
    name: { en: 'Modern Bilingual Business Website', ja: 'モダン英日ビジネスウェブサイト' },
    price: '¥250,000–¥500,000',
    color: 'from-indigo-500 to-purple-600',
    border: 'border-indigo-400 dark:border-indigo-500',
    features: {
      en: [
        'English & Japanese copy',
        'Mobile-first, responsive design',
        'Modern SaaS-quality UI',
        'Contact form integration',
        'Performance optimised',
        'Hosted & deployed on Vercel',
      ],
      ja: [
        '英語・日本語コピー対応',
        'モバイルファースト・レスポンシブデザイン',
        'モダンSaaS品質のUI',
        '問い合わせフォーム統合',
        'パフォーマンス最適化',
        'Vercelでのホスティング・デプロイ',
      ],
    },
    cta: { en: 'Book a Free Consultation', ja: '無料相談を予約する' },
  },
  {
    rank: '🥈',
    badge: { en: 'Ongoing Care', ja: '安心サポート' },
    name: { en: 'Monthly Support Plan', ja: '月額サポートプラン' },
    price: '¥10,000–¥30,000/月',
    color: 'from-teal-500 to-cyan-600',
    border: 'border-teal-400 dark:border-teal-500',
    features: {
      en: [
        'Content updates & edits',
        'Hosting & domain support',
        'Automated backups',
        'Uptime monitoring',
        'Security patches',
        'Priority email support',
      ],
      ja: [
        'コンテンツ更新・編集',
        'ホスティング・ドメインサポート',
        '自動バックアップ',
        '稼働時間モニタリング',
        'セキュリティパッチ',
        '優先メールサポート',
      ],
    },
    cta: { en: 'Get Started', ja: '始める' },
  },
  {
    rank: '🥉',
    badge: { en: 'AI-Powered', ja: 'AI活用' },
    name: { en: 'AI Features & Integration', ja: 'AI機能・インテグレーション' },
    price: '¥100,000–¥400,000',
    color: 'from-purple-500 to-pink-600',
    border: 'border-purple-400 dark:border-purple-500',
    features: {
      en: [
        'AI FAQ assistant',
        'Inquiry chatbot',
        'AI translation helper',
        'Automated booking assistant',
        'Custom AI workflows',
        'Claude / GPT integration',
      ],
      ja: [
        'AI FAQアシスタント',
        '問い合わせチャットボット',
        'AI翻訳サポート',
        '予約自動化アシスタント',
        'カスタムAIワークフロー',
        'Claude / GPT統合',
      ],
    },
    cta: { en: 'Discuss Your Project', ja: 'プロジェクトを相談する' },
  },
];

const ENTERPRISE_CAPABILITIES = [
  {
    icon: '🗂️',
    title: { en: 'Go Paperless', ja: '紙業務をなくす' },
    desc: {
      en: 'Orders, inventory, deliveries and customer records move off paper, fax and spreadsheets into one system your staff can use from any device.',
      ja: '受発注・在庫・配送・顧客情報を、紙・FAX・Excelからどの端末でも使える一つのシステムへ。',
    },
    result: { en: 'Fewer mistakes, faster answers', ja: 'ミス削減・素早い対応' },
  },
  {
    icon: '⚙️',
    title: { en: 'Automate Repetitive Work', ja: '繰り返し作業を自動化' },
    desc: {
      en: 'AI reads documents, enters data, writes reports and sends reminders — the tasks that eat up evenings and weekends.',
      ja: '帳票の読取、データ入力、レポート作成、リマインダー送信など、時間外を圧迫する作業をAIが代行。',
    },
    result: { en: 'Less overtime, happier staff', ja: '残業削減・働きやすさ向上' },
  },
  {
    icon: '📈',
    title: { en: 'Turn Data into Revenue', ja: 'データを売上につなげる' },
    desc: {
      en: 'Clear dashboards show what sells, what sits and what expires. AI forecasts demand so you buy the right amount.',
      ja: '何が売れ、何が残り、何が期限切れになるかを可視化。AIが需要を予測し、最適な仕入れへ。',
    },
    result: { en: 'Less waste, better margins', ja: '廃棄削減・利益率向上' },
  },
  {
    icon: '🔌',
    title: { en: 'Connect What You Already Use', ja: '今あるツールとつなぐ' },
    desc: {
      en: 'We connect your new system to LINE, email, accounting software, scanners and other equipment — no rip-and-replace.',
      ja: 'LINE、メール、会計ソフト、スキャナーなどの機器と連携。今の仕組みを無理に入れ替えません。',
    },
    result: { en: 'Smooth adoption, no disruption', ja: 'スムーズな導入' },
  },
];

const PROCESS_STEPS = [
  {
    title: { en: 'Free Consultation', ja: '無料相談' },
    desc: {
      en: 'Tell us what slows your business down. No technical knowledge needed.',
      ja: '業務の困りごとをお聞かせください。専門知識は不要です。',
    },
  },
  {
    title: { en: 'Workflow Review & Plan', ja: '業務分析・計画' },
    desc: {
      en: 'We map how work flows today and propose a clear plan, budget and timeline — subsidy-ready if needed.',
      ja: '現在の業務の流れを整理し、計画・予算・スケジュールを明確にご提案。補助金申請にも対応。',
    },
  },
  {
    title: { en: 'Build in Stages', ja: '段階的に開発' },
    desc: {
      en: 'We deliver working pieces early so your staff can try them and give feedback as we go.',
      ja: '動くものを早めにお届けし、現場の声を反映しながら開発を進めます。',
    },
  },
  {
    title: { en: 'Launch, Train & Support', ja: '導入・研修・サポート' },
    desc: {
      en: 'We train your team in Japanese or English and keep improving the system after launch.',
      ja: '日本語・英語でスタッフ研修を行い、導入後も継続的に改善します。',
    },
  },
];

export default function ServicesPage() {
  const { language } = useLanguage();
  const ja = language === 'ja';

  return (
    <div className="min-h-screen bg-light-bg dark:bg-dark-bg text-gray-900 dark:text-white">

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-indigo-700 to-purple-800 dark:from-dark-surface dark:via-dark-card dark:to-dark-bg text-white py-24 px-4">
        <div className="absolute inset-0 opacity-10 dark:opacity-5 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-purple-400 via-transparent to-transparent" />
        <div className="relative max-w-4xl mx-auto text-center">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest bg-white/20 text-white mb-6">
            {ja ? 'ウェブ & AI ソリューション' : 'Web & AI Solutions'}
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-6">
            {ja
              ? '関西ビジネスのための\nバイリンガル Web & AI ソリューション'
              : 'Bilingual Web & AI Solutions\nfor Kansai Businesses'}
          </h1>
          <p className="text-lg md:text-xl text-indigo-100 dark:text-gray-300 max-w-2xl mx-auto mb-10">
            {ja
              ? 'ウェブサイトから社内業務システムまで。AIエンジニアリングで業務効率と売上の両方を伸ばします。英語・日本語完全対応。'
              : 'From websites to internal business systems — AI engineering that streamlines your operations and grows revenue. In English and Japanese.'}
          </p>
          <a
            href="#consultation-form"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-indigo-700 font-bold rounded-xl hover:bg-indigo-50 transition shadow-lg text-base"
          >
            {ja ? '無料相談を予約する' : 'Book a Free Consultation'}
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </section>

      {/* Positioning tagline */}
      <section className="bg-white dark:bg-dark-surface border-b border-light-border dark:border-dark-border py-8 px-4">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-1">
              {ja ? 'ポジショニング' : 'Our Positioning'}
            </p>
            <p className="text-xl font-bold text-gray-900 dark:text-white">
              {ja
                ? '「フリーランスウェブ開発者」ではなく…'
                : 'Not just a "freelance web developer" —'}
            </p>
            <p className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              {ja
                ? 'ウェブから社内DXまで対応する、バイリンガルAIエンジニアリングパートナー'
                : 'Your Bilingual AI Engineering Partner — from websites to internal DX'}
            </p>
          </div>
          <div className="flex gap-3 flex-wrap justify-center">
            {[
              { en: 'English / Japanese', ja: '英語・日本語' },
              { en: 'AI Engineering', ja: 'AIエンジニアリング' },
              { en: 'Enterprise DX', ja: '法人DX' },
              { en: 'Kansai-Based', ja: '関西拠点' },
            ].map((tag) => (
              <span
                key={tag.en}
                className="px-4 py-2 rounded-full text-sm font-medium bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-700"
              >
                {ja ? tag.ja : tag.en}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Core packages */}
      <section className="py-20 px-4 bg-light-bg dark:bg-dark-bg">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
              {ja ? 'おすすめコアパッケージ' : 'Recommended Core Packages'}
            </h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
              {ja
                ? '3つのメインサービスを組み合わせることで、ビジネスに最適なソリューションを提供します。'
                : 'Three focused offers that work together for lasting business results.'}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {PACKAGES.map((pkg) => (
              <div
                key={pkg.name.en}
                className={`relative bg-white dark:bg-dark-card rounded-2xl border-2 ${pkg.border} shadow-lg overflow-hidden flex flex-col`}
              >
                <div className={`bg-gradient-to-r ${pkg.color} p-6 text-white`}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-2xl">{pkg.rank}</span>
                    <span className="text-xs font-bold uppercase tracking-wider bg-white/20 px-3 py-1 rounded-full">
                      {ja ? pkg.badge.ja : pkg.badge.en}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold leading-snug mb-1">
                    {ja ? pkg.name.ja : pkg.name.en}
                  </h3>
                  <p className="text-2xl font-extrabold mt-2">{pkg.price}</p>
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <ul className="space-y-2.5 mb-8 flex-1">
                    {(ja ? pkg.features.ja : pkg.features.en).map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300">
                        <svg className="w-4 h-4 text-indigo-500 dark:text-purple-400 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#consultation-form"
                    className={`block text-center py-3 px-4 rounded-xl font-semibold text-sm bg-gradient-to-r ${pkg.color} text-white hover:opacity-90 transition`}
                  >
                    {ja ? pkg.cta.ja : pkg.cta.en}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enterprise AI engineering */}
      <section className="py-20 px-4 bg-white dark:bg-dark-surface border-y border-light-border dark:border-dark-border">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 mb-4">
              {ja ? '法人向け' : 'Enterprise'}
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
              {ja ? 'カスタム法人ソリューション' : 'Custom Enterprise Solutions'}
            </h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
              {ja
                ? 'AIエンジニアリングはアプリだけのものではありません。社内業務の自動化、データ活用、売上向上のためのシステムを、御社の業務に合わせて一から設計・構築します。'
                : "AI engineering isn't just for apps. We design and build systems around how your company actually works — automating internal workflows, putting your data to work, and growing revenue."}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {ENTERPRISE_CAPABILITIES.map((cap) => (
              <div
                key={cap.title.en}
                className="bg-light-bg dark:bg-dark-card rounded-2xl border border-light-border dark:border-dark-border p-6 flex flex-col"
              >
                <div className="text-3xl mb-4">{cap.icon}</div>
                <h3 className="font-bold text-lg mb-2 text-gray-900 dark:text-white">
                  {ja ? cap.title.ja : cap.title.en}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed flex-1">
                  {ja ? cap.desc.ja : cap.desc.en}
                </p>
                <p className="mt-4 text-xs font-semibold text-amber-700 dark:text-amber-300">
                  → {ja ? cap.result.ja : cap.result.en}
                </p>
              </div>
            ))}
          </div>

          <h3 className="text-2xl font-bold text-center mb-8">
            {ja ? '導入の流れ' : 'How It Works'}
          </h3>
          <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {PROCESS_STEPS.map((step, i) => (
              <li
                key={step.title.en}
                className="relative rounded-2xl border-2 border-amber-300 dark:border-amber-600 bg-white dark:bg-dark-card p-6"
              >
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 text-white font-bold mb-4">
                  {i + 1}
                </span>
                <h4 className="font-bold text-base mb-2 text-gray-900 dark:text-white">
                  {ja ? step.title.ja : step.title.en}
                </h4>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                  {ja ? step.desc.ja : step.desc.en}
                </p>
              </li>
            ))}
          </ol>

          <div className="text-center">
            <p className="text-gray-500 dark:text-gray-400 mb-2">
              {ja ? '法人プロジェクト：' : 'Enterprise projects:'}{' '}
              <span className="font-extrabold text-2xl text-amber-600 dark:text-amber-400">¥1,000,000〜</span>
            </p>
            <p className="text-xs text-gray-400 dark:text-gray-500 mb-6">
              {ja
                ? '要件定義後にお見積り。補助金・助成金の活用もご相談ください。'
                : 'Quoted after a scoping session. Ask us about local government DX subsidies.'}
            </p>
            <a
              href="#consultation-form"
              className="inline-block py-3 px-8 rounded-xl font-semibold text-sm bg-gradient-to-r from-amber-500 to-orange-600 text-white hover:opacity-90 transition"
            >
              {ja ? '業務課題を相談する' : 'Talk About Your Workflow'}
            </a>
          </div>
        </div>
      </section>

      {/* Full services menu */}
      <section className="py-20 px-4 bg-light-bg dark:bg-dark-bg">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
              {ja ? '全サービス一覧' : 'Full Services Menu'}
            </h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
              {ja
                ? 'ウェブサイトから社内システム、AI自動化まで。必要なものを組み合わせてご利用いただけます。'
                : 'From websites to internal systems and AI automation — mix and match what your business needs.'}
            </p>
          </div>

          <div className="space-y-12">
            {SERVICE_CATEGORIES.map((cat) => (
              <div key={cat.title.en}>
                <div className="flex items-start gap-3 mb-4">
                  <span className="text-3xl leading-none">{cat.icon}</span>
                  <div>
                    <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">
                      {ja ? cat.title.ja : cat.title.en}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {ja ? cat.intro.ja : cat.intro.en}
                    </p>
                  </div>
                </div>

                <div className="overflow-hidden rounded-2xl border border-light-border dark:border-dark-border shadow-sm bg-white dark:bg-dark-surface divide-y divide-light-border dark:divide-dark-border">
                  {cat.services.map((svc) => (
                    <div
                      key={svc.name.en}
                      className="px-6 py-5 flex flex-col md:flex-row md:items-start md:justify-between gap-2 md:gap-6 hover:bg-indigo-50/50 dark:hover:bg-indigo-900/10 transition"
                    >
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <span className="font-semibold text-gray-900 dark:text-white">
                            {ja ? svc.name.ja : svc.name.en}
                          </span>
                          {svc.tag && (
                            <span
                              className={`px-2 py-0.5 text-xs rounded-full ${
                                svc.tag.en === 'Enterprise'
                                  ? 'bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300'
                                  : 'bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300'
                              }`}
                            >
                              {ja ? svc.tag.ja : svc.tag.en}
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                          {ja ? svc.desc.ja : svc.desc.en}
                        </p>
                        <p className="text-xs text-gray-400 dark:text-gray-500 mt-1.5">
                          <span className="font-semibold">{ja ? '対象：' : 'Best for: '}</span>
                          {ja ? svc.bestFor.ja : svc.bestFor.en}
                        </p>
                      </div>
                      <div className="md:text-right font-bold text-indigo-600 dark:text-purple-400 whitespace-nowrap md:pt-0.5">
                        {svc.price}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <p className="text-xs text-gray-400 dark:text-gray-500 text-center mt-8">
            {ja
              ? '* 価格はプロジェクトの範囲と要件によって異なります。「〜」は最低価格の目安です。お見積りは無料です。'
              : '* Prices vary based on project scope and requirements. "〜" means "starting from". Custom quotes are free.'}
          </p>
        </div>
      </section>

      {/* Why choose us */}
      <section className="py-20 px-4 bg-white dark:bg-dark-surface">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-14">
            {ja ? 'なぜSignal Works Designを選ぶのか' : 'Why Signal Works Design?'}
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: '🌏',
                title: { en: 'Truly Bilingual', ja: '真のバイリンガル' },
                desc: {
                  en: 'Native English, fluent Japanese. Your message lands clearly with every customer.',
                  ja: 'ネイティブの英語力と流暢な日本語で、すべてのお客様に正確に伝えます。',
                },
              },
              {
                icon: '🤖',
                title: { en: 'AI-Ready', ja: 'AI対応' },
                desc: {
                  en: 'Not just chatbots — real AI engineering that automates internal workflows and turns your data into revenue.',
                  ja: 'チャットボットだけではありません。社内業務を自動化し、データを売上につなげる本格的なAIエンジニアリング。',
                },
              },
              {
                icon: '⚡',
                title: { en: 'Modern Stack', ja: 'モダン技術スタック' },
                desc: {
                  en: 'Next.js, Vercel, Tailwind — the same stack used by top SaaS products.',
                  ja: 'トップSaaS企業と同じNext.js・Vercel・Tailwindを使用。',
                },
              },
              {
                icon: '🤝',
                title: { en: 'Long-Term Partner', ja: '長期パートナー' },
                desc: {
                  en: 'Monthly support plans mean we stay invested in your growth, not just the launch.',
                  ja: '月額サポートプランで、ローンチ後もあなたの成長を継続的にサポートします。',
                },
              },
            ].map((item) => (
              <div
                key={item.title.en}
                className="bg-white dark:bg-dark-card rounded-2xl border border-light-border dark:border-dark-border p-6 shadow-sm hover:shadow-md transition"
              >
                <div className="text-3xl mb-4">{item.icon}</div>
                <h3 className="font-bold text-lg mb-2 text-gray-900 dark:text-white">
                  {ja ? item.title.ja : item.title.en}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                  {ja ? item.desc.ja : item.desc.en}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 bg-gradient-to-br from-indigo-600 to-purple-700 text-white text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
            {ja ? 'プロジェクトについて話しましょう' : "Let's Talk About Your Project"}
          </h2>
          <p className="text-indigo-100 text-lg mb-10">
            {ja
              ? '無料相談で、あなたのビジネスに最適なウェブ・AIソリューションをご提案します。'
              : 'Free 30-minute consultation. No commitment, no hard sell — just honest advice for your business.'}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#consultation-form"
              className="px-8 py-4 bg-white text-indigo-700 font-bold rounded-xl hover:bg-indigo-50 transition shadow-lg"
            >
              {ja ? '無料相談を予約する' : 'Book a Free Consultation'}
            </a>
            <Link
              href="/"
              className="px-8 py-4 border-2 border-white/40 text-white font-semibold rounded-xl hover:bg-white/10 transition"
            >
              {ja ? 'コースを見る' : 'View Courses'}
            </Link>
          </div>
        </div>
      </section>

      {/* Consultation Form */}
      <ConsultationForm />

    </div>
  );
}
