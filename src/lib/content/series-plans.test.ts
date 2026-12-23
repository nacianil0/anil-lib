import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { validateSeriesRoadmap } from "./series-roadmap";

/**
 * Three series are planned before their first article: thirty chapters each, in an order and
 * under titles the site's owner approved (docs/seri-<ad>/YOL-HARITASI.md). A plan file that
 * loses a chapter or drifts from its document would only show up when somebody starts writing.
 */
const PLANS = [
  { dir: "series-darbogaz", docs: "seri-darbogaz", phases: 7 },
  { dir: "series-degismez", docs: "seri-degismez", phases: 7 },
  { dir: "series-kanit", docs: "seri-kanit", phases: 6 },
] as const;

const read = (...parts: string[]) => readFileSync(path.join(process.cwd(), ...parts), "utf8");

describe.each(PLANS)("$dir plan", ({ dir, docs, phases }) => {
  const roadmap = validateSeriesRoadmap(JSON.parse(read("content", dir, "roadmap.json")), dir);
  const flat = roadmap.phases.flatMap((phase) => phase.articles);

  it("has exactly thirty chapters in its phases, numbered in reading order", () => {
    expect(roadmap.phases).toHaveLength(phases);
    expect(flat.map((article) => article.order)).toEqual(
      Array.from({ length: 30 }, (_, index) => index + 1),
    );
  });

  it("gives every chapter the title its document gives it", () => {
    const document = read("docs", docs, "YOL-HARITASI.md");
    const missing = flat.filter((article) => !document.includes(article.title));
    expect(missing.map((article) => `${article.order}. ${article.title}`)).toEqual([]);
    expect(new Set(flat.map((article) => article.title)).size).toBe(30);
  });
});
