"use client";

import { useEffect, useRef } from "react";

/**
 * Живая картинка карточки услуги: полутоновая сетка точек в синих тонах сайта.
 * У каждой услуги своя фигура (variant): 0 — сфера, 1 — перспективная сетка, 2 — волны, 3 — график роста, 4 — кольца объектива.
 * Наведение: точки у курсора растут, светлеют и расходятся (магнит), за курсором идёт мягкий свет, картинка чуть сдвигается (параллакс).
 * Кадры рисуются, только пока карточка видна; при «меньше движения» — один статичный кадр.
 */

const GAP = 11; // шаг сетки, px (CSS)
const REACH = 210; // радиус влияния курсора, px
const PUSH = 26; // насколько точки расходятся от курсора, px
const PARALLAX = 14; // сдвиг картинки за курсором, px

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const smooth = (a: number, b: number, v: number) => {
  const t = clamp01((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

/** Яркость 0…1 в точке (u, v ∈ −1…1, v вниз) в момент t (секунды). */
const SHAPES: ((u: number, v: number, t: number) => number)[] = [
  // 0 — Branding: светящаяся сфера с бегущим бликом и кольцом-орбитой
  (u, v, t) => {
    const r2 = u * u + v * v;
    const R = 0.62;
    let b = 0;
    if (r2 < R * R) {
      const z = Math.sqrt(R * R - r2) / R;
      const lx = Math.cos(t * 0.5) * 0.6, ly = -0.5, lz = 0.62;
      const nx = u / R, ny = v / R;
      b = clamp01(nx * lx + ny * ly + z * lz) * 0.95 + 0.08;
    }
    // орбита
    const ox = u, oy = (v - 0.02) / 0.28;
    const ring = Math.abs(Math.hypot(ox, oy) - 0.86);
    const front = Math.sin(Math.atan2(oy, ox) + t * 0.8) * 0.5 + 0.5;
    b = Math.max(b, (1 - smooth(0, 0.05, ring)) * (0.35 + 0.65 * front) * (r2 < R * R && v < 0.02 ? 0.2 : 1));
    return b;
  },
  // 1 — Web: перспективный пол из сетки, уходящий к горизонту, и окно браузера над ним
  (u, v, t) => {
    let b = 0;
    const H = 0.12; // линия горизонта
    if (v > H) {
      const d = v - H;
      const z = 0.32 / d; // глубина
      const KX = 8, KZ = 16; // частота линий: поперёк и вдоль
      const gx = u * z * KX, gz = z * KZ + t * 2.2;
      // толщина линии в единицах сетки ≈ одна точка на экране
      const wx = 0.045 * KX * z, wz = 0.045 * KZ * (0.32 / (d * d));
      const fx = Math.abs(gx - Math.round(gx)), fz = Math.abs(gz - Math.round(gz));
      const lx = wx < 0.4 ? 1 - smooth(wx * 0.4, wx, fx) : 0; // у горизонта линии слишком густые — гасим
      const lz = wz < 0.4 ? 1 - smooth(wz * 0.4, wz, fz) : 0;
      b = Math.max(lx, lz * 0.85) * clamp01(d * 4) * (0.5 + 0.5 * clamp01(d * 1.3));
    }
    b = Math.max(b, (1 - smooth(0, 0.05, Math.abs(v - H))) * 0.7); // светящийся горизонт
    // окно браузера
    const wx = Math.abs(u) - 0.5, wy = Math.abs(v + 0.48) - 0.3;
    const inside = wx < 0 && wy < 0;
    const edge = inside && (wx > -0.035 || wy > -0.035 || Math.abs(v + 0.66) < 0.02);
    if (edge) b = Math.max(b, 0.95);
    else if (inside) {
      const row = Math.floor((v + 0.6) * 9 + t * 0.0);
      const line = (v + 0.58) % 0.11 < 0.05 && u > -0.42 && u < -0.42 + 0.3 + ((row * 37) % 5) * 0.1;
      b = Math.max(b * 0.3, line ? 0.55 : 0.12);
    }
    return b;
  },
  // 2 — Content creation: переплетённые текучие волны
  (u, v, t) => {
    let b = 0;
    for (let i = 0; i < 4; i++) {
      const y = Math.sin(u * (2.2 + i * 0.6) + t * (0.7 + i * 0.25) + i * 1.7) * (0.22 + i * 0.04) + (i - 1.5) * 0.24;
      const d = Math.abs(v - y);
      b = Math.max(b, (1 - smooth(0, 0.09, d)) * (0.55 + i * 0.15));
    }
    return b;
  },
  // 3 — Digital marketing: растущие столбики и линия роста
  (u, v, t) => {
    let b = 0;
    const n = 7;
    const col = Math.floor((u + 0.84) / (1.68 / n));
    if (col >= 0 && col < n) {
      const cx = -0.84 + (col + 0.5) * (1.68 / n);
      const h = 0.2 + (col / (n - 1)) * 0.95 + Math.sin(t * 1.2 + col) * 0.07;
      const top = 0.72 - h;
      if (Math.abs(u - cx) < 0.075 && v > top && v < 0.72) b = 0.35 + 0.4 * (col / (n - 1));
    }
    const cy = 0.55 - (u + 0.9) * 0.72 - Math.pow(u + 0.9, 2) * 0.12 + Math.sin(u * 5 + t * 1.5) * 0.03;
    b = Math.max(b, (1 - smooth(0, 0.05, Math.abs(v - cy))) * (u > -0.9 && u < 0.88 ? 1 : 0));
    // точка-маркер, бегущая по линии
    const mu = -0.9 + ((t * 0.25) % 1) * 1.78;
    const my = 0.55 - (mu + 0.9) * 0.72 - Math.pow(mu + 0.9, 2) * 0.12 + Math.sin(mu * 5 + t * 1.5) * 0.03;
    b = Math.max(b, 1 - smooth(0.04, 0.1, Math.hypot(u - mu, v - my)));
    return b;
  },
  // 4 — Studio photo + video: кольца объектива с лепестками диафрагмы
  (u, v, t) => {
    const r = Math.hypot(u, v);
    const a = Math.atan2(v, u);
    let b = 0;
    for (const R of [0.78, 0.66]) b = Math.max(b, 1 - smooth(0, 0.035, Math.abs(r - R)));
    const open = 0.32 + Math.sin(t * 0.9) * 0.08;
    const blades = 6;
    const k = ((a + t * 0.2) / (Math.PI * 2)) * blades;
    const petal = open / Math.cos(((k - Math.floor(k)) - 0.5) * (Math.PI * 2 / blades));
    if (r < 0.6 && r > petal) b = Math.max(b, 0.32 + 0.35 * ((k - Math.floor(k))));
    if (r <= petal) b = Math.max(b, 0.1 + 0.9 * (1 - smooth(0, petal, r)) * 0.6);
    // блик на стекле
    b = Math.max(b, (1 - smooth(0, 0.09, Math.hypot(u + 0.16, v + 0.2))) * 0.9);
    return b;
  },
];

export function ServiceArt({ variant }: { variant: number }) {
  const wrap = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const host = wrap.current!.parentElement!; // сама карточка: курсор ловим на ней
    const ctx = canvas.getContext("2d")!;
    const shape = SHAPES[variant % SHAPES.length];
    const calm = !window.matchMedia("(prefers-reduced-motion: no-preference)").matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    let w = 0, h = 0, dpr = 1, raf = 0, visible = false, last = 0;
    const mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999, s: 0, ts: 0 };
    const t0 = performance.now() - variant * 3700;

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(2, window.devicePixelRatio || 1);
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      draw(performance.now());
    };

    function draw(now: number) {
      if (!w) return;
      const t = calm ? 2 : (now - t0) / 1000;
      // курсор и сила эффекта — плавно
      mouse.x += (mouse.tx - mouse.x) * 0.16;
      mouse.y += (mouse.ty - mouse.y) * 0.16;
      mouse.s += (mouse.ts - mouse.s) * 0.08;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // фон: глубокий синий с подсветкой
      const g = ctx.createRadialGradient(w * 0.7, h * 0.85, 0, w * 0.7, h * 0.85, Math.max(w, h));
      g.addColorStop(0, "#0b3fa8");
      g.addColorStop(0.55, "#061a52");
      g.addColorStop(1, "#030b26");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      // свет за курсором
      if (mouse.s > 0.01) {
        const sg = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, REACH * 1.6);
        sg.addColorStop(0, `rgba(40,160,255,${0.55 * mouse.s})`);
        sg.addColorStop(1, "rgba(3,136,238,0)");
        ctx.fillStyle = sg;
        ctx.fillRect(0, 0, w, h);
      }

      // параллакс: фигура слегка уходит от курсора
      const px = mouse.s * ((mouse.x / w - 0.5) * -PARALLAX);
      const py = mouse.s * ((mouse.y / h - 0.5) * -PARALLAX);
      const scale = Math.min(w, h) / 2;
      const cx = w / 2, cy = h / 2;
      const r0 = GAP * 0.42;
      for (let y = GAP / 2; y < h; y += GAP) {
        for (let x = GAP / 2; x < w; x += GAP) {
          const u = (x - cx - px) / scale, v = (y - cy - py) / scale;
          let b = shape(u, v, t);
          let dx = 0, dy = 0;
          if (mouse.s > 0.01) {
            const mx = x - mouse.x, my = y - mouse.y;
            const d = Math.hypot(mx, my);
            if (d < REACH) {
              const f = (1 - d / REACH) * mouse.s;
              const ff = f * f;
              b = Math.min(1, b + ff * 0.9);
              const k = (ff * PUSH) / (d || 1);
              dx = mx * k;
              dy = my * k;
            }
          }
          if (b < 0.04) continue;
          const rad = r0 * (0.25 + 0.75 * Math.min(1, b));
          // цвет: от синего акцента к ледяному белому
          const c = Math.min(1, b);
          const R = Math.round(3 + (220 - 3) * c * c);
          const G = Math.round(110 + (236 - 110) * c);
          const B = Math.round(238 + (255 - 238) * c);
          ctx.fillStyle = `rgba(${R},${G},${B},${0.35 + 0.65 * c})`;
          ctx.beginPath();
          ctx.arc(x + dx, y + dy, rad, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      // лёгкие «сканлайны» для цифрового вида
      ctx.fillStyle = "rgba(255,255,255,0.025)";
      for (let y = 0; y < h; y += 4) ctx.fillRect(0, y, w, 1);
    }

    const loop = (now: number) => {
      raf = 0;
      if (!visible) return;
      // ~40 кадров в секунду достаточно для плавности
      if (now - last > 24) {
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
      mouse.tx = e.clientX - r.left;
      mouse.ty = e.clientY - r.top;
      if (mouse.s < 0.01) {
        mouse.x = mouse.tx;
        mouse.y = mouse.ty;
      }
      mouse.ts = 1;
      if (calm) draw(performance.now());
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
