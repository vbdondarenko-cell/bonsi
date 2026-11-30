import Link from "next/link";
import { Container } from "@/components/ui/container";
import { footerNav, nav, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-bg/70 backdrop-blur-md">
      {/* Фінальний заклик: великий, як підпис під листом. */}
      <Container className="py-20 sm:py-28">
        <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-accent-soft">
          <span aria-hidden="true" className="h-px w-8 bg-accent-soft/60" />
          Наступний крок
        </p>
        <Link
          href="/contact"
          className="footer-cta group mt-8 flex flex-col items-start gap-8 sm:flex-row sm:items-end sm:justify-between"
        >
          <span className="display-face text-[clamp(2.6rem,8vw,6.5rem)] leading-[0.95] tracking-[-0.035em]">
            Маєте ідею?
            <br />
            <span className="footer-cta-line text-muted transition-colors duration-500 group-hover:text-fg">Обговорімо її.</span>
          </span>
          <span
            aria-hidden="true"
            data-magnetic
            className="flex size-20 shrink-0 items-center justify-center rounded-full border border-line text-2xl transition-colors duration-500 group-hover:border-accent group-hover:bg-accent group-hover:text-white sm:size-28"
          >
            →
          </span>
        </Link>
      </Container>

      <Container className="flex flex-col gap-10 border-t border-line py-12 md:flex-row md:items-end md:justify-between">
        <div className="max-w-sm">
          <p className="font-mono text-lg font-semibold tracking-[0.2em]">
            BONSI<span className="text-accent-soft">.</span>
          </p>
          <p className="mt-4 leading-relaxed text-muted">
            Студія двох розробників. Сайти, вебплатформи та мобільні додатки на замовлення.
          </p>
        </div>
        <nav aria-label="Навігація у футері" className="flex flex-wrap gap-x-8 gap-y-1">
          {[...nav, ...footerNav].map((item) => (
            <Link key={item.href} href={item.href} className="link-sweep inline-flex min-h-11 items-center text-muted transition-colors hover:text-fg">
              {item.label}
            </Link>
          ))}
        </nav>
      </Container>
      <Container className="border-t border-line py-6">
        <div className="flex flex-col gap-2 text-sm text-muted sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. Усі права захищено.
          </p>
          <nav aria-label="Правові документи" className="flex flex-wrap gap-x-6 gap-y-1">
            <Link href="/privacy" className="inline-flex min-h-11 items-center transition-colors hover:text-fg">
              Політика конфіденційності
            </Link>
            <Link href="/terms" className="inline-flex min-h-11 items-center transition-colors hover:text-fg">
              Умови користування
            </Link>
            <Link href="/cooperation" className="inline-flex min-h-11 items-center transition-colors hover:text-fg">
              Умови співпраці
            </Link>
          </nav>
        </div>
      </Container>

      {/* Гігантський підпис студії, що «виростає» з низу сторінки. */}
      <div aria-hidden="true" className="footer-wordmark display-face pointer-events-none select-none text-center leading-[0.78] tracking-[-0.06em]">
        BONSI
      </div>
    </footer>
  );
}
