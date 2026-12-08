"use client";

import Image from "next/image";
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

/** Размер экрана, в котором нарисованы макеты (точки iPhone 15). */
export const SCREEN_W = 393;
export const SCREEN_H = 852;

/**
 * iPhone-рамка. Экран рисуется в точках 393 × 852 и масштабируется под ширину контейнера,
 * поэтому макеты выглядят одинаково на любой ширине. src — скриншот вместо нарисованного экрана.
 */
export function Phone({ children, src, alt = "", className = "" }: { children?: ReactNode; src?: string; alt?: string; className?: string }) {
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
          <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 300px, 45vw" className="object-cover object-top" />
        ) : (
          <div
            className="absolute top-0 left-0 origin-top-left"
            style={{ width: SCREEN_W, height: SCREEN_H, transform: `scale(${scale})`, visibility: scale ? "visible" : "hidden" }}
          >
            {children}
          </div>
        )}
        {/* Dynamic Island */}
        {!src && <span className="absolute top-[1.3%] left-1/2 h-[3.6%] w-[31%] -translate-x-1/2 rounded-full bg-black" />}
      </div>
    </div>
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
