import { expect, test, type Locator, type Page } from "@playwright/test";
import {
  chaptersOf,
  hydrated,
  preferLook,
  sidewaysOverflow,
  signIn,
  smallTargets,
  storedReading,
  syncAnswer,
} from "./series-helpers";

/**
 * The controls around a chapter of a series: the toolbar and its panels, marking, the
 * settings, the enlarged figure and what an account's reader is told when the record does
 * not get through. Needs no database; the account's server is played by the test.
 */
const chapters = chaptersOf("series");
/** A long chapter with figures, and with a summary once one is written. */
const chapter = chapters.find((entry) => entry.hasOzet) ?? chapters[4];
const following = chapters[chapters.indexOf(chapter) + 1];
/** The widest table and the most headings of the series. */
const wide = chapters.find((entry) => entry.slug === "arac-kullanimi-islev-cagrisi")!;
const address = `/seri/${chapter.slug}`;

test.setTimeout(120_000);

type SyncRequest = { operations: { operationId: string }[] };

const text = (page: Page) => page.locator('.prose-reader[data-only-view="tam"]');
const panel = (page: Page, name: string) => page.getByRole("dialog", { name, exact: true });

async function open(page: Page, target = address) {
  await page.goto(target);
  await hydrated(page);
}

/** The page has stopped moving. */
async function settled(page: Page) {
  let last = -1;
  await expect
    .poll(async () => {
      const now = await page.evaluate(() => window.scrollY);
      const still = now === last;
      last = now;
      return still;
    })
    .toBe(true);
}

/** On a phone the tools are one step inside the reader's menu. */
async function openTool(page: Page, name: RegExp) {
  await page.getByRole("button", { name: /^Menü/ }).tap();
  await panel(page, "Menü").getByRole("button", { name }).tap();
}

/** Selects the start of a paragraph the way a phone does: the selection changes, no more. */
async function selectWords(page: Page, paragraph: number, words = 5) {
  const target = text(page).locator("> p").nth(paragraph);
  await target.scrollIntoViewIfNeeded();
  return target.evaluate((element, words) => {
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
    const first = walker.nextNode() as Text;
    // A short first piece ends in the space before the link or the emphasis that follows it.
    const chosen = first.data.split(" ").slice(0, words).join(" ").trimEnd();
    const range = document.createRange();
    range.setStart(first, 0);
    range.setEnd(first, chosen.length);
    const selection = window.getSelection()!;
    selection.removeAllRanges();
    selection.addRange(range);
    return chosen;
  }, words);
}

