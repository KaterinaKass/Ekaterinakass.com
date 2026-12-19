"use client";

import Image from "next/image";
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

/** Размер экрана, в котором нарисованы макеты (точки iPhone 15). */
export const SCREEN_W = 393;
export const SCREEN_H = 852;

/**
 * iPhone-рамка. Экран рисуется в точках 393 × 852 и масштабируется под ширину контейнера,
 * поэтому макеты выглядят одинаково на любой ширине. src — скриншот вместо нарисованного экрана.
 * bar — цвет полосы статуса над скриншотом: с ней у телефона видны время, камера (Dynamic Island) и батарея, а страница начинается ниже.
 */
export function Phone({ children, src, alt = "", bar, className = "" }: { children?: ReactNode; src?: string; alt?: string; bar?: string; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);

  useLayoutEffect(() => {
    const el = box.current!;
    const ro = new ResizeObserver(() => setScale(el.clientWidth / SCREEN_W));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div className={`relative w-full rounded-[13%/6%] bg-[#0c0c0c] p-[3.2%] shadow-[0_30px_60px_-20px_rgba(0,0,0,.45),inset_0_0_0_1.5px_#3a3a3a] ${className}`}>
      <div ref={box} className="relative aspect-[393/852] w-full overflow-hidden rounded-[11%/5.2%] bg-black">
        {src ? (
          <>
            {bar && <StatusBar bg={bar} />}
            <span className="absolute inset-x-0 bottom-0" style={{ top: bar ? `${(BAR_H / SCREEN_H) * 100}%` : 0 }}>
              <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 300px, 45vw" className="object-cover object-top" />
            </span>
          </>
        ) : (
          <div
            className="absolute top-0 left-0 origin-top-left"
            style={{ width: SCREEN_W, height: SCREEN_H, transform: `scale(${scale})`, visibility: scale ? "visible" : "hidden" }}
          >
            {children}
          </div>
        )}
        {/* Dynamic Island */}
        {(!src || bar) && <span className="absolute top-[1.3%] left-1/2 h-[3.6%] w-[31%] -translate-x-1/2 rounded-full bg-black" />}
      </div>
    </div>
  );
}

/** Высота полосы статуса в точках экрана 393 × 852. */
const BAR_H = 54;

/** Полоса статуса iPhone: время слева, связь и батарея справа. Цвет знаков — по яркости фона. */
function StatusBar({ bg }: { bg: string }) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(bg.slice(i, i + 2), 16));
  const fg = r * 0.3 + g * 0.6 + b * 0.1 > 140 ? "#111" : "#fff";
  return (
    <svg viewBox={`0 0 ${SCREEN_W} ${BAR_H}`} className="absolute inset-x-0 top-0 block w-full" style={{ background: bg }} aria-hidden>
      <text x="62" y="33" textAnchor="middle" fontSize="17" fontWeight="600" fill={fg}>9:41</text>
      <g fill={fg}>
        <rect x="298" y="28" width="3.2" height="5" rx="1" />
        <rect x="303" y="25.5" width="3.2" height="7.5" rx="1" />
        <rect x="308" y="23" width="3.2" height="10" rx="1" />
        <rect x="313" y="20.5" width="3.2" height="12.5" rx="1" />
        <rect x="326" y="22.5" width="21" height="9" rx="2.2" />
        <rect x="350.5" y="25" width="1.6" height="4" rx=".8" opacity=".5" />
      </g>
      <rect x="324" y="20.5" width="25" height="13" rx="4" fill="none" stroke={fg} strokeOpacity=".45" />
    </svg>
  );
}

/** Подпись под телефоном: номер и короткий текст. */
export function PhoneCaption({ n, children, tone = "new" }: { n?: string; children: ReactNode; tone?: "old" | "new" }) {
  return (
    <p className="mt-4 flex gap-2 text-[14px] leading-[1.45] text-ink/75 md:text-[15px]">
      {n && <span className={`font-medium ${tone === "old" ? "text-muted" : "text-accent"}`}>{n}</span>}
      <span>{children}</span>
    </p>
  );
}
