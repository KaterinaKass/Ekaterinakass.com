// Страница цен: /pricing и /fr/tarifs. Средние цены по рынку Люксембурга без НДС (поручение владельца, 20.12.2026).
// Среднее из опубликованных цен студий: по одной цифре от студии, середина её вилки. UX/UI-сценарий (5 дней), дизайн-система (7) и презентация (2)
// посчитаны по средней дневной ставке 750 €, потому что готовых местных цен на них нет.
// Чтобы поменять цену, правьте PRICE и фразы в PRICE_TEXT. Те же цены стоят на belval-digital.lu (seo.py).
// Государственная помощь: guichet.public.lu, SME Packages – Digital (проверено 20.12.2026, страница обновлена 11.03.2025).
import type { Locale } from "@/i18n/config";
import type { Faq } from "./services";

export const AID_URL = {
  en: "https://guichet.public.lu/en/entreprises/financement-aides/regime-sme-packages/soutien-pme/sme-packages-digital.html",
  fr: "https://guichet.public.lu/fr/entreprises/financement-aides/regime-sme-packages/soutien-pme/sme-packages-digital.html",
};

/** Средняя цена в евро без НДС по id услуги (самый простой вариант): для structured data. unit — за день или час. */
export const PRICE: Record<string, { price: number; unit?: "DAY" | "HUR" }> = {
  "web-design": { price: 1200 },
  "ux-ui-design": { price: 3800 },
  "product-design": { price: 750, unit: "DAY" },
  "mobile-app-design": { price: 6500 },
  "ux-research": { price: 1500 },
  "design-systems": { price: 5300 },
  branding: { price: 300 },
  "graphic-design": { price: 1500 },
  "motion-3d-design": { price: 2000 },
  "content-marketing": { price: 270, unit: "HUR" },
};

export const PRICE_TEXT: Record<Locale, Record<string, string>> = {
  en: {
    "web-design": "One-page site about €1,200, site with up to eight pages about €4,600.",
    "ux-ui-design": "One key flow, five days of work, about €3,800.",
    "product-design": "About €750 per day.",
    "mobile-app-design": "Screens and a clickable prototype about €6,500.",
    "ux-research": "User research or a UX audit about €1,500.",
    "design-systems": "Starter Figma library, seven days of work, about €5,300.",
    branding: "Logo about €300, full identity about €1,900.",
    "graphic-design": "Presentation of up to 12 slides, two days of work, about €1,500. Flyer or business card about €300.",
    "motion-3d-design": "Animation of up to 60 seconds about €2,000.",
    "content-marketing": "Photo shoot about €270 for the first hour, company video with half a day of filming about €900.",
  },
  fr: {
    "web-design": "Site d’une page environ 1 200 €, site jusqu’à huit pages environ 4 600 €.",
    "ux-ui-design": "Un parcours clé, cinq jours de travail, environ 3 800 €.",
    "product-design": "Environ 750 € par jour.",
    "mobile-app-design": "Écrans et prototype cliquable environ 6 500 €.",
    "ux-research": "Recherche utilisateur ou audit UX environ 1 500 €.",
    "design-systems": "Première bibliothèque Figma, sept jours de travail, environ 5 300 €.",
    branding: "Logo environ 300 €, identité complète environ 1 900 €.",
    "graphic-design": "Présentation jusqu’à 12 diapositives, deux jours de travail, environ 1 500 €. Flyer ou carte de visite environ 300 €.",
    "motion-3d-design": "Animation jusqu’à 60 secondes environ 2 000 €.",
    "content-marketing": "Séance photo environ 270 € la première heure, vidéo d’entreprise avec une demi-journée de tournage environ 900 €.",
  },
};

