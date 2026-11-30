import Link from "next/link";
import { PROMO_DISCOUNT } from "@/lib/promo";

/** Тонка смуга сезону над шапкою. Видима лише при html[data-promo="on"]. */
export function PromoBar() {
  return (
    <div className="promo-only promo-bar relative z-[60]">
      <Link
        href="/#offer"
        className="group mx-auto flex max-w-[1200px] items-center justify-center gap-x-4 px-4 py-2.5 text-center font-mono text-[0.68rem] uppercase tracking-[0.2em]"
      >
        <span className="hidden items-center gap-2 text-[var(--color-gold)] sm:inline-flex"><span aria-hidden="true" className="twinkle-dot size-1.5 rounded-full bg-[var(--color-gold)]" />Святковий сезон</span>
        <span className="text-white/85">−{PROMO_DISCOUNT}% на всі послуги до 2 січня</span>
        <span aria-hidden="true" className="hidden text-white/60 transition-transform duration-300 group-hover:translate-x-1 sm:inline">→</span>
      </Link>
    </div>
  );
}
