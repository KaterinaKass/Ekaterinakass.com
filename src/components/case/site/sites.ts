import type { SiteData } from "./SiteCase";

/* Кейсы живых сайтов: DevFest Luxembourg (№5) и Cyberr (№7). Скриншоты сняты с живых сайтов. */

const devfestImg = (kind: "desktop" | "mobile", n: number) => `/images/cases/devfest/devfest-${kind}-0${n}.jpg`;
const cyberrImg = (kind: "desktop" | "mobile", n: number) => `/images/cases/cyberr-site/cyberr-${kind}-0${n}.jpg`;

const DEVFEST_URL = "https://devfest-luxembourg.vercel.app";
const CYBERR_URL = "https://cyberr.ai";

export const devfest: SiteData = {
  host: "devfest-luxembourg.vercel.app",
  desktop: [1, 2, 3, 4, 5, 6].map((n) => devfestImg("desktop", n)),
  mobile: [1, 2, 3].map((n) => devfestImg("mobile", n)),
  en: {
    eyebrow: ["GDG Luxembourg", "Event website"],
    title: "DevFest Luxembourg",
    meta: [
      { label: "Type", value: "Event website, live" },
      { label: "Event", value: "March 4, 2027 · Chamber of Commerce" },
      { label: "Scope", value: "Design, content, front-end" },
      { label: "Audience", value: "Developers, AI builders, partners" },
    ],
    nav: [
      { id: "overview", label: "Overview" },
      { id: "desktop", label: "Desktop" },
      { id: "mobile", label: "Mobile" },
      { id: "built", label: "How it’s built" },
    ],
    cta: { label: "Visit the site", href: DEVFEST_URL },
    overview: [
      "The website of DevFest Luxembourg, the community conference for developers in Luxembourg, organised by GDG Luxembourg.",
      "One page has to work for very different people: attendees looking for the schedule and tickets, speakers answering the call for papers, and companies deciding whether to sponsor. The design keeps Google’s playful colours but gives every audience a clear path.",
    ],
    points: [
      "Hero with date, venue, time and a live countdown, and two clear actions: reserve a place or become a partner.",
      "Call for speakers with deadline and perks, speaker cards and a full schedule across three rooms.",
      "Ticket tiers with what is included, venue details, organizers, partners and FAQ.",
      "Mobile-first: every block was tuned for phones, including Safari quirks.",
    ],
    desktop: { title: "Desktop", text: "Bold colour blocks guide the eye from the event basics to speakers, schedule and tickets." },
    mobile: { title: "Mobile", text: "Most visitors arrive from social posts on their phones, so the key actions stay one thumb away." },
    built: {
      title: "Designed and built as a live site, then refined with the community’s feedback.",
      items: [
        { label: "Stack", text: "HTML, CSS and JavaScript, hosted on Vercel. Light, fast, and easy for organizers to update." },
        { label: "Details", text: "Scroll effects, live countdown, language switch and over 150 small iterations on spacing, copy and mobile." },
      ],
    },
    outro: { title: "See it live", text: "The best way to judge a website is to use it. Open DevFest Luxembourg and click around." },
  },
  fr: {
    eyebrow: ["GDG Luxembourg", "Site d’événement"],
    title: "DevFest Luxembourg",
    meta: [
      { label: "Type", value: "Site d’événement, en ligne" },
      { label: "Événement", value: "4 mars 2027 · Chambre de Commerce" },
      { label: "Périmètre", value: "Design, contenu, front-end" },
      { label: "Public", value: "Développeurs, créateurs IA, partenaires" },
    ],
    nav: [
      { id: "overview", label: "Aperçu" },
      { id: "desktop", label: "Ordinateur" },
      { id: "mobile", label: "Mobile" },
      { id: "built", label: "Réalisation" },
    ],
    cta: { label: "Voir le site", href: DEVFEST_URL },
    overview: [
      "Le site de DevFest Luxembourg, la conférence communautaire des développeurs au Luxembourg, organisée par le GDG Luxembourg.",
      "Une seule page doit servir des publics très différents : les participants qui cherchent le programme et les billets, les speakers qui répondent à l’appel à conférences, et les entreprises qui envisagent un partenariat. Le design garde les couleurs ludiques de Google, avec un chemin clair pour chacun.",
    ],
    points: [
      "Un premier écran avec date, lieu, horaires et compte à rebours, et deux actions claires : réserver sa place ou devenir partenaire.",
      "Appel à speakers avec date limite et avantages, cartes des intervenants et programme complet sur trois salles.",
      "Formules de billets détaillées, lieu, organisateurs, partenaires et FAQ.",
      "Pensé mobile d’abord : chaque bloc ajusté pour le téléphone, y compris les particularités de Safari.",
    ],
    desktop: { title: "Ordinateur", text: "Des blocs de couleur francs guident le regard, des infos clés aux speakers, au programme et aux billets." },
    mobile: { title: "Mobile", text: "La plupart des visiteurs arrivent depuis les réseaux sociaux, sur téléphone : les actions clés restent à portée de pouce." },
    built: {
      title: "Conçu et développé comme un site en ligne, puis affiné grâce aux retours de la communauté.",
      items: [
        { label: "Technique", text: "HTML, CSS et JavaScript, hébergé sur Vercel. Léger, rapide et facile à mettre à jour." },
        { label: "Détails", text: "Effets au scroll, compte à rebours, choix de la langue et plus de 150 itérations sur les espacements, les textes et le mobile." },
      ],
    },
    outro: { title: "Voir le site", text: "Le meilleur moyen de juger un site, c’est de l’utiliser. Ouvrez DevFest Luxembourg et explorez." },
  },
};

