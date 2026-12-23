import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import type { ReactElement } from "react";
import { renderMarkdown } from "./render-markdown";

async function rendered(markdown: string) {
  const holder = document.createElement("div");
  holder.innerHTML = renderToStaticMarkup((await renderMarkdown(markdown)) as ReactElement);
  return holder;
}

const CODE = ["git switch -q main   # ana dal", "", "    echo tamam", "\tgit push"];

describe("the lines of a code block", () => {
  it("are elements of their own, each knowing how far it is indented", async () => {
    const page = await rendered(["```bash", ...CODE, "```"].join("\n"));
    const lines = [...page.querySelectorAll<HTMLElement>("pre > code.language-bash > .code-line")];
    expect(lines.map((line) => line.textContent)).toEqual(CODE.map((line) => `${line}\n`));
    expect(lines.map((line) => line.style.getPropertyValue("--indent"))).toEqual([
      "",
      "",
      "4ch",
      "8ch",
    ]);
  });

  it("read, copy and are measured as the text they were", async () => {
    const page = await rendered(["```", ...CODE, "```"].join("\n"));
    expect(page.querySelector("pre")!.textContent).toBe(`${CODE.join("\n")}\n`);
  });

  it("leave code inside a sentence alone", async () => {
    const page = await rendered("Önce `git fetch` yaz.");
    expect(page.querySelector(".code-line")).toBeNull();
    expect(page.querySelector("code")!.textContent).toBe("git fetch");
  });
});
