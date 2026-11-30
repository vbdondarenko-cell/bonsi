import Link from "next/link";
import { PROMO_DISCOUNT } from "@/lib/promo";

/** Тонка святкова смуга над шапкою. Видима лише при html[data-promo="on"]. */
export function PromoBar() {
  return (
    <div className="promo-only promo-bar relative z-[60] border-b border-white/10">
      <Link
        href="/#order"
        className="mx-auto flex max-w-[1200px] items-center justify-center gap-x-3 px-4 py-2 text-center text-[0.8rem] font-medium text-white"
      >
        <span>Зимова акція −{PROMO_DISCOUNT}% на всі послуги</span>
        <span aria-hidden="true" className="hidden text-white/40 sm:inline">·</span>
        <span className="hidden text-white/80 sm:inline">6 грудня — 2 січня</span>
        <span aria-hidden="true" className="underline underline-offset-4">Обговорити проєкт →</span>
      </Link>
    </div>
  );
}