export const PRICING = {
  en: {
    title: "Website and Design Prices in Luxembourg: What It Costs",
    description: "Average prices in Luxembourg: one-page website about €1,200, business site about €4,600, logo about €300. What changes the price and the 70% state aid.",
    h1: "How much does design cost in Luxembourg?",
    lead: "On average in Luxembourg, a one-page website costs about €1,200, a site with up to eight pages about €4,600 and a logo about €300. Here are the prices and what changes them.",
    tableTitle: "Average prices in Luxembourg",
    note: "Prices exclude VAT. They are averages of the prices published for Luxembourg, calculated in December 2026. Where days are shown, the price comes from an average day rate of €750. The exact price is in your quote, before any work starts.",
    head: ["Project", "Price", "The price grows with"],
    rows: [
      ["web-design", "Website design", "Page layouts, languages, texts and photos, special functions"],
      ["ux-ui-design", "UX/UI design", "Flows, unique screens, user testing"],
      ["mobile-app-design", "Mobile app design", "Scenarios, separate iOS and Android screens"],
      ["branding", "Branding and logo", "Formats, templates, size of the guidelines"],
      ["ux-research", "UX research", "Participants, recruiting, languages"],
      ["graphic-design", "Presentation", "Slides, state of the text, animation"],
      ["motion-3d-design", "Motion and 3D", "Length, number of scenes, detail"],
      ["product-design", "Product design with your team", "Days per week, length of the stage"],
      ["design-systems", "Design system", "Number of components, products and brands"],
      ["content-marketing", "Photo, video and content", "Filming time, number of finished photos and videos"],
    ],
    aidTitle: "State aid can cover 70% of a website",
    aid: [
      "Small and medium companies in Luxembourg can apply for SME Packages – Digital. The Ministry of the Economy pays back 70% of the eligible costs for projects between €3,000 and €25,000 excluding VAT. Creating or improving a website is on the list.",
      "The company needs a business permit and its registered office in Luxembourg. Contact the House of Entrepreneurship first, or eHandwierk if you are a craft business: they analyse the project before you choose a provider and apply. You pay the invoice, and the aid is paid back after the project is finished.",
    ],
    aidLink: "Official conditions on guichet.lu",
    saveTitle: "How to pay less without losing quality",
    save: ["Start with the smallest version that is useful, and add the rest later.", "Prepare the texts and photos before the design starts.", "Give one person the right to approve the design.", "Show two or three sites you like and say what exactly you like in them."],
    faqTitle: "Questions about prices",
    faq: [
      { q: "How much does a website cost in Luxembourg?", a: "On average about €1,200 for a one-page site and about €4,600 for a site with up to eight pages, excluding VAT. Studios in Luxembourg publish prices from about €900 to €10,000 for a company website, so check what each quote includes." },
      { q: "How do I get an exact price?", a: "Send a few lines about the task, the deadline and, if you can, the budget. You receive the scope, the price and the dates in writing before any work starts." },
      { q: "Why do website quotes in Luxembourg differ so much?", a: "Because they cover different work. Check whether texts, photos, translations, hosting and changes after the launch are included before you compare the totals." },
      { q: "Is it better to hire a freelance designer or an agency?", a: "With a freelancer you talk directly to the person who does the work. An agency makes sense when you need many specialists at the same time, for example a site, filming and advertising." },
      { q: "Can I order only the design, without development?", a: "Yes. You get Figma files prepared for developers." },
    ] as Faq[],
  },
  fr: {
    title: "Prix d’un site internet et du design au Luxembourg",
    description: "Prix moyens au Luxembourg : site d’une page environ 1 200 €, site d’entreprise environ 4 600 €, logo environ 300 €. Ce qui change le prix et l’aide de 70 %.",
    h1: "Combien coûte le design au Luxembourg ?",
    lead: "En moyenne au Luxembourg, un site d’une page coûte environ 1 200 €, un site jusqu’à huit pages environ 4 600 € et un logo environ 300 €. Voici les prix et ce qui les fait varier.",
    tableTitle: "Prix moyens au Luxembourg",
    note: "Prix hors TVA. Ce sont les moyennes des prix publiés pour le Luxembourg, calculées en décembre 2026. Quand un nombre de jours est indiqué, le prix vient d’un tarif journalier moyen de 750 €. Le prix exact figure dans votre devis, avant le début du travail.",
    head: ["Projet", "Prix", "Le prix augmente avec"],
    rows: [
      ["web-design", "Design de site internet", "Mises en page, langues, textes et photos, fonctions spéciales"],
      ["ux-ui-design", "Design UX/UI", "Parcours, écrans uniques, tests utilisateurs"],
      ["mobile-app-design", "Design d’application mobile", "Scénarios, écrans distincts pour iOS et Android"],
      ["branding", "Branding et logo", "Formats, modèles, taille de la charte"],
      ["ux-research", "Recherche UX", "Participants, recrutement, langues"],
      ["graphic-design", "Présentation", "Diapositives, état des textes, animation"],
      ["motion-3d-design", "Motion design et 3D", "Durée, nombre de scènes, niveau de détail"],
      ["product-design", "Product design avec votre équipe", "Jours par semaine, durée de l’étape"],
      ["design-systems", "Design system", "Nombre de composants, de produits et de marques"],
      ["content-marketing", "Photo, vidéo et contenu", "Temps de tournage, nombre de photos et vidéos finies"],
    ],
    aidTitle: "L’État peut prendre en charge 70 % d’un site",
    aid: [
      "Les petites et moyennes entreprises du Luxembourg peuvent demander les SME Packages – Digital. Le ministère de l’Économie rembourse 70 % des coûts éligibles pour des projets entre 3 000 € et 25 000 € hors TVA. La création ou l’amélioration d’un site internet en fait partie.",
      "L’entreprise doit avoir une autorisation d’établissement et son siège au Luxembourg. Contactez d’abord la House of Entrepreneurship, ou eHandwierk pour l’artisanat : le projet y est analysé avant le choix du prestataire et la demande. Vous payez la facture, puis l’aide est versée une fois le projet terminé.",
    ],
    aidLink: "Conditions officielles sur guichet.lu",
    saveTitle: "Payer moins sans perdre en qualité",
    save: ["Commencez par la plus petite version utile et ajoutez le reste plus tard.", "Préparez les textes et les photos avant le début du design.", "Confiez la validation du design à une seule personne.", "Montrez deux ou trois sites que vous aimez et dites précisément ce qui vous plaît."],
    faqTitle: "Questions sur les prix",
    faq: [
      { q: "Combien coûte un site internet au Luxembourg ?", a: "En moyenne environ 1 200 € pour un site d’une page et environ 4 600 € pour un site jusqu’à huit pages, hors TVA. Les studios au Luxembourg publient des prix d’environ 900 € à 10 000 € pour un site d’entreprise : vérifiez ce que chaque devis inclut." },
      { q: "Comment obtenir un prix exact ?", a: "Envoyez quelques lignes sur la tâche, le délai et, si possible, le budget. Vous recevez par écrit le périmètre, le prix et les dates avant le début du travail." },
      { q: "Pourquoi les devis de sites au Luxembourg sont-ils si différents ?", a: "Parce qu’ils ne couvrent pas le même travail. Vérifiez si les textes, les photos, les traductions, l’hébergement et les changements après le lancement sont inclus avant de comparer les totaux." },
      { q: "Freelance ou agence ?", a: "Avec une personne freelance, vous parlez directement à celle qui fait le travail. Une agence est utile quand il faut plusieurs spécialistes en même temps, par exemple un site, un tournage et de la publicité." },
      { q: "Puis-je commander seulement le design, sans développement ?", a: "Oui. Vous recevez des fichiers Figma préparés pour les développeurs." },
    ] as Faq[],
  },
};
