import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import type { ReactNode } from "react";
import matter from "gray-matter";
import type { z } from "zod";

import { formatZodError, type Catalog, type CatalogArticle, type Frontmatter } from "./schema";
import {
  assertContiguousReadingOrder,
  assertUnique,
  assertValidClassificationBatches,
  revisionOf,
  toDescriptor,
} from "./catalog";
import { assertCatalogMatch } from "./articles";
import { countWords, estimateReadingMinutes } from "./reading-time";
import { renderMarkdown } from "./render-markdown";
import type { AdjacentArticle, ArticleDescriptor, CurrentArticle } from "./types";

/**
 * Bir serinin içerik sözleşmesi. Ana kütüphaneyle aynı şemayı ve invariantları
 * kullanır; seriler yalnızca kök dizin, rota tabanı ve kontrollü kategori
 * sözlüğüyle ayrışır. AI serisi `series.ts`, BOUN serisi `series-boun.ts`
 * içinde bu fabrikayı örnekler.
 */
export type SeriesConfig = {
  /** Hata mesajlarındaki köşeli parantez etiketi, ör. "series". */
  label: string;
  /** content/ altındaki seri klasörü, ör. "series-boun". */
  dirName: string;
  /** Rota tabanı, ör. "/boun". */
  basePath: string;
  title: string;
  subtitle: string;
  catalogSchema: z.ZodType<Catalog, z.ZodTypeDef, unknown>;
  frontmatterSchema: z.ZodType<Frontmatter, z.ZodTypeDef, unknown>;
};

/**
 * Okuma listesinin başındaki iki satır. Liste dar: serinin bütün başlığı tek satıra sığmaz,
 * ama iki noktadan önceki adı da sonraki konusu da birer satıra sığar.
 */
export function listNames(title: string): { listTitle: string; listSubtitle: string } {
  const [listTitle, ...subject] = title.split(": ");
  return { listTitle, listSubtitle: subject.join(": ") };
}

/** Yazının öğretici özeti: tam metin olmadan okunabilen ikinci görünüm. */
export type RenderedOzet = {
  content: ReactNode;
  wordCount: number;
  readingMinutes: number;
};

/** "none": bu yazının özeti henüz yok. "failed": var, ama okunamadı. İkisinde de tam metin açılır. */
export type SeriesOzet = RenderedOzet | "none" | "failed";

export type RenderedSeriesArticle = {
  meta: CurrentArticle;
  content: ReactNode;
  ozet: SeriesOzet;
};

