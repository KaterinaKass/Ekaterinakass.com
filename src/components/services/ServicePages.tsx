// Страницы для поиска: список услуг, одна услуга, цены. Рендерятся на сервере целиком, без анимаций,
// чтобы поисковики и ИИ-боты (многие не выполняют JavaScript) получали весь текст сразу.
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { content } from "@/content";
import { contentFr } from "@/content.fr";
import type { Locale } from "@/i18n/config";
import { LocaleProvider } from "@/i18n/LocaleProvider";
import { listGraph, pricingGraph, serviceGraph } from "@/lib/schema";
import { AID_URL, PRICE_TEXT, PRICING } from "@/pricing";
import { SERVICES, servicePath, UI, type Faq, type Service } from "@/services";
import { FrameLines, MenuPill } from "@/components/Chrome";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { SmoothScroll } from "@/components/SmoothScroll";
import { QuoteButtons } from "./QuoteButtons";

const WRAP = "mx-auto w-[90%] px-3 md:px-[clamp(24px,3vw,48px)]";
const INNER = "mx-auto max-w-[1320px]";
const H2 = "mb-6 text-[28px] leading-[1.1] font-semibold tracking-[-0.02em] text-ink md:mb-8 md:text-[clamp(32px,3.4vw,48px)]";
const TEXT = "max-w-[62ch] text-[16px] leading-[1.6] text-ink md:text-[18px]";
const LINK = "text-ink underline decoration-accent decoration-2 underline-offset-4 transition-colors hover:text-accent";

const other = (l: Locale): Locale => (l === "fr" ? "en" : "fr");

