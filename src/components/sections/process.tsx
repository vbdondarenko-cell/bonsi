"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import { Section } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { processSteps } from "@/lib/services";

/**
 * «Як ми працюємо» як історія під час прокрутки: заголовок липне ліворуч, лінія прогресу заповнюється,
 * а етап, що зараз по центру екрана, підсвічується.
 */
export function Process() {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 70%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <Section tone="void" id="process">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Reveal>
            <SectionHeading
              eyebrow="Процес"
              title="Як ми працюємо"
              description="Чотири етапи з проміжними результатами, які ви можете переглянути й скоригувати."
            />
          </Reveal>
        </div>

        <ol ref={listRef} className="relative">
          <span aria-hidden="true" className="absolute bottom-6 left-[1.4rem] top-6 w-px bg-line" />
          <motion.span
            aria-hidden="true"
            style={{ scaleY }}
            className="absolute bottom-6 left-[1.4rem] top-6 w-px origin-top bg-[var(--color-gold,var(--color-accent-soft))]"
          />
          {processSteps.map((step, index) => (
            <li key={step.title} className="group relative pb-14 pl-20 last:pb-0 sm:pb-20">
              <span className="process-dot absolute left-0 top-0 flex size-11 items-center justify-center rounded-full border border-line bg-bg font-mono text-xs text-muted transition-colors duration-500">
                {String(index + 1).padStart(2, "0")}
              </span>
              <motion.div
                initial={{ opacity: 0.45 }}
                whileInView={{ opacity: 1 }}
                viewport={{ margin: "-40% 0px -40% 0px" }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                <h3 className="display-face pt-1 text-[clamp(1.6rem,3.2vw,2.6rem)] leading-tight tracking-[-0.02em]">{step.title}</h3>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg">{step.text}</p>
              </motion.div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
