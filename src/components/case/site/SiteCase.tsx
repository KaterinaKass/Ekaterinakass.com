"use client";

import Image from "next/image";
import { Card, List, P, Section } from "../CaseUI";
import { CaseShell, VisitButton, type CaseHeader } from "../CaseShell";
import { Phone } from "../revolut/Phone";
import { useLocale } from "@/i18n/LocaleProvider";

/*
 * Кейс «живой сайт»: кнопка на сайт в шапке, окно браузера с первым экраном,
 * описание, (видео), экраны десктопа и телефона, чем сделано, и снова кнопка на сайт.
 * Данные и тексты — в sites.ts.
 */

export type SiteText = CaseHeader & {
  cta: { label: string; href: string };
  overview: [string, string];
  points: string[];
  video?: { title: string; text: string };
  desktop: { title: string; text: string };
  mobile: { title: string; text: string };
  built: { title: string; items: { label: string; text: string }[] };
  outro: { title: string; text: string };
};

export type SiteData = {
  host: string;
  desktop: string[]; // 1440 × 900
  mobile: string[]; // 390 × 844
  video?: { src: string; poster: string };
  en: SiteText;
  fr: SiteText;
};

/** Окно браузера со скриншотом: точки, адрес сайта. Клик открывает сайт. */
function Browser({ src, alt, host, href, priority = false }: { src: string; alt: string; host: string; href: string; priority?: boolean }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="rv-img group block overflow-hidden rounded-[14px] border border-black/10 bg-white shadow-[0_30px_60px_-30px_rgba(0,0,0,.35)] md:rounded-[18px]"
    >
      <div className="flex h-8 items-center gap-2 border-b border-black/8 bg-[#f3f1ef] px-3 md:h-10 md:px-4">
        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 rounded-full bg-[#28c840]" />
        <span className="mx-auto max-w-[60%] truncate rounded-md bg-white px-3 py-0.5 text-[11px] text-ink/60 md:text-[12px]">{host}</span>
      </div>
      <div className="rv-img-inner overflow-hidden">
        <Image
          src={src}
          alt={alt}
          width={1440}
          height={900}
          priority={priority}
          sizes="(min-width: 1024px) 70vw, 100vw"
          className="block h-auto w-full transition-transform duration-700 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-[1.015]"
        />
      </div>
    </a>
  );
}

export function SiteCase({ data }: { data: SiteData }) {
  const t = useLocale() === "fr" ? data.fr : data.en;
  const s = (id: string) => t.nav.find((n) => n.id === id)!.label;
  const [first, ...rest] = data.desktop;

  return (
    <CaseShell header={t} hero={<Browser src={first} alt={t.title} host={data.host} href={t.cta.href} priority />}>
      <Section id="overview" title={s("overview")}>
        <P lead>{t.overview[0]}</P>
        <P>{t.overview[1]}</P>
        <List items={t.points} />
      </Section>

      {data.video && t.video && (
        <Section id="video" title={s("video")}>
          <P lead>{t.video.title}</P>
          <P>{t.video.text}</P>
          <figure className="rv-img mt-10 overflow-hidden bg-black max-md:-mx-4 md:rounded-[24px]">
            <video
              src={data.video.src}
              poster={data.video.poster}
              controls
              playsInline
              preload="metadata"
              className="rv-img-inner block aspect-video h-auto w-full"
            />
          </figure>
        </Section>
      )}

      <Section id="desktop" title={s("desktop")}>
        <P>{t.desktop.text}</P>
        <div className="mt-10 grid gap-5 md:grid-cols-2 md:gap-6">
          {rest.map((src, i) => (
            <div key={src} className={i === 0 ? "md:col-span-2" : ""}>
              <Browser src={src} alt={`${t.title} — ${i + 2}`} host={data.host} href={t.cta.href} />
            </div>
          ))}
        </div>
      </Section>

      <Section id="mobile" title={s("mobile")}>
        <P>{t.mobile.text}</P>
        <div className="rv mt-10 grid grid-cols-3 gap-3 rounded-[28px] bg-[#ebe4de] p-4 max-md:-mx-4 max-md:rounded-none sm:gap-6 md:p-10">
          {data.mobile.map((src, i) => (
            <Phone key={src} src={src} alt={`${t.title} — mobile ${i + 1}`} />
          ))}
        </div>
      </Section>

      <Section id="built" title={s("built")}>
        <P lead>{t.built.title}</P>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {t.built.items.map((it) => (
            <Card key={it.label} label={it.label}>
              {it.text}
            </Card>
          ))}
        </div>
      </Section>

      <section className="case-section pt-20 md:pt-28">
        <div className="rv flex flex-col items-start gap-6 rounded-[28px] bg-ink p-8 text-cream md:flex-row md:items-center md:justify-between md:p-12">
          <div>
            <h2 className="font-display text-[28px] leading-[1.05] uppercase md:text-[40px]">{t.outro.title}</h2>
            <p className="mt-3 max-w-[460px] text-[16px] leading-[1.5] text-cream/70 md:text-[17px]">{t.outro.text}</p>
          </div>
          <VisitButton {...t.cta} className="shrink-0 bg-cream! text-ink! hover:bg-accent! hover:text-cream!" />
        </div>
      </section>
    </CaseShell>
  );
}
