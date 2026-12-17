"use client";

import { useCallback, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { useContent } from "@/i18n/LocaleProvider";
import { gsap, MOTION_OK, useGsap } from "@/lib/gsap";
import { SplitChars } from "./SplitChars";
import { PixelAssemble } from "./PixelAssemble";
import { ContactForm } from "./ContactForm";
import { attachNameHover, HOVER_MQ } from "@/lib/nameHover";


/** Выравнивание оптического размера: на сетке 24 Instagram — 16, LinkedIn — 18, «@» — круг 20.
 *  Квадраты приводим к 17.6, круг к 18.2 (круг выглядит меньше квадрата той же ширины); линия остаётся 2. */
const ICON_SCALE = { instagram: 1.1, linkedin: 0.978, mail: 0.91, x: 0.978 } as const;

/** Иконки соцсетей как в референсе: 48px, контурные знаки (сетка 24, линия 2) без круга вокруг. */
function Icon({ name }: { name: keyof typeof ICON_SCALE }) {
  const k = ICON_SCALE[name];
  return (
    <svg
      width="48"
      height="48"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      // эффект наведения — на самом значке, а не на ссылке: у ссылки прозрачность анимирует GSAP
      className="transition-opacity group-hover:opacity-70"
    >
      <g transform={`translate(12 12) scale(${k}) translate(-12 -12)`} strokeWidth={2 / k}>
      {name === "instagram" && (
        <>
          <path d="M4 8a4 4 0 0 1 4 -4h8a4 4 0 0 1 4 4v8a4 4 0 0 1 -4 4h-8a4 4 0 0 1 -4 -4z" />
          <path d="M9 12a3 3 0 1 0 6 0a3 3 0 0 0 -6 0" />
          <path d="M16.5 7.5v.01" />
        </>
      )}
      {name === "linkedin" && (
        <>
          <path d="M8 11v5" />
          <path d="M8 8v.01" />
          <path d="M12 16v-5" />
          <path d="M16 16v-3a2 2 0 1 0 -4 0" />
          <path d="M3 7a4 4 0 0 1 4 -4h10a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-10a4 4 0 0 1 -4 -4z" />
        </>
      )}
      {name === "x" && (
        <>
          {/* рамка — как у LinkedIn; знак X внутри — контуром, линия тоньше рамки, чтобы не сливался в пятно */}
          <path d="M3 7a4 4 0 0 1 4 -4h10a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-10a4 4 0 0 1 -4 -4z" />
          <g strokeWidth={1.5 / k}>
            <path d="M7.5 7.5h2.4l6.6 9h-2.4z" />
            <path d="M7.6 16.5l3.6 -3.9m1.6 -1.7l3.6 -3.4" />
          </g>
        </>
      )}
      {name === "mail" && (
        <>
          <circle cx="12" cy="12" r="4" />
          <path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8" />
        </>
      )}
      </g>
    </svg>
  );
}

/** Амплитуда покачивания персонажа на десктопе, px (вверх и вниз от центра). */
const AVATAR_BOB = 6;

// кнопка с обводкой на синем: размеры как у CTA сайта. При наведении снизу поднимается светлая «волна» с округлым краем,
// надпись прокручивается вверх на свою копию, значок слегка поворачивается. Слева отступ на 2px меньше:
// у значков внутри 20px-рамки есть пустое поле, и без этой поправки содержимое визуально съезжает вправо.
const OUTLINE_BTN =
  "group/btn relative isolate inline-flex items-center justify-center gap-2.5 sm:justify-start overflow-hidden rounded-full border border-cream/70 py-[19px] pr-6 md:py-[14px] pl-[22px] text-[16px] leading-none font-medium text-cream transition-[border-color,color] duration-500 ease-[cubic-bezier(.22,1,.36,1)] hover:border-cream hover:text-accent focus-visible:border-cream focus-visible:text-accent motion-reduce:duration-0 md:text-[clamp(16px,1.1vw,20px)]";

const BTN_EASE = "transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:duration-0";

/** Содержимое кнопки футера: заливка-волна, значок и надпись, которая при наведении сменяется своей копией снизу. */
function OutlineBtnInner({ icon, label }: { icon: ReactNode; label: string }) {
  return (
    <>
      <span
        aria-hidden
        className={`absolute top-full left-[-15%] -z-10 h-[300%] w-[130%] rounded-[50%] bg-cream group-hover/btn:-translate-y-[75%] group-focus-visible/btn:-translate-y-[75%] ${BTN_EASE}`}
      />
      <span className={`inline-flex group-hover/btn:-rotate-12 group-hover/btn:scale-110 ${BTN_EASE}`}>{icon}</span>
      {/* поле 0.15em сверху и снизу, чтобы хвосты букв (p, y) не обрезались; −0.05em поднимает надпись к оптическому центру:
          строчных букв больше, и без сдвига текст кажется ниже значка */}
      <span className="relative -top-[0.05em] -my-[0.15em] overflow-hidden">
        <span className={`block py-[0.15em] group-hover/btn:-translate-y-full group-focus-visible/btn:-translate-y-full ${BTN_EASE}`}>{label}</span>
        <span aria-hidden className={`absolute inset-0 block translate-y-full py-[0.15em] group-hover/btn:translate-y-0 group-focus-visible/btn:translate-y-0 ${BTN_EASE}`}>
          {label}
        </span>
      </span>
    </>
  );
}

/** Значок конверта — тем же контурным стилем, что WhatsApp. */
function EnvelopeIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M3 7a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-10z" />
      <path d="M3 7l9 6l9 -6" />
    </svg>
  );
}

