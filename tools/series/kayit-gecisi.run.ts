import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { renderToStaticMarkup } from "react-dom/server";
import { it } from "vitest";
import { renderMarkdown } from "@/lib/content/render-markdown";
import { replay, sampleRecords, type Outcome } from "@/test/record-replay";

/** `kayit-gecisi.cjs` hazırlar: hangi yazı, eski ve yeni kök, sonucun yazılacağı dosya. */
type Job = {
  oldRoot: string;
  newRoot: string;
  size: "sample" | "all";
  result: string;
  articles: Array<{ order: number; slug: string; path: string; assets: string }>;
};

async function page(root: string, article: Job["articles"][number]): Promise<HTMLElement> {
  const { content } = matter(readFileSync(path.join(root, article.path), "utf8"));
  const container = document.createElement("div");
  container.innerHTML = renderToStaticMarkup(
    await renderMarkdown(content, path.join(root, article.assets)),
  );
  document.body.replaceChildren(container);
  return container;
}

it("kayıtları yeni metinde arar", { timeout: 600_000 }, async () => {
  const job = JSON.parse(readFileSync(process.env.KAYIT_IS!, "utf8")) as Job;
  const results: Array<{ order: number; slug: string; outcomes: Outcome[]; lost: string[] }> = [];
  for (const article of job.articles) {
    const old = await page(job.oldRoot, article);
    const records = sampleRecords(old, job.size);
    const headings = Array.from(old.querySelectorAll("h2[id], h3[id]"), ({ id }) => id);
    const now = await page(job.newRoot, article);
    const kept = new Set(Array.from(now.querySelectorAll("h2[id], h3[id]"), ({ id }) => id));
    results.push({
      order: article.order,
      slug: article.slug,
      outcomes: records.map((record) => replay(now, record)),
      lost: headings.filter((id) => !kept.has(id)),
    });
  }
  writeFileSync(job.result, JSON.stringify(results), "utf8");
});
