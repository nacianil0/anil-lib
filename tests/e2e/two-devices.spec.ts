import { expect, test, type Browser, type Page } from "@playwright/test";
import { chaptersOf, hydrated, signIn } from "./series-helpers";

/**
 * One account on two devices, each reading its own view of the same chapter. The records
 * go through the real server, so this runs where one with a database is up.
 */
const chapter = chaptersOf("series").find((entry) => entry.hasOzet);
const FULL = chapter?.articleId ?? "";
const OZET = `${FULL}~ozet`;

test.setTimeout(180_000);

type Entry = { scrollRatio: number; completed: boolean; clientUpdatedAt: string };

/** What this device holds for the account, and whether anything still waits to be sent. */
function held(page: Page) {
  return page.evaluate(() => {
    const key = Object.keys(localStorage).find(
      (name) => name.startsWith("anil-lib:reader-data:v2:") && !name.endsWith(":local"),
    );
    const data = JSON.parse(localStorage.getItem(key ?? "") ?? "null");
    return {
      waiting: data?.outbox.length ?? 0,
      synced: data?.lastSyncAt ?? null,
      progress: (data?.progress ?? {}) as Record<string, Entry>,
    };
  });
}

const sent = (page: Page) =>
  expect
    .poll(async () => {
      const { waiting, synced } = await held(page);
      return waiting === 0 && synced !== null;
    })
    .toBe(true);

async function read(page: Page, view: "tam" | "ozet", share: number) {
  await page.evaluate(
    ({ view, share }) => {
      const root = document.querySelector(`.prose-reader[data-only-view="${view}"]`)!;
      const top = root.getBoundingClientRect().top + window.scrollY;
      window.scrollTo(0, top + root.clientHeight * share);
    },
    { view, share },
  );
  await page.waitForTimeout(700);
}

/** The first words of the block under the toolbar. */
const readingLine = (page: Page, view: "tam" | "ozet") =>
  page.evaluate((view) => {
    const blocks = document.querySelectorAll(`.prose-reader[data-only-view="${view}"] p`);
    const block = [...blocks].find((p) => p.getBoundingClientRect().bottom > 84);
    return block?.textContent?.slice(0, 60) ?? "";
  }, view);

async function device(browser: Browser, size: { width: number; height: number }, address: string) {
  const context = await browser.newContext({ viewport: size });
  const page = await context.newPage();
  await signIn(page, address);
  return { context, page };
}

const choose = (page: Page, view: "tam" | "ozet") =>
  page.getByRole("radio", { name: view === "tam" ? "Tam metin" : "Özet", exact: true }).click();

/** Reloads a device until it holds the other one's place: the server's answer takes a moment. */
async function learns(page: Page, other: Page, unit: string) {
  const place = (await held(other)).progress[unit].scrollRatio;
  await page.reload();
  await hydrated(page);
  await expect
    .poll(async () => (await held(page)).progress[unit]?.scrollRatio, { timeout: 15_000 })
    .toBe(place);
}

/** Opened afresh, the chapter stands at these lines, whichever view the reader looks at. */
async function opensAt(page: Page, lines: Record<"tam" | "ozet", string>) {
  await page.reload();
  await hydrated(page);
  for (const view of ["tam", "ozet"] as const) {
    await choose(page, view);
    await expect.poll(() => readingLine(page, view)).toBe(lines[view]);
  }
}

/** The account's first device, with nothing read of the series yet. */
async function firstDevice(browser: Browser) {
  const desk = await device(browser, { width: 1280, height: 900 }, "/seri");
  const reset = await desk.page.evaluate(() =>
    fetch("/api/reader-reset", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ seriesId: "ai" }),
    }).then((response) => response.status),
  );
  test.skip(reset === 503, "no database behind this server");
  expect(reset).toBe(200);
  return desk;
}

test("a chapter opens where another device left it", async ({ browser }) => {
  test.skip(!chapter, "no chapter has a summary yet");
  const address = `/seri/${chapter!.slug}`;
  const desk = await firstDevice(browser);
  await desk.page.goto(address);
  await hydrated(desk.page);
  await read(desk.page, "tam", 0.45);
  const first = await readingLine(desk.page, "tam");
  await sent(desk.page);

  // A phone that has never held this account goes straight to the chapter.
  const phone = await device(browser, { width: 375, height: 600 }, address);
  await hydrated(phone.page);
  await expect.poll(() => readingLine(phone.page, "tam")).toBe(first);
  await expect(phone.page.getByText("Kaldığın yerdesin")).toBeVisible();
  await sent(phone.page);

  // The desk reads on; the phone, holding the older place, opens the chapter again.
  await read(desk.page, "tam", 0.6);
  const second = await readingLine(desk.page, "tam");
  await sent(desk.page);
  await phone.page.reload();
  await hydrated(phone.page);
  await expect.poll(() => readingLine(phone.page, "tam")).toBe(second);
  await sent(phone.page);

  // Moved before the account answered, the reader is asked and not moved.
  await read(desk.page, "tam", 0.75);
  const third = await readingLine(desk.page, "tam");
  await sent(desk.page);
  let answer = () => {};
  const answered = new Promise<void>((resolve) => (answer = resolve));
  await phone.page.route("**/api/reader-sync", async (route) => {
    await answered;
    await route.continue();
  });
  await phone.page.reload();
  await hydrated(phone.page);
  await expect.poll(() => readingLine(phone.page, "tam")).toBe(second);
  await read(phone.page, "tam", 0.2);
  const where = await readingLine(phone.page, "tam");
  answer();
  const go = phone.page.getByRole("button", { name: "Oraya git" });
  await expect(go).toBeVisible();
  expect(await readingLine(phone.page, "tam")).toBe(where);
  await go.click();
  await expect.poll(() => readingLine(phone.page, "tam")).toBe(third);

  await phone.context.close();
  await desk.context.close();
});