/** Значок WhatsApp контуром — тем же стилем, что иконки соцсетей (линия 2, скруглённые концы). */
function WhatsAppIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M3 21l1.65 -3.8a9 9 0 1 1 3.4 2.9l-5.05 .9" />
      <path d="M9 10a.5 .5 0 0 0 1 0v-1a.5 .5 0 0 0 -1 0v1a5 5 0 0 0 5 5h1a.5 .5 0 0 0 0 -1h-1a.5 .5 0 0 0 0 1" />
    </svg>
  );
}

/** Финальный синий экран: большое имя, аватар, призыв и контакты. */
export function Footer() {
  const { footer, hero } = useContent();
  const root = useRef<HTMLElement>(null);
  const nameBox = useRef<HTMLDivElement>(null);
  const [formOpen, setFormOpen] = useState(false);
  const closeForm = useCallback(() => setFormOpen(false), []);

  useGsap(root, ({ q }) => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const st = { trigger: root.current, start: "top 60%" };
      const tl = gsap.timeline({ scrollTrigger: st });
      tl.from(q(".footer-name-char"), { yPercent: 115, stagger: 0.035, duration: 1, ease: "power4.out" })
        .from(q(".footer-big-char"), { yPercent: 115, stagger: 0.015, duration: 0.7, ease: "power3.out" }, 0.4)
        .from(q(".footer-lead-word"), { yPercent: 110, stagger: 0.04, duration: 0.6 }, 0.4)
        .from(q(".footer-social"), { y: 20, opacity: 0, stagger: 0.08, duration: 0.6 }, 0.6)
        .from(".footer-rule", { scaleX: 0, duration: 1.2, ease: "expo.out" }, 0.3);

      // после появления имени включаем на нём ту же «лупу», что в первом блоке (только десктоп с мышью)
      let detach: (() => void) | undefined;
      tl.call(() => {
        const name = root.current?.querySelector<HTMLElement>(".footer-name");
        if (name && window.matchMedia(HOVER_MQ).matches) detach = attachNameHover(name, ".footer-name-char");
      });

      // персонаж слегка покачивается только на десктопе; на мобильном стоит на месте, как в референсе
      // (сборку из пикселей делает PixelAssemble). Качается внутренний холст, а не обёртка: у обёртки центрирование
      // в процентах (−50%), GSAP переписал бы его в пиксели, и после смены высоты блока персонаж съезжал бы вниз/вверх.
      // Амплитуда ±AVATAR_BOB px укладывается в запас по высоте, поэтому фигура не выходит за блок с именем.
      if (window.matchMedia("(min-width: 768px)").matches)
        gsap.fromTo(
          ".footer-avatar",
          { y: AVATAR_BOB },
          { y: -AVATAR_BOB, duration: 2.2, ease: "sine.inOut", yoyo: true, repeat: -1, delay: 2.5 },
        );

      return () => detach?.();
    });
  });

  return (
    <footer ref={root} id="contact" className="bg-dots-fade relative z-10 flex min-h-svh w-full flex-col overflow-hidden text-cream">
      {/* имя по центру, персонаж по центру поверх него; на мобильном имя шире экрана и обрезается, как в референсе */}
      <div className="relative flex flex-1 items-center justify-center pt-14 pb-4 md:pt-24 md:pb-0">
        {/* размеры как в референсе: на мобильном строки шире экрана (~140%), на десктопе ~76% ширины */}
        {/* обёртка имени — опора для персонажа: он по высоте ровно в блок с именем и не выходит за него
            (на десктопе с запасом под покачивание) */}
        <div ref={nameBox} className="relative">
        <p className="footer-name font-display cursor-default text-center text-[26vw] leading-[0.9] whitespace-nowrap text-[#009AF7] uppercase select-none md:text-[16.5vw] lg:text-[clamp(40px,14vw,240px)]">
          <span className="flex justify-center"><SplitChars text={hero.firstLine} charClass="footer-name-char" /></span>
          <span className="flex justify-center"><SplitChars text={hero.secondLine} charClass="footer-name-char" /></span>
        </p>
        {/* на мобильном персонаж на 24% выше блока с именем (так футер целиком влезает в экран iPhone), с md — на 40%, чтобы его было лучше видно */}
        <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-[55%] -translate-y-1/2 h-[124%] md:h-[140%] lg:h-[min(118%,calc(100svh-376px))]" style={{ "--bob": `${AVATAR_BOB}px` } as CSSProperties}>
          <PixelAssemble
            src={footer.avatar}
            aspect={footer.avatarAspect}
            wideOnMobile
            band={nameBox}
            className="footer-avatar block h-full w-auto"
          />
        </div>
        </div>
      </div>

      <div className="footer-rule mx-[5%] hidden h-px md:block origin-left bg-cream/30" />

      {/* на десктопе контент отодвинут от вертикальных линий, как в референсе */}
      <div className="mx-[5%] flex flex-col items-center gap-7 pt-4 pb-5 md:flex-row md:items-start md:justify-between md:gap-8 md:py-8 md:px-[clamp(24px,3.5vw,56px)]">
        <div className="text-center md:text-left">
          <p className="mb-2 flex justify-center gap-[0.3em] overflow-hidden text-[14px] md:justify-start md:-mt-[0.15em] md:text-[clamp(14px,calc(2vw-2px),46px)] md:leading-[1.3]">
            {footer.lead.split(" ").map((w, i) => (
              <span key={i} className="footer-lead-word inline-block">{w}</span>
            ))}
          </p>
          {/* шрифт шире, чем Trobika в референсе, поэтому кегль чуть меньше: строки получаются той же ширины (28px на мобильном) */}
          <h3 className="font-wide text-[28px] leading-none text-cream md:text-[clamp(30px,3.4vw,80px)]">
            {footer.big.map((line, i) => (
              <span key={i} className="block">
                <SplitChars text={line} charClass="footer-big-char" />
              </span>
            ))}
          </h3>
        </div>

        <div className="flex w-full flex-col items-center gap-6 md:w-auto md:items-end md:gap-5">
          <div className="flex w-full flex-col items-center gap-4 md:w-auto md:items-end md:gap-2.5">
            {/* две кнопки с обводкой: форма и WhatsApp; на телефоне одна под другой. С 640px — сетка из двух равных колонок:
                кнопки одной ширины, значок и надпись прижаты влево, поэтому начинаются в одном месте */}
            <div className="flex w-full flex-col items-stretch gap-3 sm:grid sm:grid-cols-2">
              <button type="button" onClick={() => setFormOpen(true)} aria-haspopup="dialog" className={OUTLINE_BTN}>
                <OutlineBtnInner icon={<EnvelopeIcon />} label={footer.reachOut} />
              </button>
              <a href={footer.whatsapp.href} target="_blank" rel="noopener noreferrer" className={OUTLINE_BTN}>
                <OutlineBtnInner icon={<WhatsAppIcon />} label={footer.whatsapp.label} />
              </a>
            </div>
            {/* на телефоне скрыт, чтобы футер целиком влезал в экран. Мелкий текст — как подпись «Designed in Figma» ниже; почта — ссылка mailto тем же стилем, что и текст */}
            <p className="hidden text-[12px] text-cream/80 md:block md:text-[18px]">
              {footer.orEmail}
              <a href={`mailto:${footer.email}`} className="transition-opacity hover:opacity-70">
                {footer.email}
              </a>
            </p>
          </div>
          <div className="flex gap-5">
            {footer.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                {...(s.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="footer-social group block size-12 rounded-full text-cream"
              >
                <Icon name={s.icon} />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-[5%] flex justify-between py-4 md:border-t md:border-cream/20 text-[12px] text-cream/80 md:px-[clamp(24px,3.5vw,56px)] md:text-[18px]">
        <span>
          {footer.creditLeft[0]}
          <b className="font-semibold text-cream">{footer.creditLeft[1]}</b>
        </span>
        <span>
          {footer.creditRight[0]}
          <b className="font-semibold text-cream">{footer.creditRight[1]}</b>
        </span>
      </div>

      <ContactForm open={formOpen} onClose={closeForm} />
    </footer>
  );
}
