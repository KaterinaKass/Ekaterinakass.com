"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { RevealScope } from "../RevealScope";
import { VisitButton } from "../CaseShell";
import { Logo } from "./Logo";
import { SignDemo } from "./SignDemo";

/*
 * Концепт S-Net Business — сетка скруглённых плиток на чёрном фоне.
 * Экраны, видео и иконки рендерятся скриптами из design/snet-business и лежат в public/images/cases/snet.
 */
const DIR = "/images/cases/snet/";
const URL = "https://www.spuerkeess.lu/en/professionals/s-net-business/";

const TILE = "relative overflow-hidden rounded-[4px] md:rounded-[6px]";
const PAD = "p-6 md:p-10 lg:p-12";

/** Видео на всю плитку: сначала заставка, файл грузится за экран до появления, играет только пока виден. При reduced motion — заставка. */
function TileVideo({ name, alt, position = "center", priority = false, sizes }: { name: string; alt: string; position?: string; priority?: boolean; sizes: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [load, setLoad] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const v = ref.current!;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    v.muted = true;
    const near = new IntersectionObserver(([e]) => e.isIntersecting && setLoad(true), { rootMargin: "100% 0px" });
    near.observe(v);
    return () => near.disconnect();
  }, []);

  useEffect(() => {
    if (!load) return;
    const v = ref.current!;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()));
    io.observe(v);
    return () => io.disconnect();
  }, [load]);

  return (
    <>
      <Image src={`${DIR}${name}-v2-poster.jpg`} alt={alt} fill priority={priority} sizes={sizes} className="object-cover" style={{ objectPosition: position }} />
      <video
        ref={ref}
        src={load ? `${DIR}${name}-v2.mp4` : undefined}
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden
        tabIndex={-1}
        onPlaying={() => setReady(true)}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${ready ? "opacity-100" : "opacity-0"}`}
        style={{ objectPosition: position }}
      />
    </>
  );
}

const PATHS = [
  "M4 11 12 4l8 7v9h-5v-6H9v6H4z", "M4 8h13m-4-4 4 4-4 4M20 16H7m4-4-4 4 4 4", "M5 20v-9M12 20V4M19 20v-6", "M3 6h18v12H3zM3 10h18M7 15h3",
  "M6 3h8l4 4v14H6zM14 3v4h4M9 13h6M9 17h6", "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 21c0-4 4-6 8-6s8 2 8 6", "M4 20l1-5L16 4l4 4L9 19zM13 7l4 4", "M12 16V4M7 9l5-5 5 5M4 20h16",
  "M6 17v-6a6 6 0 0 1 12 0v6l2 2H4zM10 21h4", "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 7v5l3 2", "M6 11h12v10H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3M12 15v2", "M12 3l8 3c0 7-3 12-8 15-5-3-8-8-8-15z",
  "M4 6h16v15H4zM4 10h16M8 3v5M16 3v5", "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14ZM16 16l5 5", "M12 4 2.5 20h19zM12 10v4M12 17v.1", "M5 12.5l4.5 4.5L19 7",
  "M17 7a6.5 6.5 0 1 0 0 10M4 10.5h9M4 13.5h8", "M12 4v12M7 11l5 5 5-5M4 20h16", "M5 7h14M5 12h14M5 17h14M9 5v4M15 10v4M8 15v4", "M14 4h5v16h-5M4 12h11M11 8l4 4-4 4",
];

const FLOW = ["Alert: payments to sign", "Open the To sign list", "Check names and amounts", "Select one or several", "See the balance after", "Sign once for all", "Payments go out before cut-off"];

const DARK = [
  ["ten", "Ten percent offer with a Spuerkeess card and a gift box"],
  ["candles", "Trading candles, silver and gold"],
  ["bitcoin", "Bitcoin coin held by chains"],
  ["coins", "Gold and silver coins"],
  ["safe", "Safe with gold bars"],
  ["analytics", "Laptop with charts"],
  ["cash", "Open case full of cash"],
  ["lock", "Padlock"],
];
const LIGHT = [
  ["plane", "Plane above a metallic Spuerkeess card and a suitcase"],
  ["qr", "Black card, receipt with a QR code and switches"],
  ["paint", "Card, paint can, brush and colour swatches"],
  ["toggle", "Switches and gears"],
  ["percent", "Percent sign and coins"],
  ["calendar", "Calendar, payment date"],
  ["sign", "Signing a document"],
  ["shield", "Shield and key"],
];

function IconTile({ name, label, dark }: { name: string; label: string; dark: boolean }) {
  const img = useRef<HTMLImageElement>(null);
  const [attempt, setAttempt] = useState(0);
  const timer = useRef(0);

  // Сеть иногда теряет один файл из шестнадцати: плитка запрашивает его снова, до пяти раз
  const retry = () => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setAttempt((n) => Math.min(n + 1, 5)), 300 * (attempt + 1));
  };
  useEffect(() => {
    // ошибка могла случиться раньше, чем React подключил onError
    const el = img.current;
    if (el?.complete && el.naturalWidth === 0) timer.current = window.setTimeout(() => setAttempt(1), 300);
    return () => window.clearTimeout(timer.current);
  }, []);

  return (
    <figure className={`group relative aspect-square overflow-hidden rounded-[3px] md:rounded-[4px] ${dark ? "bg-[#0b1017] text-white" : "bg-[#f1f4f8] text-[#003060]"}`}>
      <Image
        ref={img}
        src={`${DIR}icon-${name}-v6.webp${attempt ? `?r=${attempt}` : ""}`}
        onError={retry}
        alt={`3D icon: ${label}`}
        fill
        // без ленивой загрузки и без обработки на сервере: плитка не должна оставаться пустой
        unoptimized
        loading="eager"
        className="object-cover transition-transform duration-700 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-[1.06]"
      />
      <Logo className="absolute bottom-[6%] left-1/2 h-auto w-[34%] -translate-x-1/2 md:w-[28%]" />
    </figure>
  );
}

const IconSet = ({ items, dark }: { items: string[][]; dark: boolean }) => (
  <div className={`${TILE} p-3 md:p-6 lg:p-8 ${dark ? "bg-[#DE0000]" : "bg-[#003060]"}`}>
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5">
      {items.map(([n, l]) => (
        <IconTile key={n} name={n} label={l} dark={dark} />
      ))}
    </div>
  </div>
);

const Points = ({ title, items }: { title: string; items: ReactNode[] }) => (
  <div>
    <h3 className="text-[18px] font-semibold md:text-[20px]">{title}</h3>
    <ul className="mt-3 grid gap-2.5 text-[16px] leading-[1.5] text-[#34485d] md:text-[17px]">
      {items.map((it, i) => (
        <li key={i} className="flex gap-3">
          <span className="mt-[0.62em] size-1.5 shrink-0 rounded-full bg-[#DE0000]" />
          <span>{it}</span>
        </li>
      ))}
    </ul>
  </div>
);

const HALF = "(min-width: 768px) 48vw, 96vw";

export function SnetCase() {
  return (
    <article lang="en" className="relative z-10 bg-black px-3 pt-20 pb-3 md:px-5 md:pt-24 md:pb-5 lg:pt-28">
      <RevealScope className="mx-auto grid max-w-[1800px] gap-3 md:grid-cols-2 md:gap-5">
        {/* первый экран: название и монитор */}
        <header className={`${TILE} bg-[#001c3a] text-white max-md:flex max-md:flex-col md:col-span-2 md:aspect-[16/9] md:max-h-[calc(100svh-8.5rem)] md:w-full`}>
          <div className="relative w-full max-md:order-2 max-md:aspect-square md:absolute md:inset-0">
            <TileVideo name="monitor" alt="A monitor with the S-Net Business payment screen turning around" position="93% 50%" priority sizes="(min-width: 768px) 96vw, 180vw" />
          </div>
          <div className="relative flex flex-col p-6 max-md:pb-0 md:h-full md:w-[48%] md:p-10 lg:p-14">
            <Logo className="h-8 w-auto self-start md:h-10" />
            <h1 className="mt-10 text-[clamp(52px,7.6vw,148px)] leading-[0.9] font-semibold tracking-[-0.055em] md:mt-auto">
              S-Net
              <br />
              Business
            </h1>
            <p className="mt-5 max-w-[440px] text-[18px] text-balance leading-[1.4] text-white/85 md:mt-6 md:text-[21px]">Signing company payments on one screen. A personal design concept.</p>
          </div>
        </header>

        {/* задача */}
        <div className={`${TILE} rv grid min-h-[280px] place-items-center bg-[#DE0000] md:min-h-[420px]`}>
          <Logo word={false} className="w-[46%] max-w-[300px]" />
        </div>
        <div className={`${TILE} ${PAD} rv flex items-center bg-white text-[#0b2545]`}>
          <p className="text-[21px] leading-[1.4] tracking-[-0.01em] md:text-[clamp(20px,1.9vw,32px)]">
            Sofia owns a small company in Luxembourg. Three payments need a second signature before the bank&rsquo;s cut-off. She opens S-Net Business, checks who gets paid and how much, and signs.
          </p>
        </div>

        {/* почему и что изменилось */}
        <div className={`${TILE} ${PAD} rv grid content-center gap-8 bg-white text-[#0b2545] md:row-span-2`}>
          <Points title="Assumptions I started from" items={["The person who signs is rarely the person who enters the payment.", "Orders that need a signature get lost among finished ones.", "It is hard to tell if the account can cover everything."]} />
          <Points title="What the concept does" items={["Puts orders waiting for you at the top and selects them for you.", "Shows who has signed and who is missing, by initials.", "Shows the balance after signing, before you sign.", "Lets you fix one wrong line in an import without sending the file again."]} />
          <Points title="What I would test next" items={["Whether people trust a single signature for several orders.", "Whether the cut-off timer helps or adds stress."]} />
        </div>
        <div className={`${TILE} rv grid place-items-center bg-[#8fdab6] p-8 text-[#003060] md:row-span-2 md:p-12`}>
          <div className="grid w-full max-w-[440px] grid-cols-5 gap-x-6 gap-y-7 md:gap-x-9 md:gap-y-10" role="img" aria-label="Set of 20 line icons for the interface">
            {PATHS.map((d) => (
              <svg key={d} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="w-full max-w-[40px] justify-self-center">
                <path d={d} />
              </svg>
            ))}
          </div>
        </div>

        {/* 3D: ноутбук */}
        <div className={`${TILE} aspect-[4/3] bg-[#070b11] md:col-span-2 md:aspect-[16/9]`}>
          <TileVideo name="open" alt="A laptop opening to the list of payment orders" sizes="(min-width: 768px) 96vw, 130vw" />
        </div>
        <div className={`${TILE} aspect-square bg-[#8fdab6]`}>
          <TileVideo name="close" alt="Close view of the payment orders on a laptop" sizes={HALF} />
        </div>
        <div className={`${TILE} aspect-square bg-[#DE0000]`}>
          <TileVideo name="access" alt="Giving Anna the right to sign: switch it on, save, undo" sizes={HALF} />
        </div>

        {/* живые компоненты */}
        <SignDemo />

        {/* путь */}
        <div className={`${TILE} ${PAD} bg-[#15191f] text-white md:col-span-2`}>
          <h2 className="rv text-[26px] font-semibold tracking-[-0.02em] md:text-[36px]">From alert to signature</h2>
          <ol className="mt-8 grid gap-y-3 md:mt-12 md:grid-cols-4 md:gap-y-12">
            {FLOW.map((step, i) => (
              <li key={step} className="rv flex flex-col items-start gap-3 md:flex-row md:items-center md:gap-0">
                <span className={`flex min-h-[64px] w-full items-center rounded-[4px] px-5 text-[16px] leading-[1.35] md:min-h-[92px] md:w-auto md:flex-1 lg:text-[18px] ${i === 0 || i === FLOW.length - 1 ? "bg-[#8fdab6] text-[#003060]" : "bg-white/10"}`}>{step}</span>
                {i < FLOW.length - 1 && (
                  <svg viewBox="0 0 40 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="w-8 shrink-0 text-white/60 max-md:ml-5 max-md:h-8 max-md:rotate-90 md:mx-2 lg:mx-3 lg:w-10">
                    <path d="M1 6h37m-5-5 5 5-5 5" />
                  </svg>
                )}
              </li>
            ))}
          </ol>
        </div>

        {/* экраны */}
        <div className={`${TILE} bg-[#DE0000] p-4 md:col-span-2 md:p-14 lg:p-20`}>
          <Image src={`${DIR}screen-main-v2.webp`} alt="Payment orders: three orders wait for a signature, with signatures, status and balance" width={2880} height={1800} sizes="(min-width: 768px) 86vw, 92vw" className="rv h-auto w-full rounded-[2px] md:rounded-[4px]" />
        </div>
        <div className={`${TILE} bg-white pt-8 pl-6 md:pt-14 md:pl-14`}>
          <h2 className="rv max-w-[440px] pr-6 text-[24px] leading-[1.15] font-semibold tracking-[-0.02em] text-[#003060] md:text-[32px]">One wrong line does not block the file</h2>
          <div className="rv relative mt-8 aspect-[5/4] overflow-hidden rounded-tl-[2px] border-t border-l border-[#d5dee8] md:mt-10 md:rounded-tl-[4px]">
            <Image src={`${DIR}screen-imports-v2.webp`} alt="Import of 14 transfers with one IBAN to fix" fill sizes="(min-width: 768px) 75vw, 140vw" className="object-cover object-left-top" />
          </div>
        </div>
        <div className={`${TILE} bg-[#003060] pt-8 pl-6 md:pt-14 md:pl-14`}>
          <h2 className="rv max-w-[440px] pr-6 text-[24px] leading-[1.15] font-semibold tracking-[-0.02em] text-white md:text-[32px]">Who can see, enter and sign, in one table</h2>
          <div className="rv relative mt-8 aspect-[5/4] overflow-hidden rounded-tl-[2px] md:mt-10 md:rounded-tl-[4px]">
            <Image src={`${DIR}screen-acc-v2.webp`} alt="Access rights of five people and the signature rules" fill sizes="(min-width: 768px) 75vw, 140vw" className="object-cover object-left-top" />
          </div>
        </div>

        {/* 3D-иконки */}
        <div className="grid gap-3 md:col-span-2 md:gap-5">
          <h2 className="rv px-3 pt-14 pb-4 text-[clamp(36px,6vw,104px)] leading-[0.95] font-semibold tracking-[-0.045em] text-white md:px-6 md:pt-24 md:pb-8">3D icons</h2>
          <IconSet items={DARK} dark />
          <IconSet items={LIGHT} dark={false} />
        </div>

        {/* финал: логотип */}
        <div className={`${TILE} flex flex-col items-center justify-center gap-10 bg-white px-6 py-20 text-center text-[#003060] md:col-span-2 md:gap-14 md:py-36`}>
          <Logo className="rv h-auto w-full max-w-[640px]" />
          <p className="rv max-w-[560px] text-[16px] leading-[1.55] text-[#34485d] md:text-[18px]">
            This is a personal concept. It was not commissioned by Spuerkeess and is not affiliated with the bank. The logo belongs to Spuerkeess. All people, companies and amounts are invented.
          </p>
          <VisitButton label="See the real S-Net Business" href={URL} className="rv" />
        </div>
      </RevealScope>
    </article>
  );
}
