"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { content } from "@/content";
import { useContent } from "@/i18n/LocaleProvider";
import { GradientCover, PhoneCover } from "./CoverArt";
import { SliderArrows } from "./SliderArrows";

const { shipped } = content;
const N = shipped.items.length;

// Числа из reference/sarottofabio-shipped-cards/MECHANIC.md
const MOTION = {
  scrollCards: 3,       // вертикальная прокрутка листает ряд только до 3-й работы, дальше страница едет вниз; остальные — стрелками, свайпом, мышью
  sceneVh: (n: number) => 220 + (n - 1) * 60 - 15, // высота сцены, vh: въезд + лента на n карточек
  progressLead: 0.15,   // прогресс стартует с запасом 0.15 экрана
  enterScreens: 1.2,    // въезд карточек занимает 1.2 экрана прокрутки
  railPerCard: 0.6,     // лента: 0.6 экрана на каждую следующую карточку
  cardStart: 0.12,      // начало въезда первой карточки (доля фазы въезда)
  cardStagger: 0.08,    // сдвиг начала на каждую следующую
  cardDur: 0.42,        // длительность въезда (+ случайные 0…0.06)
  fanDeg: 0,            // постоянный наклон: градусы × номер от центра (0 — карточки стоят ровно)
  jitterRot: 18,        // случайный крен при въезде: ±9°
  jitterX: 90,          // случайный сдвиг вбок при въезде: ±45 px
  jitterDur: 0.06,
  seed: (k: number) => 77 * k + 13,
  rowScale: 0.833,      // масштаб ряда
  scaleFrom: 0.92,      // масштаб в начале въезда (× rowScale)
  headSpace: 240,       // место под заголовок сверху, px
  footSpace: 110,       // место под кнопку снизу, px
  cursorShift: 7,       // сдвиг за курсором во время въезда, px × номер от центра
  dragFrom: 0.8,        // перетаскивание включается, когда карточки встали
  dragThreshold: 5,     // px до начала перетаскивания
  clickCancel: 6,       // сдвиг, после которого клик по карточке не срабатывает, px
  titleIn: [0, 0.09] as const,  // заголовок: прозрачность (доля въезда)
  titleMove: [0, 0.1] as const, // заголовок: подъём 28 px и масштаб 0.97 → 1
  ctaIn: [0.82, 0.95] as const, // кнопка: прозрачность
};

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
/** Въезд карточки: доезжает с лёгким перелётом (~3 %). */
export const backOut = (u: number) => 1 + 1.9 * Math.pow(u - 1, 3) + 0.9 * Math.pow(u - 1, 2);
const range = (v: number, [a, b]: readonly [number, number]) => easeInOutCubic(clamp((v - a) / (b - a), 0, 1));

