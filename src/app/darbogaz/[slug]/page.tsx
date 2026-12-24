import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  DARBOGAZ_BASE_PATH,
  DARBOGAZ_TITLE,
  getDarbogazAdjacent,
  getDarbogazArticleBySlug,
  getDarbogazDescriptors,
  loadDarbogazRoadmap,
  renderDarbogazArticleBySlug,
} from "@/lib/content/series-darbogaz";
import { listNames } from "@/lib/content/series-content";
import { outlinePhases } from "@/lib/content/series-progress";
import { ReaderShell } from "@/components/reader/reader-shell";
import { canRead } from "@/lib/auth/access";
import { getSessionUser, requireCollectionAccess } from "@/lib/auth/session-user";
import { VIEW_PARAM, withView } from "@/lib/reader/reading-view";

/**
 * Renders per request: the page resolves the signed-in account and scopes reader
 * state to it, so it must never be prerendered into shared static HTML.
 */
export const dynamic = "force-dynamic";

export const dynamicParams = false;

export function generateStaticParams(): Array<{ slug: string }> {
  return getDarbogazDescriptors().map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  // Metadata renders even when the page itself answers 404, so it checks access too:
  // a title must not tell a reader without access what the collection contains.
  const viewer = await getSessionUser();
  if (!viewer || !canRead(viewer.role, "darbogaz")) return { title: "Bölüm bulunamadı" };
  const article = getDarbogazArticleBySlug(slug);
  if (!article) return { title: "Bölüm bulunamadı" };
  return {
    title: `${article.title} · ${DARBOGAZ_TITLE}`,
    description: article.summary,
  };
}

export default async function DarbogazArticlePage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { slug } = await params;
  // Signing in again returns to the view the link was for.
  const view = (await searchParams)[VIEW_PARAM] === "ozet" ? "ozet" : "tam";
  const user = await requireCollectionAccess("darbogaz", withView(`/darbogaz/${slug}`, view));
  const rendered = await renderDarbogazArticleBySlug(slug);
  if (!rendered) notFound();

  const { prev, next } = getDarbogazAdjacent(slug);

  return (
    <ReaderShell
      workspaceId={user.workspaceId}
      articles={getDarbogazDescriptors()}
      current={rendered.meta}
      prev={prev}
      next={next}
      basePath={DARBOGAZ_BASE_PATH}
      {...listNames(DARBOGAZ_TITLE)}
      homeHref={DARBOGAZ_BASE_PATH}
      phases={outlinePhases(loadDarbogazRoadmap())}
      isSeries
      ozet={rendered.ozet}
    >
      {rendered.content}
    </ReaderShell>
  );
}
