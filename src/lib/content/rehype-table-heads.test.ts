import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import type { ReactElement } from "react";
import { renderMarkdown } from "./render-markdown";

async function tableOf(...heads: string[]) {
  const row = (cells: string[]) => `| ${cells.join(" | ")} |`;
  const markdown = [row(heads), row(heads.map(() => "---")), row(heads.map(() => "1"))].join("\n");
  const holder = document.createElement("div");
  holder.innerHTML = renderToStaticMarkup((await renderMarkdown(markdown)) as ReactElement);
  return holder.querySelector("table")!;
}

describe("the headers of a table", () => {
  it("may take a second line where they are too long to stand side by side", async () => {
    const table = await tableOf(
      "Tohum",
      "bugünden sonra doğru fiil (kedi · köpek)",
      "dünden sonra doğru fiil (kedi · köpek)",
      "Derlem kaybındaki artış",
    );
    expect(table.classList.contains("long-heads")).toBe(true);
  });

  it("keep to one line where there is room, not counting the marks for a possible break", async () => {
    expect((await tableOf("Model", "Perplexity (düşük iyi)", "Puan")).className).toBe("");
    const marked = Array.from({ length: 5 }, () => "Destek&shy;len&shy;me&shy;yen");
    expect((await tableOf(...marked)).className).toBe("");
  });
});
