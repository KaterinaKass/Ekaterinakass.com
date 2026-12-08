"use client";

import { Poppins, Space_Mono } from "next/font/google";
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

/*
 * Слайды и визитки Cyberr, пересобранные в коде в стиле бренда.
 * ВСЕ цифры и имена здесь вымышленные: настоящие данные компании конфиденциальны.
 */

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"] });
const mono = Space_Mono({ subsets: ["latin"], weight: ["400", "700"] });

const PINK = "#ff2bd6";
const BLUE = "#2f7bff";
const VIOLET = "#7b5cff";
const NAVY = "#0a0a2a";
const GRAD = `linear-gradient(90deg, ${PINK}, ${VIOLET} 55%, ${BLUE})`;

/** Холст фиксированного размера, который масштабируется под ширину контейнера. */
function Scaled({ w, h, children, className = "" }: { w: number; h: number; children: ReactNode; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [s, setS] = useState(0);
  useLayoutEffect(() => {
    const el = box.current!;
    const ro = new ResizeObserver(() => setS(el.clientWidth / w));
    ro.observe(el);
    return () => ro.disconnect();
  }, [w]);
  return (
    <div ref={box} className={`relative w-full overflow-hidden ${className}`} style={{ aspectRatio: `${w} / ${h}` }}>
      <div className="absolute top-0 left-0 origin-top-left" style={{ width: w, height: h, transform: `scale(${s})`, visibility: s ? "visible" : "hidden" }}>
        {children}
      </div>
    </div>
  );
}

export function Logo({ size = 40, color = "#fff" }: { size?: number; color?: string }) {
  return (
    <span className={`${poppins.className} inline-flex items-center font-semibold tracking-[-0.03em]`} style={{ fontSize: size, color, lineHeight: 1 }}>
      Cyber
      <span
        className="ml-[0.04em] grid place-items-center rounded-full font-bold"
        style={{ width: size * 0.92, height: size * 0.92, background: color, color: NAVY, fontSize: size * 0.62 }}
      >
        R
      </span>
    </span>
  );
}

/** Фон слайда: тёмно-синий, неоновое свечение, звёздная пыль. */
function SlideBg({ children, glow = "right" }: { children: ReactNode; glow?: "left" | "right" | "center" }) {
  const pos = glow === "left" ? "10% 90%" : glow === "center" ? "50% 110%" : "92% 85%";
  return (
    <div
      className={`${poppins.className} relative h-full w-full overflow-hidden text-white`}
      style={{
        background: `radial-gradient(60% 70% at ${pos}, rgba(123,92,255,.45), transparent 70%), radial-gradient(40% 50% at 100% 0%, rgba(255,43,214,.25), transparent 70%), ${NAVY}`,
      }}
    >
      <div
        className="absolute inset-0 opacity-50"
        style={{
          backgroundImage: "radial-gradient(1.5px 1.5px at 20% 30%, #fff8, transparent), radial-gradient(1px 1px at 70% 20%, #fff6, transparent), radial-gradient(1.5px 1.5px at 40% 80%, #fff5, transparent), radial-gradient(1px 1px at 85% 60%, #fff7, transparent)",
          backgroundSize: "380px 300px",
        }}
      />
      <div className="absolute top-[56px] right-[64px]">
        <Logo size={34} />
      </div>
      {children}
    </div>
  );
}

function Title({ children }: { children: ReactNode }) {
  return <h3 className="absolute top-[52px] left-[64px] text-[56px] leading-[1.05] font-bold tracking-[-0.02em]">{children}</h3>;
}

function Tag({ children, tone = BLUE }: { children: ReactNode; tone?: string }) {
  return (
    <span className={`${mono.className} inline-block rounded-full px-[18px] py-[8px] text-[18px] tracking-[0.04em] uppercase`} style={{ background: tone }}>
      {children}
    </span>
  );
}

const SLIDE_W = 1600;
const SLIDE_H = 900;

/* ——— Traction ——— */
export function TractionSlide() {
  const stats = [
    { v: "1.2M+", l: "verified tech professionals" },
    { v: "850+", l: "enterprise clients" },
    { v: "48h", l: "average time to shortlist" },
    { v: "97%", l: "match satisfaction" },
  ];
  return (
    <Scaled w={SLIDE_W} h={SLIDE_H}>
      <SlideBg glow="center">
        <Title>
          Traction that <span style={{ background: GRAD, WebkitBackgroundClip: "text", color: "transparent" }}>compounds</span>
        </Title>
        <div className="absolute top-[150px] left-[64px]">
          <Tag tone={PINK}>Growth · Year over year</Tag>
        </div>
        <div className="absolute inset-x-[64px] top-[260px] grid grid-cols-2 gap-[28px]">
          {stats.map((s, i) => (
            <div key={s.l} className="rounded-[28px] border border-white/10 bg-white/[0.06] p-[36px] backdrop-blur">
              <div
                className="text-[110px] leading-none font-bold tracking-[-0.03em]"
                style={{ background: i % 2 ? `linear-gradient(90deg, ${BLUE}, ${VIOLET})` : `linear-gradient(90deg, ${PINK}, ${VIOLET})`, WebkitBackgroundClip: "text", color: "transparent" }}
              >
                {s.v}
              </div>
              <div className="mt-[14px] text-[28px] text-white/75">{s.l}</div>
            </div>
          ))}
        </div>
      </SlideBg>
    </Scaled>
  );
}

/* ——— Market ——— */
export function MarketSlide() {
  const rings = [
    { k: "TAM", v: "€480B", l: "global tech & cyber hiring", r: 330, c: VIOLET },
    { k: "SAM", v: "€96B", l: "Europe & North America", r: 230, c: BLUE },
    { k: "SOM", v: "€12B", l: "high-trust enterprise & public", r: 130, c: PINK },
  ];
  return (
    <Scaled w={SLIDE_W} h={SLIDE_H}>
      <SlideBg glow="left">
        <Title>Market size</Title>
        <div className="absolute top-[150px] left-[64px]">
          <Tag>Illustrative figures</Tag>
        </div>
        <div className="absolute top-[150px] left-[120px] h-[700px] w-[700px]">
          {rings.map((r) => (
            <span
              key={r.k}
              className="absolute rounded-full"
              style={{
                width: r.r * 2,
                height: r.r * 2,
                left: 350 - r.r,
                bottom: 0,
                background: `radial-gradient(circle at 50% 100%, ${r.c}55, ${r.c}11 70%)`,
                border: `2px solid ${r.c}aa`,
              }}
            />
          ))}
        </div>
        <div className="absolute top-[250px] right-[90px] w-[640px] space-y-[34px]">
          {rings.map((r) => (
            <div key={r.k} className="flex items-center gap-[28px]">
              <span className="size-[20px] shrink-0 rounded-full" style={{ background: r.c, boxShadow: `0 0 24px ${r.c}` }} />
              <div>
                <div className="flex items-baseline gap-[18px]">
                  <span className="text-[86px] leading-none font-bold tracking-[-0.03em]">{r.v}</span>
                  <span className={`${mono.className} text-[24px] text-white/60`}>{r.k}</span>
                </div>
                <div className="mt-[6px] text-[26px] text-white/70">{r.l}</div>
              </div>
            </div>
          ))}
        </div>
      </SlideBg>
    </Scaled>
  );
}

/* ——— Growth ——— */
export function GrowthSlide() {
  const years = ["2025", "2026", "2027", "2028"];
  // точки графика (0..1 по высоте)
  const lines = [
    { c: PINK, pts: [0.08, 0.22, 0.5, 0.95] },
    { c: BLUE, pts: [0.05, 0.15, 0.36, 0.7] },
    { c: VIOLET, pts: [0.03, 0.1, 0.24, 0.48] },
  ];
  const W = 760, H = 460;
  const path = (pts: number[]) => pts.map((p, i) => `${i ? "L" : "M"}${(i / (pts.length - 1)) * W} ${H - p * H}`).join(" ");
  return (
    <Scaled w={SLIDE_W} h={SLIDE_H}>
      <SlideBg>
        <Title>Revenue & growth</Title>
        <div className="absolute top-[200px] left-[64px] w-[560px] space-y-[26px]">
          {[
            { v: "€250M", l: "ARR by 2028" },
            { v: "+620%", l: "year-over-year growth" },
            { v: "42", l: "countries served" },
          ].map((s, i) => (
            <div key={s.l} className="border-b border-white/10 pb-[22px]">
              <div className="text-[92px] leading-none font-bold tracking-[-0.03em]" style={{ color: [PINK, BLUE, "#fff"][i] }}>
                {s.v}
              </div>
              <div className="mt-[8px] text-[26px] text-white/70">{s.l}</div>
            </div>
          ))}
        </div>
        <div className="absolute top-[220px] right-[90px] rounded-[28px] border border-white/10 bg-white/[0.05] p-[40px]">
          <svg width={W} height={H + 50} viewBox={`0 -10 ${W} ${H + 60}`} aria-hidden>
            {[0, 0.25, 0.5, 0.75, 1].map((g) => (
              <line key={g} x1="0" x2={W} y1={H - g * H} y2={H - g * H} stroke="#ffffff18" />
            ))}
            {lines.map((l) => (
              <path key={l.c} d={path(l.pts)} fill="none" stroke={l.c} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" style={{ filter: `drop-shadow(0 0 10px ${l.c})` }} />
            ))}
            {years.map((y, i) => (
              <text key={y} x={(i / 3) * W} y={H + 44} fill="#ffffffa0" fontSize="24" textAnchor={i === 0 ? "start" : i === 3 ? "end" : "middle"}>
                {y}
              </text>
            ))}
          </svg>
        </div>
      </SlideBg>
    </Scaled>
  );
}

/* ——— Team (вымышленные люди, аватары-инициалы) ——— */
const PEOPLE = [
  { n: "Alex Moreau", r: "CEO", g: [PINK, VIOLET] },
  { n: "Nina Varga", r: "CFO", g: [VIOLET, BLUE] },
  { n: "Leo Bastien", r: "Product Owner", g: [BLUE, "#19c3d6"] },
  { n: "Mira Solberg", r: "CMO", g: [PINK, "#ff8a3d"] },
];

export function TeamSlide() {
  return (
    <Scaled w={SLIDE_W} h={SLIDE_H}>
      <SlideBg glow="center">
        <h3 className="absolute inset-x-0 top-[90px] text-center text-[64px] font-bold tracking-[-0.02em]">Leadership team</h3>
        <div className="absolute inset-x-[120px] top-[290px] grid grid-cols-4 gap-[40px]">
          {PEOPLE.map((p) => (
            <div key={p.n} className="text-center">
              <div
                className="mx-auto grid size-[230px] place-items-center rounded-full text-[78px] font-bold"
                style={{ background: `linear-gradient(140deg, ${p.g[0]}, ${p.g[1]})`, boxShadow: `0 0 60px ${p.g[0]}66` }}
              >
                {p.n
                  .split(" ")
                  .map((w) => w[0])
                  .join("")}
              </div>
              <div className="mt-[30px] text-[34px] font-semibold">{p.n}</div>
              <div className={`${mono.className} mt-[8px] text-[22px] text-white/60 uppercase`}>{p.r}</div>
            </div>
          ))}
        </div>
      </SlideBg>
    </Scaled>
  );
}

/* ——— Визитки ——— */
function FakeQR() {
  // детерминированный «QR»-узор: не ведёт никуда
  const n = 21;
  const cells: boolean[] = [];
  let x = 7;
  for (let i = 0; i < n * n; i++) {
    x = (x * 1103515245 + 12345) & 0x7fffffff;
    cells.push((x >> 16) % 2 === 0);
  }
  const finder = (r: number, c: number) => (r < 7 && c < 7) || (r < 7 && c >= n - 7) || (r >= n - 7 && c < 7);
  return (
    <svg viewBox={`0 0 ${n} ${n}`} className="size-full" shapeRendering="crispEdges" aria-hidden>
      <rect width={n} height={n} fill="#fff" />
      {cells.map((on, i) => {
        const r = Math.floor(i / n), c = i % n;
        if (finder(r, c)) return null;
        return on ? <rect key={i} x={c} y={r} width="1" height="1" fill={NAVY} /> : null;
      })}
      {[
        [0, 0],
        [0, n - 7],
        [n - 7, 0],
      ].map(([r, c]) => (
        <g key={`${r}-${c}`}>
          <rect x={c} y={r} width="7" height="7" fill={NAVY} />
          <rect x={c + 1} y={r + 1} width="5" height="5" fill="#fff" />
          <rect x={c + 2} y={r + 2} width="3" height="3" fill={NAVY} />
        </g>
      ))}
    </svg>
  );
}

function Row({ icon, children }: { icon: string; children: ReactNode }) {
  return (
    <div className="flex items-center gap-[22px] text-[30px] text-white/90">
      <span className="grid size-[52px] shrink-0 place-items-center rounded-full" style={{ background: `${PINK}33` }}>
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke={PINK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d={icon} />
        </svg>
      </span>
      {children}
    </div>
  );
}

const CARD_PEOPLE = [
  { n: "Alex Moreau", r: "Director", phone: "+352 621 555 010", mail: "alex.moreau@cyberr.ai" },
  { n: "Nina Varga", r: "Business Manager", phone: "+352 621 555 024", mail: "nina.varga@cyberr.ai" },
  { n: "Leo Bastien", r: "Managing Director", phone: "+352 621 555 038", mail: "leo.bastien@cyberr.ai" },
];

/** Обратная сторона визитки (вертикальная, 55 × 85 мм). */
export function CardBackSide({ i = 0 }: { i?: number }) {
  const p = CARD_PEOPLE[i % CARD_PEOPLE.length];
  return (
    <Scaled w={800} h={1213} className="rounded-[3%/2%] shadow-[0_40px_60px_-30px_rgba(0,0,0,.7)]">
      <div className={`${poppins.className} relative h-full w-full overflow-hidden text-white`} style={{ background: `linear-gradient(180deg,#24243a,#17172a)` }}>
        <span className="absolute top-[70px] left-0 h-[340px] w-[16px]" style={{ background: `linear-gradient(180deg, ${BLUE}, ${PINK})` }} />
        <span className="absolute right-0 bottom-[120px] h-[260px] w-[16px]" style={{ background: `linear-gradient(180deg, ${PINK}, ${VIOLET})` }} />
        <div className="absolute top-[90px] left-1/2 size-[300px] -translate-x-1/2 rounded-[28px] p-[14px]" style={{ background: GRAD }}>
          <div className="size-full rounded-[18px] bg-white p-[18px]">
            <FakeQR />
          </div>
        </div>
        <div className="absolute inset-x-0 top-[470px] text-center">
          <div className="text-[54px] font-medium tracking-[0.02em] uppercase">{p.n}</div>
          <div className="mt-[6px] text-[30px] text-white/60">{p.r}</div>
        </div>
        <div className="absolute top-[680px] left-[90px] space-y-[34px]">
          <Row icon="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2">{p.phone}</Row>
          <Row icon="M3 6h18v12H3zM3 7l9 6 9-6">{p.mail}</Row>
          <Row icon="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z">
            <span className="leading-[1.3]">
              12 Avenue Exemple
              <br />
              75008 Paris, France
            </span>
          </Row>
        </div>
        <div className="absolute inset-x-0 bottom-[70px] text-center text-[30px] text-white/85">cyberr.ai</div>
      </div>
    </Scaled>
  );
}

/** Лицевая сторона визитки: логотип на неоновом свечении. */
export function CardFrontSide() {
  return (
    <Scaled w={800} h={1213} className="rounded-[3%/2%] shadow-[0_40px_60px_-30px_rgba(0,0,0,.7)]">
      <div
        className="relative grid h-full w-full place-items-center overflow-hidden"
        style={{ background: `radial-gradient(70% 45% at 50% 100%, ${VIOLET}aa, transparent 70%), radial-gradient(60% 40% at 50% 0%, ${PINK}55, transparent 70%), ${NAVY}` }}
      >
        <Logo size={120} />
        <span className={`${mono.className} absolute bottom-[80px] text-[26px] tracking-[0.2em] text-white/60 uppercase`}>Networking & Beyond</span>
      </div>
    </Scaled>
  );
}

/** Палитра бренда. */
export const PALETTE = [
  { name: "Deep space", hex: NAVY },
  { name: "Neon pink", hex: PINK },
  { name: "Ultra violet", hex: VIOLET },
  { name: "Signal blue", hex: BLUE },
];
export const BRAND_GRADIENT = GRAD;
export const brandFonts = { display: poppins.className, mono: mono.className };