/** Детерминированный генератор (mulberry32): раскладка одинаковая при каждой загрузке. */
function seeded(seed: number) {
  let s = seed | 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Случайный крен, сдвиг и добавка к длительности въезда k-й карточки (тот же разброс используют карточки Services). */
export function cardJitter(k: number) {
  const r = seeded(MOTION.seed(k));
  return { rot: (r() - 0.5) * MOTION.jitterRot, x: (r() - 0.5) * MOTION.jitterX, dur: MOTION.jitterDur * r() };
}
/** Числа въезда карточек: начало, сдвиг на каждую следующую, длительность, масштаб в начале (доли фазы въезда). */
export const CARD_ENTER = { start: MOTION.cardStart, stagger: MOTION.cardStagger, dur: MOTION.cardDur, scaleFrom: MOTION.scaleFrom };

const JITTER = shipped.items.map((_, k) => cardJitter(k));
/** Сдвиг въезда для сцены: при многих карточках сжимаем его, чтобы последняя успела встать до конца фазы въезда
 *  (иначе хвостовые карточки замирают на середине анимации, каждая на своей высоте). */
const STAGGER = Math.min(MOTION.cardStagger, (0.97 - MOTION.cardStart - MOTION.cardDur - MOTION.jitterDur) / Math.max(1, N - 1));

const cardW = (w: number) => clamp(Math.round(0.3 * w), 420, 700);

/** Десктопная сцена: карточки крупнее, ряд начинается от левого края контента (а не от центра). */
const SCENE = {
  widthShare: 0.42,  // ширина карточки до масштаба ряда, доля экрана
  minW: 480,
  maxW: 960,
  fillH: 0.94,       // карточка занимает до 94 % высоты между заголовком и кнопкой
  gap: (W: number) => clamp(Math.round(0.022 * W), 28, 56), // зазор между карточками на экране, px
  edge: (W: number) => Math.round(0.05 * W), // отступ ряда от края экрана — по боковой линии (5 %), как у ленты Services
};
/** Размер карточки сцены (до масштаба ряда): ограничен и шириной, и высотой экрана. */
const sceneCardW = (W: number, vh: number) => {
  const byH = ((vh - MOTION.headSpace - MOTION.footSpace) * SCENE.fillH) / (0.75 * MOTION.rowScale);
  return Math.round(Math.min(clamp(SCENE.widthShare * W, SCENE.minW, SCENE.maxW), Math.max(byH, 360)));
};
/** Шаг ряда на экране и длина пути ленты, чтобы последняя карточка доехала до правого края контента. */
const sceneGeom = (W: number, vh: number) => {
  const w = sceneCardW(W, vh), vw = w * MOTION.rowScale, step = vw + SCENE.gap(W), edge = SCENE.edge(W);
  const travel = Math.max(0, (N - 1) * step + vw - (W - 2 * edge));
  // сколько ряд проезжает от прокрутки страницы: пока 3-я работа целиком не встанет в кадр
  const scroll = Math.min(travel, Math.max(0, (MOTION.scrollCards - 1) * step + vw - (W - 2 * edge)));
  return { w, h: Math.round((w * 3) / 4), vw, step, edge, travel, scroll, x0: edge + vw / 2 - W / 2 };
};
const railStep = (W: number) => sceneGeom(W, window.innerHeight).step;

function Header({ className = "" }: { className?: string }) {
  const { shipped } = useContent();
  return (
    <div className={`text-center ${className}`}>
      <h2 className="font-display text-[32px] leading-none text-ink uppercase md:text-[clamp(40px,4.4vw,64px)]">{shipped.title}</h2>
      <p className="mx-auto mt-4 max-w-[560px] px-6 text-[16px] leading-[1.35] text-ink md:mt-6 md:text-[20px]">{shipped.subtitle}</p>
    </div>
  );
}

function CardBody({ item, index }: { item: (typeof shipped.items)[number]; index: number }) {
  // разделы портфолио берём из страницы Work: у проекта с тем же href — его теги, подписи — как у фильтров
  const { work } = useContent();
  const project = work.items.find((w) => w.href === item.href);
  const tags = (project?.tags ?? []).map((id) => work.categories.find((c) => c.id === id)?.label).filter(Boolean) as string[];
  return (
    <>
      {item.cover ? (
        <Image src={item.cover} alt={`${item.name} — ${item.category}`} fill sizes="(max-width: 767px) 86vw, 700px" className="object-cover object-top" draggable={false} />
      ) : item.art === "phone" ? (
        <PhoneCover />
      ) : item.art === "gradient" ? (
        <GradientCover n={shipped.items.slice(0, index + 1).filter((it) => it.art === "gradient").length} />
      ) : (
        // заглушка: замените на cover в content.ts
        <span className="absolute inset-0 grid place-items-center bg-[#efe7e1]">
          <span className="font-display text-[72px] leading-none text-line">{String(index + 1).padStart(2, "0")}</span>
        </span>
      )}
      {/* подпись прямо на картинке, без плашки: снизу тёмный градиент, на нём разделы портфолио (как фильтры в Work),
          название проекта и что сделано */}
      <span className="pointer-events-none absolute inset-x-0 bottom-0 h-[58%] bg-[linear-gradient(to_bottom,transparent,rgba(16,16,16,0.55)_45%,rgba(16,16,16,0.88))]" />
      <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 text-cream md:p-5">
        <span className="flex min-w-0 flex-col gap-1">
          <span className="text-[18px] leading-tight font-semibold md:text-[20px]">{item.name}</span>
          <span className="text-[13px] leading-snug text-cream/70 md:text-[14px]">{item.category}</span>
        </span>
        {/* разделы портфолио — справа, на одной линии с названием */}
        {tags.length > 0 && (
          <span className="flex shrink-0 flex-wrap justify-end gap-1.5">
            {tags.map((t) => (
              <span key={t} className="rounded-full border border-cream/35 px-2.5 py-1 text-[11px] leading-none font-medium tracking-[0.04em] uppercase md:text-[12px]">
                {t}
              </span>
            ))}
          </span>
        )}
      </span>
    </>
  );
}

/** Копия боковых линий сайта (FrameLines) внутри блока: блок стоит выше глобальных линий,
 *  поэтому они рисуются здесь — под карточками, но над фоном. */
/** Вертикальные линии рамки внутри блока: лежат под карточками (общие линии FrameLines блок перекрывает). */
export function SideLines() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-y-0 right-[5%] left-[5%] z-[2] hidden md:block">
      <span className="absolute inset-y-0 left-0 w-px bg-[#ACACAC]" />
      <span className="absolute inset-y-0 right-0 w-px bg-[#ACACAC]" />
    </div>
  );
}