export type SeriesContent = {
  readonly basePath: string;
  readonly title: string;
  readonly subtitle: string;
  readonly catalogPath: string;
  resolveArticlePath(relPath: string): string;
  resolveAssetsDir(slug: string): string;
  validateCatalog(input: unknown): Catalog;
  loadCatalog(): Catalog;
  getOrderedArticles(): CatalogArticle[];
  getDescriptors(): ArticleDescriptor[];
  getArticleBySlug(slug: string): CatalogArticle | null;
  getAdjacent(slug: string): { prev: AdjacentArticle; next: AdjacentArticle };
  renderArticleBySlug(slug: string): Promise<RenderedSeriesArticle | null>;
};

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function createSeriesContent(config: SeriesConfig): SeriesContent {
  const seriesDir = path.join(process.cwd(), "content", config.dirName);
  const articlesDir = path.join(seriesDir, "articles");
  const assetsDir = path.join(seriesDir, "assets");
  const ozetDir = path.join(seriesDir, "ozetler");
  const catalogPath = path.join(seriesDir, "catalog.json");
  const articlesPrefix = `content/${config.dirName}/articles/`;
  const tag = `[${config.label}]`;

  let cached: Catalog | null = null;
  let withOzet: Set<string> | null = null;
  const notedMissing = new Set<string>();

  /** Resolve a catalog `path` to a safe absolute path inside the series articles dir. */
  function resolveArticlePath(relPath: string): string {
    if (!relPath.startsWith(articlesPrefix)) {
      throw new Error(`${tag} Güvensiz makale yolu (${articlesPrefix} dışında): ${relPath}`);
    }
    const absolute = path.resolve(process.cwd(), relPath);
    const relativeToArticles = path.relative(articlesDir, absolute);
    if (
      relativeToArticles.startsWith("..") ||
      path.isAbsolute(relativeToArticles) ||
      relativeToArticles.includes(`..${path.sep}`)
    ) {
      throw new Error(`${tag} Makale yolu seri klasörünün dışına çıkıyor: ${relPath}`);
    }
    return absolute;
  }

  /** Diyagram klasörü: content/<seri>/assets/<slug>/ */
  function resolveAssetsDir(slug: string): string {
    if (!SLUG_PATTERN.test(slug)) {
      throw new Error(`${tag} Geçersiz slug: ${slug}`);
    }
    return path.join(assetsDir, slug);
  }

  /** Validate raw JSON against the series catalog schema plus shared invariants. */
  function validateCatalog(input: unknown): Catalog {
    const result = config.catalogSchema.safeParse(input);
    if (!result.success) {
      throw new Error(
        `${tag} ${config.dirName}/catalog.json şeması geçersiz:\n${formatZodError(result.error)}`,
      );
    }
    const catalog = result.data;

    assertUnique(
      catalog.articles.map((a) => a.articleId),
      "articleId",
    );
    assertUnique(
      catalog.articles.map((a) => a.slug),
      "slug",
    );
    assertUnique(
      catalog.articles.map((a) => a.path),
      "path",
    );
    assertUnique(
      catalog.articles.map((a) => a.readingOrder),
      "readingOrder",
    );
    assertContiguousReadingOrder(catalog.articles.map((a) => a.readingOrder));
    assertValidClassificationBatches(catalog.articles);

    for (const article of catalog.articles) {
      resolveArticlePath(article.path);
    }

    const ids = new Set(catalog.articles.map((a) => a.articleId));
    for (const article of catalog.articles) {
      for (const relatedId of article.relatedArticleIds) {
        if (!ids.has(relatedId)) {
          throw new Error(`${tag} ${article.slug}: relatedArticleId katalogda yok: ${relatedId}`);
        }
      }
    }

    return catalog;
  }

  function loadCatalog(): Catalog {
    if (cached) return cached;

    let raw: string;
    try {
      raw = readFileSync(catalogPath, "utf8");
    } catch {
      throw new Error(`${tag} ${catalogPath} okunamadı.`);
    }

    let json: unknown;
    try {
      json = JSON.parse(raw);
    } catch (error) {
      throw new Error(
        `${tag} ${config.dirName}/catalog.json parse edilemedi: ${(error as Error).message}`,
      );
    }

    cached = validateCatalog(json);
    return cached;
  }

  function getOrderedArticles(): CatalogArticle[] {
    return [...loadCatalog().articles].sort((a, b) => a.readingOrder - b.readingOrder);
  }

  /**
   * The body of a chapter's summary, or null when it has none yet. Throws for a file that
   * cannot be shown as this chapter's summary.
   */
  function readOzet(article: CatalogArticle): string | null {
    const file = path.join(ozetDir, `${article.slug}.md`);
    if (!existsSync(file)) return null;
    // Passing options keeps gray-matter from caching: its cache returns a file it could not
    // parse as one without front matter, which would hide the real error the second time.
    const { content: body, data } = matter(readFileSync(file, "utf8"), {});
    if (data.article_id !== article.articleId || data.slug !== article.slug) {
      throw new Error(`özet başka bir yazıya ait: ${String(data.slug)}`);
    }
    if (!body.trim()) throw new Error("özet boş");
    return body;
  }

  function logBrokenOzet(article: CatalogArticle, error: unknown) {
    console.error(`${tag} Özet açılamadı (${article.slug}):`, error);
  }

  /** The chapters whose summary can be opened; read once, like the catalog. */
  function slugsWithOzet(): Set<string> {
    withOzet ??= new Set(
      getOrderedArticles()
        .filter((article) => {
          try {
            return readOzet(article) !== null;
          } catch (error) {
            logBrokenOzet(article, error);
            return false;
          }
        })
        .map((article) => article.slug),
    );
    return withOzet;
  }

  function getDescriptors(): ArticleDescriptor[] {
    const ozetler = slugsWithOzet();
    return getOrderedArticles().map((article) => ({
      ...toDescriptor(article),
      ...(ozetler.has(article.slug) ? { hasOzet: true } : {}),
    }));
  }

  function getArticleBySlug(slug: string): CatalogArticle | null {
    return getOrderedArticles().find((article) => article.slug === slug) ?? null;
  }

  function getAdjacent(slug: string): { prev: AdjacentArticle; next: AdjacentArticle } {
    const ordered = getOrderedArticles();
    const index = ordered.findIndex((article) => article.slug === slug);
    if (index === -1) return { prev: null, next: null };

    const toLink = (article: CatalogArticle | undefined): AdjacentArticle =>
      article
        ? { slug: article.slug, title: article.title, readingOrder: article.readingOrder }
        : null;

    return {
      prev: toLink(ordered[index - 1]),
      next: toLink(ordered[index + 1]),
    };
  }

  /**
   * The chapter's teaching summary, from content/<seri>/ozetler/<slug>.md. A chapter is
   * never lost to its summary: whatever is wrong with the file is logged and the reader
   * gets the full text. Whether the summary still matches the text it was approved
   * against is a publishing check (tools/series/check-series-ozet.cjs), not one per request.
   */
  async function renderOzet(article: CatalogArticle): Promise<SeriesOzet> {
    try {
      const body = readOzet(article);
      if (body === null) {
        if (!notedMissing.has(article.slug)) {
          notedMissing.add(article.slug);
          console.warn(`${tag} Özet dosyası yok, tam metin açıldı: ${article.slug}`);
        }
        return "none";
      }
      return {
        content: await renderMarkdown(body),
        wordCount: countWords(body),
        readingMinutes: estimateReadingMinutes(body),
      };
    } catch (error) {
      logBrokenOzet(article, error);
      return "failed";
    }
  }

  /**
   * Load, validate, and render a series article for a given slug.
   * Returns null for an unknown slug so the route can call notFound().
   */
  async function renderArticleBySlug(slug: string): Promise<RenderedSeriesArticle | null> {
    const article = getArticleBySlug(slug);
    if (!article) return null;

    const absolutePath = resolveArticlePath(article.path);
    let file: string;
    try {
      file = readFileSync(absolutePath, "utf8");
    } catch {
      throw new Error(`${tag} Makale dosyası okunamadı: ${article.path}`);
    }

    const { content: body, data } = matter(file);
    const parsedFrontmatter = config.frontmatterSchema.safeParse(data);
    if (!parsedFrontmatter.success) {
      throw new Error(
        `${tag} Frontmatter geçersiz (${article.path}):\n${formatZodError(parsedFrontmatter.error)}`,
      );
    }
    assertCatalogMatch(article, parsedFrontmatter.data, loadCatalog().classificationVersion);

    const content = await renderMarkdown(body, resolveAssetsDir(article.slug));

    const meta: CurrentArticle = {
      articleId: article.articleId,
      slug: article.slug,
      title: article.title,
      category: article.category,
      level: article.level,
      readingOrder: article.readingOrder,
      summary: article.summary,
      tags: article.tags,
      readingMinutes: estimateReadingMinutes(body),
      totalCount: loadCatalog().articles.length,
      classificationBatch: article.classificationBatch,
      ...revisionOf(article),
    };

    return { meta, content, ozet: await renderOzet(article) };
  }

  return {
    basePath: config.basePath,
    title: config.title,
    subtitle: config.subtitle,
    catalogPath,
    resolveArticlePath,
    resolveAssetsDir,
    validateCatalog,
    loadCatalog,
    getOrderedArticles,
    getDescriptors,
    getArticleBySlug,
    getAdjacent,
    renderArticleBySlug,
  };
}
