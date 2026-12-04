import { expect, test as base } from "@playwright/test";

/** Що сторінка намагалася завантажити з Google: скрипти тегу й хіти (перегляди, конверсії). */
export type GoogleRequests = { scripts: string[]; hits: string[] };

const GOOGLE = /^https:\/\/([a-z0-9-]+\.)*(googletagmanager|google|googleadservices|doubleclick)\.(com|net)\//;

/**
 * Автотести не ходять у Google: скрипт тегу підміняється порожнім, хіти обриваються. Інакше кожен прогін
 * (локально чи в CI) слав би в Google Ads перегляди й конверсії з localhost і псував статистику реклами.
 */
export const test = base.extend<{ google: GoogleRequests }>({
  google: [
    async ({ context }, use) => {
      const google: GoogleRequests = { scripts: [], hits: [] };
      await context.route(GOOGLE, (route) => {
        const url = route.request().url();
        if (url.startsWith("https://www.googletagmanager.com/")) {
          google.scripts.push(url);
          return route.fulfill({ status: 200, contentType: "text/javascript", body: "" });
        }
        google.hits.push(url);
        return route.abort();
      });
      await use(google);
    },
    { auto: true },
  ],
});

export { expect };
