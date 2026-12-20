"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useContent, useLocale, useSetLocale } from "@/i18n/LocaleProvider";
import { LOCALES, LOCALE_LABELS } from "@/i18n/config";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { ContactForm } from "./ContactForm";

/** Две вертикальные линии-рамки поверх всей страницы — на мобильном и на десктопе, как в референсе.
 *  На телефоне скрыты. При загрузке вырастают сверху вниз (анимация .frame-line в globals.css). Стоят на 5%, как края сетки проектов и футера. */
export function FrameLines() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-y-0 left-[5%] right-[5%] z-40 hidden md:block">
      <span className="frame-line absolute inset-y-0 left-0 w-px bg-[#ACACAC]" />
      <span className="frame-line absolute inset-y-0 right-0 w-px bg-[#ACACAC]" />
    </div>
  );
}

/** Копирует текст в буфер; запасной путь для браузеров без Clipboard API. */
async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
  }
}

/**
 * Переключатель языка — пилюля из двух сегментов, как на sarottofabio.com: активный язык залит.
 * Текст на странице меняется сразу, без перезагрузки. Показывается только там, где есть LocaleProvider (главная).
 * full — полные названия («English / Français») для мобильного меню; dark — для чёрного фона раскрытого меню.
 */
function LangSwitch({ full = false, dark = false, className = "" }: { full?: boolean; dark?: boolean; className?: string }) {
  const locale = useLocale();
  const setLocale = useSetLocale();
  const { menu } = useContent();
  if (!setLocale) return null;
  return (
    <div
      role="group"
      aria-label={menu.language}
      // обводка 1px: чёрная в шапке, белая в раскрытом мобильном меню; выбранный язык — на отдельной скруглённой плашке внутри
      className={`flex items-center gap-1 rounded-full border p-1 ${dark ? "border-white" : "border-ink bg-cream"} ${className}`}
    >
      {LOCALES.map((l) => {
        const active = l === locale;
        const tone = dark
          ? active ? "bg-cream text-ink" : "text-cream/70 hover:text-cream"
          : active ? "bg-ink text-cream" : "text-muted hover:text-ink";
        return (
          <button
            key={l}
            type="button"
            lang={l}
            aria-pressed={active}
            onClick={() => setLocale(l)}
            className={`flex h-full cursor-pointer items-center rounded-full font-medium transition-colors duration-300 ${full ? "px-5 text-[16px]" : "px-[14px] text-[14px]"} ${tone}`}
          >
            {full ? LOCALE_LABELS[l].full : LOCALE_LABELS[l].short}
          </button>
        );
      })}
    </div>
  );
}

/** Куда ведёт «Назад», если вернуться по истории нельзя: на уровень выше (кейс → /work, /work и /about → главная). */
function parentOf(path: string) {
  const parts = path.replace(/\/+$/, "").split("/").filter(Boolean);
  if (parts[0] === "fr" && parts.length < 3) return parts.length === 2 ? "/fr" : "/";
  return parts.length > 1 ? "/" + parts.slice(0, -1).join("/") : "/";
}

/**
 * Кнопка «Назад» на внутренних страницах: всегда в левом верхнем углу, на одной линии с кнопкой Menu.
 * Возвращает туда, откуда пришли (если пришли с этого же сайта), иначе — на уровень выше.
 * На странице Work это кнопка «Home»: всегда ведёт на главную, даже если до этого смотрели кейс.
 */
function BackPill() {
  const path = usePathname();
  const router = useRouter();
  const locale = useLocale();
  const isHome = path.replace(/\/+$/, "") === "/work";
  const label = isHome ? (locale === "fr" ? "Accueil" : "Home") : locale === "fr" ? "Retour" : "Back";
  const parent = parentOf(path);
  // над синим футером кнопка становится как кнопки футера: прозрачная с белой обводкой
  const [onFooter, setOnFooter] = useState(false);
  useEffect(() => {
    if (!document.querySelector("#contact")) return;
    const st = ScrollTrigger.create({ trigger: "#contact", start: "top 60px", end: "bottom top", onToggle: (self) => setOnFooter(self.isActive) });
    return () => st.kill();
  }, [path]);
  const onClick = (e: React.MouseEvent) => {
    e.preventDefault();
    const nav = (window as unknown as { navigation?: { canGoBack?: boolean } }).navigation;
    const fromHere = nav?.canGoBack ?? document.referrer.startsWith(location.origin);
    if (!isHome && fromHere && window.history.length > 1) router.back();
    else router.push(parent);
  };
  return (
    <a
      href={parent}
      onClick={onClick}
      aria-label={label}
      className={`group fixed top-4 left-4 z-[60] flex h-12 items-center md:h-10 gap-2 rounded-full border pr-4 pl-1 text-[14px] font-medium transition-colors duration-300 md:top-6 ${
        onFooter
          ? "border-cream/70 bg-transparent text-cream hover:border-cream hover:bg-cream hover:text-accent"
          : "border-ink bg-cream text-ink shadow-[0_6px_24px_rgba(0,0,0,.06)] hover:bg-ink hover:text-cream"
      } md:left-[calc(5%+16px)] lg:top-8 lg:left-[calc(5%+24px)] lg:h-11 lg:text-[16px]`}
    >
      <span className="grid size-8 place-items-center rounded-full lg:size-9">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
          <path d="M13 7H1m0 0 5-5M1 7l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      {label}
    </a>
  );
}

