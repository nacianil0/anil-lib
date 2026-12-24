import type { Metadata } from "next";
import {
  DARBOGAZ_BASE_PATH,
  DARBOGAZ_SUBTITLE,
  DARBOGAZ_TITLE,
  getDarbogazDescriptors,
  loadDarbogazRoadmap,
} from "@/lib/content/series-darbogaz";
import { SeriesLanding } from "@/components/series/series-landing";
import { requireCollectionAccess } from "@/lib/auth/session-user";

/**
 * Renders per request: the page resolves the signed-in account and scopes reader
 * state to it, so it must never be prerendered into shared static HTML.
 */
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: DARBOGAZ_TITLE,
  description: DARBOGAZ_SUBTITLE,
};

export default async function DarbogazPage() {
  const user = await requireCollectionAccess("darbogaz", "/darbogaz");
  return (
    <SeriesLanding
      seriesId="darbogaz"
      workspaceId={user.workspaceId}
      roadmap={loadDarbogazRoadmap()}
      articles={getDarbogazDescriptors()}
      basePath={DARBOGAZ_BASE_PATH}
      intro="Her bölüm işten bir durumla açılır ve sonucu ölçmeden önce tahmin etmeni ister; sonra nerede yanıldığını hesapla ve ölçümle gösterir. C#, .NET ve SQL bildiğini varsayar; sırayla okunur."
      footerNote="Seri gruplar hâlinde yayımlanır; hazırlanan bölümlerin adları değişebilir. Ölçümler, bölümde adı geçen makinede ve sürümlerle yapıldı: sayılar senin makinende değişir, neden değiştiğini hesap söyler."
      nextSeries={{ title: "Yapay Zekâ", href: "/seri" }}
    />
  );
}
