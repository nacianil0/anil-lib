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

  it("hang from where the code begins, past the number of a numbered listing", async () => {
    const page = await rendered(["```", "1  fib(n)", "10     return F(n)", "3 dosya", "```"].join("\n"));
    const lines = [...page.querySelectorAll<HTMLElement>(".code-line")];
    expect(lines.map((line) => line.style.getPropertyValue("--indent"))).toEqual(["3ch", "7ch", ""]);
  });

  it("send what follows a gap below as one piece, a note or a column", async () => {
    const listing = [
      "4      if i < 2 then return i     # taban durum",
      "rota   staging=true               production=false  ",
      "tek boşluk # bir cümle",
    ];
    const page = await rendered(["```", ...listing, "```"].join("\n"));
    const cells = [...page.querySelectorAll(".code-line")].map((line) =>
      [...line.querySelectorAll(".code-cell")].map((cell) => cell.textContent),
    );
    expect(cells).toEqual([["# taban durum"], ["staging=true", "production=false"], []]);
    expect(page.querySelector("pre")!.textContent).toBe(`${listing.join("\n")}\n`);
  });

  it("stay whole where the lines only mean something under each other", async () => {
    const fraction = ["süre        komut      süre", "----  =  ------- × --------", "iş         iş       komut"];
    const twoAtOnce = [
      "uretici:                   tuketici:",
      "  kilitle(mutex);            kilitle(mutex);",
      "      bekle(bos);                bekle(dolu);",
      "  birak(mutex);              birak(mutex);",
    ];
    const table = ["a     1   x", "bcd   2   y", "e     3   z", "f     4   t"];
    const notes = ["  a := 1      # bir", "b := 2   # iki", "c   # üç", "    d := 4  # dört"];
    const kept = async (lines: string[]) =>
      (await rendered(["```", ...lines, "```"].join("\n")))
        .querySelector("pre")!
        .classList.contains("code-drawing");
    expect(await kept(fraction)).toBe(true);
    expect(await kept(twoAtOnce)).toBe(true);
    expect(await kept(table)).toBe(false);
    expect(await kept(notes)).toBe(false);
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