test.describe("on a phone", () => {
  test.use({ viewport: { width: 375, height: 812 }, hasTouch: true, isMobile: true });

  test("every control, in every panel, is a fingertip wide and tall", async ({ page }) => {
    await open(page);
    const check = async (where: string) => {
      expect(await smallTargets(page), where).toEqual([]);
      expect(await sidewaysOverflow(page), where).toBe(0);
    };
    await check("yazı");

    await page.getByRole("button", { name: /^Menü/ }).tap();
    await check("menü");
    await page.keyboard.press("Escape");

    await openTool(page, /^İçindekiler/);
    await check("içindekiler");
    await page.keyboard.press("Escape");

    await openTool(page, /^İşaretler/);
    await check("boş işaretler");
    await page.keyboard.press("Escape");

    await openTool(page, /^Yazı boyutu ve tema/);
    const settings = panel(page, "Okuma ayarları");
    await settings.getByRole("button", { name: "Metni büyüt" }).tap();
    await check("ayarlar");
    await settings.getByRole("button", { name: /^İnce ayarlar/ }).tap();
    await check("ince ayarlar");
    await settings.getByRole("button", { name: "Kapat" }).tap();
    await expect(settings).toHaveCount(0);

    await page.getByRole("button", { name: /^Bölüm \d+/ }).tap();
    await expect(panel(page, "Okuma listesi")).toBeVisible();
    await check("okuma listesi");
    await page.keyboard.press("Escape");

    await selectWords(page, 1);
    await page.getByRole("button", { name: "İşaretle", exact: true }).tap();
    await check("işaretlendi bildirimi");
    await openTool(page, /^İşaretler/);
    await check("dolu işaretler");
  });

  test("a selection alone brings the button; the mark is found again and can be taken back", async ({
    page,
  }) => {
    await open(page);
    await expect(page.getByRole("button", { name: "İşaretle", exact: true })).toHaveCount(0);
    const words = await selectWords(page, 6);
    await page.getByRole("button", { name: "İşaretle", exact: true }).tap();
    await expect(page.getByRole("status").filter({ hasText: "İşaretlendi." })).toBeVisible();

    // Found again from the top of the chapter.
    await page.evaluate(() => window.scrollTo(0, 0));
    await openTool(page, /^İşaretler/);
    const marks = panel(page, "İşaretler");
    const quote = marks.getByRole("button", { name: `“${words}”` });
    await quote.tap();
    await expect(marks).toHaveCount(0);
    await expect(text(page).locator("> p").nth(6)).toBeInViewport();

    // The same words, chosen again, offer to take the mark back.
    await selectWords(page, 6);
    await page.getByRole("button", { name: "İşareti kaldır" }).tap();
    const said = page.getByRole("status").filter({ hasText: "İşaret kaldırıldı" });
    await expect(said).toBeVisible();
    await page.getByRole("button", { name: "Geri al" }).tap();
    await openTool(page, /^İşaretler/);
    await expect(quote).toBeVisible();

    // And so does the list.
    await marks.getByRole("button", { name: "İşareti kaldır" }).tap();
    await expect(quote).toHaveCount(0);
    await marks.getByRole("button", { name: "Geri al" }).tap();
    await expect(quote).toBeVisible();
  });

  test("an empty list of marks says how one is made", async ({ page }) => {
    await open(page);
    await openTool(page, /^İşaretler/);
    const marks = panel(page, "İşaretler");
    await expect(marks.getByText("Bu bölümde işaretlediğin cümle yok")).toBeVisible();
    await expect(marks.getByText(/seç/)).toBeVisible();
  });

  test("a second tap on the same spot makes the text larger once more", async ({ page }) => {
    await open(page);
    await openTool(page, /^Yazı boyutu ve tema$/);
    const settings = panel(page, "Okuma ayarları");
    const bigger = settings.getByRole("button", { name: "Metni büyüt" });
    const { x, y, width, height } = (await bigger.boundingBox())!;
    const tap = () => page.touchscreen.tap(x + width / 2, y + height / 2);
    await tap();
    await expect(settings.getByText("110%")).toBeVisible();
    await expect(settings.getByRole("button", { name: "Varsayılana dön" })).toBeVisible();
    await tap();
    await expect(settings.getByText("120%")).toBeVisible();
    await expect(settings.getByRole("radio", { name: "Sistem", exact: true })).toBeChecked();
  });

  test("a finished chapter says so, with its undo on one line", async ({ page }) => {
    await open(page);
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    const undo = page.locator(".chapter-end").getByRole("button", { name: "Geri al" });
    await expect(undo).toBeVisible();
    const lines = await undo.evaluate((element) => {
      const words = document.createRange();
      words.selectNodeContents(element);
      return new Set([...words.getClientRects()].map((line) => Math.round(line.top))).size;
    });
    expect(lines).toBe(1);
  });

  test("the title is on screen when a chapter opens, however large the text", async ({ page }) => {
    await preferLook(page, { fontScale: "large", lineSpacing: "relaxed", fontFamily: "sans" });
    await open(page);
    await page.evaluate(() => document.fonts.ready.then(() => undefined));
    await page.waitForTimeout(600);
    expect(await page.evaluate(() => window.scrollY)).toBe(0);
    await expect(page.getByRole("heading", { level: 1 })).toBeInViewport();
  });

  test("the Tab key goes around inside an open panel, and the text behind it stays", async ({
    page,
  }) => {
    await open(page);
    await page.evaluate(() => window.scrollTo(0, 5000));
    await settled(page);
    await openTool(page, /^Yazı boyutu ve tema/);
    const settings = panel(page, "Okuma ayarları");
    const focus = () =>
      settings.evaluate((dialog) => {
        const element = document.activeElement as HTMLElement;
        const on = dialog !== element && dialog.contains(element);
        return on ? element.getAttribute("aria-label") || element.innerText.trim() : "";
      });
    const around = async (key: "Tab" | "Shift+Tab") => {
      const names: string[] = [];
      for (let step = 0; step < 24; step += 1) {
        await page.keyboard.press(key);
        names.push(await focus());
      }
      return names;
    };
    const check = async (where: string) => {
      const back = await around("Shift+Tab");
      const on = await around("Tab");
      for (const names of [back, on]) {
        expect(names, where).not.toContain("");
        // Around, not stuck: the way out comes by again.
        expect(names.filter((name) => name === "Kapat").length, where).toBeGreaterThan(1);
      }
      expect(await page.evaluate(() => window.scrollY), where).toBe(5000);
    };
    await check("ayarlar");
    await settings.getByRole("button", { name: /^İnce ayarlar/ }).tap();
    await check("ince ayarlar");
  });

  test("Back closes the enlarged figure and stays in the chapter", async ({ page }) => {
    await page.goto("/seri");
    await open(page);
    await page.evaluate(() => ((window as unknown as { kept: boolean }).kept = true));
    const enlarge = page.getByRole("button", { name: "Şekli büyüt" }).first();
    await enlarge.scrollIntoViewIfNeeded();
    await enlarge.tap();
    const close = page.getByRole("button", { name: "Şekli kapat" });
    await expect(close).toBeVisible();

    await page.goBack();
    await expect(close).toHaveCount(0);
    await expect(page).toHaveURL(new RegExp(`${chapter.slug}$`));
    await expect(enlarge).toBeFocused();
    expect(await page.evaluate(() => (window as unknown as { kept: boolean }).kept)).toBe(true);

    // Closed by its button, it leaves no step behind that Back would have to undo.
    await enlarge.tap();
    await close.tap();
    await expect(close).toHaveCount(0);
    await page.goBack();
    await expect(page).toHaveURL(/\/seri$/);
  });
});

