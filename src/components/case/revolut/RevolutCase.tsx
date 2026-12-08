"use client";

import type { ReactNode } from "react";
import { Card, Label, List, NumList, P, Section } from "../CaseUI";
import { CaseShell, type CaseHeader } from "../CaseShell";
import { useLocale } from "@/i18n/LocaleProvider";
import { CardBack, CardFront, LOOKS, type Design } from "./CardArt";
import { CardFlip } from "./CardFlip";
import { Phone, PhoneCaption } from "./Phone";
import { CatalogScreen, DoneScreen, EditorScreen, GenerateScreen, GuidelineScreen, OrderScreen, PreviewScreen } from "./Screens";

/*
 * Кейс-концепт «Revolut: custom card» — самостоятельный редизайн заказа карты с личным дизайном.
 * Скриншоты «было» — public/images/cases/revolut-card/before-0N.jpg (без личных данных).
 * Новые экраны и карты нарисованы в коде (Screens.tsx, CardArt.tsx), данные вымышленные.
 */

const BEFORE = (n: number) => `/images/cases/revolut-card/before-0${n}.jpg`;

type Compare = { title: string; before: string[]; after: string[] };

type Text = CaseHeader & {
  disclaimer: string;
  overview: string[];
  kpis: { value: string; label: string }[];
  auditIntro: string;
  beforeCaptions: string[];
  issues: string[];
  principles: { title: string; text: string }[];
  beforeLabel: string;
  afterLabel: string;
  hardLabel: string;
  changedLabel: string;
  entry: Compare & { captions: [string, string] };
  editor: Compare & { captions: [string, string] };
  ai: Compare & { captions: [string, string] };
  rules: Compare & { captions: [string, string] };
  preview: { title: string; text: string; flip: { front: string; back: string; hint: string } };
  order: { title: string; text: string; points: string[]; captions: [string, string] };
  cards: { title: string; text: string; back: string };
  flow: { before: string; after: string; beforeSteps: string[]; afterSteps: string[] };
  next: { text: string; items: string[] };
};

