"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { PROMO_DISCOUNT } from "@/lib/promo";
import { Countdown } from "./countdown";
import { Garland } from "./garland";

const dates = [
  { date: "06.12", title: "День святого Миколая", note: "старт знижки" },
  { date: "25.12", title: "Різдво", note: "бриф і концепція" },
  { date: "01.01", title: "Новий рік", note: "знижка діє далі" },
  { date: "02.01", title: "Фінал сезону", note: "останній день" },
];

/**
 * Hero сезону «Нічні гірлянди». Ліва колонка — текст, права порожня: там світиться 3D-ялинка з фонової сцени.
 * Видимий лише при html[data-promo="on"].
 */
export function WinterHero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const blur = useTransform(scrollYProgress, [0, 0.7], ["blur(0px)", "blur(6px)"]);

  return (
    <section ref={ref} aria-labelledby="season-title" className="promo-only theme-void hero-section night-hero relative isolate overflow-hidden">
      <Garland />
      <Container className="relative">
        <motion.div style={{ y, opacity, filter: blur }} className="pb-14 pt-28 sm:pt-36 lg:pb-16 lg:pt-40">
          <p
            style={{ "--dur": "0.8s" } as React.CSSProperties}
            className="hero-rise flex items-center gap-3 font-mono text-[0.68rem] uppercase tracking-[0.26em] text-[var(--color-gold)]"
          >
            <span aria-hidden="true" className="twinkle-dot size-1.5 rounded-full bg-[var(--color-gold)]" />
            Святковий сезон · 06.12 — 02.01
          </p>

          <h1 id="season-title" className="mt-7 max-w-[15ch] text-[clamp(2.2rem,4.7vw,4.1rem)] leading-[1.05] tracking-[-0.03em]">
            <span className="line-mask">
              <span className="line-in" style={{ "--delay": "0.1s" } as React.CSSProperties}>
                Нехай ваш бізнес
              </span>
            </span>
            <span className="line-mask">
              <span className="line-in" style={{ "--delay": "0.22s" } as React.CSSProperties}>
                <span className="glow-text">сяє</span> у новому році
              </span>
            </span>
          </h1>

          <div
            style={{ "--delay": "0.32s" } as React.CSSProperties}
            className="hero-rise mt-9 flex flex-wrap items-center gap-x-6 gap-y-3"
          >
            <span className="glow-text display-face text-[clamp(3.6rem,9vw,7rem)] leading-none tracking-[-0.04em]">
              −{PROMO_DISCOUNT}%
            </span>
            <span className="max-w-[17rem] text-base leading-snug text-muted sm:text-lg">
              на дизайн і розробку сайтів, магазинів і застосунків
            </span>
          </div>

          <div
            style={{ "--delay": "0.44s" } as React.CSSProperties}
            className="hero-rise mt-10 flex flex-col gap-10 sm:flex-row sm:items-end sm:gap-14"
          >
            <div className="flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="#order" className="group" data-magnetic>
                Отримати знижку
                <span aria-hidden="true" className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1">→</span>
              </ButtonLink>
              <ButtonLink href="#offer" variant="ghost" data-magnetic>
                Ціни сезону
              </ButtonLink>
            </div>
            <div>
              <p className="mb-3 font-mono text-[0.62rem] uppercase tracking-[0.22em] text-muted">До кінця сезону</p>
              <Countdown />
            </div>
          </div>
        </motion.div>
      </Container>

      {/* Календар сезону: чотири дати під тонкою лінією, кожна з «лампочкою». */}
      <div className="border-t border-line">
        <Container>
          <ol className="grid grid-cols-2 lg:grid-cols-4">
            {dates.map((item, i) => (
              <li
                key={item.date}
                style={{ "--delay": `${0.55 + i * 0.07}s` } as React.CSSProperties}
                className={`hero-rise py-6 pr-4 ${i % 2 ? "border-l border-line pl-5 lg:pl-6" : ""} ${i === 2 ? "lg:border-l lg:pl-6" : ""} ${i > 1 ? "border-t border-line lg:border-t-0" : ""}`}
              >
                <span className="flex items-center gap-2.5">
                  <span aria-hidden="true" className="twinkle-dot size-1.5 rounded-full bg-[var(--color-gold)]" style={{ animationDelay: `${i * 0.4}s` }} />
                  <span className="display-face text-xl tabular-nums text-[var(--color-gold)]">{item.date}</span>
                </span>
                <span className="mt-2 block text-sm font-medium">{item.title}</span>
                <span className="mt-0.5 block text-xs text-muted">{item.note}</span>
              </li>
            ))}
          </ol>
        </Container>
      </div>
    </section>
  );
}
