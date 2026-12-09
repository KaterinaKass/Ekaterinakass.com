"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { List, P, Section } from "../CaseUI";
import { CaseShell, type CaseHeader } from "../CaseShell";
import { useLocale } from "@/i18n/LocaleProvider";
import { BRAND_GRADIENT, brandFonts, CardBackSide, CardFrontSide, GrowthSlide, MarketSlide, PALETTE, TeamSlide, TractionSlide } from "./BrandArt";

/*
 * Кейс №8 «Cyberr brand»: питч-дек, продающие презентации, брошюра, визитки.
 * Настоящие слайды — без цифр и контактов; слайды с цифрами и визитки пересобраны с вымышленными данными (BrandArt.tsx).
 */

const IMG = "/images/cases/cyberr-brand";

type Text = CaseHeader & {
  cta: { label: string; href: string };
  overview: [string, string];
  points: string[];
  web: { lead: string; text: string; parts: Record<"pricing" | "home" | "enterprise" | "why" | "more", string> };
  pitch: { lead: string; text: string };
  sales: { lead: string; text: string };
  brochure: { lead: string; text: string };
  cards: { lead: string; text: string; front: string; back: string };
  social: { lead: string; text: string };
  system: { lead: string; text: string; type: string; typeText: string; tags: string; gradient: string };
  note: string;
};

const EN: Text = {
  eyebrow: ["Cyberr", "Brand & presentations"],
  title: "Cyberr brand, from pitch to pocket",
  meta: [
    { label: "Type", value: "Brand collateral" },
    { label: "Scope", value: "Website, pitch deck, sales decks, brochure, business cards, LinkedIn" },
    { label: "Audience", value: "Investors, enterprise clients, partners" },
    { label: "Look", value: "Deep space, neon pink to blue" },
  ],
  nav: [
    { id: "overview", label: "Overview" },
    { id: "website", label: "Website" },
    { id: "pitch", label: "Pitch deck" },
    { id: "sales", label: "Sales decks" },
    { id: "brochure", label: "Brochure" },
    { id: "cards", label: "Business cards" },
    { id: "social", label: "LinkedIn" },
    { id: "system", label: "Visual language" },
  ],
  cta: { label: "Visit cyberr.ai", href: "https://cyberr.ai" },
  overview: [
    "Beyond the product and the website, I designed the materials Cyberr uses to raise money, sell and meet people: an investor pitch deck, sales decks for each service, a client brochure and business cards.",
    "Everything speaks one language: deep-space backgrounds, neon gradients, bold type and mono tags. A slide, a brochure page and a business card all feel like the same company.",
  ],
  points: [
    "The first marketing website: pricing, home, enterprise and more.",
    "Investor pitch deck: story from problem to solution, platform, market and team.",
    "Sales decks per service: contracting, permanent recruitment, payrolling.",
    "Client brochure with product pages and pricing.",
    "Business cards for the Paris office, front and back.",
    "LinkedIn hiring templates for every open role.",
  ],
  web: {
    lead: "The first Cyberr website, in the same neon world.",
    text: "Before Cyberr moved to its calmer blue look, I designed the whole marketing site in this style: pricing, home, enterprise, why Cyberr, jobs, experts, news and contact. Here are the key blocks.",
    parts: { pricing: "Pricing", home: "Home", enterprise: "Enterprise", why: "Why Cyberr", more: "More pages" },
  },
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
  social: {
    lead: "“We are hiring”, in the same neon.",
    text: "A LinkedIn template system for job posts: one layout, a role plate in brand magenta, the city and an Apply now button. Recruiters swap the role and the photo, and every post still looks like Cyberr.",
  },
  system: {
    lead: "One visual language across every format.",
    text: "Four colours, one gradient and two typefaces carry the brand from a 16:9 slide to a 55 × 85 mm card.",
    type: "Poppins",
    typeText: "Bold headlines, friendly geometry",
    tags: "Space Mono for tags",
    gradient: "Brand gradient · #FF2BD6 → #2F7BFF",
  },
  note: "Figures, names and contacts in the rebuilt slides and business cards are fictional, used to protect confidential data.",
};

