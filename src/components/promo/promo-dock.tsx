"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { PROMO_DISCOUNT } from "@/lib/promo";

/**
 * Плаваюча плашка сезону внизу екрана: з'являється після першого екрана, ховається біля форми заявки.
 * Лише в сезон (html[data-promo="on"]).
 */
export function PromoDock() {
  const pathname = usePathname();
  const [on, setOn] = useState(false);
  const [show, setShow] = useState(false);

  useEffect(() => {
    setOn(document.documentElement.dataset.promo === "on");
  }, []);

  useEffect(() => {
    if (!on) return;
    let nearOrder = false;
    const order = document.getElementById("order");
    const io = order
      ? new IntersectionObserver(([entry]) => {
          nearOrder = entry.isIntersecting;
          update();
        }, { rootMargin: "0px 0px -20% 0px" })
      : null;
    if (order && io) io.observe(order);
    const update = () => setShow(window.scrollY > window.innerHeight * 0.9 && !nearOrder);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      io?.disconnect();
    };
  }, [on, pathname]);

  if (!on) return null;
  const href = pathname === "/" ? "#order" : "/contact";

  return (
    <div
      className={`promo-dock fixed inset-x-0 z-40 flex justify-center px-4 lg:justify-end lg:px-8 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
      }`}
      style={{ bottom: "calc(1rem + env(safe-area-inset-bottom, 0px))" }}
    >
      <Link
        href={href}
        data-magnetic
        tabIndex={show ? 0 : -1}
        aria-hidden={show ? undefined : true}
        className="group flex items-center gap-3 rounded-full border border-[var(--color-gold)]/30 bg-[rgb(20_5_9/0.85)] py-2 pl-2 pr-5 text-sm shadow-[0_20px_50px_-20px_rgb(0_0_0/0.9)] backdrop-blur-xl"
      >
        <span className="rounded-full bg-accent px-3 py-1.5 font-mono text-xs font-semibold text-white">−{PROMO_DISCOUNT}%</span>
        <span className="text-fg">
          Святковий сезон <span className="hidden text-muted sm:inline">· до 2 січня</span>
        </span>
        <span aria-hidden="true" className="text-[var(--color-gold)] transition-transform duration-500 group-hover:translate-x-1">→</span>
      </Link>
    </div>
  );
}
