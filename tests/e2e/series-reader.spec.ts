import { readFileSync } from "node:fs";
import path from "node:path";
import { expect, test, type Locator, type Page } from "@playwright/test";
import { chaptersOf, hydrated } from "./series-helpers";

const PREFERENCES_KEY = "anil-lib:reader-preferences:v1";
const READER_DATA_KEY = "anil-lib:reader-data:v2:owner";
const SERIES = (
  JSON.parse(
    readFileSync(path.join(process.cwd(), "content", "series", "catalog.json"), "utf8"),
  ) as {
    articles: Array<{
      articleId: string;
      slug: string;
      title: string;
      readingOrder: number;
      path: string;
    }>;
  }
).articles.sort((a, b) => a.readingOrder - b.readingOrder);
const READER_PREFERENCES = {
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
};

/**
 * Chapters carrying the widest figures and the widest tables. Every series renders
 * through the same pipeline and the same shell, so the other three are here to keep
 * the other consumers of that pipeline honest; the Güven Sınırı chapters also carry
 * code blocks and the series' widest table, the Darboğaz chapter a program and a
 * table of results.
 */
const ILLUSTRATED = [
  "/seri/arac-kullanimi-islev-cagrisi",
  "/seri/getirme-aramanin-modern-hali",
  "/boun/yinelemeler-ve-master-teoremi",
  "/guvenlik/owasp-top-10-2025-i-okumak",
  "/guvenlik/hata-yolunda-guvenlik-a10-2025",
  "/darbogaz/ortalamasi-100-ms-olan-yirmi-cagri",
];

async function authenticate(page: Page) {
  await page.goto("/login?next=%2F");
  await page.locator('input[name="username"]').fill("anil");
  await page.locator('input[name="password"]').fill("test-reader-pass");
  await page.locator('button[type="submit"]').click();
  await page.waitForURL((url) => !url.pathname.startsWith("/login"));
}

async function seedPreferences(page: Page, overrides: Record<string, unknown>) {
  await page.addInitScript(
    ([key, value]) => {
      try {
        window.localStorage.setItem(key as string, value as string);
      } catch {
        /* ignore */
      }
    },
    [PREFERENCES_KEY, JSON.stringify({ ...READER_PREFERENCES, ...overrides })],
  );
}

/**
 * Everything that has its own idea of how wide it wants to be: the inline SVG
 * diagrams and the tables. Reports how far each one reaches past the box it was
 * given, so a scrollbar shows up as a number rather than as a screenshot.
 */
async function measureWideBlocks(page: Page) {
  return page.evaluate(() => {
    const root = document.querySelector(".prose-reader") as HTMLElement;
    const figures = [...root.querySelectorAll("figure.series-figure")].map((figure) => {
      const box = figure.querySelector(".series-figure-scroll") as HTMLElement;
      const svg = figure.querySelector("svg") as SVGSVGElement;
      const canvas = Number((svg.getAttribute("viewBox") ?? "0 0 720 300").split(" ")[2]);
      const width = svg.getBoundingClientRect().width;
      return {
        overflow: Math.round(box.scrollWidth - box.clientWidth),
        // The series canvas is 720 units wide and its labels are 13 units.
        label: Math.round((width / canvas) * 13 * 10) / 10,
      };
    });
    const tables = [...root.querySelectorAll(".table-scroll")].map((box) => ({
      overflow: Math.round(box.scrollWidth - box.clientWidth),
      columns: box.querySelector("tr")?.children.length ?? 0,
    }));
    return {
      figures,
      tables,
      documentOverflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    };
  });
}

