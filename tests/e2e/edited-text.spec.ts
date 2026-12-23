import { readFileSync } from "node:fs";
import path from "node:path";
import { expect, test, type Page } from "@playwright/test";

/**
 * Series chapters are revised after publication. A reader who comes back to one must land
 * on their own paragraph, or be told that it changed — never in a section they were not in.
 */
type CatalogArticle = { articleId: string; slug: string; readingOrder: number };

const catalog = JSON.parse(
  readFileSync(path.join(process.cwd(), "content", "series", "catalog.json"), "utf8"),
) as { articles: CatalogArticle[] };
const article = [...catalog.articles].sort((a, b) => a.readingOrder - b.readingOrder)[4];

const LOCAL_KEY = "anil-lib:reader-data:v2:local";
const DEVICE = "11111111-1111-4111-8111-111111111111";
const MARK = "22222222-2222-4222-8222-222222222222";
/** The dev server compiles the route on the first visit; on a busy machine that is slow. */
const COMPILE_TIMEOUT = 60_000;
test.setTimeout(120_000);

/** Toolbar offset + the gap the reader restores with; see `use-reader-layout`. */
const READING_LINE = 76;
const TOLERANCE = 40;
const REMOVED = "Bu cümle düzenlemede kaldırıldı ve yerine bambaşka sözcükler geldi.";

type Stored = { headingId: string | null; ratio?: number; text: string };

/** Writes the record a reader of the old text left behind, before the page's own scripts run. */
async function leaveBehind(page: Page, kind: "progress" | "highlight", stored: Stored) {
  await page.addInitScript(
    ({ key, articleId, device, mark, kind, stored }) => {
      if (window.localStorage.getItem(key)) return;
      const now = new Date().toISOString();
      const stamp = { clientUpdatedAt: now, deviceId: device, changeVersion: 0 };
      const context = { prefixText: "", suffixText: "", blockIndex: 9 };
      window.localStorage.setItem(
        key,
        JSON.stringify({
          version: 2,
          workspaceId: "local",
          deviceId: device,
          cursor: 0,
          currentArticleId: articleId,
          progress:
            kind === "progress"
              ? {
                  [articleId]: {
                    articleId,
                    headingId: stored.headingId,
                    scrollRatio: stored.ratio ?? 0.6,
                    anchor: { exactText: stored.text, ...context, blockOffset: 0.3 },
                    completed: false,
                    lastReadAt: now,
                    ...stamp,
                  },
                }
              : {},
          savedPlaces: {},
          highlights:
            kind === "highlight"
              ? {
                  [mark]: {
                    id: mark,
                    articleId,
                    exactText: stored.text,
                    ...context,
                    headingId: stored.headingId,
                    startOffset: 0,
                    endOffset: stored.text.length,
                    createdAt: now,
                    ...stamp,
                  },
                }
              : {},
          outbox: [],
          lastSyncAt: null,
        }),
      );
    },
    { key: LOCAL_KEY, articleId: article.articleId, device: DEVICE, mark: MARK, kind, stored },
  );
}

async function open(page: Page, query = "") {
  await page.goto(`/seri/${article.slug}${query}`);
  await expect(page.locator(".prose-reader p").first()).toBeVisible({ timeout: COMPILE_TIMEOUT });
}

/** A heading deep in the chapter, read from the page so that edits do not break the test. */
async function laterSection(page: Page): Promise<string> {
  await open(page);
  return page.evaluate(() => {
    const ids = Array.from(document.querySelectorAll(".prose-reader h2[id]"), (h) => h.id);
    return ids[Math.floor(ids.length / 2)];
  });
}

function topOf(page: Page, id: string) {
  return page.evaluate((id) => document.getElementById(id)!.getBoundingClientRect().top, id);
}

test("a changed paragraph brings the reader to the start of its section, and says so", async ({
  page,
}) => {
  const section = await laterSection(page);
  await page.evaluate((key) => window.localStorage.removeItem(key), LOCAL_KEY);
  await leaveBehind(page, "progress", { headingId: section, text: REMOVED });
  await open(page);

  const notice = page.getByRole("status").filter({ hasText: "Kaldığın paragraf değişti" });
  await expect(notice).toBeVisible();
  expect(Math.abs((await topOf(page, section)) - READING_LINE)).toBeLessThan(TOLERANCE);
});

test("a removed section brings the reader to the start, not to a share of the page", async ({
  page,
}) => {
  await leaveBehind(page, "progress", {
    headingId: "kaldirilan-bolum",
    ratio: 0.8,
    text: REMOVED,
  });
  await open(page);

  const notice = page.getByRole("status").filter({ hasText: "yazının başındasın" });
  await expect(notice).toBeVisible();
  await expect(notice.getByRole("button", { name: "Baştan başla" })).toHaveCount(0);
  expect(await page.evaluate(() => window.scrollY)).toBeLessThan(20);
});

test("a link to a mark whose sentence is gone explains itself and keeps the quote", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await leaveBehind(page, "highlight", { headingId: "kaldirilan-bolum", text: REMOVED });
  await open(page, `?highlight=${MARK}`);

  const notice = page.getByRole("status").filter({ hasText: "İşaretlediğin cümle değişti" });
  await expect(notice).toBeVisible();
  // The whole sentence is readable on a phone, not cut off by the buttons beside it.
  expect(
    await notice
      .locator("span")
      .first()
      .evaluate((el) => el.scrollWidth <= el.clientWidth + 1),
  ).toBe(true);

  // On a phone the marks are one step inside the reader's menu.
  await page.getByRole("button", { name: "Menü" }).click();
  await page.getByRole("button", { name: /^İşaretler/ }).click();
  const panel = page.getByRole("dialog", { name: "İşaretler" });
  await expect(panel.getByText(REMOVED)).toBeVisible();
  await expect(panel.getByText("Metin değişti, yeri bulunamadı")).toBeVisible();
  await panel.getByRole("button", { name: "İşareti kaldır" }).click();
  await expect(panel.getByText(REMOVED)).toHaveCount(0);
});