test.describe("the settings", () => {
  for (const [width, height] of [
    [375, 812],
    [1024, 768],
    [1280, 900],
  ]) {
    test(`everything offered at ${width}px changes the page`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await preferLook(page, { theme: "light" });
      await open(page);
      // Into the text, where letters, lines and paragraphs are all in sight.
      await page.evaluate(() => window.scrollTo(0, 700));
      if (width < 768) {
        await page.getByRole("button", { name: /^Menü/ }).click();
        await page.getByRole("button", { name: /^Yazı boyutu ve tema/ }).click();
      } else {
        await page.getByRole("button", { name: "Okuma ayarları" }).click();
      }
      const settings = panel(page, "Okuma ayarları");
      const grow = settings.getByRole("button", { name: "Metni büyüt" });
      const shrink = settings.getByRole("button", { name: "Metni küçült" });

      // Measured while something differs from the defaults, when the panel is at its tallest.
      await grow.click();
      const box = (await settings.boundingBox())!;
      await shrink.click();
      const clip =
        width < 768
          ? { x: 0, y: 60, width, height: box.y - 62 }
          : { x: 310, y: 60, width: box.x - 312, height: height - 62 };
      const look = async () => {
        await page.evaluate(
          () => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))),
        );
        await page.waitForTimeout(150);
        return page.screenshot({ clip, animations: "disabled" });
      };

      const idle: string[] = [];
      const changed = async (
        name: string,
        press: () => Promise<void>,
        back: () => Promise<void>,
      ) => {
        const before = await look();
        await press();
        if ((await look()).equals(before)) idle.push(name);
        await back();
      };

      await changed(
        "Metni büyüt",
        () => grow.click(),
        () => shrink.click(),
      );

      const everyChoice = async () => {
        const names = await settings
          .getByRole("radiogroup")
          .evaluateAll((nodes) => nodes.map((node) => node.getAttribute("aria-label")!));
        for (const name of names) {
          const options = settings
            .getByRole("radiogroup", { name, exact: true })
            .getByRole("radio");
          const labels = await options.allInnerTexts();
          const chosen = await options.evaluateAll((nodes) =>
            nodes.findIndex((node) => node.getAttribute("aria-checked") === "true"),
          );
          expect(chosen, name).toBeGreaterThanOrEqual(0);
          for (const [index, label] of labels.entries()) {
            // The device's own theme is the light one here.
            if (index === chosen || label === "Sistem") continue;
            await changed(
              `${name}: ${label}`,
              () => options.nth(index).click(),
              () => options.nth(chosen).click(),
            );
          }
        }
        return names;
      };
      const first = await everyChoice();
      for (const control of await settings.getByRole("switch").all()) {
        await changed(
          "anahtar",
          () => control.click(),
          () => control.click(),
        );
      }
      await settings.getByRole("button", { name: /^İnce ayarlar/ }).click();
      const fine = await everyChoice();
      expect(first.length).toBeGreaterThanOrEqual(3);
      expect(fine.length).toBeGreaterThanOrEqual(4);
      expect(idle).toEqual([]);
    });
  }

  test("going back to the defaults is undone by the same button", async ({ page }) => {
    await open(page);
    await page.getByRole("button", { name: "Okuma ayarları" }).click();
    const settings = panel(page, "Okuma ayarları");
    await expect(settings.getByRole("button", { name: "Varsayılana dön" })).toHaveCount(0);

    await settings.getByRole("radio", { name: "Koyu", exact: true }).click();
    await settings.getByRole("button", { name: "Metni büyüt" }).click();
    await expect(settings.getByText("110%")).toBeVisible();
    await settings.getByRole("button", { name: "Varsayılana dön" }).click();
    await expect(settings.getByText("100%")).toBeVisible();

    const undo = settings.getByRole("button", { name: "Geri al" });
    await expect(undo).toBeFocused();
    await undo.click();
    await expect(settings.getByText("110%")).toBeVisible();
    await expect(settings.getByRole("radio", { name: "Koyu", exact: true })).toBeChecked();
  });
});

/** Where the switch between the two views stands, read in one go with what is around it. */
async function switchPlace(page: Page, around: { alert: boolean; title?: boolean }) {
  const read = ({ alert, title, name }: typeof around & { name: string }) => {
    const bar = document.querySelector("header .reader-bar")!;
    const views = bar.querySelector('[role="radiogroup"]')!.getBoundingClientRect();
    // The alert is gone for a moment whenever the record is tried again.
    const alerted = bar.querySelector('[role="status"]')!.textContent !== "";
    const titled = bar.querySelector("p")!.textContent!.includes(name);
    if (alerted !== alert || (title !== undefined && titled !== title)) return null;
    const near = (value: number) => Math.round(value * 10) / 10;
    return {
      left: near(views.left),
      right: near(views.right),
      bar: bar.parentElement!.offsetHeight,
    };
  };
  const place = await page.waitForFunction(
    read,
    { ...around, name: chapter.title },
    { timeout: 15_000 },
  );
  return (await place.jsonValue())!;
}

