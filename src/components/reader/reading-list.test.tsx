import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import type { ReactNode } from "react";
import type { ArticleDescriptor } from "@/lib/content/types";
import { DEFAULT_PREFERENCES } from "@/lib/preferences/schema";
import { writePreferences } from "@/lib/preferences/storage";
import { ReaderPreferencesProvider } from "@/lib/preferences/use-reader-preferences";
import type { ReadingView } from "@/lib/reader-data/reading-unit";
import { ReaderDataProvider, useReaderData } from "@/lib/reader-data/use-reader-data";
import { ProgressMeter } from "./progress-meter";
import { ReadingList } from "./reading-list";

function article(
  readingOrder: number,
  classificationBatch: number,
  category: ArticleDescriptor["category"],
): ArticleDescriptor {
  return {
    articleId: `article-${readingOrder}`,
    slug: `article-${readingOrder}`,
    title: `Makale ${readingOrder}`,
    category,
    level: "beginner",
    readingOrder,
    classificationBatch,
  };
}

let data: ReturnType<typeof useReaderData>;
function Data() {
  data = useReaderData();
  return null;
}

function show(list: ReactNode) {
  return render(
    <ReaderPreferencesProvider>
      <ReaderDataProvider workspaceId="test-workspace" mode="local">
        {list}
        <Data />
      </ReaderDataProvider>
    </ReaderPreferencesProvider>,
  );
}

const finish = (...unitIds: string[]) =>
  act(() => unitIds.forEach((unitId) => data.setCompleted(unitId, true)));

beforeEach(() => window.localStorage.clear());
// Unmount between tests so the reader provider's async work cannot outlive the
// jsdom environment, matching the other component suites.
afterEach(cleanup);

describe("ReadingList", () => {
  it("renders one folio header per batch with unique category heading IDs", () => {
    show(
      <ReadingList
        currentArticleId="article-1"
        idPrefix="test"
        articles={[
          article(1, 0, "foundations"),
          article(2, 0, "models-and-training"),
          article(3, 0, "foundations"),
          article(4, 1, "reasoning-and-memory"),
        ]}
      />,
    );

    const navigation = screen.getByRole("navigation", {
      name: "Sınıflandırılmış okuma listesi",
    });
    expect(screen.getByRole("heading", { name: "Sınıflandırma 00 · 3 makale" })).toBeVisible();
    expect(screen.getByRole("heading", { name: "Sınıflandırma 01 · 1 makale" })).toBeVisible();

    const headingIds = Array.from(navigation.querySelectorAll("h3")).map((heading) => heading.id);
    expect(new Set(headingIds).size).toBe(headingIds.length);
  });

  it("follows the series roadmap's phases when it is given them", () => {
    show(
      <ReadingList
        currentArticleId="article-3"
        idPrefix="test"
        phases={[
          { id: "faz-01", title: "Temeller", orders: [1, 2] },
          { id: "faz-02", title: "Derinleşme", orders: [3, 4, 5] },
        ]}
        articles={[
          article(1, 0, "foundations"),
          article(2, 0, "foundations"),
          article(3, 1, "models-and-training"),
        ]}
      />,
    );

    const navigation = screen.getByRole("navigation", { name: "Fazlara göre okuma listesi" });
    // Production batches are not the reader's structure; phases are.
    expect(screen.queryByRole("heading", { name: /Sınıflandırma/ })).toBeNull();
    expect(screen.getByRole("list", { name: "Faz 01: Temeller — 0 / 2 tamamlandı" })).toBeVisible();
    expect(
      screen.getByRole("list", { name: "Faz 02: Derinleşme — 0 / 1 tamamlandı" }),
    ).toBeVisible();
    expect(navigation.querySelector('[aria-current="page"]')?.textContent).toContain("Makale 3");
  });
});

/** A series of three chapters; `summaries` of them, counted from the first, have one. */
function series(summaries: number): ArticleDescriptor[] {
  return [1, 2, 3].map((order) => ({
    ...article(order, 0, "foundations"),
    ...(order <= summaries ? { hasOzet: true } : {}),
  }));
}

function showSeries(articles: ArticleDescriptor[], view: ReadingView) {
  show(
    <>
      <ProgressMeter articles={articles} view={view} />
      <ReadingList
        currentArticleId="article-1"
        basePath="/seri"
        phases={[{ id: "faz-01", title: "Temeller", orders: [1, 2, 3] }]}
        articles={articles}
        view={view}
      />
    </>,
  );
}

describe("a series in the reader's list", () => {
  it.each<ReadingView>(["ozet", "tam"])(
    "is finished with every chapter read in either text where only some have a summary (%s)",
    (view) => {
      showSeries(series(2), view);
      finish("article-1", "article-2~ozet", "article-3");
      // The same count and the same word as on the series page.
      expect(screen.getByRole("progressbar", { name: "3/3 bölüm tamamlandı" })).toBeInTheDocument();
      expect(
        screen.getByRole("list", { name: "Faz 01: Temeller — 3 / 3 tamamlandı" }),
      ).toBeInTheDocument();
      expect(screen.getAllByText("Tamamlandı", { exact: true })).toHaveLength(3);
      expect(screen.queryByText(/tamamladığın/)).toBeNull();
    },
  );

  it("follows the two texts apart once every chapter has a summary", () => {
    showSeries(series(3), "ozet");
    finish("article-1", "article-2", "article-2~ozet");
    expect(screen.getByRole("progressbar", { name: "1/3 özet tamamlandı" })).toBeInTheDocument();
    expect(screen.getByText("Tam metinde tamamladığın: 2")).toBeInTheDocument();
    expect(
      screen.getByRole("list", { name: "Faz 01: Temeller — 1 / 3 tamamlandı" }),
    ).toBeInTheDocument();
  });

  it("leads on in full for a reader of the summaries whom a link brought to a full text", () => {
    writePreferences({ ...DEFAULT_PREFERENCES, readingView: "ozet" });
    showSeries(series(3), "tam");
    expect(screen.getByRole("link", { name: /Makale 2/ })).toHaveAttribute(
      "href",
      "/seri/article-2?gorunum=tam",
    );
  });

  it("leaves the archive's addresses as they are, whatever the reader chose in a series", () => {
    writePreferences({ ...DEFAULT_PREFERENCES, readingView: "ozet" });
    show(<ReadingList currentArticleId="article-1" articles={[article(1, 0, "foundations")]} />);
    expect(screen.getByRole("link", { name: /Makale 1/ })).toHaveAttribute(
      "href",
      "/read/article-1",
    );
  });
});
