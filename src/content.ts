// Весь контент страницы в одном месте. Сейчас здесь плейсхолдеры, меняйте тексты и пути к картинкам тут.

const EMAIL = "kass.ekaterina@gmail.com";
const INSTAGRAM = "https://www.instagram.com/kass.ekaterina/";
const LINKEDIN = "https://www.linkedin.com/in/ekaterinakass/";
// ссылка на X (Twitter) для футера
const X_URL = "https://x.com/Ekaterina_Kass";

export const content = {
  contact: { email: EMAIL, linkedin: LINKEDIN },

  meta: {
    title: "Ekaterina Kasakina — Product, UX/UI & Web Designer in Luxembourg",
    description: "Product, UX/UI and web designer in Luxembourg with 10+ years of experience: websites, mobile apps, branding, design systems and UX research.",
  },

  hero: {
    firstLine: "EKATERINA",
    secondLine: "KASAKINA",
    left: ["Product", "Designer"],
    right: ["Based in", "Luxembourg"],
    signature: "/images/signature.webp",
    signatureWhite: "/images/signature-white.webp", // белая версия для синего блока с фото
    // бабл у курсора после интро (только десктоп): тексты печатаются по очереди
    bubble: ["Hey there", "Curious? Have a look."],
  },

  portrait: {
    image: "/images/ekaterina.webp",
    alt: "Ekaterina Kasakina",
    roles: ["Product Designer", "UX/UI Designer", "Web Designer"],
  },

  statement: {
    // своя 3D-иконка справа сверху: положите SVG по этому пути (папка public).
    // Пока файла нет, на этом месте показывается пиксельный робот.
    customIcon: "/icons/tool.svg",
    // bold: true выделяет слово жирным
    words: [
      { text: "10+ years", bold: true },
      { text: "of" },
      { text: "shaping" },
      { text: "clear", br: true },
      { text: "products" },
      { text: "and", mobile: "&" }, // на телефоне «&», чтобы текст уместился в 3 строки
      { text: "calm" },
      { text: "interfaces", br: true },
      { text: "people" },
      { text: "trust" },
    ] as { text: string; bold?: boolean; br?: boolean; mobile?: string }[],
  },

  // блок «Services» (по образцу intrepide.lu), стоит под «Work I've shipped»: заголовок и подзаголовок → слайдер квадратных карточек → кнопка и текст в две колонки.
  // image — квадратная обложка карточки (на десктопе показывается ч/б, цветная при наведении)
  services: {
    title: "Services",
    subtitle: "I help teams turn bold ideas into products people trust",
    // кружок за курсором на карточке (ведёт к работам)
    hoverCta: "View work",
    hoverHref: "/work",
    prev: "Previous service",
    next: "Next service",
    // названия услуг — как на intrepide.lu
    items: [
      { title: "Branding", icon: "branding", tags: "Logo · Identity · Guidelines" },
      { title: "Website design", icon: "web", tags: "Websites · Landing pages · UX/UI" },
      { title: "Content creation", icon: "content", tags: "Social · Decks · Visuals" },
      { title: "Digital marketing", icon: "marketing", tags: "Campaigns · Ads · LinkedIn" },
      { title: "Photo production", icon: "photo", tags: "Shoots · Retouch · Art direction" },
      { title: "Video production", icon: "video", tags: "Reels · Motion · Editing" },
    ],
    // заказ услуг: кнопка на карточке, итог под лентой и выбор в форме заявки
    booking: { add: "Add", added: "Added", addLabel: "Add to request:", removeLabel: "Remove from request:", cta: "Request services" },
    allLink: "All services and prices", // кнопка рядом с «Request services»; на телефоне — ссылка под текстом
    outro:
      "I join teams at any stage: from research and first flows to a polished interface and a design system that scales. I care about the details people notice and the ones they don’t, and I keep product, developers and business on the same page. The result is a product that looks calm, feels clear and is ready to grow.",
  },

  // блок «Work I've shipped»: наклонённые карточки, которые въезжают и едут лентой при прокрутке (перед Selected work)
  // cover — обложка 4:3 (на телефоне карточка вертикальная, картинка обрезается по центру). Без cover — заглушка с номером.
  shipped: {
    title: "Work I've shipped",
    subtitle: "Products I've designed and launched, from first flows to features people use every day.",
    // кнопка «See all work» под карточками сейчас не показывается (под лентой только стрелки); текст оставлен на случай возврата
    cta: "See all work",
    ctaHref: "/work",
    // стрелки под карточками (подписи для экранных читалок)
    prev: "Previous project",
    next: "Next project",
    items: [
      // art — нарисованная заглушка вместо cover: "phone" (мокап айфона с лого), "gradient" (градиент с названием)
      { name: "Belval Digital", category: "Digital agency website", href: "/work/belval-digital", cover: "/images/cases/belval/belval-cover-v4.jpg" },
      { name: "Extra Pay", category: "Fintech app", href: "/work/fintech-app", cover: "/images/cases/fintech-app/extra-pay-cover.jpg" },
      { name: "Cyberr", category: "Airbus Technical Test", href: "/work/cyberr-technical-tests", cover: "/images/cases/cyberr-tests/tests-cover-v2.webp" },
      { name: "Revolut", category: "Custom card · Concept", href: "/work/revolut-custom-card", cover: "/images/cases/revolut-card/revolut-card-cover.jpg" },
      { name: "DevFest Luxembourg", category: "Event website", href: "/work/devfest", cover: "/images/cases/devfest/devfest-cover.jpg" },
      { name: "Cyberr", category: "Platform · Lovable + Claude", href: "/work/cyberr-site", cover: "/images/cases/cyberr-site/site-cover.jpg" },
      { name: "Cyberr", category: "Brand · Pitch deck · Print", href: "/work/cyberr-brand", cover: "/images/cases/cyberr-brand/brand-cover-v2.jpg" },
      { name: "Cyberr", category: "Blue redesign · Web · LinkedIn", href: "/work/cyberr-blue", cover: "/images/cases/cyberr-blue/blue-cover-v2.jpg" },
      { name: "Cyberr", category: "Onboarding", href: "/work/cyberr-onboarding", cover: "/images/cases/cyberr-onboarding/onb-cover-v3.webp" },
      { name: "Centrobill", category: "Fintech website", href: "/work/centrobill", cover: "/images/cases/centrobill/centrobill-cover.jpg" },
      { name: "S-Net Business", category: "Online banking · 3D · Concept", href: "/work/snet-business", cover: "/images/cases/snet/snet-cover-v2.jpg" },
    ] as { name: string; category: string; href: string; cover?: string; art?: "phone" | "gradient" }[],
  },

  // блок «Process is the product» (после Work I've shipped): сетка плиток — принципы, итоги, навыки, инструменты
  process: {
    // [жирная часть, обычная часть]
    title: ["Process", "is the product."],
    intro:
      "Strong products aren't a lucky accident. They grow out of early questions, honest evidence and the\nconfidence to say no when something doesn't serve the user. And very fast prototyping with AI tools.",
    // короче для телефона: ровно 4 строки при 16px
    introMobile:
      "Strong products aren't a lucky accident. They grow from early questions, honest evidence, the courage to say no and fast AI prototyping.",
    // icon: research | systems | outcomes (линейные иконки в ProcessSection.tsx)
    pillars: [
      { icon: "research", title: "Research-led", text: "Every decision starts with evidence: interviews, usability tests and analytics come before the first frame." },
      { icon: "systems", title: "Scalable systems", text: "Components and tokens built to outlive single features. A design system is shared infrastructure for the whole team." },
      { icon: "outcomes", title: "Business outcomes", text: "Each flow is tied to a metric: conversion, retention, time-to-task. If it can't be measured, it isn't finished." },
    ] as { icon: "research" | "systems" | "outcomes"; title: string; text: string }[],
    // ЗАГЛУШКИ: замените на свои итоги. value — то, что крутится счётчиком (цифры и знаки), product — строка над числом
    results: [
      { value: "10+", product: "Product design", label: "years of experience" },
      { value: "22", product: "LinkedIn", label: "recommendations" },
      { value: "#1", product: "Project name", label: "replace with your result" },
    ],
    skills: ["Product discovery", "User research", "User interviews", "Usability testing", "A/B testing", "Personas", "Journey mapping", "Competitor analysis", "Information architecture", "Prototyping", "Design systems", "Visual design", "Front-end development", "Branding", "Marketing design", "Social media design", "WCAG accessibility", "AI workflows"],
    // эти навыки видны только на десктопе (от 1100px), чтобы плитка на планшете и телефоне была компактной
    skillsWide: ["User interviews", "Usability testing", "A/B testing", "Personas", "Journey mapping", "Competitor analysis", "Information architecture"],
    // логотипы лежат в public/images/apps/<имя в нижнем регистре, пробелы → дефис>.webp (иконки со скруглением как у iOS)
    tools: ["Figma", "Claude", "Stitch", "Lovable", "Unicorn Studio", "Creative Cloud", "Photoshop", "Cursor", "GitHub", "Framer", "Gemini", "Lottie"],
    // плитка про доступность в сетке Process (на месте бывшей ленты приложений)
    access: {
      title: "Readable for everyone",
      text: "Every screen also works for people with low vision or who use only a keyboard (WCAG).",
      bad: { label: "Hard to read", ratio: "1.7:1" },
      good: { label: "Easy to read", ratio: "13.9:1" },
    },
    explode: "Shake up the skills",
    tidy: "Put the skills back",
  },

  projects: {
    titleTop: "SELECTED",
    titleBottom: "WORK",
    viewLabel: "View project", // кнопка у курсора над карточками
    subtitle:
      "Selection of projects across branding, product design, and visual systems - each one built with intention.",
    items: [
      // logo: картинка вместо плейсхолдера (w/h — размеры на карточке в px)
      // preview: картинка на фоне карточки при наведении (обычно первое изображение кейса)
      {
        name: "Cyberr",
        year: "2026",
        category: "Product design | Art direction",
        href: "/work/cyberr-technical-tests",
        // maxW / maxWMobile — ширина логотипа в % от карточки, как в референсе
        logo: { src: "/logos/cyberr.png", w: 155, h: 48, maxW: 35, maxWMobile: 65 },
        preview: "/images/cases/cyberr-tests/Tests-Tests.webp",
      },
      { name: "Project Two", year: "2025", category: "Web platform", href: "#" },
      { name: "Project Three", year: "2025", category: "Mobile app", href: "#" },
      { name: "Project Four", year: "2024", category: "Design system", href: "#" },
      { name: "Project Five", year: "2023", category: "Product design", href: "#" },
      { name: "Project Six", year: "2023", category: "Research", href: "#" },
    ] as { name: string; year: string; category: string; href: string; logo?: { src: string; w: number; h: number; maxW?: number; maxWMobile?: number }; preview?: string }[],
  },

  // блок отзывов перед футером; сами отзывы лежат в src/testimonials.ts
  testimonials: {
    // [жирная часть, обычная часть]
    title: ["Recommended", "by great teams"],
    countLabel: "reviews on LinkedIn",
    href: `${LINKEDIN}details/recommendations/`,
    prev: "Previous recommendation",
    next: "Next recommendation",
    more: "Show more",
    less: "Show less",
  },

  footer: {
    avatar: "/images/character-v5.webp",
    avatarAspect: 893 / 1750, // ширина / высота картинки персонажа
    lead: "Let's make something",
    big: ["IMPACTFUL", "AND STRIKING"],
    reachOut: "Send a quick message", // по ширине почти как «Contact via WhatsApp» (157 и 155 px), кнопки выглядят парой
    // https://wa.me/<номер без + и пробелов>: +352 691 150 597
    whatsapp: { label: "Contact via WhatsApp", href: "https://wa.me/352691150597" },
    orEmail: "or email directly: ",
    email: EMAIL,
    socials: [
      { label: "Instagram", href: INSTAGRAM, icon: "instagram" },
      { label: "LinkedIn", href: LINKEDIN, icon: "linkedin" },
      { label: "X", href: X_URL, icon: "x" },
    ] as { label: string; href: string; icon: "instagram" | "linkedin" | "mail" | "x" }[],
    // [обычный текст, название жирным]
    creditLeft: ["Designed in ", "Figma"],
    creditRight: ["Built with ", "Claude Code"],
  },

  // страница /about (src/app/about/page.tsx). Блок с годами из референса не переносили.
  about: {
    meta: {
      title: "About Ekaterina Kasakina — Senior Product Designer, Luxembourg",
      description: "Senior Product Designer with 10+ years of experience in Fintech, SaaS and Entertainment. High-traffic, mobile-first digital products for European markets.",
    },
    // заголовок: [жирная часть, обычная часть]
    title: ["AI-driven", "Product Designer"],
    intro: [
      "I'm a Senior Product Designer with 10+ years of experience, working across Fintech, SaaS and Entertainment since 2016, designing high-traffic digital products with a mobile-first approach for leading European markets. I combine product thinking, UX/UI, visual design and motion to create engaging digital experiences.",
      "Currently at Cyberr.ai, I design experiences for an AI-driven cybersecurity talent marketplace, collaborating with product and engineering teams to transform complex requirements into user-centred solutions. My core expertise spans product strategy, design systems, prototyping, UX research, usability testing and data analysis.",
      "Passionate about the intersection of design, technology and AI, I'm constantly exploring new ways to turn ideas into meaningful digital experiences.",
    ],
    photo: "/images/about/ekaterina-portrait-v2.webp",
    photoAlt: "Ekaterina Kasakina",
    // value крутится одометром (цифры), остальные знаки проявляются
    stats: [
      { value: "10+", label: "years in product design" },
      { value: "2006", label: "presenting projects to stakeholders since" },
      { value: "MSc", label: "in Interaction Design" },
    ],
    // блок «Услуги» — плашки-теги под первым экраном (заменил цифры stats, они пока скрыты)
    servicesTitle: ["Services", "& expertise"],
    // icon: product | uxui | research | testing | interaction | prototyping | systems | mobile | web | visual | brand | ad | animation | 3d | illustration | typography | presentation
    services: [
      { icon: "product", label: "Product Design" },
      { icon: "uxui", label: "UX/UI Design" },
      { icon: "research", label: "UX Research" },
      { icon: "testing", label: "Usability Testing" },
      { icon: "interaction", label: "Interaction Design" },
      { icon: "prototyping", label: "Prototyping" },
      { icon: "systems", label: "Design Systems" },
      { icon: "mobile", label: "Mobile App Design" },
      { icon: "web", label: "Web Design" },
      { icon: "visual", label: "Visual Design" },
      { icon: "brand", label: "Brand Design" },
      { icon: "ad", label: "Ad Design" },
      { icon: "animation", label: "Motion Design" },
      { icon: "3d", label: "3D Design" },
      { icon: "illustration", label: "Illustration" },
      { icon: "typography", label: "Typography" },
      { icon: "presentation", label: "Presentation Design" },
    ],
    facts: [
      "FinTech, SaaS & B2B",
      "High-traffic products",
      "Mobile-first",
      "AI-driven products",
      "Cybersecurity",
      "Product strategy",
      "Data analysis",
      "Figma · Figma Make",
      "Claude · Lovable",
      "Google Stitch · Unicorn Studio",
      "Adobe Creative Cloud",
    ],
    skillsTitle: ["Product Design", "& UX/UI skills"],
    // icon: ux | visual | research | team | analytics (линейные иконки в AboutPage.tsx)
    skills: [
      { icon: "ux", title: "User Experience & Interface", text: "I create user stories, storyboards, personas, sitemaps, wireframes and prototypes, from low to high fidelity, ready to test with real users.", textMobile: "I create user stories, storyboards, personas, sitemaps, wireframes and prototypes, from low to high fidelity." },
      { icon: "analytics", title: "Analytical skills", text: "I am passionate about research and data analysis. I set up the right KPIs, track them over time and turn raw data into clear, confident product decisions.", textMobile: "I am passionate to do research and data analysis. I can set up proper KPIs and extract information from data." },
      { icon: "research", title: "User research and Empathy", text: "Service and social design taught me empathy: I lead user interviews, plan and run usability tests and surveys, and share findings with the team.", textMobile: "Service and social design taught me empathy: I lead user interviews and plan and run usability tests and surveys." },
      { icon: "team", title: "Teamwork and Communication", text: "I love working in a team and have been presenting projects to stakeholders since 2006. I keep product, developers and business aligned, from early ideas and workshops to the final handoff, launch and beyond, with one shared vision.", textMobile: "I love working in a team and have been presenting projects to stakeholders since 2006, from early ideas to handoff." },
      { icon: "visual", title: "Visual design skills", text: "I know typography, color theory and visual hierarchy, and I follow the latest trends. Every detail, from spacing to motion, is tuned so interfaces look polished, feel calm and stay consistent across every product, screen and brand touchpoint.", textMobile: "I know typography, color theory and visual hierarchy, and follow the latest trends so interfaces look polished." },
    ] as { icon: "ux" | "visual" | "research" | "team" | "analytics"; title: string; text: string; textMobile?: string }[],
    // карточки сообществ (после навыков). logo: true — картинка-логотип на светлом фоне, иначе фото на всю карточку
    communityTitle: ["Community", "& events"],
    community: [
      {
        name: "Friends of Figma Luxembourg",
        role: "Community leader",
        image: "/images/community/friends-of-figma-luxembourg.webp",
        alt: "Friends of Figma Luxembourg meetup",
        href: "https://friends.figma.com/luxembourg",
        cta: "See our events",
      },
      {
        name: "DevFest Luxembourg",
        role: "Creative Director",
        image: "/images/community/devfest-luxembourg.webp",
        alt: "DevFest Luxembourg logo",
        logo: true,
        href: "https://devfest.lu/",
        cta: "Visit devfest.lu",
      },
    ] as { name: string; role: string; image: string; alt: string; logo?: boolean; href: string; cta: string }[],
    background:
      "My background in Web Design attracted me to this field and so I completed a MSc in Interaction design. I love to travel, meet new people, and get exposed to new cultures.",
    // кнопки под абзацем про бэкграунд; файл CV лежит в public/files
    cv: { label: "Download CV", href: "/files/Ekaterina_Kasakina_CV.pdf" },
    linkedinLabel: "LinkedIn",
    // [жирная часть, обычная часть]
    ctaTitle: ["Let me know", "what you need!"],
    ctaText: "Always open to interesting projects & collaborations. Let's connect!",
  },

  contactForm: {
    title: "Start a conversation",
    name: "Name",
    email: "Email",
    subject: "Subject",
    subjects: ["Project inquiry", "New opportunity", "Collaboration", "Speaking / press", "Something else"],
    message: "Message",
    // выбор услуг в форме; если что-то выбрано, сообщение можно не писать
    services: "Services you need",
    servicesHint: "Pick one or more, or just write a message.",
    messageOptional: "Message (optional)",
    placeholders: { name: "Your name", email: "Your email", message: "A few lines about what you have in mind..." },
    send: "Send message",
    sending: "Sending…",
    close: "Close",
    // ошибки под полями; ошибка пустого поля появляется только после нажатия «Send», неверная почта — когда ушли с поля
    errors: {
      name: "Please enter your name",
      emailEmpty: "Please enter your email",
      email: "Enter an email like name@company.com",
      message: "Please write a few words",
    },
    didYouMean: "Did you mean",
    sent: { title: "Thank you!", text: "Your message is on its way. I’ll get back to you within a couple of days.", again: "Send another message" },
    failed: "Something went wrong and the message wasn’t sent. Please try again or email me directly:",
  },

  menu: {
    links: [
      { label: "Home", href: "#top" },
      { label: "Work", href: "/work" }, // отдельная страница со всеми проектами
      { label: "Services", href: "/services" }, // страницы услуг для поиска (src/services.ts)
      { label: "About", href: "/about" }, // отдельная страница; ссылки с "/" меню не дополняет префиксом
      // form: true — пункт открывает форму заявки (как «Start a conversation» в футере), а не ведёт к футеру
      { label: "Contact", href: "#contact", form: true },
    ] as { label: string; href: string; form?: boolean }[],
    emailButton: "Email me",
    emailCopied: "Copied!",
    open: "Menu",
    close: "Close",
    // переключатель языка рядом с кнопкой меню
    language: "Language",
  },

  // отдельная страница /work: все проекты списком с фильтром по категориям (как sarottofabio.com/work, без list/grid)
  work: {
    meta: {
      title: "Work — Ekaterina Kasakina",
      description: "Case studies in product design: B2B and B2C products, mobile apps, SaaS and AI.",
    },
    title: "Work I've shipped.",
    intro:
      "Each case starts with a real business problem, then walks through the decisions, the trade-offs and where it landed. Pick whatever is closest to your context.",
    filterLabel: "Filter projects by category",
    all: "All",
    // порядок фильтров; ключи — в tags у проектов
    categories: [
      { id: "b2c", label: "B2C" },
      { id: "b2b", label: "B2B" },
      { id: "mobile", label: "App Mobile" },
      { id: "saas", label: "SaaS" },
      { id: "ai", label: "AI" },
    ],
    open: "Open case",
    soon: "Coming soon",
    empty: "No projects in this category yet.",
    // years — период работы; result + resultNote — главный итог (крупно + подпись). Пустое поле не показывается.
    // cover / art — превью у курсора, как обложки в «Work I've shipped».
    // ЗАГЛУШКИ: годы, итоги и теги лендингов — заменить настоящими.
    items: [
      {
        name: "Belval Digital",
        href: "/work/belval-digital",
        tags: ["b2b", "ai"],
        years: "",
        result: "Live site",
        resultNote: "Agency site with packages and online ordering",
        cover: "/images/cases/belval/belval-cover-v4.jpg",
      },
      {
        name: "Airbus Technical Test",
        href: "/work/cyberr-technical-tests",
        tags: ["b2b", "saas", "ai"],
        years: "",
        result: "Skills, not CVs",
        resultNote: "Practical tests for security hiring",
        cover: "/images/cases/cyberr-tests/tests-cover-v2.webp",
      },
      {
        name: "Cyberr onboarding",
        href: "/work/cyberr-onboarding",
        tags: ["b2b", "saas", "ai"],
        years: "",
        result: "10 steps",
        resultNote: "From resume to a profile ready for AI matching",
        cover: "/images/cases/cyberr-onboarding/onb-cover-v3.webp",
      },
      {
        name: "Fintech App Design",
        href: "/work/fintech-app",
        tags: ["b2c", "mobile"],
        years: "",
        result: "1 tap",
        resultNote: "Deposit, send, earn and swap across currencies",
        cover: "/images/cases/fintech-app/extra-pay-cover.jpg",
      },
      {
        name: "Revolut custom card",
        href: "/work/revolut-custom-card",
        tags: ["b2c", "mobile", "ai"],
        years: "",
        result: "11 → 5",
        resultNote: "Screens from catalog to order, concept redesign",
        cover: "/images/cases/revolut-card/revolut-card-cover.jpg",
      },
      {
        name: "DevFest Luxembourg",
        href: "/work/devfest",
        tags: ["b2c"],
        years: "",
        result: "Live site",
        resultNote: "Event website for GDG Luxembourg",
        cover: "/images/cases/devfest/devfest-cover.jpg",
      },
      {
        name: "Cyberr platform",
        href: "/work/cyberr-site",
        tags: ["b2b", "ai"],
        years: "",
        result: "No Figma",
        resultNote: "Built with Lovable + Claude, with a launch video",
        cover: "/images/cases/cyberr-site/site-cover.jpg",
      },
      {
        name: "Cyberr brand",
        href: "/work/cyberr-brand",
        tags: ["b2b", "ai"],
        years: "",
        result: "4 formats",
        resultNote: "Pitch deck, sales decks, brochure, business cards",
        cover: "/images/cases/cyberr-brand/brand-cover-v2.jpg",
      },
      {
        name: "Cyberr blue",
        href: "/work/cyberr-blue",
        tags: ["b2b", "ai"],
        years: "",
        result: "5 formats",
        resultNote: "Landing, partnership, mobile, deck, LinkedIn",
        cover: "/images/cases/cyberr-blue/blue-cover-v2.jpg",
      },
      {
        name: "Centrobill",
        href: "/work/centrobill",
        tags: ["b2b"],
        years: "",
        result: "Live site",
        resultNote: "Website for a payment infrastructure platform",
        cover: "/images/cases/centrobill/centrobill-cover.jpg",
      },
      {
        name: "S-Net Business",
        href: "/work/snet-business",
        tags: ["b2b"],
        years: "",
        result: "3D + UI",
        resultNote: "Signing company payments, a personal concept",
        cover: "/images/cases/snet/snet-cover-v2.jpg",
      },
    ] as {
      name: string;
      href: string;
      tags: string[];
      years: string;
      result: string;
      resultNote: string;
      cover?: string;
      art?: "phone" | "gradient";
    }[],
  },

  // общие подписи страниц кейсов (CyberrCase.tsx)
  caseStudy: {
    backToWork: "Back to work",
    views: { summary: "Summary", full: "Full Case Study" },
    viewsLabel: "Case study view",
    onThisPage: "On this page",
    scriptsTitle: "Research scripts",
    scriptsText: "Interviews & usability tests",
  },

};

export type Content = typeof content;
