import { readFileSync } from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { describe, expect, it } from "vitest";
import { frontmatterSchema } from "./schema";
import { validateSeriesRoadmap } from "./series-roadmap";

/**
 * The fork guide's starter files (docs/templates/series/) must stay valid against the real
 * schemas, or a new series would start from a broken example.
 */
const TEMPLATES = path.join(process.cwd(), "docs", "templates", "series");

describe("series templates", () => {
  it("ship a roadmap the roadmap validator accepts", () => {
    const roadmap = validateSeriesRoadmap(
      JSON.parse(readFileSync(path.join(TEMPLATES, "roadmap.json"), "utf8")),
      "template",
    );
    expect(roadmap.phases[0].articles.every((article) => article.status === "planlandi")).toBe(true);
  });

  it("ship an article whose frontmatter the schema accepts once a real category is set", () => {
    const { data, content } = matter(readFileSync(path.join(TEMPLATES, "article.md"), "utf8"));
    const parsed = frontmatterSchema.safeParse({ ...data, category: "foundations" });
    expect(parsed.success, parsed.success ? "" : parsed.error.message).toBe(true);
    expect(content).toContain("## Kaynakça");
  });

  it("ship a teaching summary for that article, still waiting for its first approval", () => {
    const article = matter(readFileSync(path.join(TEMPLATES, "article.md"), "utf8")).data;
    const ozet = matter(readFileSync(path.join(TEMPLATES, "ozet.md"), "utf8"));
    expect(ozet.data.article_id).toBe(article.article_id);
    expect(ozet.data.slug).toBe(article.slug);
    expect(ozet.data.source_hash).toBe(`sha256:${"0".repeat(64)}`);
    expect(ozet.content).not.toMatch(/^#|!\[/m);
  });

  it("send every series to the one shared standard instead of copying it", () => {
    for (const file of ["SOZLESME.md", "TRIGGER.md", "HANDOFF.md"]) {
      expect(readFileSync(path.join(TEMPLATES, file), "utf8")).toContain("seri-ortak/STANDART.md");
    }
    for (const series of ["seri", "seri-boun", "seri-guvenlik", "seri-darbogaz"]) {
      for (const file of ["SOZLESME.md", "TRIGGER.md", "HANDOFF.md"]) {
        const text = readFileSync(path.join(process.cwd(), "docs", series, file), "utf8");
        expect(text, `docs/${series}/${file}`).toContain("seri-ortak/STANDART.md");
      }
    }
  });
});