/** Разрыв боковых линий на полосе, где едут карточки: поверх линий — полоса цвета фона, линии обрываются
 *  короткой горизонтальной чёрточкой (как засечка). Карточки лежат выше полосы, поэтому линии их не перечёркивают.
 *  Только десктоп (линии на телефоне скрыты). */
export function LineGap({ className = "", style, gapRef }: { className?: string; style?: React.CSSProperties; gapRef?: React.Ref<HTMLDivElement> }) {
  // чёрточка 11×1 px, по центру линии (линия 1 px стоит на 5 % от края — её центр на полпикселя дальше)
  const tick = "absolute h-px w-[11px] -translate-x-1/2 bg-[#ACACAC]";
  const L = { left: "calc(5% + 0.5px)" };
  const R = { left: "calc(95% - 0.5px)" };
  return (
    <div ref={gapRef} aria-hidden className={`pointer-events-none absolute inset-x-0 hidden bg-cream md:block ${className}`} style={style}>
      <span className={`${tick} top-0`} style={L} />
      <span className={`${tick} top-0`} style={R} />
      <span className={`${tick} bottom-0`} style={L} />
      <span className={`${tick} bottom-0`} style={R} />
    </div>
  );
}

export const CARD_CLASS = "[container-type:size] overflow-hidden rounded-2xl border border-black/[6%] shadow-[0_22px_48px_rgba(36,36,36,0.16),0_7px_16px_rgba(36,36,36,0.08)] select-none";

/**
 * «Work I've shipped». Десктоп с мышью: сцена закреплена, карточки вылетают снизу с креном и встают веером,
 * дальше прокрутка ведёт ряд влево; вставший ряд можно тянуть мышью, листать клавишами и стрелками под карточками.
 * Телефон, тач и «меньше движения»: горизонтальная лента со snap, без анимации.
 */
/** Вид блока по устройству: "scene" или размер карточки ленты "w×h". Читается один раз после гидрации. */
function readLayout() {
  const mq = (q: string) => window.matchMedia(q).matches;
  const touch = mq("(hover: none)") || mq("(pointer: coarse)") || navigator.maxTouchPoints > 0;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const W = window.innerWidth;
  if (W >= 768 && !touch && !reduced) return "scene";
  if (W >= 768) return `${cardW(W)}x${Math.round((cardW(W) * 3) / 4)}`;
  // телефон: карточка широкая (86 % экрана) и альбомная 4:3, как сами обложки — так они видны целиком, без обрезки
  const w = Math.round(0.86 * W);
  return `${w}x${Math.round((w * 3) / 4)}`;
}
let layoutCache: string | null = null;
const noop = () => () => {};

export function ShippedWork() {
  const layout = useSyncExternalStore(noop, () => (layoutCache ??= readLayout()), () => "280x373");
  if (layout === "scene") return <Scene />;
  const [w, h] = layout.split("x").map(Number);
  return <List card={{ w, h }} />;
}

