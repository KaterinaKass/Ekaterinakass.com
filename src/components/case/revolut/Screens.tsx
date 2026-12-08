"use client";

import type { ReactNode } from "react";
import { CardBack, CardFront, CityLine, LOOKS, type Design } from "./CardArt";
import { CardFlip } from "./CardFlip";
import { SCREEN_H, SCREEN_W } from "./Phone";

/*
 * Новые экраны концепта «Custom card». Рисуются в точках iPhone (393 × 852), тёмная тема как в приложении.
 * Данные вымышленные: Sophie Laurent, 18 Rue des Glycines, Luxembourg.
 */

const FONT = '-apple-system, "SF Pro Text", "SF Pro Display", Inter, system-ui, sans-serif';
const BLUE = "#4b8dff";

function Screen({ children, bg = "#000" }: { children: ReactNode; bg?: string }) {
  return (
    <div className="relative overflow-hidden text-white" style={{ width: SCREEN_W, height: SCREEN_H, background: bg, fontFamily: FONT }}>
      <StatusBar />
      {children}
      <span className="absolute bottom-[8px] left-1/2 h-[5px] w-[134px] -translate-x-1/2 rounded-full bg-white/90" />
    </div>
  );
}

function StatusBar() {
  return (
    <div className="flex h-[54px] items-end justify-between px-[34px] pb-[10px] text-[16px] font-semibold">
      <span>9:41</span>
      <span className="flex items-center gap-[6px]">
        <svg width="18" height="12" viewBox="0 0 18 12" fill="#fff" aria-hidden>
          <rect x="0" y="8" width="3" height="4" rx="1" />
          <rect x="5" y="5.5" width="3" height="6.5" rx="1" />
          <rect x="10" y="3" width="3" height="9" rx="1" />
          <rect x="15" y="0" width="3" height="12" rx="1" />
        </svg>
        <svg width="16" height="12" viewBox="0 0 16 12" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
          <path d="M1.5 4.5a9.5 9.5 0 0 1 13 0M4 7.2a6 6 0 0 1 8 0" />
          <circle cx="8" cy="10" r="1" fill="#fff" stroke="none" />
        </svg>
        <span className="relative h-[12px] w-[25px] rounded-[4px] border border-white/40 p-[1.5px]">
          <span className="block h-full w-[75%] rounded-[2px] bg-white" />
        </span>
      </span>
    </div>
  );
}

function Icon({ d, size = 22, stroke = "#fff", sw = 1.8 }: { d: string; size?: number; stroke?: string; sw?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={d} />
    </svg>
  );
}

const I = {
  back: "M15 5l-7 7 7 7",
  close: "M6 6l12 12M18 6L6 18",
  undo: "M9 14L4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3",
  redo: "M15 14l5-5-5-5M20 9H10a6 6 0 0 0 0 12h3",
  spark: "M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8zM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z",
  sticker: "M14 3H6a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3h8l7-7V6a3 3 0 0 0-3-3zM14 21v-4a3 3 0 0 1 3-3h4M8.5 10h.01M14.5 10h.01M8.5 14a4 4 0 0 0 5.5 1",
  text: "M5 6V4h14v2M12 4v16M9 20h6",
  photo: "M4 7h3l2-3h6l2 3h3v12H4zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
  pattern: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",
  check: "M5 12.5l4.5 4.5L19 7.5",
  warn: "M12 4l9 16H3zM12 10v4M12 17.5v.01",
  edit: "M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4",
  chevron: "M9 6l6 6-6 6",
  truck: "M3 6h11v10H3zM14 10h4l3 3v3h-7M7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
  lock: "M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3",
  pin: "M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
};

function TopBar({ title, left = "back", right }: { title?: string; left?: "back" | "close"; right?: ReactNode }) {
  return (
    <div className="flex h-[48px] items-center justify-between px-[16px]">
      <Icon d={I[left]} size={24} />
      {title && <span className="text-[17px] font-semibold">{title}</span>}
      <span className="flex min-w-[24px] justify-end gap-[16px]">{right}</span>
    </div>
  );
}

/** Шаги «Design · Preview · Order» — видно, сколько осталось. */
function Steps({ at }: { at: 0 | 1 | 2 }) {
  const steps = ["Design", "Preview", "Order"];
  return (
    <div className="mx-[16px] mt-[4px] grid grid-cols-3 gap-[6px]">
      {steps.map((s, i) => (
        <div key={s}>
          <div className={`h-[3px] rounded-full ${i <= at ? "bg-white" : "bg-white/20"}`} />
          <div className={`mt-[6px] text-[12px] ${i === at ? "text-white" : "text-white/45"}`}>{s}</div>
        </div>
      ))}
    </div>
  );
}

