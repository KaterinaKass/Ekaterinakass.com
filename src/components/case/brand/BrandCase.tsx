"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { List, P, Section } from "../CaseUI";
import { CaseShell, VisitButton, type CaseHeader } from "../CaseShell";
import { useLocale } from "@/i18n/LocaleProvider";
import { BRAND_GRADIENT, brandFonts, CardBackSide, CardFrontSide, GrowthSlide, Logo, MarketSlide, PALETTE, TeamSlide, TractionSlide } from "./BrandArt";

/*
 * Кейс №8 «Cyberr brand»: питч-дек, продающие презентации, брошюра, визитки.
 * Настоящие слайды — без цифр и контактов; слайды с цифрами и визитки пересобраны с вымышленными данными (BrandArt.tsx).
 */

const IMG = "/images/cases/cyberr-brand";

type Text = CaseHeader & {
  cta: { label: string; href: string };
  overview: [string, string];
  points: string[];
  pitch: { lead: string; text: string };
  sales: { lead: string; text: string };
  brochure: { lead: string; text: string };
  cards: { lead: string; text: string; front: string; back: string };
  system: { lead: string; text: string; type: string; typeText: string; tags: string };
  note: string;
};

const EN: Text = {
  eyebrow: ["Cyberr", "Brand & presentations"],
  title: "Cyberr brand, from pitch to pocket",
  meta: [
    { label: "Type", value: "Brand collateral" },
    { label: "Scope", value: "Pitch deck, sales decks, brochure, business cards" },
    { label: "Audience", value: "Investors, enterprise clients, partners" },
    { label: "Look", value: "Deep space, neon pink to blue" },
  ],
  nav: [
    { id: "overview", label: "Overview" },
    { id: "pitch", label: "Pitch deck" },
    { id: "sales", label: "Sales decks" },
    { id: "brochure", label: "Brochure" },
    { id: "cards", label: "Business cards" },
    { id: "system", label: "Visual language" },
  ],
  cta: { label: "Visit cyberr.ai", href: "https://cyberr.ai" },
  overview: [
    "Beyond the product and the website, I designed the materials Cyberr uses to raise money, sell and meet people: an investor pitch deck, sales decks for each service, a client brochure and business cards.",
    "Everything speaks one language: deep-space backgrounds, neon gradients, bold type and mono tags. A slide, a brochure page and a business card all feel like the same company.",
  ],
  points: [
    "Investor pitch deck: story from problem to solution, platform, market and team.",
    "Sales decks per service: contracting, permanent recruitment, payrolling.",
    "Client brochure with product pages and pricing.",
    "Business cards for the Paris office, front and back.",
  ],
  pitch: {
    lead: "A pitch deck that makes the product feel inevitable.",
    text: "Big statements, product in context, one idea per slide. Slides with numbers are shown with illustrative figures and names.",
  },
  sales: {
    lead: "Sales decks, one service at a time.",
    text: "Portrait pages for email and print. Mono tags work as tabs, so clients always know which service they’re reading about.",
  },
  brochure: {
    lead: "A brochure that closes the loop.",
    text: "From the promise to the product pages and the pricing table: a clean read for busy hiring managers.",
  },
  cards: {
    lead: "Business cards with the same glow.",
    text: "Logo on a neon horizon on the front; QR code, name and contacts on the back. Shown with fictional people.",
    front: "Front",
    back: "Back",
  },
  system: {
    lead: "One visual language across every format.",
    text: "Four colours, one gradient and two typefaces carry the brand from a 16:9 slide to a 55 × 85 mm card.",
    type: "Poppins",
    typeText: "Bold headlines, friendly geometry",
    tags: "Space Mono for tags",
  },
  note: "Figures, names and contacts in the rebuilt slides and business cards are fictional, used to protect confidential data.",
};