function List({ card }: { card: { w: number; h: number } }) {
  const { shipped } = useContent();
  const pad = `max(calc((100vw - ${card.w}px) / 2), 16px)`;
  const strip = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  useEffect(() => {
    const t = strip.current!;
    const update = () => setEdge({ start: t.scrollLeft <= 4, end: t.scrollLeft >= t.scrollWidth - t.clientWidth - 4 });
    update();
    t.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      t.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  // стрелка листает на одну карточку (ширина + зазор 16px), snap ставит её по центру
  const go = (dir: -1 | 1) => {
    const smooth = window.matchMedia("(prefers-reduced-motion: no-preference)").matches;
    strip.current?.scrollBy({ left: dir * (card.w + 16), behavior: smooth ? "smooth" : "auto" });
  };
  return (
    <section id="shipped" className="relative z-[45] flex h-svh w-full flex-col items-center gap-[clamp(16px,3vh,32px)] bg-cream pt-[10vh] pb-[112px] max-md:h-auto max-md:gap-6 max-md:pt-16 max-md:pb-6 lg:pb-[clamp(12px,3.5vh,36px)]">
      {/* телефон: секция по высоте содержимого (карточки альбомные и невысокие), иначе вокруг пустой экран; планшет — на весь экран */}
      <SideLines />
      <Header className="relative z-[3] shrink-0" />
      {/* -my-20 / py-20: запас под тень карточек, иначе лента (overflow) срезает её; раскладка не меняется */}
      <div
        ref={strip}
        className="relative z-[3] -my-20 flex min-h-0 w-full flex-1 max-md:h-[var(--strip-h)] max-md:flex-none snap-x snap-mandatory items-center gap-4 overflow-x-auto overflow-y-hidden py-20 overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        style={{ paddingInline: pad, scrollPaddingInline: pad, "--strip-h": `${card.h + 160}px` } as React.CSSProperties}
      >
        {shipped.items.map((item, i) => (
          <a key={i} href={item.href}
              {...(item.href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })} className={`relative block h-full shrink-0 snap-center ${CARD_CLASS}`} style={{ width: card.w, maxHeight: card.h }} draggable={false}>
            <CardBody item={item} index={i} />
          </a>
        ))}
      </div>
      <SliderArrows
        className="relative z-[3] shrink-0"
        prevLabel={shipped.prev}
        nextLabel={shipped.next}
        onPrev={() => go(-1)}
        onNext={() => go(1)}
        prevDisabled={edge.start}
        nextDisabled={edge.end}
      />
    </section>
  );
}

function Scene() {
  const { shipped } = useContent();
  const wrap = useRef<HTMLElement>(null);
  const titleLayer = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLDivElement>(null);
  const layer = useRef<HTMLDivElement>(null);
  const cta = useRef<HTMLDivElement>(null);
  const gap = useRef<HTMLDivElement>(null);
  const cards = useRef<HTMLAnchorElement[]>([]);
  const moved = useRef(false); // был перетаск — клик по карточке гасим
  const prevBtn = useRef<HTMLButtonElement>(null);
  const nextBtn = useRef<HTMLButtonElement>(null);
  const nav = useRef<(dir: -1 | 1) => void>(() => {});

  useEffect(() => {
    const el = wrap.current!;
    let enter = 0; // фаза въезда 0…1
    let rail = 0;  // фаза ленты 0…1
    let settled = 0;
    let drag = 0;  // сдвиг ряда мышью, px
    let mx = 0;    // курсор по X, −1…1

    const travel = () => sceneGeom(window.innerWidth, window.innerHeight).travel;
    const scrollTravel = () => sceneGeom(window.innerWidth, window.innerHeight).scroll;
    const pinned = () => {
      const r = el.getBoundingClientRect();
      return r.top <= 1 && r.bottom >= window.innerHeight - 1;
    };

    function progress() {
      const vh = window.innerHeight;
      const p = clamp(-el.getBoundingClientRect().top, 0, el.offsetHeight - vh) + MOTION.progressLead * vh;
      enter = clamp(p / (MOTION.enterScreens * vh), 0, 1);
      rail = clamp((p - MOTION.enterScreens * vh) / ((MOTION.scrollCards - 1) * MOTION.railPerCard * vh), 0, 1);
    }

    function render() {
      const W = window.innerWidth, vh = window.innerHeight;
      const { w, h, step, x0, travel: tr, scroll: st } = sceneGeom(W, vh);
      settled = clamp((enter - MOTION.dragFrom) / 0.1, 0, 1);

      const l = layer.current!;
      l.style.pointerEvents = enter > 0.1 ? "auto" : "none";
      l.style.cursor = dragging ? "grabbing" : settled > 0.8 ? "grab" : "default";

      // лента: от левого края до момента, когда последняя карточка у правого края; мышью — в тех же пределах
      const shift = clamp(-st * rail + drag, -tr, 0);
      const centerY = MOTION.headSpace + (vh - MOTION.headSpace - MOTION.footSpace) / 2 - vh / 2;
      // разрыв линий — по высоте вставшего ряда с запасом 28 px сверху и снизу
      const half = (h * MOTION.rowScale) / 2 + 28;
      if (gap.current) {
        gap.current.style.top = `${vh / 2 + centerY - half}px`;
        gap.current.style.height = `${2 * half}px`;
      }
      cards.current.forEach((card, k) => {
        const c = k - (N - 1) / 2, j = JITTER[k];
        const u = clamp((enter - (MOTION.cardStart + STAGGER * k)) / (MOTION.cardDur + j.dur), 0, 1);
        const e = backOut(u);
        const x = x0 + k * step + j.x * (1 - e) + shift * settled + MOTION.cursorShift * mx * c * (1 - settled);
        const y = centerY + (1 - e) * vh;
        const rot = MOTION.fanDeg * c + j.rot * (1 - e);
        const sc = MOTION.rowScale * (MOTION.scaleFrom + (1 - MOTION.scaleFrom) * Math.min(e, 1));
        card.style.width = `${w}px`;
        card.style.height = `${h}px`;
        card.style.margin = `${-h / 2}px 0 0 ${-w / 2}px`;
        card.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${rot}deg) scale(${sc})`;
        // наведение (свойство scale поверх transform) — только когда ряд встал и его не тянут
        card.dataset.hover = settled > 0.8 && !dragging ? "on" : "off";
        card.style.zIndex = String((N - k) * 20);
      });

      titleLayer.current!.style.opacity = String(range(enter, MOTION.titleIn));
      const t = range(enter, MOTION.titleMove);
      title.current!.style.transform = `translateY(${28 * (1 - t)}px) scale(${0.97 + 0.03 * t})`;
      cta.current!.style.opacity = String(range(enter, MOTION.ctaIn));
      // стрелки бледнеют, когда ряд упёрся в край
      if (prevBtn.current) prevBtn.current.disabled = shift > -1;
      if (nextBtn.current) nextBtn.current.disabled = shift < -tr + 1;
      cta.current!.style.pointerEvents = settled > 0.8 ? "auto" : "none";
    }

    const update = () => { progress(); render(); };

    // перетаскивание ряда мышью
    let pid = -1, pending = false, dragging = false, x0 = 0, y0 = 0, d0 = 0, raf = 0;
    const down = (e: PointerEvent) => {
      if (settled < 0.8 || e.button !== 0) return;
      pid = e.pointerId; pending = true; dragging = false; x0 = e.clientX; y0 = e.clientY; d0 = drag; moved.current = false;
    };
    const move = (e: PointerEvent) => {
      mx = (e.clientX / window.innerWidth - 0.5) * 2;
      if (pid >= 0 && e.pointerId === pid) {
        const dx = e.clientX - x0, dy = e.clientY - y0;
        if (pending) {
          if (Math.abs(dx) < MOTION.dragThreshold && Math.abs(dy) < MOTION.dragThreshold) return;
          pending = false;
          if (Math.abs(dy) > Math.abs(dx)) { pid = -1; return; } // вертикаль — это прокрутка
          dragging = true;
          try { layer.current!.setPointerCapture(e.pointerId); } catch {}
          layer.current!.style.cursor = "grabbing";
        }
        if (dragging) {
          e.preventDefault();
          const tr = travel();
          drag = clamp(d0 + dx, -(tr - scrollTravel() * rail), scrollTravel() * rail);
          if (Math.abs(dx) > MOTION.clickCancel) moved.current = true;
        }
      }
      if (!raf && (dragging || settled < 1)) raf = requestAnimationFrame(() => { raf = 0; render(); });
    };
    const up = (e: PointerEvent) => {
      if (e.pointerId !== pid) return;
      try { layer.current!.releasePointerCapture(pid); } catch {}
      pid = -1; pending = false; dragging = false;
      render();
    };
    // стрелки под карточками: ряд плавно доезжает так, чтобы у левого края встала следующая/предыдущая карточка
    let navRaf = 0;
    let navIdx: number | null = null; // карточка, к которой ряд сейчас едет (быстрые клики складываются)
    nav.current = (dir) => {
      if (settled < 0.8) return;
      const { step, travel: tr, scroll: st } = sceneGeom(window.innerWidth, window.innerHeight);
      const maxIdx = Math.ceil(tr / step - 0.01);
      const offset = -clamp(-st * rail + drag, -tr, 0); // насколько ряд уже сдвинут влево, px
      const base = navIdx ?? (dir > 0 ? Math.floor(offset / step + 0.01) : Math.ceil(offset / step - 0.01));
      const idx = clamp(base + dir, 0, maxIdx);
      navIdx = idx;
      const target = clamp(clamp(-idx * step, -tr, 0) + st * rail, -(tr - st * rail), st * rail);
      const from = drag;
      const t0 = performance.now();
      cancelAnimationFrame(navRaf);
      const tick = (now: number) => {
        const u = Math.min(1, (now - t0) / 600);
        drag = from + (target - from) * (1 - Math.pow(1 - u, 3));
        render();
        if (u < 1) navRaf = requestAnimationFrame(tick);
        else navIdx = null;
      };
      navRaf = requestAnimationFrame(tick);
    };

    const key = (e: KeyboardEvent) => {
      if (settled < 0.8 || !pinned()) return;
      const step = railStep(window.innerWidth), tr = travel();
      if (e.key === "ArrowLeft") drag = clamp(drag + step, -(tr - scrollTravel() * rail), scrollTravel() * rail);
      else if (e.key === "ArrowRight") drag = clamp(drag - step, -(tr - scrollTravel() * rail), scrollTravel() * rail);
      else return;
      render();
    };

    // горизонтальный свайп мыши Apple / трекпада (и Shift + колесо) листает вставший ряд
    const wheel = (e: WheelEvent) => {
      if (settled < 0.8 || !pinned()) return;
      const dx = e.shiftKey && !e.deltaX ? e.deltaY : e.deltaX;
      if (Math.abs(dx) <= Math.abs(e.shiftKey ? 0 : e.deltaY)) return; // вертикаль — обычная прокрутка страницы
      e.preventDefault();
      (e as WheelEvent & { lenisStopPropagation?: boolean }).lenisStopPropagation = true; // Lenis не крутит страницу
      const unit = e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? window.innerWidth : 1;
      const tr = travel();
      cancelAnimationFrame(navRaf);
      navIdx = null;
      drag = clamp(drag - dx * unit, -(tr - scrollTravel() * rail), scrollTravel() * rail);
      render();
    };

    const l = layer.current!;
    window.addEventListener("wheel", wheel, { passive: false, capture: true }); // раньше Lenis
    l.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move, { passive: false });
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    window.addEventListener("keydown", key);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => {
      window.removeEventListener("wheel", wheel, { capture: true });
      l.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      window.removeEventListener("keydown", key);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      cancelAnimationFrame(raf);
      cancelAnimationFrame(navRaf);
    };
  }, []);

  return (
    <section id="shipped" ref={wrap} className="relative z-[45] w-full bg-cream" style={{ height: `${MOTION.sceneVh(MOTION.scrollCards)}vh` }}>
      <div className="sticky top-0 h-svh overflow-hidden">
        <SideLines />
        <LineGap gapRef={gap} className="z-[3]" />
        <div ref={titleLayer} className="pointer-events-none absolute inset-0 z-[1] flex justify-center pt-[10vh]" style={{ opacity: 0 }}>
          <div ref={title} className="origin-top will-change-transform" style={{ transform: "translateY(28px) scale(0.97)" }}>
            <Header />
          </div>
        </div>

        <div ref={layer} className="absolute inset-0 z-[4] touch-pan-y" style={{ pointerEvents: "none" }}>
          {shipped.items.map((item, i) => (
            <a
              key={i}
              href={item.href}
              {...(item.href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
              ref={(n) => { if (n) cards.current[i] = n; }}
              onClick={(e) => { if (moved.current) e.preventDefault(); }}
              onDragStart={(e) => e.preventDefault()}
              className={`absolute top-1/2 left-1/2 block will-change-transform ${CARD_CLASS} transition-[scale] duration-300 ease-out data-[hover=on]:hover:!z-[500] data-[hover=on]:hover:scale-[1.04]`}
              style={{ transform: "translate3d(0, 120vh, 0)" }}
            >
              <CardBody item={item} index={i} />
            </a>
          ))}
        </div>

        <div ref={cta} className="absolute inset-x-0 bottom-[6.5%] z-30 flex justify-center" style={{ opacity: 0, pointerEvents: "none" }}>
          <SliderArrows prevLabel={shipped.prev} nextLabel={shipped.next} onPrev={() => nav.current(-1)} onNext={() => nav.current(1)} prevRef={prevBtn} nextRef={nextBtn} />
        </div>
      </div>
    </section>
  );
}
