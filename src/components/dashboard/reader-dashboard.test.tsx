import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { ArticleDescriptor } from "@/lib/content/types";
import { DEVICE, storeReading, storeView } from "@/test/reader-record";
import { ReaderDashboard, type DashboardSeries } from "./reader-dashboard";

const WORKSPACE = "test-workspace";
const series = (key: string, title: string): DashboardSeries => ({
  key,
  title,
  subtitle: `${title} ne anlatır.`,
  basePath: `/${key}`,
  articles: [1, 2, 3].map(
    (readingOrder): ArticleDescriptor => ({
      articleId: `${key}-${readingOrder}`,
      slug: `bolum-${readingOrder}`,
      title: `${title} ${readingOrder}`,
      category: "foundations",
      level: "beginner",
      readingOrder,
      classificationBatch: 0,
      hasOzet: true,
    }),
  ),
  phases: [{ id: "faz-01", title: "Temeller", orders: [1, 2, 3] }],
});
const SERIES = [series("seri", "Birinci"), series("guvenlik", "İkinci")];
const AT = "2026-12-01T10:00:00.000Z";

const show = () =>
  render(<ReaderDashboard workspaceId={WORKSPACE} isOwner={false} archive={[]} series={SERIES} />);
const list = () => screen.getByRole("region", { name: "Seriler" });

