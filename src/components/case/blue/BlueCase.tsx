"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { List, P, Section } from "../CaseUI";
import { CaseShell, type CaseHeader } from "../CaseShell";
import { useLocale } from "@/i18n/LocaleProvider";

/*
 * Кейс №9 «Cyberr, the blue redesign»: спокойный сине-белый стиль, который сменил неоновый (кейс №8).
 * Лендинг V1, страница Partnership, мобильная версия (V2), презентация и баннеры LinkedIn.
 * Блок с реальным человеком на Partnership и слайды с контактами не показываем.
 */

const IMG = "/images/cases/cyberr-blue";
const NAVY = "#14164a";
const BLUE = "#2f6fea";

type Text = CaseHeader & {
  overview: [string, string];
  points: string[];
  landing: { lead: string; text: string };
  partner: { lead: string; text: string };
  mobile: { lead: string; text: string };
  deck: { lead: string; text: string };
  social: { lead: string; text: string; hiring: string; profile: string };
  system: { lead: string; text: string; type: string; typeText: string };
};

const EN: Text = {
  eyebrow: ["Cyberr", "Blue redesign"],
  title: "Cyberr, the calm blue redesign",
  meta: [
    { label: "Type", value: "Website & brand refresh" },
    { label: "Scope", value: "Landing page, partnership page, mobile, presentation, LinkedIn" },
    { label: "Audience", value: "Cybersecurity professionals, companies, partners" },
    { label: "Look", value: "Deep navy, clean white, one bright blue" },
  ],
  nav: [
    { id: "overview", label: "Overview" },
    { id: "landing", label: "Landing page" },
    { id: "partnership", label: "Partnership" },
    { id: "mobile", label: "Mobile" },
    { id: "deck", label: "Presentation" },
    { id: "social", label: "LinkedIn" },
    { id: "system", label: "Visual language" },
  ],
  cta: { label: "Visit cyberr.ai", href: "https://cyberr.ai" },
  overview: [
    "After the neon launch, Cyberr grew up: from a bold startup to the professional network for cybersecurity. I moved the brand to a calmer navy and blue style that feels trustworthy to CISOs, recruiters and institutional partners.",
    "The new style runs through the landing page, the partnership page, the mobile site, the company presentation and LinkedIn, so every touchpoint tells the same story.",
  ],
  points: [
    "Landing page: the professional network for cybersecurity, from the hero to premium features.",
    "Partnership page for institutions and ecosystem partners.",
    "Mobile version of the landing page.",
    "Company presentation: problem, platform, packages.",
    "LinkedIn hiring banners in square and wide formats.",
  ],
  landing: {
    lead: "One page that explains a whole ecosystem.",
    text: "Navy blocks for the big promises, white blocks for the details. Product mockups show the real platform: verified profiles, Trust Score, certifications and skill tree.",
  },
  partner: {
    lead: "A page that speaks to institutions.",
    text: "Partners such as security organisations and tech initiatives get their own cards, followed by ecosystem numbers and a simple partnership form.",
  },
  mobile: {
    lead: "The same calm, in your pocket.",
    text: "The mobile landing keeps the navy hero, big stats and the product preview. I chose the second version, with a larger headline and more air.",
  },
  deck: {
    lead: "A presentation in the new style.",
    text: "Light slides for reading, navy slides for the key messages: the problem, why Cyberr, who we are and three packages.",
  },
  social: {
    lead: "Hiring posts that look like Cyberr.",
    text: "A LinkedIn system for job posts: a navy layout with a light-blue role plate, and a lighter card version for wide posts. Recruiters change the role, the city and the photo. Employees get a profile banner, and the company page gets a set of covers, one per product promise.",
    hiring: "Hiring posts",
    profile: "Employee profile and company page banners",
  },
  system: {
    lead: "Fewer colours, more trust.",
    text: "Deep navy, white and one bright blue. Inter-style grotesque headlines with a blue accent word keep it sharp and readable.",
    type: "Grotesque",
    typeText: "Bold headlines, a blue accent word",
  },
};