/** Каркас страницы. alternate — адрес той же страницы на другом языке (переключатель EN / FR ведёт туда). */
function Shell({ locale, alternate, title, h1, lead, crumbs, children }: { locale: Locale; alternate: string; title: string; h1: string; lead: string; crumbs: [string, string?][]; children: ReactNode }) {
  const ui = UI[locale];
  return (
    <LocaleProvider fixed={{ locale, alternate }} titles={{ en: title, fr: title }}>
      <main lang={locale}>
        <SmoothScroll />
        <div id="top" className="bg-cream pt-[104px] pb-20 md:pt-[140px] md:pb-[120px]">
          <div className={WRAP}>
            <div className={INNER}>
              <nav aria-label="Breadcrumb" className="mb-6 text-[14px] text-muted md:mb-8">
                <ol className="flex flex-wrap gap-x-2 gap-y-1">
                  {crumbs.map(([name, href], i) => (
                    <li key={name} className="flex gap-2">
                      {i > 0 && <span aria-hidden>/</span>}
                      {href ? <Link href={href} className="transition-colors hover:text-ink">{name}</Link> : <span aria-current="page">{name}</span>}
                    </li>
                  ))}
                </ol>
              </nav>
              <h1 className="max-w-[16ch] text-[clamp(38px,6.4vw,96px)] leading-[1.02] font-semibold tracking-[-0.03em] text-balance text-ink">{h1}</h1>
              <p className="mt-6 mb-8 max-w-[58ch] text-[18px] leading-[1.5] text-ink md:mt-8 md:mb-10 md:text-[22px]">{lead}</p>
              <QuoteButtons cta={ui.cta} whatsapp={ui.whatsapp} />
              {children}
            </div>
          </div>
        </div>
        <Footer />
        <FrameLines />
        <MenuPill linkBase="/" />
      </main>
    </LocaleProvider>
  );
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-16 border-t border-line pt-8 md:mt-24 md:grid md:grid-cols-[1fr_2fr] md:gap-12 md:pt-10">
      <h2 className={H2}>{title}</h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

function FaqList({ faq }: { faq: Faq[] }) {
  return (
    <div className="flex flex-col gap-8">
      {faq.map((f) => (
        <div key={f.q}>
          <h3 className="mb-2 text-[20px] leading-[1.25] font-semibold tracking-[-0.01em] text-ink md:text-[22px]">{f.q}</h3>
          <p className={TEXT}>{f.a}</p>
        </div>
      ))}
    </div>
  );
}

function ServiceCards({ list, locale, columns }: { list: Service[]; locale: Locale; columns: string }) {
  return (
    <ul className={`grid gap-3 md:gap-4 ${columns}`}>
      {list.map((s) => (
        <li key={s.id}>
          <Link href={servicePath(s, locale)} className="group flex h-full flex-col rounded-2xl border border-accent/40 bg-white p-6 transition-colors duration-300 hover:border-accent hover:bg-accent">
            <h3 className="text-[20px] leading-[1.15] font-semibold tracking-[-0.02em] text-ink transition-colors group-hover:text-white">{s[locale].name}</h3>
            <p className="mt-3 text-[15px] leading-[1.5] text-muted transition-colors group-hover:text-white">{s[locale].lead}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Большая кнопка во всю ширину, ведёт на страницу цен. */
function PriceButton({ locale, className }: { locale: Locale; className: string }) {
  const ui = UI[locale];
  return (
    <Link href={ui.pricingPath} className={`${className} flex min-h-[76px] w-full items-center justify-between gap-6 rounded-full border border-ink px-7 py-5 text-[20px] leading-[1.15] font-semibold tracking-[-0.01em] text-ink transition-colors duration-300 hover:bg-ink hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent md:min-h-[104px] md:px-12 md:text-[28px]`}>
      {ui.priceLink}
      <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-6 shrink-0 md:size-8"><path d="M4 12h16M13 5l7 7-7 7" /></svg>
    </Link>
  );
}

export function ServicePage({ service, locale }: { service: Service; locale: Locale }) {
  const ui = UI[locale];
  const t = service[locale];
  const work = (locale === "fr" ? contentFr : content).work.items.filter((w) => service.cases.includes(w.href));
  return (
    <Shell locale={locale} alternate={servicePath(service, other(locale))} title={t.title} h1={t.h1} lead={t.lead} crumbs={[[ui.home, ui.homePath], [ui.services, ui.servicesPath], [t.name]]}>
      <JsonLd data={serviceGraph(service, locale)} />
      <Block title={ui.get}>
        <ul className="grid gap-x-8 sm:grid-cols-2">
          {t.get.map((g) => (
            <li key={g} className="border-b border-line/60 py-4 text-[16px] leading-[1.4] font-medium text-ink md:text-[18px]">{g}</li>
          ))}
        </ul>
        <div className="mt-8 flex flex-col gap-4">
          {t.about.map((p) => <p key={p} className={TEXT}>{p}</p>)}
        </div>
      </Block>
      <Block title={ui.work}>
        <ul className={`grid gap-6 sm:grid-cols-2 ${work.length === 3 ? "lg:grid-cols-3" : ""}`}>
          {work.map((w) => (
            <li key={w.href}>
              <Link href={w.href} className="group block">
                <span className="relative block aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-white">
                  {w.cover && <Image src={w.cover} alt="" fill sizes="(min-width: 768px) 30vw, 90vw" className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]" />}
                </span>
                <h3 className="mt-4 text-[18px] leading-[1.2] font-semibold text-ink">{w.name}</h3>
                <p className="mt-1 text-[15px] leading-[1.45] text-muted">{w.resultNote}</p>
              </Link>
            </li>
          ))}
        </ul>
      </Block>
      <Block title={ui.how}>
        <ol className="grid gap-6 sm:grid-cols-2">
          {ui.steps.map(([name, text], i) => (
            <li key={name}>
              <h3 className="mb-2 text-[20px] font-semibold text-ink"><span className="mr-2 text-accent">{i + 1}</span>{name}</h3>
              <p className="text-[16px] leading-[1.55] text-ink">{text}</p>
            </li>
          ))}
        </ol>
      </Block>
      <Block title={ui.price}>
        <p className="mb-4 max-w-[34ch] text-[20px] leading-[1.3] font-semibold tracking-[-0.01em] text-ink md:text-[24px]">{PRICE_TEXT[locale][service.id]}</p>
        <p className={TEXT}>{t.price} {ui.vat}</p>
        <PriceButton locale={locale} className="mt-8" />
      </Block>
      <Block title={ui.faq}><FaqList faq={t.faq} /></Block>
      <Block title={ui.other}>
        <ul className="flex flex-wrap gap-x-6 gap-y-4 text-[16px] md:text-[18px]">
          {SERVICES.filter((s) => s.id !== service.id).map((s) => (
            <li key={s.id}><Link href={servicePath(s, locale)} className={LINK}>{s[locale].name}</Link></li>
          ))}
        </ul>
      </Block>
    </Shell>
  );
}

export function ServicesIndex({ locale }: { locale: Locale }) {
  const ui = UI[locale];
  return (
    <Shell locale={locale} alternate={UI[other(locale)].servicesPath} title={ui.index.title} h1={ui.index.h1} lead={ui.index.lead} crumbs={[[ui.home, ui.homePath], [ui.services]]}>
      <JsonLd data={listGraph(locale)} />
      <div className="mt-16 md:mt-24">
        <h2 className="sr-only">{ui.services}</h2>
        <ServiceCards list={SERVICES} locale={locale} columns="sm:grid-cols-2" />
      </div>
      <PriceButton locale={locale} className="mt-10 md:mt-14" />
    </Shell>
  );
}

export function PricingPage({ locale }: { locale: Locale }) {
  const ui = UI[locale];
  const p = PRICING[locale];
  return (
    <Shell locale={locale} alternate={UI[other(locale)].pricingPath} title={p.title} h1={p.h1} lead={p.lead} crumbs={[[ui.home, ui.homePath], [ui.pricing]]}>
      <JsonLd data={pricingGraph(locale, p.faq)} />
      <section className="mt-16 border-t border-line pt-8 md:mt-24 md:pt-10">
        <h2 className={H2}>{p.tableTitle}</h2>
        {/* на телефоне строки таблицы складываются в карточки, подпись столбца берётся из data-label */}
        <table className="w-full text-left text-[16px] leading-[1.45] text-ink md:text-[18px]">
          <thead className="hidden md:table-header-group">
            <tr>{p.head.map((h) => <th key={h} scope="col" className="border-b border-ink py-4 pr-8 text-[15px] font-medium text-muted">{h}</th>)}</tr>
          </thead>
          <tbody>
            {p.rows.map(([id, name, grows]) => (
              <tr key={name} className="block border-b border-line py-5 md:table-row md:py-0">
                <th scope="row" className="block pb-2 text-[20px] font-semibold md:table-cell md:w-[26%] md:py-5 md:pr-8 md:text-[18px]">{name}</th>
                {[PRICE_TEXT[locale][id], grows].map((cell, i) => (
                  <td key={i} data-label={p.head[i + 1]} className={`${i ? "" : "font-medium md:w-[42%]"} block py-1 before:block before:text-[14px] before:text-muted before:content-[attr(data-label)] md:table-cell md:py-5 md:pr-8 md:before:content-none`}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-6 max-w-[62ch] text-[15px] leading-[1.55] text-muted">{p.note}</p>
      </section>
      <Block title={p.aidTitle}>
        <div className="flex flex-col gap-4">{p.aid.map((a) => <p key={a} className={TEXT}>{a}</p>)}</div>
        <p className="mt-5 text-[16px] md:text-[18px]"><a href={AID_URL[locale]} target="_blank" rel="noopener noreferrer" className={LINK}>{p.aidLink}</a></p>
      </Block>
      <Block title={p.saveTitle}>
        <ul>{p.save.map((s) => <li key={s} className="border-b border-line/60 py-4 text-[16px] leading-[1.45] text-ink md:text-[18px]">{s}</li>)}</ul>
      </Block>
      <Block title={p.faqTitle}><FaqList faq={p.faq} /></Block>
      <section className="mt-16 border-t border-line pt-8 md:mt-24 md:pt-10">
        <h2 className={H2}>{ui.services}</h2>
        <ServiceCards list={SERVICES} locale={locale} columns="sm:grid-cols-2 lg:grid-cols-3" />
      </section>
    </Shell>
  );
}
