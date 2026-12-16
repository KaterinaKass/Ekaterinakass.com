"use client";

import { Figure, P, Pair, Section, type Img } from "../CaseUI";
import { CaseShell } from "../CaseShell";
import { OverviewBoard, ProblemBoard, ResearchBoard, type OverviewText, type ProblemText, type ResearchText } from "./FintechBoards";
import { useLocale } from "@/i18n/LocaleProvider";

/*
 * Кейс «Fintech App Design» (Extra Pay): шапка как у кейсов Cyberr, дальше разделы с короткой подписью
 * и готовыми бордами. Тексты EN / FR — в TEXT ниже, картинки — public/images/cases/fintech-app/.
 */

const DIR = "/images/cases/fintech-app";
const img = (n: string, h: number, alt: string): Img => ({ src: `${DIR}/fintech-app-${n}.webp`, w: 2800, h, alt });

const IMG = {
  hero: img("01", 2139, "Extra Pay home screen on an iPhone"),
  process: img("03", 2763, "Design process: research, wireframes, UI design"),
  card: img("04", 2022, "Cards screen on a phone"),
  logo: img("06", 3714, "Extra Pay logo and app icon"),
  home: img("07", 2635, "Home screen with balances"),
  type: img("08", 4814, "Typography and color palette"),
  cards: img("09", 3523, "Add card flow and Diamond card"),
  dashboard: img("11", 3306, "Dashboard, analytics and quick actions"),
  brand: img("12", 6728, "Extra Pay brand in context"),
  screens: img("13", 12975, "Key screens of the app"),
  results: img("14", 3016, "Results and impact"),
};

type Text = {
  eyebrow: [string, string];
  title: string;
  meta: { label: string; value: string }[];
  nav: { id: string; label: string }[];
  overview: string[];
  problem: string;
  problemAfter: string;
  research: string;
  overviewBoard: OverviewText;
  problemBoard: ProblemText;
  researchBoard: ResearchText;
  process: string;
  brand: string;
  visual: string;
  screens: string;
  results: string;
};