const FR: Text = {
  eyebrow: ["Cyberr", "Refonte bleue"],
  title: "Cyberr, une refonte bleue et sereine",
  meta: [
    { label: "Type", value: "Site web et refonte de marque" },
    { label: "Périmètre", value: "Landing page, page partenariats, mobile, présentation, LinkedIn" },
    { label: "Public", value: "Professionnels de la cybersécurité, entreprises, partenaires" },
    { label: "Style", value: "Bleu nuit, blanc, un bleu vif" },
  ],
  nav: [
    { id: "overview", label: "Aperçu" },
    { id: "landing", label: "Landing page" },
    { id: "partnership", label: "Partenariats" },
    { id: "mobile", label: "Mobile" },
    { id: "deck", label: "Présentation" },
    { id: "social", label: "LinkedIn" },
    { id: "system", label: "Langage visuel" },
  ],
  cta: { label: "Visiter cyberr.ai", href: "https://cyberr.ai" },
  overview: [
    "Après le lancement néon, Cyberr a mûri : de startup audacieuse à réseau professionnel de la cybersécurité. J’ai fait évoluer la marque vers un style bleu nuit plus calme, qui inspire confiance aux RSSI, aux recruteurs et aux partenaires institutionnels.",
    "Le nouveau style traverse la landing page, la page partenariats, le site mobile, la présentation et LinkedIn : chaque point de contact raconte la même histoire.",
  ],
  points: [
    "Landing page : le réseau professionnel de la cybersécurité, du hero aux fonctionnalités premium.",
    "Page partenariats pour les institutions et l’écosystème.",
    "Version mobile de la landing page.",
    "Présentation de l’entreprise : problème, plateforme, offres.",
    "Bannières LinkedIn de recrutement, formats carré et large.",
  ],
  landing: {
    lead: "Une page qui explique tout un écosystème.",
    text: "Des blocs bleu nuit pour les grandes promesses, des blocs blancs pour les détails. Les maquettes montrent la vraie plateforme : profils vérifiés, Trust Score, certifications et arbre de compétences.",
  },
  partner: {
    lead: "Une page qui parle aux institutions.",
    text: "Les partenaires, organisations de sécurité et initiatives tech, ont chacun leur carte, suivie des chiffres de l’écosystème et d’un formulaire de partenariat simple.",
  },
  mobile: {
    lead: "Le même calme, dans la poche.",
    text: "La landing mobile garde le hero bleu nuit, les chiffres clés et l’aperçu produit. J’ai retenu la deuxième version, avec un titre plus grand et plus d’air.",
  },
  deck: {
    lead: "Une présentation dans le nouveau style.",
    text: "Des slides claires pour lire, des slides bleu nuit pour les messages clés : le problème, pourquoi Cyberr, qui nous sommes et trois offres.",
  },
  social: {
    lead: "Des offres d’emploi qui ressemblent à Cyberr.",
    text: "Un système LinkedIn pour les offres : une mise en page bleu nuit avec un bandeau bleu clair pour le poste, et une version carte plus claire pour les formats larges. Les recruteurs changent le poste, la ville et la photo. Les collaborateurs ont une bannière de profil, et la page entreprise une série de couvertures, une par promesse produit.",
    hiring: "Offres d’emploi",
    profile: "Bannières profil collaborateur et page entreprise",
  },
  system: {
    lead: "Moins de couleurs, plus de confiance.",
    text: "Bleu nuit, blanc et un bleu vif. Des titres en grotesque avec un mot d’accent en bleu restent nets et lisibles.",
    type: "Grotesque",
    typeText: "Titres forts, un mot d’accent en bleu",
  },
};

const PALETTE = [
  { name: "Navy", hex: NAVY },
  { name: "Cyberr blue", hex: BLUE },
  { name: "Sky", hex: "#5aa9ff" },
  { name: "Ice", hex: "#eef3ff" },
];

function Shot({ src, w, h, alt, className = "" }: { src: string; w: number; h: number; alt: string; className?: string }) {
  return (
    <figure className={`rv-img overflow-hidden rounded-[10px] shadow-[0_30px_60px_-30px_rgba(10,14,60,.45)] md:rounded-[14px] ${className}`}>
      <Image src={src} width={w} height={h} alt={alt} sizes="(min-width: 1024px) 60vw, 100vw" className="rv-img-inner block h-auto w-full" />
    </figure>
  );
}