function Primary({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`absolute inset-x-[16px] bottom-[34px] flex h-[52px] items-center justify-center rounded-full bg-white text-[17px] font-semibold text-black ${className}`}>
      {children}
    </div>
  );
}

function Swatches({ active }: { active: Design }) {
  const list: Design[] = ["midnight", "mint", "black", "rose", "aurora", "confetti"];
  return (
    <div className="flex gap-[12px]">
      {list.map((d) => (
        <span key={d} className={`grid size-[38px] place-items-center rounded-full ${d === active ? "ring-2 ring-white ring-offset-2 ring-offset-black" : ""}`}>
          <span className="size-[34px] rounded-full" style={{ background: LOOKS[d].bg, boxShadow: "inset 0 0 0 1px rgba(255,255,255,.15)" }} />
        </span>
      ))}
    </div>
  );
}

function Tools({ active }: { active?: string }) {
  const tools: [string, string][] = [
    ["AI", I.spark],
    ["Stickers", I.sticker],
    ["Text", I.text],
    ["Photo", I.photo],
    ["Pattern", I.pattern],
  ];
  return (
    <div className="mx-[16px] grid grid-cols-5 rounded-[20px] bg-[#1c1c1e] py-[12px]">
      {tools.map(([t, d]) => (
        <div key={t} className={`flex flex-col items-center gap-[6px] text-[12px] ${active === t ? "text-white" : "text-white/60"}`}>
          <span className={`grid size-[40px] place-items-center rounded-full ${active === t ? "bg-white/15" : ""}`}>
            <Icon d={d} stroke={active === t ? "#fff" : "rgba(255,255,255,.7)"} />
          </span>
          {t}
        </div>
      ))}
    </div>
  );
}

/** Выбранный элемент на карте: рамка с ручками. */
function Selected({ children, style }: { children: ReactNode; style: React.CSSProperties }) {
  return (
    <div className="absolute" style={style}>
      <div className="absolute -inset-[6px] rounded-[4px] border border-white/90" />
      {[
        "-top-[9px] -left-[9px]",
        "-top-[9px] -right-[9px]",
        "-bottom-[9px] -left-[9px]",
        "-bottom-[9px] -right-[9px]",
      ].map((p) => (
        <span key={p} className={`absolute ${p} size-[7px] rounded-full bg-white`} />
      ))}
      {children}
    </div>
  );
}