const FR: Text = {
  ...EN,
  eyebrow: ["Cyberr", "Marque et présentations"],
  title: "La marque Cyberr, du pitch à la poche",
  meta: [
    { label: "Type", value: "Supports de marque" },
    { label: "Périmètre", value: "Pitch deck, présentations commerciales, brochure, cartes de visite" },
    { label: "Public", value: "Investisseurs, clients, partenaires" },
    { label: "Univers", value: "Espace profond, néon rose à bleu" },
  ],
  nav: [
    { id: "overview", label: "Aperçu" },
    { id: "pitch", label: "Pitch deck" },
    { id: "sales", label: "Présentations" },
    { id: "brochure", label: "Brochure" },
    { id: "cards", label: "Cartes de visite" },
    { id: "system", label: "Langage visuel" },
  ],
  cta: { label: "Voir cyberr.ai", href: "https://cyberr.ai" },
  overview: [
    "Au-delà du produit et du site, j’ai conçu les supports avec lesquels Cyberr lève des fonds, vend et rencontre : pitch deck investisseurs, présentations commerciales par service, brochure client et cartes de visite.",
    "Tout parle le même langage : fonds d’espace profond, dégradés néon, typographie forte et étiquettes en mono. Une slide, une page de brochure et une carte de visite appartiennent clairement à la même entreprise.",
  ],
  points: [
    "Pitch deck investisseurs : du problème à la solution, la plateforme, le marché et l’équipe.",
    "Présentations par service : contracting, recrutement permanent, portage.",
    "Brochure client avec pages produit et grille tarifaire.",
    "Cartes de visite pour le bureau de Paris, recto et verso.",
  ],
  pitch: {
    lead: "Un pitch deck qui rend le produit évident.",
    text: "Des messages forts, le produit en contexte, une idée par slide. Les slides chiffrées sont montrées avec des chiffres et des noms fictifs.",
  },
  sales: {
    lead: "Des présentations commerciales, un service à la fois.",
    text: "Des pages verticales pour l’e-mail et l’impression. Les étiquettes mono servent d’onglets : le client sait toujours quel service il lit.",
  },
  brochure: {
    lead: "Une brochure qui boucle la boucle.",
    text: "De la promesse aux pages produit et à la grille tarifaire : une lecture claire pour des recruteurs pressés.",
  },
  cards: {
    lead: "Des cartes de visite avec la même lueur.",
    text: "Le logo sur un horizon néon au recto ; QR code, nom et contacts au verso. Montrées avec des personnes fictives.",
    front: "Recto",
    back: "Verso",
  },
  system: {
    lead: "Un seul langage visuel, sur tous les formats.",
    text: "Quatre couleurs, un dégradé et deux typographies portent la marque, de la slide 16:9 à la carte de 55 × 85 mm.",
    type: "Poppins",
    typeText: "Titres forts, géométrie accueillante",
    tags: "Space Mono pour les étiquettes",
  },
  note: "Les chiffres, noms et contacts des slides recréées et des cartes de visite sont fictifs, pour protéger des données confidentielles.",
};

function Shot({ src, w, h, alt, className = "" }: { src: string; w: number; h: number; alt: string; className?: string }) {
  return (
    <figure className={`rv-img overflow-hidden rounded-[10px] shadow-[0_30px_60px_-30px_rgba(0,0,0,.6)] md:rounded-[14px] ${className}`}>
      <Image src={src} width={w} height={h} alt={alt} sizes="(min-width: 1024px) 60vw, 100vw" className="rv-img-inner block h-auto w-full" />
    </figure>
  );
}

function Frame({ children }: { children: ReactNode }) {
  return <div className="rv rounded-[16px] overflow-hidden shadow-[0_30px_60px_-30px_rgba(0,0,0,.6)]">{children}</div>;
}

/** Тёмная сцена — как фон для печатных материалов. */
function Stage({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`relative overflow-hidden rounded-[28px] p-5 max-md:-mx-4 max-md:rounded-none md:p-10 ${className}`}
      style={{ background: "radial-gradient(80% 60% at 80% 100%, rgba(123,92,255,.35), transparent 70%), radial-gradient(60% 50% at 0% 0%, rgba(255,43,214,.18), transparent 70%), #07071c" }}
    >
      {children}
    </div>
  );
}

function Hero() {
  return (
    <Stage className="pt-8 md:px-14 md:pt-14">
      <div className="grid items-end gap-5 md:grid-cols-[1fr_2.2fr_1fr] md:gap-8">
        <div className="hidden translate-y-6 -rotate-3 md:block">
          <Shot src={`${IMG}/sales-01.jpg`} w={1058} h={1500} alt="Cyberr sales deck cover" />
        </div>
        <Shot src={`${IMG}/pitch-01.jpg`} w={1800} h={1012} alt="Cyberr pitch deck cover" className="md:mb-10" />
        <div className="hidden translate-y-6 rotate-3 md:block">
          <div className="mx-auto w-[78%]">
            <CardBackSide i={0} />
          </div>
        </div>
      </div>
    </Stage>
  );
}