/** Светлое окно браузера для страниц сайта. */
function Win({ src, h, alt, className = "" }: { src: string; h: number; alt: string; className?: string }) {
  return (
    <figure className={`rv-img overflow-hidden rounded-[12px] border border-[#d9e2fb] bg-white shadow-[0_30px_60px_-30px_rgba(10,14,60,.45)] md:rounded-[16px] ${className}`}>
      <div className="flex h-7 items-center gap-1.5 border-b border-[#e3e9fb] px-3 md:h-9 md:px-4">
        <span className="size-2 rounded-full bg-[#cfd8f3]" />
        <span className="size-2 rounded-full bg-[#cfd8f3]" />
        <span className="size-2 rounded-full bg-[#cfd8f3]" />
        <span className="mx-auto rounded-md bg-[#eef3ff] px-3 py-0.5 text-[10px] text-[#5b6390] md:text-[11px]">cyberr.ai</span>
      </div>
      <Image src={src} width={1440} height={h} alt={alt} sizes="(min-width: 1024px) 60vw, 100vw" className="rv-img-inner block h-auto w-full" />
    </figure>
  );
}

/** Блок сайта без рамки — продолжение окна выше. */
function Block({ src, h, alt }: { src: string; h: number; alt: string }) {
  return (
    <figure className="rv-img overflow-hidden rounded-[10px] shadow-[0_30px_60px_-30px_rgba(10,14,60,.4)] md:rounded-[14px]">
      <Image src={src} width={1440} height={h} alt={alt} sizes="(min-width: 1024px) 60vw, 100vw" className="rv-img-inner block h-auto w-full" />
    </figure>
  );
}

function Label({ children }: { children: ReactNode }) {
  return <div className="mt-12 mb-4 inline-block rounded-full bg-white/12 px-3 py-1 font-mono text-[11px] tracking-[0.06em] text-white/85 uppercase first:mt-0 md:mt-16">{children}</div>;
}

/** Сине-ночная сцена. */
function Stage({ children, className = "", light = false }: { children: ReactNode; className?: string; light?: boolean }) {
  return (
    <div
      className={`relative overflow-hidden rounded-[28px] p-5 max-md:-mx-4 max-md:rounded-none md:p-10 ${className}`}
      style={{
        background: light
          ? "radial-gradient(70% 60% at 100% 0%, rgba(90,169,255,.35), transparent 70%), #eef3ff"
          : `radial-gradient(70% 60% at 85% 100%, rgba(47,111,234,.45), transparent 70%), radial-gradient(50% 40% at 0% 0%, rgba(90,169,255,.18), transparent 70%), ${NAVY}`,
      }}
    >
      {children}
    </div>
  );
}

function Phone({ src, h, alt }: { src: string; h: number; alt: string }) {
  return (
    <div className="rv-img rounded-[44px] bg-[#0b0d2e] p-2.5 shadow-[0_40px_80px_-30px_rgba(10,14,60,.7)] md:rounded-[52px] md:p-3">
      <div className="overflow-hidden rounded-[36px] md:rounded-[42px]">
        <Image src={src} width={804} height={h} alt={alt} sizes="(min-width: 1024px) 22vw, 60vw" className="block h-auto w-full" />
      </div>
    </div>
  );
}

function Hero() {
  return (
    <Stage className="pt-8 md:px-14 md:pt-14">
      <div className="grid items-end gap-5 md:grid-cols-[2.6fr_1fr] md:gap-10">
        <Win src={`${IMG}/land-1.jpg`} h={964} alt="Cyberr landing page hero" className="md:mb-10" />
        <div className="mx-auto hidden w-[86%] translate-y-6 md:block">
          <Phone src={`${IMG}/phone-2.jpg`} h={1792} alt="Cyberr mobile landing" />
        </div>
      </div>
    </Stage>
  );
}

