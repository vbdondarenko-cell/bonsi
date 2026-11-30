import { SpotlightCard } from "@/components/motion/spotlight-card";
import { Section } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/cn";
import { advantages } from "@/lib/services";

const spanClass = { 2: "md:col-span-2", 3: "md:col-span-3" } as const;

export function Advantages() {
  return (
    <Section>
      <Reveal>
        <SectionHeading eyebrow="Переваги" title="Чому BONSI" />
      </Reveal>
      <ul className="mt-14 grid gap-4 md:grid-cols-6">
        {advantages.map((item, index) => (
          <li key={item.title} className={cn(spanClass[item.span])}>
            <Reveal delay={(index % 3) * 0.08} className="h-full">
              <SpotlightCard className="h-full card-shadow rounded-[var(--radius-card)] border border-line bg-surface p-6 sm:p-8">
                <span className="font-mono text-xs tracking-[0.18em] text-accent-soft">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="display-face mt-6 text-xl leading-snug tracking-tight sm:text-2xl">{item.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{item.text}</p>
              </SpotlightCard>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
