import { CountUp } from "@/components/motion/count-up";
import { Section } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { processSteps, services } from "@/lib/services";

/** Ключові факти великими цифрами, що «набігають» при появі. Усі значення з реальних даних сайту. */
export function StatsBand() {
  const stats = [
    { value: 2, label: "розробники ведуть проєкт без посередників" },
    { value: processSteps.length, label: "етапи з проміжними результатами" },
    { value: services.length, label: "напрямів: від сайтів до мобільних застосунків" },
  ];

  return (
    <Section tone="void" className="!py-12 sm:!py-20">
      <ul className="grid grid-cols-3 border-y border-line">
        {stats.map((stat, index) => (
          <li key={stat.label} className={index ? "border-l border-line" : undefined}>
            <Reveal delay={index * 0.1} className="h-full">
              <div className="flex h-full flex-col gap-3 px-3 py-8 sm:gap-5 sm:px-10 sm:py-12">
                <p className="display-face text-[clamp(3rem,9vw,6.5rem)] leading-[0.85] tracking-[-0.04em] tabular-nums">
                  <CountUp value={stat.value} />
                </p>
                <p className="max-w-[16rem] text-xs leading-snug text-muted sm:text-base">{stat.label}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
