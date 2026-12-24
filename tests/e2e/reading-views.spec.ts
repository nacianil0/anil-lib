import { expect, test, type Page } from "@playwright/test";
import {
  chaptersOf,
  hydrated,
  LOCAL_KEY,
  preferLook,
  preferOzet,
  PREFERENCES_KEY,
  reading,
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

test.describe("another device's reading", () => {
  test.skip(!first, "no chapter has a summary yet");

  for (const [where, share] of [
    ["behind", 0.1],
    ["further on", 0.9],
  ] as const) {
    test(`${where} never moves a reader who has only looked at the summary since`, async ({
      page,
    }) => {
      await open(page, address(first!));
      const words = await full(page)
        .locator("> p")
        .evaluateAll((blocks) => blocks.map((block) => block.textContent!));
      let elsewhere: unknown[] = [];
      await page.route("**/api/reader-sync", async (route) => {
        await route.fulfill(syncAnswer({ progress: elsewhere }));
        elsewhere = [];
      });
      await signIn(page, address(first!));
      await hydrated(page);
      await page.waitForTimeout(500);
      await scrollToShare(page, 0.5);
      const line = await readingLine(page);
      await choice(page, "Özet").click();
      await expect(ozet(page)).toBeVisible();
      await page.waitForTimeout(500);
      await choice(page, "Tam metin").click();
      await expect.poll(() => readingLine(page)).toBe(line);
      await page.waitForTimeout(500);

      const index = Math.floor(words.length * share);
      // Read there a moment later: on a busy machine this reader's own last save may still be on
      // its way, and the newer of the two would rightly win.
      const later = new Date(Date.now() + 5000).toISOString();
      elsewhere = [
        {
          ...reading(first!.articleId, share, later),
          anchor: {
            exactText: words[index].slice(0, 200),
            prefixText: "",
            suffixText: "",
            blockIndex: index,
            blockOffset: 0,
          },
        },
      ];
      // As it does when the reader comes back to the tab.
      await page.evaluate(() => document.dispatchEvent(new Event("visibilitychange")));
      await expect.poll(() => elsewhere.length).toBe(0);
      await page.waitForTimeout(1500);
      expect(await readingLine(page)).toBe(line);
      await expect(page.getByText("Başka bir cihazda daha ileri okumuştun")).toHaveCount(
        share > 0.5 ? 1 : 0,
      );
    });
  }
});

test.describe("two columns", () => {
  test.skip(!first, "no chapter has a summary yet");

  /** Pages of the text itself, by where its last words stand: a page is two columns wide. */
  const pagesOfText = (page: Page) =>
    ozet(page).evaluate((body) => {
      const gap = parseFloat(getComputedStyle(body).columnGap);
      const words = document.createRange();
      words.selectNodeContents(body);
      const end = Math.max(...[...words.getClientRects()].map((line) => line.right));
      const width = end - body.getBoundingClientRect().left + body.scrollLeft;
      return Math.ceil(Math.round(((width + gap) / (body.clientWidth + gap)) * 2) / 2);
    });

  test("a summary of two full pages has two, and turns on and back", async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 768 });
    await preferLook(page, { readingMode: "paged" });
    let found = false;
    for (const chapter of chapters.filter((entry) => entry.hasOzet).slice(0, 8)) {
      await open(page, address(chapter, "?gorunum=ozet"));
      await page.evaluate(() => document.fonts.ready.then(() => undefined));
      await expect(page.getByText(/^Sayfa 1 \/ \d+$/)).toBeVisible();
      found = (await pagesOfText(page)) === 2;
      if (found) break;
    }
    test.skip(!found, "no summary of two pages among the first chapters");

    const left = () => ozet(page).evaluate((body) => Math.round(body.scrollLeft));
    await expect(page.getByText("Sayfa 1 / 2", { exact: true })).toBeVisible();
    await page.getByRole("button", { name: "Sonraki sayfa" }).click();
    await expect(page.getByText("Sayfa 2 / 2", { exact: true })).toBeVisible();
    await expect.poll(left).toBeGreaterThan(600);
    await page.getByRole("button", { name: "Önceki sayfa" }).click();
    await expect(page.getByText("Sayfa 1 / 2", { exact: true })).toBeVisible();
    await expect.poll(left).toBe(0);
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

test.describe("stepping back out of a chapter", () => {
  test.skip(!pair, "no two neighbouring chapters have a summary yet");

  /** Into a chapter from the series' page, some way into its full text, and to the summary. */
  async function chooseOzetOnTheWay(page: Page) {
    await page.goto("/seri");
    await page.locator(`a[href="/seri/${pair!.slug}"]`).first().click();
    await page.waitForURL(`**${address(pair!)}`);
    await hydrated(page);
    await scrollToShare(page, 0.3);
    await choice(page, "Özet").click();
    await expect(ozet(page)).toBeVisible();
    await page.goBack();
    await expect(full(page)).toBeVisible();
    // Long enough for the browser and the reader both to have put the text at its place.
    await page.waitForTimeout(800);
    expect(await page.evaluate(() => window.scrollY)).toBeGreaterThan(300);
  }
  const next = () => chapters[chapters.indexOf(pair!) + 1];

  test("keeps the summary for the chapters to come", async ({ page }) => {
    await chooseOzetOnTheWay(page);
    await page.goBack();
    await page.waitForURL(/\/seri$/);
    await open(page, address(next()));
    await expect(ozet(page)).toBeVisible();
  });

  test("gives it up once the reader reads on in the full text", async ({ page }) => {
    await chooseOzetOnTheWay(page);
    await page.mouse.move(700, 450);
    await page.mouse.wheel(0, 400);
    await page.waitForTimeout(400);
    await page.goBack();
    await page.waitForURL(/\/seri$/);
    await open(page, address(next()));
    await expect(full(page)).toBeVisible();
  });

  test("into one left in the full text counts only once the reader reads on there", async ({
    page,
  }) => {
    const chosen = () =>
      page.evaluate((key) => JSON.parse(localStorage.getItem(key)!).readingView, PREFERENCES_KEY);
    await open(page, address(pair!));
    await scrollToShare(page, 0.3);
    await page.locator(`aside a[href="${address(next())}"]`).click();
    await page.waitForURL(`**${address(next())}`);
    await expect(page.locator("main h1")).toContainText(next().title);
    await choice(page, "Özet").click();
    await expect(ozet(page)).toBeVisible();
    await page.goBack();
    await expect(full(page)).toBeVisible();
    await page.goBack();
    await page.waitForURL(`**${address(pair!)}`);
    await expect(page.locator("main h1")).toContainText(pair!.title);
    await expect(full(page)).toBeVisible();
    // Long enough for the browser and the reader both to have put the text at its place.
    await page.waitForTimeout(1000);
    expect(await page.evaluate(() => window.scrollY)).toBeGreaterThan(300);
    expect(await chosen()).toBe("ozet");
    await page.mouse.move(700, 450);
    await page.mouse.wheel(0, 400);
    await expect.poll(chosen).toBe("tam");
  });

  test("goes on to the next chapter in the view on screen", async ({ page }) => {
    await chooseOzetOnTheWay(page);
    // By the side bar, which needs no scrolling in the text. The link names the view for as
    // long as the reader's own choice is the summary; following it makes the full text that.
    await page.locator(`aside a[href="${address(next(), "?gorunum=tam")}"]`).click();
    await page.waitForURL((url) => url.pathname === address(next()));
    await expect(page.locator("main h1")).toContainText(next().title);
    await expect(full(page)).toBeVisible();
    await expect(ozet(page)).toBeHidden();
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

test.describe("a link to a bookmark or a mark", () => {
  test.skip(!first, "no chapter has a summary yet");

  const spot = (page: Page) =>
    page.evaluate(() => ({
      search: window.location.search,
      byRouter: Boolean(window.history.state?.__NA),
      view: window.history.state?.gorunum,
    }));

  /** Reads far beyond the spot the address led to, reloads, and expects to be there again. */
  async function readOnAndReload(page: Page) {
    await expect.poll(() => spot(page)).toEqual({ search: "?x=1", byRouter: true, view: "tam" });
    await scrollToShare(page, 0.6);
    const line = await readingLine(page);
    await page.reload();
    await hydrated(page);
    await expect.poll(() => readingLine(page)).toBe(line);
    await page.waitForTimeout(800);
    expect(await readingLine(page)).toBe(line);
  }

  test("leads to the bookmark once; a reload opens where the reader read last", async ({
    page,
  }) => {
    await open(page, address(first!));
    await scrollToShare(page, 0.2);
    const line = await readingLine(page);
    await page.getByRole("button", { name: /^İşaretler/ }).click();
    await page.getByRole("button", { name: "Buraya yer imi koy" }).click();
    await scrollToShare(page, 0.5);

    await open(page, address(first!, "?place=1&x=1"));
    await expect.poll(() => readingLine(page)).toBe(line);
    await readOnAndReload(page);
  });

  test("leads to the mark once; a reload opens where the reader read last", async ({ page }) => {
    await open(page, address(first!));
    await full(page)
      .locator("> p")
      .nth(3)
      .evaluate((block) => {
        const text = document.createTreeWalker(block, NodeFilter.SHOW_TEXT).nextNode()!;
        window.getSelection()!.setBaseAndExtent(text, 0, text, 20);
        block.scrollIntoView({ block: "center" });
      });
    await page.getByRole("button", { name: "İşaretle", exact: true }).click();
    const id = Object.keys((await storedReading(page)).highlights)[0];

    await open(page, address(first!, `?highlight=${id}&x=1`));
    await expect(full(page).locator("> p").nth(3)).toBeInViewport();
    await page.waitForTimeout(800);
    await readOnAndReload(page);
  });

  /** Marks the words the test has selected and opens the chapter by the link to them. */
  async function openAtMark(page: Page) {
    await page.getByRole("button", { name: "İşaretle", exact: true }).click();
    const id = Object.keys((await storedReading(page)).highlights)[0];
    await open(page, address(first!, `?highlight=${id}`));
    // The way to the mark is a smooth scroll; the place is written once it rests.
    await page.waitForTimeout(2000);
  }

  test("leads to the page of a word at the right edge of the right column", async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 768 });
    await preferLook(page, { readingMode: "paged" });
    await open(page, address(first!));
    await page.evaluate(() => document.fonts.ready.then(() => undefined));
    await page.waitForTimeout(500);
    await page.getByRole("button", { name: "Sonraki sayfa" }).click();
    await expect(page.getByText(/^Sayfa 2 \/ \d+$/)).toBeVisible();
    await page.waitForTimeout(1000);
    /** Selects a word that starts in the last tenth of this page, just before the gap. */
    const found = await full(page).evaluate((body) => {
      const { left } = body.getBoundingClientRect();
      const page = body.clientWidth + parseFloat(getComputedStyle(body).columnGap);
      const texts = document.createTreeWalker(body, NodeFilter.SHOW_TEXT);
      for (let node = texts.nextNode(); node; node = texts.nextNode()) {
        if (!node.parentElement!.closest("p")) continue;
        for (const word of node.textContent!.matchAll(/\p{L}{2,}/gu)) {
          const range = document.createRange();
          range.setStart(node, word.index);
          range.setEnd(node, word.index + word[0].length);
          const at = (range.getBoundingClientRect().left - left) / page;
          if (range.getClientRects().length !== 1 || at < 0.9 || at >= 1) continue;
          window.getSelection()!.removeAllRanges();
          window.getSelection()!.addRange(range);
          return true;
        }
      }
      return false;
    });
    test.skip(!found, "no such word on the second page");
    await openAtMark(page);
    await expect(page.getByText(/^Sayfa 2 \/ \d+$/)).toBeVisible();
  });

  for (const readOn of [false, true]) {
    const who = readOn ? "a reader who has read on from the mark" : "a reader at the mark";
    test(`two columns and back keep ${who} at their paragraph`, async ({ page }) => {
      await page.setViewportSize({ width: 1366, height: 768 });
      await preferLook(page, { readingMode: "flow" });
      await open(page, address(first!));
      const count = await full(page).locator("> p").count();
      await full(page)
        .locator("> p")
        .nth(Math.floor(count / 4))
        .evaluate((block) => {
          const text = document.createTreeWalker(block, NodeFilter.SHOW_TEXT).nextNode()!;
          window.getSelection()!.setBaseAndExtent(text, 0, text, 20);
          block.scrollIntoView({ block: "center" });
        });
      await openAtMark(page);
      if (readOn) await scrollToShare(page, 0.6);

      const line = await readingLine(page);
      const layout = async (mode: "Akış" | "Sayfalı") => {
        await page.getByRole("button", { name: "Okuma ayarları" }).click();
        const settings = page.getByRole("dialog", { name: "Okuma ayarları" });
        await settings.getByText(mode, { exact: true }).click();
        await page.keyboard.press("Escape");
        await page.waitForTimeout(800);
      };
      await layout("Sayfalı");
      const onPage = () =>
        full(page).evaluate((body, line) => {
          const block = [...body.querySelectorAll("p")].find((p) =>
            p.textContent!.startsWith(line),
          )!;
          const frame = body.getBoundingClientRect();
          return [...block.getClientRects()].some(
            (box) => box.left >= frame.left - 1 && box.left < frame.right,
          );
        }, line);
      await expect(page.getByText(/^Sayfa 1 \//)).toHaveCount(0);
      expect(await onPage()).toBe(true);
      await layout("Akış");
      await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(600);
    });
  }

  test("a look at the summary and two columns keep a reader who has read on from the bookmark", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1366, height: 768 });
    await preferLook(page, { readingMode: "flow" });
    await open(page, address(first!));
    await scrollToShare(page, 0.2);
    await page.getByRole("button", { name: /^İşaretler/ }).click();
    await page.getByRole("button", { name: "Buraya yer imi koy" }).click();
    await open(page, address(first!, "?place=1"));
    await expect(page.getByText("Kaldığın yerdesin")).toBeVisible();
    await page.waitForTimeout(500);
    await scrollToShare(page, 0.6);
    const line = await readingLine(page);

    await choice(page, "Özet").click();
    await expect(ozet(page)).toBeVisible();
    await page.waitForTimeout(500);
    await choice(page, "Tam metin").click();
    await expect.poll(() => readingLine(page)).toBe(line);
    for (const mode of ["Sayfalı", "Akış"]) {
      await page.getByRole("button", { name: "Okuma ayarları" }).click();
      const settings = page.getByRole("dialog", { name: "Okuma ayarları" });
      await settings.getByText(mode, { exact: true }).click();
      await page.keyboard.press("Escape");
      await page.waitForTimeout(800);
    }
    await expect.poll(() => readingLine(page)).toBe(line);
  });

  test("is let go by a reader who scrolls before the account has answered", async ({ page }) => {
    await open(page, address(first!));
    const words = await full(page)
      .locator("> p")
      .evaluateAll((blocks) => blocks.map((block) => block.textContent!));
    const at = "2026-12-01T10:00:00.000Z";
    const index = Math.floor(words.length * 0.2);
    const answer = syncAnswer();
    Object.assign(answer.json.changes, {
      savedPlaces: [
        {
          articleId: first!.articleId,
          headingId: null,
          scrollRatio: 0.2,
          anchor: {
            exactText: words[index].slice(0, 200),
            prefixText: "",
            suffixText: "",
            blockIndex: index,
            blockOffset: 0,
          },
          previewText: "yer imi",
          deletedAt: null,
          clientUpdatedAt: at,
          deviceId: "11111111-1111-4111-8111-111111111111",
          changeVersion: 3,
        },
      ],
    });
    await page.route("**/api/reader-sync", async (route) => {
      await new Promise((resolve) => setTimeout(resolve, 2500));
      await route.fulfill(answer);
    });
    await signIn(page, address(first!, "?place=1"));
    await hydrated(page);
    await scrollToShare(page, 0.05);
    await page.waitForTimeout(3000);
    await scrollToShare(page, 0.6);
    const line = await readingLine(page);
    expect(new URL(page.url()).search).toBe("");
    await page.reload();
    await hydrated(page);
    await expect.poll(() => readingLine(page)).toBe(line);
    await page.waitForTimeout(3000);
    expect(await readingLine(page)).toBe(line);
  });

  for (const marked of [true, false]) {
    const goal = marked ? "the bookmark that comes with it" : "the account's place without one";
    test(`opened before the account has answered, leads to ${goal}`, async ({ page }) => {
      await open(page, address(first!));
      const words = await full(page)
        .locator("> p")
        .evaluateAll((blocks) => blocks.map((block) => block.textContent!));
      const at = "2026-12-01T10:00:00.000Z";
      const record = (index: number) => ({
        articleId: first!.articleId,
        headingId: null,
        scrollRatio: 0.5,
        anchor: {
          exactText: words[index].slice(0, 200),
          prefixText: "",
          suffixText: "",
          blockIndex: index,
          blockOffset: 0,
        },
        clientUpdatedAt: at,
        deviceId: "11111111-1111-4111-8111-111111111111",
        changeVersion: 3,
      });
      const [bookmarked, readTo] = [0.2, 0.6].map((share) => Math.floor(words.length * share));
      const answer = syncAnswer({
        progress: [{ ...record(readTo), completed: false, lastReadAt: at }],
      });
      const saved = { ...record(bookmarked), previewText: "yer imi", deletedAt: null };
      Object.assign(answer.json.changes, { savedPlaces: marked ? [saved] : [] });
      await page.route("**/api/reader-sync", async (route) => {
        await new Promise((resolve) => setTimeout(resolve, 1200));
        await route.fulfill(answer);
      });

      await signIn(page, address(first!, "?place=1"));
      await hydrated(page);
      const goalLine = words[marked ? bookmarked : readTo].slice(0, 60);
      await expect.poll(() => readingLine(page)).toBe(goalLine);
      await expect(page.getByText("Kaldığın yerdesin")).toBeVisible();
      await page.waitForTimeout(1500);
      expect(await readingLine(page)).toBe(goalLine);
      if (marked) expect(new URL(page.url()).search).toBe("");
    });
  }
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

  test("words chosen in the full text are let go when a finger opens the summary", async ({
    browser,
  }) => {
    const context = await browser.newContext({
      viewport: { width: 375, height: 812 },
      hasTouch: true,
      isMobile: true,
    });
    const page = await context.newPage();
    await open(page, address(first!));
    await full(page)
      .locator("> p")
      .nth(1)
      .evaluate((block) => window.getSelection()!.selectAllChildren(block));
    const button = page.getByRole("button", { name: "İşaretle", exact: true });
    await expect(button).toBeVisible();
    await choice(page, "Özet").tap();
    await expect(ozet(page)).toBeVisible();
    await expect(button).toHaveCount(0);
    expect(await page.evaluate(() => window.getSelection()!.toString())).toBe("");
    await choice(page, "Tam metin").tap();
    await expect(full(page)).toBeVisible();
    await page.waitForTimeout(500);
    await expect(button).toHaveCount(0);
    await context.close();
  });
});
