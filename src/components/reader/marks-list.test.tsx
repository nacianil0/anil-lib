import { createRef } from "react";
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { TextAnchor } from "@/lib/reader-data/schema";
import { ReaderDataProvider, useReaderData } from "@/lib/reader-data/use-reader-data";
import { MarksList } from "./marks-list";

const ARTICLE = "article-1";
const QUOTE = "Eğimi elli olan yerde küçük bir adım kaybı belirgin biçimde düşürür.";
const PLACE = "Kaldığım paragrafın ilk sözleri";

const anchor: TextAnchor = {
  exactText: QUOTE,
  prefixText: "önce ",
  suffixText: " sonra",
  headingId: "ornek",
  blockIndex: 0,
  startOffset: 0,
  endOffset: QUOTE.length,
};

let data: ReturnType<typeof useReaderData>;
function Data() {
  data = useReaderData();
  return null;
}

const OTHERS = [
  { articleId: "article-0", slug: "yazi-0", title: "Önceki yazı", readingOrder: 4 },
  { articleId: "article-2", slug: "yazi-2", title: "Sonraki yazı", readingOrder: 6 },
];

function setup() {
  const onSavePlace = vi.fn();
  const container = createRef<HTMLDivElement>();
  const onJumpToPlace = vi.fn();
  const onJumpToTarget = vi.fn();
  render(
    <ReaderDataProvider workspaceId="test-workspace">
      <div ref={container}>
        <h2 id="ornek">Örnek</h2>
        <p>{QUOTE}</p>
      </div>
      <Data />
      <MarksList
        articleId={ARTICLE}
        containerRef={container}
        onJumpToPlace={onJumpToPlace}
        onJumpToTarget={onJumpToTarget}
        onSavePlace={onSavePlace}
        otherChapters={OTHERS}
        basePath="/seri"
      />
    </ReaderDataProvider>,
  );
  return { onJumpToPlace, onJumpToTarget, onSavePlace };
}

const mark = () => screen.queryByRole("button", { name: new RegExp(QUOTE.slice(0, 20)) });

beforeEach(() => window.localStorage.clear());
afterEach(cleanup);

describe("MarksList", () => {
  it("says how to make a mark while there is none", () => {
    setup();
    expect(screen.getByText("Bu bölümde işaretlediğin cümle yok")).toBeVisible();
    expect(screen.getByText(/bir cümle seç/)).toBeVisible();
    act(() => data.addHighlight(ARTICLE, anchor));
    expect(screen.queryByText("Bu bölümde işaretlediğin cümle yok")).toBeNull();
    expect(mark()).toBeVisible();
  });

  it("lists the marks in the order the text has them, not in the order they were made", () => {
    setup();
    const words = (exactText: string, startOffset: number): TextAnchor => ({
      ...anchor,
      exactText,
      prefixText: QUOTE.slice(0, startOffset),
      suffixText: QUOTE.slice(startOffset + exactText.length),
      startOffset,
      endOffset: startOffset + exactText.length,
    });
    act(() => data.addHighlight(ARTICLE, words("Eğimi elli", 0)));
    act(() => data.addHighlight(ARTICLE, words("belirgin", QUOTE.indexOf("belirgin"))));
    act(() => data.addHighlight(ARTICLE, words("küçük bir", QUOTE.indexOf("küçük bir"))));
    const quotes = screen
      .getAllByRole("button", { name: /^“/ })
      .map((button) => button.textContent);
    expect(quotes).toEqual(["“Eğimi elli”", "“küçük bir”", "“belirgin”"]);
  });

  it("gives a removed mark back, word for word and where it was", async () => {
    setup();
    act(() => data.addHighlight(ARTICLE, anchor));
    const status = screen.getByRole("status");
    expect(status).toBeEmptyDOMElement();
    fireEvent.click(screen.getByRole("button", { name: "İşareti kaldır" }));
    await waitFor(() => expect(mark()).toBeNull());
    // Said in a region that was there before, and the keyboard is where the way back is.
    expect(status).toHaveTextContent("İşaret kaldırıldı");
    expect(screen.getByRole("button", { name: "Geri al" })).toHaveFocus();
    expect(data.highlightsFor(ARTICLE)).toHaveLength(0);
    // The way back is said where the mark was, not a hint for someone who has none.
    expect(screen.queryByText("Bu bölümde işaretlediğin cümle yok")).toBeNull();

    fireEvent.click(screen.getByRole("button", { name: "Geri al" }));
    expect(mark()).toBeVisible();
    expect(data.highlightsFor(ARTICLE)).toHaveLength(1);
    expect(data.highlightsFor(ARTICLE)[0]).toMatchObject(anchor);
    expect(screen.queryByRole("button", { name: "Geri al" })).toBeNull();
  });

  it("gives a removed place back", () => {
    setup();
    act(() => data.savePlace(ARTICLE, "ornek", 0.4, PLACE, null));
    fireEvent.click(screen.getByRole("button", { name: "Yer imini kaldır" }));
    expect(data.savedPlaceOf(ARTICLE)).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Geri al" }));
    expect(data.savedPlaceOf(ARTICLE)).toMatchObject({
      headingId: "ornek",
      scrollRatio: 0.4,
      previewText: PLACE,
    });
  });

  it("puts a bookmark where the reader is, and says it will move the one there is", () => {
    const { onSavePlace } = setup();
    fireEvent.click(screen.getByRole("button", { name: "Buraya yer imi koy" }));
    expect(onSavePlace).toHaveBeenCalledOnce();
    act(() => data.savePlace(ARTICLE, "ornek", 0.4, PLACE, null));
    expect(screen.getByRole("button", { name: "Yer imini buraya taşı" })).toBeVisible();
  });

  it("leads to what was marked in the series' other chapters, in reading order", () => {
    setup();
    expect(screen.queryByRole("heading", { name: "Öteki bölümlerde" })).toBeNull();
    act(() => {
      data.addHighlight("article-2", { ...anchor, exactText: "Sonraki yazıdan bir cümle" });
      data.addHighlight("article-0", { ...anchor, exactText: "Önceki yazıdan bir cümle" });
      data.savePlace("article-0", "ornek", 0.4, PLACE, null);
      // Marked in another series: not this list's business.
      data.addHighlight("baska-seri", { ...anchor, exactText: "Başka bir seriden" });
    });
    expect(screen.getByRole("heading", { name: "Öteki bölümlerde" })).toBeVisible();
    const links = screen.getAllByRole("link");
    expect(links.map((link) => link.textContent)).toEqual([
      expect.stringContaining(PLACE),
      expect.stringContaining("Önceki yazıdan bir cümle"),
      expect.stringContaining("Sonraki yazıdan bir cümle"),
    ]);
    expect(links[0]).toHaveAttribute("href", "/seri/yazi-0?place=1");
    const [id] = data.highlightsFor("article-0").map((highlight) => highlight.id);
    expect(links[1]).toHaveAttribute("href", `/seri/yazi-0?highlight=${id}`);
    expect(screen.queryByText(/Başka bir seriden/)).toBeNull();
    expect(screen.getByText("04 · Önceki yazı")).toBeVisible();
  });
});
