import type { Metadata } from "next";
import {
  GUVENLIK_BASE_PATH,
  GUVENLIK_SUBTITLE,
  GUVENLIK_TITLE,
  getGuvenlikDescriptors,
  loadGuvenlikRoadmap,
} from "@/lib/content/series-guvenlik";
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
  if (!canRead(viewer?.role ?? null, "guvenlik")) return { title: UI.notFoundTitle };
  return { title: GUVENLIK_TITLE, description: GUVENLIK_SUBTITLE };
}

export default async function GuvenlikPage() {
  const user = await requireCollectionAccess("guvenlik", "/guvenlik");
  return (
    <SeriesLanding
      seriesId="guvenlik"
      workspaceId={user.workspaceId}
      roadmap={loadGuvenlikRoadmap()}
      articles={getGuvenlikDescriptors()}
      basePath={GUVENLIK_BASE_PATH}
      intro="Bir güvenlik riskini ya da kod değişikliğini mühendislik kararına çevirir, kararı test ve üretim gözlemiyle sınar. Yazılım temellerini bildiğini varsayar; sırayla okunur."
      footerNote="Seri gruplar hâlinde yayımlanır; hazırlanan bölümlerin adları değişebilir. OWASP Foundation'ın, Git projesinin ya da GitHub'ın yayını değildir; onların belgelerini kaynak olarak kullanır, her bölüm dayandığı sürümü ve erişim tarihini kaynakçasında belirtir."
      nextSeries={{ title: "Yapay Zekâ", href: "/seri" }}
    />
  );
}
