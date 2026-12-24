import { describe, expect, it } from "vitest";
import {
  DARBOGAZ_SUBTITLE,
  DARBOGAZ_TITLE,
  loadDarbogazCatalog,
  loadDarbogazRoadmap,
} from "./series-darbogaz";

/**
 * docs/seri-darbogaz/SOZLESME.md §1: the plan is exactly this long, and the last article is the
 * exam. A change is the reader's decision, not a content edit.
 */
const PLAN_SIZE = 30;

describe("Darboğaz roadmap", () => {
  const roadmap = loadDarbogazRoadmap();
  const flat = roadmap.phases.flatMap((phase) => phase.articles);

  it("loads against the catalog and holds the whole plan", () => {
    expect(flat).toHaveLength(PLAN_SIZE);
    expect(flat.map((article) => article.order)).toEqual(flat.map((_, index) => index + 1));
  });

  it("carries the same series title and subtitle as the code constants", () => {
    // The landing page reads the roadmap; the home page, chapters and stats read the constants.
    expect(roadmap.seriesTitle).toBe(DARBOGAZ_TITLE);
    expect(roadmap.seriesSubtitle).toBe(DARBOGAZ_SUBTITLE);
  });

  it("publishes in reading order: no planned article comes before a published one", () => {
    const statuses = flat.map((article) => article.status);
    const firstPlanned = statuses.indexOf("planlandi");
    if (firstPlanned !== -1) {
      expect(statuses.lastIndexOf("yayinda")).toBeLessThan(firstPlanned);
    }
  });

  it("matches every catalog article by order, title and slug", () => {
    for (const article of loadDarbogazCatalog().articles) {
      const entry = flat.find((item) => item.order === article.readingOrder);
      expect(entry, article.slug).toMatchObject({
        status: "yayinda",
        title: article.title,
        slug: article.slug,
      });
    }
  });

  it("gives every article a distinct title", () => {
    const titles = flat.map((article) => article.title);
    expect(new Set(titles).size).toBe(titles.length);
  });
});
