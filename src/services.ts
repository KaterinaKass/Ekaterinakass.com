// Страницы услуг для поиска: /services/<slug> (английский) и /fr/services/<slug> (французский).
// Тексты пишем только по фактам из CV и кейсов. Цены «от» лежат в src/pricing.ts.
import type { Locale } from "@/i18n/config";

export type Faq = { q: string; a: string };
export type ServiceText = {
  slug: string;
  name: string; // короткое название: меню, хлебные крошки, карточки
  title: string; // <title>
  description: string;
  h1: string;
  lead: string;
  get: string[];
  about: string[];
  price: string;
  faq: Faq[];
};
export type Service = { id: string; cases: string[]; en: ServiceText; fr: ServiceText };

export const SERVICES: Service[] = [
  {
    id: "web-design",
    cases: ["/work/belval-digital", "/work/devfest", "/work/centrobill"],
    en: {
      slug: "web-design",
      name: "Web design",
      title: "Web Designer in Luxembourg: Website Design",
      description: "Website design in Luxembourg: company sites, landing pages, event sites and portfolios. Clear structure, mobile first, readable for everyone.",
      h1: "Web design in Luxembourg",
      lead: "I design websites that explain what you do in a few seconds and work well on every phone: company sites, landing pages, event sites and portfolios.",
      get: ["Structure and page plan", "Design for phone, tablet and desktop", "Interface texts in plain language", "Animation where it helps the story", "Contrast and keyboard access checked against WCAG", "Figma files or a site built and put online"],
      about: [
        "I start from the visitor: who comes to the page, what they want to know first and what they should do next. Only then do I choose colours and type.",
        "I can stop at the Figma design and hand it to your developers, or build the site myself with AI-assisted tools. The site you are reading was designed in Figma and built this way.",
      ],
      price: "The price of a website depends on the number of different page layouts, the languages, who writes the texts and takes the photos, and whether you need the design only or a finished site.",
      faq: [
        { q: "Can you redesign a website we already have?", a: "Yes. I look at what works today, keep it, and rebuild the parts where visitors get lost." },
        { q: "Can the site be in English and French?", a: "Yes. The design is planned for several languages from the start, because French texts are usually longer than English ones." },
        { q: "Do you build the site or only design it?", a: "Both are possible. Tell me which one you need in the request, so that the quote covers the right work." },
      ],
    },
    fr: {
      slug: "web-design",
      name: "Web design",
      title: "Web designer au Luxembourg : création de site internet",
      description: "Création et design de sites internet au Luxembourg : sites d’entreprise, landing pages, sites d’événement et portfolios. Clairs, accessibles, pensés pour le mobile.",
      h1: "Web design au Luxembourg",
      lead: "Je conçois des sites qui expliquent votre activité en quelques secondes et fonctionnent bien sur tous les téléphones : sites d’entreprise, landing pages, sites d’événement et portfolios.",
      get: ["Structure et plan des pages", "Design pour téléphone, tablette et ordinateur", "Textes d’interface en langage simple", "Animation quand elle sert le propos", "Contraste et navigation au clavier vérifiés selon les WCAG", "Fichiers Figma ou site construit et mis en ligne"],
      about: [
        "Je pars du visiteur : qui arrive sur la page, ce qu’il veut savoir en premier et ce qu’il doit faire ensuite. Les couleurs et la typographie viennent après.",
        "Je peux m’arrêter au design Figma et le transmettre à vos développeurs, ou construire le site moi-même avec des outils assistés par l’IA. Le site que vous lisez a été dessiné dans Figma et construit ainsi.",
      ],
      price: "Le prix d’un site dépend du nombre de mises en page différentes, des langues, de qui écrit les textes et prend les photos, et de votre besoin : design seul ou site terminé.",
      faq: [
        { q: "Pouvez-vous refaire un site existant ?", a: "Oui. Je regarde ce qui fonctionne aujourd’hui, je le garde et je reconstruis les parties où les visiteurs se perdent." },
        { q: "Le site peut-il être en français et en anglais ?", a: "Oui. Le design est prévu pour plusieurs langues dès le départ, car les textes français sont souvent plus longs que les textes anglais." },
        { q: "Construisez-vous le site ou seulement le design ?", a: "Les deux sont possibles. Précisez-le dans votre demande pour que le devis couvre le bon travail." },
      ],
    },
  },
  {
    id: "ux-ui-design",
    cases: ["/work/fintech-app", "/work/cyberr-onboarding", "/work/revolut-custom-card"],
    en: {
      slug: "ux-ui-design",
      name: "UX/UI design",
      title: "UX/UI Designer in Luxembourg",
      description: "Senior UX/UI designer in Luxembourg with 10+ years of experience in fintech, SaaS and entertainment. User flows, interfaces and Figma prototypes.",
      h1: "UX/UI design in Luxembourg",
      lead: "I turn complicated requirements into screens people understand without a manual: flows, wireframes, interface design and clickable Figma prototypes.",
      get: ["User journeys and flows", "Wireframes and clickable prototypes", "Final interface in Figma", "All states: empty, loading, error, success", "Light and dark mode if you need it", "Handoff to developers and review of the build"],
      about: [
        "I have designed interfaces for more than ten years: payment systems, a crypto exchange app, live-streaming platforms with heavy traffic, and now a cybersecurity hiring platform in Luxembourg.",
        "I work directly with product owners and developers, so the design is checked for feasibility while it is still cheap to change.",
      ],
      price: "The price depends on the number of flows and unique screens, how clear the requirements are, and whether user testing is part of the work.",
      faq: [
        { q: "What is the difference between UX and UI design?", a: "UX is how the product works: the steps, the order, the wording. UI is how it looks: layout, type, colour and states. I do both, so nothing gets lost between them." },
        { q: "Can you join an existing product team?", a: "Yes. I am used to Agile teams with product owners and developers, and I work in your Figma files and your process." },
        { q: "Can you review our current interface?", a: "Yes. You get a list of problems in order of importance, with a suggested fix for each one." },
      ],
    },
    fr: {
      slug: "ux-ui-design",
      name: "Design UX/UI",
      title: "Designer UX/UI au Luxembourg",
      description: "Designer UX/UI senior au Luxembourg, plus de 10 ans d’expérience dans la fintech, le SaaS et le divertissement. Parcours, interfaces et prototypes Figma.",
      h1: "Design UX/UI au Luxembourg",
      lead: "Je transforme des exigences complexes en écrans que l’on comprend sans mode d’emploi : parcours, wireframes, design d’interface et prototypes Figma cliquables.",
      get: ["Parcours utilisateur", "Wireframes et prototypes cliquables", "Interface finale dans Figma", "Tous les états : vide, chargement, erreur, succès", "Modes clair et sombre si besoin", "Transmission aux développeurs et relecture du résultat"],
      about: [
        "Je conçois des interfaces depuis plus de dix ans : systèmes de paiement, application d’échange de cryptomonnaies, plateformes de streaming à fort trafic et aujourd’hui une plateforme de recrutement en cybersécurité au Luxembourg.",
        "Je travaille directement avec les product owners et les développeurs : la faisabilité est vérifiée tant que les changements coûtent peu.",
      ],
      price: "Le prix dépend du nombre de parcours et d’écrans uniques, de la clarté des exigences et de la présence ou non de tests utilisateurs.",
      faq: [
        { q: "Quelle est la différence entre UX et UI ?", a: "L’UX, c’est le fonctionnement du produit : les étapes, leur ordre, les mots. L’UI, c’est son apparence : mise en page, typographie, couleurs et états. Je fais les deux, rien ne se perd entre les deux." },
        { q: "Pouvez-vous rejoindre une équipe produit existante ?", a: "Oui. J’ai l’habitude des équipes Agile et je travaille dans vos fichiers Figma et selon votre processus." },
        { q: "Pouvez-vous évaluer notre interface actuelle ?", a: "Oui. Vous recevez une liste de problèmes classés par importance, avec une solution proposée pour chacun." },
      ],
    },
  },
  {
    id: "product-design",
    cases: ["/work/cyberr-onboarding", "/work/cyberr-technical-tests", "/work/snet-business"],
    en: {
      slug: "product-design",
      name: "Product design",
      title: "Product Designer in Luxembourg: SaaS, Fintech, B2B",
      description: "Senior product designer in Luxembourg for SaaS, fintech and B2B products: from discovery and first flows to a tested interface ready for development.",
      h1: "Product design in Luxembourg",
      lead: "I help teams decide what to build and then design it: from the first questions and flows to a tested interface that developers can ship.",
      get: ["Discovery with your team and users", "Product flows and priorities", "Prototypes for early decisions", "Interface design and design system", "Success metrics for each flow", "Support during development"],
      about: [
        "At Cyberr I led the end-to-end UX of a SaaS platform from scratch: payments, mentorship, learning, AI-based recruitment and a freelance marketplace for cybersecurity professionals.",
        "Before that, at Docler Holding / Byborg Enterprises in Luxembourg, I redesigned high-traffic live-streaming platforms, which increased user retention by 15%.",
      ],
      price: "Product design is usually planned by stage: discovery, first version, then regular work with the team. The price depends on the stage and on how much time per week you need.",
      faq: [
        { q: "At what stage can you join?", a: "At any stage: an idea on paper, a first version that needs structure, or a mature product with a flow that does not convert." },
        { q: "Which industries do you know?", a: "Fintech and payments, SaaS, B2B platforms, cybersecurity and entertainment." },
        { q: "Do you use AI in your process?", a: "Yes, mostly for fast prototypes and first versions of code. Research conclusions and design decisions are mine." },
      ],
    },
    fr: {
      slug: "product-design",
      name: "Product design",
      title: "Product designer au Luxembourg : SaaS, fintech, B2B",
      description: "Product designer senior au Luxembourg pour les produits SaaS, fintech et B2B : de la découverte aux premiers parcours, jusqu’à une interface testée et prête à développer.",
      h1: "Product design au Luxembourg",
      lead: "J’aide les équipes à décider quoi construire, puis je le conçois : des premières questions et des parcours jusqu’à une interface testée, prête à être développée.",
      get: ["Phase de découverte avec votre équipe et vos utilisateurs", "Parcours et priorités du produit", "Prototypes pour décider tôt", "Design d’interface et design system", "Indicateurs de réussite pour chaque parcours", "Accompagnement pendant le développement"],
      about: [
        "Chez Cyberr, j’ai mené toute l’UX d’une plateforme SaaS en partant de zéro : paiements, mentorat, formation, recrutement assisté par l’IA et place de marché pour les professionnels de la cybersécurité.",
        "Auparavant, chez Docler Holding / Byborg Enterprises au Luxembourg, j’ai repensé des plateformes de streaming à fort trafic, avec une hausse de 15 % de la rétention.",
      ],
      price: "Le product design se planifie en général par étapes : découverte, première version, puis travail régulier avec l’équipe. Le prix dépend de l’étape et du temps nécessaire chaque semaine.",
      faq: [
        { q: "À quel stade pouvez-vous intervenir ?", a: "À tout moment : une idée sur papier, une première version à structurer ou un produit mûr dont un parcours ne convertit pas." },
        { q: "Quels secteurs connaissez-vous ?", a: "La fintech et les paiements, le SaaS, les plateformes B2B, la cybersécurité et le divertissement." },
        { q: "Utilisez-vous l’IA dans votre travail ?", a: "Oui, surtout pour des prototypes rapides et de premières versions du code. Les conclusions de recherche et les choix de design restent les miens." },
      ],
    },
  },
  {
    id: "mobile-app-design",
    cases: ["/work/fintech-app", "/work/revolut-custom-card"],
    en: {
      slug: "mobile-app-design",
      name: "Mobile app design",
      title: "Mobile App Design in Luxembourg: iOS and Android",
      description: "Mobile app design in Luxembourg for iOS and Android: onboarding, payments, profiles and everyday flows, tested as a clickable prototype before development.",
      h1: "Mobile app design in Luxembourg",
      lead: "I design iOS and Android apps around the few things people do every day, and test them on a real phone as a prototype before anyone writes code.",
      get: ["Main scenarios and app structure", "Onboarding and sign-up", "Screens for iOS and Android", "Clickable prototype for your phone", "App icon and store screenshots on request", "Specifications for developers"],
      about: [
        "My app work includes finance products: multi-currency balances, transfers, cards and a crypto exchange. These are flows where one unclear label costs trust.",
        "I design mobile first: if a step is clear on a small screen with one thumb, it stays clear everywhere else.",
      ],
      price: "The price of app design depends on the number of scenarios, whether iOS and Android need different screens, and how much testing you want before development.",
      faq: [
        { q: "Do you also develop the app?", a: "I do the design and prototype and prepare everything for your developers. I can also build a web prototype to test the idea." },
        { q: "How can we test the app before development?", a: "With a Figma prototype that opens on a phone. Five to eight people are usually enough to find the main problems." },
      ],
    },
    fr: {
      slug: "design-application-mobile",
      name: "Design d’application mobile",
      title: "Design d’application mobile au Luxembourg : iOS et Android",
      description: "Design d’applications mobiles iOS et Android au Luxembourg : onboarding, paiements, profils et gestes quotidiens, testés en prototype avant le développement.",
      h1: "Design d’application mobile au Luxembourg",
      lead: "Je conçois des applications iOS et Android autour des quelques gestes que l’on fait chaque jour, et je les teste en prototype sur un vrai téléphone avant d’écrire du code.",
      get: ["Scénarios principaux et structure de l’application", "Onboarding et inscription", "Écrans pour iOS et Android", "Prototype cliquable sur votre téléphone", "Icône et captures pour les stores sur demande", "Spécifications pour les développeurs"],
      about: [
        "J’ai travaillé sur des produits financiers : soldes multidevises, virements, cartes et échange de cryptomonnaies. Dans ces parcours, un seul libellé ambigu coûte la confiance.",
        "Je conçois d’abord pour le mobile : une étape claire sur un petit écran, avec un pouce, reste claire partout ailleurs.",
      ],
      price: "Le prix dépend du nombre de scénarios, de la nécessité d’écrans différents pour iOS et Android et de la quantité de tests souhaitée avant le développement.",
      faq: [
        { q: "Développez-vous aussi l’application ?", a: "Je m’occupe du design et du prototype, et je prépare tout pour vos développeurs. Je peux aussi construire un prototype web pour tester l’idée." },
        { q: "Comment tester l’application avant le développement ?", a: "Avec un prototype Figma qui s’ouvre sur un téléphone. Cinq à huit personnes suffisent en général pour trouver les principaux problèmes." },
      ],
    },
  },
  {
    id: "ux-research",
    cases: ["/work/cyberr-technical-tests", "/work/cyberr-onboarding"],
    en: {
      slug: "ux-research",
      name: "UX research and usability testing",
      title: "UX Research and Usability Testing in Luxembourg",
      description: "User interviews, usability tests, surveys, personas and journey maps in Luxembourg. Clear findings your team can act on.",
      h1: "UX research and usability testing in Luxembourg",
      lead: "I talk to your users and watch them use your product, then give your team a short list of what to fix and why.",
      get: ["Research plan and questions", "User interviews", "Moderated usability tests", "Surveys and A/B test ideas", "Personas and journey maps", "Findings sorted by importance"],
      about: [
        "Every test starts with a decision you need to make. If the answer would not change anything, we test something else.",
        "You can see how I work in my case studies: the interview and test scripts for the Cyberr project are published in full.",
      ],
      price: "The price depends on the number of participants, who recruits them, the languages of the sessions and the format of the result: a short list or a full report.",
      faq: [
        { q: "How many people do you need for a usability test?", a: "Five to eight per user group is usually enough to see the main problems. Numbers and percentages need a survey or an A/B test." },
        { q: "In which languages do you run sessions?", a: "In English and Russian. For French, German or Luxembourgish sessions we would add a moderator who speaks the language." },
        { q: "Can you test a competitor’s product?", a: "Yes. It is a good way to learn what users expect before you design your own version." },
      ],
    },
    fr: {
      slug: "recherche-ux-tests-utilisateurs",
      name: "Recherche UX et tests utilisateurs",
      title: "Recherche UX et tests utilisateurs au Luxembourg",
      description: "Entretiens, tests d’utilisabilité, questionnaires, personas et parcours utilisateur au Luxembourg. Des conclusions claires et utilisables par votre équipe.",
      h1: "Recherche UX et tests utilisateurs au Luxembourg",
      lead: "Je parle avec vos utilisateurs, je les observe dans votre produit, puis je donne à votre équipe une liste courte : quoi corriger et pourquoi.",
      get: ["Plan de recherche et questions", "Entretiens utilisateurs", "Tests d’utilisabilité modérés", "Questionnaires et idées de tests A/B", "Personas et parcours utilisateur", "Conclusions classées par importance"],
      about: [
        "Chaque test part d’une décision à prendre. Si la réponse ne change rien, nous testons autre chose.",
        "Ma méthode est visible dans mes études de cas : les scripts d’entretien et de test du projet Cyberr sont publiés en entier.",
      ],
      price: "Le prix dépend du nombre de participants, de qui les recrute, des langues des sessions et du format du résultat : liste courte ou rapport complet.",
      faq: [
        { q: "Combien de personnes faut-il pour un test ?", a: "Cinq à huit par groupe d’utilisateurs suffisent en général pour voir les principaux problèmes. Pour des pourcentages, il faut un questionnaire ou un test A/B." },
        { q: "Dans quelles langues menez-vous les sessions ?", a: "En anglais et en russe. Pour des sessions en français, en allemand ou en luxembourgeois, nous ajoutons une personne qui anime dans cette langue." },
        { q: "Pouvez-vous tester le produit d’un concurrent ?", a: "Oui. C’est un bon moyen de comprendre les attentes avant de concevoir votre propre version." },
      ],
    },
  },
  {
    id: "design-systems",
    cases: ["/work/cyberr-onboarding", "/work/cyberr-technical-tests"],
    en: {
      slug: "design-systems",
      name: "Design systems",
      title: "Design System Designer in Luxembourg: Figma Libraries",
      description: "Design systems in Figma for product teams in Luxembourg: tokens, components, light and dark mode, documentation and accessibility.",
      h1: "Design systems in Luxembourg",
      lead: "I build one shared library of styles and components, so your products look the same everywhere and new screens take less time.",
      get: ["Audit of the interface you have", "Colour, type and spacing tokens", "Components with all states", "Light and dark mode", "Contrast checked against WCAG", "Short documentation for designers and developers"],
      about: [
        "I have built or maintained design systems in four companies, from photo and video editors to a SaaS platform with light and dark mode.",
        "I start with the components your team uses every week. A small library people really use is worth more than a big one they ignore.",
      ],
      price: "The price depends on the number of products and components, whether a brand already exists, and whether the components also need to be described for code.",
      faq: [
        { q: "When does a team need a design system?", a: "When the same button exists in several versions, or when two people design screens for the same product." },
        { q: "Can you clean up an existing Figma library?", a: "Yes. I find duplicates, merge them and move the team to the new version step by step." },
      ],
    },
    fr: {
      slug: "design-system",
      name: "Design systems",
      title: "Design system au Luxembourg : bibliothèques Figma",
      description: "Design systems dans Figma pour les équipes produit au Luxembourg : tokens, composants, modes clair et sombre, documentation et accessibilité.",
      h1: "Design systems au Luxembourg",
      lead: "Je construis une bibliothèque commune de styles et de composants : vos produits restent cohérents et les nouveaux écrans prennent moins de temps.",
      get: ["Audit de l’interface existante", "Tokens de couleur, de typographie et d’espacement", "Composants avec tous leurs états", "Modes clair et sombre", "Contraste vérifié selon les WCAG", "Documentation courte pour designers et développeurs"],
      about: [
        "J’ai créé ou fait vivre des design systems dans quatre entreprises, des éditeurs photo et vidéo à une plateforme SaaS avec modes clair et sombre.",
        "Je commence par les composants que l’équipe utilise chaque semaine. Une petite bibliothèque utilisée vaut mieux qu’une grande ignorée.",
      ],
      price: "Le prix dépend du nombre de produits et de composants, de l’existence d’une marque et de la nécessité de décrire aussi les composants pour le code.",
      faq: [
        { q: "Quand une équipe a-t-elle besoin d’un design system ?", a: "Quand le même bouton existe en plusieurs versions, ou quand deux personnes dessinent des écrans pour le même produit." },
        { q: "Pouvez-vous nettoyer une bibliothèque Figma existante ?", a: "Oui. Je repère les doublons, je les fusionne et l’équipe passe à la nouvelle version étape par étape." },
      ],
    },
  },
  {
    id: "branding",
    cases: ["/work/cyberr-brand", "/work/cyberr-blue", "/work/devfest"],
    en: {
      slug: "branding",
      name: "Branding and logo design",
      title: "Branding and Logo Design in Luxembourg",
      description: "Logo design, brand identity and guidelines in Luxembourg for startups, companies and events. One look for the site, slides, social media and print.",
      h1: "Branding and logo design in Luxembourg",
      lead: "I create a logo and a visual identity that look the same on your site, your slides, your LinkedIn page and your business card.",
      get: ["Logo in all formats you need", "Colours, type and image style", "Simple brand guidelines", "Business cards and print", "Templates for slides and social media", "Brand applied to your website"],
      about: [
        "At Cyberr I own branding and marketing design: pitch deck, sales presentations, brochure and business cards. For DevFest Luxembourg I lead the creative side, from the event look to partner booths.",
        "I test a logo in the smallest place it will live, such as a browser tab or a phone screen, before we talk about posters.",
      ],
      price: "The price depends on whether you need a logo only or a full identity, how many formats you use and how many templates your team needs.",
      faq: [
        { q: "Can you refresh our brand without changing the logo?", a: "Yes. Often new colours, type and clear rules are enough to make everything look like one company." },
        { q: "Which files do we receive?", a: "Vector files for print, image files for screens and a short guide that explains when to use which one." },
      ],
    },
    fr: {
      slug: "branding-logo",
      name: "Branding et création de logo",
      title: "Branding et création de logo au Luxembourg",
      description: "Création de logo, identité visuelle et charte graphique au Luxembourg pour startups, entreprises et événements. Une image cohérente sur tous les supports.",
      h1: "Branding et création de logo au Luxembourg",
      lead: "Je crée un logo et une identité visuelle qui restent les mêmes sur votre site, vos présentations, votre page LinkedIn et votre carte de visite.",
      get: ["Logo dans tous les formats utiles", "Couleurs, typographie et style d’images", "Charte graphique simple", "Cartes de visite et impression", "Modèles pour présentations et réseaux sociaux", "Application de la marque à votre site"],
      about: [
        "Chez Cyberr, je suis responsable de la marque et du design marketing : pitch deck, présentations commerciales, brochure et cartes de visite. Pour DevFest Luxembourg, je dirige la création, de l’image de l’événement aux stands des partenaires.",
        "Je teste un logo à l’endroit le plus petit où il vivra, comme un onglet de navigateur ou un téléphone, avant de parler d’affiches.",
      ],
      price: "Le prix dépend de votre besoin, logo seul ou identité complète, du nombre de formats et du nombre de modèles pour votre équipe.",
      faq: [
        { q: "Pouvez-vous moderniser notre marque sans changer le logo ?", a: "Oui. De nouvelles couleurs, une typographie et des règles claires suffisent souvent pour tout unifier." },
        { q: "Quels fichiers recevons-nous ?", a: "Des fichiers vectoriels pour l’impression, des images pour les écrans et un guide court qui explique lequel utiliser." },
      ],
    },
  },
  {
    id: "graphic-design",
    cases: ["/work/cyberr-brand", "/work/cyberr-blue"],
    en: {
      slug: "graphic-presentation-design",
      name: "Graphic and presentation design",
      title: "Graphic Designer in Luxembourg: Presentations, Ads, Print",
      description: "Graphic design in Luxembourg: pitch decks, sales presentations, LinkedIn banners, ads, social media visuals, brochures and business cards.",
      h1: "Graphic and presentation design in Luxembourg",
      lead: "I design the materials a company needs every week: pitch decks, sales presentations, social media visuals, ads, brochures and business cards.",
      get: ["Pitch decks and sales presentations", "LinkedIn banners and post templates", "Ad visuals in all formats", "Brochures and flyers", "Business cards", "Editable templates for your team"],
      about: [
        "A slide has one job: one idea, readable from the back of the room. I edit the story first and design the slides after that.",
        "Templates are prepared so that your team can change the text without breaking the layout.",
      ],
      price: "The price depends on the number of slides or formats, whether the text is ready, and whether you need a one-time design or templates for regular use.",
      faq: [
        { q: "In which format do I get a presentation?", a: "In the one your team works with: Figma, PowerPoint, Google Slides or PDF." },
        { q: "Can you work from our brand guidelines?", a: "Yes. Send them with the request. If there are none, I define a few simple rules first." },
      ],
    },
    fr: {
      slug: "design-graphique-presentations",
      name: "Design graphique et présentations",
      title: "Graphiste au Luxembourg : présentations, publicité, print",
      description: "Design graphique au Luxembourg : pitch decks, présentations commerciales, bannières LinkedIn, publicités, visuels pour réseaux sociaux, brochures et cartes de visite.",
      h1: "Design graphique et présentations au Luxembourg",
      lead: "Je conçois les supports dont une entreprise a besoin chaque semaine : pitch decks, présentations commerciales, visuels pour réseaux sociaux, publicités, brochures et cartes de visite.",
      get: ["Pitch decks et présentations commerciales", "Bannières LinkedIn et modèles de posts", "Visuels publicitaires dans tous les formats", "Brochures et flyers", "Cartes de visite", "Modèles modifiables pour votre équipe"],
      about: [
        "Une diapositive a une seule mission : une idée, lisible depuis le fond de la salle. Je travaille d’abord le récit, puis les diapositives.",
        "Les modèles sont préparés pour que votre équipe change le texte sans casser la mise en page.",
      ],
      price: "Le prix dépend du nombre de diapositives ou de formats, de l’état des textes et de votre besoin : design ponctuel ou modèles réutilisables.",
      faq: [
        { q: "Dans quel format est livrée la présentation ?", a: "Dans celui de votre équipe : Figma, PowerPoint, Google Slides ou PDF." },
        { q: "Pouvez-vous suivre notre charte graphique ?", a: "Oui. Envoyez-la avec votre demande. S’il n’y en a pas, je définis d’abord quelques règles simples." },
      ],
    },
  },
  {
    id: "motion-3d-design",
    cases: ["/work/snet-business", "/work/cyberr-site"],
    en: {
      slug: "motion-3d-design",
      name: "Motion and 3D design",
      title: "Motion and 3D Design in Luxembourg",
      description: "Motion design, interface animation, 3D icons and short product videos in Luxembourg for websites, apps, presentations and social media.",
      h1: "Motion and 3D design in Luxembourg",
      lead: "I make things move when movement explains something: interface animation, 3D icons, product videos and short clips for social media.",
      get: ["Interface and website animation", "3D icons and illustrations", "Product and launch videos", "Short clips for social media", "Lottie and video files ready for the web", "Versions for people who prefer less motion"],
      about: [
        "The 3D icons in my S-Net Business concept and the launch video of the Cyberr platform show the range: from a small object to a full story.",
        "Every animation is checked on a phone, because a beautiful effect that slows the page down does not help anyone.",
      ],
      price: "The price depends on the length of the video or the number of 3D scenes, the level of detail and how many formats you need.",
      faq: [
        { q: "Will animation make our website slow?", a: "It should not. I choose light formats, load them only when they are visible and check the result on a phone." },
        { q: "Can you animate the design we already have?", a: "Yes. Send the Figma file or a link to the site and mark the places where you want movement." },
      ],
    },
    fr: {
      slug: "motion-design-3d",
      name: "Motion design et 3D",
      title: "Motion design et 3D au Luxembourg",
      description: "Motion design, animation d’interface, icônes 3D et courtes vidéos produit au Luxembourg pour sites, applications, présentations et réseaux sociaux.",
      h1: "Motion design et 3D au Luxembourg",
      lead: "J’anime quand le mouvement explique quelque chose : animation d’interface, icônes 3D, vidéos produit et courts clips pour les réseaux sociaux.",
      get: ["Animation d’interfaces et de sites", "Icônes et illustrations 3D", "Vidéos produit et de lancement", "Courts clips pour les réseaux sociaux", "Fichiers Lottie et vidéo prêts pour le web", "Versions pour les personnes sensibles au mouvement"],
      about: [
        "Les icônes 3D de mon concept S-Net Business et la vidéo de lancement de la plateforme Cyberr montrent l’étendue : du petit objet au récit complet.",
        "Chaque animation est vérifiée sur un téléphone : un bel effet qui ralentit la page n’aide personne.",
      ],
      price: "Le prix dépend de la durée de la vidéo ou du nombre de scènes 3D, du niveau de détail et du nombre de formats.",
      faq: [
        { q: "L’animation va-t-elle ralentir notre site ?", a: "Elle ne devrait pas. Je choisis des formats légers, chargés seulement quand ils sont visibles, et je vérifie le résultat sur un téléphone." },
        { q: "Pouvez-vous animer un design existant ?", a: "Oui. Envoyez le fichier Figma ou le lien du site et indiquez les endroits à animer." },
      ],
    },
  },
  {
    id: "content-marketing",
    cases: ["/work/cyberr-blue", "/work/cyberr-site"],
    en: {
      slug: "content-photo-video",
      name: "Content, photo and video",
      title: "Content Creation, Photo and Video in Luxembourg",
      description: "Content for social media and campaigns in Luxembourg: LinkedIn visuals, photo shoots with art direction, reels, retouching and video editing.",
      h1: "Content, photo and video in Luxembourg",
      lead: "I prepare content that looks like one brand: LinkedIn and Instagram visuals, campaign images, photo shoots with art direction, reels and edited video.",
      get: ["Visual plan for your channels", "Post and story templates", "Campaign and ad visuals", "Art direction for photo shoots", "Photo retouching", "Reels and video editing"],
      about: [
        "I lead the social media design for DevFest Luxembourg and make marketing visuals for Cyberr, so I know how content has to survive a small screen and a fast thumb.",
        "We start with the channels your clients really use, and agree on a rhythm your team can keep.",
      ],
      price: "The price depends on the number of posts or photos, the length of the video, the location, and whether it is one campaign or regular work.",
      faq: [
        { q: "Can you prepare content for several weeks at once?", a: "Yes. It is usually the calmest way: one shoot or one design session gives material for several weeks." },
        { q: "Do you manage the ads too?", a: "I prepare the visuals and formats for campaigns. Tell me in the request if you also need someone to run the ads." },
      ],
    },
    fr: {
      slug: "contenu-photo-video",
      name: "Contenu, photo et vidéo",
      title: "Création de contenu, photo et vidéo au Luxembourg",
      description: "Contenu pour réseaux sociaux et campagnes au Luxembourg : visuels LinkedIn, séances photo avec direction artistique, reels, retouche et montage vidéo.",
      h1: "Contenu, photo et vidéo au Luxembourg",
      lead: "Je prépare un contenu qui parle d’une seule marque : visuels LinkedIn et Instagram, images de campagne, séances photo avec direction artistique, reels et vidéos montées.",
      get: ["Plan visuel pour vos canaux", "Modèles de posts et de stories", "Visuels de campagne et de publicité", "Direction artistique de séances photo", "Retouche photo", "Reels et montage vidéo"],
      about: [
        "Je dirige le design des réseaux sociaux de DevFest Luxembourg et je crée les visuels marketing de Cyberr : je sais ce qu’un contenu doit supporter sur un petit écran, face à un pouce rapide.",
        "Nous commençons par les canaux que vos clients utilisent vraiment, à un rythme que votre équipe peut tenir.",
      ],
      price: "Le prix dépend du nombre de posts ou de photos, de la durée de la vidéo, du lieu et de la fréquence : campagne unique ou travail régulier.",
      faq: [
        { q: "Pouvez-vous préparer plusieurs semaines de contenu ?", a: "Oui. C’est souvent la solution la plus sereine : une séance donne de la matière pour plusieurs semaines." },
        { q: "Gérez-vous aussi les publicités ?", a: "Je prépare les visuels et les formats des campagnes. Précisez dans la demande si vous cherchez aussi quelqu’un pour les piloter." },
      ],
    },
  },
];

