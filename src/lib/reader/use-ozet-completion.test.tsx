import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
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
  const hook = renderHook((next: typeof props) => useOzetCompletion(next), { initialProps: props });
  return { ...hook, props, onRead };
}

const pass = (seconds: number) => act(() => vi.advanceTimersByTime(seconds * 1000));

beforeEach(() => {
  vi.useFakeTimers();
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
