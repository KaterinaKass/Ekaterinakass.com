// Французская версия главной (переключатель EN / FR у кнопки меню). Структура та же, что в content.ts: меняйте тексты здесь,
// картинки и ссылки на внешние сайты обычно совпадают с английской версией.
import { content, type Content } from "./content";

const { contact, footer: footerEn } = content;

export const contentFr: Content = {
  contact,

  meta: {
    title: "Ekaterina Kasakina — Portfolio",
    description: "Product Designer basée au Luxembourg. Plus de 10 ans à concevoir des produits clairs et des interfaces sereines qui inspirent confiance.",
  },

  hero: {
    ...content.hero,
    left: ["Product", "Designer"],
    right: ["Basée au", "Luxembourg"],
    bubble: ["Bonjour", "Curieux ? Jetez un œil."],
  },

  portrait: {
    ...content.portrait,
    roles: ["Product Designer", "UX/UI Designer", "Web Designer"],
  },

  statement: {
    customIcon: content.statement.customIcon,
    words: [
      { text: "10+ ans", bold: true },
      { text: "à" },
      { text: "concevoir" },
      { text: "des" },
      { text: "produits", br: true },
      { text: "clairs" },
      { text: "et" },
      { text: "des" },
      { text: "interfaces" },
      { text: "sereines", br: true },
      { text: "qui" },
      { text: "inspirent" },
      { text: "confiance" },
    ],
  },

  services: {
    title: "Services",
    subtitle: "J’aide les équipes à transformer leurs idées audacieuses en produits de confiance",
    // кружок за курсором на карточке (ведёт к работам)
    hoverCta: "Voir les projets",
    hoverHref: "/work",
    prev: "Service précédent",
    next: "Service suivant",
    // названия услуг — как на intrepide.lu
    items: [
      { title: "Branding", icon: "branding", tags: "Logo · Identité · Charte" },
      { title: "Web", icon: "web", tags: "Sites · Landing pages · UX/UI" },
      { title: "Création de contenu", icon: "content", tags: "Réseaux · Présentations · Visuels" },
      { title: "Marketing digital", icon: "marketing", tags: "Campagnes · Pubs · LinkedIn" },
      { title: "Production photo", icon: "photo", tags: "Shootings · Retouche · Direction artistique" },
      { title: "Production vidéo", icon: "video", tags: "Reels · Motion · Montage" },
    ],
    outro:
      "Je rejoins les équipes à toutes les étapes : de la recherche et des premiers parcours jusqu’à une interface aboutie et un design system qui grandit avec le produit. Je soigne les détails que l’on remarque et ceux que l’on ne remarque pas, et j’aligne produit, développeurs et business. Résultat : un produit serein, clair et prêt à évoluer.",
  },

  shipped: {
    title: "Projets livrés",
    subtitle: "Des produits que j’ai conçus et lancés, des premiers parcours aux fonctionnalités utilisées au quotidien.",
    cta: "Voir tous les projets",
    ctaHref: "/work",
    // стрелки под карточками (подписи для экранных читалок)
    prev: "Projet précédent",
    next: "Projet suivant",
    items: [
      { name: "Belval Digital", category: "Site d’agence digitale", href: "/work/belval-digital", cover: "/images/cases/belval/belval-cover-v2.jpg" },
      { name: "Extra Pay", category: "Application fintech", href: "/work/fintech-app", cover: "/images/cases/fintech-app/extra-pay-cover.jpg" },
      { name: "Cyberr", category: "Tests techniques", href: "/work/cyberr-technical-tests", cover: "/images/cases/cyberr-tests/tests-cover-v2.webp" },
      { name: "Revolut", category: "Carte personnalisée · Concept", href: "/work/revolut-custom-card", cover: "/images/cases/revolut-card/revolut-card-cover.jpg" },
      { name: "DevFest Luxembourg", category: "Site d’événement", href: "/work/devfest", cover: "/images/cases/devfest/devfest-cover.jpg" },
      { name: "Cyberr", category: "Site · Lovable + Claude", href: "/work/cyberr-site", cover: "/images/cases/cyberr-site/site-cover.jpg" },
      { name: "Cyberr", category: "Marque · Pitch deck · Print", href: "/work/cyberr-brand", cover: "/images/cases/cyberr-brand/brand-cover-v2.jpg" },
      { name: "Cyberr", category: "Refonte bleue · Web · LinkedIn", href: "/work/cyberr-blue", cover: "/images/cases/cyberr-blue/blue-cover-v2.jpg" },
      { name: "Cyberr", category: "Onboarding", href: "/work/cyberr-onboarding", cover: "/images/cases/cyberr-onboarding/onb-cover-v3.webp" },
    ],
  },

  process: {
    title: ["Le processus", "fait le produit."],
    intro:
      "Un bon produit n’est jamais un heureux hasard. Il naît de questions posées tôt, de preuves honnêtes et du\ncourage de dire non à ce qui ne sert pas l’utilisateur. Et un prototypage très rapide avec des outils d’IA.",
    introMobile:
      "Un bon produit n’est jamais un hasard. Il naît de questions posées tôt, de preuves honnêtes, du courage de dire non et de l’IA.",
    pillars: [
      { icon: "research", title: "Guidé par la recherche", text: "Chaque décision part de preuves : entretiens, tests utilisateurs et analytics passent avant la première maquette." },
      { icon: "systems", title: "Systèmes évolutifs", text: "Des composants et des tokens pensés pour durer au-delà d’une fonctionnalité. Un design system est une infrastructure partagée par toute l’équipe." },
      { icon: "outcomes", title: "Résultats business", text: "Chaque parcours est lié à une métrique : conversion, rétention, temps de réalisation. Ce qui ne se mesure pas n’est pas terminé." },
    ],
    results: [
      { value: "10+", product: "Product design", label: "ans d’expérience" },
      { value: "22", product: "LinkedIn", label: "recommandations" },
      { value: "#1", product: "Nom du projet", label: "remplacez par votre résultat" },
    ],
    skills: ["Product discovery", "Recherche utilisateur", "Prototypage", "Design systems", "Développement front-end", "Design visuel", "Branding", "Design marketing", "Design pour les réseaux sociaux", "Accessibilité WCAG", "Workflows IA"],
    tools: content.process.tools,
    access: {
      title: "Lisible par tous",
      text: "Je vérifie chaque écran pour qu’il fonctionne aussi pour les personnes malvoyantes ou qui naviguent au clavier, selon les WCAG, la norme mondiale d’accessibilité.",
      bad: { label: "Difficile à lire", ratio: "1,7:1" },
      good: { label: "Facile à lire", ratio: "13,9:1" },
    },
    explode: "Secouer les compétences",
    tidy: "Remettre les compétences en place",
  },

  projects: {
    titleTop: "PROJETS",
    titleBottom: "CHOISIS",
    viewLabel: "Voir le projet",
    subtitle: "Une sélection de projets en branding, product design et systèmes visuels, chacun construit avec intention.",
    items: content.projects.items.map((p) => ({
      ...p,
      href: p.href,
      category: ({ "Web platform": "Plateforme web", "Mobile app": "Application mobile", Research: "Recherche" } as Record<string, string>)[p.category] ?? p.category,
    })),
  },

  testimonials: {
    title: ["Recommandée", "par de belles équipes"],
    countLabel: "recommandations sur LinkedIn",
    href: content.testimonials.href,
    prev: "Recommandation précédente",
    next: "Recommandation suivante",
    more: "Lire la suite",
    less: "Réduire",
  },

  footer: {
    ...footerEn,
    lead: "Créons ensemble quelque chose",
    big: ["D’IMPACTANT", "ET DE MARQUANT"],
    reachOut: "Démarrer une conversation",
    whatsapp: { label: "Me contacter sur WhatsApp", href: footerEn.whatsapp.href },
    orEmail: "ou écrivez-moi directement : ",
    socials: footerEn.socials,
    creditLeft: ["Conçu dans ", "Figma"],
    creditRight: ["Développé avec ", "Claude Code"],
  },

  about: {
    ...content.about,
    meta: {
      title: "À propos — Ekaterina Kasakina",
      description: "Product Designer orientée IA, avec 10 ans d’expérience sur des produits à forte charge, pensés mobile first.",
    },
    title: ["Product Designer", "orientée IA"],
    intro: [
      "Product Designer orientée IA, avec 10 ans d’expérience sur de grands projets européens à forte charge, toujours pensés mobile first. J’aime résoudre des problèmes humains et aider les entreprises à grandir en concevant des sites de services professionnels et des applications mobiles.",
      "Je travaille chez Cyber.ai, la plateforme de référence mondiale pour les professionnels de la cybersécurité. Je collabore avec les ingénieurs et les parties prenantes pour comprendre les besoins des utilisateurs, je mène des entretiens et des tests utilisateurs, je crée des wireframes et des prototypes, et je livre le design visuel haute fidélité avec Figma, Figma Make, Lovable, Claude et la suite Adobe.",
      "Mon projet préféré là-bas : les Technical Tests, une façon ludique pour les spécialistes de la cybersécurité de prouver leurs compétences. Chaque défi résolu rapporte des points, et un classement en direct transforme l’entraînement en compétition amicale.",
    ],
    photoAlt: "Ekaterina Kasakina",
    stats: [
      { value: "10+", label: "ans en product design" },
      { value: "2006", label: "je présente des projets aux parties prenantes depuis" },
      { value: "MSc", label: "en Interaction Design" },
    ],
    servicesTitle: ["Services", "& expertise"],
    services: [
      { icon: "product", label: "Product design" },
      { icon: "uxui", label: "Design UX/UI" },
      { icon: "research", label: "Recherche UX" },
      { icon: "testing", label: "Tests utilisateurs" },
      { icon: "interaction", label: "Design d’interaction" },
      { icon: "prototyping", label: "Prototypage" },
      { icon: "systems", label: "Design systems" },
      { icon: "mobile", label: "Applications mobiles" },
      { icon: "web", label: "Design web" },
      { icon: "visual", label: "Design visuel" },
      { icon: "brand", label: "Identité de marque" },
      { icon: "ad", label: "Design publicitaire" },
      { icon: "animation", label: "Animation" },
      { icon: "3d", label: "Design 3D" },
      { icon: "illustration", label: "Illustration" },
      { icon: "typography", label: "Typographie" },
      { icon: "presentation", label: "Design de présentations" },
    ],
    facts: [
      "Mobile first",
      "Produits à forte charge",
      "Workflows IA",
      "Entretiens et tests utilisateurs",
      "Figma · Figma Make",
      "Lovable + Claude",
      "Design de services et social",
      "Adore voyager",
      "Nouvelles rencontres, nouvelles cultures",
    ],
    skillsTitle: ["Compétences", "en product design"],
    skills: [
      { icon: "ux", title: "Expérience et interface utilisateur", text: "Maîtrise des user stories, storyboards, personas, plans de site, wireframes et prototypes basse et haute fidélité." },
      { icon: "analytics", title: "Esprit analytique", text: "J’aime la recherche et l’analyse de données. Je sais définir les bons KPI et tirer des enseignements des données." },
      { icon: "research", title: "Recherche utilisateur et empathie", text: "Grâce à mon expérience en design de services et design social, je comprends le rôle de la conception centrée utilisateur et je mène les entretiens avec empathie. Je sais planifier et conduire des tests utilisateurs et des enquêtes." },
      { icon: "team", title: "Travail d’équipe et communication", text: "J’ai vécu plusieurs très belles expériences au sein d’équipes. Je présente des projets aux parties prenantes depuis 2006." },
      { icon: "visual", title: "Design visuel", text: "Je maîtrise la typographie, la théorie des couleurs et la hiérarchie visuelle, et je suis de près les dernières tendances du design." },
    ],
    communityTitle: ["Communauté", "& événements"],
    community: [
      { ...content.about.community[0], role: "Responsable de la communauté", alt: "Meetup Friends of Figma Luxembourg", cta: "Voir nos événements" },
      { ...content.about.community[1], role: "Directrice de la création", alt: "Logo DevFest Luxembourg", cta: "Visiter devfest.lu" },
    ],
    background:
      "Mon parcours en web design m’a menée vers ce métier, puis j’ai obtenu un MSc en Interaction Design. J’adore voyager, rencontrer de nouvelles personnes et découvrir de nouvelles cultures.",
    cv: { label: "Télécharger le CV", href: content.about.cv.href },
    linkedinLabel: "LinkedIn",
    ctaTitle: ["Dites-moi", "ce dont vous avez besoin !"],
    ctaText: "Les projets intéressants m’attirent toujours.",
  },

  contactForm: {
    title: "Démarrer une conversation",
    name: "Nom",
    email: "E-mail",
    subject: "Objet",
    subjects: ["Demande de projet", "Nouvelle opportunité", "Collaboration", "Conférence / presse", "Autre chose"],
    message: "Message",
    placeholders: { name: "Votre nom", email: "Votre e-mail", message: "Quelques lignes sur ce que vous avez en tête..." },
    send: "Envoyer le message",
    sending: "Envoi…",
    close: "Fermer",
    errors: {
      name: "Indiquez votre nom",
      emailEmpty: "Indiquez votre e-mail",
      email: "Saisissez un e-mail du type nom@entreprise.com",
      message: "Écrivez quelques mots",
    },
    didYouMean: "Vouliez-vous dire",
    sent: { title: "Merci !", text: "Votre message est bien parti. Je vous réponds d’ici quelques jours.", again: "Envoyer un autre message" },
    failed: "Une erreur est survenue, le message n’a pas été envoyé. Réessayez ou écrivez-moi directement :",
  },

  menu: {
    links: [
      { label: "Accueil", href: "#top" },
      { label: "Projets", href: "/work" },
      { label: "À propos", href: "/about" },
      { label: "Contact", href: "#contact", form: true },
    ],
    emailButton: "M’écrire",
    emailCopied: "Copié !",
    open: "Menu",
    close: "Fermer",
    language: "Langue",
  },

  work: {
    meta: {
      title: "Projets — Ekaterina Kasakina",
      description: "Études de cas en product design : produits B2B et B2C, applications mobiles, SaaS et IA.",
    },
    title: "Projets livrés.",
    intro:
      "Chaque cas part d’un vrai problème business, puis détaille les décisions, les compromis et le résultat. Commencez par celui qui ressemble le plus à votre contexte.",
    filterLabel: "Filtrer les projets par catégorie",
    all: "Tous",
    categories: [
      { id: "b2c", label: "B2C" },
      { id: "b2b", label: "B2B" },
      { id: "mobile", label: "App mobile" },
      { id: "saas", label: "SaaS" },
      { id: "ai", label: "IA" },
    ],
    open: "Voir le cas",
    soon: "Bientôt",
    empty: "Pas encore de projet dans cette catégorie.",
    items: [
      {
        name: "Belval Digital",
        href: "/work/belval-digital",
        tags: ["b2b", "ai"],
        years: "",
        result: "Site en ligne",
        resultNote: "Site d’agence avec packs et commande en ligne",
        cover: "/images/cases/belval/belval-cover-v2.jpg",
      },
      {
        name: "Tests techniques Cyberr",
        href: "/work/cyberr-technical-tests",
        tags: ["b2b", "saas", "ai"],
        years: "",
        result: "Les compétences, pas le CV",
        resultNote: "Des tests pratiques pour recruter en cybersécurité",
        cover: "/images/cases/cyberr-tests/tests-cover-v2.webp",
      },
      {
        name: "Onboarding Cyberr",
        href: "/work/cyberr-onboarding",
        tags: ["b2b", "saas", "ai"],
        years: "",
        result: "10 étapes",
        resultNote: "Du CV à un profil prêt pour le matching IA",
        cover: "/images/cases/cyberr-onboarding/onb-cover-v3.webp",
      },
      {
        name: "Fintech App Design",
        href: "/work/fintech-app",
        tags: ["b2c", "mobile"],
        years: "",
        result: "1 geste",
        resultNote: "Dépôt, envoi, épargne et change entre devises",
        cover: "/images/cases/fintech-app/extra-pay-cover.jpg",
      },
      {
        name: "Carte personnalisée Revolut",
        href: "/work/revolut-custom-card",
        tags: ["b2c", "mobile", "ai"],
        years: "",
        result: "11 → 5",
        resultNote: "Écrans du catalogue à la commande, concept",
        cover: "/images/cases/revolut-card/revolut-card-cover.jpg",
      },
      {
        name: "DevFest Luxembourg",
        href: "/work/devfest",
        tags: ["b2c"],
        years: "",
        result: "Site en ligne",
        resultNote: "Site de l’événement pour le GDG Luxembourg",
        cover: "/images/cases/devfest/devfest-cover.jpg",
      },
      {
        name: "Site Cyberr",
        href: "/work/cyberr-site",
        tags: ["b2b", "ai"],
        years: "",
        result: "Sans Figma",
        resultNote: "Réalisé avec Lovable + Claude, avec une vidéo de lancement",
        cover: "/images/cases/cyberr-site/site-cover.jpg",
      },
      {
        name: "Marque Cyberr",
        href: "/work/cyberr-brand",
        tags: ["b2b", "ai"],
        years: "",
        result: "4 formats",
        resultNote: "Pitch deck, présentations, brochure, cartes de visite",
        cover: "/images/cases/cyberr-brand/brand-cover-v2.jpg",
      },
      {
        name: "Cyberr blue",
        href: "/work/cyberr-blue",
        tags: ["b2b", "ai"],
        years: "",
        result: "5 formats",
        resultNote: "Landing, partenariats, mobile, présentation, LinkedIn",
        cover: "/images/cases/cyberr-blue/blue-cover-v2.jpg",
      },
    ],
  },

  caseStudy: {
    backToWork: "Retour aux projets",
    views: { summary: "Résumé", full: "Étude complète" },
    viewsLabel: "Vue de l’étude de cas",
    onThisPage: "Sur cette page",
    scriptsTitle: "Scripts de recherche",
    scriptsText: "Entretiens et tests d’utilisabilité",
  },
};