export const servicePath = (s: Service, l: Locale) => (l === "fr" ? `/fr/services/${s.fr.slug}` : `/services/${s.en.slug}`);

/** Общие подписи страниц услуг. */
export const UI = {
  en: {
    home: "Home", services: "Services", pricing: "Prices", servicesPath: "/services", pricingPath: "/pricing", homePath: "/",
    get: "What you get", how: "How it works", work: "Related work", price: "What it costs", vat: "Prices exclude VAT.", priceLink: "How prices are calculated", faq: "Questions and answers", other: "Other services",
    steps: [
      ["Brief", "You describe the task in a few lines. I ask what is missing."],
      ["Quote", "You get the scope, the price and the dates in writing before any work starts."],
      ["Design", "You see early versions and comment on them, so there are no surprises at the end."],
      ["Handoff", "You get the files, or the finished site, and help with the launch."],
    ],
    cta: "Ask for a quote", whatsapp: "WhatsApp", langNote: "Lire cette page en français",
    index: {
      title: "Design Services in Luxembourg: Web, UX/UI, Branding",
      description: "All design services by Ekaterina Kasakina in Luxembourg: web design, UX/UI, product and mobile app design, UX research, branding, graphic, motion and 3D design.",
      h1: "Design services in Luxembourg",
      lead: "Ten kinds of design work, one person responsible for the result. Choose what you need, or describe the task and I will suggest where to start.",
    },
  },
  fr: {
    home: "Accueil", services: "Services", pricing: "Tarifs", servicesPath: "/fr/services", pricingPath: "/fr/tarifs", homePath: "/fr",
    get: "Ce que vous recevez", how: "Comment ça se passe", work: "Projets liés", price: "Combien ça coûte", vat: "Prix hors TVA.", priceLink: "Comment le prix est calculé", faq: "Questions et réponses", other: "Autres services",
    steps: [
      ["Brief", "Vous décrivez la tâche en quelques lignes. Je demande ce qui manque."],
      ["Devis", "Vous recevez par écrit le périmètre, le prix et les dates avant le début du travail."],
      ["Design", "Vous voyez les premières versions et les commentez : pas de surprise à la fin."],
      ["Livraison", "Vous recevez les fichiers ou le site terminé, avec une aide au lancement."],
    ],
    cta: "Demander un devis", whatsapp: "WhatsApp", langNote: "Read this page in English",
    index: {
      title: "Services de design au Luxembourg : web, UX/UI, branding",
      description: "Tous les services de design d’Ekaterina Kasakina au Luxembourg : web design, UX/UI, product design, applications mobiles, recherche UX, branding, graphisme, motion et 3D.",
      h1: "Services de design au Luxembourg",
      lead: "Dix types de design, une seule personne responsable du résultat. Choisissez ce qu’il vous faut, ou décrivez la tâche et je proposerai par où commencer.",
    },
  },
} as const;
