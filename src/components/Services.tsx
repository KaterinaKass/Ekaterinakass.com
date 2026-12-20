"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { UI } from "@/services";
import { useContent, useLocale } from "@/i18n/LocaleProvider";
import { toggleService, useBooking } from "@/lib/booking";
import { gsap, MOTION_OK, ScrollTrigger, useGsap } from "@/lib/gsap";
import { ContactForm } from "./ContactForm";
import { PlusCheck } from "./PlusCheck";
import { backOut, CARD_ENTER, cardJitter, LineGap, SideLines } from "./ShippedWork";
import { SliderArrows } from "./SliderArrows";

const DRAG_THRESHOLD = 5; // px до начала перетаскивания мышью
const RUBBER = 0.35; // сопротивление, когда ленту тянут за край
const ENTER_RISE = 0.9; // карточка въезжает снизу с расстояния 0.9 высоты экрана
const SCROLL_CARDS = 3; // как у «Work I've shipped»: прокрутка страницы листает ряд до 3-й карточки, дальше страница едет вниз
const PIN_VH = 1.2; // сколько экранов прокрутки уходит на это листание (0.6 экрана на карточку, как у проектов)

/**
 * Вид ленты, как у «Work I've shipped»: десктоп с мышью — "rail" (лента двигается трансформом, карточки
 * вылетают снизу с креном, ряд листается стрелками, мышью и тачпадом); телефон, тач и «меньше движения» —
 * "native" (обычная горизонтальная прокрутка со snap, без анимации появления).
 */
function readMode(): "rail" | "native" {
  const mq = (q: string) => window.matchMedia(q).matches;
  const touch = mq("(hover: none)") || mq("(pointer: coarse)") || navigator.maxTouchPoints > 0;
  return window.innerWidth >= 768 && !touch && !mq("(prefers-reduced-motion: reduce)") ? "rail" : "native";
}

let modeCache: "rail" | "native" | null = null;
const noop = () => () => {};

/**
 * Блок услуг по образцу intrepide.lu: заголовок и подзаголовок, под ними лента квадратных карточек,
 * ниже стрелки и текст в две колонки.
 * Десктоп: карточки 40vw, ч/б, при наведении цветные и название ярче, за курсором едет кружок «View work»,
 * стрелки под карточками. Телефон: карточки на всю ширину (−48px), сразу цветные, листание свайпом.
 */
/** Наведение на карточку услуги: координаты курсора для света и наклон иконки (только мышь). */
function spot(e: React.PointerEvent<HTMLElement>) {
  if (e.pointerType !== "mouse") return;
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width;
  const y = (e.clientY - r.top) / r.height;
  el.style.setProperty("--mx", `${x * 100}%`);
  el.style.setProperty("--my", `${y * 100}%`);
  el.style.setProperty("--ry", `${(x - 0.5) * 22}deg`);
  el.style.setProperty("--rx", `${(0.5 - y) * 22}deg`);
  el.style.setProperty("--tz", "30px");
}
function unspot(e: React.PointerEvent<HTMLElement>) {
  for (const k of ["--rx", "--ry", "--tz"]) e.currentTarget.style.removeProperty(k);
}

