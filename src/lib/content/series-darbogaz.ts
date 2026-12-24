import path from "node:path";
import {
  darbogazCatalogSchema,
  darbogazFrontmatterSchema,
  type Catalog,
  type CatalogArticle,
} from "./schema";
import { createSeriesContent, type RenderedSeriesArticle } from "./series-content";
import { createRoadmapLoader, type SeriesRoadmap } from "./series-roadmap";
import type { AdjacentArticle, ArticleDescriptor } from "./types";

/**
 * "Darboğaz: Bir Sistemi Ne Yavaşlatır, Ne Hızlandırır?" serisinin içerik sözleşmesi. Öteki
 * serilerle aynı şemayı ve invariantları kullanır; kendi kök dizini, rota tabanı ve kontrollü
 * kategori sözlüğü vardır. Kurallar: docs/seri-darbogaz/SOZLESME.md. Başlık ve alt başlık
 * content/series-darbogaz/roadmap.json'daki seriesTitle/seriesSubtitle ile aynı tutulur
 * (series-darbogaz-roadmap.test.ts); rota ve okuma verisi kimliği ad değişse de sabit kalır.
 */
export const DARBOGAZ_BASE_PATH = "/darbogaz";
export const DARBOGAZ_TITLE = "Darboğaz: Bir Sistemi Ne Yavaşlatır, Ne Hızlandırır?";
export const DARBOGAZ_SUBTITLE =
  "Ölçmeden önce hesaplayan, hesabı ölçümle sınayan bir performans muhakemesi: verinin yeri, birlikte çalışma, yük, disk, mesafe ve yarının donanımı.";

const darbogaz = createSeriesContent({
  label: "darbogaz",
  dirName: "series-darbogaz",
  basePath: DARBOGAZ_BASE_PATH,
  title: DARBOGAZ_TITLE,
  subtitle: DARBOGAZ_SUBTITLE,
  catalogSchema: darbogazCatalogSchema,
  frontmatterSchema: darbogazFrontmatterSchema,
});

export type { RenderedSeriesArticle };

/** Resolve a catalog `path` to a safe absolute path inside content/series-darbogaz/articles. */
export function resolveDarbogazArticlePath(relPath: string): string {
  return darbogaz.resolveArticlePath(relPath);
}

/** Diyagram klasörü: content/series-darbogaz/assets/<slug>/ */
export function resolveDarbogazAssetsDir(slug: string): string {
  return darbogaz.resolveAssetsDir(slug);
}

/** Validate raw JSON against the Darboğaz catalog schema plus series invariants. */
export function validateDarbogazCatalog(input: unknown): Catalog {
  return darbogaz.validateCatalog(input);
}

export function loadDarbogazCatalog(): Catalog {
  return darbogaz.loadCatalog();
}

export function getDarbogazOrderedArticles(): CatalogArticle[] {
  return darbogaz.getOrderedArticles();
}

export function getDarbogazDescriptors(): ArticleDescriptor[] {
  return darbogaz.getDescriptors();
}

export function getDarbogazArticleBySlug(slug: string): CatalogArticle | null {
  return darbogaz.getArticleBySlug(slug);
}

export function getDarbogazAdjacent(slug: string): {
  prev: AdjacentArticle;
  next: AdjacentArticle;
} {
  return darbogaz.getAdjacent(slug);
}

/**
 * Load, validate, and render a Darboğaz article for a given slug.
 * Returns null for an unknown slug so the route can call notFound().
 */
export function renderDarbogazArticleBySlug(slug: string): Promise<RenderedSeriesArticle | null> {
  return darbogaz.renderArticleBySlug(slug);
}

const DARBOGAZ_ROADMAP_PATH = path.join(process.cwd(), "content", "series-darbogaz", "roadmap.json");

export const loadDarbogazRoadmap: () => SeriesRoadmap = createRoadmapLoader({
  label: "darbogaz",
  roadmapPath: DARBOGAZ_ROADMAP_PATH,
  catalogSlugs: () => new Set(loadDarbogazCatalog().articles.map((article) => article.slug)),
});