/* ——— 1. Каталог: свой дизайн — первым ——— */
export function CatalogScreen() {
  return (
    <Screen>
      <TopBar title="Physical card" />
      <div className="px-[16px] pt-[8px]">
        <div className="relative overflow-hidden rounded-[24px] bg-[linear-gradient(160deg,#20263a,#0f1220)] p-[20px] pb-[22px]">
          <span className="inline-flex items-center gap-[6px] rounded-full bg-white/12 px-[10px] py-[4px] text-[12px]">
            <Icon d={I.spark} size={14} /> New · Made by you
          </span>
          <div className="mt-[12px] text-[26px] leading-[1.1] font-semibold tracking-[-0.01em]">Design your own card</div>
          <div className="mt-[6px] w-[190px] text-[14px] leading-[1.35] text-white/65">AI art, stickers, text and 6 finishes. Free with Premium.</div>
          <div className="mt-[16px] inline-flex h-[38px] items-center rounded-full bg-white px-[16px] text-[15px] font-semibold text-black">Start designing</div>
          <div className="absolute top-[118px] -right-[58px] w-[170px] rotate-[-14deg]">
            <CardFront design="aurora" className="absolute top-[-14px] left-[-30px] rotate-[-10deg] opacity-90" />
            <CardFront design="midnight" className="relative shadow-[0_20px_40px_-10px_rgba(0,0,0,.7)]" />
          </div>
        </div>

        <div className="mt-[18px] flex gap-[8px] text-[14px]">
          {["All", "Custom", "Metal", "Collections", "Kids"].map((c, i) => (
            <span key={c} className={`rounded-full px-[14px] py-[7px] ${i === 0 ? "bg-white text-black" : "bg-[#1c1c1e] text-white/80"}`}>
              {c}
            </span>
          ))}
        </div>

        <div className="mt-[22px] flex items-baseline justify-between">
          <span className="text-[19px] font-semibold">Start from a finish</span>
          <span className="text-[14px]" style={{ color: BLUE }}>
            See all
          </span>
        </div>
        <div className="mt-[12px] grid grid-cols-2 gap-[12px]">
          {(["mint", "rose", "black", "confetti"] as Design[]).map((d) => (
            <div key={d}>
              <CardFront design={d} />
              <div className="mt-[8px] flex justify-between text-[13px]">
                <span>{LOOKS[d].name}</span>
                <span className="text-white/50">{d === "rose" ? "79,99 €" : "Free"}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Screen>
  );
}

/* ——— 2. Редактор: вся карта видна, финиш, инструменты, отмена ——— */
export function EditorScreen() {
  return (
    <Screen>
      <TopBar
        right={
          <>
            <Icon d={I.undo} />
            <Icon d={I.redo} stroke="rgba(255,255,255,.35)" />
          </>
        }
      />
      <Steps at={0} />
      <div className="mt-[26px] px-[20px]">
        <CardFront design="midnight" art={false} className="shadow-[0_30px_50px_-20px_rgba(75,141,255,.35)]">
          <Selected style={{ right: "8%", top: "16%", width: "50%" }}>
            <CityLine />
          </Selected>
          <span className="absolute text-[15px] italic" style={{ left: "38%", bottom: "11%", fontFamily: "Georgia, serif", color: "#e9edf5" }}>
            Sophie
          </span>
        </CardFront>
      </div>
      <div className="mt-[18px] flex items-center justify-center gap-[8px] text-[13px] text-[#7ee2a8]">
        <Icon d={I.check} size={16} stroke="#7ee2a8" sw={2.2} /> Ready for print · fits the safe area
      </div>

      <div className="mt-[22px] px-[20px]">
        <div className="mb-[10px] flex justify-between text-[13px] text-white/55">
          <span>Finish</span>
          <span className="text-white">Midnight</span>
        </div>
        <Swatches active="midnight" />
      </div>

      <div className="absolute inset-x-0 bottom-[104px]">
        <div className="mx-[16px] mb-[10px] flex gap-[8px] text-[13px]">
          <span className="rounded-full bg-white/12 px-[12px] py-[6px]">City at night</span>
          <span className="rounded-full bg-[#1c1c1e] px-[12px] py-[6px] text-white/60">Sophie</span>
          <span className="rounded-full bg-[#1c1c1e] px-[12px] py-[6px] text-white/60">+ Layer</span>
        </div>
        <Tools />
      </div>
      <Primary>Preview card</Primary>
    </Screen>
  );
}

/* ——— 3. AI-генерация: стиль, четыре варианта прямо на карте ——— */
export function GenerateScreen() {
  return (
    <Screen bg="#0b0b0c">
      <TopBar />
      <Steps at={0} />
      <div className="mt-[20px] px-[40px] opacity-50">
        <CardFront design="midnight" art={false} />
      </div>
      <div className="absolute inset-x-0 bottom-0 h-[590px] rounded-t-[28px] bg-[#1c1c1e] px-[16px] pt-[10px]">
        <span className="mx-auto block h-[5px] w-[36px] rounded-full bg-white/25" />
        <div className="mt-[14px] flex items-center justify-between">
          <span className="text-[20px] font-semibold">Create with AI</span>
          <Icon d={I.close} />
        </div>
        <div className="mt-[14px] rounded-[16px] bg-black/40 p-[14px] text-[15px] leading-[1.35]">
          Old town bridge at night, with the moon
          <div className="mt-[10px] flex justify-between text-[12px] text-white/45">
            <span>Describe a place, hobby or memory</span>
            <span>37/120</span>
          </div>
        </div>
        <div className="mt-[14px] flex gap-[8px] text-[13px]">
          {["Line art", "Engraved", "Minimal", "Pattern"].map((s, i) => (
            <span key={s} className={`rounded-full px-[12px] py-[6px] ${i === 0 ? "bg-white text-black" : "bg-white/10 text-white/75"}`}>
              {s}
            </span>
          ))}
        </div>
        <div className="mt-[18px] mb-[10px] text-[13px] text-white/55">4 options · tap to try on the card</div>
        <div className="grid grid-cols-2 gap-[10px]">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className={`rounded-[14px] p-[4px] ${i === 0 ? "ring-2 ring-white" : ""}`}>
              <CardFront design="midnight" art={false}>
                <div
                  className="absolute"
                  style={{
                    right: `${6 + i * 3}%`,
                    top: `${14 + (i % 2) * 6}%`,
                    width: `${52 - i * 6}%`,
                    transform: i === 3 ? "scaleX(-1)" : undefined,
                    opacity: i === 2 ? 0.8 : 1,
                  }}
                >
                  <CityLine color={i === 1 ? "#c9d7ff" : "#e9edf5"} />
                </div>
              </CardFront>
            </div>
          ))}
        </div>
        <div className="mt-[14px] text-center text-[14px]" style={{ color: BLUE }}>
          Generate 4 more
        </div>
      </div>
      <Primary>Use this design</Primary>
    </Screen>
  );
}