export function BlueCase() {
  const t = useLocale() === "fr" ? FR : EN;
  const s = (id: string) => t.nav.find((n) => n.id === id)!.label;

  return (
    <CaseShell header={t} hero={<Hero />}>
      <Section id="overview" title={s("overview")}>
        <P lead>{t.overview[0]}</P>
        <P>{t.overview[1]}</P>
        <List items={t.points} />
      </Section>

      <Section id="landing" title={s("landing")}>
        <P lead>{t.landing.lead}</P>
        <P>{t.landing.text}</P>
        <Stage className="mt-10">
          <div className="grid gap-4 md:gap-6">
            <Win src={`${IMG}/land-1.jpg`} h={964} alt="Landing: hero" />
            <Block src={`${IMG}/land-2.jpg`} h={1170} alt="Landing: welcome to Cyberr" />
            <Block src={`${IMG}/land-3.jpg`} h={1098} alt="Landing: your cyber identity" />
            <div className="grid gap-4 md:grid-cols-2 md:gap-6">
              <Block src={`${IMG}/land-4.jpg`} h={650} alt="Landing: hire verified talent" />
              <Block src={`${IMG}/land-5.jpg`} h={828} alt="Landing: gamified growth" />
            </div>
            <Block src={`${IMG}/land-6.jpg`} h={796} alt="Landing: your professional home" />
            <Block src={`${IMG}/land-7.jpg`} h={1106} alt="Landing: premium features" />
          </div>
        </Stage>
      </Section>

      <Section id="partnership" title={s("partnership")}>
        <P lead>{t.partner.lead}</P>
        <P>{t.partner.text}</P>
        <Stage light className="mt-10">
          <div className="grid gap-4 md:gap-6">
            <Win src={`${IMG}/part-1.jpg`} h={1482} alt="Partnership: partners" />
            <Block src={`${IMG}/part-2.jpg`} h={306} alt="Partnership: ecosystem numbers" />
            <Block src={`${IMG}/part-4.jpg`} h={762} alt="Partnership: become a partner" />
          </div>
        </Stage>
      </Section>

      <Section id="mobile" title={s("mobile")}>
        <P lead>{t.mobile.lead}</P>
        <P>{t.mobile.text}</P>
        <Stage className="mt-10 flex justify-center py-10 md:py-14">
          <div className="w-[64%] max-w-[320px]">
            <Phone src={`${IMG}/phone-2.jpg`} h={1792} alt="Cyberr mobile landing, version 2" />
          </div>
        </Stage>
      </Section>

      <Section id="deck" title={s("deck")}>
        <P lead>{t.deck.lead}</P>
        <P>{t.deck.text}</P>
        <Stage light className="mt-10">
          <Shot src={`${IMG}/deck-01.jpg`} w={1600} h={900} alt="Presentation cover" />
          <div className="mt-4 grid gap-4 md:mt-6 md:grid-cols-2 md:gap-6">
            {[2, 3, 4, 5, 6, 7, 8].map((n) => (
              <Shot key={n} src={`${IMG}/deck-0${n}.jpg`} w={1600} h={900} alt="Presentation slide" className={n === 8 ? "md:col-span-2 md:mx-auto md:w-1/2" : ""} />
            ))}
          </div>
        </Stage>
      </Section>

      <Section id="social" title={s("social")}>
        <P lead>{t.social.lead}</P>
        <P>{t.social.text}</P>
        <Stage className="mt-10">
          <Label>{t.social.hiring}</Label>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
            {[1, 2, 3, 4, 5, 6, 7].map((n) => (
              <Shot key={n} src={`${IMG}/hire-sq-0${n}.jpg`} w={900} h={900} alt="LinkedIn hiring post" className={n === 7 ? "max-md:hidden" : ""} />
            ))}
            <div className="hidden md:block" />
          </div>
          <div className="mt-3 grid gap-3 md:mt-5 md:grid-cols-2 md:gap-5">
            {[1, 2, 3, 4].map((n) => (
              <Shot key={n} src={`${IMG}/hire-wide-0${n}.jpg`} w={1400} h={788} alt="LinkedIn wide hiring post" />
            ))}
          </div>
          <Label>{t.social.profile}</Label>
          <div className="grid gap-3 md:gap-5">
            <Shot src={`${IMG}/li-profile.jpg`} w={1584} h={524} alt="LinkedIn profile banner for employees" />
            <div className="grid gap-3 md:grid-cols-2 md:gap-5">
              {[1, 2, 3, 4].map((n) => (
                <Shot key={n} src={`${IMG}/li-company-0${n}.jpg`} w={1354} h={321} alt="LinkedIn company page cover" />
              ))}
            </div>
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
          <div className="flex min-h-[180px] items-end rounded-[20px] p-7 text-white" style={{ background: `linear-gradient(120deg, ${NAVY}, ${BLUE})` }}>
            <div className="text-[34px] leading-[1.05] font-bold tracking-[-0.02em] md:text-[44px]">
              The Professional Network
              <br />
              For <span className="text-[#7cb8ff]">Cybersecurity.</span>
            </div>
          </div>
          <div className="rounded-[20px] bg-white p-7 text-[#14164a]">
            <div className="text-[54px] leading-none font-bold">Aa</div>
            <div className="mt-3 text-[20px] font-semibold">{t.system.type}</div>
            <div className="mt-1 text-[14px] text-[#5b6390]">{t.system.typeText}</div>
          </div>
        </div>
      </Section>
    </CaseShell>
  );
}
