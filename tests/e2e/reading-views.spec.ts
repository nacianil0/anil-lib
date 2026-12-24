import { expect, test, type Page } from "@playwright/test";
import {
  chaptersOf,
  hydrated,
  LOCAL_KEY,
  preferOzet,
  signIn,
  storedReading,
  syncAnswer,
} from "./series-helpers";

/**
 * A chapter of a series has two views, "Özet" and "Tam metin". Runs as a visitor without an
 * account, but for the last case: every chapter open to visitors has a summary, so the one
 * without is looked for in the series that ask for an account. Nothing here needs a database.
 */
const chapters = chaptersOf("series");
const first = chapters.find((chapter) => chapter.hasOzet);
/** Two neighbours that both have a summary, for what happens between chapters. */
const pair = chapters.find((chapter, index) => chapter.hasOzet && chapters[index + 1]?.hasOzet);
const without = [
  ["seri", "series"] as const,
  ["guvenlik", "series-guvenlik"] as const,
  ["boun", "series-boun"] as const,
].flatMap(([route, folder]) => {
  const chapter = chaptersOf(folder).find((entry) => !entry.hasOzet);
  return chapter ? [`/${route}/${chapter.slug}`] : [];
})[0];

test.setTimeout(120_000);

const full = (page: Page) => page.locator('.prose-reader[data-only-view="tam"]');
const ozet = (page: Page) => page.locator('.prose-reader[data-only-view="ozet"]');
const choice = (page: Page, name: "Özet" | "Tam metin") =>
  page.getByRole("radio", { name, exact: true });
const address = (chapter: { slug: string }, query = "") => `/seri/${chapter.slug}${query}`;

async function open(page: Page, target: string) {
  await page.goto(target);
  await hydrated(page);
}

/** The first words of the paragraph under the toolbar. */
function readingLine(page: Page) {
  return page.evaluate(() => {
    const blocks = document.querySelectorAll('.prose-reader[data-only-view="tam"] p');
    const block = [...blocks].find((p) => p.getBoundingClientRect().bottom > 84);
    return block?.textContent?.slice(0, 60) ?? "";
  });
}

async function scrollToShare(page: Page, share: number) {
  await page.evaluate((share) => {
    const root = document.querySelector('.prose-reader[data-only-view="tam"]')!;
    const top = root.getBoundingClientRect().top + window.scrollY;
    window.scrollTo(0, top + root.clientHeight * share);
  }, share);
  // The place is written at a gentle pace; wait for this one.
  await page.waitForTimeout(500);
}

test.describe("switching views", () => {
  test.skip(!first, "no chapter has a summary yet");

  test("one click changes the view, in place and without asking the server", async ({ page }) => {
    await open(page, address(first!));
    await expect(choice(page, "Tam metin")).toBeChecked();
    await expect(full(page)).toBeVisible();
    await expect(ozet(page)).toBeHidden();

    const requests: string[] = [];
    page.on("request", (request) => requests.push(request.url()));
    await page.evaluate(() => ((window as unknown as { kept: boolean }).kept = true));

    await choice(page, "Özet").click();
    await expect(choice(page, "Özet")).toBeChecked();
    await expect(ozet(page)).toBeVisible();
    await expect(full(page)).toBeHidden();
    await expect(page).toHaveURL(new RegExp(`${first!.slug}\\?gorunum=ozet$`));

    await choice(page, "Tam metin").click();
    await expect(full(page)).toBeVisible();
    await expect(page).toHaveURL(new RegExp(`${first!.slug}$`));
    await page.waitForTimeout(500);
    expect(requests.filter((url) => url.includes("/seri/"))).toEqual([]);
    expect(await page.evaluate(() => (window as unknown as { kept: boolean }).kept)).toBe(true);
  });

  test("the keyboard reaches the switch and one arrow key changes the view", async ({ page }) => {
    await open(page, address(first!));
    await choice(page, "Tam metin").focus();
    await page.keyboard.press("ArrowLeft");
    await expect(choice(page, "Özet")).toBeChecked();
    await expect(choice(page, "Özet")).toBeFocused();
    await expect(ozet(page)).toBeVisible();
  });

  test("a finger does it with one tap on a phone", async ({ browser }) => {
    const context = await browser.newContext({
      viewport: { width: 320, height: 640 },
      hasTouch: true,
    });
    const page = await context.newPage();
    await open(page, address(first!));
    await choice(page, "Özet").tap();
    await expect(ozet(page)).toBeVisible();
    const box = (await choice(page, "Tam metin").boundingBox())!;
    expect(box.height).toBeGreaterThanOrEqual(44);
    expect(box.width).toBeGreaterThanOrEqual(44);
    await context.close();
  });
});