/** Якоря (#…) получают префикс страницы, ссылки на другие страницы (/about) идут как есть. */
const menuHref = (base: string, href: string) => (href.startsWith("/") ? href : base + href);

const DESKTOP_MQ = "(min-width: 1024px)";

/**
 * Синяя кнопка «Menu».
 * Десктоп (lg): в правом верхнем углу на одной линии с подписью в hero, панель выпадает вниз.
 * linkBase: префикс для якорей меню на других страницах (например "/" на странице кейса).
 * Мобильный: внизу по центру. Сама кнопка вырастает в меню на весь экран: снизу внутри неё поднимается
 * чёрный круг и заливает её, появляются пункты меню; «Menu» с крестиком остаются внизу карточки.
 */
export function MenuPill({ linkBase = "" }: { linkBase?: string }) {
  const { menu, contact } = useContent();
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const closeForm = useCallback(() => setFormOpen(false), []);
  // пункт «Contact»: меню закрывается, форма открывается кадром позже — иначе закрытие меню
  // (его эффект идёт после эффекта формы) снимет блокировку прокрутки, которую поставила форма
  const openForm = (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    requestAnimationFrame(() => setFormOpen(true));
  };
  const pill = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const circle = useRef<HTMLSpanElement>(null);
  const skin = useRef<HTMLSpanElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const lang = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const backdrop = useRef<HTMLDivElement>(null);

  // в футере кнопку не показываем: на мобильном уезжает вниз, на десктопе вверх.
  // На телефоне вместо неё справа сверху появляется круглая кнопка с обводкой (как «Back»), она открывает то же меню
  const inFooter = useRef(false);
  const [footerBtn, setFooterBtn] = useState(false);
  useEffect(() => {
    const st = ScrollTrigger.create({
      trigger: "#contact",
      start: "top 85%",
      onToggle: (self) => {
        const desktop = window.matchMedia(DESKTOP_MQ).matches;
        inFooter.current = self.isActive;
        setFooterBtn(self.isActive && !desktop);
        if (self.isActive) setOpen(false);
        gsap.to(pill.current, {
          y: self.isActive ? (desktop ? -120 : 120) : 0,
          autoAlpha: self.isActive ? 0 : 1,
          duration: 0.5,
          ease: "power3.out",
        });
      },
    });
    return () => st.kill();
  }, []);

  // десктоп: выпадающая панель
  const animateDesktop = (isOpen: boolean) => {
    const links = panel.current!.querySelectorAll(".menu-link");
    const hidden = "inset(0% 0% 100% 0% round 24px)";
    if (isOpen) {
      gsap.set([panel.current, backdrop.current], { display: "block" });
      gsap.to(backdrop.current, { opacity: 1, duration: 0.35 });
      gsap.fromTo(
        panel.current,
        { clipPath: hidden, y: -12 },
        { clipPath: "inset(0% 0% 0% 0% round 24px)", y: 0, duration: 0.6, ease: "expo.out" },
      );
      gsap.fromTo(links, { yPercent: 110 }, { yPercent: 0, stagger: 0.05, duration: 0.6, ease: "power3.out", delay: 0.1 });
    } else {
      gsap.to(backdrop.current, { opacity: 0, duration: 0.3, onComplete: () => gsap.set(backdrop.current, { display: "none" }) });
      gsap.to(panel.current, {
        clipPath: hidden,
        duration: 0.4,
        ease: "power3.in",
        onComplete: () => gsap.set(panel.current, { display: "none" }),
      });
    }
  };

  // мобильный: кнопка сама раскрывается в карточку на весь экран, тёмный круг заливает её снизу.
  // Открытие: карточка плавно растягивается (expo.inOut), пункты выезжают из-под маски снизу с лёгким поворотом,
  // затем появляются кнопка почты и языки. Закрытие — обратный ход без резких скачков: пункты уезжают вверх под маску,
  // карточка сжимается, круг стекает вниз, а фон кнопки плавно возвращается из чёрного в синий.
  const menuTl = useRef<gsap.core.Timeline | null>(null);
  const skinColors = useRef<{ bg: string; border: string } | null>(null);
  const animateMobile = (isOpen: boolean) => {
    const c = card.current!;
    const links = c.querySelectorAll(".sheet-link");
    const extras = c.querySelectorAll(".sheet-item");
    menuTl.current?.kill();
    document.documentElement.style.overflow = isOpen ? "hidden" : "";
    const tl = gsap.timeline();
    // Карточка сразу во весь экран, а видимую часть задаёт clip-path: «окно» растёт из кнопки и сжимается обратно.
    // Ширину/высоту/отступы по кадрам не анимируем: на телефоне это пересчёт раскладки каждый кадр и подтормаживание.
    const W = window.innerWidth;
    const H = window.innerHeight;
    const PW = 150; // размер кнопки (w-[150px] h-12), она стоит по центру в 40px от низа (bottom-10)
    // форма окна по прогрессу k (0 — кнопка, 1 — весь экран); строку собираем сами, без разбора строк в GSAP
    const clipAt = (k: number) => {
      const m = 1 - k;
      const side = ((W - PW) / 2) * m;
      return `inset(${(H - 88) * m}px ${side}px ${40 * m}px ${side}px round ${24 * m}px)`;
    };
    const win = { k: 0 };
    const drawClip = () => (c.style.clipPath = clipAt(win.k));
    const pillClip = clipAt(0);
    const pillPad = { paddingLeft: (W - PW) / 2 + 20, paddingRight: (W - PW) / 2 + 16, paddingBottom: 40 };
    const sheetPad = { paddingLeft: 24, paddingRight: 24, paddingBottom: 40 };
    if (isOpen) {
      // синий цвет кнопки запоминаем до перекраски — в него же плавно вернёмся при закрытии
      if (!skinColors.current) {
        const cs = getComputedStyle(skin.current!);
        skinColors.current = { bg: cs.backgroundColor, border: cs.borderColor };
      }
      gsap.set([list.current, lang.current], { display: "flex" });
      gsap.set(c, { width: W, height: H, marginBottom: -40, borderRadius: 0, clipPath: pillClip, willChange: "clip-path" });
      gsap.set(bar.current, pillPad);
      // тёмный круг: стоит на финальном месте, но сдвинут вниз на свою высоту и выезжает трансформом
      gsap.set(circle.current, { bottom: "-20%", xPercent: -50, x: 0, yPercent: 100 });
      gsap.set(links, { yPercent: 120, rotate: 6, transformOrigin: "0% 100%" });
      gsap.set(extras, { opacity: 0, y: 16 });
      const MORPH = { duration: 0.75, ease: "expo.inOut" };
      tl.fromTo(win, { k: 0 }, { k: 1, ...MORPH, onUpdate: drawClip }, 0)
        .to(bar.current, { ...sheetPad, ...MORPH }, 0)
        .to(circle.current, { yPercent: 0, ...MORPH }, 0)
        .to(skin.current, { backgroundColor: "#242424", borderColor: "#242424", duration: 0.3 }, 0.35)
        .to(links, { yPercent: 0, rotate: 0, duration: 0.8, ease: "expo.out", stagger: 0.06 }, 0.38)
        .to(extras, { opacity: 1, y: 0, duration: 0.6, ease: "expo.out", stagger: 0.08 }, 0.58);
    } else {
      const blue = skinColors.current;
      const MORPH = { duration: 0.65, ease: "expo.inOut" };
      // пункты уходят вверх, затем «окно» плавно сжимается обратно в кнопку, круг уезжает вниз, цвет возвращается в синий
      tl.to(links, { yPercent: -120, rotate: -4, duration: 0.35, ease: "power3.in", stagger: 0.03 }, 0)
        .to(extras, { opacity: 0, y: 12, duration: 0.25, ease: "power2.in" }, 0)
        .fromTo(win, { k: 1 }, { k: 0, ...MORPH, immediateRender: false, onUpdate: drawClip }, 0.2)
        .to(bar.current, { ...pillPad, ...MORPH }, 0.2)
        .to(circle.current, { yPercent: 100, ...MORPH }, 0.2);
      if (blue) tl.to(skin.current, { backgroundColor: blue.bg, borderColor: blue.border, duration: 0.4, ease: "power1.inOut" }, 0.45);
      // в конце возвращаем всё классам (размеры, отступы, клип), чтобы не мешать десктопу после ресайза
      tl.set([list.current, lang.current], { display: "none" })
        .set(skin.current, { clearProps: "backgroundColor,borderColor" })
        .set(circle.current, { clearProps: "transform", bottom: "-200%" })
        .set([c, bar.current], { clearProps: "width,height,marginBottom,borderRadius,padding,clipPath,willChange" })
        // закрыли меню, открытое из футера: кнопка снова уходит вниз
        .add(() => {
          if (inFooter.current) gsap.to(pill.current, { y: 120, autoAlpha: 0, duration: 0.4, ease: "power3.out" });
        });
    }
    menuTl.current = tl;
  };

  // открытие из футера: кнопка-«пилюля» спрятана внизу, возвращаем её на место без анимации — из неё раскроется меню
  const openFromFooter = () => {
    gsap.killTweensOf(pill.current);
    gsap.set(pill.current, { y: 0, autoAlpha: 1 });
    setOpen(true);
  };

  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (window.matchMedia(DESKTOP_MQ).matches) animateDesktop(open);
    else animateMobile(open);
    // анимации запускаются только при смене open; функции-аниматоры читают ref'ы и не зависят от рендера
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, []);

  // мобильный: тап мимо карточки закрывает меню
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (window.matchMedia(DESKTOP_MQ).matches) return;
      if (!card.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  const onCopy = async () => {
    await copyText(contact.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <>
      {linkBase && <BackPill />}
      {/* телефон, футер: круглая кнопка меню справа сверху, прозрачная с белой обводкой — как «Back» над футером */}
      <button
        type="button"
        onClick={openFromFooter}
        aria-label={menu.open}
        tabIndex={footerBtn ? 0 : -1}
        aria-hidden={!footerBtn}
        className={`fixed top-4 right-4 z-[55] grid size-12 place-items-center rounded-full border border-cream/70 text-cream transition-[opacity,transform,background-color,color] duration-300 active:bg-cream active:text-accent md:top-6 md:right-[calc(5%+16px)] lg:hidden ${
          footerBtn && !open ? "opacity-100" : "pointer-events-none -translate-y-2 opacity-0"
        }`}
      >
        <svg width="20" height="14" viewBox="0 0 20 14" fill="none" aria-hidden>
          <path d="M1 3.5h18M1 10.5h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>
      <div
        ref={backdrop}
        onClick={() => setOpen(false)}
        className="fixed inset-0 z-50 hidden bg-black/30 opacity-0 backdrop-blur-sm"
      />

      {/* top/высота совпадают с блоком подписи в Hero.tsx */}
      {/* внешний слой только ставит кнопку на место (центр снизу / правый верх); анимации (появление в Hero, уход в футере)
          двигают внутренний слой, чтобы GSAP не «запекал» сдвиг -50% и кнопка не съезжала при смене ширины окна */}
      <div className="fixed bottom-10 left-1/2 z-[60] -translate-x-1/2 lg:top-8 lg:right-[calc(5%+24px)] lg:bottom-auto lg:left-auto lg:translate-x-0">
      <div ref={pill} data-menu-pill className="relative">
        {/* переключатель языка слева от кнопки, на одной линии с ней (десктоп) */}
        <LangSwitch className="absolute top-0 right-[calc(100%+12px)] hidden h-11 lg:flex" />

        {/* десктопная выпадающая панель */}
        <div
          ref={panel}
          className="absolute top-[calc(100%+12px)] right-0 hidden w-[340px] bg-cream p-3 shadow-[0_20px_60px_rgba(0,0,0,.18)]"
        >
          <nav className="flex flex-col">
            {menu.links.map((l) => (
              <a
                key={l.label}
                href={menuHref(linkBase, l.href)}
                onClick={l.form ? openForm : () => setOpen(false)}
                aria-haspopup={l.form ? "dialog" : undefined}
                className="group overflow-hidden rounded-xl px-4 py-2 transition-colors hover:bg-accent"
              >
                <span className="menu-link font-display block text-[28px] leading-[1.15] text-ink uppercase transition-colors group-hover:text-cream">
                  {l.label}
                </span>
              </a>
            ))}
          </nav>
        </div>

        {/* кнопка; на мобильном она же раскрывается в карточку меню */}
        <div
          ref={card}
          className="group/menu relative isolate flex h-12 w-[150px] flex-col overflow-hidden rounded-[24px] text-cream shadow-[0_6px_24px_rgba(0,0,0,.08)] lg:h-11 lg:w-auto"
        >
          {/* синий фон с обводкой — отдельный слой под кругом; в раскрытом меню он перекрашивается в чёрный */}
          <span ref={skin} aria-hidden className="pointer-events-none absolute inset-0 rounded-[inherit] border border-[#0C6CB6] bg-accent">
            {/* наведение: синий становится чуть глубже; отдельный слой, потому что цвет фона анимирует GSAP */}
            <span className="absolute inset-0 rounded-[inherit] bg-ink opacity-0 transition-opacity duration-300 ease-out lg:group-hover/menu:opacity-15" />
          </span>
          {/* чёрный круг: поднимается снизу и заливает карточку */}
          <span
            ref={circle}
            aria-hidden
            className="pointer-events-none absolute left-1/2 z-0 h-[200%] w-[200%] -translate-x-1/2 rounded-[50%] bg-ink lg:hidden"
            style={{ bottom: "-200%" }}
          />

          {/* пункты мобильного меню */}
          <div ref={list} className="relative z-10 hidden flex-1 flex-col items-center justify-center gap-6 pt-8 pb-2 lg:hidden!">
            {menu.links.map((l) => (
              // каждый пункт — маска (overflow-hidden), текст внутри выезжает из-под неё; py — запас, чтобы поворот не срезал углы букв
              <a key={l.label} href={menuHref(linkBase, l.href)} onClick={l.form ? openForm : () => setOpen(false)} aria-haspopup={l.form ? "dialog" : undefined} className="font-display block overflow-hidden px-2 py-1 text-[32px] leading-none text-cream uppercase">
                <span className="sheet-link block">{l.label}</span>
              </a>
            ))}
            <button
              onClick={onCopy}
              className="sheet-item mt-2 flex h-14 min-w-[200px] items-center justify-center rounded-full border border-white/40 px-8 text-[17px] font-medium text-cream transition-colors active:bg-white active:text-ink"
            >
              {copied ? menu.emailCopied : menu.emailButton}
            </button>
          </div>

          {/* мобильный: переключатель языка внизу раскрытого меню, на одной линии с «Close» и крестиком */}
          <div ref={lang} className="sheet-item pointer-events-none absolute inset-x-0 bottom-5 z-20 hidden justify-center lg:hidden! [&>*]:pointer-events-auto">
            <LangSwitch full dark className="h-12" />
          </div>

          <button
            ref={bar}
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            className="relative z-10 flex h-12 w-full shrink-0 items-center justify-between gap-6 pr-4 pl-5 text-[13px] lg:h-11 lg:justify-start lg:text-[17px]"
          >
            {/* на телефоне в раскрытом меню слово «Close» скрыто (остаётся для экранных читалок): иначе слово слева и крестик справа
                читались как две разные кнопки закрытия. Остаётся один крестик в круглой рамке — понятная цель под большой палец */}
            <span className={open ? "max-lg:sr-only" : undefined}>{open ? menu.close : menu.open}</span>
            <span
              className={`grid place-items-center transition-[border-color] duration-300 ${
                open ? "max-lg:ml-auto max-lg:-mr-1 max-lg:size-11 max-lg:rounded-full max-lg:border max-lg:border-white/40" : ""
              }`}
            >
            {/* иконка вектором: на iPhone (плотность ×3) повёрнутые div-линии толщиной 1.5px рисовались неровно и крестик выглядел кривым.
                Обе линии лежат по центру, закрыто — разведены вверх/вниз, открыто — повёрнуты на ±45° вокруг общего центра */}
            <svg width="20" height="14" viewBox="0 0 20 14" fill="none" aria-hidden className="block overflow-visible">
              {[-1, 1].map((d) => (
                <line
                  key={d}
                  x1="1"
                  y1="7"
                  x2="19"
                  y2="7"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  className="transition-transform duration-300 ease-out [transform-box:view-box] [transform-origin:10px_7px]"
                  style={{ transform: open ? `rotate(${d * 45}deg) scaleX(0.8)` : `translateY(${d * 3.5}px)` }}
                />
              ))}
            </svg>
            </span>
          </button>
        </div>
      </div>
      </div>

      <ContactForm open={formOpen} onClose={closeForm} />
    </>
  );
}
