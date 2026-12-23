import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import type { ReactElement } from "react";
import { renderMarkdown } from "./render-markdown";

const html = async (markdown: string) =>
  renderToStaticMarkup((await renderMarkdown(markdown)) as ReactElement);

const ENGLISH = "- Vaswani, A. ve ark. (2017). *Attention Is All You Need*. [Bağlantı](https://a.example/1)";
const TURKISH = "- Bölüm (2026). *Yüksek Lisans Programı*. [Bağlantı](https://a.example/2)";

describe("the bibliography", () => {
  it("names each link after the work it leads to, and has an English title read as English", async () => {
    const page = await html(`## Kaynakça\n\n${ENGLISH}\n${TURKISH}\n`);
    expect(page).toContain('aria-label="Bağlantı: Attention Is All You Need"');
    expect(page).toContain('<em lang="en">Attention Is All You Need</em>');
    expect(page).toContain('aria-label="Bağlantı: Yüksek Lisans Programı"');
    expect(page).toContain("<em>Yüksek Lisans Programı</em>");
  });

  it("leaves lists elsewhere in the text as they are", async () => {
    const page = await html(`## Örnekler\n\n${ENGLISH}\n`);
    expect(page).not.toContain("aria-label");
    expect(page).not.toContain('lang="en"');
  });
});
