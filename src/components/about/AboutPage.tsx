"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from "react";
import { content } from "@/content";
import { useContent, useLocale } from "@/i18n/LocaleProvider";
import type { Locale } from "@/i18n/config";
import { SERVICES, servicePath } from "@/services";
import { gsap, MOTION_OK, useGsap } from "@/lib/gsap";
import { packRows } from "@/lib/packRows";
import { SplitChars } from "@/components/SplitChars";
import { ContactFormBody } from "@/components/ContactForm";
import { useMarquee, type MarqueePaint } from "@/lib/useMarquee";
import { DotIconField, LineIcon, Odometer, TONES } from "@/components/ProcessSection";

const { about: copy } = content;

// Числа из reference/sarottofabio-about/MECHANIC.md
const MOTION = {
  tilt: {
    perspective: 900,     // px
    rotateY: 5,           // град. на краю фото по горизонтали
    rotateX: 4,           // град. на краю фото по вертикали
    back: "transform 0.6s cubic-bezier(.4,0,.2,1)", // возврат, когда курсор ушёл
  },
  odometer: {
    delay: 150,           // мс, первый счётчик
    step: 180,            // мс между счётчиками
    margin: "-15% 0px",   // порог появления
  },
  // лента фактов: у оригинала 2 копии списка за 35 с; у нас 4 копии (чтобы хватало на широких экранах),
  // поэтому 70 с — та же скорость
  marquee: 70,
} as const;

// контейнер страницы — как у блоков на главной (между вертикальными линиями)
const WRAP = "mx-auto w-[90%] px-3 md:px-[clamp(24px,3vw,48px)]";
const INNER = "mx-auto max-w-[1320px]";

/* ---------- иконки навыков: линейные, как остальные иконки сайта ---------- */

const ICONS: Record<(typeof copy.skills)[number]["icon"], ReactNode> = {
  ux: (
    <>
      <path d="M5.5 4h13a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z" />
      <path d="M3.5 9h17" />
      <path d="M9 9v11" />
    </>
  ),
  visual: (
    <>
      <path d="M12 3.5a8.5 8.5 0 1 0 0 17c1.1 0 1.8-.8 1.8-1.8 0-.5-.2-.9-.5-1.2-.3-.3-.5-.7-.5-1.2 0-1 .8-1.8 1.8-1.8h2.1a3.8 3.8 0 0 0 3.8-3.8c0-4-3.8-7.2-8.5-7.2Z" />
      <circle cx="7.5" cy="11.5" r="1.2" />
      <circle cx="9.8" cy="7.6" r="1.2" />
      <circle cx="14.4" cy="7.4" r="1.2" />
    </>
  ),
  research: <path d="M12 19.5s-7.5-4.3-7.5-9.7A4.3 4.3 0 0 1 12 7.1a4.3 4.3 0 0 1 7.5 2.7c0 5.4-7.5 9.7-7.5 9.7Z" />,
  team: (
    <>
      <circle cx="9" cy="8.5" r="3" />
      <path d="M3.5 19.5c.7-3 3-4.8 5.5-4.8s4.8 1.8 5.5 4.8" />
      <circle cx="16.5" cy="9.5" r="2.4" />
      <path d="M15.6 14.8c2.4-.3 4.3 1.3 4.9 4.2" />
    </>
  ),
  analytics: (
    <>
      <path d="M3.5 20.5h17" />
      <path d="M7 17v-4" />
      <path d="M11 17V8" />
      <path d="M15 17v-6" />
      <path d="M19 17V5" />
    </>
  ),
};

/* ---------- первый экран: заголовок, текст и фото с наклоном за курсором ---------- */

