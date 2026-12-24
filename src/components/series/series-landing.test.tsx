import { act, cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { SeriesRoadmap } from "@/lib/content/series-roadmap";
import type { ArticleDescriptor } from "@/lib/content/types";
import { LOCAL_WORKSPACE_ID } from "@/lib/auth/access";
import { storeReading, storeView } from "@/test/reader-record";
import { SeriesLanding } from "./series-landing";

const chapter = (readingOrder: number): ArticleDescriptor => ({
  articleId: `a${readingOrder}`,
  slug: `bolum-${readingOrder}`,
  title: `${readingOrder}. bölümün adı`,
  category: "foundations",
  level: "beginner",
  readingOrder,
  classificationBatch: 0,
  hasOzet: true,
});
const CHAPTERS = [1, 2, 3, 4].map(chapter);
const entry = (order: number) =>
  order <= 4
    ? {
        order,
        title: `${order}. bölümün adı`,
        status: "yayinda" as const,
        slug: `bolum-${order}`,
      }
    : { order, title: `Hazırlanan ${order}`, status: "planlandi" as const };
const ROADMAP: SeriesRoadmap = {
  schemaVersion: 1,
  seriesTitle: "Deneme Serisi",
  seriesSubtitle: "Alt başlık.",
  phases: [
    { id: "faz-01", title: "Temeller", description: "İlk adımlar.", articles: [1, 2].map(entry) },
    { id: "faz-02", title: "Devamı", description: "Sonrası.", articles: [3, 4].map(entry) },
    { id: "faz-03", title: "İleride", description: "Hazırlanıyor.", articles: [5, 6].map(entry) },
  ],
};

function show(props: Partial<Parameters<typeof SeriesLanding>[0]> = {}) {
  return render(
    <SeriesLanding
      seriesId="ai"
      workspaceId={LOCAL_WORKSPACE_ID}
      mode="local"
      roadmap={ROADMAP}
      articles={CHAPTERS}
      basePath="/seri"
      intro="Seri ne anlatır."
      footerNote="Sayfa notu."
      nextSeries={{ title: "Öteki seri", href: "/oteki" }}
      {...props}
    />,
  );
}

const phase = (id: string) => document.getElementById(id) as HTMLDetailsElement;
const row = (order: number) =>
  within(screen.getByRole("region", { name: "Bölümler" })).getByRole("link", {
    name: new RegExp(`${order}\\. bölümün adı`),
    hidden: true,
  });

beforeEach(() => {
  window.localStorage.clear();
  window.history.replaceState(null, "", "/seri");
  Element.prototype.scrollIntoView = vi.fn();
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("a series page", () => {
  it("leads a new reader to the first chapter, without counting what they have not read", () => {
    show();
    expect(screen.getByRole("link", { name: "Seriye başla" })).toHaveAttribute(
      "href",
      "/seri/bolum-1",
    );
    expect(screen.getByText("4 bölüm yayında, 2 bölüm hazırlanıyor.")).toBeVisible();
    expect(screen.queryByText(/0 \/ /)).toBeNull();
    expect(phase("faz-01").open).toBe(true);
    expect(phase("faz-02").open).toBe(false);
  });

  it("takes a returning reader to the chapter they left, and opens its phase", () => {
    storeReading(LOCAL_WORKSPACE_ID, {
      a1: { ratio: 1, completed: true },
      a3: { ratio: 0.47, at: "2026-12-02T10:00:00.000Z" },
    });
    show();
    expect(screen.getByRole("link", { name: "Kaldığın yerden devam et" })).toHaveAttribute(
      "href",
      "/seri/bolum-3",
    );
    expect(screen.getByText("1 / 4 bölüm tamamlandı")).toBeVisible();
    expect(phase("faz-02").open).toBe(true);
    expect(phase("faz-01").open).toBe(false);
    expect(row(3)).toHaveAttribute("aria-current", "step");
    expect(row(3)).toHaveTextContent("kaldığın yer · %47");
  });

  it("counts and opens the summaries for a reader who reads those", () => {
    storeView("ozet");
    storeReading(LOCAL_WORKSPACE_ID, {
      a1: { ratio: 1, completed: true },
      a2: { ratio: 1, completed: true },
      "a1~ozet": { ratio: 1, completed: true, at: "2026-12-02T10:00:00.000Z" },
    });
    show();
    expect(screen.getByText("1 / 4 özet tamamlandı")).toBeVisible();
    expect(screen.getByText("Tam metinde tamamladığın: 2")).toBeVisible();
    expect(screen.getByRole("link", { name: "Kaldığın yerden devam et" })).toHaveAttribute(
      "href",
      "/seri/bolum-2?gorunum=ozet",
    );
    expect(row(4)).toHaveAttribute("href", "/seri/bolum-4?gorunum=ozet");
  });

  it("changes the text every chapter opens in where the chapters are", () => {
    show();
    const views = screen.getByRole("radiogroup", { name: "Görünüm" });
    expect(within(views).getByRole("radio", { name: "Tam metin" })).toBeChecked();
    fireEvent.click(within(views).getByRole("radio", { name: "Özet" }));
    expect(screen.getByRole("link", { name: "Seriye başla" })).toHaveAttribute(
      "href",
      "/seri/bolum-1?gorunum=ozet",
    );
    expect(row(2)).toHaveAttribute("href", "/seri/bolum-2?gorunum=ozet");
    cleanup();
    show();
    expect(screen.getByRole("radio", { name: "Özet" })).toBeChecked();
  });

  it("says which chapter has no summary, and opens its full text", () => {
    storeView("ozet");
    show({ articles: CHAPTERS.map((a) => (a.readingOrder === 2 ? { ...a, hasOzet: false } : a)) });
    expect(row(2)).toHaveAttribute("href", "/seri/bolum-2");
    expect(row(2)).toHaveTextContent("özeti yok");
    expect(row(1)).not.toHaveTextContent("özeti yok");
  });

  it("stays finished for a reader who finished it in full and then chose the summaries", () => {
    storeReading(
      LOCAL_WORKSPACE_ID,
      Object.fromEntries(CHAPTERS.map((a) => [a.articleId, { ratio: 1, completed: true }])),
    );
    show({ articles: CHAPTERS.map((a) => ({ ...a, hasOzet: a.readingOrder === 2 })) });
    fireEvent.click(screen.getByRole("radio", { name: "Özet" }));
    expect(screen.getByText("4 / 4 bölüm tamamlandı")).toBeVisible();
    expect(screen.getByText("Serinin yayımlanan bütün bölümlerini bitirdin.")).toBeVisible();
    expect(phase("faz-01").querySelector("summary")).toHaveTextContent("2 / 2 tamamlandı");
    expect(screen.queryByText(/Tam metinde tamamladığın/)).toBeNull();
  });

  it("offers no choice of text in a series without summaries", () => {
    storeView("ozet");
    show({ articles: CHAPTERS.map(({ hasOzet: _none, ...article }) => article) });
    expect(screen.queryByRole("radiogroup")).toBeNull();
    expect(row(1)).toHaveAttribute("href", "/seri/bolum-1");
    expect(row(1)).not.toHaveTextContent("özeti yok");
  });

  it("keeps the chapters still being written in one closed row at the end", () => {
    show();
    const planned = screen.getByText("Hazırlanan bölümler").closest("details")!;
    expect(planned.open).toBe(false);
    expect(within(planned).getByText("Hazırlanan 5")).toBeInTheDocument();
    expect(phase("faz-03")).toBeNull();
  });

  it("sends a reader who has finished on to the other series", () => {
    storeReading(
      LOCAL_WORKSPACE_ID,
      Object.fromEntries(CHAPTERS.map((a) => [a.articleId, { ratio: 1, completed: true }])),
    );
    show();
    expect(screen.getByText("Serinin yayımlanan bütün bölümlerini bitirdin.")).toBeVisible();
    expect(screen.getByRole("link", { name: /Öteki seri/ })).toHaveAttribute("href", "/oteki");
    expect(screen.queryByRole("link", { name: "Seriye başla" })).toBeNull();
  });

  it("opens the phase an address names, and the ones left open when the reader comes back", () => {
    window.history.replaceState(null, "", "/seri#faz-02");
    show();
    expect(phase("faz-02").open).toBe(true);
    cleanup();

    window.history.replaceState(null, "", "/seri");
    show();
    fireEvent.click(screen.getByText("Devamı"));
    expect(phase("faz-02").open).toBe(true);
    fireEvent.click(screen.getByText("Temeller"));
    expect(phase("faz-01").open).toBe(false);
    cleanup();
    show();
    expect(phase("faz-02").open).toBe(true);
    expect(phase("faz-01").open).toBe(false);
  });
});

describe("an address whose part after # is damaged", () => {
  it.each(["#%", "#%E0%A4%A", "#yok"])("opens the page as if it were not there: %s", (hash) => {
    window.history.replaceState(null, "", `/seri${hash}`);
    show();
    expect(screen.getByRole("link", { name: "Seriye başla" })).toBeVisible();
    expect(phase("faz-01").open).toBe(true);
  });
});

describe("a series page whose reader's record is on its way", () => {
  const answer = (json: unknown, status = 200) =>
    new Response(JSON.stringify(json), { status, headers: { "content-type": "application/json" } });
  const EMPTY = {
    cursor: 3,
    resetVersion: 0,
    seriesResets: [],
    acknowledged: [],
    errors: [],
    changes: { progress: [], savedPlaces: [], highlights: [] },
    serverTime: "2026-12-02T10:00:00.000Z",
  };

  it("does not show an empty record on a new device before the account has answered", async () => {
    let settle = (_: Response) => {};
    vi.stubGlobal(
      "fetch",
      vi.fn(() => new Promise<Response>((resolve) => (settle = resolve))),
    );
    show({ workspaceId: "yeni-cihaz", mode: "account" });
    expect(screen.getByText("Kaldığın yer hesabından alınıyor…")).toBeVisible();
    expect(screen.queryByRole("link", { name: "Seriye başla" })).toBeNull();
    const at = "2026-12-01T10:00:00.000Z";
    const record = {
      articleId: "a3",
      headingId: null,
      scrollRatio: 0.3,
      anchor: null,
      completed: false,
      lastReadAt: at,
      clientUpdatedAt: at,
      deviceId: "11111111-1111-4111-8111-111111111111",
      changeVersion: 3,
    };
    await act(async () =>
      settle(answer({ ...EMPTY, changes: { ...EMPTY.changes, progress: [record] } })),
    );
    expect(await screen.findByRole("link", { name: "Kaldığın yerden devam et" })).toHaveAttribute(
      "href",
      "/seri/bolum-3",
    );
  });

  it("says when the record could not be fetched, and still lets the reader in", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => answer({ message: "olmadı" }, 500)),
    );
    show({ workspaceId: "yeni-cihaz", mode: "account" });
    await waitFor(() =>
      expect(screen.getByText("Okuma kayıtların alınamadı; sayılar eksik olabilir.")).toBeVisible(),
    );
    expect(screen.getByRole("button", { name: "Yeniden dene" })).toBeVisible();
    expect(screen.getByRole("link", { name: "Seriye başla" })).toBeVisible();
  });
});
