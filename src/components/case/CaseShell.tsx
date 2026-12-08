"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { BackLink, Label, Words } from "./CaseUI";
import { useCaseReveal } from "./useCaseReveal";
import { useContent, useLocale } from "@/i18n/LocaleProvider";

export type CaseHeader = {
  eyebrow: [string, string];
  title: string;
  meta: { label: string; value: string }[];
  nav: { id: string; label: string }[];
  /** Кнопка перехода на живой сайт под заголовком. */
  cta?: { label: string; href: string };
};

/**
 * Общая рамка одностраничного кейса (Fintech, Revolut): шапка с заголовком и карточками фактов,
 * большая обложка, ниже — боковое меню разделов и контент. Разделы — <Section id=…> из CaseUI.
 */
/** Чёрная кнопка «Visit site ↗»: открывает живой сайт в новой вкладке. */
export function VisitButton({ label, href, className = "" }: { label: string; href: string; className?: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex h-14 items-center gap-3 rounded-full bg-ink pr-2 pl-7 text-[16px] text-cream transition-colors hover:bg-accent md:text-[17px] ${className}`}
    >
      {label}
      <span className="grid size-10 place-items-center rounded-full bg-cream text-ink transition-transform duration-300 group-hover:rotate-45">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
          <path d="M3 11 11 3m0 0H4.5M11 3v6.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </a>
  );
}

export function CaseShell({ header, hero, children }: { header: CaseHeader; hero: ReactNode; children: ReactNode }) {
  const locale = useLocale();
  const ui = useContent().caseStudy;
  const [active, setActive] = useState(header.nav[0]?.id ?? "");
  const headerRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useCaseReveal(headerRef, locale);
  useCaseReveal(contentRef, locale);

  // заголовок скрыт до загрузки JS (js-intro), чтобы не мигал перед анимацией
  useLayoutEffect(() => {
    gsap.set(headerRef.current!.querySelector(".js-intro"), { visibility: "visible" });
  }, []);

  // подсветка текущего раздела в боковом меню
  useLayoutEffect(() => {
    const triggers = gsap.utils.toArray<HTMLElement>("[data-spy]", contentRef.current).map((el) =>
      ScrollTrigger.create({
        trigger: el,
        start: "top 45%",
        end: "bottom 45%",
        onToggle: (self) => self.isActive && setActive(el.dataset.spy!),
      }),
    );
    return () => triggers.forEach((tr) => tr.kill());
  }, [locale]);

  return (
    <article className="relative z-10 bg-cream">
      <header ref={headerRef} className="relative overflow-hidden">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />

        <div className="js-intro relative">
          <div className="absolute top-6 left-[calc(5%+16px)] lg:top-8 lg:left-[calc(5%+24px)]">
            <BackLink href="/work">{ui.backToWork}</BackLink>
          </div>

          <div className="mx-[5%] grid gap-12 px-4 pt-32 md:px-[clamp(24px,3.5vw,56px)] lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-[clamp(40px,5vw,96px)] lg:pt-44">
            <div>
              <p className="rv mb-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] font-medium tracking-[0.1em] text-accent uppercase md:text-[14px]">
                <span>{header.eyebrow[0]}</span>
                <span aria-hidden className="size-1 rounded-full bg-accent" />
                <span>{header.eyebrow[1]}</span>
              </p>
              <h1 className="rv-words font-display text-[clamp(32px,4.4vw,76px)] leading-[0.98] text-ink uppercase">
                <Words text={header.title} />
              </h1>
              {header.cta && <VisitButton {...header.cta} className="rv mt-8 md:mt-10" />}
            </div>

            <dl className="grid grid-cols-1 gap-3 self-start sm:grid-cols-2 md:gap-4">
              {header.meta.map((m) => (
                <div key={m.label} className="rv rounded-[20px] border border-line/70 bg-white/45 p-5 md:p-6">
                  <dt className="mb-3 text-[12px] font-medium tracking-[0.08em] text-muted uppercase md:text-[13px]">{m.label}</dt>
                  <dd className="text-[15px] leading-[1.45] text-ink md:text-[16px]">{m.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mx-[5%] mt-10 lg:mt-14">{hero}</div>
        </div>
      </header>

      <div className="relative mx-[5%] px-4 pt-20 pb-28 md:px-[clamp(24px,3.5vw,56px)] md:pt-28 md:pb-40">
        <div className="lg:grid lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-[clamp(40px,6vw,120px)]">
          <aside className="hidden lg:block">
            <div className="sticky top-32">
              <Label className="mb-4">{ui.onThisPage}</Label>
              <nav className="flex flex-col border-l border-line">
                {header.nav.map((it) => (
                  <a
                    key={it.id}
                    href={`#${it.id}`}
                    className={`relative -ml-px border-l py-[7px] pl-4 text-[15px] transition-colors duration-300 ${
                      active === it.id ? "border-ink text-ink" : "border-transparent text-muted hover:text-ink"
                    }`}
                  >
                    {it.label}
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          <div ref={contentRef} className="max-w-[960px] min-w-0">
            {children}
          </div>
        </div>
      </div>
    </article>
  );
}