/** How the choices of a group are drawn; the fill is read against what lies behind it. */
function drawing(group: Locator) {
  return group.evaluate((element) => {
    const pen = document.createElement("canvas").getContext("2d", { willReadFrequently: true })!;
    const luminance = (layers: string[]) => {
      for (const layer of layers) {
        pen.fillStyle = layer;
        pen.fillRect(0, 0, 1, 1);
      }
      const [r, g, b] = [...pen.getImageData(0, 0, 1, 1).data].slice(0, 3).map((value) => {
        const part = value / 255;
        return part <= 0.04045 ? part / 12.92 : ((part + 0.055) / 1.055) ** 2.4;
      });
      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    };
    const clear = "rgba(0, 0, 0, 0)";
    let behind = element.parentElement!;
    while (getComputedStyle(behind).backgroundColor === clear) behind = behind.parentElement!;
    const ground = getComputedStyle(behind).backgroundColor;
    const frame = getComputedStyle(element);
    return {
      framed:
        frame.backgroundColor !== clear ||
        frame.borderTopWidth !== "0px" ||
        frame.boxShadow !== "none" ||
        getComputedStyle(element, "::before").content !== "none",
      options: [...element.children].map((option) => {
        const piece = option.firstElementChild!;
        const { backgroundColor, boxShadow, fontWeight } = getComputedStyle(piece);
        const [light, dark] = [luminance([ground]), luminance([ground, backgroundColor])].sort(
          (a, b) => b - a,
        );
        return {
          chosen: option.ariaChecked === "true" || option.ariaPressed === "true",
          weight: Number(fontWeight),
          outlined: boxShadow !== "none",
          fill: (light + 0.05) / (dark + 0.05),
          height: piece.getBoundingClientRect().height,
          width: option.getBoundingClientRect().width,
          press: Math.min(option.clientWidth, option.clientHeight),
        };
      }),
    };
  });
}

test.describe("the switch between the two views", () => {
  const VIEWS = ["Özet", "Tam metin"];
  const views = (page: Page) => page.getByRole("radiogroup", { name: "Görünüm" });
  const choose = (page: Page, name: string) =>
    views(page).getByRole("radio", { name, exact: true }).click();

  test("stays where it is when the view changes, whatever the toolbar has to say", async ({
    page,
  }) => {
    let alert = false;
    await page.route("**/api/reader-sync", (route) => {
      const { operations } = route.request().postDataJSON() as SyncRequest;
      const received = operations.map((operation) => operation.operationId);
      return alert
        ? route.fulfill({ status: 500, json: { error: "sync_failed" } })
        : route.fulfill(syncAnswer({}, received));
    });
    await signIn(page, address);
    for (alert of [false, true]) {
      for (const width of [1366, 1024, 768, 375, 320]) {
        await page.setViewportSize({ width, height: 768 });
        await open(page);
        for (const title of [false, true]) {
          await page.evaluate((top) => window.scrollTo(0, top), title ? 6000 : 0);
          const places = [await switchPlace(page, { alert, title })];
          for (const view of VIEWS) {
            await choose(page, view);
            places.push(await switchPlace(page, { alert }));
          }
          const where = `${width}px, alert ${alert}, title ${title}`;
          expect.soft(places[1], where).toEqual(places[0]);
          expect.soft(places[2], where).toEqual(places[0]);
          expect.soft(places[0].bar, where).toBe(57);
        }
      }
    }
  });

  for (const theme of ["light", "sepia", "dark"]) {
    test(`has no frame, and marks the chosen view by more than colour, in ${theme}`, async ({
      page,
    }) => {
      await preferLook(page, { theme });
      await open(page);
      const widths: number[][] = [];
      for (const name of VIEWS) {
        await choose(page, name);
        await expect(views(page).getByRole("radio", { name, exact: true })).toBeChecked();
        widths.push((await drawing(views(page))).options.map((option) => option.width));
      }
      // The room of the heavier letters is there before the choice is made.
      expect(widths[1]).toEqual(widths[0]);

      await page.getByRole("button", { name: "Okuma ayarları" }).click();
      const settings = panel(page, "Okuma ayarları").getByRole("radiogroup");
      for (const group of [views(page), ...(await settings.all())]) {
        const { framed, options } = await drawing(group);
        expect(framed).toBe(false);
        for (const { chosen, weight, outlined, fill, height, press } of options) {
          expect(outlined).toBe(false);
          expect(press).toBeGreaterThanOrEqual(44);
          expect(weight).toBe(chosen ? 600 : 400);
          if (!chosen) {
            expect(fill).toBe(1);
            continue;
          }
          expect(height).toBeLessThanOrEqual(30);
          expect(fill).toBeGreaterThanOrEqual(1.2);
          expect(fill).toBeLessThanOrEqual(1.4);
        }
      }
    });
  }

  test("a pointer over the other view darkens its name and fills nothing", async ({ page }) => {
    await preferLook(page, { theme: "light" });
    await open(page);
    const other = views(page).getByRole("radio", { name: "Özet", exact: true });
    const seen = () =>
      other.locator("span").evaluate((piece) => {
        const { color, backgroundColor } = getComputedStyle(piece);
        return { color, backgroundColor };
      });
    const before = await seen();
    await other.hover();
    await expect.poll(async () => (await seen()).color).not.toBe(before.color);
    expect((await seen()).backgroundColor).toBe(before.backgroundColor);
  });

  test("the system's own high contrast colours still tell the chosen view", async ({ page }) => {
    await page.emulateMedia({ forcedColors: "active" });
    await open(page);
    const { fills, highlight } = await views(page).evaluate((element) => {
      // What the page can be told of this mode's selection colour.
      const probe = element.appendChild(document.createElement("i"));
      probe.style.cssText = "forced-color-adjust: none; background-color: Highlight";
      const highlight = getComputedStyle(probe).backgroundColor;
      probe.remove();
      return {
        highlight,
        fills: [...element.querySelectorAll('[role="radio"]')].map((option) => ({
          chosen: option.ariaChecked === "true",
          fill: getComputedStyle(option.firstElementChild!).backgroundColor,
        })),
      };
    });
    expect(fills).toHaveLength(2);
    for (const { chosen, fill } of fills) {
      if (chosen) expect(fill).toBe(highlight);
      else expect(fill).not.toBe(highlight);
    }
  });

  test("its choices end where the page and the panel do", async ({ page }) => {
    const right = (locator: Locator) =>
      locator.evaluateAll((all) =>
        all.map((element) => Math.round(element.getBoundingClientRect().right)),
      );
    for (const width of [1366, 375, 320]) {
      await page.setViewportSize({ width, height: 768 });
      await open(page);
      if (width < 768) {
        await page.getByRole("button", { name: /^Menü/ }).click();
        await page.getByRole("button", { name: /^Yazı boyutu ve tema/ }).click();
      } else {
        await page.getByRole("button", { name: "Okuma ayarları" }).click();
      }
      const settings = panel(page, "Okuma ayarları");
      const [edge] = await right(settings.locator("section.settings-group").first());
      const ends = settings.locator(".segmented, .stepper, .settings-knob");
      expect(await ends.count()).toBeGreaterThan(4);
      expect(new Set(await right(ends)), `${width}px`).toEqual(new Set([edge]));

      await page.goto("/seri");
      await hydrated(page, '[role="radiogroup"]');
      const [list] = await right(page.locator('section[aria-labelledby="bolumler"]'));
      expect(await right(views(page)), `${width}px`).toEqual([list]);
    }
  });
});

