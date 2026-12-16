"use client";

import type { ReactNode } from "react";

/*
 * Борды кейса Extra Pay, собранные на странице вместо картинок: Overview, Problem & Solution, Research.
 * Стиль как у бордов кейса: тёмный фон, карточки #1a1a1a, лаймовый акцент. Текст живой и переводится.
 */

const LIME = "#e9fb5a";

/** Тёмная подложка борда: как Figure — на телефоне во всю ширину экрана, на десктопе со скруглением. */
function Board({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`rv-img mt-10 bg-[#0b0b0b] p-5 text-white max-md:ml-[calc(50%-50vw)] max-md:w-screen md:rounded-[24px] md:p-8 lg:p-10 ${className}`}
    >
      {children}
    </div>
  );
}

function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2.5 rounded-xl bg-[#1a1a1a] px-4 py-2.5 text-[14px] leading-none text-white/90 md:text-[15px]">
      <span aria-hidden className="h-[3px] w-3 rounded-full" style={{ background: LIME }} />
      {children}
    </span>
  );
}

const card = "rounded-[20px] bg-[#1a1a1a] p-5 md:p-7";

/* ---------- Overview ---------- */

export type OverviewText = {
  tag: string;
  quote: { muted: boolean; text: string }[];
  stat: string;
  statLabel: string;
  facts: { label: string; value: string }[];
};

export function OverviewBoard({ t }: { t: OverviewText }) {
  return (
    <Board>
      <div className="grid gap-6 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] md:gap-8">
        <div className="flex flex-col justify-between gap-8">
          <div>
            <Tag>{t.tag}</Tag>
            <p className="mt-6 text-[24px] leading-[1.25] tracking-[-0.01em] md:mt-8 md:text-[clamp(24px,2.4vw,34px)]">
              {t.quote.map((q, i) => (
                <span key={i} className={q.muted ? "text-white/45" : "text-white"}>
                  {q.text}
                </span>
              ))}
            </p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-1 md:gap-4">
          <div className="col-span-2 flex flex-col items-center justify-center rounded-[20px] px-5 py-7 text-center text-[#111] md:col-span-1" style={{ background: LIME }}>
            <span className="text-[48px] leading-none font-semibold tracking-[-0.03em] md:text-[56px]">{t.stat}</span>
            <span className="mt-2 text-[15px] leading-snug">{t.statLabel}</span>
          </div>
          {t.facts.map((f) => (
            <div key={f.label} className={card + " max-md:p-4"}>
              <div className="text-[13px] text-white/50">{f.label}</div>
              <div className="mt-1.5 text-[16px] leading-snug font-medium md:text-[17px]">{f.value}</div>
            </div>
          ))}
        </div>
      </div>
    </Board>
  );
}

/* ---------- Problem & Solution ---------- */

export type ProblemText = {
  tag: string;
  problem: { title: string; text: string };
  solution: { title: string; text: string };
};

function IconTile({ tone, children }: { tone: "red" | "lime"; children: ReactNode }) {
  return (
    <span
      aria-hidden
      className="grid size-12 place-items-center rounded-[14px] md:size-14"
      style={{ background: tone === "red" ? "#e5322d" : LIME, color: tone === "red" ? "#fff" : "#111" }}
    >
      {children}
    </span>
  );
}

export function ProblemBoard({ t }: { t: ProblemText }) {
  const items = [
    {
      ...t.problem,
      icon: (
        <IconTile tone="red">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <rect x="4" y="4" width="16" height="16" rx="4" />
            <path d="M12 8v5" />
            <path d="M12 16.2v.1" />
          </svg>
        </IconTile>
      ),
    },
    {
      ...t.solution,
      icon: (
        <IconTile tone="lime">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 3l2.2 1.6 2.7-.1.8 2.6 2.2 1.6-.9 2.6.9 2.6-2.2 1.6-.8 2.6-2.7-.1L12 21l-2.2-1.6-2.7.1-.8-2.6-2.2-1.6.9-2.6-.9-2.6 2.2-1.6.8-2.6 2.7.1z" />
            <path d="M9 12l2 2 4-4" />
          </svg>
        </IconTile>
      ),
    },
  ];
  return (
    <Board>
      <Tag>{t.tag}</Tag>
      <div className="mt-6 grid gap-3 md:mt-8 md:grid-cols-2 md:gap-4">
        {items.map((it) => (
          <div key={it.title} className={card}>
            {it.icon}
            <h3 className="mt-6 text-[24px] leading-tight font-medium md:mt-8 md:text-[28px]">{it.title}</h3>
            <p className="mt-3 text-[15px] leading-[1.55] text-white/70 md:text-[16px]">{it.text}</p>
          </div>
        ))}
      </div>
    </Board>
  );
}