/* ——— 4. Правила печати — подсказка сразу, а не отказ в конце ——— */
export function GuidelineScreen() {
  return (
    <Screen>
      <TopBar />
      <Steps at={0} />
      <div className="mt-[26px] px-[20px]">
        <CardFront design="mint" art={false}>
          <Selected style={{ right: "12%", top: "18%", width: "30%", aspectRatio: "3 / 2" }}>
            <div className="grid h-full grid-rows-3">
              <span className="bg-[#ed2939]" />
              <span className="bg-white" />
              <span className="bg-[#00a1de]" />
            </div>
          </Selected>
        </CardFront>
      </div>
      <div className="mx-[16px] mt-[22px] rounded-[18px] bg-[#3a2a12] p-[14px]">
        <div className="flex gap-[10px]">
          <span className="mt-[1px]">
            <Icon d={I.warn} size={20} stroke="#ffbe55" />
          </span>
          <div>
            <div className="text-[15px] font-semibold text-[#ffd48a]">Flags can’t be printed</div>
            <div className="mt-[4px] text-[14px] leading-[1.35] text-white/75">
              State symbols are on our print guidelines. Try a landmark or a pattern instead.
            </div>
          </div>
        </div>
        <div className="mt-[12px] flex gap-[8px] text-[13px]">
          <span className="rounded-full bg-white px-[12px] py-[6px] font-semibold text-black">Replace with landmark</span>
          <span className="rounded-full bg-white/10 px-[12px] py-[6px]">Remove</span>
        </div>
      </div>
      <div className="mx-[16px] mt-[14px] flex items-center justify-between rounded-[16px] bg-[#1c1c1e] px-[14px] py-[12px] text-[14px]">
        <span className="text-white/70">Print guidelines</span>
        <span className="flex items-center gap-[4px] text-[#7ee2a8]">
          5 of 6 passed <Icon d={I.chevron} size={16} stroke="rgba(255,255,255,.4)" />
        </span>
      </div>
      <div className="absolute inset-x-0 bottom-[104px]">
        <Tools active="Stickers" />
      </div>
      <Primary className="bg-white/25 text-white/60">Preview card</Primary>
    </Screen>
  );
}

/* ——— 5. Предпросмотр: карта крутится, видны обе стороны ——— */
export function PreviewScreen({ interactive = false }: { interactive?: boolean }) {
  return (
    <Screen bg="radial-gradient(120% 70% at 50% 30%,#1f2a46 0%,#05060a 70%)">
      <TopBar right={<span className="text-[15px]">Edit</span>} />
      <Steps at={1} />
      <div className="mt-[64px] px-[34px] text-white">
        {interactive ? (
          <CardFlip design="midnight" labels={{ front: "Front", back: "Back", hint: "Drag to rotate" }} />
        ) : (
          <>
            <div className="[perspective:1000px]">
              <CardFront design="midnight" className="[transform:rotateX(10deg)_rotateY(-22deg)] shadow-[0_40px_60px_-25px_rgba(0,0,0,.8)]" />
            </div>
            <div className="mt-[30px] flex flex-col items-center gap-[10px]">
              <div className="grid h-[38px] w-[180px] grid-cols-2 rounded-full border border-white/25 p-[3px] text-[14px]">
                <span className="grid place-items-center rounded-full bg-white/15">Front</span>
                <span className="grid place-items-center text-white/70">Back</span>
              </div>
              <span className="text-[12px] text-white/55">Drag to rotate</span>
            </div>
          </>
        )}
      </div>
      <div className="absolute inset-x-[16px] bottom-[104px] grid grid-cols-3 gap-[8px] text-center text-[12px] text-white/70">
        {["Daylight", "Evening", "In hand"].map((l, i) => (
          <span key={l} className={`rounded-[12px] py-[10px] ${i === 1 ? "bg-white/15 text-white" : "bg-white/6"}`}>
            {l}
          </span>
        ))}
      </div>
      <Primary>Looks great — continue</Primary>
    </Screen>
  );
}

