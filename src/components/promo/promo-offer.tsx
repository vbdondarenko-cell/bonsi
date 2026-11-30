import Link from "next/link";
import { Section } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { PROMO_DISCOUNT, discounted, formatUah } from "@/lib/promo";
import { services } from "@/lib/services";

const ids = ["landing", "visiting", "corporate", "shop", "webapp", "mobile"] as const;

/** Ціни сезону: редакційний прайс-лист замість карток — назва, опис, стара й нова ціна в одному рядку. */
export function PromoOffer() {
  const rows = ids
    .map((id) => services.find((s) => s.id === id))
    .filter((s): s is (typeof services)[number] => Boolean(s?.priceFrom));

  return (
    <div className="promo-only">
      <Section id="offer" tone="void">
        <Reveal>
          <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-end">
            <header>
              <p className="mb-5 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-accent-soft">
                <span aria-hidden="true" className="h-px w-8 bg-accent-soft/60" />
                Ціни сезону
              </p>
              <h2 className="text-[clamp(2.4rem,6vw,4.6rem)] leading-[1] tracking-[-0.03em]">
                Мінус {PROMO_DISCOUNT}% <em className="champagne-text [font-style:italic]">на старт</em>
              </h2>
            </header>
            <p className="max-w-md text-muted lg:justify-self-end">
              Знижка діє на всі послуги й фіксується в договорі. Обговорюємо задачу, погоджуємо обсяг — і
              ви платите на 40% менше.
            </p>
          </div>
        </Reveal>

        <ul className="mt-14 border-t border-line">
          {rows.map((s) => (
            <li key={s.id}>
              <Link
                href="#order"
                className="price-row group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 border-b border-line py-7 sm:py-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.3fr)_auto_auto]"
              >
                <span className="col-start-1 row-start-1 font-display text-[clamp(1.5rem,2.6vw,2.1rem)] leading-tight tracking-[-0.02em]">{s.title}</span>
                <span className="col-span-2 col-start-1 row-start-2 max-w-md text-sm leading-relaxed text-muted lg:col-span-1 lg:col-start-2 lg:row-start-1">
                  {s.summary}
                </span>
                <span className="col-start-2 row-start-1 text-right lg:col-start-3">
                  <s className="block text-xs text-muted decoration-accent decoration-1">від {formatUah(s.priceFrom as number)}</s>
                  <span className="font-display text-[clamp(1.6rem,2.8vw,2.3rem)] leading-none tabular-nums text-[var(--color-gold)]">
                    {formatUah(discounted(s.priceFrom as number))}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className="col-start-4 row-start-1 hidden size-12 items-center justify-center rounded-full border border-line text-lg transition-all duration-500 group-hover:border-[var(--color-gold)] group-hover:bg-[var(--color-gold)] group-hover:text-[#1a0508] lg:flex"
                >
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-sm text-muted">
          Ціни «від» — стартова вартість. Повний перелік, зокрема редизайн, боти й підтримка, — на сторінці{" "}
          <Link href="/pricing" className="text-fg underline underline-offset-4 hover:text-[var(--color-gold)]">
            Ціни
          </Link>
          .
        </p>
      </Section>
    </div>
  );
}