test.describe("the reader's place", () => {
  test.skip(!first, "no chapter has a summary yet");

  test("coming back from the summary finds the paragraph that was left", async ({ page }) => {
    await open(page, address(first!));
    await scrollToShare(page, 0.4);
    const left = await readingLine(page);
    const offset = await page.evaluate(() => window.scrollY);

    await choice(page, "Özet").click();
    await expect(ozet(page)).toBeVisible();
    // The summary opens at its own beginning, under the chapter's title.
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(400);

    await page.getByRole("button", { name: "Tam metni oku" }).click();
    await expect(full(page)).toBeVisible();
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(offset);
    expect(await readingLine(page)).toBe(left);

    // The full text is still being read: the summary took nothing from it.
    const { progress } = await storedReading(page);
    expect(progress[first!.articleId].completed).toBe(false);
    expect(progress[first!.articleId].scrollRatio).toBeGreaterThan(0.3);
    await expect(page.locator(`aside a[href="/seri/${first!.slug}"]`)).toContainText(
      "Devam ediyor",
    );
  });

  test("someone who leaves a summary halfway is shown the way to what they looked for", async ({
    browser,
  }) => {
    for (const screen of [
      { viewport: { width: 1366, height: 768 } },
      { viewport: { width: 375, height: 812 }, hasTouch: true, isMobile: true },
    ]) {
      const page = await (await browser.newContext(screen)).newPage();
      await preferOzet(page);
      await open(page, address(first!));
      await expect(ozet(page)).toBeVisible();
      await page.evaluate(() => window.scrollBy(0, 300));
      await page.waitForTimeout(300);

      await choice(page, "Tam metin").click();
      await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
      const bar = page.locator(".reader-float");
      const said = bar.getByText("Tam metnin başındasın; aradığın bölümü seçebilirsin.");
      await expect(said).toBeVisible();
      await bar.getByRole("button", { name: "İçindekiler" }).click();
      await expect(said).toHaveCount(0);

      const contents = page.getByRole("dialog", { name: "İçindekiler", exact: true });
      await expect(contents).toBeFocused();
      const link = contents.getByRole("link").nth(2);
      const name = (await link.innerText()).trim();
      await link.click();
      await expect(contents).toHaveCount(0);
      const heading = full(page).getByRole("heading", { name, exact: true });
      await expect(heading).toBeFocused();
      await expect(heading).toBeInViewport();
      await page.context().close();
    }
  });

  test("Back and Forward open the view and the place of that step", async ({ page }) => {
    await open(page, address(first!));
    await scrollToShare(page, 0.3);
    const left = await readingLine(page);
    await choice(page, "Özet").click();
    await expect(ozet(page)).toBeVisible();

    await page.goBack();
    await expect(full(page)).toBeVisible();
    await expect(choice(page, "Tam metin")).toBeChecked();
    await page.waitForTimeout(400);
    expect(await readingLine(page)).toBe(left);

    await page.goForward();
    await expect(ozet(page)).toBeVisible();
    await expect(choice(page, "Özet")).toBeChecked();
  });

  test("the two readings survive a reload, each in its own view", async ({ page }) => {
    await open(page, address(first!));
    await scrollToShare(page, 0.35);
    const left = await readingLine(page);
    await choice(page, "Özet").click();
    await expect(ozet(page)).toBeVisible();

    await page.reload();
    await hydrated(page);
    await expect(ozet(page)).toBeVisible();
    await expect(choice(page, "Özet")).toBeChecked();

    await choice(page, "Tam metin").click();
    await expect.poll(() => readingLine(page)).toBe(left);
  });

  test("switching while the chapter still opens loses no place", async ({ page }) => {
    await open(page, address(first!));
    await scrollToShare(page, 0.6);
    const later = await readingLine(page);
    const stored = await page.evaluate((key) => localStorage.getItem(key), LOCAL_KEY);
    await scrollToShare(page, 0.2);
    expect(await readingLine(page)).not.toBe(later);

    // Another device read on, and its place has arrived; here the fonts take their time.
    await page.evaluate(([key, value]) => localStorage.setItem(key, value), [LOCAL_KEY, stored!]);
    await page.addInitScript(() => {
      const settled = new Promise((resolve) => setTimeout(resolve, 1500));
      Object.defineProperty(document.fonts, "ready", { value: settled });
    });
    await page.reload();
    await hydrated(page);
    await choice(page, "Özet").click();
    await expect(ozet(page)).toBeVisible();
    await page.waitForTimeout(2000);
    // The place of the full text is not looked for in the summary.
    expect(await page.evaluate(() => window.scrollY)).toBe(0);

    await choice(page, "Tam metin").click();
    await expect(full(page)).toBeVisible();
    await expect.poll(() => readingLine(page)).toBe(later);
  });

  test("a reload the browser answers late still opens the reader's place", async ({ page }) => {
    await open(page, address(first!));
    await scrollToShare(page, 0.6);
    const left = await readingLine(page);

    // On a slow page the browser puts back its own offset after the reader has put back theirs.
    await page.addInitScript(() => {
      const settled = new Promise((resolve) => setTimeout(resolve, 800));
      Object.defineProperty(document.fonts, "ready", { value: settled });
      void settled.then(() =>
        requestAnimationFrame(() => setTimeout(() => window.scrollTo(0, 400))),
      );
    });
    await page.reload();
    await hydrated(page);
    await page.waitForTimeout(1500);
    expect(await readingLine(page)).toBe(left);
  });

  test("a summary that fits the screen is not finished by opening it", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 2600 });
    await open(page, address(first!, "?gorunum=ozet"));
    await expect(ozet(page)).toBeVisible();
    await page.waitForTimeout(3000);
    const { progress } = await storedReading(page);
    expect(progress[`${first!.articleId}~ozet`]?.completed ?? false).toBe(false);
    await expect(
      page.getByRole("button", { name: "Özeti tamamlandı olarak işaretle" }),
    ).toBeVisible();
  });
});