/* ---------- Research ---------- */

export type ResearchText = {
  tag: string;
  insights: { title: string; note: string; text: string; value: number };
  metrics: { title: string; text: string; value: number }[];
};

/** Полукруглый индикатор с бегунком, как на исходном борде. */
function Gauge({ value }: { value: number }) {
  const r = 80;
  const cx = 100;
  const cy = 96;
  const a = Math.PI * (1 - value / 100);
  const kx = cx + r * Math.cos(a);
  const ky = cy - r * Math.sin(a);
  const arc = `M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`;
  return (
    <div className="relative mx-auto w-full max-w-[260px]">
      <svg viewBox="0 0 200 116" className="block w-full" aria-hidden>
        <path d={arc} fill="none" stroke="#3a3a3a" strokeWidth="18" strokeLinecap="round" />
        <path d={arc} fill="none" stroke={LIME} strokeWidth="18" strokeLinecap="round" pathLength={100} strokeDasharray={`${value} 100`} />
        <circle cx={kx} cy={ky} r="13" fill="#fff" stroke={LIME} strokeWidth="5" />
      </svg>
      <span className="absolute inset-x-0 bottom-0 text-center text-[36px] leading-none font-semibold tracking-[-0.02em] md:text-[42px]">
        {value}%
      </span>
    </div>
  );
}

export function ResearchBoard({ t }: { t: ResearchText }) {
  const { insights } = t;
  return (
    <Board>
      <Tag>{t.tag}</Tag>
      {/* общий вывод: текст слева, шкала справа */}
      <div className={`${card} mt-6 grid items-center gap-6 md:mt-8 md:grid-cols-2 md:gap-10`}>
        <div>
          <h3 className="text-[24px] leading-tight font-medium md:text-[28px]">{insights.title}</h3>
          <p className="mt-3 text-[15px] leading-[1.55] text-white/70 md:text-[16px]">{insights.text}</p>
        </div>
        <div>
          <div className="mb-3 text-right text-[13px] text-white/60 md:text-[14px]">{insights.note}</div>
          <div className="relative h-11 rounded-xl bg-[#34361c]">
            <div className="absolute inset-y-0 left-0 rounded-xl" style={{ width: `${insights.value}%`, background: LIME }} />
            <span
              aria-hidden
              className="absolute -top-3 size-0 -translate-x-1/2 border-x-[7px] border-t-[9px] border-x-transparent"
              style={{ left: `${insights.value}%`, borderTopColor: LIME }}
            />
          </div>
          <div className="mt-2 flex justify-between text-[13px]" style={{ color: LIME }}>
            <span>0</span>
            <span>100</span>
          </div>
        </div>
      </div>
      {/* две метрики одинаковыми карточками рядом */}
      <div className="mt-3 grid gap-3 md:mt-4 md:grid-cols-2 md:gap-4">
        {t.metrics.map((m) => (
          <div key={m.title} className={`${card} flex flex-col`}>
            <h3 className="text-[22px] leading-tight font-medium md:text-[26px]">{m.title}</h3>
            <p className="mt-3 text-[15px] leading-[1.55] text-white/70 md:text-[16px]">{m.text}</p>
            <div className="mt-auto pt-8">
              <Gauge value={m.value} />
            </div>
          </div>
        ))}
      </div>
    </Board>
  );
}
