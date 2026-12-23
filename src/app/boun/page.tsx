import type { Metadata } from "next";
import {
  BOUN_BASE_PATH,
  BOUN_SUBTITLE,
  BOUN_TITLE,
  getBounDescriptors,
  loadBounRoadmap,
} from "@/lib/content/series-boun";
import { SeriesLanding } from "@/components/series/series-landing";
import { canRead } from "@/lib/auth/access";
import { getSessionUser, requireCollectionAccess } from "@/lib/auth/session-user";
import { UI } from "@/lib/content/labels";

/**
 * Renders per request: the page resolves the signed-in account and scopes reader
 * state to it, so it must never be prerendered into shared static HTML.
 */
export const dynamic = "force-dynamic";

/** Written before the page answers 404, so a closed series is not named here either. */
export async function generateMetadata(): Promise<Metadata> {
  const viewer = await getSessionUser();
  if (!canRead(viewer?.role ?? null, "boun")) return { title: UI.notFoundTitle };
  return { title: BOUN_TITLE, description: BOUN_SUBTITLE };
}

export default async function BounPage() {
  const user = await requireCollectionAccess("boun", "/boun");
  const articles = getBounDescriptors();
  return (
    <SeriesLanding
      seriesId="boun"
      workspaceId={user.workspaceId}
      roadmap={loadBounRoadmap()}
      articles={articles}
      basePath={BOUN_BASE_PATH}
      intro="Lisans bilgini unuttuğunu varsayar, her bölüm bir öncekinin üzerine kurulur ve kavramı bakmadan yazabileceğin düzeye taşır. En iyi sonucu sırayla okuyarak alırsın."
      footerNote={`${articles.length} bölümün hepsi yayımlandı; bundan sonrası düzeltme. Sınavın programlamaya giriş ve lineer cebir soruları bu seride yok. Resmî bilgi değişebilir; karar vermeden önce bölümün güncel sayfasını kontrol et.`}
      nextSeries={{ title: "Yapay Zekâ", href: "/seri" }}
    />
  );
}
