import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { expect, type Page } from "@playwright/test";

/** What the browser tests of a series need to know about its published chapters. */
export type Chapter = {
  articleId: string;
  slug: string;
  title: string;
  readingOrder: number;
  hasOzet: boolean;
};

export const LOCAL_KEY = "anil-lib:reader-data:v2:local";
export const PREFERENCES_KEY = "anil-lib:reader-preferences:v1";

type SeriesFolder = "series" | "series-boun" | "series-guvenlik" | "series-darbogaz";

export function chaptersOf(folder: SeriesFolder): Chapter[] {
  const root = path.join(process.cwd(), "content", folder);
  const { articles } = JSON.parse(readFileSync(path.join(root, "catalog.json"), "utf8")) as {
    articles: Omit<Chapter, "hasOzet">[];
  };
  const ozetler = path.join(root, "ozetler");
  const written = new Set(existsSync(ozetler) ? readdirSync(ozetler) : []);
  return articles
    .map((article) => ({ ...article, hasOzet: written.has(`${article.slug}.md`) }))
    .sort((a, b) => a.readingOrder - b.readingOrder);
}

/** React has taken the page over once its elements carry their handlers. */
export async function hydrated(page: Page, selector = ".reader-shell") {
  await expect
    .poll(
      () =>
        page
          .locator(selector)
          .first()
          .evaluate((element) => Object.keys(element).some((key) => key.startsWith("__reactProps")))
          .catch(() => false),
      { timeout: 60_000 },
    )
    .toBe(true);
}

/** The reading this browser keeps for a visitor without an account. */
export function storedReading(page: Page) {
  return page.evaluate((key) => JSON.parse(window.localStorage.getItem(key) ?? "null"), LOCAL_KEY);
}

/** A reader who chose the summaries. */
export function preferOzet(page: Page) {
  return preferLook(page, { readingView: "ozet" });
}

const DEVICE = "11111111-1111-4111-8111-111111111111";

/** One record of a reading store, as the reader's own device or the server would hold it. */
export function reading(unitId: string, ratio: number, at = "2026-12-01T10:00:00.000Z") {
  return {
    articleId: unitId,
    headingId: null,
    scrollRatio: ratio,
    completed: ratio === 1,
    lastReadAt: at,
    clientUpdatedAt: at,
    deviceId: DEVICE,
    changeVersion: 1,
  };
}

/** Leaves a reading behind in this browser before the page's own code runs, once a tab. */
export async function leaveReading(page: Page, records: ReturnType<typeof reading>[]) {
  await page.addInitScript(
    ({ key, device, records }) => {
      if (window.sessionStorage.getItem("okuma-birakildi")) return;
      window.sessionStorage.setItem("okuma-birakildi", "1");
      window.localStorage.setItem(
        key,
        JSON.stringify({
          version: 2,
          workspaceId: "local",
          deviceId: device,
          cursor: 0,
          resetVersion: 0,
          seriesResets: [],
          currentArticleId: null,
          progress: Object.fromEntries(records.map((record) => [record.articleId, record])),
          savedPlaces: {},
          highlights: {},
          outbox: [],
          lastSyncAt: null,
        }),
      );
    },
    { key: LOCAL_KEY, device: DEVICE, records },
  );
}

/**
 * The controls on screen that are smaller than a fingertip (44 by 44 px). A link inside a
 * sentence is as tall as its line and is left out, as Apple's guidelines and WCAG 2.5.8 do.
 */
export function smallTargets(page: Page) {
  return page.evaluate(() => {
    const controls =
      'a[href], button, summary, input:not([type="hidden"]), select, textarea, [role="button"], [role="radio"], [role="switch"], [role="slider"]';
    return [...document.querySelectorAll<HTMLElement>(controls)].flatMap((element) => {
      const style = getComputedStyle(element);
      let box = element.getBoundingClientRect();
      const visible =
        style.visibility !== "hidden" &&
        style.pointerEvents !== "none" &&
        // Kept for the keyboard and the screen reader; it shows itself when it has the focus.
        style.clip === "auto" &&
        style.clipPath === "none" &&
        box.width > 1 &&
        box.height > 1 &&
        element.getAttribute("aria-hidden") !== "true";
      const sentence = element.closest("p, li, dd, td, blockquote, figcaption");
      const inText =
        element.tagName === "A" &&
        style.display === "inline" &&
        sentence !== null &&
        sentence.textContent!.trim().length > element.textContent!.trim().length;
      if (!visible || inText) return [];
      // A box or a dot is pressed through its label as well.
      const label = element.closest("label");
      if (label && element.matches("input")) {
        const own = label.getBoundingClientRect();
        if (own.width * own.height > box.width * box.height) box = own;
      }
      if (box.width >= 43.5 && box.height >= 43.5) return [];
      const name = element.getAttribute("aria-label") || element.innerText || element.tagName;
      return [`${name.trim().slice(0, 40)} ${Math.round(box.width)}x${Math.round(box.height)}`];
    });
  });
}

/** How far the page scrolls sideways; a page that fits its window scrolls by nothing. */
export function sidewaysOverflow(page: Page) {
  return page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
}

/** The reader's look before anyone changed it, with the given differences. */
export async function preferLook(page: Page, look: Record<string, unknown>) {
  await page.addInitScript(
    ({ key, look }) => {
      if (window.localStorage.getItem(key)) return;
      window.localStorage.setItem(
        key,
        JSON.stringify({
          version: 1,
          theme: "system",
          fontScale: "standard",
          lineSpacing: "balanced",
          measure: "standard",
          fontFamily: "editorial",
          focusMode: false,
          paragraphSpacing: "balanced",
          firstLineIndent: "none",
          hyphenation: "auto",
          readingMode: "flow",
          letterSpacing: "normal",
          fontWeight: "regular",
          lineGuide: false,
          ...look,
        }),
      );
    },
    { key: PREFERENCES_KEY, look },
  );
}

/** Signs in with the test account, whose record the caller plays through `/api/reader-sync`. */
export async function signIn(page: Page, next: string) {
  await page.goto(`/login?next=${encodeURIComponent(next)}`);
  await page.locator('input[name="username"]').fill("anil");
  await page.locator('input[name="password"]').fill("test-reader-pass");
  await page.locator('button[type="submit"]').click();
  await page.waitForURL((url) => !url.pathname.startsWith("/login"));
}

/** What the server answers when it has these records for the account. */
export function syncAnswer(
  records: { progress?: unknown[]; highlights?: unknown[] } = {},
  acknowledged: string[] = [],
) {
  return {
    json: {
      cursor: 50,
      resetVersion: 0,
      seriesResets: [],
      acknowledged,
      errors: [],
      changes: { progress: [], savedPlaces: [], highlights: [], ...records },
      serverTime: "2026-12-02T10:00:00.000Z",
    },
  };
}
