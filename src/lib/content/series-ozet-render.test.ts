// @vitest-environment node
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { catalogSchema, frontmatterSchema } from "./schema";
import { createSeriesContent } from "./series-content";

/**
 * Özetin okura ulaşan yolu: yazıyla aynı istekte, aynı erişim denetiminden sonra okunur. Okunamayan
 * bir özet yazıyı düşürmez; tam metin açılır ve hata kayda düşer.
 */
const HASH = `sha256:${"0".repeat(64)}`;
const ID = "article_00000000-0000-4000-8000-000000000001";
const BODY = "Tam metnin ilk paragrafı.\n\n## Bir bölüm\n\nTam metnin ikinci paragrafı.\n";

let root: string;
let errors: ReturnType<typeof vi.spyOn>;
let warnings: ReturnType<typeof vi.spyOn>;

function write(relPath: string, text: string) {
  const file = path.join(root, relPath);
  mkdirSync(path.dirname(file), { recursive: true });
  writeFileSync(file, text, "utf8");
}

const ozetFile = (body: string, head = `article_id: ${ID}\nslug: deneme-yazisi`) =>
  `---\n${head}\nsource_hash: ${HASH}\napproved_at: 2026-12-23\nexplains: []\nrelies_on: []\n---\n\n${body}\n`;

beforeEach(() => {
  root = mkdtempSync(path.join(os.tmpdir(), "ozet-"));
  vi.spyOn(process, "cwd").mockReturnValue(root);
  errors = vi.spyOn(console, "error").mockImplementation(() => {});
  warnings = vi.spyOn(console, "warn").mockImplementation(() => {});
  write(
    "content/deneme/catalog.json",
    JSON.stringify({
      schemaVersion: 2,
      classificationVersion: 1,
      generatedAt: "2026-12-23T00:00:00.000Z",
      articles: [
        {
          articleId: ID,
          title: "Deneme yazısı",
          slug: "deneme-yazisi",
          path: "content/deneme/articles/foundations/deneme-yazisi.md",
          category: "foundations",
          level: "beginner",
          readingOrder: 1,
          summary: "Kısa tanıtım.",
          tags: ["deneme"],
          relatedArticleIds: [],
          contentHash: HASH,
          classificationBatch: 0,
        },
      ],
    }),
  );
  write(
    "content/deneme/articles/foundations/deneme-yazisi.md",
    `---\narticle_id: ${ID}\ntitle: "Deneme yazısı"\nslug: deneme-yazisi\ncategory: foundations\nlevel: beginner\nreading_order: 1\nsummary: "Kısa tanıtım."\ntags: ["deneme"]\nrelated_articles: []\ncontent_hash: ${HASH}\nclassification_version: 1\nclassification_batch: 0\n---\n\n${BODY}`,
  );
});

afterEach(() => {
  vi.restoreAllMocks();
  rmSync(root, { recursive: true, force: true });
});

function series() {
  return createSeriesContent({
    label: "deneme",
    dirName: "deneme",
    basePath: "/deneme",
    title: "Deneme",
    subtitle: "",
    catalogSchema,
    frontmatterSchema,
  });
}

const load = () => series().renderArticleBySlug("deneme-yazisi");

async function loadOzet() {
  const { ozet } = (await load())!;
  if (typeof ozet === "string") throw new Error(`özet yok: ${ozet}`);
  return ozet;
}

const BROKEN = [
  ["başka bir yazıya aitse", ozetFile("Metin.", "article_id: article_baska\nslug: baska")],
  ["üst verisi bozuksa", '---\narticle_id: "kapanmayan\n---\n\nMetin.\n'],
  ["boşsa", ozetFile("")],
] as const;

describe("öğretici özetin yüklenmesi", () => {
  it("özeti yazının yanında, kendi okuma süresiyle verir", async () => {
    write("content/deneme/ozetler/deneme-yazisi.md", ozetFile("Özetin **tek** paragrafı."));
    const ozet = await loadOzet();
    expect(renderToStaticMarkup(ozet.content)).toBe(
      "<p>Özetin <strong>tek</strong> paragrafı.</p>",
    );
    expect(ozet.wordCount).toBe(3);
    expect(ozet.readingMinutes).toBe(1);
    expect(renderToStaticMarkup((await load())!.content)).toContain('<h2 id="bir-bölüm">');
    expect(errors).not.toHaveBeenCalled();
  });

  it("özeti henüz yazılmamış yazıyı hata saymaz, bir kez not düşer", async () => {
    const deneme = series();
    expect((await deneme.renderArticleBySlug("deneme-yazisi"))!.ozet).toBe("none");
    expect((await deneme.renderArticleBySlug("deneme-yazisi"))!.ozet).toBe("none");
    expect(errors).not.toHaveBeenCalled();
    expect(warnings).toHaveBeenCalledTimes(1);
    expect(String(warnings.mock.calls[0]![0])).toContain("deneme-yazisi");
  });

  it.each(BROKEN)("özetin %s tam metni yine açar ve hatayı kayda düşürür", async (_durum, file) => {
    write("content/deneme/ozetler/deneme-yazisi.md", file);
    const rendered = await load();
    expect(rendered!.ozet).toBe("failed");
    expect(renderToStaticMarkup(rendered!.content)).toContain("Tam metnin ilk paragrafı.");
    expect(errors).toHaveBeenCalledTimes(1);
    expect(String(errors.mock.calls[0]![0])).toContain("deneme-yazisi");
  });
});

describe("okuma listesi", () => {
  it("özeti olan yazıyı bilir, olmayanı işaretlemez", () => {
    expect(series().getDescriptors()[0]).not.toHaveProperty("hasOzet");
    write("content/deneme/ozetler/deneme-yazisi.md", ozetFile("Kısa anlatım."));
    expect(series().getDescriptors()[0]).toMatchObject({ slug: "deneme-yazisi", hasOzet: true });
  });

  it.each(BROKEN)(
    "özetin %s yazıyı özetli saymaz, hatayı bir kez kayda düşürür",
    async (_durum, file) => {
      write("content/deneme/ozetler/deneme-yazisi.md", file);
      const deneme = series();
      expect(deneme.getDescriptors()[0]).not.toHaveProperty("hasOzet");
      expect(deneme.getDescriptors()[0]).not.toHaveProperty("hasOzet");
      expect(errors).toHaveBeenCalledTimes(1);
      expect(String(errors.mock.calls[0]![0])).toContain("deneme-yazisi");
      // Okuyucu aynı dosyada aynı nedenle tam metni açar.
      expect((await deneme.renderArticleBySlug("deneme-yazisi"))!.ozet).toBe("failed");
      expect(String(errors.mock.calls[1]![1])).toBe(String(errors.mock.calls[0]![1]));
    },
  );

  it("özetleri her istekte yeniden okumaz", () => {
    write("content/deneme/ozetler/deneme-yazisi.md", ozetFile("Kısa anlatım."));
    const deneme = series();
    deneme.getDescriptors();
    rmSync(path.join(root, "content/deneme/ozetler"), { recursive: true });
    expect(deneme.getDescriptors()[0]).toMatchObject({ hasOzet: true });
  });
});