test.describe("series reader", () => {
  test.beforeEach(async ({ page }) => {
    await authenticate(page);
  });

  test("opens a chapter of the series with its diagrams inlined", async ({ page }) => {
    const chapter = ILLUSTRATED[0];
    await page.goto(chapter);
    // Series chapters keep their title in frontmatter and the body opens on an
    // `h2`; the shell sets the title above the text, outside the prose element
    // whose text the highlights and reading anchor are measured against.
    await expect(page.locator(".prose-reader h2").first()).toBeVisible();
    const title = page.locator("main .chapter-header h1");
    await expect(title).toBeVisible();
    await expect(page.locator(".prose-reader h1")).toHaveCount(0);
    await expect(page).toHaveTitle(new RegExp((await title.innerText()).slice(0, 12)));
    await expect(page.locator(`aside a[href="${chapter}"]`)).toHaveAttribute(
      "aria-current",
      "page",
    );
    // The reading list follows the roadmap's phases, not production batches.
    await expect(
      page.getByRole("navigation", { name: "Fazlara göre okuma listesi" }),
    ).toBeVisible();
    await expect(
      page.locator("aside").getByRole("heading", { name: /^Sınıflandırma/ }),
    ).toHaveCount(0);
    await expect(page.locator("figure.series-figure svg").first()).toBeVisible();
  });

  test("names the chapter in the toolbar once its title has scrolled away", async ({ page }) => {
    await page.goto(ILLUSTRATED[0]);
    const title = await page.locator("main .chapter-header h1").innerText();
    const toolbar = page.locator("header .reader-area p.truncate");
    await expect(toolbar).not.toContainText(title);
    await page.locator(".prose-reader h2").nth(2).scrollIntoViewIfNeeded();
    await expect(toolbar).toContainText(title);
  });

  test("keeps the chapter number whole in a phone toolbar", async ({ page }) => {
    await page.goto(ILLUSTRATED[0]);
    for (const width of [320, 375]) {
      await page.setViewportSize({ width, height: 812 });
      // The number is the button that opens the list it counts in.
      const label = page.locator("header .reader-area").getByRole("button", { name: /^Bölüm \d+/ });
      await expect(label).toHaveText(/^Bölüm \d+$/);
      const clipped = await label.evaluate((element) => element.scrollWidth > element.clientWidth);
      expect(clipped, `${width}px`).toBe(false);
    }
  });

  test("names the series in full at the top of the reading list", async ({ page }) => {
    const cut = (list: Locator) =>
      list.evaluate((root) =>
        [...root.querySelectorAll("p")]
          .filter((line) => line.scrollWidth > line.clientWidth)
          .map((line) => line.textContent),
      );
    for (const chapter of [ILLUSTRATED[0], ILLUSTRATED[2], ILLUSTRATED[3], ILLUSTRATED[5]]) {
      await page.setViewportSize({ width: 1280, height: 900 });
      await page.goto(chapter);
      expect(
        await cut(page.getByRole("complementary", { name: "Okuma listesi" })),
        `${chapter} 1280px`,
      ).toEqual([]);

      await page.setViewportSize({ width: 375, height: 812 });
      await page.reload();
      await page.getByRole("button", { name: /^Bölüm \d+/ }).click();
      const drawer = page.getByRole("dialog", { name: "Okuma listesi" });
      await expect(drawer).toBeVisible();
      expect(await cut(drawer), `${chapter} 375px`).toEqual([]);
    }
  });

  test("opens every chapter of Darboğaz in both views", async ({ page }) => {
    const chapters = chaptersOf("series-darbogaz");
    // The series has grown from three chapters to thirty; the time it may take grows with it.
    test.setTimeout(30_000 + chapters.length * 3_000);
    await page.goto("/darbogaz");
    for (const { slug, title } of chapters) {
      await page.goto(`/darbogaz/${slug}`);
      await hydrated(page);
      await expect(page.locator("main h1")).toHaveText(title);
      await expect(page.locator('.prose-reader[data-only-view="tam"]')).toBeVisible();
      await page.getByRole("radio", { name: "Özet", exact: true }).click();
      await expect(page.locator('.prose-reader[data-only-view="ozet"] p').first()).toBeVisible();
      await expect(page.locator('.prose-reader[data-only-view="tam"]')).toBeHidden();
      await page.getByRole("radio", { name: "Tam metin", exact: true }).click();
      await expect(page.locator('.prose-reader[data-only-view="tam"]')).toBeVisible();
    }
  });

  test("opens a diagram full-screen and returns focus to it", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(ILLUSTRATED[0]);
    const figure = page.locator("figure.series-figure").first();
    const enlarge = figure.getByRole("button", { name: "Şekli büyüt" });
    await enlarge.scrollIntoViewIfNeeded();
    await enlarge.click();

    const caption = (await figure.locator("figcaption").innerText()).trim();
    const viewer = page.getByRole("dialog", { name: caption });
    await expect(viewer).toBeVisible();
    // A phone column leaves labels at ~6px, so the viewer opens enlarged and
    // scrollable: the whole drawing stays one tap ("Sığdır") away.
    const drawing = viewer.locator(".figure-viewer-drawing svg");
    await expect(drawing).toBeVisible();
    const width = await drawing.evaluate((svg) => svg.getBoundingClientRect().width);
    expect(width).toBeGreaterThan(700);
    await viewer.getByRole("button", { name: "Sığdır" }).click();
    await expect
      .poll(() => drawing.evaluate((svg) => svg.getBoundingClientRect().width))
      .toBeLessThan(400);
    // Nothing behind the viewer may scroll sideways.
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      ),
    ).toBeLessThanOrEqual(0);

    await page.keyboard.press("Escape");
    await expect(viewer).toHaveCount(0);
    await expect(enlarge).toBeFocused();
  });

  test("offers the next chapter when the last one read is finished", async ({ page }) => {
    const [first, second] = SERIES;
    const at = "2026-09-20T10:00:00.000Z";
    const device = "11111111-1111-4111-8111-111111111111";
    await page.addInitScript(
      ([key, value]) => {
        if (sessionStorage.getItem("__seeded")) return;
        window.localStorage.setItem(key, value);
        sessionStorage.setItem("__seeded", "1");
      },
      [
        READER_DATA_KEY,
        JSON.stringify({
          version: 2,
          workspaceId: "owner",
          deviceId: device,
          currentArticleId: first.articleId,
          progress: {
            [first.articleId]: {
              articleId: first.articleId,
              scrollRatio: 1,
              completed: true,
              lastReadAt: at,
              clientUpdatedAt: at,
              deviceId: device,
            },
          },
        }),
      ],
    );
    await page.goto("/");
    const hero = page.locator("section[aria-labelledby='continue-title']");
    // A finished chapter has nothing to return to; the page leads with what follows.
    await expect(hero.getByText("Sıradaki bölüm")).toBeVisible();
    await expect(hero.getByRole("heading", { level: 1 })).toHaveText(second.title);
    await expect(hero.getByRole("link", { name: "Kaldığın yerden devam et" })).toHaveAttribute(
      "href",
      `/seri/${second.slug}`,
    );
    // Said once: the series row below counts, and does not repeat the chapter.
    const shelf = page.getByRole("region", { name: "Seriler" });
    await expect(shelf.getByText(/^1 \/ \d+ bölüm tamamlandı$/)).toBeVisible();
    await expect(shelf.getByText(second.title)).toHaveCount(0);
  });

  test("keeps the sepia theme free of a page-wide filter", async ({ page }) => {
    await seedPreferences(page, { theme: "sepia" });
    await page.goto(ILLUSTRATED[0]);
    await expect(page.locator("html")).toHaveClass(/sepia/);
    // Tailwind's `sepia` utility shares the theme's class name; it must not ship.
    await expect(page.locator("html")).toHaveCSS("filter", "none");
  });

  test("numbers the steps of a list and marks its items", async ({ page }) => {
    // The text speaks of "step 3"; the reset that comes with the styles takes both away.
    const { slug } = SERIES.find((entry) =>
      /^1\. /m.test(readFileSync(path.join(process.cwd(), entry.path), "utf8")),
    )!;
    await page.goto(`/seri/${slug}`);
    const marker = (list: "ol" | "ul") =>
      page
        .locator(`.prose-reader[data-only-view="tam"] ${list}`)
        .first()
        .evaluate((node) => getComputedStyle(node).listStyleType);
    expect(await marker("ol")).toBe("decimal");
    expect(await marker("ul")).toBe("disc");
  });

  test("fits diagrams and tables into the column they are given", async ({ page }) => {
    test.setTimeout(180_000);
    const cases = [
      { name: "desktop flow", viewport: { width: 1280, height: 900 }, mode: "flow" },
      { name: "paged columns", viewport: { width: 1280, height: 900 }, mode: "paged" },
      { name: "tablet", viewport: { width: 768, height: 1024 }, mode: "flow" },
      { name: "phone", viewport: { width: 390, height: 844 }, mode: "flow" },
    ] as const;

    for (const { name, viewport, mode } of cases) {
      await page.setViewportSize(viewport);
      await seedPreferences(page, { readingMode: mode });
      for (const chapter of ILLUSTRATED) {
        await page.goto(chapter);
        await page.waitForSelector(".prose-reader p", { timeout: 60_000 });
        await page.waitForTimeout(700);
        const { figures, tables, documentOverflow } = await measureWideBlocks(page);
        const where = `${chapter} — ${name}`;

        expect(figures.length, where).toBeGreaterThan(0);
        // A diagram scales with its canvas, so it always has room to fit.
        expect(
          figures.filter((figure) => figure.overflow > 1),
          where,
        ).toEqual([]);
        // Fitting must not mean vanishing: the labels stay above hairline size.
        expect(Math.min(...figures.map((figure) => figure.label)), where).toBeGreaterThan(5);

        // Text cannot be scaled, so a table gives up padding and header lines
        // instead — enough for everything but the widest sheets of figures, which
        // keep their own scroll on a phone.
        const stubborn = tables.filter((table) => table.overflow > 1);
        if (name === "phone") {
          expect(
            stubborn.filter((table) => table.columns <= 4),
            where,
          ).toEqual([]);
        } else {
          expect(stubborn, where).toEqual([]);
        }

        expect(documentOverflow, where).toBeLessThanOrEqual(0);
      }
    }
  });
});
