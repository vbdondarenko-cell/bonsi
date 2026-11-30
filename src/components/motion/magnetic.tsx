"use client";

import { useEffect } from "react";

/**
 * «Магнітні» кнопки: елементи з data-magnetic трохи тягнуться за курсором.
 * Одна делегована подія на весь документ; лише миша й без Reduce Motion.
 */
export function Magnetic() {
  useEffect(() => {
    if (!matchMedia("(pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let active: HTMLElement | null = null;
    const release = (el: HTMLElement) => {
      el.style.transition = "transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)";
      el.style.transform = "";
    };
    const onMove = (event: PointerEvent) => {
      const target = event.target instanceof Element ? event.target.closest<HTMLElement>("[data-magnetic]") : null;
      if (active && active !== target) release(active);
      active = target;
      if (!target) return;
      const r = target.getBoundingClientRect();
      const dx = event.clientX - (r.left + r.width / 2);
      const dy = event.clientY - (r.top + r.height / 2);
      target.style.transition = "transform 0.25s cubic-bezier(0.22, 1, 0.36, 1)";
      target.style.transform = `translate(${dx * 0.18}px, ${dy * 0.3}px)`;
    };
    const onLeave = () => {
      if (active) release(active);
      active = null;
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);
  return null;
}
