import { describe, expect, it } from "vitest";
import { seriesView } from "./series-view";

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
