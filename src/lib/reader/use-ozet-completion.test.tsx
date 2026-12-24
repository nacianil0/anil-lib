import { useEffect } from "react";
import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ReaderDataProvider, useReaderData } from "@/lib/reader-data/use-reader-data";
import { LOCAL_WORKSPACE_ID } from "@/lib/auth/access";
import { storeReading } from "@/test/reader-record";
import { ozetReadingSeconds, useOzetCompletion } from "./use-ozet-completion";

let endOnScreen = true;
let visible = true;

function visit(overrides: Partial<Parameters<typeof useOzetCompletion>[0]> = {}) {
  const onRead = vi.fn();
  const props = {
    active: true,
    unitId: "article_1~ozet",
    wordCount: 200,
    completed: false,
    atEnd: () => endOnScreen,
    onRead,
    ...overrides,
  };
  const hook = renderHook((next: typeof props) => useOzetCompletion(next), {
    initialProps: props,
    wrapper: ({ children }) => (
      <ReaderDataProvider workspaceId={LOCAL_WORKSPACE_ID} mode="local">
        {children}
      </ReaderDataProvider>
    ),
  });
  return { ...hook, props, onRead };
}

const pass = (seconds: number) => act(() => vi.advanceTimersByTime(seconds * 1000));

beforeEach(() => {
  vi.useFakeTimers();
  window.localStorage.clear();
  endOnScreen = true;
  visible = true;
  vi.spyOn(document, "visibilityState", "get").mockImplementation(() =>
    visible ? "visible" : "hidden",
  );
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("ozetReadingSeconds", () => {
  it("is well under a calm read, so a fast reader is not left waiting", () => {
    expect(ozetReadingSeconds(300)).toBe(36);
  });

  it("never lets a very short summary finish at a glance", () => {
    expect(ozetReadingSeconds(20)).toBe(15);
  });
});

describe("finishing a summary", () => {
  it("does not finish one that fits the screen the moment it opens", () => {
    const { onRead } = visit();
    pass(ozetReadingSeconds(200) - 1);
    expect(onRead).not.toHaveBeenCalled();
    pass(2);
    expect(onRead).toHaveBeenCalledTimes(1);
  });

  it("waits for the end of a longer one, however long the reader takes", () => {
    endOnScreen = false;
    const { onRead } = visit();
    pass(600);
    expect(onRead).not.toHaveBeenCalled();
    endOnScreen = true;
    pass(1);
    expect(onRead).toHaveBeenCalledTimes(1);
  });

  it("counts an end the reader has seen even if they scrolled back up", () => {
    const { onRead } = visit();
    pass(2);
    endOnScreen = false;
    pass(ozetReadingSeconds(200));
    expect(onRead).toHaveBeenCalledTimes(1);
  });

  it("does not count time spent in another tab", () => {
    const { onRead } = visit();
    visible = false;
    pass(600);
    expect(onRead).not.toHaveBeenCalled();
  });

  it("does not run in the full text, and keeps the time already read when the reader returns", () => {
    const { onRead, rerender, props } = visit();
    pass(20);
    rerender({ ...props, active: false });
    pass(600);
    expect(onRead).not.toHaveBeenCalled();
    rerender(props);
    pass(5);
    expect(onRead).toHaveBeenCalledTimes(1);
  });

  it("does not mark it again after the reader unmarked it", () => {
    const { onRead, rerender, props } = visit({ completed: true });
    rerender({ ...props, completed: false });
    pass(600);
    expect(onRead).not.toHaveBeenCalled();
  });

  it("starts over for the next chapter", () => {
    const { onRead, rerender, props } = visit();
    pass(20);
    rerender({ ...props, unitId: "article_2~ozet" });
    pass(20);
    expect(onRead).not.toHaveBeenCalled();
    pass(5);
    expect(onRead).toHaveBeenCalledTimes(1);
  });
});

describe("finishing a summary over more than one visit", () => {
  const UNIT = "article_1~ozet";
  /** 407 words, as the first chapter's summary: 49 seconds in one go. */
  const WORDS = 407;
  const comeBackTo = (ratio: number, completed = false) => {
    storeReading(LOCAL_WORKSPACE_ID, { [UNIT]: { ratio, completed } });
    return visit({ unitId: UNIT, wordCount: WORDS, completed });
  };

  it("asks only for the time the unread part takes", () => {
    endOnScreen = false;
    const { onRead } = comeBackTo(0.75);
    pass(12);
    expect(onRead).not.toHaveBeenCalled();
    endOnScreen = true;
    pass(1);
    expect(onRead).toHaveBeenCalledTimes(1);
  });

  it("still does not finish it by scrolling to the end at once", () => {
    const { onRead } = comeBackTo(0.75);
    pass(10);
    expect(onRead).not.toHaveBeenCalled();
    pass(3);
    expect(onRead).toHaveBeenCalledTimes(1);
  });

  it("still leaves time for the last screen, however near the end the reader had come", () => {
    const { onRead } = comeBackTo(0.96);
    pass(11);
    expect(onRead).not.toHaveBeenCalled();
    pass(1);
    expect(onRead).toHaveBeenCalledTimes(1);
  });

  it("does not bring back at once a mark the reader took off before scrolling up a little", () => {
    const { onRead } = comeBackTo(0.9);
    pass(11);
    expect(onRead).not.toHaveBeenCalled();
  });

  it("gives no credit for an end already on screen: one that fits it, or one unmarked by hand", () => {
    const { onRead } = comeBackTo(1);
    pass(ozetReadingSeconds(WORDS) - 1);
    expect(onRead).not.toHaveBeenCalled();
    pass(1);
    expect(onRead).toHaveBeenCalledTimes(1);
  });

  it("goes by the place the visit began at, not by the one the reader has scrolled to", () => {
    const { onRead, rerender, props } = comeBackTo(0);
    pass(5);
    const key = Object.keys(window.localStorage).find((name) => name.endsWith(":local"))!;
    const stored = window.localStorage.getItem(key)!;
    storeReading(LOCAL_WORKSPACE_ID, { [UNIT]: { ratio: 0.9, at: "2026-12-05T10:00:00.000Z" } });
    act(() => {
      window.dispatchEvent(
        new StorageEvent("storage", {
          key,
          oldValue: stored,
          newValue: window.localStorage.getItem(key),
        }),
      );
    });
    rerender({ ...props, active: false });
    rerender(props);
    pass(20);
    expect(onRead).not.toHaveBeenCalled();
  });
});

describe("finishing a summary begun on another device", () => {
  const UNIT = "article_1~ozet";
  const WORDS = 407;
  const AT = "2026-12-20T10:00:00.000Z";

  /** Opens the summary as the reader does: the account answers once it is already open. */
  async function openWhileElsewhereAt(ratio: number, here?: number) {
    if (here !== undefined) storeReading("account-1", { [UNIT]: { ratio: here } });
    let answer = () => {};
    const answered = new Promise<void>((resolve) => (answer = resolve));
    vi.stubGlobal("fetch", async (_url: string, init: RequestInit) => {
      await answered;
      const { operations } = JSON.parse(String(init.body)) as {
        operations: { operationId: string }[];
      };
      const record = {
        articleId: UNIT,
        headingId: null,
        scrollRatio: ratio,
        anchor: null,
        completed: false,
        lastReadAt: AT,
        clientUpdatedAt: AT,
        deviceId: "22222222-2222-4222-8222-222222222222",
        changeVersion: 5,
      };
      return new Response(
        JSON.stringify({
          acknowledged: operations.map((operation) => operation.operationId),
          errors: [],
          cursor: 5,
          resetVersion: 0,
          seriesResets: [],
          serverTime: AT,
          changes: { progress: [record], savedPlaces: [], highlights: [] },
        }),
        { status: 200, headers: { "content-type": "application/json" } },
      );
    });
    const onRead = vi.fn();
    const hook = renderHook(
      ({ unitId }: { unitId: string }) => {
        const reader = useReaderData();
        const { ready, setCurrentArticle } = reader;
        useEffect(() => {
          if (ready) setCurrentArticle(unitId);
        }, [ready, setCurrentArticle, unitId]);
        useOzetCompletion({
          active: ready && unitId === UNIT,
          unitId: UNIT,
          wordCount: WORDS,
          completed: false,
          atEnd: () => endOnScreen,
          onRead,
        });
        return reader;
      },
      {
        initialProps: { unitId: UNIT },
        wrapper: ({ children }) => (
          <ReaderDataProvider workspaceId="account-1">{children}</ReaderDataProvider>
        ),
      },
    );
    pass(1);
    await act(async () => {
      answer();
      await vi.advanceTimersByTimeAsync(0);
    });
    expect(hook.result.current.placeElsewhere?.scrollRatio).toBe(ratio);
    return { ...hook, onRead };
  }

  it("asks only for the time the part not read there takes", async () => {
    const { onRead } = await openWhileElsewhereAt(0.75);
    pass(10);
    expect(onRead).not.toHaveBeenCalled();
    pass(1);
    expect(onRead).toHaveBeenCalledTimes(1);
  });

  it("remembers what was read there when the reader looks into the full text", async () => {
    const { onRead, rerender } = await openWhileElsewhereAt(0.75);
    rerender({ unitId: "article_1" });
    pass(60);
    rerender({ unitId: UNIT });
    pass(11);
    expect(onRead).toHaveBeenCalledTimes(1);
  });

  it("gives no credit for an end that was on screen there, and keeps what was read here", async () => {
    const begun = await openWhileElsewhereAt(1);
    pass(ozetReadingSeconds(WORDS) - 2);
    expect(begun.onRead).not.toHaveBeenCalled();
    pass(1);
    expect(begun.onRead).toHaveBeenCalledTimes(1);
    cleanup();

    const { onRead } = await openWhileElsewhereAt(1, 0.75);
    pass(11);
    expect(onRead).toHaveBeenCalledTimes(1);
  });
});
