"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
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
  heroVideo?: string; // зацикленное видео первого экрана; desktop[0] — его заставка
  mobile: string[]; // 390 × 844; с полосой статуса — 390 × 794
  mobileBar?: string[]; // цвет полосы статуса для каждого экрана телефона (#rrggbb)
  video?: { src: string; poster: string };
  en: SiteText;
  fr: SiteText;
};

/** Видео поверх скриншота, как гифка: без звука и кнопок, по кругу, играет только пока на экране. При reduced motion остаётся скриншот. */
function LoopVideo({ src }: { src: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current!;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    v.muted = true; // React не ставит muted атрибутом, а без него автозапуск блокируется
    const show = () => (v.style.opacity = "1");
    v.addEventListener("playing", show, { once: true });
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()));
    io.observe(v);
    return () => {
      io.disconnect();
      v.removeEventListener("playing", show);
    };
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      muted
      loop
      playsInline
      preload="metadata"
      aria-hidden
      tabIndex={-1}
      className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-0 transition-[opacity,transform] duration-700 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-[1.015]"
    />
  );
}

/** Окно браузера со скриншотом: точки, адрес сайта. Клик открывает сайт. */
function Browser({ src, alt, host, href, video, priority = false }: { src: string; alt: string; host: string; href: string; video?: string; priority?: boolean }) {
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
      <div className="rv-img-inner relative overflow-hidden">
        <Image
          src={src}
          alt={alt}
          width={1440}
          height={900}
          priority={priority}
          sizes="(min-width: 1024px) 70vw, 100vw"
          className="block h-auto w-full transition-transform duration-700 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-[1.015]"
        />
        {video && <LoopVideo src={video} />}
      </div>
    </a>
  );
}

/**
 * Видео кейса: само играет, пока оно на экране (без звука — иначе браузеры автозапуск блокируют),
 * и ставится на паузу за экраном. Панель управления остаётся: можно перемотать, включить звук, остановить.
 * Если зритель сам нажал паузу, видео больше не запускается само. При reduced motion автозапуска нет.
 */
function AutoVideo({ src, poster }: { src: string; poster: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current!;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    v.muted = true;
    let visible = false;
    let stopped = false; // пауза нажата зрителем
    const onPause = () => {
      // во время перемотки и при уходе за экран браузер тоже шлёт pause
      if (visible && !v.seeking && !v.ended) stopped = true;
    };
    const onPlay = () => {
      stopped = false;
    };
    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        if (!visible) v.pause();
        else if (!stopped) v.play().catch(() => {});
      },
      { threshold: 0.35 },
    );
    v.addEventListener("pause", onPause);
    v.addEventListener("play", onPlay);
    io.observe(v);
    return () => {
      io.disconnect();
      v.removeEventListener("pause", onPause);
      v.removeEventListener("play", onPlay);
    };
  }, []);

  return <video ref={ref} src={src} poster={poster} controls muted loop playsInline preload="metadata" className="rv-img-inner block aspect-video h-auto w-full" />;
}

export function SiteCase({ data }: { data: SiteData }) {
  const t = useLocale() === "fr" ? data.fr : data.en;
  const s = (id: string) => t.nav.find((n) => n.id === id)!.label;
  const [first, ...rest] = data.desktop;

  return (
    <CaseShell header={t} hero={<Browser src={first} alt={t.title} host={data.host} href={t.cta.href} video={data.heroVideo} priority />}>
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
            <AutoVideo src={data.video.src} poster={data.video.poster} />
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
            <Phone key={src} src={src} alt={`${t.title} — mobile ${i + 1}`} bar={data.mobileBar?.[i]} />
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