test.describe("the contents", () => {
  test("a chosen section opens, takes the focus and is the one marked next time", async ({
    page,
  }) => {
    await open(page);
    const contents = panel(page, "İçindekiler");
    await page.getByRole("button", { name: "İçindekiler" }).click();
    const row = contents.getByRole("link").nth(3);
    const name = (await row.innerText()).trim();
    await row.click();
    await expect(contents).toHaveCount(0);
    await expect(text(page).getByRole("heading", { name, exact: true })).toBeFocused();
    await expect(text(page).getByRole("heading", { name, exact: true })).toBeInViewport();

    await page.getByRole("button", { name: "İçindekiler" }).click();
    await expect(contents.locator('[aria-current="location"]')).toHaveText(name);
  });

  test("opening a panel leaves the page where it is", async ({ page }) => {
    // Low enough for the list of sections to scroll by itself.
    await page.setViewportSize({ width: 1280, height: 420 });
    await open(page);
    await page.evaluate(() => window.scrollTo(0, 5000));
    await expect(page.locator("header .reader-bar p")).toContainText(chapter.title);
    for (const name of ["İçindekiler", "İşaretler", "Okuma ayarları"]) {
      await page.getByRole("button", { name }).click();
      await expect(panel(page, name)).toBeVisible();
      expect(await page.evaluate(() => window.scrollY), name).toBe(5000);
      await page.keyboard.press("Escape");
    }
    // The list itself opens on the section being read.
    await page.getByRole("button", { name: "İçindekiler" }).click();
    await expect(panel(page, "İçindekiler").locator('[aria-current="location"]')).toBeInViewport();
  });
});

