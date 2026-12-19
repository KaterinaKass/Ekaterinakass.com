"use client";

import { useState } from "react";

/* Живые компоненты концепта: заказы можно выделить, посмотреть остаток на счёте и подписать. Данные вымышленные. */

const ORDERS = [
  { name: "Payroll December", note: "Batch, 14 transfers", amount: 38420, by: "CW", tint: "#2a5fb0" },
  { name: "Alzette Timber S.à r.l.", note: "SEPA instant", amount: 7605.9, by: "MH", tint: "#b04d16" },
  { name: "Linden Print S.A.", note: "SEPA transfer", amount: 2184.5, by: "CW", tint: "#2a5fb0" },
];
const BALANCE = 86540.75;
const eur = (n: number) => "€" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const orders = (n: number) => (n === 1 ? "1 order" : `${n} orders`);

const Tick = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={className}>
    <path d="m5 12.5 4.5 4.5L19 7" />
  </svg>
);

export function SignDemo() {
  const [picked, setPicked] = useState([true, true, true]);
  const [signed, setSigned] = useState(false);
  const count = picked.filter(Boolean).length;
  const total = ORDERS.reduce((s, o, i) => s + (picked[i] ? o.amount : 0), 0);

  return (
    <>
      <div className="rv min-w-0 rounded-[20px] bg-white p-5 md:max-lg:col-span-2 text-[#0b2545] md:rounded-[28px] md:p-8 lg:p-10">
        <h3 className="text-[20px] font-semibold tracking-[-0.01em] md:text-[24px]">{signed ? "Signed just now" : "Waiting for your signature"}</h3>
        <div className="mt-5 grid grid-cols-1 gap-2">
          {ORDERS.map((o, i) => (
            <button
              key={o.name}
              type="button"
              role="checkbox"
              aria-checked={picked[i]}
              disabled={signed}
              onClick={() => setPicked((p) => p.map((v, k) => (k === i ? !v : v)))}
              className={`flex min-h-[72px] w-full py-3 cursor-pointer items-center gap-3 rounded-2xl px-4 text-left transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003060] disabled:cursor-default md:gap-4 ${picked[i] ? "bg-[#e6f7ee]" : "bg-[#f0f3f7]"}`}
            >
              <span className={`grid size-6 shrink-0 place-items-center rounded-lg border-2 transition-colors duration-300 ${picked[i] ? "border-[#17794f] bg-[#17794f] text-white" : "border-[#8496a9] text-transparent"}`}>
                <Tick className="size-4" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[16px] leading-[1.25] font-semibold md:text-[17px]">{o.name}</span>
                <span className="block text-[14px] text-[#54687d]">{o.note}</span>
              </span>
              <span className="hidden shrink-0 sm:flex" aria-hidden>
                <span className="grid size-8 place-items-center rounded-full text-[11px] font-bold text-white" style={{ background: o.tint }}>{o.by}</span>
                <span className={`-ml-1 grid size-8 place-items-center rounded-full text-[11px] font-bold ${signed && picked[i] ? "bg-[#74419f] text-white" : "border-[1.5px] border-dashed border-[#8496a9] bg-white text-[#54687d]"}`}>{signed && picked[i] ? "SL" : "+"}</span>
              </span>
              <span className="shrink-0 text-right text-[15px] font-semibold md:text-[17px]">{eur(o.amount)}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="rv flex min-w-0 flex-col rounded-[20px] bg-[#8fdab6] p-5 md:max-lg:col-span-2 text-[#003060] md:rounded-[28px] md:p-8 lg:p-10">
        <h3 className="text-[20px] font-semibold tracking-[-0.01em] md:text-[24px]">Balance after signing</h3>
        <p className="mt-4 text-[clamp(36px,4.4vw,68px)] leading-none font-semibold tracking-[-0.04em]">{eur(BALANCE - total)}</p>
        <div className="mt-8 h-4 overflow-hidden rounded-full bg-[#003060]/15 lg:mt-auto" aria-hidden>
          <div className="h-full origin-left rounded-full bg-[#003060] transition-transform duration-700 ease-[cubic-bezier(.2,.8,.2,1)]" style={{ transform: `scaleX(${(BALANCE - total) / BALANCE})` }} />
        </div>
        <p className="mt-4 text-[16px] leading-[1.5] md:text-[17px]">The account holds {eur(BALANCE)}. You see what is left before you sign, not after.</p>
      </div>

      <div className="rv flex flex-col gap-5 rounded-[20px] bg-[#0a1f38] p-5 text-white md:col-span-2 md:flex-row md:items-center md:rounded-[28px] md:px-8 md:py-6">
        <p aria-live="polite" className="flex flex-1 flex-wrap items-baseline gap-x-6 gap-y-1">
          <span className="text-[20px] font-semibold md:text-[24px]">{signed ? `${orders(count)} signed` : count ? `${orders(count)} selected` : "Select an order to sign"}</span>
          {count > 0 && <span className="text-[17px] text-white/75 md:text-[20px]">{eur(total)}</span>}
        </p>
        <button
          type="button"
          disabled={!count && !signed}
          onClick={() => setSigned((s) => !s)}
          className="inline-flex h-14 cursor-pointer items-center justify-center gap-3 rounded-full bg-[#8fdab6] px-8 text-[17px] font-semibold text-[#003060] transition-[background-color,opacity] duration-300 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white disabled:cursor-not-allowed disabled:opacity-40"
        >
          {signed ? "Start again" : count ? `Sign ${orders(count)}` : "Sign"}
        </button>
      </div>
    </>
  );
}
