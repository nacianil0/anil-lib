import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { ReaderDataProvider } from "@/lib/reader-data/use-reader-data";
import type { AdjacentArticle } from "@/lib/content/types";
import type { ReadingView } from "@/lib/reader-data/reading-unit";
import { SeriesChapterEnd } from "./series-chapter-end";

const PREV: AdjacentArticle = { slug: "yazi-4", title: "Dördüncü yazı", readingOrder: 4 };
const NEXT: AdjacentArticle = { slug: "yazi-6", title: "Altıncı yazı", readingOrder: 6 };

function setup({
  next = NEXT,
  prev = PREV,
  view = "tam" as ReadingView,
  mode = "local" as "local" | "account",
} = {}) {
  return render(
    <ReaderDataProvider workspaceId="test-workspace" mode={mode}>
      <SeriesChapterEnd
        unitId={view === "ozet" ? "article-5~ozet" : "article-5"}
        view={view}
        linkView={view}
        prev={prev}
        next={next}
        basePath="/seri"
        homeHref="/seri"
      />
    </ReaderDataProvider>,
  );
}

beforeEach(() => window.localStorage.clear());
afterEach(cleanup);

describe("SeriesChapterEnd", () => {
  it("leads on with the next chapter's whole title, and offers the way back and home", () => {
    setup();
    const end = within(screen.getByRole("region", { name: "Sıradaki bölüm" }));
    expect(end.getByRole("link", { name: /Altıncı yazı/ })).toHaveAttribute("href", "/seri/yazi-6");
    expect(end.getByRole("link", { name: /Önceki bölüm: Dördüncü yazı/ })).toHaveAttribute(
      "href",
      "/seri/yazi-4",
    );
    expect(end.getByRole("link", { name: "Yol haritasına dön" })).toHaveAttribute("href", "/seri");
    expect(end.getByRole("navigation", { name: "Bölümler arası gezinme" })).toBeInTheDocument();
  });

  it("keeps a reader of the summaries in the summaries", () => {
    setup({ view: "ozet" });
    expect(screen.getByRole("link", { name: /Altıncı yazı/ })).toHaveAttribute(
      "href",
      "/seri/yazi-6?gorunum=ozet",
    );
    expect(screen.getByRole("link", { name: /Dördüncü yazı/ })).toHaveAttribute(
      "href",
      "/seri/yazi-4?gorunum=ozet",
    );
  });

  it("says the series has ended after the last chapter and leads to the roadmap", () => {
    setup({ next: null });
    const end = within(screen.getByRole("region", { name: "Bölümün sonu" }));
    expect(end.getByText("Serinin yayımlanan son bölümündesin.")).toBeInTheDocument();
    expect(end.getAllByRole("link", { name: "Yol haritasına dön" })).toHaveLength(1);
  });

  it("marks the chapter done, says so, and takes it back from the same button", async () => {
    setup();
    const mark = await screen.findByRole("button", { name: "Tamamlandı olarak işaretle" });
    mark.focus();
    fireEvent.click(mark);
    expect(screen.getByRole("status")).toHaveTextContent("Bu bölüm tamamlandı");
    const undo = screen.getByRole("button", { name: "Geri al" });
    expect(undo).toHaveFocus();
    fireEvent.click(undo);
    expect(screen.getByRole("status")).toHaveTextContent("");
    expect(screen.getByRole("button", { name: "Tamamlandı olarak işaretle" })).toHaveFocus();
  });

  it("names the summary as the summary", () => {
    setup({ view: "ozet" });
    fireEvent.click(screen.getByRole("button", { name: "Özeti tamamlandı olarak işaretle" }));
    expect(screen.getByRole("status")).toHaveTextContent("Bu özet tamamlandı");
  });

  it("tells only a visitor without an account where the progress is kept", () => {
    setup();
    expect(screen.getByText(/yalnızca bu tarayıcıda/)).toBeInTheDocument();
    cleanup();
    setup({ mode: "account" });
    expect(screen.queryByText(/yalnızca bu tarayıcıda/)).toBeNull();
  });
});