/* ——— 6. Заказ одним экраном ——— */
function Row({ icon, label, value, action }: { icon: string; label: string; value: ReactNode; action?: ReactNode }) {
  return (
    <div className="flex items-center gap-[12px] px-[14px] py-[13px]">
      <span className="grid size-[36px] shrink-0 place-items-center rounded-full bg-white/8">
        <Icon d={icon} size={19} />
      </span>
      <div className="min-w-0 flex-1">
        <div className="text-[13px] text-white/50">{label}</div>
        <div className="text-[15px] leading-[1.3]">{value}</div>
      </div>
      {action}
    </div>
  );
}

function Toggle({ on }: { on: boolean }) {
  return (
    <span className={`relative h-[31px] w-[51px] rounded-full ${on ? "bg-[#34c759]" : "bg-white/20"}`}>
      <span className={`absolute top-[2px] size-[27px] rounded-full bg-white ${on ? "left-[22px]" : "left-[2px]"}`} />
    </span>
  );
}

export function OrderScreen() {
  return (
    <Screen>
      <TopBar />
      <Steps at={2} />
      <div className="mt-[18px] grid grid-cols-2 gap-[12px] px-[16px]">
        <div>
          <CardFront design="midnight" />
        </div>
        <div>
          <CardBack design="midnight" />
        </div>
      </div>
      <div className="mt-[8px] px-[16px] text-[24px] font-semibold">Review & order</div>

      <div className="mx-[16px] mt-[12px] divide-y divide-white/8 rounded-[18px] bg-[#1c1c1e]">
        <Row icon={I.edit} label="Name on card" value="Sophie Laurent" action={<span className="text-[14px]" style={{ color: BLUE }}>Edit</span>} />
        <Row icon={I.lock} label="Numberless card" value="Details only in the app" action={<Toggle on />} />
        <Row
          icon={I.pin}
          label="Deliver to"
          value={
            <>
              18 Rue des Glycines
              <br />
              L-2134 Luxembourg
            </>
          }
          action={<span className="text-[14px]" style={{ color: BLUE }}>Change</span>}
        />
      </div>

      <div className="mx-[16px] mt-[12px] grid grid-cols-2 gap-[10px]">
        {[
          ["Standard", "5–7 days · Free", true],
          ["Express", "1–2 days · 9,99 €", false],
        ].map(([t, s, on]) => (
          <div key={t as string} className={`rounded-[16px] p-[12px] ${on ? "bg-white/12 ring-1 ring-white" : "bg-[#1c1c1e]"}`}>
            <div className="flex items-center gap-[6px] text-[15px] font-medium">
              <Icon d={I.truck} size={17} /> {t}
            </div>
            <div className="mt-[4px] text-[13px] text-white/55">{s}</div>
          </div>
        ))}
      </div>

      <div className="mx-[16px] mt-[14px] flex justify-between text-[15px]">
        <span className="text-white/60">Custom card · Premium</span>
        <span>0,00 €</span>
      </div>
      <div className="mx-[16px] mt-[6px] text-[13px] text-white/45">You’ll set your PIN right after ordering.</div>
      <Primary>Order card</Primary>
    </Screen>
  );
}

/* ——— 7. Готово ——— */
export function DoneScreen() {
  return (
    <Screen bg="radial-gradient(100% 60% at 50% 35%,#1d3b2c 0%,#040806 70%)">
      <TopBar left="close" />
      <div className="mt-[90px] px-[60px]">
        <div className="[perspective:900px]">
          <CardFront design="midnight" className="[transform:rotateX(18deg)_rotateZ(-6deg)] shadow-[0_40px_60px_-20px_rgba(0,0,0,.8)]" />
        </div>
      </div>
      <div className="mt-[54px] text-center">
        <span className="mx-auto grid size-[52px] place-items-center rounded-full bg-[#34c759]">
          <Icon d={I.check} size={28} sw={2.6} />
        </span>
        <div className="mt-[16px] text-[26px] font-semibold">Your card is on its way</div>
        <div className="mt-[6px] px-[40px] text-[15px] leading-[1.4] text-white/60">Arrives Mon, 14 Dec. Use it right away in Apple Pay — it’s already in your wallet.</div>
      </div>
      <div className="absolute inset-x-[16px] bottom-[100px] flex h-[52px] items-center justify-center rounded-full bg-white/12 text-[17px] font-semibold">Add to Apple Wallet</div>
      <Primary>Set your PIN</Primary>
    </Screen>
  );
}