test.describe("an account's record", () => {
  test("a failure is said in words, with the way out beside it", async ({ page, context }) => {
    await page.setViewportSize({ width: 1366, height: 768 });
    let status = 500;
    await page.route("**/api/reader-sync", (route) => {
      const { operations } = route.request().postDataJSON() as SyncRequest;
      const received = operations.map((operation) => operation.operationId);
      return status === 200
        ? route.fulfill(syncAnswer({}, received))
        : route.fulfill({ status, json: { error: "sync_failed" } });
    });
    await signIn(page, address);
    await hydrated(page);
    const said = page.locator("header .reader-bar").getByRole("status");
    await expect(said).toContainText("Okuman hesabına kaydedilemedi");
    status = 200;
    await said.getByRole("button", { name: "Yeniden dene" }).click();
    await expect(said).toHaveText("");

    // The session ended somewhere else: signing in leads back to this chapter.
    status = 401;
    await page.locator(".chapter-end").scrollIntoViewIfNeeded();
    const takeBack = page.locator(".chapter-end").getByRole("button", { name: "Geri al" });
    await expect(takeBack).toBeVisible();
    await expect(said).toContainText("Oturumun kapanmış");
    await expect(said.getByRole("link", { name: "Giriş yap" })).toHaveAttribute(
      "href",
      `/login?next=${encodeURIComponent(address)}`,
    );

    status = 200;
    await context.setOffline(true);
    await takeBack.click();
    await expect(said).toContainText("Çevrimdışısın");
    // The longest sentence is there as a whole or not at all, never with its lines cut short.
    const words = said.getByText("Çevrimdışısın");
    for (const [width, shown] of [
      [1366, true],
      [1180, false],
    ] as const) {
      await page.setViewportSize({ width, height: 768 });
      const { room, needed } = await words.evaluate((element) => ({
        room: element.clientWidth,
        needed: element.scrollWidth,
      }));
      expect(room > 1, `${width}px`).toBe(shown);
      if (shown) expect(needed, `${width}px`).toBeLessThanOrEqual(room + 1);
    }
    await context.setOffline(false);
    await expect(said).toHaveText("");
  });

  test("a failure asks the toolbar for no room, and loses nothing by it", async ({ page }) => {
    await page.route("**/api/reader-sync", (route) =>
      route.fulfill({ status: 500, json: { error: "sync_failed" } }),
    );
    await signIn(page, address);
    const said = page.locator("header .reader-bar").getByRole("status");
    const sentence = "Okuman hesabına kaydedilemedi";
    const words = said.getByText(sentence);
    for (const width of [1366, 1280, 1024, 768]) {
      await page.setViewportSize({ width, height: 768 });
      await open(page);
      // The sign has the sentence as its title, and the screen reader has it in full.
      await expect(said.getByTitle(sentence).locator("svg")).toBeVisible();
      await expect(said).toContainText(sentence);
      const shown = await words.evaluate((element) => ({
        whole:
          element.scrollHeight <= element.clientHeight + 1 &&
          element.scrollWidth <= element.clientWidth + 1,
        signOnly: element.clientWidth <= 1,
      }));
      if (width >= 1280) expect(shown, `${width}px`).toEqual({ whole: true, signOnly: false });
      else expect(shown.signOnly, `${width}px`).toBe(true);
      const retry = said.getByRole("button", { name: "Yeniden dene" });
      if (width === 1366) await expect(retry).toBeVisible();

      const place = () => page.getByRole("button", { name: "İçindekiler" }).boundingBox();
      const before = await place();
      await page.getByRole("button", { name: "Okuma ayarları" }).click();
      const settings = panel(page, "Okuma ayarları");
      await expect(settings.getByRole("button", { name: "Yeniden dene" })).toBeVisible();
      expect(await place(), `${width}px`).toEqual(before);
    }
  });

  for (const { status, sentence, role, way } of [
    {
      status: 500,
      sentence: "Okuman hesabına kaydedilemedi",
      role: "button" as const,
      way: "Yeniden dene",
    },
    { status: 401, sentence: "Oturumun kapanmış", role: "link" as const, way: "Giriş yap" },
  ]) {
    test(`on a touch screen the sign itself leads to the way out of a ${status}`, async ({
      browser,
      baseURL,
    }) => {
      const context = await browser.newContext({ baseURL, hasTouch: true });
      const page = await context.newPage();
      await page.route("**/api/reader-sync", (route) =>
        route.fulfill({ status, json: { error: "sync_failed" } }),
      );
      await signIn(page, address);
      const said = page.locator("header .reader-bar").getByRole("status");
      // The last one is a phone on its side, where the panel is taller than the window.
      for (const [width, height] of [
        [1366, 768],
        [1280, 768],
        [1024, 768],
        [768, 1024],
        [844, 390],
      ]) {
        const where = `${width}px`;
        await page.setViewportSize({ width, height });
        await open(page);
        const sign = said.getByRole("button", { name: sentence, exact: true });
        await expect(sign, where).toBeVisible();
        const box = (await sign.boundingBox())!;
        expect(Math.min(box.width, box.height), where).toBeGreaterThanOrEqual(44);
        // No other control lies over any part of it.
        const next = (await page.getByRole("button", { name: "İçindekiler" }).boundingBox())!;
        expect(box.x + box.width, where).toBeLessThanOrEqual(next.x + 0.5);

        await sign.tap();
        const settings = panel(page, "Okuma ayarları");
        await expect(settings.getByText(sentence), where).toBeInViewport({ ratio: 1 });
        await expect(settings.getByRole(role, { name: way }), where).toBeInViewport({ ratio: 1 });
        await expect(sign).toHaveAttribute("aria-expanded", "true");
        await sign.tap();
        await expect(settings).toHaveCount(0);

        await sign.press("Enter");
        await expect(settings).toBeVisible();
        await page.keyboard.press("Escape");
        await expect(settings).toHaveCount(0);
        await expect(sign).toBeFocused();
      }
      await context.close();
    });
  }

  test("closing the settings leaves the focus in the toolbar once the sign is gone", async ({
    page,
  }) => {
    let status = 500;
    await page.route("**/api/reader-sync", (route) => {
      const { operations } = route.request().postDataJSON() as SyncRequest;
      const received = operations.map((operation) => operation.operationId);
      return status === 200
        ? route.fulfill(syncAnswer({}, received))
        : route.fulfill({ status, json: { error: "sync_failed" } });
    });
    await signIn(page, address);
    await page.setViewportSize({ width: 1024, height: 768 });
    await open(page);
    const said = page.locator("header .reader-bar").getByRole("status");
    const sign = said.getByRole("button", { name: "Okuman hesabına kaydedilemedi" });
    await expect(sign).toBeVisible();
    await sign.click();
    status = 200;
    await panel(page, "Okuma ayarları").getByRole("button", { name: "Yeniden dene" }).click();
    await expect(sign).toHaveCount(0);
    await page.keyboard.press("Escape");
    await expect(page.getByRole("button", { name: "Okuma ayarları" })).toBeFocused();
  });

  test("a short sentence stays on one line while there is room for it", async ({ page }) => {
    await page.route("**/api/reader-sync", (route) =>
      route.fulfill({ status: 401, json: { error: "unauthorized" } }),
    );
    await signIn(page, address);
    const said = page.locator("header .reader-bar").getByRole("status");
    const words = said.getByText("Oturumun kapanmış");
    const wayOut = said.getByRole("link", { name: "Giriş yap" });
    for (const [width, lines] of [
      [1366, 1],
      [1280, 2],
    ]) {
      await page.setViewportSize({ width, height: 768 });
      await open(page);
      await expect(wayOut, `${width}px`).toBeVisible();
      const seen = (await words.boundingBox())!;
      const line = await words.evaluate((element) =>
        parseFloat(getComputedStyle(element).lineHeight),
      );
      expect(Math.round(seen.height / line), `${width}px`).toBe(lines);
      // Broken or not, the words end right before the way out.
      const gap = (await wayOut.boundingBox())!.x - (seen.x + seen.width);
      expect(gap, `${width}px`).toBeLessThanOrEqual(12);
    }
  });

  test("a link to a mark brings the reader there once, not after every sync", async ({ page }) => {
    const id = "33333333-3333-4333-8333-333333333333";
    let calls = 0;
    let highlights: unknown[] = [];
    await page.route("**/api/reader-sync", (route) => {
      calls += 1;
      const { operations } = route.request().postDataJSON() as SyncRequest;
      const received = operations.map((operation) => operation.operationId);
      return route.fulfill(syncAnswer({ highlights }, received));
    });
    await signIn(page, address);
    await hydrated(page);
    const quote = await text(page)
      .locator("> p")
      .nth(9)
      .evaluate((element) => element.textContent!.slice(0, 60));
    highlights = [
      {
        id,
        articleId: chapter.articleId,
        exactText: quote,
        prefixText: "",
        suffixText: "",
        headingId: null,
        blockIndex: 9,
        startOffset: 0,
        endOffset: quote.length,
        createdAt: "2026-12-01T10:00:00.000Z",
        clientUpdatedAt: "2026-12-01T10:00:00.000Z",
        deviceId: "11111111-1111-4111-8111-111111111111",
        deletedAt: null,
        changeVersion: 40,
      },
    ];
    await open(page, `${address}?highlight=${id}`);
    await expect(text(page).locator("> p").nth(9)).toBeInViewport();
    await settled(page);

    // They read on, far from the mark.
    await page.evaluate(() => window.scrollTo(0, 9000));
    const seen = calls;
    // The place just read is written, and with it goes the next round to the server.
    await page.waitForTimeout(700);
    await page.getByRole("button", { name: "Tamamlandı olarak işaretle" }).evaluate((button) => {
      (button as HTMLButtonElement).click();
    });
    await expect.poll(() => calls, { timeout: 30_000 }).toBeGreaterThan(seen);
    await page.waitForTimeout(800);
    expect(await page.evaluate(() => window.scrollY)).toBe(9000);
  });
});

