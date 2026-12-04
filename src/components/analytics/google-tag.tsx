"use client";

import { usePathname } from "next/navigation";
import Script from "next/script";
import { useEffect, useState } from "react";
import { installReportConversion, isTrackingDisabled } from "@/lib/analytics/client";
import { GOOGLE_TAG_ID } from "@/lib/analytics/google";

/**
 * Тег Google з Google Ads: gtm.js контейнера GTM-54FBKJFN. У контейнері вже є призначення Ads AW-18600621741
 * (перегляди сторінок, ремаркетинг, конверсії), тож окремий `gtag('config', …)` для AW чи GTM не потрібен.
 * Запит `gtm.js?…&gtg_health=1` поруч — службова перевірка самого Google. GA4 підключається, лише якщо заданий gaId.
 *
 * Вантажиться лише для звичайних відвідувачів: не в адмінці, не на «своїх» пристроях (cookie bonsi_ignore)
 * і не при Do Not Track / Global Privacy Control. Інакше наші власні заходи й тести спотворювали б дані реклами.
 */
export function GoogleTag({ gaId }: { gaId?: string }) {
  const pathname = usePathname();
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (pathname.startsWith("/admin")) return;
    if (!isTrackingDisabled()) setEnabled(true);
  }, [pathname]);

  useEffect(() => {
    if (enabled) installReportConversion();
  }, [enabled]);

  if (!enabled) return null;

  const init =
    "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());" +
    (gaId ? `gtag('config','${gaId}');` : "");

  return (
    <>
      <Script id="google-tag-init" strategy="afterInteractive">
        {init}
      </Script>
      <Script src={`https://www.googletagmanager.com/gtm.js?id=${GOOGLE_TAG_ID}`} strategy="afterInteractive" />
    </>
  );
}
