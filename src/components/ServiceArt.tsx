"use client";

import { useEffect, useRef } from "react";

/**
 * Фон карточки услуги: мягкий светящийся синий — несколько размытых пятен света, которые медленно плывут.
 * У каждой карточки своя раскладка пятен (variant), палитра одна — синие тона сайта.
 * Наведение: под курсором плавно разгорается мягкий голубой свет и чуть подтягивает к себе главное пятно.
 * Кадры рисуются, только пока карточка видна; при «меньше движения» — статичный кадр.
 */

type Blob = { x: number; y: number; r: number; c: string; sx: number; sy: number; ph: number };

// цвета пятен: от глубокого синего до светлого голубого
const C = {
  deep: "18,52,180",
  accent: "3,136,238",
  sky: "90,170,255",
  ice: "170,215,255",
  violet: "70,80,220",
};

// x, y, r — доли размера карточки; sx, sy — амплитуда плавания
const LAYOUTS: Blob[][] = [
  [
    { x: 0.3, y: 0.35, r: 0.55, c: C.accent, sx: 0.08, sy: 0.06, ph: 0 },
    { x: 0.75, y: 0.7, r: 0.6, c: C.deep, sx: 0.06, sy: 0.08, ph: 2 },
    { x: 0.6, y: 0.25, r: 0.35, c: C.sky, sx: 0.07, sy: 0.05, ph: 4 },
  ],
  [
    { x: 0.7, y: 0.3, r: 0.55, c: C.accent, sx: 0.07, sy: 0.07, ph: 1 },
    { x: 0.25, y: 0.75, r: 0.6, c: C.violet, sx: 0.08, sy: 0.05, ph: 3 },
    { x: 0.45, y: 0.55, r: 0.3, c: C.ice, sx: 0.06, sy: 0.06, ph: 5 },
  ],
  [
    { x: 0.5, y: 0.8, r: 0.65, c: C.accent, sx: 0.09, sy: 0.04, ph: 2 },
    { x: 0.2, y: 0.25, r: 0.45, c: C.deep, sx: 0.05, sy: 0.07, ph: 0 },
    { x: 0.8, y: 0.35, r: 0.35, c: C.sky, sx: 0.06, sy: 0.06, ph: 4 },
  ],
  [
    { x: 0.35, y: 0.6, r: 0.55, c: C.violet, sx: 0.07, sy: 0.06, ph: 3 },
    { x: 0.75, y: 0.4, r: 0.55, c: C.accent, sx: 0.06, sy: 0.08, ph: 1 },
    { x: 0.55, y: 0.85, r: 0.3, c: C.ice, sx: 0.08, sy: 0.04, ph: 5 },
  ],
  [
    { x: 0.5, y: 0.45, r: 0.5, c: C.accent, sx: 0.06, sy: 0.06, ph: 4 },
    { x: 0.15, y: 0.8, r: 0.5, c: C.deep, sx: 0.07, sy: 0.05, ph: 2 },
    { x: 0.85, y: 0.15, r: 0.4, c: C.sky, sx: 0.05, sy: 0.07, ph: 0 },
  ],
];

export function ServiceArt({ variant }: { variant: number }) {
  const wrap = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const host = wrap.current!.parentElement!; // сама карточка: курсор ловим на ней
    const ctx = canvas.getContext("2d")!;
    const blobs = LAYOUTS[variant % LAYOUTS.length];
    const calm = !window.matchMedia("(prefers-reduced-motion: no-preference)").matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    // рисуем в низком разрешении: свет размытый, браузер плавно растянет — дёшево и без ступенек
    const SCALE = 0.25;
    let w = 0, h = 0, raf = 0, visible = false, last = 0;
    const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5, s: 0, ts: 0 };
    const t0 = performance.now() - variant * 4100;

    function draw(now: number) {
      if (!w) return;
      const t = calm ? 3 : (now - t0) / 1000;
      mouse.x += (mouse.tx - mouse.x) * 0.06;
      mouse.y += (mouse.ty - mouse.y) * 0.06;
      mouse.s += (mouse.ts - mouse.s) * 0.05;
      const m = Math.min(w, h);

      ctx.globalCompositeOperation = "source-over";
      const g = ctx.createLinearGradient(0, 0, w * 0.3, h);
      g.addColorStop(0, "#071a4d");
      g.addColorStop(1, "#04102f");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      ctx.globalCompositeOperation = "lighter";
      blobs.forEach((b, i) => {
        let x = b.x + Math.sin(t * 0.22 + b.ph) * b.sx;
        let y = b.y + Math.cos(t * 0.18 + b.ph * 1.3) * b.sy;
        const pull = mouse.s * (i === 0 ? 0.22 : 0.1); // пятна мягко тянутся к курсору
        x += (mouse.x - x) * pull;
        y += (mouse.y - y) * pull;
        const r = b.r * m * (1 + Math.sin(t * 0.3 + b.ph) * 0.06);
        const rg = ctx.createRadialGradient(x * w, y * h, 0, x * w, y * h, r);
        rg.addColorStop(0, `rgba(${b.c},0.55)`);
        rg.addColorStop(0.5, `rgba(${b.c},0.22)`);
        rg.addColorStop(1, `rgba(${b.c},0)`);
        ctx.fillStyle = rg;
        ctx.fillRect(0, 0, w, h);
      });

      // мягкий свет под курсором
      if (mouse.s > 0.005) {
        const r = m * 0.55;
        const sg = ctx.createRadialGradient(mouse.x * w, mouse.y * h, 0, mouse.x * w, mouse.y * h, r);
        sg.addColorStop(0, `rgba(120,190,255,${0.35 * mouse.s})`);
        sg.addColorStop(0.6, `rgba(60,140,255,${0.1 * mouse.s})`);
        sg.addColorStop(1, "rgba(60,140,255,0)");
        ctx.fillStyle = sg;
        ctx.fillRect(0, 0, w, h);
      }
      ctx.globalCompositeOperation = "source-over";
    }

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = Math.max(8, Math.round(r.width * SCALE));
      h = Math.max(8, Math.round(r.height * SCALE));
      canvas.width = w;
      canvas.height = h;
      draw(performance.now());
    };

    const loop = (now: number) => {
      raf = 0;
      if (!visible) return;
      if (now - last > 30) {
        last = now;
        draw(now);
      }
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (calm) return draw(performance.now());
      if (!raf) raf = requestAnimationFrame(loop);
    };

    const move = (e: PointerEvent) => {
      if (!fine || e.pointerType === "touch") return;
      const r = canvas.getBoundingClientRect();
      mouse.tx = (e.clientX - r.left) / r.width;
      mouse.ty = (e.clientY - r.top) / r.height;
      if (mouse.s < 0.01) {
        mouse.x = mouse.tx;
        mouse.y = mouse.ty;
      }
      mouse.ts = 1;
      if (calm) {
        mouse.s = 1;
        mouse.x = mouse.tx;
        mouse.y = mouse.ty;
        draw(performance.now());
      }
    };
    const leave = () => {
      mouse.ts = 0;
      if (calm) {
        mouse.s = 0;
        draw(performance.now());
      }
    };

    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      if (visible) start();
    });
    io.observe(canvas);
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);
    return () => {
      io.disconnect();
      ro.disconnect();
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(raf);
    };
  }, [variant]);

  return (
    <div ref={wrap} aria-hidden className="absolute inset-0">
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
