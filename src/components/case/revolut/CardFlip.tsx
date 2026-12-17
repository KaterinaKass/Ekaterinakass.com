"use client";

import { useEffect, useRef, useState, type PointerEvent as RPointerEvent } from "react";
import { CardBack, CardFront, type Design } from "./CardArt";

/**
 * Карта в 3D: тянешь — поворачивается, отпускаешь — встаёт на ближайшую сторону.
 * Кнопки Front / Back переворачивают её. Пока не трогали, карта слегка покачивается.
 */
export function CardFlip({
  design,
  labels = { front: "Front", back: "Back", hint: "Drag to rotate" },
  controls = true,
  className = "",
}: {
  design: Design;
  labels?: { front: string; back: string; hint: string };
  controls?: boolean;
  className?: string;
}) {
  const [angle, setAngle] = useState(-18);
  const [tilt, setTilt] = useState(8);
  const [dragging, setDragging] = useState(false);
  const [touched, setTouched] = useState(false);
  const start = useRef({ x: 0, y: 0, a: 0 });

  // лёгкое покачивание, пока пользователь не взаимодействовал
  useEffect(() => {
    if (touched || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const s = (t - t0) / 1000;
      setAngle(-18 + Math.sin(s * 0.9) * 14);
      setTilt(8 + Math.sin(s * 0.6) * 3);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [touched]);

  const down = (e: RPointerEvent) => {
    (e.target as Element).setPointerCapture?.(e.pointerId);
    setTouched(true);
    setDragging(true);
    start.current = { x: e.clientX, y: e.clientY, a: angle };
  };
  const move = (e: RPointerEvent) => {
    if (!dragging) return;
    setAngle(start.current.a + (e.clientX - start.current.x) * 0.6);
    setTilt(Math.max(-14, Math.min(14, 8 - (e.clientY - start.current.y) * 0.08)));
  };
  const up = () => {
    if (!dragging) return;
    setDragging(false);
    setAngle((a) => Math.round(a / 180) * 180);
    setTilt(6);
  };
  const flipTo = (side: "front" | "back") => {
    setTouched(true);
    setTilt(6);
    setAngle((a) => {
      const base = Math.round(a / 360) * 360;
      return side === "front" ? base : base + 180;
    });
  };
  const showingBack = Math.round((((angle % 360) + 360) % 360) / 180) % 2 === 1;

  return (
    <div className={className}>
      <div
        className="relative cursor-grab touch-pan-y select-none active:cursor-grabbing [perspective:1400px]"
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        role="img"
        aria-label="Card preview, front and back"
      >
        <div
          className="relative [transform-style:preserve-3d]"
          style={{
            transform: `rotateX(${tilt}deg) rotateY(${angle}deg)`,
            transition: dragging || !touched ? "none" : "transform .8s cubic-bezier(.22,1,.36,1)",
          }}
        >
          <div className="[backface-visibility:hidden]">
            <CardFront design={design} className="shadow-[0_40px_60px_-25px_rgba(0,0,0,.6)]" />
          </div>
          <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)]">
            <CardBack design={design} className="shadow-[0_40px_60px_-25px_rgba(0,0,0,.6)]" />
          </div>
        </div>
      </div>

      {controls && (
        <div className="mt-8 flex flex-col items-center gap-3">
          <div className="relative grid h-14 grid-cols-2 rounded-full border border-current/25 p-1 text-[15px] md:h-10 md:text-[14px]">
            <span
              aria-hidden
              className={`absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-current/15 transition-transform duration-500 ${showingBack ? "translate-x-full" : ""}`}
            />
            {(["front", "back"] as const).map((s) => (
              <button key={s} onClick={() => flipTo(s)} aria-pressed={showingBack === (s === "back")} className="relative z-10 px-5">
                {labels[s]}
              </button>
            ))}
          </div>
          <span className="text-[12px] opacity-60">{labels.hint}</span>
        </div>
      )}
    </div>
  );
}