const TEXT: Record<"en" | "fr", Text> = {
  en: {
    eyebrow: ["Extra Pay", "Fintech app"],
    title: "Fintech App Design",
    meta: [
      { label: "Product", value: "Mobile banking and currency exchange" },
      { label: "Platform", value: "iOS, mobile-first" },
      { label: "Scope", value: "Research, UX, UI, branding" },
      { label: "Focus", value: "Multi-currency balances, cards, transfers" },
    ],
    nav: [
      { id: "overview", label: "Overview" },
      { id: "problem", label: "Problem & solution" },
      { id: "research", label: "Research" },
      { id: "process", label: "Process" },
      { id: "brand", label: "Brand" },
      { id: "visual", label: "Type & color" },
      { id: "screens", label: "Key screens" },
      { id: "results", label: "Results" },
    ],
    overview: [
      "Extra Pay is a digital finance app for people who hold money in more than one currency. Cards, balances, transfers and exchange live in one calm place.",
      "The goal was a premium, trustworthy experience where the most frequent actions take one tap.",
    ],
    problem:
      "Finance apps tend to be slow and overloaded. People juggle several tools to send money, compare rates and track spending. Extra Pay brings it into one fast, secure flow.",
    problemAfter:
      "Extra Pay is a fast, secure and friendly payment app for everyday money: sending to friends, paying bills or buying online and in store, every payment feels smooth and effortless.",
    overviewBoard: {
      tag: "Client request",
      quote: [
        { muted: true, text: "The client wanted a modern " },
        { muted: false, text: "digital finance app" },
        { muted: true, text: " where users can easily " },
        { muted: false, text: "manage cards, payments and balances" },
        { muted: true, text: " with a " },
        { muted: false, text: "clean, premium and seamless mobile experience." },
      ],
      stat: "97%",
      statLabel: "Precise & reliable results",
      facts: [
        { label: "Category", value: "Extra Pay, finance mobile app" },
        { label: "Location", value: "Los Angeles, USA" },
      ],
    },
    problemBoard: {
      tag: "Problem & solution",
      problem: {
        title: "Problem",
        text: "In today’s fast-paced world, people face many small hurdles with everyday transactions. Traditional banking apps are often slow, overloaded with features and inconvenient for quick payments.",
      },
      solution: {
        title: "Solution",
        text: "Extra Pay is an all-in-one mobile payment app that puts speed, simplicity and security at your fingertips: instant transfers, easy bill payments, QR-based offline payments and real-time expense tracking.",
      },
    },
    researchBoard: {
      tag: "User research",
      insights: {
        title: "User insights",
        note: "Returning users rate: 47%",
        text: "66% of users wanted a single dashboard that connects all their accounts and simplifies daily financial actions.",
        value: 66,
      },
      metrics: [
        { title: "Transaction barriers", text: "80% of users were frustrated by complex conversions, unclear fees and multi-step transfers.", value: 80 },
        { title: "Service timing issues", text: "65% struggled to compare live rates and time transactions across different platforms.", value: 65 },
      ],
    },
    research:
      "Research showed where the friction was: confusing conversion steps, hidden fees and multi-step transfers. Most users wanted one dashboard for every account.",
    process:
      "From research to wireframes built around speed, then a visual layer that keeps attention on the key actions.",
    brand:
      "A compact geometric mark and a neon-lime accent give the product a recognizable, energetic identity, from the app icon to the cards.",
    visual:
      "Urbanist for its clean, friendly geometry. A dark base reduces noise; the lime accent highlights the main actions.",
    screens:
      "Home with balances per currency, cards management, analytics and quick actions: deposit, send, earn and swap.",
    results:
      "After rounds of testing, the refined experience made exchange and transfers faster and clearer for frequent users.",
  },
  fr: {
    eyebrow: ["Extra Pay", "Application fintech"],
    title: "Fintech App Design",
    meta: [
      { label: "Produit", value: "Banque mobile et change de devises" },
      { label: "Plateforme", value: "iOS, mobile-first" },
      { label: "Périmètre", value: "Recherche, UX, UI, branding" },
      { label: "Focus", value: "Soldes multi-devises, cartes, virements" },
    ],
    nav: [
      { id: "overview", label: "Aperçu" },
      { id: "problem", label: "Problème et solution" },
      { id: "research", label: "Recherche" },
      { id: "process", label: "Processus" },
      { id: "brand", label: "Marque" },
      { id: "visual", label: "Typo et couleurs" },
      { id: "screens", label: "Écrans clés" },
      { id: "results", label: "Résultats" },
    ],
    overview: [
      "Extra Pay est une application financière pour celles et ceux qui gèrent leur argent dans plusieurs devises. Cartes, soldes, virements et change réunis dans un seul espace serein.",
      "L’objectif : une expérience premium et fiable, où les actions les plus fréquentes se font en un geste.",
    ],
    problem:
      "Les applications financières sont souvent lentes et surchargées. Pour envoyer de l’argent, comparer les taux et suivre ses dépenses, on jongle entre plusieurs outils. Extra Pay réunit tout dans un parcours rapide et sécurisé.",
    problemAfter:
      "Extra Pay est une application de paiement rapide, sûre et agréable pour l’argent du quotidien : envoyer à des amis, payer ses factures ou acheter en ligne et en magasin, chaque paiement devient fluide et sans effort.",
    overviewBoard: {
      tag: "Demande du client",
      quote: [
        { muted: true, text: "Le client voulait une " },
        { muted: false, text: "application financière moderne" },
        { muted: true, text: " où l’on gère facilement " },
        { muted: false, text: "cartes, paiements et soldes" },
        { muted: true, text: ", avec une " },
        { muted: false, text: "expérience mobile épurée, premium et fluide." },
      ],
      stat: "97%",
      statLabel: "Résultats précis et fiables",
      facts: [
        { label: "Catégorie", value: "Extra Pay, application financière" },
        { label: "Lieu", value: "Los Angeles, États-Unis" },
      ],
    },
    problemBoard: {
      tag: "Problème et solution",
      problem: {
        title: "Problème",
        text: "Dans un quotidien qui va vite, les petites opérations financières deviennent vite pénibles. Les applications bancaires classiques sont souvent lentes, surchargées et peu pratiques pour payer rapidement.",
      },
      solution: {
        title: "Solution",
        text: "Extra Pay est une application de paiement tout-en-un qui met la rapidité, la simplicité et la sécurité à portée de main : virements instantanés, factures réglées en un geste, paiements QR hors ligne et suivi des dépenses en temps réel.",
      },
    },
    researchBoard: {
      tag: "Recherche utilisateurs",
      insights: {
        title: "Enseignements",
        note: "Taux de retour : 47 %",
        text: "66 % des utilisateurs voulaient un seul tableau de bord qui relie tous leurs comptes et simplifie les opérations du quotidien.",
        value: 66,
      },
      metrics: [
        { title: "Freins aux transactions", text: "80 % étaient agacés par des conversions complexes, des frais flous et des virements en plusieurs étapes.", value: 80 },
        { title: "Problèmes de timing", text: "65 % avaient du mal à comparer les taux en direct et à choisir le bon moment entre plusieurs plateformes.", value: 65 },
      ],
    },
    research:
      "La recherche a révélé les points de friction : étapes de conversion confuses, frais cachés, virements en plusieurs étapes. La plupart des utilisateurs voulaient un seul tableau de bord pour tous leurs comptes.",
    process:
      "De la recherche aux wireframes pensés pour la rapidité, puis une couche visuelle qui garde l’attention sur les actions clés.",
    brand:
      "Un symbole géométrique compact et un accent vert citron donnent au produit une identité énergique et reconnaissable, de l’icône de l’app aux cartes.",
    visual:
      "Urbanist pour sa géométrie nette et accueillante. Le fond sombre réduit le bruit ; l’accent citron met en avant les actions principales.",
    screens:
      "Accueil avec les soldes par devise, gestion des cartes, analyses et actions rapides : dépôt, envoi, épargne et change.",
    results:
      "Après plusieurs cycles de tests, l’expérience affinée a rendu le change et les virements plus rapides et plus clairs pour les utilisateurs fréquents.",
  },
};

