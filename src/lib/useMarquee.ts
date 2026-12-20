import { useEffect, type RefObject } from "react";
import { MOTION_OK } from "./gsap";

/** Как ведёт себя один элемент рядом с курсором: f — сила 0…1, side — с какой стороны от курсора (−1…1). */
export type MarqueePaint = (el: HTMLElement, f: number, side: number) => void;

const M = {
  slow: 0.15,     // под курсором лента почти останавливается: доля обычной скорости
  ease: 6,        // как быстро меняется скорость и сила, 1/с
  push: 2.2,      // движение мыши толкает ленту в ту же сторону
  friction: 3.2,  // как быстро толчок затухает, 1/с
  maxPush: 1600,  // px/с
};

/**
 * Бегущая лента (.tools-marquee) отзывается на мышь: замедляется, едет за движением курсора по инерции,
 * а элементы с data-mq рядом с курсором рисует paint. Без мыши и при «меньше движения» остаётся обычная CSS-анимация.
 * Позиции читаем один раз при входе курсора, в кадре только меняем transform.
 */
export function useMarquee(track: RefObject<HTMLElement | null>, radius: number, paint: MarqueePaint) {
  useEffect(() => {
    const el = track.current;
    const host = el?.parentElement;
    if (!el || !host) return;
    if (!window.matchMedia(MOTION_OK).matches || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    let items: { el: HTMLElement; x: number; on: boolean }[] = [];
    let anim: Animation | undefined;
    let half = 0, duration = 0, raf = 0, last = 0;
    let inside = false, mx = 0, left = 0, push = 0, rate = 1, power = 0;

    const measure = () => {
      half = el.scrollWidth / 2;
      left = host.getBoundingClientRect().left;
      items = [...el.querySelectorAll<HTMLElement>("[data-mq]")].map((n) => ({ el: n, x: n.offsetLeft + n.offsetWidth / 2, on: false }));
    };

    const frame = (now: number) => {
      raf = 0;
      if (!anim) return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const k = 1 - Math.exp(-M.ease * dt);
      rate += ((inside ? M.slow : 1) - rate) * k;
      power += ((inside ? 1 : 0) - power) * k;
      push *= Math.exp(-M.friction * dt);
      // время анимации = путь ленты; толчок вправо отматывает её назад
      const step = dt * 1000 * rate - ((push * dt) / half) * duration;
      const time = (((Number(anim.currentTime) + step) % duration) + duration) % duration;
      anim.currentTime = time;
      const shift = (time / duration) * half;
      for (const it of items) {
        const d = it.x - shift - mx;
        const near = Math.abs(d) < radius;
        if (!near && !it.on) continue;
        const c = near ? 1 - Math.abs(d) / radius : 0;
        it.on = near && power > 0.01;
        paint(it.el, it.on ? c * c * (3 - 2 * c) * power : 0, Math.max(-1, Math.min(1, d / radius)));
      }
      if (inside || power > 0.01 || Math.abs(push) > 4) {
        raf = requestAnimationFrame(frame);
      } else {
        for (const it of items) if (it.on) paint(it.el, 0, 0);
        power = push = 0;
        rate = 1;
        anim.play();
      }
    };

    const enter = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      anim = el.getAnimations()[0];
      duration = Number(anim?.effect?.getTiming().duration) || 0;
      if (!anim || !duration) return;
      inside = true;
      if (!raf) {
        measure();
        anim.pause();
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
      mx = e.clientX - left;
    };
    const move = (e: PointerEvent) => {
      if (!inside) return enter(e);
      const x = e.clientX - left;
      push = Math.max(-M.maxPush, Math.min(M.maxPush, push + (x - mx) * M.push));
      mx = x;
    };
    const leave = () => {
      inside = false;
    };
    host.addEventListener("pointerenter", enter);
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);
    window.addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(raf);
      host.removeEventListener("pointerenter", enter);
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
      window.removeEventListener("resize", measure);
      for (const it of items) paint(it.el, 0, 0);
      anim?.play();
    };
  }, [track, radius, paint]);
}
