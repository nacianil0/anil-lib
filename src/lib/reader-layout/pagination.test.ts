import { describe, expect, it } from "vitest";
import {
  clampPage,
  commandedPageHolds,
  PAGE_COMMAND_GRACE_MS,
  PAGE_COMMAND_MAX_MS,
  pageForLogicalOffset,
  pageForRatio,
  pageMetrics,
  ratioForPage,
  SCROLL_IDLE_MS,
  scrollLeftForPage,
} from "./pagination";

describe("reader pagination", () => {
  it("derives spread count and current spread from horizontal geometry", () => {
    const metrics = pageMetrics(3248, 800, 816, 16);
    expect(metrics).toEqual({
      pageCount: 4,
      pageIndex: 1,
      pageStep: 816,
      maxScrollLeft: 2448,
    });
  });

  it("handles empty and zero-width geometry", () => {
    expect(pageMetrics(0, 0, 0, 24)).toEqual({
      pageCount: 1,
      pageIndex: 0,
      pageStep: 24,
      maxScrollLeft: 0,
    });
  });

  it("clamps pages and converts stable ratios", () => {
    expect(clampPage(8, 3)).toBe(2);
    expect(ratioForPage(0, 4)).toBe(0.25);
    expect(ratioForPage(3, 4)).toBe(1);
    expect(pageForRatio(0.5, 4)).toBe(1);
    expect(pageForRatio(1, 4)).toBe(3);
  });

  it("lands on the last page when the columns end part-way through it", () => {
    // Two 936px columns with a 51.2px gutter over 8340px of text: nine pages, but
    // the container itself only scrolls to 7404. Asking for the ninth page's
    // grid position would overshoot that, and the reader would be left reported
    // on the eighth page with nowhere further to go.
    const atEnd = pageMetrics(8340, 936, 7404, 51.2);
    expect(atEnd.pageCount).toBe(9);
    expect(atEnd.maxScrollLeft).toBe(7404);
    expect(atEnd.pageIndex).toBe(8);
    expect(scrollLeftForPage(8, atEnd)).toBe(7404);

    const midway = pageMetrics(8340, 936, 1974.4, 51.2);
    expect(midway.pageIndex).toBe(2);
  });

  // The browser rounds the container's widths to whole pixels and leaves the gap between the
  // columns as it is, so pages that are exactly full measure a hair more than their number.
  it.each([
    ["1366 by 768, a summary of two pages", 2099, 1022, 54.64, 2],
    ["1440 by 900, a chapter of eleven", 12632, 1096, 57.6, 11],
    ["1440 by 900, a chapter of fourteen", 16093, 1096, 57.6, 14],
  ])("counts no page beyond the last full one (%s)", (_, scrollWidth, width, gap, pages) => {
    const first = pageMetrics(scrollWidth, width, 0, gap);
    expect(first).toMatchObject({ pageCount: pages, pageIndex: 0 });
    const last = pageMetrics(scrollWidth, width, first.maxScrollLeft, gap);
    expect(last.pageIndex).toBe(pages - 1);
    // Back from the last page is another place in the text, not the same one again.
    expect(scrollLeftForPage(pages - 2, last)).toBeLessThan(last.maxScrollLeft - width / 2);
  });

  it("still counts a last page that fills only one of its two columns", () => {
    const column = (1022 - 54.64) / 2;
    const { pageCount } = pageMetrics(Math.round(2 * 1076.64 + column), 1022, 0, 54.64);
    expect(pageCount).toBe(3);
  });

  it("puts a block at the top of a page on that page, though it measures a hair before it", () => {
    const metrics = pageMetrics(12632, 1096, 0, 57.6);
    expect(pageForLogicalOffset(1153.59375, metrics)).toBe(1);
    expect(pageForLogicalOffset(1153.6 + 576.8, metrics)).toBe(1);
  });

  // A mark can be one short word at the end of a line in the right column.
  it.each([
    ["1366 by 768", 18248, 1022, 54.64, 1.931],
    ["1440 by 900", 14939, 1096, 57.6, 1.912],
  ])("keeps a word at the right edge of a page on that page (%s)", (_, all, width, gap, at) => {
    const metrics = pageMetrics(all, width, 0, gap);
    expect(pageForLogicalOffset(at * metrics.pageStep, metrics)).toBe(1);
  });

  it("maps pages and logical offsets to scroll positions", () => {
    const metrics = pageMetrics(3248, 800, 0, 16);
    expect(scrollLeftForPage(2, metrics)).toBe(1632);
    expect(scrollLeftForPage(99, metrics)).toBe(2448);
    expect(pageForLogicalOffset(1700, metrics)).toBe(2);
  });
});

describe("commanded page", () => {
  const pastGrace = PAGE_COMMAND_GRACE_MS + 400;

  it("holds while the scroll is still pages short of it, however long that takes", () => {
    // The offset the e2e run caught the race at: the last of nine pages commanded and
    // the smooth scroll still at 5754px on a 987px page step, past the old 600 ms
    // window. Read at face value that is the seventh page, and a forward flick from
    // there went back to the eighth.
    const lagging = pageMetrics(8340, 936, 5754, 51);
    expect(lagging.pageCount).toBe(9);
    expect(lagging.pageIndex).toBe(6);
    const landed = Math.abs(5754 - scrollLeftForPage(8, lagging)) <= 1;
    expect(landed).toBe(false);
    expect(commandedPageHolds({ landed, age: 1000, stillFor: 0 })).toBe(true);
    expect(commandedPageHolds({ landed, age: 3000, stillFor: SCROLL_IDLE_MS - 1 })).toBe(true);
  });

  it("holds before the scroll has started moving", () => {
    expect(commandedPageHolds({ landed: false, age: 0, stillFor: 0 })).toBe(true);
    expect(
      commandedPageHolds({ landed: false, age: PAGE_COMMAND_GRACE_MS - 1, stillFor: 500 }),
    ).toBe(true);
  });

  it("lets go once the scroll lands on its page", () => {
    expect(commandedPageHolds({ landed: true, age: 0, stillFor: 0 })).toBe(false);
  });

  it("lets go once rendered frames show the scroll stopped short of it", () => {
    expect(commandedPageHolds({ landed: false, age: pastGrace, stillFor: SCROLL_IDLE_MS })).toBe(
      false,
    );
  });

  it("never holds past the ceiling", () => {
    expect(commandedPageHolds({ landed: false, age: PAGE_COMMAND_MAX_MS, stillFor: 0 })).toBe(
      false,
    );
  });
});
