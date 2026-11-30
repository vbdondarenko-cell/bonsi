"use client";

import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
} from "motion/react";
import { useRef } from "react";

const words = ["Дизайн", "Розробка", "3D", "Вебзастосунки", "Мобільні додатки", "SEO", "Підтримка"];

const wrap = (min: number, max: number, v: number) => {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
};

function Row({ direction, outline, boost }: { direction: 1 | -1; outline?: boolean; boost: MotionValue<number> }) {
  const reduce = useReducedMotion();
  const base = useMotionValue(0);
  const dir = useRef(direction);
  const x = useTransform(base, (v) => `${wrap(-50, 0, v)}%`);

  useAnimationFrame((_, delta) => {
    if (reduce) return;
    const b = boost.get();
    // Прокрутка вниз прискорює стрічку, вгору — розвертає її.
    if (b < -0.05) dir.current = (direction * -1) as 1 | -1;
    else if (b > 0.05) dir.current = direction;
    const speed = 1.6 * (1 + Math.min(Math.abs(b), 6));
    base.set(base.get() + dir.current * speed * (delta / 1000));
  });

  const content = [...words, ...words];
  return (
    <div className="flex overflow-hidden whitespace-nowrap">
      <motion.div style={{ x }} className="flex shrink-0">
        {[0, 1].map((copy) => (
          <span key={copy} className="flex shrink-0 items-center">
            {content.map((word, i) => (
              <span key={`${copy}-${i}`} className="flex items-center">
                <span className={`display-face px-6 sm:px-10 ${outline ? "kinetic-outline" : ""}`}>{word}</span>
                <span className="text-[0.35em] text-[var(--color-gold,var(--color-accent-soft))]">✦</span>
              </span>
            ))}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

/** Велика кінетична стрічка напрямів: два ряди в протилежні боки, швидкість залежить від швидкості прокрутки. */
export function KineticBand() {
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smooth = useSpring(velocity, { damping: 50, stiffness: 300 });
  const boost = useTransform(smooth, [-1000, 0, 1000], [-4, 0, 4], { clamp: false });

  return (
    <section aria-hidden="true" className="kinetic-band relative select-none overflow-hidden py-10 sm:py-16">
      <div className="text-[clamp(3rem,9vw,8.5rem)] leading-[1.05] tracking-[-0.035em]">
        <Row direction={-1} boost={boost} />
        <Row direction={1} outline boost={boost} />
      </div>
    </section>
  );
}