const EN: Text = {
  eyebrow: ["Revolut", "Concept"],
  title: "Custom card, redesigned",
  meta: [
    { label: "Type", value: "Self-initiated concept, not affiliated with Revolut" },
    { label: "Platform", value: "iOS app" },
    { label: "Scope", value: "UX audit, flow, UI, card design" },
    { label: "Focus", value: "Ordering a card with your own design" },
  ],
  nav: [
    { id: "overview", label: "Overview" },
    { id: "audit", label: "Current flow" },
    { id: "principles", label: "Principles" },
    { id: "entry", label: "Find it" },
    { id: "editor", label: "Design it" },
    { id: "ai", label: "AI options" },
    { id: "rules", label: "Rules up front" },
    { id: "preview", label: "Both sides" },
    { id: "order", label: "Order" },
    { id: "cards", label: "Card designs" },
    { id: "flow", label: "Before / after" },
    { id: "next", label: "What I’d test" },
  ],
  disclaimer: "A study case: I went through the real flow in the app, then redesigned it. Names and addresses are made up.",
  overview: [
    "Revolut lets you put your own drawing, stickers and text on a card. It’s a lovely feature, but it’s hard to find, the editor hides half of the card, and the rules for what can be printed only show up at the very end.",
    "I redesigned the flow end to end: a clear entry point, a full-card editor with finishes and undo, AI that offers several options, guidelines checked while you design, a 3D preview of both sides and a single review screen before ordering.",
  ],
  kpis: [
    { value: "11 → 5", label: "screens from catalog to order" },
    { value: "2 sides", label: "visible in a rotating 3D preview" },
    { value: "0", label: "late surprises: rules are checked as you design" },
  ],
  auditIntro: "I ordered a custom card myself and captured every step. Here is what the journey looks like today.",
  beforeCaptions: [
    "Add new card: personalisation is a line of small text",
    "A long catalog of collections; nothing says “design your own”",
    "“Customisable” is a tiny badge on one card",
    "Editor: the card is cut off, the editable zone is just dashed lines",
    "AI prompt: an empty screen with three random ideas",
    "One result only: take it or start over",
    "Gestures are only explained in a small hint",
    "Guidelines appear at the end, after the design is done",
  ],
  issues: [
    "Hard to discover: the custom option is hidden behind one card in a long catalog.",
    "The card is cropped in the editor, so you never see the whole composition while designing.",
    "No finish choice, no undo, no layers: one wrong pinch and you start over.",
    "AI gives a single result with no style control.",
    "Print rules show up after the work is done, which feels like a rejection.",
    "Preview shows only the front, while name and numberless option live on the back.",
    "Card details, PIN and address are three separate screens with no summary or delivery choice.",
  ],
  principles: [
    { title: "Show the whole card", text: "The design is the product. It should always be fully visible and at real proportions." },
    { title: "Guide, don’t reject", text: "Check the rules live and offer a fix, instead of a list of don’ts at the end." },
    { title: "Make it feel real", text: "Rotate the card, see both sides and the finish in different light before paying." },
    { title: "One clear path", text: "Design → Preview → Order, with progress always visible." },
  ],
  beforeLabel: "Before",
  afterLabel: "After",
  hardLabel: "What was hard",
  changedLabel: "What I changed",
  entry: {
    title: "A front door for personalisation",
    before: ["The option sits behind one card in a long catalog.", "Prices and finishes are scattered across collections."],
    after: [
      "“Design your own card” is the first thing you see, with a preview of what you can make.",
      "Filters for Custom, Metal and Collections; finishes shown with clear prices.",
    ],
    captions: ["Today: collections first", "New: design your own comes first"],
  },
  editor: {
    title: "An editor that shows the whole card",
    before: ["The card is cropped off the left edge.", "Only three tools, no undo, no way to change the base colour."],
    after: [
      "The full card at real proportions, with handles on the selected element.",
      "Six finishes, five tools, undo / redo and layer chips.",
      "A live “ready for print” check under the card.",
    ],
    captions: ["Today: cropped card", "New: full card, finishes, tools"],
  },
  ai: {
    title: "AI that gives you options",
    before: ["Empty prompt, one result, take it or start over.", "No control over style."],
    after: [
      "Prompt with hints, style chips (line art, engraved, minimal, pattern).",
      "Four variations shown right on the card, plus “generate 4 more”.",
    ],
    captions: ["Today: one result", "New: four options on the card"],
  },
  rules: {
    title: "Rules up front, with a fix",
    before: ["The guidelines appear after you finish.", "You find out about a problem when it’s too late."],
    after: [
      "The issue is flagged the moment you add it, in plain words.",
      "A one-tap fix: replace with a landmark or remove.",
      "The order button stays inactive until the design passes.",
    ],
    captions: ["Today: rules at the end", "New: live check with a fix"],
  },
  preview: {
    title: "See both sides before you order",
    text: "The preview is a real 3D card: drag to rotate, or switch between front and back. The back shows the name and whether the card is numberless, so nothing is a surprise when it arrives. Light presets show how the finish looks in daylight, in the evening and in hand.",
    flip: { front: "Front", back: "Back", hint: "Drag to rotate" },
  },
  order: {
    title: "Review and order on one screen",
    text: "Card details, PIN and delivery address used to be three separate screens. Now everything fits on one review screen.",
    points: [
      "Front and back thumbnails of the final card.",
      "Name, numberless toggle and address, each editable in place.",
      "Delivery speed and price before you confirm.",
      "PIN is set right after ordering, and the card goes to Apple Wallet at once.",
    ],
    captions: ["Review & order", "Done: the card is on its way"],
  },
  cards: {
    title: "Six finishes to start from",
    text: "Each finish works as a base for your own art: calm enough for line drawings, bold enough on its own. The back stays clean: name, logos and a numberless note.",
    back: "Back, numberless",
  },
  flow: {
    before: "Today · 11 screens",
    after: "Concept · 5 screens",
    beforeSteps: ["Wallet", "Add new", "Physical", "Catalog", "Card", "Customise", "Generate", "Preview", "Guidelines", "Details", "PIN · Address"],
    afterSteps: ["Design your own", "Editor + AI", "3D preview", "Review & order", "Done + PIN"],
  },
  next: {
    text: "This is a concept, so there is no launch data. If I shipped it, these are the numbers I’d watch:",
    items: [
      "Share of physical card orders that start from “Design your own”.",
      "Completion rate from editor to order.",
      "Designs rejected at print review (target: close to zero).",
      "Time from first tap to order.",
      "Use of AI variations vs. starting over.",
    ],
  },
};

