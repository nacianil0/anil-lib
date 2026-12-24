import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  BOUN_BASE_PATH,
  BOUN_TITLE,
  getBounAdjacent,
  getBounArticleBySlug,
  getBounDescriptors,
  loadBounRoadmap,
  renderBounArticleBySlug,
} from "@/lib/content/series-boun";
import { listNames } from "@/lib/content/series-content";
import { outlinePhases } from "@/lib/content/series-progress";
import { ReaderShell } from "@/components/reader/reader-shell";
import { canRead } from "@/lib/auth/access";
import { getSessionUser, requireCollectionAccess } from "@/lib/auth/session-user";
import { UI } from "@/lib/content/labels";
import { VIEW_PARAM, withView } from "@/lib/reader/reading-view";

/**
 * Renders per request: the page resolves the signed-in account and scopes reader
 * state to it, so it must never be prerendered into shared static HTML.
 */
export const dynamic = "force-dynamic";

export const dynamicParams = false;

export function generateStaticParams(): Array<{ slug: string }> {
  return getBounDescriptors().map((article) => ({ slug: article.slug }));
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
  if (!viewer || !canRead(viewer.role, "boun")) return { title: UI.notFoundTitle };
  const article = getBounArticleBySlug(slug);
  if (!article) return { title: UI.notFoundTitle };
  return {
    title: `${article.title} · ${BOUN_TITLE}`,
    description: article.summary,
  };
}

export default async function BounArticlePage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { slug } = await params;
  // Signing in again returns to the view the link was for.
  const view = (await searchParams)[VIEW_PARAM] === "ozet" ? "ozet" : "tam";
  const user = await requireCollectionAccess("boun", withView(`/boun/${slug}`, view));
  const rendered = await renderBounArticleBySlug(slug);
  if (!rendered) notFound();

  const { prev, next } = getBounAdjacent(slug);

  return (
    <ReaderShell
      workspaceId={user.workspaceId}
      articles={getBounDescriptors()}
      current={rendered.meta}
      prev={prev}
      next={next}
      basePath={BOUN_BASE_PATH}
      {...listNames(BOUN_TITLE)}
      homeHref={BOUN_BASE_PATH}
      phases={outlinePhases(loadBounRoadmap())}
      isSeries
      ozet={rendered.ozet}
    >
      {rendered.content}
    </ReaderShell>
  );
}