beforeEach(() => {
  window.localStorage.clear();
  vi.stubGlobal(
    "fetch",
    vi.fn(() => new Promise(() => {})),
  );
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("a signed-in reader's home", () => {
  it("leads with the chapter they left, and does not list it again below", () => {
    storeReading(
      WORKSPACE,
      {
        "seri-2": { ratio: 0.4 },
        "guvenlik-1": { ratio: 1, completed: true, at: "2026-11-01T10:00:00.000Z" },
      },
      { currentArticleId: "seri-2", lastSyncAt: AT },
    );
    show();
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Birinci 2");
    expect(screen.getByRole("link", { name: "Kaldığın yerden devam et" })).toHaveAttribute(
      "href",
      "/seri/bolum-2",
    );
    expect(within(list()).queryByRole("link", { name: /Birinci 2/ })).toBeNull();
    expect(within(list()).getByRole("link", { name: /İkinci 2/ })).toHaveAttribute(
      "href",
      "/guvenlik/bolum-2",
    );
    expect(screen.getAllByText("Birinci 2")).toHaveLength(1);
  });

  it("opens the summaries for a reader of those, and counts them", () => {
    storeView("ozet");
    storeReading(
      WORKSPACE,
      { "seri-1~ozet": { ratio: 1, completed: true } },
      { currentArticleId: "seri-1", lastSyncAt: AT },
    );
    show();
    expect(screen.getByRole("link", { name: "Kaldığın yerden devam et" })).toHaveAttribute(
      "href",
      "/seri/bolum-2?gorunum=ozet",
    );
    expect(within(list()).getByText("1 / 3 özet tamamlandı")).toBeVisible();
    expect(
      within(screen.getByRole("region", { name: "Son okunanlar" })).getByRole("link"),
    ).toHaveAttribute("href", "/seri/bolum-1?gorunum=ozet");
  });

  describe("a link to something read earlier", () => {
    const recent = (name: RegExp) =>
      within(screen.getByRole("region", { name: "Son okunanlar" })).getByRole("link", { name });

    it("opens the text it was read in, also for a reader who has chosen the summaries since", () => {
      storeView("ozet");
      storeReading(
        WORKSPACE,
        {
          "seri-1": { ratio: 0.64 },
          "guvenlik-1~ozet": { ratio: 1, completed: true, at: "2026-12-02T10:00:00.000Z" },
        },
        { currentArticleId: "guvenlik-1", lastSyncAt: AT },
      );
      show();
      expect(recent(/Birinci 1.*%64 okundu/)).toHaveAttribute("href", "/seri/bolum-1?gorunum=tam");
      expect(recent(/İkinci 1/)).toHaveAttribute("href", "/guvenlik/bolum-1?gorunum=ozet");
    });

    it.each([undefined, "tam"] as const)(
      "keeps the plain address for a reader who has not chosen the summaries (%s)",
      (chosen) => {
        if (chosen) storeView(chosen);
        storeReading(
          WORKSPACE,
          { "seri-1": { ratio: 1, completed: true } },
          { currentArticleId: "seri-1", lastSyncAt: AT },
        );
        show();
        expect(recent(/Birinci 1/)).toHaveAttribute("href", "/seri/bolum-1");
      },
    );

    it("keeps the plain address in the archive, whose articles have one text", () => {
      storeView("ozet");
      const [old] = series("read", "Eski").articles;
      storeReading(
        WORKSPACE,
        { "read-1": { ratio: 0.5 }, "seri-1~ozet": { ratio: 0.5, at: "2026-12-02T10:00:00.000Z" } },
        { currentArticleId: "seri-1", lastSyncAt: AT },
      );
      render(
        <ReaderDashboard
          workspaceId={WORKSPACE}
          isOwner
          archive={[{ ...old, hasOzet: undefined }]}
          series={SERIES}
        />,
      );
      expect(recent(/Eski 1/)).toHaveAttribute("href", "/read/bolum-1");
    });

    it("reopens the last chapter in the text it was finished in once nothing is left to read", () => {
      storeView("ozet");
      const [first, second] = SERIES.map((entry) => ({
        ...entry,
        articles: entry.articles.map((article) => ({
          ...article,
          hasOzet: article.readingOrder === 1,
        })),
      }));
      const done = Object.fromEntries(
        [...first.articles, ...second.articles].map((article) => [
          article.articleId,
          { ratio: 1, completed: true },
        ]),
      );
      storeReading(WORKSPACE, done, { currentArticleId: "seri-1", lastSyncAt: AT });
      render(
        <ReaderDashboard
          workspaceId={WORKSPACE}
          isOwner={false}
          archive={[]}
          series={[first, second]}
        />,
      );
      expect(screen.getByRole("link", { name: "Yeniden aç" })).toHaveAttribute(
        "href",
        "/seri/bolum-1?gorunum=tam",
      );
    });
  });

  it("tells a new reader once how marks and bookmarks come here", () => {
    storeReading(WORKSPACE, {}, { lastSyncAt: AT });
    show();
    expect(screen.getByRole("link", { name: "Seriye başla" })).toHaveAttribute(
      "href",
      "/seri/bolum-1",
    );
    expect(screen.getByRole("region", { name: "İşaretler ve yer imleri" })).toHaveTextContent(
      /Bir cümleyi seçip/,
    );
    expect(screen.queryByRole("region", { name: "Son okunanlar" })).toBeNull();
    expect(screen.queryByText("0")).toBeNull();
  });

  it("lists marks and bookmarks under the names the reader's own menu uses", () => {
    const mark = "22222222-2222-4222-8222-222222222222";
    storeReading(
      WORKSPACE,
      { "seri-1": { ratio: 0.5 } },
      {
        lastSyncAt: AT,
        highlights: {
          [mark]: {
            id: mark,
            articleId: "seri-1",
            exactText: "işaretlenen cümle",
            prefixText: "",
            suffixText: "",
            headingId: null,
            blockIndex: 0,
            startOffset: 0,
            endOffset: 17,
            createdAt: AT,
            clientUpdatedAt: AT,
            deviceId: DEVICE,
            deletedAt: null,
            changeVersion: 1,
          },
        },
      },
    );
    show();
    const marks = screen.getByRole("region", { name: "İşaretler" });
    expect(within(marks).getByRole("link")).toHaveAttribute(
      "href",
      `/seri/bolum-1?highlight=${mark}`,
    );
    expect(screen.queryByRole("region", { name: "Yer imleri" })).toBeNull();
  });

  it("does not take an unanswered first sync for an empty record", () => {
    show();
    expect(screen.getByText("Kaldığın yer hesabından alınıyor…")).toBeVisible();
    expect(screen.queryByRole("link", { name: "Seriye başla" })).toBeNull();
  });
});