test("a finished mark taken back before the first answer stays off", async ({ browser }) => {
  test.skip(!chapter, "no chapter has a summary yet");
  const address = `/seri/${chapter!.slug}?gorunum=tam`;
  const mark = (page: Page) =>
    page.getByRole("button", { name: "Tamamlandı olarak işaretle", exact: true }).first();
  const takeBack = (page: Page) =>
    page.getByRole("button", { name: "Geri al", exact: true }).first();
  const desk = await firstDevice(browser);
  await desk.page.goto(address);
  await hydrated(desk.page);
  // Read to its end, which finishes it: pressing the button would scroll there too.
  await read(desk.page, "tam", 1);
  await expect(takeBack(desk.page)).toBeVisible();
  await sent(desk.page);
  await desk.page.goto("about:blank");

  // Another device reads on in it, so the account has news for the first one.
  const phone = await device(browser, { width: 1280, height: 900 }, address);
  await hydrated(phone.page);
  await expect.poll(async () => (await held(phone.page)).progress[FULL]?.completed).toBe(true);
  await read(phone.page, "tam", 0.3);
  await sent(phone.page);

  let answer = () => {};
  const asked = new Promise<void>((resolve) => (answer = resolve));
  let waiting = true;
  await desk.page.route("**/api/reader-sync", async (route) => {
    if (waiting) await asked;
    await route.continue();
  });
  await desk.page.goto(address);
  await hydrated(desk.page);
  await takeBack(desk.page).click();
  await expect(mark(desk.page)).toBeVisible();
  waiting = false;
  answer();
  await sent(desk.page);
  await expect(mark(desk.page)).toBeVisible();
  expect((await held(desk.page)).progress[FULL].completed).toBe(false);
  await phone.page.reload();
  await expect.poll(async () => (await held(phone.page)).progress[FULL].completed).toBe(false);

  await phone.context.close();
  await desk.context.close();
});

test("two devices keep both places of a chapter, offline changes included", async ({ browser }) => {
  test.skip(!chapter, "no chapter has a summary yet");
  const address = `/seri/${chapter!.slug}`;
  const desk = await firstDevice(browser);

  // The desk reads the full text, the phone the summary of the same chapter.
  await desk.page.goto(address);
  await hydrated(desk.page);
  await read(desk.page, "tam", 0.45);
  const deskLine = await readingLine(desk.page, "tam");
  await sent(desk.page);

  const phone = await device(browser, { width: 375, height: 500 }, `${address}?gorunum=ozet`);
  await hydrated(phone.page);
  await read(phone.page, "ozet", 0.3);
  const phoneLine = await readingLine(phone.page, "ozet");
  await sent(phone.page);

  // Each finds the other's place in the other's view, and its own untouched.
  await desk.page.reload();
  await hydrated(desk.page);
  await expect.poll(async () => (await held(desk.page)).progress[OZET]?.scrollRatio).toBeTruthy();
  const known = (await held(phone.page)).progress;
  expect((await held(desk.page)).progress[OZET]).toMatchObject({
    scrollRatio: known[OZET].scrollRatio,
    clientUpdatedAt: known[OZET].clientUpdatedAt,
  });
  await opensAt(desk.page, { tam: deskLine, ozet: phoneLine });
  await opensAt(phone.page, { tam: deskLine, ozet: phoneLine });
  await choose(desk.page, "tam");
  await sent(desk.page);
  await sent(phone.page);

  // The phone goes offline and reads on in the summary; the desk reads on in the full text.
  await phone.context.setOffline(true);
  await read(phone.page, "ozet", 0.55);
  const phoneLater = await readingLine(phone.page, "ozet");
  expect((await held(phone.page)).waiting).toBeGreaterThan(0);
  await read(desk.page, "tam", 0.7);
  const deskLater = await readingLine(desk.page, "tam");
  await sent(desk.page);
  expect([phoneLater, deskLater]).not.toEqual([phoneLine, deskLine]);

  await phone.context.setOffline(false);
  await sent(phone.page);
  await learns(desk.page, phone.page, OZET);
  await learns(phone.page, desk.page, FULL);
  await opensAt(desk.page, { tam: deskLater, ozet: phoneLater });
  await opensAt(phone.page, { tam: deskLater, ozet: phoneLater });
  await sent(desk.page);
  await sent(phone.page);

  // Both read on in the summary while the phone is offline: the later reading stays, on
  // both, and the full text's place is still where it was.
  await phone.context.setOffline(true);
  await read(phone.page, "ozet", 0.2);
  await read(desk.page, "ozet", 0.4);
  const last = await readingLine(desk.page, "ozet");
  await sent(desk.page);
  await phone.context.setOffline(false);
  await sent(phone.page);
  await learns(phone.page, desk.page, OZET);
  await opensAt(phone.page, { tam: deskLater, ozet: last });
  await opensAt(desk.page, { tam: deskLater, ozet: last });

  await phone.context.close();
  await desk.context.close();
});