const FR: Text = {
  ...EN,
  eyebrow: ["Revolut", "Concept"],
  title: "La carte personnalisée, repensée",
  meta: [
    { label: "Type", value: "Concept personnel, sans lien avec Revolut" },
    { label: "Plateforme", value: "Application iOS" },
    { label: "Périmètre", value: "Audit UX, parcours, UI, design de carte" },
    { label: "Focus", value: "Commander une carte à son propre design" },
  ],
  nav: [
    { id: "overview", label: "Aperçu" },
    { id: "audit", label: "Parcours actuel" },
    { id: "principles", label: "Principes" },
    { id: "entry", label: "La trouver" },
    { id: "editor", label: "La créer" },
    { id: "ai", label: "Options IA" },
    { id: "rules", label: "Règles dès le début" },
    { id: "preview", label: "Recto verso" },
    { id: "order", label: "Commande" },
    { id: "cards", label: "Designs de carte" },
    { id: "flow", label: "Avant / après" },
    { id: "next", label: "Ce que je testerais" },
  ],
  disclaimer: "Une étude de cas : j’ai suivi le vrai parcours dans l’app, puis je l’ai repensé. Les noms et adresses sont fictifs.",
  overview: [
    "Revolut permet de mettre son propre dessin, des stickers et du texte sur une carte. La fonctionnalité est belle, mais difficile à trouver ; l’éditeur cache la moitié de la carte, et les règles d’impression n’apparaissent qu’à la toute fin.",
    "J’ai repensé tout le parcours : une entrée claire, un éditeur qui montre toute la carte avec finitions et annulation, une IA qui propose plusieurs options, des règles vérifiées pendant la création, un aperçu 3D recto verso et un seul écran de validation avant la commande.",
  ],
  kpis: [
    { value: "11 → 5", label: "écrans du catalogue à la commande" },
    { value: "2 faces", label: "visibles dans un aperçu 3D rotatif" },
    { value: "0", label: "mauvaise surprise : les règles sont vérifiées en direct" },
  ],
  auditIntro: "J’ai commandé moi-même une carte personnalisée et capturé chaque étape. Voici le parcours actuel.",
  beforeCaptions: [
    "Ajouter une carte : la personnalisation tient en une ligne",
    "Un long catalogue de collections ; rien ne dit « créez la vôtre »",
    "« Customisable » : un petit badge sur une seule carte",
    "Éditeur : la carte est coupée, la zone modifiable n’est qu’un pointillé",
    "Prompt IA : un écran vide et trois idées au hasard",
    "Un seul résultat : à prendre ou à refaire",
    "Les gestes ne sont expliqués que dans une petite aide",
    "Les règles apparaissent à la fin, une fois le design terminé",
  ],
  issues: [
    "Difficile à découvrir : l’option se cache derrière une carte dans un long catalogue.",
    "La carte est rognée dans l’éditeur : on ne voit jamais la composition entière.",
    "Pas de choix de finition, pas d’annulation, pas de calques : un mauvais geste et on recommence.",
    "L’IA donne un seul résultat, sans contrôle du style.",
    "Les règles d’impression arrivent après le travail, comme un refus.",
    "L’aperçu ne montre que le recto, alors que le nom et l’option sans numéros sont au verso.",
    "Détails de la carte, PIN et adresse : trois écrans séparés, sans récapitulatif ni choix de livraison.",
  ],
  principles: [
    { title: "Montrer toute la carte", text: "Le design, c’est le produit. Il doit toujours être visible en entier, aux vraies proportions." },
    { title: "Guider, pas refuser", text: "Vérifier les règles en direct et proposer une solution, plutôt qu’une liste d’interdits à la fin." },
    { title: "Rendre la carte réelle", text: "La faire tourner, voir les deux faces et la finition sous différentes lumières avant de payer." },
    { title: "Un seul chemin clair", text: "Créer → Aperçu → Commander, avec la progression toujours visible." },
  ],
  beforeLabel: "Avant",
  afterLabel: "Après",
  hardLabel: "Ce qui bloquait",
  changedLabel: "Ce que j’ai changé",
  entry: {
    title: "Une vraie porte d’entrée",
    before: ["L’option se cache derrière une carte dans un long catalogue.", "Prix et finitions sont dispersés entre les collections."],
    after: [
      "« Créez votre carte » apparaît en premier, avec un aperçu de ce qu’on peut faire.",
      "Filtres Personnalisée, Métal, Collections ; finitions avec des prix clairs.",
    ],
    captions: ["Aujourd’hui : les collections d’abord", "Nouveau : sa propre carte en premier"],
  },
  editor: {
    title: "Un éditeur qui montre toute la carte",
    before: ["La carte est coupée sur le bord gauche.", "Trois outils seulement, pas d’annulation, pas de choix de couleur."],
    after: [
      "La carte entière aux vraies proportions, avec des poignées sur l’élément sélectionné.",
      "Six finitions, cinq outils, annuler / rétablir et des calques.",
      "Un contrôle « prête à imprimer » en direct sous la carte.",
    ],
    captions: ["Aujourd’hui : carte rognée", "Nouveau : carte entière, finitions, outils"],
  },
  ai: {
    title: "Une IA qui propose des options",
    before: ["Prompt vide, un seul résultat, à prendre ou à refaire.", "Aucun contrôle du style."],
    after: [
      "Prompt guidé et styles au choix (trait, gravure, minimal, motif).",
      "Quatre variantes directement sur la carte, et « en générer 4 de plus ».",
    ],
    captions: ["Aujourd’hui : un seul résultat", "Nouveau : quatre options sur la carte"],
  },
  rules: {
    title: "Les règles dès le début, avec une solution",
    before: ["Les règles apparaissent une fois le design terminé.", "On découvre le problème trop tard."],
    after: [
      "Le problème est signalé dès l’ajout, en mots simples.",
      "Une correction en un geste : remplacer par un monument ou supprimer.",
      "Le bouton de commande reste inactif tant que le design ne passe pas.",
    ],
    captions: ["Aujourd’hui : règles à la fin", "Nouveau : contrôle en direct"],
  },
  preview: {
    title: "Voir les deux faces avant de commander",
    text: "L’aperçu est une vraie carte en 3D : on la fait tourner du doigt ou on passe du recto au verso. Le verso montre le nom et l’option sans numéros : aucune surprise à la réception. Des ambiances lumineuses montrent la finition en plein jour, le soir et en main.",
    flip: { front: "Recto", back: "Verso", hint: "Faites glisser pour tourner" },
  },
  order: {
    title: "Valider et commander sur un seul écran",
    text: "Détails de la carte, PIN et adresse de livraison étaient trois écrans séparés. Désormais, tout tient sur un seul écran de validation.",
    points: [
      "Miniatures recto et verso de la carte finale.",
      "Nom, option sans numéros et adresse, modifiables sur place.",
      "Vitesse de livraison et prix avant de confirmer.",
      "Le PIN se crée juste après la commande, la carte arrive tout de suite dans Apple Wallet.",
    ],
    captions: ["Valider et commander", "C’est fait : la carte est en route"],
  },
  cards: {
    title: "Six finitions pour commencer",
    text: "Chaque finition sert de base à votre dessin : assez calme pour un trait fin, assez forte pour se suffire à elle-même. Le verso reste épuré : nom, logos et mention sans numéros.",
    back: "Verso, sans numéros",
  },
  flow: {
    before: "Aujourd’hui · 11 écrans",
    after: "Concept · 5 écrans",
    beforeSteps: ["Wallet", "Ajouter", "Physique", "Catalogue", "Carte", "Personnaliser", "Générer", "Aperçu", "Règles", "Détails", "PIN · Adresse"],
    afterSteps: ["Créez la vôtre", "Éditeur + IA", "Aperçu 3D", "Valider", "C’est fait + PIN"],
  },
  next: {
    text: "C’est un concept, il n’y a donc pas de données de lancement. Si je le livrais, voici ce que je suivrais :",
    items: [
      "Part des commandes de cartes physiques qui partent de « Créez la vôtre ».",
      "Taux de complétion de l’éditeur à la commande.",
      "Designs refusés à l’impression (objectif : presque zéro).",
      "Temps entre le premier geste et la commande.",
      "Usage des variantes IA plutôt que recommencer.",
    ],
  },
};

