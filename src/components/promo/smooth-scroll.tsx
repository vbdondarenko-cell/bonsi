"use client";

import Lenis from "lenis";
import { useEffect } from "react";

/**
 * Інерційна прокрутка (Lenis) у святковому сезоні — лише на пристроях із мишею й без Reduce Motion.
 * Сенсорні екрани лишаються з нативною прокруткою: вона там і так плавна.
 */
export function SmoothScroll() {
  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.promo !== "on") return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !matchMedia("(pointer: fine)").matches) return;
    const lenis = new Lenis({ lerp: 0.085, smoothWheel: true, anchors: { offset: -80 }, allowNestedScroll: true });
    let id = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      id = requestAnimationFrame(raf);
    };
    id = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(id);
      lenis.destroy();
    };
  }, []);
  return null;
}
