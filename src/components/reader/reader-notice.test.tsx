import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ReaderNoticeBar, useReaderNotice } from "./reader-notice";

let say: ReturnType<typeof useReaderNotice>["say"];
function Notices() {
  const notice = useReaderNotice();
  say = notice.say;
  return <ReaderNoticeBar notice={notice.notice} onClose={notice.close} />;
}

const status = () => screen.getByRole("status");
const button = (name: string) => screen.queryByRole("button", { name });

beforeEach(() => {
  vi.useFakeTimers();
  render(<Notices />);
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe("the series reader's notices", () => {
  it("keeps its live region in the page, so the first notice is announced too", () => {
    const region = status();
    expect(region).toBeEmptyDOMElement();
    act(() => say({ text: "İşaretlendi", brief: true }));
    expect(status()).toBe(region);
    expect(region).toHaveTextContent("İşaretlendi");
  });

  it("puts a confirmation away by itself, but not from under a pointer or the focus", () => {
    act(() =>
      say({ text: "İşaretlendi", brief: true, action: { label: "Geri al", run: vi.fn() } }),
    );
    const bar = button("Geri al")!.parentElement!;
    fireEvent.pointerEnter(bar);
    act(() => vi.advanceTimersByTime(20_000));
    expect(status()).toHaveTextContent("İşaretlendi");
    fireEvent.pointerLeave(bar);
    act(() => vi.advanceTimersByTime(7000));
    expect(status()).toBeEmptyDOMElement();
  });

  it("lets a notice that explains something wait for the reader", () => {
    act(() => say({ text: "Kaldığın paragraf değişti" }));
    act(() => vi.advanceTimersByTime(60_000));
    expect(status()).toHaveTextContent("Kaldığın paragraf değişti");
    fireEvent.click(button("Kapat")!);
    expect(status()).toBeEmptyDOMElement();
    expect(button("Kapat")).toBeNull();
  });

  it("does what its button says, and makes way for what that leads to", () => {
    act(() =>
      say({
        text: "Kaldığın yerdesin",
        action: { label: "Baştan başla", run: () => say({ text: "Baştan başladın" }) },
      }),
    );
    fireEvent.click(button("Baştan başla")!);
    expect(status()).toHaveTextContent("Baştan başladın");

    const undo = vi.fn();
    act(() => say({ text: "İşaretlendi", brief: true, action: { label: "Geri al", run: undo } }));
    fireEvent.click(button("Geri al")!);
    expect(undo).toHaveBeenCalledOnce();
    expect(status()).toBeEmptyDOMElement();
  });
});
