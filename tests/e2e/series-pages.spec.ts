import { expect, test, type Page } from "@playwright/test";
import {
  chaptersOf,
  hydrated,
  leaveReading,
  preferOzet,
  reading,
  sidewaysOverflow,
  signIn,
  smallTargets,
  syncAnswer,
} from "./series-helpers";

/**
 * The pages that lead to the reading: the front page, a series' own page and a signed-in
 * reader's home. Each has one filled button, says which chapter it opens, and counts in the
 * view the reader reads in. Needs no database: the account's server is played by the test.
 */
const chapters = chaptersOf("series");
const [first, second, third] = chapters;
const withOzet = chapters.filter((chapter) => chapter.hasOzet);
const everyOzet = withOzet.length === chapters.length;

test.setTimeout(90_000);

const onward = (page: Page) => page.getByRole("link", { name: "Kaldığın yerden devam et" });
const begin = (page: Page) => page.getByRole("link", { name: "Seriye başla", exact: true });
const phase = (page: Page, number: number) =>
  page.locator(`#faz-${String(number).padStart(2, "0")}`);
const opened = (page: Page) =>
  page.locator("details[open]").evaluateAll((nodes) => nodes.map((node) => node.id));

test.describe("one way on", () => {
  test("a half-read chapter is where every page's button leads, and it says which", async ({
    page,
  }) => {
    await leaveReading(page, [reading(first.articleId, 1), reading(second.articleId, 0.34)]);
    for (const target of ["/", "/seri"]) {
      await page.goto(target);
      await expect(onward(page), target).toHaveCount(1);
      await expect(onward(page), target).toHaveAttribute("href", `/seri/${second.slug}`);
      await expect(begin(page), target).toHaveCount(0);
      const main = page.getByRole("main");
      await expect(main.getByText(second.title).first(), target).toBeVisible();
      await expect(main.getByText("%34 okundu"), target).toBeVisible();
    }
  });

  test("after a finished chapter it leads to the next one", async ({ page }) => {
    await leaveReading(page, [reading(first.articleId, 1), reading(second.articleId, 1)]);
    for (const target of ["/", "/seri"]) {
      await page.goto(target);
      await expect(onward(page), target).toHaveAttribute("href", `/seri/${third.slug}`);
      await expect(page.getByRole("main").getByText("Sıradaki bölüm"), target).toBeVisible();
    }
  });

  test("a first visit begins, and counts nothing that was not read", async ({ page }) => {
    for (const target of ["/", "/seri"]) {
      await page.goto(target);
      await expect(begin(page), target).toHaveAttribute("href", `/seri/${first.slug}`);
      await expect(page.getByText(/^0 \//), target).toHaveCount(0);
    }
  });
});

test.describe("the chapters of a series", () => {
  test("open on the phase being read, and remember what was opened by hand", async ({ page }) => {
    await leaveReading(page, [reading(first.articleId, 1), reading(second.articleId, 0.34)]);
    await page.goto("/seri");
    await expect.poll(() => opened(page)).toEqual(["faz-01"]);
    await expect(page.locator('[aria-current="step"]')).toContainText(second.title);

    await phase(page, 3).locator("summary").click();
    await expect(phase(page, 3).getByRole("link").first()).toBeVisible();
    await phase(page, 1).locator("summary").click();
    await expect.poll(() => opened(page)).toEqual(["faz-03"]);

    const chapter = phase(page, 3).getByRole("link").nth(4);
    await chapter.scrollIntoViewIfNeeded();
    const before = await page.evaluate(() => window.scrollY);
    await chapter.click();
    await page.waitForURL(/\/seri\/[^/]+$/);
    await hydrated(page);
    await page.goBack();
    await expect.poll(() => opened(page)).toEqual(["faz-03"]);
    await expect
      .poll(() => page.evaluate(() => window.scrollY).then((now) => Math.abs(now - before)))
      .toBeLessThan(80);
  });

  test("a phase's own address opens it and brings it into view", async ({ page }) => {
    await page.goto("/");
    await page.locator('main a[href="/seri#faz-07"]').click();
    await page.waitForURL(/\/seri#faz-07$/);
    await expect.poll(() => opened(page)).toEqual(["faz-07"]);
    await expect
      .poll(() => phase(page, 7).evaluate((node) => node.getBoundingClientRect().top))
      .toBeLessThan(120);
    expect(
      await phase(page, 7).evaluate((node) => node.getBoundingClientRect().top),
    ).toBeGreaterThanOrEqual(0);
  });

  test("the keyboard opens a phase and reaches its chapters", async ({ page }) => {
    await page.goto("/seri");
    await expect.poll(() => opened(page)).toEqual(["faz-01"]);
    await phase(page, 2).locator("summary").focus();
    await page.keyboard.press("Enter");
    await expect.poll(() => opened(page)).toEqual(["faz-01", "faz-02"]);
    await page.keyboard.press("Tab");
    await expect(phase(page, 2).getByRole("link").first()).toBeFocused();
  });
});

test.describe("without a script", () => {
  test.use({ javaScriptEnabled: false });

  test("the series can still be entered and its phases opened", async ({ page }) => {
    await page.goto("/seri");
    await expect(begin(page)).toHaveAttribute("href", `/seri/${first.slug}`);
    await expect(phase(page, 1).getByRole("link").first()).toBeHidden();
    await phase(page, 1).locator("summary").click();
    await expect(phase(page, 1).getByRole("link").first()).toBeVisible();
  });
});

test.describe("a reader of the summaries", () => {
  test.skip(withOzet.length === 0, "no chapter has a summary yet");

  test("chooses them on the series page, and every link follows", async ({ page }) => {
    await page.goto("/seri");
    const bolumler = page.getByRole("region", { name: "Bölümler" });
    await expect(bolumler.getByRole("radio", { name: "Tam metin" })).toBeChecked();
    await bolumler.getByRole("radio", { name: "Özet", exact: true }).click();
    const link = page.locator(`main a[href="/seri/${withOzet[0].slug}?gorunum=ozet"]`);
    await expect(link.first()).toBeAttached();

    await page.reload();
    await expect(bolumler.getByRole("radio", { name: "Özet", exact: true })).toBeChecked();
    await expect(link.first()).toBeAttached();
  });

  test("counts what was read in this view, and says what was finished in the other", async ({
    page,
  }) => {
    test.skip(!everyOzet, "counted as summaries once every chapter has one");
    await preferOzet(page);
    await leaveReading(page, [
      reading(`${first.articleId}~ozet`, 1),
      reading(`${second.articleId}~ozet`, 1),
      reading(first.articleId, 1),
    ]);
    await page.goto("/seri");
    await expect(page.getByText(`2 / ${chapters.length} özet tamamlandı`)).toBeVisible();
    await expect(page.getByText("Tam metinde tamamladığın: 1")).toBeVisible();
    await expect(onward(page)).toHaveAttribute("href", `/seri/${third.slug}?gorunum=ozet`);
    await page.goto("/");
    await expect(onward(page)).toHaveAttribute("href", `/seri/${third.slug}?gorunum=ozet`);
  });
});

test.describe("an account on a new device", () => {
  const known = () =>
    syncAnswer({ progress: [reading(first.articleId, 1), reading(second.articleId, 0.34)] });

  for (const target of ["/", "/seri"]) {
    test(`${target} waits for the record instead of showing an empty one`, async ({ page }) => {
      let release = () => {};
      const held = new Promise<void>((resolve) => (release = resolve));
      await page.route("**/api/reader-sync", async (route) => {
        await held;
        await route.fulfill(known());
      });
      await signIn(page, target);
      await expect(page.getByText("Kaldığın yer hesabından alınıyor…")).toBeVisible();
      await expect(begin(page)).toHaveCount(0);
      await expect(page.getByText(/^0 \//)).toHaveCount(0);

      release();
      await expect(onward(page)).toHaveAttribute("href", `/seri/${second.slug}`);
      await expect(page.getByText("Kaldığın yer hesabından alınıyor…")).toHaveCount(0);
    });

    test(`${target} says when the record could not be fetched, and offers to try again`, async ({
      page,
    }) => {
      let works = false;
      await page.route("**/api/reader-sync", (route) =>
        works
          ? route.fulfill(known())
          : route.fulfill({ status: 500, json: { error: "sync_failed" } }),
      );
      await signIn(page, target);
      const notice = page
        .getByRole("status")
        .filter({ hasText: "Okuma kayıtların alınamadı; sayılar eksik olabilir." });
      await expect(notice).toBeVisible();
      // The reading is not held back meanwhile.
      await expect(begin(page).first()).toBeVisible();
      works = true;
      await notice.getByRole("button", { name: "Yeniden dene" }).click();
      await expect(onward(page)).toHaveAttribute("href", `/seri/${second.slug}`);
      await expect(notice).toHaveCount(0);
    });
  }
});

test.describe("on a phone", () => {
  test.use({ viewport: { width: 375, height: 812 }, hasTouch: true, isMobile: true });

  test("everything that can be pressed is a fingertip wide and tall", async ({ page }) => {
    await leaveReading(page, [reading(first.articleId, 1), reading(second.articleId, 0.34)]);
    for (const target of ["/", "/seri"]) {
      await page.goto(target);
      await expect(onward(page)).toBeVisible();
      expect(await smallTargets(page), target).toEqual([]);
      expect(await sidewaysOverflow(page), target).toBe(0);
    }
    await page.getByRole("button", { name: "İlerlemeyi sıfırla" }).tap();
    expect(await smallTargets(page), "sıfırlama sorusu").toEqual([]);
  });
});