export function Services() {
  const { services } = useContent();
  const locale = useLocale();
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  // вид читается один раз после гидрации (на сервере — "native")
  const mode = useSyncExternalStore(noop, () => (modeCache ??= readMode()), () => "native" as const);
  const [edge, setEdge] = useState({ start: true, end: false });
  const picked = useBooking();
  const count = services.items.filter((s) => picked.includes(s.icon)).length;
  const [formOpen, setFormOpen] = useState(false);
  const closeForm = useCallback(() => setFormOpen(false), []);
  const nav = useRef<{ go: (dir: -1 | 1) => void }>({ go: () => {} });

  useEffect(() => {
    const t = track.current;
    if (!t) return;
    const cards = () => Array.from(t.querySelectorAll<HTMLElement>(".svc-card"));
    const pad = (side: "Left" | "Right") => parseFloat(getComputedStyle(t)[`padding${side}`]) || 0;
    const reduced = () => !window.matchMedia(MOTION_OK).matches;

    if (mode === "native") {
      // обычная прокрутка: стрелки (на планшете с мышью) листают scrollLeft
      const update = () => setEdge({ start: t.scrollLeft <= 4, end: t.scrollLeft >= t.scrollWidth - t.clientWidth - 4 });
      const nearest = () => {
        const x = t.scrollLeft + pad("Left");
        const list = cards();
        return list.reduce((b, c, i) => (Math.abs(c.offsetLeft - x) < Math.abs(list[b].offsetLeft - x) ? i : b), 0);
      };
      nav.current.go = (dir) => {
        const c = cards()[Math.max(0, Math.min(cards().length - 1, nearest() + dir))];
        t.scrollTo({ left: c.offsetLeft - pad("Left"), behavior: reduced() ? "auto" : "smooth" });
      };
      update();
      t.addEventListener("scroll", update, { passive: true });
      window.addEventListener("resize", update);
      return () => {
        t.removeEventListener("scroll", update);
        window.removeEventListener("resize", update);
      };
    }

    // ---- rail: лента двигается трансформом, карточки не обрезаются по высоте и могут вылетать снизу ----
    t.scrollLeft = 0;
    let x = 0;
    const maxShift = () => {
      const list = cards();
      const last = list[list.length - 1];
      return Math.max(0, last.offsetLeft + last.offsetWidth + pad("Right") - t.clientWidth);
    };
    const pos = (i: number) => Math.min(cards()[i].offsetLeft - pad("Left"), maxShift());
    const nearest = () => {
      const list = cards();
      return list.reduce((b, _, i) => (Math.abs(pos(i) + x) < Math.abs(pos(b) + x) ? i : b), 0);
    };
    const update = () => setEdge({ start: x >= -2, end: x <= -maxShift() + 2 });
    const apply = () => {
      gsap.set(t, { x });
      update();
    };
    let goal: number | null = null; // карточка, к которой лента едет после стрелки (быстрые клики складываются)
    const mover = { v: 0 };
    const tweenTo = (target: number) => {
      mover.v = x;
      gsap.to(mover, {
        v: target,
        duration: 0.8,
        ease: "power3.out",
        overwrite: true,
        onUpdate: () => {
          x = mover.v;
          apply();
        },
        onComplete: () => void (goal = null),
      });
    };
    const snap = () => {
      goal = null;
      tweenTo(-pos(nearest()));
    };
    nav.current.go = (dir) => {
      const n = cards().length;
      let i = goal ?? nearest();
      // следующая карточка, у которой позиция действительно другая (в конце позиции упираются в край)
      do i += dir;
      while (i > 0 && i < n - 1 && pos(i) === pos(i - dir));
      goal = Math.max(0, Math.min(n - 1, i));
      tweenTo(-pos(goal));
    };
    const clampRubber = (v: number) => {
      const min = -maxShift();
      if (v > 0) return v * RUBBER;
      if (v < min) return min + (v - min) * RUBBER;
      return v;
    };

    // перетаскивание мышью
    let pid = -1;
    let pending = false;
    let dragging = false;
    let sx = 0;
    let sy = 0;
    let x0 = 0;
    const down = (e: PointerEvent) => {
      if (e.button !== 0) return;
      pid = e.pointerId;
      pending = true;
      dragging = false;
      sx = e.clientX;
      sy = e.clientY;
      x0 = x;
    };
    const move = (e: PointerEvent) => {
      if (e.pointerId !== pid) return;
      const dx = e.clientX - sx;
      const dy = e.clientY - sy;
      if (pending) {
        if (Math.abs(dx) < DRAG_THRESHOLD && Math.abs(dy) < DRAG_THRESHOLD) return;
        pending = false;
        if (Math.abs(dy) > Math.abs(dx)) return void (pid = -1); // вертикаль — это прокрутка страницы
        dragging = true;
        gsap.killTweensOf(mover);
        goal = null;
        t.dataset.drag = "on";
        try {
          t.setPointerCapture(pid);
        } catch {}
      }
      if (!dragging) return;
      e.preventDefault();
      x = clampRubber(x0 + dx);
      apply();
    };
    const up = (e: PointerEvent) => {
      if (e.pointerId !== pid) return;
      pid = -1;
      if (!dragging) return;
      dragging = false;
      delete t.dataset.drag;
      snap();
      // клик после перетаскивания не должен открывать ссылку
      const block = (ev: MouseEvent) => {
        ev.preventDefault();
        ev.stopPropagation(); // и не должен нажимать кнопку «Add»
      };
      t.addEventListener("click", block, { capture: true, once: true });
      setTimeout(() => t.removeEventListener("click", block, { capture: true }), 0);
    };
    // горизонтальная прокрутка тачпадом
    let wheelTimer = 0;
    const wheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      gsap.killTweensOf(mover);
      goal = null;
      x = clampRubber(x - e.deltaX);
      apply();
      clearTimeout(wheelTimer);
      wheelTimer = window.setTimeout(snap, 140);
    };
    const resize = () => {
      x = -pos(nearest());
      apply();
    };

    // прокрутка страницы листает ряд: секция закрепляется, пока ряд не доедет до 3-й карточки.
    // Сдвиг от прокрутки складывается с тем, что пользователь натянул мышью/тачпадом.
    let so = 0;
    const scrollDist = () => {
      const list = cards();
      const c = list[Math.min(SCROLL_CARDS - 1, list.length - 1)];
      return Math.min(maxShift(), Math.max(0, c.offsetLeft + c.offsetWidth + pad("Right") - t.clientWidth));
    };
    const section = t.closest("section")!;
    const pin = ScrollTrigger.create({
      trigger: section.querySelector(".svc-track"),
      start: "center center",
      end: () => `+=${window.innerHeight * PIN_VH}`,
      pin: section,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        const next = -self.progress * scrollDist();
        if (dragging) return void (so = next);
        gsap.killTweensOf(mover);
        goal = null;
        x = Math.max(-maxShift(), Math.min(0, x + (next - so)));
        so = next;
        apply();
      },
    });

    t.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move, { passive: false });
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    t.addEventListener("wheel", wheel, { passive: false });
    window.addEventListener("resize", resize);
    apply();
    return () => {
      pin.kill();
      clearTimeout(wheelTimer);
      t.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      t.removeEventListener("wheel", wheel);
      window.removeEventListener("resize", resize);
      gsap.set(t, { clearProps: "transform" });
    };
  }, [mode]);

  // появление карточек как у «Work I've shipped»: по прокрутке каждая вылетает снизу с креном и сдвигом вбок,
  // масштаб 0.92 → 1, доезжает с лёгким перелётом; следующая стартует чуть позже. Только в режиме rail.
  useEffect(() => {
    const el = root.current;
    if (mode !== "rail" || !el) return;
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".svc-card", el);
      const tl = gsap.timeline({
        defaults: { ease: backOut },
        scrollTrigger: { trigger: el.querySelector(".svc-track"), start: "top 95%", end: "bottom 85%", scrub: true, invalidateOnRefresh: true },
      });
      // заголовок: проявляется и поднимается на 28px с масштабом 0.97 → 1, как у «Work I've shipped»
      gsap.from(el.querySelector(".svc-head"), {
        autoAlpha: 0,
        y: 28,
        scale: 0.97,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: { trigger: el.querySelector(".svc-head"), start: "top 85%" },
      });
      // ряд приземляется, как только целиком виден на экране (end: низ ряда на 85% высоты экрана).
      // все карточки должны приземлиться к 0.8 фазы: иначе последняя ещё летит (выше остальных), когда прокрутка останавливается
      const stagger = Math.min(CARD_ENTER.stagger, (0.8 - CARD_ENTER.start - CARD_ENTER.dur - 0.06) / Math.max(1, cards.length - 1));
      cards.forEach((card, k) => {
        const j = cardJitter(k);
        gsap.set(card, { zIndex: (cards.length - k) * 20 });
        tl.fromTo(
          card,
          { y: () => window.innerHeight * ENTER_RISE, x: j.x, rotation: j.rot, scale: CARD_ENTER.scaleFrom },
          { y: 0, x: 0, rotation: 0, scale: 1, duration: CARD_ENTER.dur + j.dur },
          CARD_ENTER.start + stagger * k,
        );
      });
      tl.to({}, { duration: Math.max(0, 1 - tl.duration()) }); // общая длина фазы — 1, как у сцены проектов
    }, el);
    return () => ctx.revert();
  }, [mode]);

  useGsap(root, ({ q, root }) => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      gsap.from(q(".svc-outro > *"), {
        y: 30,
        autoAlpha: 0,
        stagger: 0.1,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: { trigger: q(".svc-outro")[0], start: "top 85%" },
      });
    });
  });

  return (
    // z-[45] — выше общих линий рамки (FrameLines, z-40), как у «Work I've shipped»: карточки лежат поверх линий,
    // а свои линии (SideLines) блок рисует под карточками
    <div ref={root} className="relative z-[45]">
      <section id="services" className="relative w-full overflow-hidden bg-cream pt-16 pb-24 md:pt-[120px] md:pb-[160px]">
        <SideLines />
        {/* заголовок и подзаголовок — тем же стилем, что у «Work I've shipped» */}
        <div className="svc-head relative z-[3] px-6 text-center md:px-[5%]">
          <h2 className="font-display text-[32px] leading-none text-ink uppercase md:text-[clamp(40px,4.4vw,64px)]">{services.title}</h2>
          <p className="mx-auto mt-4 max-w-[560px] text-[16px] leading-[1.35] text-ink md:mt-6 md:text-[20px]">{services.subtitle}</p>
        </div>

        {/* лента карточек */}
        <div className="svc-slider relative z-[3] mt-10 md:mt-[60px]">
          {/* разрыв боковых линий на высоту ряда (линии не перечёркивают карточки) */}
          <LineGap className="-inset-y-7 -z-10" />
          <div
            ref={track}
            data-mode={mode}
            className="svc-track flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain scroll-px-6 px-6 [scrollbar-width:none] data-[drag=on]:cursor-grabbing data-[drag=on]:select-none data-[mode=rail]:cursor-grab data-[mode=rail]:snap-none data-[mode=rail]:overflow-visible md:gap-6 md:scroll-px-[5%] md:px-[5%] [&::-webkit-scrollbar]:hidden"
          >
            {services.items.map((s, i) => (
              // карточка целиком ведёт к работам (ссылка растянута на всю карточку), поверх неё — кнопка «Add»
              <div
                key={s.icon}
                className="svc-card group relative block aspect-[4/3] w-[86vw] shrink-0 snap-start overflow-hidden rounded-2xl border border-white/[6%] bg-[#17161d] select-none has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-accent md:w-[35vw]"
                style={{ backgroundImage: "radial-gradient(60% 70% at 78% 30%, rgba(3,136,238,.2), transparent 70%), radial-gradient(50% 60% at 100% 100%, rgba(3,136,238,.1), transparent 70%)" }}
                onPointerMove={spot}
                onPointerLeave={unspot}
              >
                {/* тёмная карточка с мягким синим свечением, стеклянная 3D-иконка справа, текст слева снизу.
                    Наведение: синий свет идёт за курсором, край карточки подсвечивается рядом с курсором, иконка наклоняется к мыши */}
                {/* сетка, как в первом экране: сверху карточки, к названию плавно уходит в фон */}
                <span aria-hidden className="pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black_0%,black_25%,transparent_70%)]" style={{ backgroundImage: "linear-gradient(to right, rgba(255,255,255,.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,.07) 1px, transparent 1px)", backgroundSize: "1.92vw 1.92vw" }} />
                <span aria-hidden className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 md:group-hover:opacity-100" style={{ background: "radial-gradient(380px circle at var(--mx,70%) var(--my,30%), rgba(3,136,238,.32), transparent 65%)" }} />
                <span aria-hidden className="pointer-events-none absolute inset-0 rounded-2xl p-px opacity-0 transition-opacity duration-500 md:group-hover:opacity-100" style={{ background: "radial-gradient(240px circle at var(--mx,70%) var(--my,30%), rgba(140,200,255,.95), transparent 70%)", WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)", WebkitMaskComposite: "xor", maskComposite: "exclude" }} />
                <span aria-hidden className="pointer-events-none absolute top-[6%] right-[4%] w-[50%] mix-blend-screen [perspective:700px]">
                  <img
                    src={`/images/services/${s.icon}.webp`}
                    alt=""
                    draggable={false}
                    className="block w-full transition-[transform,filter] duration-300 ease-out md:group-hover:brightness-125"
                    style={{ transform: "rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg)) translateZ(var(--tz,0px))" }}
                  />
                </span>
                <span aria-hidden className="pointer-events-none absolute top-5 left-5 font-mono text-[12px] tracking-[0.08em] text-cream/60 md:top-6 md:left-6">{String(i + 1).padStart(2, "0")}</span>
                <a href={services.hoverHref} draggable={false} aria-label={`${s.title}: ${services.hoverCta}`} className="absolute inset-0 rounded-2xl outline-none" />
                <div className="pointer-events-none absolute right-5 bottom-5 left-5 md:right-6 md:bottom-6 md:left-6">
                  <h3 className="font-display text-[clamp(20px,6.4vw,26px)] leading-[1.05] text-cream uppercase md:text-[clamp(24px,2.3vw,36px)]">{s.title}</h3>
                  {/* строка тегов высотой с кнопку «Add» справа: название всегда над кнопкой и может занять всю ширину */}
                  <p className="mt-2 flex min-h-11 items-center pr-[124px] text-[13px] leading-snug text-cream/55 md:text-[14px]">{s.tags}</p>
                </div>
                <button
                  type="button"
                  onClick={() => toggleService(s.icon)}
                  aria-label={`${picked.includes(s.icon) ? services.booking.removeLabel : services.booking.addLabel} ${s.title}`}
                  className={`absolute right-5 bottom-5 flex h-11 cursor-pointer items-center gap-2 rounded-full border px-4 text-[15px] leading-none font-medium transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent md:right-6 md:bottom-6 ${
                    picked.includes(s.icon) ? "border-cream bg-cream text-ink" : "border-cream/35 bg-ink/60 text-cream hover:border-cream"
                  }`}
                >
                  <PlusCheck on={picked.includes(s.icon)} />
                  {picked.includes(s.icon) ? services.booking.added : services.booking.add}
                </button>
              </div>
            ))}
          </div>

          {/* один ряд по краям карточек: слева заказ (кнопка открывает форму с выбранными услугами), справа стрелки (только десктоп) */}
          <div className="svc-bar mt-5 flex items-center justify-between gap-6 px-6 md:mt-6 md:px-[5%]">
            <div className="flex min-w-0 flex-1 items-center gap-4 md:gap-3">
              <button
                type="button"
                aria-haspopup="dialog"
                onClick={() => setFormOpen(true)}
                className="group flex h-12 cursor-pointer items-center justify-between gap-3 rounded-full bg-ink pr-1.5 pl-5 max-md:h-14 max-md:w-full max-md:pl-6 md:shrink-0 text-[16px] leading-none font-medium text-cream transition-colors duration-300 hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                {services.booking.cta}
                <span className="grid size-9 place-items-center rounded-full bg-cream text-[15px] font-semibold text-ink">
                  {count || (
                    <svg aria-hidden viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-4">
                      <path d="M3 11h16M12 4l7 7-7 7" />
                    </svg>
                  )}
                </span>
              </button>
              {/* планшет и десктоп: вторая кнопка — контурная, как стрелки справа; на телефоне вместо неё ссылка под текстом */}
              <Link
                href={UI[locale].servicesPath}
                className="hidden h-12 shrink-0 items-center rounded-full border border-ink px-5 text-[16px] leading-none font-medium whitespace-nowrap text-ink transition-colors duration-300 hover:bg-ink hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent md:flex"
              >
                {services.allLink}
              </Link>
              {/* выбранные услуги: на узких экранах их число видно в кружке кнопки, список читает только скринридер */}
              <p aria-live="polite" className="line-clamp-2 min-w-0 text-[15px] leading-[1.35] text-muted max-lg:sr-only">
                {services.items.filter((s) => picked.includes(s.icon)).map((s) => s.title).join(" · ")}
              </p>
            </div>
            <SliderArrows
              prevLabel={services.prev}
              nextLabel={services.next}
              onPrev={() => nav.current.go(-1)}
              onNext={() => nav.current.go(1)}
              prevDisabled={edge.start}
              nextDisabled={edge.end}
            />
          </div>
        </div>

        {/* ниже текст в две колонки */}
        <div className="svc-outro relative z-[3] mx-auto mt-10 max-w-[812px] px-6 md:mt-16 md:max-lg:max-w-none md:max-lg:px-[calc(5%+26px)]">
          <p className="w-full gap-6 text-[16px] leading-[1.45] text-ink md:columns-2 md:text-[18px]">{services.outro}</p>
          <p className="mt-6 text-[16px] md:hidden">
            <Link href={UI[locale].servicesPath} className="text-ink underline decoration-accent decoration-2 underline-offset-4 transition-colors hover:text-accent">{services.allLink}</Link>
          </p>
        </div>
      </section>
      <ContactForm open={formOpen} onClose={closeForm} />
    </div>
  );
}
