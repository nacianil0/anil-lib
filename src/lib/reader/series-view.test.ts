import { describe, expect, it } from "vitest";
import type { ArticleDescriptor } from "@/lib/content/types";
import type { ArticleProgress } from "@/lib/progress/schema";
import { readSeries, seriesView } from "./series-view";

const CHAPTERS = [
  { articleId: "a1", hasOzet: true },
  { articleId: "a2", hasOzet: true },
  { articleId: "a3" },
];
const never = () => "";
const readAt = (times: Record<string, string>) => (unitId: string) => times[unitId] ?? "";

describe("the view a page about a series counts in and links to", () => {
  it("is the full text for a reader who has chosen nothing and read nothing", () => {
    expect(seriesView(CHAPTERS, undefined, never)).toBe("tam");
  });

  it("is what the reader chose in this browser, whatever they read last", () => {
    const lastReadAt = readAt({ a1: "2026-12-02", "a2~ozet": "2026-12-01" });
    expect(seriesView(CHAPTERS, "ozet", lastReadAt)).toBe("ozet");
    expect(seriesView(CHAPTERS, "tam", readAt({ "a2~ozet": "2026-12-01" }))).toBe("tam");
  });

  it("follows the last text read when the choice was made on another device", () => {
    expect(
      seriesView(CHAPTERS, undefined, readAt({ a1: "2026-12-01", "a2~ozet": "2026-12-02" })),
    ).toBe("ozet");
    expect(
      seriesView(CHAPTERS, undefined, readAt({ a3: "2026-12-03", "a2~ozet": "2026-12-02" })),
    ).toBe("tam");
  });

  it("is the full text in a series that has no summaries", () => {
    expect(seriesView([{ articleId: "a3" }], "ozet", never)).toBe("tam");
  });
});

describe("how far a reader is in a series", () => {
  const article = (readingOrder: number, hasOzet: boolean): ArticleDescriptor => ({
    articleId: `a${readingOrder}`,
    slug: `bolum-${readingOrder}`,
    title: `Bölüm ${readingOrder}`,
    category: "foundations",
    level: "beginner",
    readingOrder,
    classificationBatch: 0,
    hasOzet,
  });
  const some = [article(1, false), article(2, true), article(3, false)];
  const every = [article(1, true), article(2, true), article(3, true)];
  /** Unit ids with the ratio they were left at; 1 is finished. */
  const read = (
    articles: ArticleDescriptor[],
    view: "tam" | "ozet",
    ratios: Record<string, number>,
  ) => {
    const entryOf = (unitId: string): ArticleProgress => ({
      headingId: null,
      scrollRatio: ratios[unitId] ?? 0,
      completed: ratios[unitId] === 1,
      lastReadAt: unitId in ratios ? "2026-12-01" : "",
    });
    return readSeries(articles, "/guvenlik", view, {
      entryOf,
      statusOf: (unitId) =>
        entryOf(unitId).completed
          ? "completed"
          : entryOf(unitId).scrollRatio > 0
            ? "in-progress"
            : "unread",
    });
  };

  it("stays finished in either view when only some chapters have a summary", () => {
    for (const view of ["tam", "ozet"] as const) {
      const inFull = read(some, view, { a1: 1, a2: 1, a3: 1 });
      expect(inFull).toMatchObject({ completed: 3, inProgress: 0, step: null, countsOzet: false });
      const withOzet = read(some, view, { a1: 1, "a2~ozet": 1, a3: 1 });
      expect(withOzet).toMatchObject({ completed: 3, step: null });
      expect([inFull.completedElsewhere, withOzet.completedElsewhere]).toEqual([0, 0]);
    }
  });

  it("goes on past a chapter finished in full, though its summary lies half read", () => {
    const reading = read(some, "ozet", { a1: 1, a2: 1, "a2~ozet": 0.4 });
    expect(reading.statusOf("a2")).toBe("completed");
    expect(reading.inProgress).toBe(0);
    expect(reading.step).toMatchObject({ kind: "next", article: { articleId: "a3" } });
  });

  it("keeps the two apart when every chapter has a summary", () => {
    const reading = read(every, "ozet", { a1: 1, a2: 1, "a1~ozet": 1 });
    expect(reading).toMatchObject({ completed: 1, completedElsewhere: 2, countsOzet: true });
    expect(reading.step).toMatchObject({ article: { articleId: "a2" } });
    expect(read(every, "tam", { "a1~ozet": 1 }).completed).toBe(0);
  });
});