function TiltPhoto() {
  const copy = useContent().about;
  const card = useRef<HTMLDivElement>(null);
  const T = MOTION.tilt;

  const move = (e: MouseEvent<HTMLDivElement>) => {
    const el = card.current;
    if (!el || !window.matchMedia(MOTION_OK).matches) return;
    const r = el.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width - 0.5) * 2;
    const y = ((e.clientY - r.top) / r.height - 0.5) * 2;
    el.style.transition = "";
    el.style.transform = `perspective(${T.perspective}px) rotateY(${T.rotateY * x}deg) rotateX(${-T.rotateX * y}deg)`;
  };
  const leave = () => {
    const el = card.current;
    if (!el) return;
    el.style.transition = T.back;
    el.style.transform = `perspective(${T.perspective}px) rotateY(0deg) rotateX(0deg)`;
  };

  return (
    <div
      ref={card}
      onMouseMove={move}
      onMouseLeave={leave}
      className="about-photo bg-dots relative aspect-[3/4] w-full overflow-hidden rounded-2xl will-change-transform"
      style={{ transformStyle: "preserve-3d" }}
    >
      <Image
        src={copy.photo}
        alt={copy.photoAlt}
        fill
        priority
        sizes="(max-width: 768px) 90vw, 480px"
        className="object-cover object-top select-none"
        draggable={false}
      />
    </div>
  );
}

