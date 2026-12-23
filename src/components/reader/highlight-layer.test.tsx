import { act, cleanup, render } from "@testing-library/react";
import { useRef } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { TextAnchor } from "@/lib/reader-data/schema";
import { ReaderDataProvider, useReaderData } from "@/lib/reader-data/use-reader-data";
import { HighlightLayer } from "./highlight-layer";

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

let data: ReturnType<typeof useReaderData>;
const onNavigateToTarget = vi.fn();
const onTargetMissing = vi.fn();

function Reader({ layoutVersion }: { layoutVersion: number }) {
  data = useReaderData();
  const container = useRef<HTMLDivElement>(null);
  return (
    <>
      <div ref={container}>
        <h2 id="ornek">Örnek</h2>
        <p>{KEPT}</p>
      </div>
      <HighlightLayer
        articleId={ARTICLE}
        containerRef={container}
        layoutVersion={layoutVersion}
        onNavigateToTarget={onNavigateToTarget}
        onTargetMissing={onTargetMissing}
      />
    </>
  );
}

function tree(layoutVersion: number) {
  return (
    <ReaderDataProvider workspaceId="test-workspace">
      <Reader layoutVersion={layoutVersion} />
    </ReaderDataProvider>
  );
}

function open(quote: string) {
  const { rerender } = render(tree(0));
  act(() => {
    data.addHighlight(ARTICLE, anchor(quote));
  });
  const id = data.highlightsFor(ARTICLE)[0].id;
  window.history.replaceState(null, "", `/seri/yazi?highlight=${id}`);
  rerender(tree(1));
  return rerender;
}

describe("HighlightLayer", () => {
  beforeEach(() => {
    window.localStorage.clear();
    vi.stubGlobal("CSS", {});
    onNavigateToTarget.mockClear();
    onTargetMissing.mockClear();
  });
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
    window.history.replaceState(null, "", "/");
  });

  it("takes the reader to the linked mark once, not again when another mark is made", () => {
    open(KEPT);
    expect(onNavigateToTarget).toHaveBeenCalledOnce();
    act(() => {
      data.addHighlight(ARTICLE, anchor("Eğimi elli olan yerde"));
    });
    expect(onNavigateToTarget).toHaveBeenCalledOnce();
    expect(onTargetMissing).not.toHaveBeenCalled();
  });

  it("reports a linked mark whose sentence is gone, once", () => {
    const rerender = open(GONE);
    rerender(tree(2));
    expect(onNavigateToTarget).not.toHaveBeenCalled();
    expect(onTargetMissing).toHaveBeenCalledOnce();
    expect(onTargetMissing.mock.calls[0][0]).toMatchObject({ exactText: GONE });
  });
});
