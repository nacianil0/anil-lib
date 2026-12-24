import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { DEFAULT_PREFERENCES } from "@/lib/preferences/schema";
import { writePreferences } from "@/lib/preferences/storage";
import { ReaderPreferencesProvider } from "@/lib/preferences/use-reader-preferences";
import type { ReadingView } from "@/lib/reader-data/reading-unit";
import { ReaderDataProvider } from "@/lib/reader-data/use-reader-data";
import { SeriesPager } from "./series-pager";

const turn = { onPrevious: vi.fn(), onNext: vi.fn() };

function setup(pageIndex: number, pageCount = 4, linkView: ReadingView = "ozet") {
  render(
    <ReaderPreferencesProvider>
      <ReaderDataProvider workspaceId="test-workspace" mode="local">
        <button type="button">Başka denetim</button>
        <div role="dialog">
          <button type="button">Panel düğmesi</button>
        </div>
        <SeriesPager
          pageIndex={pageIndex}
          pageCount={pageCount}
          {...turn}
          unitId="article-5"
          view="tam"
          linkView={linkView}
          prev={{ slug: "yazi-4", title: "Dördüncü yazı", readingOrder: 4 }}
          next={{ slug: "yazi-6", title: "Altıncı yazı", readingOrder: 6 }}
          basePath="/seri"
          meta="Başlangıç · 9 dk okuma"
        />
      </ReaderDataProvider>
    </ReaderPreferencesProvider>,
  );
}

beforeEach(() => {
  window.localStorage.clear();
  vi.clearAllMocks();
});
afterEach(cleanup);

describe("SeriesPager", () => {
  it("offers the previous chapter where the first page begins", () => {
    setup(0);
    expect(screen.getByText("Sayfa 1 / 4")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Önceki bölüm: Dördüncü yazı" })).toHaveAttribute(
      "href",
      "/seri/yazi-4?gorunum=ozet",
    );
    expect(screen.queryByRole("link", { name: /Sıradaki bölüm/ })).toBeNull();
    // The paged frame has no title block to say it.
    expect(screen.getByText("Başlangıç · 9 dk okuma")).toBeInTheDocument();
  });

  it("offers the next chapter and the completion where the last page ends", () => {
    setup(3);
    expect(screen.getByRole("link", { name: "Sıradaki bölüm: Altıncı yazı" })).toHaveAttribute(
      "href",
      "/seri/yazi-6?gorunum=ozet",
    );
    expect(screen.getByRole("button", { name: "Tamamlandı olarak işaretle" })).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /Önceki bölüm/ })).toBeNull();
  });

  it("goes on in full for a reader of the summaries whom a link brought to a full text", () => {
    writePreferences({ ...DEFAULT_PREFERENCES, readingView: "ozet" });
    setup(3, 4, "tam");
    expect(screen.getByRole("link", { name: "Sıradaki bölüm: Altıncı yazı" })).toHaveAttribute(
      "href",
      "/seri/yazi-6?gorunum=tam",
    );
  });

  it("has all of it on a text of one page", () => {
    setup(0, 1);
    expect(screen.getByRole("link", { name: /Önceki bölüm/ })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Sıradaki bölüm/ })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Tamamlandı olarak işaretle" })).toBeInTheDocument();
  });

  it("turns pages with the arrows wherever the focus is, except in a panel", () => {
    setup(1);
    const other = screen.getByRole("button", { name: "Başka denetim" });
    other.focus();
    fireEvent.keyDown(other, { key: "ArrowRight" });
    expect(turn.onNext).toHaveBeenCalledOnce();
    fireEvent.keyDown(other, { key: "PageUp" });
    expect(turn.onPrevious).toHaveBeenCalledOnce();

    // Space presses the button that has the focus.
    fireEvent.keyDown(other, { key: " " });
    expect(turn.onNext).toHaveBeenCalledOnce();

    const inPanel = screen.getByRole("button", { name: "Panel düğmesi" });
    fireEvent.keyDown(inPanel, { key: "ArrowRight" });
    expect(turn.onNext).toHaveBeenCalledOnce();
  });

  it("keeps the focus on a page button that has nowhere left to go", () => {
    setup(3);
    const forward = screen.getByRole("button", { name: "Sonraki sayfa" });
    expect(forward).toHaveAttribute("aria-disabled", "true");
    expect(forward).toBeEnabled();
    fireEvent.click(forward);
    expect(turn.onNext).not.toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "Önceki sayfa" })).not.toHaveAttribute(
      "aria-disabled",
      "true",
    );
  });

  it("never leaves the chapter on a key", () => {
    setup(3);
    fireEvent.keyDown(window, { key: "ArrowRight" });
    expect(turn.onNext).not.toHaveBeenCalled();
  });
});