test.describe("other ways of reading", () => {
  /** Text cut off by its own box, apart from what is shortened with an ellipsis on purpose. */
  const cutOff = (page: Page) =>
    page.evaluate(() =>
      [...document.querySelectorAll<HTMLElement>("body *")].flatMap((element) => {
        const style = getComputedStyle(element);
        const own = [...element.childNodes].some(
          (node) => node.nodeType === Node.TEXT_NODE && node.textContent!.trim() !== "",
        );
        const shortened = style.textOverflow === "ellipsis" || style.webkitLineClamp !== "none";
        // Kept for the screen reader, or shown only once it has the focus.
        const hidden = style.clip !== "auto" || style.visibility === "hidden";
        if (!own || shortened || hidden) return [];
        // A region that scrolls by itself shows all of its text.
        const wide =
          /hidden|clip/.test(style.overflowX) && element.scrollWidth > element.clientWidth + 1;
        const tall =
          /hidden|clip/.test(style.overflowY) && element.scrollHeight > element.clientHeight + 1;
        return wide || tall ? [element.outerHTML.slice(0, 120)] : [];
      }),
    );

  for (const target of [chapter, wide]) {
    test(`${target.slug} fits a 320px window with the reader's own text spacing`, async ({
      page,
    }) => {
      await page.setViewportSize({ width: 320, height: 640 });
      await open(page, `/seri/${target.slug}`);
      expect(await sidewaysOverflow(page)).toBe(0);
      // WCAG 1.4.12: the spacing a reader may set for themselves.
      await page.addStyleTag({
        content: `* { line-height: 1.5 !important; letter-spacing: 0.12em !important; word-spacing: 0.16em !important; }
          p { margin-bottom: 2em !important; }`,
      });
      for (const view of target.hasOzet ? ["Tam metin", "Özet"] : ["Tam metin"]) {
        if (target.hasOzet) await page.getByRole("radio", { name: view, exact: true }).click();
        expect(await sidewaysOverflow(page), view).toBe(0);
        expect(await cutOff(page), view).toEqual([]);
      }
      // The settings break inside their own lines; no choice leaves the panel.
      await page.getByRole("button", { name: /^Menü/ }).click();
      await page.getByRole("button", { name: /^Yazı boyutu ve tema/ }).click();
      const settings = panel(page, "Okuma ayarları");
      for (const fine of [false, true]) {
        if (fine) await settings.getByRole("button", { name: /^İnce ayarlar/ }).click();
        const outside = await settings.evaluate((element) => {
          const frame = element.getBoundingClientRect();
          return [...element.querySelectorAll("button")]
            .filter((button) => {
              const box = button.getBoundingClientRect();
              return box.left < frame.left + 8 || box.right > frame.right;
            })
            .map((button) => button.textContent);
        });
        expect(outside).toEqual([]);
        expect(await cutOff(page)).toEqual([]);
        expect(await sidewaysOverflow(page)).toBe(0);
      }
      await page.keyboard.press("Escape");
      // The switch and both ends of the toolbar stay inside the window.
      for (const control of await page.locator("header .reader-bar button:visible").all()) {
        const box = (await control.boundingBox())!;
        expect(box.x).toBeGreaterThanOrEqual(0);
        expect(box.x + box.width).toBeLessThanOrEqual(320);
      }
    });
  }

  test("letters twice as large on the narrowest phone leave the switch on one line", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await open(page);
    await page.addStyleTag({ content: "html { font-size: 200% }" });
    const tops = await page
      .getByRole("radiogroup", { name: "Görünüm" })
      .getByRole("radio")
      .evaluateAll((options) => options.map((option) => option.getBoundingClientRect().top));
    expect(new Set(tops).size).toBe(1);
  });

  test("at 200 % zoom nothing is lost", async ({ page }) => {
    // A 1280 by 900 window at 200 % leaves the page 640 by 450 CSS pixels.
    await page.setViewportSize({ width: 640, height: 450 });
    await open(page);
    expect(await sidewaysOverflow(page)).toBe(0);
    expect(await cutOff(page)).toEqual([]);
    await page.getByRole("button", { name: /^Menü/ }).click();
    await page.getByRole("button", { name: /^Yazı boyutu ve tema/ }).click();
    const settings = panel(page, "Okuma ayarları");
    expect(await sidewaysOverflow(page)).toBe(0);
    await settings.getByRole("button", { name: /^İnce ayarlar/ }).click();
    expect(await sidewaysOverflow(page)).toBe(0);
    await settings.getByRole("button", { name: "Kapat" }).click();
    await expect(settings).toHaveCount(0);
  });

  test("the Tab key reaches every control, and shows where it is", async ({ page }) => {
    await open(page);
    const names: string[] = [];
    const unseen: string[] = [];
    for (let step = 0; step < 260; step += 1) {
      await page.keyboard.press("Tab");
      const focus = await page.evaluate(() => {
        const element = document.activeElement as HTMLElement | null;
        if (!element || element === document.body) return null;
        const style = getComputedStyle(element);
        const box = element.getBoundingClientRect();
        const ring =
          (style.outlineStyle !== "none" && parseFloat(style.outlineWidth) >= 1) ||
          style.boxShadow !== "none";
        return {
          name: (element.getAttribute("aria-label") || element.innerText || element.id).trim(),
          seen: ring && box.bottom > 0 && box.top < window.innerHeight,
          last: element.closest(".chapter-end") !== null && element.getAttribute("rel") === "next",
        };
      });
      if (!focus) break;
      names.push(focus.name);
      if (!focus.seen) unseen.push(focus.name);
      if (focus.last) break;
    }
    expect(unseen).toEqual([]);
    const reached = names.join("\n");
    for (const name of ["Okuma listesini gizle", "İçindekiler", "İşaretler", "Okuma ayarları"]) {
      expect(reached).toContain(name);
    }
    expect(reached).toContain("Şekli büyüt");
    // Reaching the end marks the chapter as read; the same button takes that back.
    expect(reached).toMatch(/Tamamlandı olarak işaretle|Geri al/);
    expect(names[names.length - 1]).toContain(following.title);
    expect(await storedReading(page)).not.toBeNull();
  });
});
