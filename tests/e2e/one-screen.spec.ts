import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { expect, test, type Locator, type Page } from "@playwright/test";
import { chaptersOf, hydrated, preferLook, signIn, syncAnswer } from "./series-helpers";

/**
 * On a laptop's screen, at the standard text size, the settings, the contents and the text
 * itself show no scrollbar: the layout makes the room, and nothing is cut to hide one. And
 * whatever picks one of a few looks and answers the same on every screen. The browser draws
 * its bars here instead of hiding them (see scrollbars.spec.ts).
 */
test.use({
  launchOptions: { ignoreDefaultArgs: ["--hide-scrollbars"] },
  viewport: { width: 1366, height: 768 },
});
test.setTimeout(240_000);

const SERIES = {
  seri: "series",
  boun: "series-boun",
  guvenlik: "series-guvenlik",
  darbogaz: "series-darbogaz",
} as const;
const PANELS = '[role="dialog"]';

type Page_ = { address: string; headings: number; code: number; columns: number };

/** What each text holds, read from its file: how many headings, how wide its code and tables. */
function textsOf(folder: string, route: string): Page_[] {
  const files = readdirSync(folder, { recursive: true, encoding: "utf8" });
  return files
    .filter((file) => file.endsWith(".md"))
    .map((file) => {
      const body = readFileSync(path.join(folder, file), "utf8").replace(/\r\n/g, "\n");
      const blocks = body.split(/^```.*$/m);
      const code = blocks
        .filter((_, index) => index % 2 === 1)
        .flatMap((block) => block.split("\n"));
      const prose = blocks.filter((_, index) => index % 2 === 0).join("\n");
      const rows = prose.match(/^\|.*\|\s*$/gm) ?? [];
      return {
        address: `/${route}/${path.basename(file, ".md")}`,
        headings: (prose.match(/^#{2,3} /gm) ?? []).length,
        code: Math.max(0, ...code.map((line) => line.length)),
        columns: Math.max(0, ...rows.map((row) => row.split("|").length - 2)),
      };
    });
}

const texts = Object.entries(SERIES).map(([route, folder]) =>
  textsOf(path.join(process.cwd(), "content", folder, "articles"), route),
);
const most = (pages: Page_[], key: "headings" | "code" | "columns") =>
  pages.reduce((best, page) => (page[key] > best[key] ? page : best));

/** Everything inside `root` that would draw a bar of its own, and how much it hides. */
function barsIn(root: Locator) {
  return root.evaluateAll((roots) =>
    roots
      .flatMap((element) => [element, ...element.querySelectorAll<HTMLElement>("*")])
      .filter((element) => element.getClientRects().length > 0)
      .flatMap((element) => {
        const { overflowX, overflowY } = getComputedStyle(element);
        const down = element.scrollHeight - element.clientHeight;
        const aside = element.scrollWidth - element.clientWidth;
        const scrolls = (value: string) => value === "auto" || value === "scroll";
        // The paged reader's own columns turn as pages and draw no bar.
        if (element.classList.contains("prose-reader")) return [];
        return (scrolls(overflowY) && down > 1) || (scrolls(overflowX) && aside > 1)
          ? [`${element.tagName} ${aside}x${down} ${element.textContent!.trim().slice(0, 40)}`]
          : [];
      }),
  );
}

/** Controls or words of a panel that end outside it, where no bar would tell of them. */
function cutIn(panel: Locator) {
  return panel.evaluate((element) => {
    const frame = element.getBoundingClientRect();
    return [...element.querySelectorAll<HTMLElement>("a, button, p, span, li")]
      .filter((child) => {
        const box = child.getBoundingClientRect();
        if (box.width === 0) return false;
        const outside =
          box.bottom > frame.bottom + 1 || box.right > frame.right + 1 || box.left < frame.left - 1;
        return (
          outside || (child.children.length === 0 && child.scrollWidth > child.clientWidth + 1)
        );
      })
      .map((child) => child.textContent!.trim().slice(0, 40));
  });
}

/** Signed in as the owner, who may open every series and the archive. */
async function asOwner(page: Page, next: string) {
  await page.route("**/api/reader-sync", (route) => {
    const { operations } = route.request().postDataJSON() as {
      operations: { operationId: string }[];
    };
    return route.fulfill(
      syncAnswer(
        {},
        operations.map((operation) => operation.operationId),
      ),
    );
  });
  await signIn(page, next);
}

for (const height of [768, 633]) {
  // 633 px is what a browser's own bars leave of a 768 px screen.
  test.describe(`a window of 1366 by ${height}`, () => {
    test.use({ viewport: { width: 1366, height } });

    test("shows every setting of a series at once, on both of its pages", async ({ page }) => {
      await preferLook(page, { fontScale: "large", fontWeight: "medium" });
      await page.goto(texts[0][0].address);
      await hydrated(page);
      await page.getByRole("button", { name: "Okuma ayarları" }).click();
      const settings = page.getByRole("dialog", { name: "Okuma ayarları" });
      await expect(settings.getByRole("button", { name: "Varsayılana dön" })).toBeVisible();
      expect(await barsIn(page.locator(PANELS))).toEqual([]);
      expect(await cutIn(settings)).toEqual([]);

      await settings.getByRole("button", { name: /^İnce ayarlar/ }).click();
      await expect(settings.getByRole("radiogroup", { name: "Harf aralığı" })).toBeVisible();
      expect(await barsIn(page.locator(PANELS))).toEqual([]);
      expect(await cutIn(settings)).toEqual([]);
    });

    test("shows the longest contents of every series at once", async ({ page }) => {
      const longest = texts.map((pages) => most(pages, "headings").address);
      await asOwner(page, longest[0]);
      for (const address of longest) {
        await page.goto(address);
        await hydrated(page);
        await page.getByRole("button", { name: "İçindekiler" }).click();
        const contents = page.getByRole("dialog", { name: "İçindekiler" });
        await expect(contents.getByRole("link").first()).toBeVisible();
        expect(await barsIn(page.locator(PANELS)), address).toEqual([]);
        expect(await cutIn(contents), address).toEqual([]);
      }
    });

    test("shows the archive's settings and its longest contents at once", async ({ page }) => {
      const archive = textsOf(path.join(process.cwd(), "content", "articles"), "read");
      const { address } = most(archive, "headings");
      await asOwner(page, address);
      await page.getByRole("button", { name: "İçindekiler" }).click();
      const contents = page.getByRole("dialog", { name: "İçindekiler" });
      await expect(contents.getByRole("link").first()).toBeVisible();
      expect(await barsIn(page.locator(PANELS))).toEqual([]);
      expect(await cutIn(contents)).toEqual([]);
      await page.keyboard.press("Escape");

      await page.getByRole("button", { name: "Okuma ayarları" }).click();
      const settings = page.getByRole("dialog", { name: "Okuma ayarları" });
      await settings.getByRole("button", { name: /^İnce ayarlar/ }).click();
      await expect(settings.getByRole("group", { name: "Harf aralığı" })).toBeVisible();
      expect(await barsIn(page.locator(PANELS))).toEqual([]);
      expect(await cutIn(settings)).toEqual([]);
    });
  });
}

for (const readingMode of ["flow", "paged"]) {
  test(`no code or table of a chapter draws a bar in the ${readingMode} layout`, async ({
    page,
  }) => {
    await preferLook(page, { readingMode });
    const widest = texts.flatMap((pages) => [
      ...pages.filter((entry) => entry.code > 50).map((entry) => entry.address),
      ...pages.filter((entry) => entry.columns > 4).map((entry) => entry.address),
    ]);
    expect(widest.length).toBeGreaterThan(5);
    await asOwner(page, "/");
    const found: Record<string, string[]> = {};
    for (const address of new Set(widest)) {
      await page.goto(address);
      await hydrated(page);
      await page.evaluate(() => document.fonts.ready);
      const bars = await barsIn(page.locator('.prose-reader[data-only-view="tam"]'));
      if (bars.length > 0) found[address] = bars;
    }
    expect(found).toEqual({});
  });
}

test("what picks one of a few is drawn the same on every screen", async ({ page }) => {
  const look = (group: Locator) =>
    group.evaluate((element) => {
      const describe = (node: Element, pseudo?: string) => {
        const style = getComputedStyle(node, pseudo);
        return [
          style.backgroundColor,
          style.boxShadow,
          style.borderRadius,
          style.color,
          style.fontFamily,
          style.fontSize,
          style.fontWeight,
          pseudo ? style.borderColor : `${node.getBoundingClientRect().height}`,
        ].join(" | ");
      };
      const options = [...element.children];
      const chosen = options.find((option) => {
        const { ariaChecked, ariaPressed } = option;
        return ariaChecked === "true" || ariaPressed === "true";
      })!;
      const frame = element.getBoundingClientRect();
      const piece = chosen.firstElementChild!.getBoundingClientRect();
      return {
        frame: describe(element, "::before"),
        chosen: describe(chosen.firstElementChild!),
        other: describe(options.find((option) => option !== chosen)!.firstElementChild!),
        press: chosen.getBoundingClientRect().height,
        // The drawn frame is 4px in from the pressed area at the top and the bottom.
        inside:
          piece.left > frame.left &&
          piece.right < frame.right &&
          piece.top > frame.top + 4 &&
          piece.bottom < frame.bottom - 4,
      };
    });

  await preferLook(page, { theme: "light" });
  await asOwner(page, texts[0][0].address);
  await hydrated(page);
  const chapter = chaptersOf("series").find((entry) => entry.hasOzet)!;
  await page.goto(`/seri/${chapter.slug}`);
  await hydrated(page);
  const views = await look(page.getByRole("radiogroup", { name: "Görünüm" }));
  expect(views.inside).toBe(true);
  expect(views.press).toBe(44);

  await page.getByRole("button", { name: "Okuma ayarları" }).click();
  const settings = page.getByRole("dialog", { name: "Okuma ayarları" });
  for (const group of await settings.getByRole("radiogroup").all()) {
    expect(await look(group), (await group.getAttribute("aria-label"))!).toEqual(views);
  }

  await page.goto("/seri");
  await expect(page.getByRole("radiogroup", { name: "Görünüm" })).toBeVisible();
  expect(await look(page.getByRole("radiogroup", { name: "Görünüm" }))).toEqual(views);

  const archive = textsOf(path.join(process.cwd(), "content", "articles"), "read");
  await page.goto(archive[0].address);
  await page.getByRole("button", { name: "Okuma ayarları" }).click();
  const old = page.getByRole("dialog", { name: "Okuma ayarları" });
  await old.getByRole("button", { name: /^İnce ayarlar/ }).click();
  for (const name of ["Tema", "Yazı tipi", "Satır aralığı", "Okuma alanı", "Heceleme"]) {
    expect(await look(old.getByRole("group", { name })), name).toEqual(views);
  }
});
