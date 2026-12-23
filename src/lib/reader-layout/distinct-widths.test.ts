import { afterEach, describe, expect, it, vi } from "vitest";
import { distinctWidths } from "./distinct-widths";

/** jsdom lays nothing out: a frame of `room` pixels where one `ch` or `rem` is ten. */
function frameOf(room: number): HTMLElement {
  vi.spyOn(HTMLElement.prototype, "offsetWidth", "get").mockImplementation(function (
    this: HTMLElement,
  ) {
    const cap = this.style.maxWidth;
    return cap.endsWith("%") ? room : Math.min(room, Number.parseFloat(cap) * 10);
  });
  const frame = document.createElement("main");
  document.body.append(frame);
  return frame;
}

afterEach(() => {
  vi.restoreAllMocks();
  document.body.replaceChildren();
});

describe("distinctWidths", () => {
  it("offers every width where the window has room for all of them", () => {
    expect(distinctWidths(frameOf(1600), false)).toEqual([
      "standard",
      "wide",
      "extra-wide",
      "full",
    ]);
  });

  it("leaves out the widths the window cuts to the same column", () => {
    expect(distinctWidths(frameOf(936), false)).toEqual(["standard", "wide"]);
  });

  it("offers no choice on a phone", () => {
    expect(distinctWidths(frameOf(375), false)).toEqual(["standard"]);
  });

  it("measures the paged layout by its own widths", () => {
    expect(distinctWidths(frameOf(1100), true)).toEqual(["standard", "wide", "extra-wide"]);
  });

  it("leaves nothing behind in the page", () => {
    const frame = frameOf(1600);
    distinctWidths(frame, false);
    expect(frame.children).toHaveLength(0);
  });
});
