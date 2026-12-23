import type { Metadata } from "next";
import {
  GUVENLIK_BASE_PATH,
  GUVENLIK_SUBTITLE,
  GUVENLIK_TITLE,
  getGuvenlikDescriptors,
  loadGuvenlikRoadmap,
} from "@/lib/content/series-guvenlik";
import { SeriesLanding } from "@/components/series/series-landing";
import { requireCollectionAccess } from "@/lib/auth/session-user";

/**
 * Renders per request: the page resolves the signed-in account and scopes reader
 * state to it, so it must never be prerendered into shared static HTML.
 */
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: GUVENLIK_TITLE,
  description: GUVENLIK_SUBTITLE,
};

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
