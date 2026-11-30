"use client";

import type { PointerEvent, ReactNode } from "react";

/** Картка з м'яким «прожектором», що йде за курсором (лише миша; на дотик — звичайна картка). */
export function SpotlightCard({ children, className }: { children: ReactNode; className?: string }) {
  function onMove(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    const r = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", `${event.clientX - r.left}px`);
    event.currentTarget.style.setProperty("--my", `${event.clientY - r.top}px`);
  }
  return (
    <div onPointerMove={onMove} className={`spotlight ${className ?? ""}`}>
      {children}
    </div>
  );
}