export function FintechCase() {
  const t = TEXT[useLocale() === "fr" ? "fr" : "en"];
  return (
    <CaseShell
      header={t}
      hero={<Figure img={IMG.hero} priority sizes="(min-width: 768px) 90vw, 100vw" className="md:rounded-[28px]!" />}
    >
      <Section id="overview" title={t.nav[0].label}>
        {t.overview.map((p, i) => (
          <P key={i} lead={i === 0}>
            {p}
          </P>
        ))}
        <OverviewBoard t={t.overviewBoard} />
      </Section>

      <Section id="problem" title={t.nav[1].label}>
        <P>{t.problem}</P>
        <ProblemBoard t={t.problemBoard} />
        {/* вывод вынесен из борда, чтобы сам блок был компактнее */}
        <div className="mt-8">
          <P>{t.problemAfter}</P>
        </div>
      </Section>

      <Section id="research" title={t.nav[2].label}>
        <P>{t.research}</P>
        <ResearchBoard t={t.researchBoard} />
      </Section>

      <Section id="process" title={t.nav[3].label}>
        <P>{t.process}</P>
        <Figure img={IMG.process} className="mt-10" />
      </Section>

      <Section id="brand" title={t.nav[4].label}>
        <P>{t.brand}</P>
        <Figure img={IMG.logo} className="mt-10" />
        <Pair a={IMG.card} b={IMG.home} />
        <Figure img={IMG.brand} />
      </Section>

      <Section id="visual" title={t.nav[5].label}>
        <P>{t.visual}</P>
        <Figure img={IMG.type} className="mt-10" />
      </Section>

      <Section id="screens" title={t.nav[6].label}>
        <P>{t.screens}</P>
        <Figure img={IMG.dashboard} className="mt-10" />
        <Figure img={IMG.cards} className="mt-5" />
        <Figure img={IMG.screens} className="mt-5" />
      </Section>

      <Section id="results" title={t.nav[7].label}>
        <P>{t.results}</P>
        <Figure img={IMG.results} className="mt-10" />
      </Section>
    </CaseShell>
  );
}