export const cyberr: SiteData = {
  host: "cyberr.ai",
  desktop: [1, 2, 3, 4, 5, 6].map((n) => cyberrImg("desktop", n)),
  mobile: [1, 2, 3].map((n) => cyberrImg("mobile", n)),
  video: { src: "/images/cases/cyberr-site/cyberr-video.mp4", poster: "/images/cases/cyberr-site/cyberr-video-poster.jpg" },
  en: {
    eyebrow: ["Cyberr", "Website & launch video"],
    title: "Cyberr website",
    meta: [
      { label: "Product", value: "The professional network for tech and cybersecurity" },
      { label: "Type", value: "Marketing website, live" },
      { label: "Made with", value: "Lovable + Claude, no Figma" },
      { label: "Also", value: "Launch video, generated in Lovable" },
    ],
    nav: [
      { id: "overview", label: "Overview" },
      { id: "video", label: "Video" },
      { id: "desktop", label: "Desktop" },
      { id: "mobile", label: "Mobile" },
      { id: "built", label: "How it’s built" },
    ],
    cta: { label: "Visit cyberr.ai", href: CYBERR_URL },
    overview: [
      "Cyberr is a professional network for people in tech and cybersecurity: verified credentials, communities, career paths and hiring in one place. The website has one job: make the network feel alive and get people to join.",
      "I designed the whole site and its launch video. The latest version was made entirely with Lovable and Claude, without Figma: I designed directly in the browser, on real content and real breakpoints.",
    ],
    points: [
      "A dark, neon-accented look with an illustrated cast of analysts, builders, leaders and mentors.",
      "Story from “Networking & Beyond” to verified profiles, communities, academy and hiring.",
      "Product UI shown in context: feed, credentials, live sessions and shortlists.",
      "Clear calls to action on every screen: join for free, explore the network, get the apps.",
    ],
    video: {
      title: "A launch video, generated in Lovable.",
      text: "The video introduces Cyberr in under two minutes: who it’s for, how the network works and why it’s different. Like the site, it was made in Lovable.",
    },
    desktop: { title: "Desktop", text: "Each section shows a real part of the product, so visitors understand the network before they sign up." },
    mobile: { title: "Mobile", text: "Built and checked on phones from the start: same story, same calls to action, tuned for one hand." },
    built: {
      title: "From prompt to production: no static mockups in the latest version.",
      items: [
        { label: "Lovable", text: "Layouts, components and the launch video, built and iterated live in the browser." },
        { label: "Claude", text: "Copy, structure and code refinements: faster iterations and tighter details." },
        { label: "No Figma", text: "The last version skipped static design files: every decision was made on the real site." },
        { label: "Result", text: "A live marketing site and video, ready for the Product Hunt launch." },
      ],
    },
    outro: { title: "See it live", text: "Open cyberr.ai to see the motion, the illustrations and the details that screenshots can’t show." },
  },
  fr: {
    eyebrow: ["Cyberr", "Site et vidéo de lancement"],
    title: "Site Cyberr",
    meta: [
      { label: "Produit", value: "Le réseau professionnel de la tech et de la cybersécurité" },
      { label: "Type", value: "Site marketing, en ligne" },
      { label: "Réalisé avec", value: "Lovable + Claude, sans Figma" },
      { label: "Aussi", value: "Vidéo de lancement, générée dans Lovable" },
    ],
    nav: [
      { id: "overview", label: "Aperçu" },
      { id: "video", label: "Vidéo" },
      { id: "desktop", label: "Ordinateur" },
      { id: "mobile", label: "Mobile" },
      { id: "built", label: "Réalisation" },
    ],
    cta: { label: "Voir cyberr.ai", href: CYBERR_URL },
    overview: [
      "Cyberr est un réseau professionnel pour la tech et la cybersécurité : certifications vérifiées, communautés, parcours de carrière et recrutement au même endroit. Le site a une mission : rendre le réseau vivant et donner envie de le rejoindre.",
      "J’ai conçu tout le site et sa vidéo de lancement. La dernière version a été réalisée entièrement avec Lovable et Claude, sans Figma : j’ai designé directement dans le navigateur, sur du vrai contenu et de vrais formats d’écran.",
    ],
    points: [
      "Un univers sombre aux accents néon, avec des personnages illustrés : analystes, bâtisseurs, leaders et mentors.",
      "Un récit qui va de « Networking & Beyond » aux profils vérifiés, communautés, académie et recrutement.",
      "L’interface du produit montrée en contexte : fil, certifications, sessions live et shortlists.",
      "Des appels à l’action clairs sur chaque écran : rejoindre gratuitement, explorer le réseau, télécharger l’app.",
    ],
    video: {
      title: "Une vidéo de lancement, générée dans Lovable.",
      text: "La vidéo présente Cyberr en moins de deux minutes : pour qui, comment fonctionne le réseau et ce qui le rend différent. Comme le site, elle a été réalisée dans Lovable.",
    },
    desktop: { title: "Ordinateur", text: "Chaque section montre une vraie partie du produit, pour comprendre le réseau avant de s’inscrire." },
    mobile: { title: "Mobile", text: "Pensé et vérifié sur téléphone dès le départ : même récit, mêmes actions, à portée d’une main." },
    built: {
      title: "Du prompt à la production : aucune maquette statique dans la dernière version.",
      items: [
        { label: "Lovable", text: "Mises en page, composants et vidéo de lancement, construits et itérés en direct dans le navigateur." },
        { label: "Claude", text: "Textes, structure et finitions du code : des itérations plus rapides et plus précises." },
        { label: "Sans Figma", text: "La dernière version s’est passée de fichiers de design : chaque décision a été prise sur le vrai site." },
        { label: "Résultat", text: "Un site marketing et une vidéo en ligne, prêts pour le lancement sur Product Hunt." },
      ],
    },
    outro: { title: "Voir le site", text: "Ouvrez cyberr.ai pour voir les animations, les illustrations et les détails qu’une capture ne montre pas." },
  },
};