test.describe("no other view is ever seen", () => {
  test.skip(!first, "no chapter has a summary yet");

  /** Notes, from the first frame on, every frame in which a body the reader did not ask for shows. */
  async function watchFrames(page: Page, unwanted: "tam" | "ozet") {
    await page.addInitScript((unwanted) => {
      const seen: number[] = [];
      (window as unknown as { seen: number[] }).seen = seen;
      const look = () => {
        const body = document.querySelector(`.prose-reader[data-only-view="${unwanted}"]`);
        if (body && body.getClientRects().length > 0) seen.push(performance.now());
        requestAnimationFrame(look);
      };
      requestAnimationFrame(look);
    }, unwanted);
  }
  const framesSeen = (page: Page) =>
    page.evaluate(() => (window as unknown as { seen: number[] }).seen.length);

  test("a reader of the summaries never sees the full text while a chapter opens", async ({
    page,
  }) => {
    await preferOzet(page);
    await watchFrames(page, "tam");
    await open(page, address(first!));
    await expect(ozet(page)).toBeVisible();
    await page.waitForTimeout(500);
    expect(await framesSeen(page)).toBe(0);
  });

  test("a reader without a preference gets the full text and never sees the summary", async ({
    page,
  }) => {
    await watchFrames(page, "ozet");
    await open(page, address(first!));
    await expect(full(page)).toBeVisible();
    await page.waitForTimeout(500);
    expect(await framesSeen(page)).toBe(0);
  });
});

test.describe("from chapter to chapter", () => {
  test.skip(!pair, "no two neighbouring chapters have a summary yet");

  test("a reader of the summaries stays in them, forward and back", async ({ page }) => {
    const next = chapters[chapters.indexOf(pair!) + 1];
    await open(page, address(pair!));
    await choice(page, "Özet").click();
    await page
      .getByRole("region", { name: "Sıradaki bölüm" })
      .getByRole("link", { name: new RegExp(next.title.slice(0, 12)) })
      .click();
    await page.waitForURL(`**${address(next)}**`);
    await expect(page.locator("main h1")).toContainText(next.title);
    await expect(ozet(page)).toBeVisible();
    await expect(full(page)).toBeHidden();
    // Opened at its top, not at the offset of the chapter before.
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);

    await page
      .getByRole("region", { name: "Sıradaki bölüm" })
      .getByRole("link", { name: /Önceki bölüm/ })
      .click();
    await expect(page.locator("main h1")).toContainText(pair!.title);
    await expect(ozet(page)).toBeVisible();
  });
});

test.describe("a chapter without a summary", () => {
  test.skip(!without || !first, "every chapter has a summary");

  test("opens the full text, says why, and does not end the reader's choice", async ({ page }) => {
    await preferOzet(page);
    await page.route("**/api/reader-sync", (route) => route.fulfill(syncAnswer()));
    if (!without!.startsWith("/seri/")) await signIn(page, without!);
    await open(page, without!);
    await expect(full(page)).toBeVisible();
    await expect(page.getByRole("note")).toHaveText("Bu bölümün özeti henüz yok; tam metni açtık.");
    await expect(page.getByRole("radiogroup", { name: "Görünüm" })).toHaveCount(0);
    await open(page, address(first!));
    await expect(ozet(page)).toBeVisible();
  });
});