const FR: Text = {
  ...EN,
  eyebrow: ["Cyberr", "Marque et présentations"],
  title: "La marque Cyberr, du pitch à la poche",
  meta: [
    { label: "Type", value: "Supports de marque" },
    { label: "Périmètre", value: "Site web, pitch deck, présentations commerciales, brochure, cartes de visite, LinkedIn" },
    { label: "Public", value: "Investisseurs, clients, partenaires" },
    { label: "Univers", value: "Espace profond, néon rose à bleu" },
  ],
  nav: [
    { id: "overview", label: "Aperçu" },
    { id: "website", label: "Site web" },
    { id: "pitch", label: "Pitch deck" },
    { id: "sales", label: "Présentations" },
    { id: "brochure", label: "Brochure" },
    { id: "cards", label: "Cartes de visite" },
    { id: "social", label: "LinkedIn" },
    { id: "system", label: "Langage visuel" },
  ],
  cta: { label: "Voir cyberr.ai", href: "https://cyberr.ai" },
  overview: [
    "Au-delà du produit et du site, j’ai conçu les supports avec lesquels Cyberr lève des fonds, vend et rencontre : pitch deck investisseurs, présentations commerciales par service, brochure client et cartes de visite.",
    "Tout parle le même langage : fonds d’espace profond, dégradés néon, typographie forte et étiquettes en mono. Une slide, une page de brochure et une carte de visite appartiennent clairement à la même entreprise.",
  ],
  points: [
    "Le premier site marketing : tarifs, accueil, entreprises et plus.",
    "Pitch deck investisseurs : du problème à la solution, la plateforme, le marché et l’équipe.",
    "Présentations par service : contracting, recrutement permanent, portage.",
    "Brochure client avec pages produit et grille tarifaire.",
    "Cartes de visite pour le bureau de Paris, recto et verso.",
    "Templates LinkedIn de recrutement pour chaque poste ouvert.",
  ],
  web: {
    lead: "Le premier site Cyberr, dans le même univers néon.",
    text: "Avant le passage de Cyberr à un style bleu plus calme, j’ai conçu tout le site marketing dans ce style : tarifs, accueil, entreprises, pourquoi Cyberr, offres, experts, actualités et contact. Voici les blocs clés.",
    parts: { pricing: "Tarifs", home: "Accueil", enterprise: "Entreprises", why: "Pourquoi Cyberr", more: "Autres pages" },
  },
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
  social: {
    lead: "« We are hiring », dans le même néon.",
    text: "Un système de templates LinkedIn pour les offres : une seule mise en page, un bandeau magenta avec le poste, la ville et un bouton Apply now. Les recruteurs changent le poste et la photo, et chaque post reste reconnaissable comme Cyberr.",
  },
  system: {
    lead: "Un seul langage visuel, sur tous les formats.",
    text: "Quatre couleurs, un dégradé et deux typographies portent la marque, de la slide 16:9 à la carte de 55 × 85 mm.",
    type: "Poppins",
    typeText: "Titres forts, géométrie accueillante",
    tags: "Space Mono pour les étiquettes",
    gradient: "Dégradé de marque · #FF2BD6 → #2F7BFF",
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

/** Тёмное окно браузера для макетов сайта (это прежняя версия дизайна, поэтому не ссылка). */
function Win({ src, h, alt, className = "" }: { src: string; h: number; alt: string; className?: string }) {
  return (
    <figure className={`rv-img overflow-hidden rounded-[12px] border border-white/10 bg-[#07071c] shadow-[0_30px_60px_-30px_rgba(0,0,0,.7)] md:rounded-[16px] ${className}`}>
      <div className="flex h-7 items-center gap-1.5 border-b border-white/10 px-3 md:h-9 md:px-4">
        <span className="size-2 rounded-full bg-white/20" />
        <span className="size-2 rounded-full bg-white/20" />
        <span className="size-2 rounded-full bg-white/20" />
        <span className="mx-auto rounded-md bg-white/8 px-3 py-0.5 text-[10px] text-white/50 md:text-[11px]">cyberr.ai</span>
      </div>
      <Image src={src} width={1440} height={h} alt={alt} sizes="(min-width: 1024px) 60vw, 100vw" className="rv-img-inner block h-auto w-full" />
    </figure>
  );
}

function PartLabel({ children }: { children: ReactNode }) {
  return <div className={`${brandFonts.mono} mt-12 mb-4 inline-block rounded-full bg-white/10 px-3 py-1 text-[11px] tracking-[0.06em] text-white/80 uppercase first:mt-0 md:mt-16`}>{children}</div>;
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

      <Section id="website" title={s("website")}>
        <P lead>{t.web.lead}</P>
        <P>{t.web.text}</P>
        <Stage className="mt-10">
          <PartLabel>{t.web.parts.pricing}</PartLabel>
          <Win src={`${IMG}/web-pricing-1.jpg`} h={958} alt="Cyberr pricing: hero" />
          <div className="mt-4 grid items-start gap-4 md:mt-6 md:grid-cols-2 md:gap-6">
            <Win src={`${IMG}/web-pricing-2.jpg`} h={1292} alt="Cyberr pricing: freelance plans" />
            <Win src={`${IMG}/web-pricing-3.jpg`} h={1125} alt="Cyberr pricing: plan comparison" />
          </div>

          <PartLabel>{t.web.parts.home}</PartLabel>
          <Win src={`${IMG}/web-home-1.jpg`} h={958} alt="Cyberr home: hero" />
          <div className="mt-4 grid items-start gap-4 md:mt-6 md:grid-cols-2 md:gap-6">
            <Win src={`${IMG}/web-home-3.jpg`} h={675} alt="Cyberr home: for clients" />
            <Win src={`${IMG}/web-home-7.jpg`} h={767} alt="Cyberr home: for freelancers" />
          </div>
          <div className="mt-4 grid items-start gap-4 md:mt-6 md:grid-cols-[1.1fr_1fr] md:gap-6">
            <Win src={`${IMG}/web-home-4.jpg`} h={1208} alt="Cyberr home: experts in every domain" />
            <Win src={`${IMG}/web-home-5.jpg`} h={742} alt="Cyberr home: all-in-one platform" />
          </div>

          <PartLabel>{t.web.parts.enterprise}</PartLabel>
          <Win src={`${IMG}/web-ent-1.jpg`} h={917} alt="Cyberr enterprise: hero" />
          <div className="mt-4 grid items-start gap-4 md:mt-6 md:grid-cols-2 md:gap-6">
            <Win src={`${IMG}/web-ent-2.jpg`} h={579} alt="Cyberr enterprise: account manager" />
            <Win src={`${IMG}/web-ent-4.jpg`} h={625} alt="Cyberr enterprise: spend control" />
          </div>
          <Win src={`${IMG}/web-ent-3.jpg`} h={925} alt="Cyberr enterprise: HR efficiency" className="mt-4 md:mt-6" />

          <PartLabel>{t.web.parts.why}</PartLabel>
          <Win src={`${IMG}/web-why-1.jpg`} h={942} alt="Why Cyberr: hero" />
          <div className="mt-4 grid items-start gap-4 md:mt-6 md:grid-cols-2 md:gap-6">
            <Win src={`${IMG}/web-why-2.jpg`} h={1167} alt="Why Cyberr: AI matching" />
            <div className="grid gap-4 md:gap-6">
              <Win src={`${IMG}/web-plus-1.jpg`} h={942} alt="Cyberr+ program" />
              <Win src={`${IMG}/web-plus-2.jpg`} h={833} alt="Cyberr+ rewards" />
            </div>
          </div>

          <PartLabel>{t.web.parts.more}</PartLabel>
          <div className="grid items-start gap-4 md:grid-cols-2 md:gap-6">
            {(
              [
                ["hire-1", 942, "How to hire"],
                ["jobs-1", 886, "Find jobs"],
                ["experts-1", 942, "Find experts"],
                ["train-1", 942, "Test & train"],
                ["experts-2", 913, "Post a job, hire tomorrow"],
                ["train-2", 717, "Upskill your team"],
                ["demo-1", 958, "Demo request"],
                ["404-1", 933, "404 page"],
              ] as const
            ).map(([f, h, a]) => (
              <Win key={f} src={`${IMG}/web-${f}.jpg`} h={h} alt={`Cyberr: ${a}`} />
            ))}
          </div>
        </Stage>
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

      <Section id="social" title={s("social")}>
        <P lead>{t.social.lead}</P>
        <P>{t.social.text}</P>
        <Stage className="mt-10">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
            {[3, 4, 7, 9, 11, 13, 8, 10].map((n) => (
              <Shot key={n} src={`${IMG}/li-${String(n).padStart(2, "0")}.jpg`} w={740} h={740} alt="LinkedIn hiring template" />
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
          <div className="flex min-h-[180px] items-end rounded-[20px] p-7 text-white" style={{ background: BRAND_GRADIENT }}>
            <div className={`${brandFonts.mono} text-[13px] tracking-[0.04em] uppercase`}>{t.system.gradient}</div>
          </div>
          <div className="rounded-[20px] bg-[#07071c] p-7 text-white">
            <div className={`${brandFonts.display} text-[54px] leading-none font-bold`}>Aa</div>
            <div className={`${brandFonts.display} mt-3 text-[20px] font-semibold`}>{t.system.type}</div>
            <div className="mt-1 text-[14px] text-white/60">{t.system.typeText}</div>
            <div className={`${brandFonts.mono} mt-5 inline-block rounded-full bg-[#2f7bff] px-3 py-1 text-[12px] tracking-[0.04em] uppercase`}>{t.system.tags}</div>
          </div>
        </div>
      </Section>

      <section className="case-section pt-12 md:pt-16">
        <p className="rv text-[13px] leading-[1.5] text-muted">{t.note}</p>
      </section>
    </CaseShell>
  );
}
