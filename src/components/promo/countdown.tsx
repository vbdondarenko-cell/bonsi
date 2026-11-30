"use client";

import { useEffect, useState } from "react";
import { promoEndsAt } from "@/lib/promo";

type Left = { d: number; h: number; m: number; s: number } | null;

function compute(): Left {
  const diff = Math.max(0, promoEndsAt().getTime() - Date.now());
  return {
    d: Math.floor(diff / 86_400_000),
    h: Math.floor(diff / 3_600_000) % 24,
    m: Math.floor(diff / 60_000) % 60,
    s: Math.floor(diff / 1000) % 60,
  };
}

const pad = (n: number) => String(n).padStart(2, "0");

/** Відлік до кінця акції: серифні цифри, розділені тонкими лініями. На сервері «––», щоб гідратація збігалась. */
export function Countdown({ className = "" }: { className?: string }) {
  const [left, setLeft] = useState<Left>(null);

  useEffect(() => {
    setLeft(compute());
    const id = window.setInterval(() => setLeft(compute()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const cells: [string, string][] = [
    [left ? pad(left.d) : "––", "днів"],
    [left ? pad(left.h) : "––", "год"],
    [left ? pad(left.m) : "––", "хв"],
    [left ? pad(left.s) : "––", "сек"],
  ];

  return (
    <div role="timer" aria-label="До кінця акції" className={`flex items-stretch ${className}`}>
      {cells.map(([value, label], i) => (
        <div key={label} className={`pr-5 sm:pr-7 ${i ? "border-l border-line pl-5 sm:pl-7" : ""}`}>
          <div className="display-face text-[1.7rem] leading-none tabular-nums text-fg sm:text-[2.1rem]">{value}</div>
          <div className="mt-2 font-mono text-[0.62rem] uppercase tracking-[0.22em] text-muted">{label}</div>
        </div>
      ))}
    </div>
  );
}
