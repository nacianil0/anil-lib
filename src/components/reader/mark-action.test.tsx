import { useRef } from "react";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ReaderDataProvider, useReaderData } from "@/lib/reader-data/use-reader-data";
import { MarkAction } from "./mark-action";

const ARTICLE = "article-1";
const QUOTE = "Eğimi elli olan yerde küçük bir adım kaybı belirgin biçimde düşürür.";
const onMarked = vi.fn();
const onUnmarked = vi.fn();
let touch = false;
let data: ReturnType<typeof useReaderData>;

function Reader() {
  const ref = useRef<HTMLDivElement>(null);
  data = useReaderData();
  return (
    <>
      <div ref={ref}>
        <h2 id="ornek">Örnek</h2>
        <p>{QUOTE}</p>
        <p>
          Önce <code>git status</code> çalıştır.
        </p>
      </div>
      <a href="#sonra">Sıradaki bağlantı</a>
      <MarkAction
        articleId={ARTICLE}
        containerRef={ref}
        onMarked={onMarked}
        onUnmarked={onUnmarked}
      />
    </>
  );
}

const action = () => screen.queryByRole("button", { name: "İşaretle" });

/** jsdom has no PointerEvent, so the kind of pointer is written on a mouse event. */
function mouse(type: "pointerdown" | "pointerup") {
  const event = new MouseEvent(type, { bubbles: true, button: 0 });
  Object.defineProperty(event, "pointerType", { value: "mouse" });
  fireEvent(document, event);
}

/** Selects without a mouse, as the handles of a phone's own selection do. */
function select(from = 0, to = 20) {
  const text = screen.getByText(QUOTE).firstChild!;
  const range = document.createRange();
  range.setStart(text, from);
  range.setEnd(text, to);
  const selection = window.getSelection()!;
  selection.removeAllRanges();
  selection.addRange(range);
  fireEvent(document, new Event("selectionchange"));
}

beforeEach(() => {
  vi.useFakeTimers();
  window.localStorage.clear();
  onMarked.mockClear();
  onUnmarked.mockClear();
  Range.prototype.getBoundingClientRect = () => new DOMRect(40, 300, 200, 24);
  window.matchMedia = vi.fn().mockImplementation(() => ({
    matches: touch,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  })) as unknown as typeof window.matchMedia;
  render(
    <ReaderDataProvider workspaceId="test-workspace">
      <Reader />
    </ReaderDataProvider>,
  );
});
afterEach(() => {
  cleanup();
  window.getSelection()?.removeAllRanges();
  vi.useRealTimers();
  touch = false;
});

describe("MarkAction", () => {
  it("answers a selection made by touch, once it stands still", () => {
    select();
    expect(action()).toBeNull();
    act(() => vi.advanceTimersByTime(300));
    expect(action()).toBeVisible();
  });

  it("waits for the mouse button while a selection is being dragged", () => {
    mouse("pointerdown");
    select();
    act(() => vi.advanceTimersByTime(1000));
    expect(action()).toBeNull();
    mouse("pointerup");
    act(() => vi.advanceTimersByTime(300));
    expect(action()).toBeVisible();
  });

  it("marks the selected words and hands the reader back their paragraph", () => {
    select(0, 20);
    act(() => vi.advanceTimersByTime(300));
    fireEvent.click(action()!);
    expect(data.highlightsFor(ARTICLE)).toHaveLength(1);
    expect(data.highlightsFor(ARTICLE)[0].exactText).toBe(QUOTE.slice(0, 20));
    expect(onMarked).toHaveBeenCalledWith(data.highlightsFor(ARTICLE)[0].id);
    expect(screen.getByText(QUOTE)).toHaveFocus();
    expect(action()).toBeNull();
  });

  it("marks a sentence with a command in it", () => {
    const sentence = screen.getByText("git status").parentElement!;
    window.getSelection()!.selectAllChildren(sentence);
    fireEvent(document, new Event("selectionchange"));
    act(() => vi.advanceTimersByTime(300));
    fireEvent.click(action()!);
    expect(data.highlightsFor(ARTICLE)[0].exactText).toBe("Önce git status çalıştır.");
  });

  it("offers to take back words that are already marked, instead of marking them twice", () => {
    select(0, 20);
    act(() => vi.advanceTimersByTime(300));
    fireEvent.click(action()!);
    const [mark] = data.highlightsFor(ARTICLE);
    select(0, 20);
    act(() => vi.advanceTimersByTime(300));
    expect(action()).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "İşareti kaldır" }));
    expect(data.highlightsFor(ARTICLE)).toHaveLength(0);
    expect(onUnmarked).toHaveBeenCalledWith(expect.objectContaining({ id: mark.id }));
  });

  it("is not left floating once its words have scrolled out of sight", () => {
    select();
    act(() => vi.advanceTimersByTime(300));
    Range.prototype.getBoundingClientRect = () => new DOMRect(40, -400, 200, 24);
    fireEvent.scroll(window);
    expect(action()).toBeNull();
    Range.prototype.getBoundingClientRect = () => new DOMRect(40, 300, 200, 24);
    fireEvent.scroll(window);
    expect(action()).toBeVisible();
  });

  it("is the next stop of the Tab key, and Escape lets the selection go", () => {
    select();
    act(() => vi.advanceTimersByTime(300));
    fireEvent.keyDown(document.body, { key: "Tab" });
    expect(action()).toHaveFocus();
    fireEvent.keyDown(document.body, { key: "Escape" });
    expect(action()).toBeNull();
    expect(window.getSelection()!.isCollapsed).toBe(true);
  });

  it("leaves with the selection", () => {
    select();
    act(() => vi.advanceTimersByTime(300));
    window.getSelection()!.removeAllRanges();
    fireEvent(document, new Event("selectionchange"));
    act(() => vi.advanceTimersByTime(300));
    expect(action()).toBeNull();
  });
});
