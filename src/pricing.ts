// Страница цен: /pricing и /fr/tarifs. ЦИФР НЕТ: владелец ещё не назвал свои цены. Когда назовёт — добавить в rows четвёртым полем.
// Государственная помощь: guichet.public.lu, SME Packages – Digital (проверено 20.12.2026, страница обновлена 11.03.2025).
import type { Faq } from "./services";

export const AID_URL = {
  en: "https://guichet.public.lu/en/entreprises/financement-aides/regime-sme-packages/soutien-pme/sme-packages-digital.html",
  fr: "https://guichet.public.lu/fr/entreprises/financement-aides/regime-sme-packages/soutien-pme/sme-packages-digital.html",
};

export const PRICING = {
  en: {
    title: "Website and Design Prices in Luxembourg: What It Costs",
    description: "How much does a website, logo or app design cost in Luxembourg? What the price depends on, how to pay less, and the state aid that can cover 70% of a website.",
    h1: "How much does design cost in Luxembourg?",
    lead: "There is no honest single number: a one-page site and a banking app are different jobs. Here is what the price depends on, so you can plan a budget and compare quotes.",
    tableTitle: "What changes the price",
    head: ["Project", "The price grows with", "The smallest useful version"],
    rows: [
      ["Website design", "Page layouts, languages, texts and photos, special functions", "A one-page site with one goal"],
      ["UX/UI and product design", "Flows, unique screens, user testing", "One key flow, such as sign-up or payment"],
      ["Mobile app design", "Scenarios, separate iOS and Android screens", "A clickable prototype of the main scenario"],
      ["Branding and logo", "Formats, templates, size of the guidelines", "A logo, colours and type on one page of rules"],
      ["UX research", "Participants, recruiting, languages", "A test with five people and a list of fixes"],
      ["Presentation", "Slides, state of the text, animation", "A template with the main slide types"],
      ["Motion and 3D", "Length, number of scenes, detail", "One animated scene for the first screen"],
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
      { q: "How do I get an exact price?", a: "Send a few lines about the task, the deadline and, if you can, the budget. You receive the scope, the price and the dates in writing before any work starts." },
      { q: "Why do website quotes in Luxembourg differ so much?", a: "Because they cover different work. Check whether texts, photos, translations, hosting and changes after the launch are included before you compare the totals." },
      { q: "Is it better to hire a freelance designer or an agency?", a: "With a freelancer you talk directly to the person who does the work. An agency makes sense when you need many specialists at the same time, for example a site, filming and advertising." },
      { q: "Can I order only the design, without development?", a: "Yes. You get Figma files prepared for developers." },
    ] as Faq[],
  },
  fr: {
    title: "Prix d’un site internet et du design au Luxembourg",
    description: "Combien coûte un site internet, un logo ou le design d’une application au Luxembourg ? Ce qui fait le prix, comment payer moins et l’aide de l’État qui peut couvrir 70 %.",
    h1: "Combien coûte le design au Luxembourg ?",
    lead: "Un chiffre unique ne serait pas honnête : un site d’une page et une application bancaire sont deux métiers différents. Voici ce qui fait le prix, pour prévoir un budget et comparer les devis.",
    tableTitle: "Ce qui fait varier le prix",
    head: ["Projet", "Le prix augmente avec", "La plus petite version utile"],
    rows: [
      ["Design de site internet", "Mises en page, langues, textes et photos, fonctions spéciales", "Un site d’une page avec un seul objectif"],
      ["Design UX/UI et produit", "Parcours, écrans uniques, tests utilisateurs", "Un parcours clé, comme l’inscription ou le paiement"],
      ["Design d’application mobile", "Scénarios, écrans distincts pour iOS et Android", "Un prototype cliquable du scénario principal"],
      ["Branding et logo", "Formats, modèles, taille de la charte", "Un logo, des couleurs et une typographie, avec une page de règles"],
      ["Recherche UX", "Participants, recrutement, langues", "Un test avec cinq personnes et une liste de corrections"],
      ["Présentation", "Diapositives, état des textes, animation", "Un modèle avec les principaux types de diapositives"],
      ["Motion design et 3D", "Durée, nombre de scènes, niveau de détail", "Une scène animée pour le premier écran"],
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
      { q: "Comment obtenir un prix exact ?", a: "Envoyez quelques lignes sur la tâche, le délai et, si possible, le budget. Vous recevez par écrit le périmètre, le prix et les dates avant le début du travail." },
      { q: "Pourquoi les devis de sites au Luxembourg sont-ils si différents ?", a: "Parce qu’ils ne couvrent pas le même travail. Vérifiez si les textes, les photos, les traductions, l’hébergement et les changements après le lancement sont inclus avant de comparer les totaux." },
      { q: "Freelance ou agence ?", a: "Avec une personne freelance, vous parlez directement à celle qui fait le travail. Une agence est utile quand il faut plusieurs spécialistes en même temps, par exemple un site, un tournage et de la publicité." },
      { q: "Puis-je commander seulement le design, sans développement ?", a: "Oui. Vous recevez des fichiers Figma préparés pour les développeurs." },
    ] as Faq[],
  },
};
