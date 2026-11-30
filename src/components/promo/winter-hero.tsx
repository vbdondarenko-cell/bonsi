"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { PROMO_DISCOUNT } from "@/lib/promo";
import { Countdown } from "./countdown";

const dates = [
  { date: "06.12", title: "День святого Миколая", note: "старт знижки" },
  { date: "25.12", title: "Різдво", note: "бриф і концепція" },
  { date: "01.01", title: "Новий рік", note: "знижка діє далі" },
  { date: "02.01", title: "Фінал сезону", note: "останній день" },
];

/**
 * Святковий hero. Ліва колонка — редакційна типографіка, права лишається порожньою:
 * там висить справжня 3D-куля з фонової сцени (site-canvas), тож глибина відчувається без декору поверх тексту.
 * Видимий лише при html[data-promo="on"].
 */
export function WinterHero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const blur = useTransform(scrollYProgress, [0, 0.7], ["blur(0px)", "blur(6px)"]);

  return (
    <section ref={ref} aria-labelledby="season-title" className="promo-only theme-void hero-section velvet-hero relative isolate overflow-hidden">
      <Container className="relative">
        <motion.div style={{ y, opacity, filter: blur }} className="pb-14 pt-14 sm:pt-20 lg:pb-16 lg:pt-24">
          <p
            style={{ "--dur": "0.8s" } as React.CSSProperties}
            className="hero-rise flex items-center gap-4 font-mono text-[0.68rem] uppercase tracking-[0.26em] text-[var(--color-gold)]"
          >
            <span aria-hidden="true" className="h-px w-10 bg-[var(--color-gold)]/60" />
            Сезон BONSI · 2026/27
          </p>

          <h1
            id="season-title"
            className="mt-8 font-display text-[clamp(3.4rem,10vw,8.4rem)] font-normal leading-[0.92] tracking-[-0.035em]"
          >
            <span className="line-mask">
              <span className="line-in" style={{ "--delay": "0.1s" } as React.CSSProperties}>
                Святкові
              </span>
            </span>
            <span className="line-mask">
              <span className="line-in" style={{ "--delay": "0.22s" } as React.CSSProperties}>
                <em className="champagne-text pr-3 [font-style:italic]">−{PROMO_DISCOUNT}%</em>
                <span className="text-fg/90">на все</span>
              </span>
            </span>
          </h1>

          <p
            style={{ "--delay": "0.2s" } as React.CSSProperties}
            className="hero-rise mt-8 max-w-[34rem] text-base leading-relaxed text-muted sm:text-lg"
          >
            Від Дня святого Миколая до 2 січня — знижка на дизайн і розробку сайтів, магазинів
            і застосунків. Ціну фіксуємо в договорі на старті, а запускаємо вже в новому році.
          </p>

          <div
            style={{ "--delay": "0.32s" } as React.CSSProperties}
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

      {/* Календар сезону: чотири дати під тонкою лінією. */}
      <div className="border-t border-line">
        <Container>
          <ol className="grid grid-cols-2 lg:grid-cols-4">
            {dates.map((item, i) => (
              <li
                key={item.date}
                style={{ "--delay": `${0.45 + i * 0.07}s` } as React.CSSProperties}
                className={`hero-rise py-6 pr-4 ${i % 2 ? "border-l border-line pl-5 lg:pl-6" : ""} ${i === 2 ? "lg:border-l lg:pl-6" : ""} ${i > 1 ? "border-t border-line lg:border-t-0" : ""}`}
              >
                <span className="font-display text-2xl tabular-nums text-[var(--color-gold)]">{item.date}</span>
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
