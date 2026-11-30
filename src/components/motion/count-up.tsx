"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

/**
 * Число, що «набігає» від нуля, коли з'являється на екрані. На сервері й без JS показує фінальне значення.
 * Reduce Motion — одразу фінальне значення.
 */
export function CountUp({ value, className }: { value: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const reduce = useReducedMotion();
  const started = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || reduce || started.current) return;
    if (!inView) {
      node.textContent = "0";
      return;
    }
    started.current = true;
    const controls = animate(0, value, {
      duration: 1.8,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        node.textContent = String(Math.round(v));
      },
    });
    return () => controls.stop();
  }, [inView, reduce, value]);

  return (
    <span ref={ref} className={className}>
      {value}
    </span>
  );
}