/* ——— раскладки ——— */

/** Тёмная панель с телефонами — как сцена для макетов. */
function Stage({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`rv relative overflow-hidden rounded-[28px] bg-[radial-gradient(120%_90%_at_50%_0%,#1b2236_0%,#0b0d14_70%)] px-5 py-10 text-white max-md:-mx-4 max-md:rounded-none md:px-10 md:py-14 ${className}`}
    >
      {children}
    </div>
  );
}

/** Было / стало: слева старые экраны, справа новый, ниже два списка. */
function BeforeAfter({ t, c, before, after }: { t: Text; c: Compare & { captions: [string, string] }; before: number[]; after: ReactNode }) {
  return (
    <>
      <div className="rv mt-10 grid items-end gap-6 rounded-[28px] bg-[#ebe4de] p-5 max-md:-mx-4 max-md:rounded-none md:grid-cols-[1fr_1.2fr] md:gap-10 md:p-10">
        <div>
          <Label className="mb-4">{t.beforeLabel}</Label>
          <div className={`grid gap-4 ${before.length > 1 ? "grid-cols-2" : "mx-auto max-w-[240px]"}`}>
            {before.map((n) => (
              <Phone key={n} src={BEFORE(n)} alt={t.beforeCaptions[n - 1]} className="opacity-90" />
            ))}
          </div>
          <PhoneCaption tone="old">{c.captions[0]}</PhoneCaption>
        </div>
        <div>
          <Label className="mb-4 text-accent!">{t.afterLabel}</Label>
          <div className="mx-auto max-w-[320px]">
            <Phone>{after}</Phone>
          </div>
          <PhoneCaption>{c.captions[1]}</PhoneCaption>
        </div>
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <Card label={t.hardLabel} tint="#b9b2a9">
          <ul className="space-y-2">
            {c.before.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </Card>
        <Card label={t.changedLabel}>
          <ul className="space-y-2">
            {c.after.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </Card>
      </div>
    </>
  );
}

function Hero() {
  return (
    <div className="relative overflow-hidden rounded-[28px] bg-[radial-gradient(120%_100%_at_50%_0%,#24304f_0%,#0b0d14_65%)] max-md:-mx-[5.5vw] max-md:rounded-none">
      <div className="mx-auto grid max-w-[1100px] grid-cols-3 items-end gap-[3vw] px-[6%] pt-[7%]">
        <div className="translate-y-[12%]">
          <Phone>
            <CatalogScreen />
          </Phone>
        </div>
        <div>
          <Phone>
            <EditorScreen />
          </Phone>
        </div>
        <div className="translate-y-[12%]">
          <Phone>
            <PreviewScreen />
          </Phone>
        </div>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[30%] bg-gradient-to-t from-[#0b0d14] to-transparent" />
    </div>
  );
}

const DESIGNS: Design[] = ["midnight", "aurora", "mint", "rose", "black", "confetti"];

export function RevolutCase() {
  const t = useLocale() === "fr" ? FR : EN;
  const s = (id: string) => t.nav.find((n) => n.id === id)!.label;

  return (
    <CaseShell header={t} hero={<Hero />}>
      <Section id="overview" title={s("overview")}>
        <P lead>{t.overview[0]}</P>
        <P>{t.overview[1]}</P>
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {t.kpis.map((k) => (
            <div key={k.label} className="rv rounded-[20px] border border-line/70 bg-white/45 p-6">
              <div className="font-display text-[40px] leading-none text-ink md:text-[48px]">{k.value}</div>
              <div className="mt-3 text-[15px] leading-[1.4] text-ink/70">{k.label}</div>
            </div>
          ))}
        </div>
        <p className="rv mt-6 text-[14px] text-muted">{t.disclaimer}</p>
      </Section>

      <Section id="audit" title={s("audit")}>
        <P>{t.auditIntro}</P>
        <div className="rv mt-10 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-4">
          {t.beforeCaptions.map((cap, i) => (
            <div key={i}>
              <Phone src={BEFORE(i + 1)} alt={cap} />
              <PhoneCaption n={String(i + 1).padStart(2, "0")} tone="old">
                {cap}
              </PhoneCaption>
            </div>
          ))}
        </div>
        <NumList items={t.issues} />
      </Section>

      <Section id="principles" title={s("principles")}>
        <div className="grid gap-4 md:grid-cols-2">
          {t.principles.map((p) => (
            <Card key={p.title} title={p.title}>
              {p.text}
            </Card>
          ))}
        </div>
      </Section>

      <Section id="entry" title={s("entry")}>
        <P lead>{t.entry.title}</P>
        <BeforeAfter t={t} c={t.entry} before={[2, 3]} after={<CatalogScreen />} />
      </Section>

      <Section id="editor" title={s("editor")}>
        <P lead>{t.editor.title}</P>
        <BeforeAfter t={t} c={t.editor} before={[7]} after={<EditorScreen />} />
      </Section>

      <Section id="ai" title={s("ai")}>
        <P lead>{t.ai.title}</P>
        <BeforeAfter t={t} c={t.ai} before={[5, 6]} after={<GenerateScreen />} />
      </Section>

      <Section id="rules" title={s("rules")}>
        <P lead>{t.rules.title}</P>
        <BeforeAfter t={t} c={t.rules} before={[8]} after={<GuidelineScreen />} />
      </Section>

      <Section id="preview" title={s("preview")}>
        <P lead>{t.preview.title}</P>
        <P>{t.preview.text}</P>
        <Stage className="mt-10">
          <div className="grid items-center gap-10 md:grid-cols-[1.4fr_1fr]">
            <div className="mx-auto w-full max-w-[460px]">
              <CardFlip design="midnight" labels={t.preview.flip} />
            </div>
            <div className="mx-auto w-full max-w-[260px]">
              <Phone>
                <PreviewScreen />
              </Phone>
            </div>
          </div>
        </Stage>
      </Section>

      <Section id="order" title={s("order")}>
        <P lead>{t.order.title}</P>
        <P>{t.order.text}</P>
        <List items={t.order.points} />
        <Stage className="mt-8">
          <div className="mx-auto grid max-w-[640px] grid-cols-2 gap-5 md:gap-10">
            {[<OrderScreen key="o" />, <DoneScreen key="d" />].map((scr, i) => (
              <div key={i}>
                <Phone>{scr}</Phone>
                <p className="mt-4 text-center text-[14px] text-white/70">{t.order.captions[i]}</p>
              </div>
            ))}
          </div>
        </Stage>
      </Section>

      <Section id="cards" title={s("cards")}>
        <P lead>{t.cards.title}</P>
        <P>{t.cards.text}</P>
        <div className="rv mt-10 grid grid-cols-2 gap-x-5 gap-y-8 md:grid-cols-3">
          {DESIGNS.map((d) => (
            <div key={d}>
              <CardFront design={d} className="shadow-[0_24px_40px_-24px_rgba(0,0,0,.55)]" />
              <p className="mt-3 text-[15px] text-ink">{LOOKS[d].name}</p>
            </div>
          ))}
        </div>
        <div className="rv mt-10 grid gap-5 md:grid-cols-3">
          <div className="md:col-start-2">
            <CardBack design="midnight" className="shadow-[0_24px_40px_-24px_rgba(0,0,0,.55)]" />
            <p className="mt-3 text-[15px] text-ink">{t.cards.back}</p>
          </div>
        </div>
      </Section>

      <Section id="flow" title={s("flow")}>
        {[
          { label: t.flow.before, steps: t.flow.beforeSteps, tone: "old" },
          { label: t.flow.after, steps: t.flow.afterSteps, tone: "new" },
        ].map((row) => (
          <div key={row.label} className="rv mb-8">
            <Label className={`mb-4 ${row.tone === "new" ? "text-accent!" : ""}`}>{row.label}</Label>
            <div className="flex flex-wrap items-center gap-2">
              {row.steps.map((st, i) => (
                <span key={st} className="flex items-center gap-2">
                  <span
                    className={`rounded-full px-4 py-2 text-[14px] md:text-[15px] ${
                      row.tone === "new" ? "bg-ink text-cream" : "border border-line bg-white/45 text-ink/70"
                    }`}
                  >
                    {st}
                  </span>
                  {i < row.steps.length - 1 && <span className="text-muted">→</span>}
                </span>
              ))}
            </div>
          </div>
        ))}
      </Section>

      <Section id="next" title={s("next")}>
        <P>{t.next.text}</P>
        <NumList items={t.next.items} />
      </Section>
    </CaseShell>
  );
}