function Hero() {
  const copy = useContent().about;
  const root = useRef<HTMLElement>(null);

  useGsap(root, ({ q }) => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      gsap
        .timeline({ delay: 0.2 })
        .from(q(".about-title-char"), { yPercent: 115, stagger: 0.025, duration: 0.9, ease: "power4.out" })
        .from(q(".about-intro"), { y: 24, opacity: 0, stagger: 0.1, duration: 0.8, ease: "power3.out" }, 0.3)
        .from(q(".about-photo-wrap"), { y: 40, opacity: 0, duration: 1, ease: "power3.out" }, 0.15);
    });
  });

  return (
    <section ref={root} id="top" className="relative pt-[120px] pb-10 md:pt-[140px] md:pb-[100px]">
      <div className={WRAP}>
        <div className={`${INNER} grid grid-cols-1 items-end gap-10 md:grid-cols-[1.3fr_1fr] md:gap-16`}>
          <div className="flex flex-col justify-end">
            <h1 className="mb-7 text-[9.8vw] leading-[1.04] font-normal tracking-[-0.03em] text-ink md:text-[clamp(42px,5.8vw,84px)]">
              <span className="block font-semibold">
                <SplitChars text={copy.title[0]} charClass="about-title-char" />
              </span>
              <span className="block">
                <SplitChars text={copy.title[1]} charClass="about-title-char" />
              </span>
            </h1>
            <div className="flex max-w-[56ch] flex-col gap-4">
              {copy.intro.map((p) => (
                <p key={p.slice(0, 24)} className="about-intro text-[16px] leading-[1.6] text-muted md:text-[17px]">
                  {p}
                </p>
              ))}
            </div>
          </div>
          <div className="about-photo-wrap w-full max-w-[480px] md:justify-self-end">
            <TiltPhoto />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- цифры-одометры (пока скрыты: вместо них блок «Услуги») ---------- */

// eslint-disable-next-line @typescript-eslint/no-unused-vars -- вернуть в AboutPage, когда блок с цифрами снова понадобится
function Stats() {
  const copy = useContent().about;
  const root = useRef<HTMLElement>(null);
  const [started, setStarted] = useState(false);
  const [still, setStill] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- настройка «меньше движения» известна только в браузере
    if (!window.matchMedia(MOTION_OK).matches) return setStill(true);
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setStarted(true);
        io.disconnect();
      },
      { rootMargin: MOTION.odometer.margin },
    );
    io.observe(root.current!);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={root}>
      <div className={WRAP}>
        <div className={`${INNER} grid grid-cols-1 gap-8 border-t border-line py-10 sm:grid-cols-3 sm:gap-4 md:gap-10 md:py-20`}>
          {copy.stats.map((s, i) => (
            <div key={s.value}>
              <div className="text-[clamp(46px,13vw,96px)] leading-[0.88] font-semibold tracking-[-0.03em] text-accent">
                <Odometer value={s.value} started={started} still={still} delay={MOTION.odometer.delay + MOTION.odometer.step * i} />
              </div>
              <p className="mt-3 text-[14px] text-muted md:text-[16px] md:leading-[1.4]">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- услуги: плашки-теги ---------- */

const SERVICE_ICONS: Record<(typeof copy.services)[number]["icon"], ReactNode> = {
  // лампочка
  product: (
    <>
      <path d="M9 18h6M10 21h4" />
      <path d="M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2V16h5.2v-.2c0-.8.4-1.5 1-2A6 6 0 0 0 12 3Z" />
    </>
  ),
  // макет экрана
  uxui: (
    <>
      <rect x="3.5" y="4.5" width="17" height="15" rx="2" />
      <path d="M3.5 9h17M9 9v10.5" />
    </>
  ),
  // лупа
  research: (
    <>
      <circle cx="10.5" cy="10.5" r="6" />
      <path d="m15 15 5 5" />
    </>
  ),
  // галочка в кружке
  testing: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="m8.5 12.2 2.4 2.4 4.6-4.8" />
    </>
  ),
  // курсор
  interaction: <path d="m5 4 13.5 6-5.8 1.9L10.8 18 5 4Z" />,
  // связанные узлы
  prototyping: (
    <>
      <rect x="3.5" y="4" width="6" height="5" rx="1.2" />
      <rect x="14.5" y="15" width="6" height="5" rx="1.2" />
      <path d="M9.5 6.5h3.5a2 2 0 0 1 2 2V15" />
    </>
  ),
  // сетка компонентов
  systems: (
    <>
      <rect x="4" y="4" width="6.5" height="6.5" rx="1.5" />
      <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5" />
      <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5" />
      <circle cx="16.75" cy="16.75" r="3.25" />
    </>
  ),
  // телефон
  mobile: (
    <>
      <rect x="7" y="3" width="10" height="18" rx="2.2" />
      <path d="M11 18h2" />
    </>
  ),
  // глобус
  web: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.5 12h17M12 3.5c2.3 2.4 3.4 5.2 3.4 8.5s-1.1 6.1-3.4 8.5c-2.3-2.4-3.4-5.2-3.4-8.5s1.1-6.1 3.4-8.5Z" />
    </>
  ),
  // глаз
  visual: (
    <>
      <path d="M2.8 12S6 5.8 12 5.8 21.2 12 21.2 12 18 18.2 12 18.2 2.8 12 2.8 12Z" />
      <circle cx="12" cy="12" r="2.8" />
    </>
  ),
  // звезда
  brand: <path d="m12 3.8 2.5 5.2 5.6.7-4.1 3.9 1 5.6-5-2.7-5 2.7 1-5.6-4.1-3.9 5.6-.7L12 3.8Z" />,
  // рупор
  ad: (
    <>
      <path d="M4 10v4a1 1 0 0 0 1 1h2.5l7.5 4.5v-15L7.5 9H5a1 1 0 0 0-1 1Z" />
      <path d="M18.5 9.5a3.5 3.5 0 0 1 0 5" />
    </>
  ),
  // движение
  animation: (
    <>
      <circle cx="15" cy="12" r="5" />
      <path d="M3.5 9h4M2.5 12h5M3.5 15h4" />
    </>
  ),
  // куб
  "3d": (
    <>
      <path d="M12 3.5 19.5 7.7v8.6L12 20.5l-7.5-4.2V7.7L12 3.5Z" />
      <path d="M4.5 7.7 12 12l7.5-4.3M12 12v8.5" />
    </>
  ),
  // перо (иллюстрация)
  illustration: (
    <>
      <path d="M12 3.5 18 10l-2.5 7.5h-7L6 10l6-6.5Z" />
      <path d="M12 3.5V12M8.5 20.5h7" />
      <circle cx="12" cy="13" r="1.2" />
    </>
  ),
  // буква T (типографика)
  typography: <path d="M5 6.5V4.5h14v2M12 4.5v15M9 19.5h6" />,
  // слайд на стойке (презентации)
  presentation: (
    <>
      <rect x="3.5" y="4" width="17" height="11" rx="1.5" />
      <path d="M12 15v3.5M8.5 20.5 12 18.5l3.5 2M8 11.5l2.5-2.5 2 2 3.5-3.5" />
    </>
  ),
};

// при каждом наведении — свой наклон: 1–2° влево или вправо (читается в hover:rotate-(--tilt))
function tiltChip(e: MouseEvent<HTMLElement>) {
  const deg = (1 + Math.random()) * (Math.random() < 0.5 ? -1 : 1);
  e.currentTarget.style.setProperty("--tilt", `${deg.toFixed(2)}deg`);
}

// чип → страница услуги (src/services.ts)
const CHIP_SERVICE: Record<string, string> = {
  product: "product-design", uxui: "ux-ui-design", interaction: "ux-ui-design", prototyping: "ux-ui-design", research: "ux-research", testing: "ux-research",
  systems: "design-systems", mobile: "mobile-app-design", web: "web-design", brand: "branding", animation: "motion-3d-design", "3d": "motion-3d-design",
};
const serviceHref = (icon: string, locale: Locale) => servicePath(SERVICES.find((s) => s.id === (CHIP_SERVICE[icon] ?? "graphic-design"))!, locale);

function Services() {
  const locale = useLocale();
  const copy = useContent().about;
  const root = useRef<HTMLElement>(null);
  const servicesList = useRef<HTMLUListElement>(null);

  // порядок чипов (CSS order) подбирается под ширину, чтобы строки заполнялись без пустот справа (и на десктопе)
  useEffect(() => {
    const ul = servicesList.current;
    if (!ul) return;
    const pack = () => {
      const lis = [...ul.children] as HTMLElement[];
      // ширины меряем без растяжения (на десктопе чипы растягиваются до края строки: md:grow)
      lis.forEach((li) => (li.style.flexGrow = "0"));
      const widths = lis.map((li) => li.offsetWidth);
      lis.forEach((li) => (li.style.flexGrow = ""));
      const order = packRows(widths, ul.clientWidth, parseFloat(getComputedStyle(ul).columnGap) || 0);
      order.forEach((idx, pos) => (lis[idx].style.order = String(pos)));
    };
    const ro = new ResizeObserver(pack);
    ro.observe(ul);
    document.fonts?.ready.then(pack);
    return () => ro.disconnect();
  }, []);

  useGsap(root, ({ q }) => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      gsap
        .timeline({ scrollTrigger: { trigger: root.current, start: "top 80%" } })
        .from(q(".services-char"), { yPercent: 115, stagger: 0.025, duration: 0.9, ease: "power4.out" })
        .from(q(".service-tag"), { y: 20, opacity: 0, stagger: 0.035, duration: 0.6, ease: "power3.out" }, 0.2);
    });
  });

  return (
    <section ref={root}>
      <div className={WRAP}>
        <div className={`${INNER} grid grid-cols-1 gap-8 border-t border-line py-10 md:grid-cols-[1fr_1.6fr] md:gap-16 md:py-20`}>
          <h2 className="text-[9.8vw] leading-[1.08] font-normal text-ink md:text-[clamp(32px,4vw,56px)] md:leading-[1.14]">
            <span className="block font-semibold">
              <SplitChars text={copy.servicesTitle[0]} charClass="services-char" />
            </span>
            <span className="block">
              <SplitChars text={copy.servicesTitle[1]} charClass="services-char" />
            </span>
          </h2>
          {/* на телефоне порядок чипов подбирается так, чтобы строки заполнялись плотно, без пустот справа (packRows).
              Чипы без обводки (чтобы не путались с контурными кнопками): заливка в тон плитки, иконка; при наведении — чёрная рамка в 2px от плашки, подъём и случайный наклон */}
          <ul ref={servicesList} className="flex flex-wrap content-start gap-x-3 gap-y-4 md:gap-2.5">
            {copy.services.map((s, i) => (
              // на телефоне чипы парят (chip-float в globals.css): у каждого своя длительность, задержка и крен
              // (анимация на внутреннем span: у li свой сдвиг от GSAP при появлении, он бы перебился)
              <li key={s.label} className="service-tag md:grow">
                <a
                  href={serviceHref(s.icon, locale)}
                  onMouseEnter={tiltChip}
                  style={{ "--float-dur": `${3.6 + ((i * 7) % 5) * 0.45}s`, "--float-delay": `${-((i * 0.73) % 3.2)}s`, "--float-rot": `${i % 2 ? -1.2 : 1.2}deg` } as CSSProperties}
                  className="chip-float group flex items-center gap-2 md:justify-center rounded-xl bg-[#efe7e1] py-2.5 pr-4 pl-3 text-[15px] leading-none font-medium text-ink outline-1 outline-offset-2 outline-transparent transition-[translate,rotate,outline-color] duration-300 ease-[cubic-bezier(.22,1,.36,1)] outline-solid hover:-translate-y-0.5 hover:rotate-(--tilt) hover:outline-ink md:py-3 md:pr-5 md:pl-3.5 md:text-[18px]"
                >
                  <span className="text-accent transition-[rotate,scale] duration-300 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-110 group-hover:-rotate-6">
                    <LineIcon size={20}>{SERVICE_ICONS[s.icon]}</LineIcon>
                  </span>
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------- бегущая строка фактов ---------- */

const FACT = "text-[clamp(20px,2.4vw,32px)] leading-none font-medium tracking-[-0.02em] whitespace-nowrap text-ink";

// буквы рядом с курсором поднимаются волной и синеют
const paintLetter: MarqueePaint = (el, f) => {
  el.style.transform = f ? `translateY(${(-0.32 * f).toFixed(3)}em)` : "";
  el.style.color = f > 0.3 ? "var(--accent)" : "";
};

function Facts() {
  const copy = useContent().about;
  const track = useRef<HTMLDivElement>(null);
  useMarquee(track, 130, paintLetter);
  const reel = [...copy.facts, ...copy.facts, ...copy.facts, ...copy.facts];
  return (
    <section className="my-6 py-6 md:my-10 md:py-10">
      {/* лента обрезается по вертикальным линиям рамки (5% от краёв, как FrameLines); py — запас под хвосты букв g, y, p */}
      <div className="-my-[0.35em] mx-[5%] overflow-hidden py-[0.5em] text-[clamp(20px,2.4vw,32px)] motion-reduce:hidden">
        {/* с движением: лента; под курсором замедляется и едет за мышью */}
        <div
          ref={track}
          className="tools-marquee relative flex w-max"
          style={{ "--marquee-duration": `${MOTION.marquee}s` } as CSSProperties}
        >
          {reel.map((f, i) => (
            <span key={i} aria-hidden={i >= copy.facts.length || undefined} className={`${FACT} flex items-center`}>
              <span className="sr-only">{f}</span>
              <span aria-hidden className="whitespace-pre">
                {Array.from(f).map((ch, k) => (
                  <span key={k} data-mq className="inline-block transition-colors duration-200">{ch}</span>
                ))}
              </span>
              <span className="px-8 text-accent">·</span>
            </span>
          ))}
        </div>
      </div>
      {/* «меньше движения»: тот же список стоит на месте и переносится */}
      <div className={`${WRAP} hidden flex-wrap justify-center gap-x-8 gap-y-4 motion-reduce:flex`}>
        {copy.facts.map((f) => (
          <span key={f} className={FACT}>
            {f}
          </span>
        ))}
      </div>
    </section>
  );
}

/* ---------- навыки: плитки с точками за курсором ---------- */

const SKILL_TONES = ["accent", "dark", "plain", "dark", "accent"] as const;
// 3 плитки в первом ряду, 2 широкие во втором
const SKILL_SPAN = ["lg:col-span-2", "lg:col-span-2", "lg:col-span-2", "lg:col-span-3", "sm:col-span-2 lg:col-span-3"];

function Skills() {
  const copy = useContent().about;
  const root = useRef<HTMLElement>(null);

  useGsap(root, ({ q }) => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      gsap.from(q(".skills-char"), { yPercent: 115, stagger: 0.025, duration: 0.9, ease: "power4.out", scrollTrigger: { trigger: root.current, start: "top 75%" } });
      q(".skill-tile").forEach((tile, i) => {
        gsap.from(tile, { y: 32, opacity: 0, duration: 0.8, delay: (i % 3) * 0.06, ease: "power3.out", scrollTrigger: { trigger: tile, start: "top 90%" } });
      });
    });
  });

  return (
    <section ref={root} className="py-12 md:py-[90px]">
      <div className={WRAP}>
        <div className={INNER}>
          <h2 className="mb-10 text-[9.8vw] leading-[1.08] font-normal text-ink md:mb-[56px] md:text-[clamp(32px,5vw,64px)] md:leading-[1.14]">
            {/* на десктопе заголовок в одну строку, на телефоне в две */}
            <span className="block font-semibold md:inline">
              <SplitChars text={copy.skillsTitle[0]} charClass="skills-char" />
            </span>
            <span className="hidden md:inline"> </span>
            <span className="block md:inline">
              <SplitChars text={copy.skillsTitle[1]} charClass="skills-char" />
            </span>
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:gap-4 lg:grid-cols-6">
            {copy.skills.map((s, i) => {
              const t = TONES[SKILL_TONES[i % SKILL_TONES.length]];
              return (
                <div
                  key={s.title}
                  className={`skill-tile relative flex min-h-[260px] flex-col justify-end overflow-hidden rounded-2xl border p-[26px] lg:min-h-[340px] ${t.tile} ${SKILL_SPAN[i] ?? ""}`}
                >
                  <DotIconField icon={ICONS[s.icon]} tone={t.dots} />
                  <div className="relative z-[1]">
                    <div className="mb-4">
                      <LineIcon size={48}>{ICONS[s.icon]}</LineIcon>
                    </div>
                    <h3 className="mb-[10px] text-[20px] leading-[1.1] font-semibold tracking-[-0.02em] md:text-[22px]">{s.title}</h3>
                    {/* текст подобран под ширину карточки так, чтобы было ровно 3 полные строки: на десктопе длиннее
                        (широкие карточки — на всю ширину), на телефоне — короткий вариант textMobile */}
                    <p className={`text-[15px] leading-[1.55] ${t.text}`}>
                      {s.textMobile ? (
                        <>
                          <span className="md:hidden">{s.textMobile}</span>
                          <span className="hidden md:inline">{s.text}</span>
                        </>
                      ) : (
                        s.text
                      )}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

const BTN =
  "inline-flex w-full items-center justify-center gap-2.5 rounded-full sm:w-auto border px-6 py-[14px] text-[16px] leading-none font-medium transition-colors duration-300 ease-out";

/* ---------- фон: текст проявляется по словам при прокрутке ---------- */

function Background() {
  const copy = useContent().about;
  const root = useRef<HTMLElement>(null);

  useGsap(root, ({ q }) => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      gsap.fromTo(
        q(".bg-word"),
        { opacity: 0.15 },
        { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: root.current, start: "top 80%", end: "bottom 55%", scrub: true } },
      );
      gsap.from(q(".bg-links > a"), { y: 20, opacity: 0, stagger: 0.08, duration: 0.7, ease: "power3.out", scrollTrigger: { trigger: q(".bg-links")[0], start: "top 92%" } });
    });
  });

  return (
    <section ref={root} className="py-12 md:py-[90px]">
      <div className={WRAP}>
        <div className={`${INNER} max-w-[1100px]!`}>
          <p className="text-[clamp(24px,3.2vw,48px)] leading-[1.2] font-medium tracking-[-0.02em] text-ink">
            {copy.background.split(" ").map((w, i) => (
              <span key={i} className="bg-word">
                {w}{" "}
              </span>
            ))}
          </p>
          {/* кнопки — размеры как у CTA сайта; на телефоне одна под другой во всю ширину; CV — синяя, как кнопка меню, LinkedIn — контурная */}
          <div className="bg-links mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap md:mt-10">
            <a
              href={copy.cv.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`${BTN} border-[#0C6CB6] bg-accent text-cream hover:bg-[#0776cb]`}
            >
              {copy.cv.label}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M12 4v11" />
                <path d="m7 10 5 5 5-5" />
                <path d="M5 20h14" />
              </svg>
            </a>
            <a
              href={content.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={`${BTN} border-ink text-ink hover:bg-ink hover:text-cream`}
            >
              {copy.linkedinLabel}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M7 17 17 7" />
                <path d="M8 7h9v9" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- сообщества: карточки-ссылки ---------- */

function Community() {
  const copy = useContent().about;
  const root = useRef<HTMLElement>(null);

  useGsap(root, ({ q }) => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      gsap.from(q(".community-char"), { yPercent: 115, stagger: 0.025, duration: 0.9, ease: "power4.out", scrollTrigger: { trigger: root.current, start: "top 75%" } });
      q(".community-card").forEach((card, i) => {
        gsap.from(card, { y: 32, opacity: 0, duration: 0.8, delay: i * 0.08, ease: "power3.out", scrollTrigger: { trigger: card, start: "top 90%" } });
      });
    });
  });

  return (
    <section ref={root} className="py-12 md:py-[90px]">
      <div className={WRAP}>
        <div className={INNER}>
          <h2 className="mb-10 text-[9.8vw] leading-[1.08] font-normal text-ink md:mb-[56px] md:text-[clamp(32px,5vw,64px)] md:leading-[1.14]">
            {/* на десктопе заголовок в одну строку, на телефоне в две */}
            <span className="block font-semibold md:inline">
              <SplitChars text={copy.communityTitle[0]} charClass="community-char" />
            </span>
            <span className="hidden md:inline"> </span>
            <span className="block md:inline">
              <SplitChars text={copy.communityTitle[1]} charClass="community-char" />
            </span>
          </h2>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4">
            {copy.community.map((c) => (
              <a
                key={c.name}
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                className="community-card group flex flex-col overflow-hidden rounded-2xl border border-line bg-white"
              >
                <div className={`relative aspect-[16/9] overflow-hidden ${c.logo ? "bg-[#e6f2fe] bg-[radial-gradient(80%_75%_at_100%_0%,rgba(3,136,238,.16),transparent_70%)]" : ""}`}>
                  <Image
                    src={c.image}
                    alt={c.alt}
                    fill
                    sizes="(max-width: 768px) 90vw, 640px"
                    className={`transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.04] ${c.logo ? "object-contain p-[14%]" : "object-cover"}`}
                  />
                </div>
                <div className="flex flex-1 flex-col gap-5 p-[26px] md:flex-row md:items-end md:justify-between">
                  <div>
                    <p className="mb-2 text-[12px] font-medium tracking-[0.08em] text-muted uppercase md:text-[13px]">{c.role}</p>
                    <h3 className="text-[22px] leading-[1.1] font-semibold tracking-[-0.02em] text-ink md:text-[26px]">{c.name}</h3>
                  </div>
                  <span className={`${BTN} shrink-0 border-ink text-ink group-hover:bg-ink group-hover:text-cream`}>
                    {c.cta}
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      <path d="M7 17 17 7" />
                      <path d="M8 7h9v9" />
                    </svg>
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- призыв и форма (поля — из общей формы сайта) ---------- */

function Contact() {
  const copy = useContent().about;
  const root = useRef<HTMLElement>(null);

  useGsap(root, ({ q }) => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      gsap
        .timeline({ scrollTrigger: { trigger: root.current, start: "top 75%" } })
        .from(q(".cta-char"), { yPercent: 115, stagger: 0.025, duration: 0.9, ease: "power4.out" })
        .from(q(".cta-fade"), { y: 32, opacity: 0, stagger: 0.12, duration: 0.8, ease: "power3.out" }, 0.25);
    });
  });

  return (
    <section ref={root} id="write" className="scroll-mt-[120px] pt-12 pb-20 md:pt-[72px] md:pb-[120px]">
      <div className={WRAP}>
        <div className={`${INNER} text-center`}>
          <h2 className="text-[9.8vw] leading-[1.08] font-normal text-ink md:text-[clamp(32px,5vw,64px)] md:leading-[1.14]">
            <span className="block font-semibold">
              <SplitChars text={copy.ctaTitle[0]} charClass="cta-char" />
            </span>
            <span className="block">
              <SplitChars text={copy.ctaTitle[1]} charClass="cta-char" />
            </span>
          </h2>
          <p className="cta-fade mx-auto mt-5 max-w-[46ch] text-[16px] leading-[1.5] text-muted md:text-[18px]">{copy.ctaText}</p>

          <ContactFormBody
            tone="light"
            className="cta-fade relative mx-auto mt-10 flex max-w-[608px] flex-col gap-5 rounded-[24px] border border-line bg-white px-6 pt-8 pb-10 text-left text-ink max-md:mx-[calc(50%-50vw)] max-md:max-w-none max-md:rounded-none max-md:border-x-0 max-md:px-5 md:p-10"
          />
        </div>
      </div>
    </section>
  );
}

/** Страница About: первый экран с фото, услуги, лента фактов, навыки, сообщества, фон и форма. */
export function AboutPage() {
  return (
    <div className="relative z-10 bg-cream">
      <Hero />
      {/* <Stats /> — цифры (10+ лет и т.д.) пока скрыты */}
      <Services />
      <Facts />
      <Skills />
      <Community />
      <Background />
      <Contact />
    </div>
  );
}