export function BrandCase() {
  const t = useLocale() === "fr" ? FR : EN;
  const s = (id: string) => t.nav.find((n) => n.id === id)!.label;

  return (
    <CaseShell header={t} hero={<Hero />}>
      <Section id="overview" title={s("overview")}>
        <P lead>{t.overview[0]}</P>
        <P>{t.overview[1]}</P>
        <List items={t.points} />
      </Section>

      <Section id="pitch" title={s("pitch")}>
        <P lead>{t.pitch.lead}</P>
        <P>{t.pitch.text}</P>
        <Stage className="mt-10">
          <div className="grid gap-4 md:grid-cols-2 md:gap-6">
            <div className="md:col-span-2">
              <Shot src={`${IMG}/pitch-02.jpg`} w={1800} h={1012} alt="Pitch deck: the solution" />
            </div>
            <Frame>
              <TractionSlide />
            </Frame>
            <Frame>
              <MarketSlide />
            </Frame>
            <Shot src={`${IMG}/pitch-03.jpg`} w={1800} h={1012} alt="Pitch deck: all in one platform" />
            <Shot src={`${IMG}/pitch-04.jpg`} w={1800} h={1012} alt="Pitch deck: technical test system" />
            <Frame>
              <GrowthSlide />
            </Frame>
            <Frame>
              <TeamSlide />
            </Frame>
          </div>
        </Stage>
      </Section>

      <Section id="sales" title={s("sales")}>
        <P lead>{t.sales.lead}</P>
        <P>{t.sales.text}</P>
        <Stage className="mt-10">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
            {[1, 2, 3, 4].map((n, i) => (
              <Shot key={n} src={`${IMG}/sales-0${n}.jpg`} w={1058} h={1500} alt={`Cyberr sales deck page ${n}`} className={i % 2 ? "md:translate-y-8" : ""} />
            ))}
          </div>
        </Stage>
      </Section>

      <Section id="brochure" title={s("brochure")}>
        <P lead>{t.brochure.lead}</P>
        <P>{t.brochure.text}</P>
        <Stage className="mt-10">
          <div className="grid grid-cols-3 items-start gap-3 md:gap-6">
            <Shot src={`${IMG}/brochure-01.jpg`} w={1060} h={1500} alt="Brochure cover" />
            <Shot src={`${IMG}/brochure-02.jpg`} w={1060} h={1500} alt="Brochure product pages" className="mt-6 md:mt-12" />
            <Shot src={`${IMG}/brochure-03.jpg`} w={1172} h={1500} alt="Brochure pricing" />
          </div>
        </Stage>
      </Section>

      <Section id="cards" title={s("cards")}>
        <P lead>{t.cards.lead}</P>
        <P>{t.cards.text}</P>
        <Stage className="mt-10">
          <div className="mx-auto grid max-w-[760px] grid-cols-2 gap-5 md:grid-cols-4 md:gap-6">
            <div className="md:-rotate-3">
              <CardFrontSide />
              <p className="mt-3 text-center text-[13px] text-white/60">{t.cards.front}</p>
            </div>
            {[0, 1, 2].map((i) => (
              <div key={i} className={i === 1 ? "md:translate-y-6 md:rotate-2" : i === 2 ? "md:-rotate-1" : "md:rotate-3"}>
                <CardBackSide i={i} />
                <p className="mt-3 text-center text-[13px] text-white/60">{t.cards.back}</p>
              </div>
            ))}
          </div>
        </Stage>
      </Section>

      <Section id="system" title={s("system")}>
        <P lead>{t.system.lead}</P>
        <P>{t.system.text}</P>
        <div className="rv mt-10 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {PALETTE.map((c) => (
            <div key={c.hex} className="overflow-hidden rounded-[20px] border border-line/70 bg-white/45">
              <div className="h-28 md:h-36" style={{ background: c.hex }} />
              <div className="p-4">
                <div className="text-[15px] text-ink">{c.name}</div>
                <div className="mt-1 font-mono text-[13px] text-muted uppercase">{c.hex}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="rv mt-4 grid gap-3 md:grid-cols-[2fr_1fr] md:gap-4">
          <div className="grid min-h-[180px] place-items-center rounded-[20px] p-8" style={{ background: BRAND_GRADIENT }}>
            <Logo size={64} />
          </div>
          <div className="rounded-[20px] bg-[#07071c] p-7 text-white">
            <div className={`${brandFonts.display} text-[54px] leading-none font-bold`}>Aa</div>
            <div className={`${brandFonts.display} mt-3 text-[20px] font-semibold`}>{t.system.type}</div>
            <div className="mt-1 text-[14px] text-white/60">{t.system.typeText}</div>
            <div className={`${brandFonts.mono} mt-5 inline-block rounded-full bg-[#2f7bff] px-3 py-1 text-[12px] tracking-[0.04em] uppercase`}>{t.system.tags}</div>
          </div>
        </div>
      </Section>

      <section className="case-section pt-20 md:pt-28">
        <div className="rv flex flex-col items-start gap-6 rounded-[28px] bg-ink p-8 text-cream md:flex-row md:items-center md:justify-between md:p-12">
          <Logo size={48} />
          <VisitButton {...t.cta} className="shrink-0 bg-cream! text-ink! hover:bg-accent! hover:text-cream!" />
        </div>
        <p className="rv mt-6 text-[13px] leading-[1.5] text-muted">{t.note}</p>
      </section>
    </CaseShell>
  );
}
