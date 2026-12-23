import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { createRef } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { TextAnchor } from "@/lib/reader-data/schema";
import { ReaderDataProvider, useReaderData } from "@/lib/reader-data/use-reader-data";
import { ArticleMarks } from "./article-marks";

const ARTICLE = "article-1";
const KEPT = "Eğimi elli olan yerde küçük bir adım kaybı belirgin biçimde düşürür.";
const GONE = "Bu cümle düzenlemede kaldırıldı ve yerine bambaşka sözcükler geldi.";

function anchor(exactText: string): TextAnchor {
  return {
    exactText,
    prefixText: "",
    suffixText: "",
    headingId: "ornek",
    blockIndex: 0,
    startOffset: 0,
    endOffset: exactText.length,
  };
}

function Seed({ quotes }: { quotes: string[] }) {
  const { addHighlight } = useReaderData();
  return (
    <button type="button" onClick={() => quotes.forEach((q) => addHighlight(ARTICLE, anchor(q)))}>
      ekle
    </button>
  );
}

function setup(quotes: string[]) {
  const onJumpToTarget = vi.fn();
  const container = createRef<HTMLDivElement>();
  render(
    <ReaderDataProvider workspaceId="test-workspace">
      <div ref={container}>
        <h2 id="ornek">Örnek</h2>
        <p>{KEPT}</p>
      </div>
      <Seed quotes={quotes} />
      <ArticleMarks
        articleId={ARTICLE}
        containerRef={container}
        onJumpToPlace={vi.fn()}
        onJumpToTarget={onJumpToTarget}
      />
    </ReaderDataProvider>,
  );
  fireEvent.click(screen.getByRole("button", { name: "ekle" }));
  fireEvent.click(screen.getByRole("button", { name: "İşaretler" }));
  return { onJumpToTarget, panel: screen.getByRole("dialog", { name: "İşaretler" }) };
}

describe("ArticleMarks", () => {
  beforeEach(() => window.localStorage.clear());
  afterEach(cleanup);

  it("jumps to a mark whose sentence is still in the text", () => {
    const { onJumpToTarget, panel } = setup([KEPT]);
    expect(within(panel).queryByText(/yeri bulunamadı/)).toBeNull();
    fireEvent.click(within(panel).getByRole("button", { name: new RegExp(KEPT.slice(0, 20)) }));
    expect(onJumpToTarget).toHaveBeenCalledOnce();
  });

  it("keeps the quote of a mark whose sentence is gone, and says so", async () => {
    const { onJumpToTarget, panel } = setup([GONE]);
    expect(within(panel).getByText(new RegExp(GONE.slice(0, 20)))).toBeVisible();
    expect(within(panel).getByText("Metin değişti, yeri bulunamadı")).toBeVisible();
    // Nothing to jump to: the quote is text, not a button that would do nothing.
    expect(within(panel).queryByRole("button", { name: new RegExp(GONE.slice(0, 20)) })).toBeNull();
    expect(onJumpToTarget).not.toHaveBeenCalled();

    fireEvent.click(within(panel).getByRole("button", { name: "İşareti kaldır" }));
    await waitFor(() => expect(within(panel).queryByText(/yeri bulunamadı/)).toBeNull());
  });
});
