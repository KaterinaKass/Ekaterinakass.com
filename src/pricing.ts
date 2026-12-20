// Страница цен: /pricing и /fr/tarifs. Цены «от» без НДС: владелец 20.12.2026 поручил поставить средние по рынку.
// Основа: опубликованные цены студий Люксембурга (сайт, логотип, видео, фото), для UX и мобильных приложений — дневная ставка около 600 € и европейские гиды.
// Чтобы поменять цену, правьте PRICE_FROM и фразы в PRICE_TEXT. Те же цены стоят на belval-digital.lu (seo.py).
// Государственная помощь: guichet.public.lu, SME Packages – Digital (проверено 20.12.2026, страница обновлена 11.03.2025).
import type { Locale } from "@/i18n/config";
import type { Faq } from "./services";

export const AID_URL = {
  en: "https://guichet.public.lu/en/entreprises/financement-aides/regime-sme-packages/soutien-pme/sme-packages-digital.html",
  fr: "https://guichet.public.lu/fr/entreprises/financement-aides/regime-sme-packages/soutien-pme/sme-packages-digital.html",
};

/** Цена «от» в евро без НДС по id услуги: страницы услуг, таблица и structured data. unit — за день, месяц или час. */
export const PRICE_FROM: Record<string, { from: number; unit?: "DAY" | "MON" | "HUR" }> = {
  "web-design": { from: 1000 },
  "ux-ui-design": { from: 3000 },
  "product-design": { from: 600, unit: "DAY" },
  "mobile-app-design": { from: 5000 },
  "ux-research": { from: 2000 },
  "design-systems": { from: 4000 },
  branding: { from: 400 },
  "graphic-design": { from: 800 },
  "motion-3d-design": { from: 1200 },
  "content-marketing": { from: 250, unit: "HUR" },
};

export const PRICE_TEXT: Record<Locale, Record<string, string>> = {
  en: {
    "web-design": "One-page site from €1,000, site with up to eight pages from €2,500.",
    "ux-ui-design": "One key flow from €3,000.",
    "product-design": "From €600 per day.",
    "mobile-app-design": "Prototype of the main scenario, 10 to 15 screens, from €5,000.",
    "ux-research": "Test with five people from €2,000, plus a reward for the participants.",
    "design-systems": "Starter Figma library from €4,000.",
    branding: "Logo from €400, full identity from €1,200.",
    "graphic-design": "Presentation of up to 12 slides from €800.",
    "motion-3d-design": "Animation of up to 30 seconds from €1,200.",
    "content-marketing": "Photo shoot from €250 for the first hour, short company video from €900.",
  },
  fr: {
    "web-design": "Site d’une page dès 1 000 €, site jusqu’à huit pages dès 2 500 €.",
    "ux-ui-design": "Un parcours clé dès 3 000 €.",
    "product-design": "Dès 600 € par jour.",
    "mobile-app-design": "Prototype du scénario principal, 10 à 15 écrans, dès 5 000 €.",
    "ux-research": "Test avec cinq personnes dès 2 000 €, plus une récompense pour les participants.",
    "design-systems": "Première bibliothèque Figma dès 4 000 €.",
    branding: "Logo dès 400 €, identité complète dès 1 200 €.",
    "graphic-design": "Présentation jusqu’à 12 diapositives dès 800 €.",
    "motion-3d-design": "Animation jusqu’à 30 secondes dès 1 200 €.",
    "content-marketing": "Séance photo dès 250 € la première heure, courte vidéo d’entreprise dès 900 €.",
  },
};

export const PRICING = {
  en: {
    title: "Website and Design Prices in Luxembourg: What It Costs",
    description: "Website design in Luxembourg from €1,000, logo from €400, app prototype from €5,000. What the price depends on and the state aid that can cover 70%.",
    h1: "How much does design cost in Luxembourg?",
    lead: "A one-page website starts at €1,000, a logo at €400 and an app prototype at €5,000. Here are the starting prices and what changes them, so you can plan a budget and compare quotes.",
    tableTitle: "Starting prices",
    note: "Guide prices excluding VAT, set in December 2026 from prices published by studios in Luxembourg and from European rate guides. The exact price is in your quote, before any work starts.",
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
      { q: "How much does a website cost in Luxembourg?", a: "With me, a one-page site starts at €1,000 and a site with up to eight pages at €2,500, excluding VAT. Other studios in Luxembourg publish starting prices from about €900 to €5,000 for a company website." },
      { q: "How do I get an exact price?", a: "Send a few lines about the task, the deadline and, if you can, the budget. You receive the scope, the price and the dates in writing before any work starts." },
      { q: "Why do website quotes in Luxembourg differ so much?", a: "Because they cover different work. Check whether texts, photos, translations, hosting and changes after the launch are included before you compare the totals." },
      { q: "Is it better to hire a freelance designer or an agency?", a: "With a freelancer you talk directly to the person who does the work. An agency makes sense when you need many specialists at the same time, for example a site, filming and advertising." },
      { q: "Can I order only the design, without development?", a: "Yes. You get Figma files prepared for developers." },
    ] as Faq[],
  },
  fr: {
    title: "Prix d’un site internet et du design au Luxembourg",
    description: "Site internet au Luxembourg dès 1 000 €, logo dès 400 €, prototype d’application dès 5 000 €. Ce qui fait le prix et l’aide de l’État de 70 %.",
    h1: "Combien coûte le design au Luxembourg ?",
    lead: "Un site d’une page commence à 1 000 €, un logo à 400 € et un prototype d’application à 5 000 €. Voici les prix de départ et ce qui les fait varier, pour prévoir un budget et comparer les devis.",
    tableTitle: "Prix de départ",
    note: "Prix indicatifs hors TVA, fixés en décembre 2026 d’après les prix publiés par des studios au Luxembourg et des guides de tarifs européens. Le prix exact figure dans votre devis, avant le début du travail.",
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
      { q: "Combien coûte un site internet au Luxembourg ?", a: "Chez moi, un site d’une page commence à 1 000 € et un site jusqu’à huit pages à 2 500 €, hors TVA. D’autres studios au Luxembourg affichent des prix de départ d’environ 900 € à 5 000 € pour un site d’entreprise." },
      { q: "Comment obtenir un prix exact ?", a: "Envoyez quelques lignes sur la tâche, le délai et, si possible, le budget. Vous recevez par écrit le périmètre, le prix et les dates avant le début du travail." },
      { q: "Pourquoi les devis de sites au Luxembourg sont-ils si différents ?", a: "Parce qu’ils ne couvrent pas le même travail. Vérifiez si les textes, les photos, les traductions, l’hébergement et les changements après le lancement sont inclus avant de comparer les totaux." },
      { q: "Freelance ou agence ?", a: "Avec une personne freelance, vous parlez directement à celle qui fait le travail. Une agence est utile quand il faut plusieurs spécialistes en même temps, par exemple un site, un tournage et de la publicité." },
      { q: "Puis-je commander seulement le design, sans développement ?", a: "Oui. Vous recevez des fichiers Figma préparés pour les développeurs." },
    ] as Faq[],
  },
};