test.describe("addresses", () => {
  test.skip(!first, "no chapter has a summary yet");

  test("a link to the summary opens it without changing the reader's own choice", async ({
    page,
  }) => {
    await open(page, address(first!, "?gorunum=ozet"));
    await expect(ozet(page)).toBeVisible();
    await open(page, address(first!));
    await expect(full(page)).toBeVisible();
  });

  test("a heading, a saved place and a mark open the full text, where they are", async ({
    page,
  }) => {
    const MARK = "22222222-2222-4222-8222-222222222222";
    await preferOzet(page);
    await open(page, address(first!, "?gorunum=tam"));
    const { heading, sentence } = await page.evaluate(() => {
      const root = document.querySelector('.prose-reader[data-only-view="tam"]')!;
      const headings = [...root.querySelectorAll("h2[id]")];
      const later = headings[Math.floor(headings.length / 2)];
      let block = later.nextElementSibling;
      while (block && block.tagName !== "P") block = block.nextElementSibling;
      return { heading: later.id, sentence: block!.textContent!.slice(0, 40) };
    });
    // Written from another page: the reader stores its own copy when it closes.
    await page.goto("/gizlilik");
    await page.evaluate(
      ({ key, articleId, mark, heading, sentence }) => {
        const data = JSON.parse(window.localStorage.getItem(key)!);
        const now = new Date().toISOString();
        const stamp = { clientUpdatedAt: now, deviceId: data.deviceId, changeVersion: 0 };
        const anchor = { exactText: sentence, prefixText: "", suffixText: "", blockIndex: 20 };
        data.savedPlaces[articleId] = {
          articleId,
          headingId: heading,
          scrollRatio: 0.5,
          anchor: { ...anchor, blockOffset: 0 },
          previewText: sentence,
          deletedAt: null,
          ...stamp,
        };
        data.highlights[mark] = {
          id: mark,
          articleId,
          ...anchor,
          headingId: heading,
          startOffset: 0,
          endOffset: sentence.length,
          createdAt: now,
          deletedAt: null,
          ...stamp,
        };
        window.localStorage.setItem(key, JSON.stringify(data));
      },
      { key: LOCAL_KEY, articleId: first!.articleId, mark: MARK, heading, sentence },
    );

    for (const target of [`#${heading}`, "?place=1", `?highlight=${MARK}`]) {
      // Another page first, so that each address is opened and not merely scrolled to.
      await page.goto("/gizlilik");
      await open(page, address(first!, target));
      await expect(full(page), target).toBeVisible();
      await expect
        .poll(
          () =>
            page.evaluate(
              (id) => document.getElementById(id)!.getBoundingClientRect().top,
              heading,
            ),
          { message: target },
        )
        .toBeLessThan(700);
      expect(await page.evaluate(() => window.scrollY), target).toBeGreaterThan(300);
    }
  });
});

test.describe("marks", () => {
  test.skip(!first, "no chapter has a summary yet");

  test("belong to the full text; the summary neither shows nor offers them", async ({ page }) => {
    await open(page, address(first!));
    const words = await page.evaluate(() => {
      const block = document.querySelector('.prose-reader[data-only-view="tam"] p')!;
      const range = document.createRange();
      const text = document.createTreeWalker(block, NodeFilter.SHOW_TEXT).nextNode()!;
      range.setStart(text, 0);
      range.setEnd(text, 20);
      const selection = window.getSelection()!;
      selection.removeAllRanges();
      selection.addRange(range);
      document.dispatchEvent(new MouseEvent("mouseup", { bubbles: true }));
      return range.toString();
    });
    await page.getByRole("button", { name: "İşaretle", exact: true }).click();
    await page.getByRole("button", { name: /^İşaretler/ }).click();
    await expect(page.getByRole("dialog", { name: "İşaretler" })).toContainText(words);
    await page.keyboard.press("Escape");

    await choice(page, "Özet").click();
    await expect(page.getByRole("button", { name: /^İşaretler/ })).toBeHidden();
    await page.evaluate(() => {
      const block = document.querySelector('.prose-reader[data-only-view="ozet"] p')!;
      const range = document.createRange();
      range.selectNodeContents(block);
      const selection = window.getSelection()!;
      selection.removeAllRanges();
      selection.addRange(range);
      document.dispatchEvent(new MouseEvent("mouseup", { bubbles: true }));
    });
    await page.waitForTimeout(500);
    await expect(page.getByRole("button", { name: "İşaretle", exact: true })).toHaveCount(0);
  });
});
