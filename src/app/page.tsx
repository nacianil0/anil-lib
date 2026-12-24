import type { Metadata } from "next";
import { getDescriptors } from "@/lib/content/catalog";
import {
  getSeriesDescriptors,
  SERIES_BASE_PATH,
  SERIES_SUBTITLE,
  SERIES_TITLE,
} from "@/lib/content/series";
import {
  BOUN_BASE_PATH,
  BOUN_SUBTITLE,
  BOUN_TITLE,
  getBounDescriptors,
  loadBounRoadmap,
} from "@/lib/content/series-boun";
import {
  DARBOGAZ_BASE_PATH,
  DARBOGAZ_SUBTITLE,
  DARBOGAZ_TITLE,
  getDarbogazDescriptors,
  loadDarbogazRoadmap,
} from "@/lib/content/series-darbogaz";
import {
  GUVENLIK_BASE_PATH,
  GUVENLIK_SUBTITLE,
  GUVENLIK_TITLE,
  getGuvenlikDescriptors,
  loadGuvenlikRoadmap,
} from "@/lib/content/series-guvenlik";
import { loadSeriesRoadmap } from "@/lib/content/series-roadmap";
import { outlinePhases } from "@/lib/content/series-progress";
import { seriesStats } from "@/lib/content/series-stats";
import { canRead, type ReadableCollection } from "@/lib/auth/access";
import { getSessionUser } from "@/lib/auth/session-user";
import { SITE_DESCRIPTION, SITE_NAME } from "@/lib/site";
import { ReaderDashboard, type DashboardSeries } from "@/components/dashboard/reader-dashboard";
import { arrivalFrom } from "@/lib/account-arrival";
import { PublicHome, type SampleReading } from "@/components/home/public-home";

/**
 * Renders per request: a signed-in reader gets their own dashboard here, scoped to
 * their account, so the page must never be prerendered into shared static HTML. A
 * visitor without an account gets the public front page.
 */
export const dynamic = "force-dynamic";

const HOME_TITLE = `${SITE_NAME} — Yapay zekâyı sıfırdan, kaynağıyla okumak`;

export const metadata: Metadata = {
  title: { absolute: HOME_TITLE },
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "tr_TR",
    title: HOME_TITLE,
    description: SITE_DESCRIPTION,
    url: "/",
  },
};

/**
 * A chapter from the start, the middle and the end of the series, each with a sentence for
 * someone who has read none of it; the catalogue's own introductions speak to a reader who
 * comes from the chapter before.
 */
const SAMPLES = [
  {
    slug: "tahmin-makinesi-yapay-zekaya-ilk-bakis",
    about:
      "Kural yazmakla veriden öğrenmek arasındaki fark; yapay zekâ, makine öğrenmesi ve derin öğrenmenin nasıl iç içe geçtiği.",
  },
  {
    slug: "hizalama-sorunu-ne-istedigimizi-soylemek-zor",
    about:
      "Söylediğimiz şey ile istediğimiz şey nerede ayrışır ve sistem daha yetenekli oldukça bu ayrışmaya ne olur?",
  },
  {
    slug: "dunya-modelleri-metnin-otesinde-anlamak",
    about:
      "Sonraki kelimeyi tahmin etmeyi öğrenen bir sistem, metnin anlattığı dünyanın bir modelini de kurmuş olur mu?",
  },
];

function publicHomeProps() {
  const roadmap = loadSeriesRoadmap();
  const articles = getSeriesDescriptors();
  const samples: SampleReading[] = SAMPLES.flatMap(({ slug, about }) => {
    const article = articles.find((entry) => entry.slug === slug);
    const phase = roadmap.phases.findIndex((entry) =>
      entry.articles.some((chapter) => chapter.slug === slug),
    );
    if (!article || phase < 0) return [];
    return [{ article, about, phaseNumber: phase + 1, phaseTitle: roadmap.phases[phase].title }];
  });
  const guvenlikRoadmap = loadGuvenlikRoadmap();
  return {
    ai: {
      title: SERIES_TITLE,
      basePath: SERIES_BASE_PATH,
      articles,
      roadmap,
      stats: seriesStats(),
      samples,
    },
    guvenlik: {
      title: GUVENLIK_TITLE,
      subtitle: GUVENLIK_SUBTITLE,
      published: getGuvenlikDescriptors().length,
      planned: guvenlikRoadmap.phases.reduce((sum, phase) => sum + phase.articles.length, 0),
      phaseTitles: guvenlikRoadmap.phases.map((phase) => phase.title),
    },
  };
}

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string | string[] }>;
}) {
  const user = await getSessionUser();
  if (!user) {
    const { notice } = await searchParams;
    return <PublicHome {...publicHomeProps()} arrival={arrivalFrom(notice)} />;
  }

  const isOwner = user.role === "owner";
  const series: Array<{ collection: ReadableCollection; entry: DashboardSeries }> = [
    {
      collection: "ai",
      entry: {
        key: "seri",
        title: SERIES_TITLE,
        subtitle: SERIES_SUBTITLE,
        basePath: SERIES_BASE_PATH,
        articles: getSeriesDescriptors(),
        phases: outlinePhases(loadSeriesRoadmap()),
      },
    },
    {
      collection: "boun",
      entry: {
        key: "boun",
        title: BOUN_TITLE,
        subtitle: BOUN_SUBTITLE,
        basePath: BOUN_BASE_PATH,
        articles: getBounDescriptors(),
        phases: outlinePhases(loadBounRoadmap()),
      },
    },
    {
      collection: "guvenlik",
      entry: {
        key: "guvenlik",
        title: GUVENLIK_TITLE,
        subtitle: GUVENLIK_SUBTITLE,
        basePath: GUVENLIK_BASE_PATH,
        articles: getGuvenlikDescriptors(),
        phases: outlinePhases(loadGuvenlikRoadmap()),
      },
    },
    {
      collection: "darbogaz",
      entry: {
        key: "darbogaz",
        title: DARBOGAZ_TITLE,
        subtitle: DARBOGAZ_SUBTITLE,
        basePath: DARBOGAZ_BASE_PATH,
        articles: getDarbogazDescriptors(),
        phases: outlinePhases(loadDarbogazRoadmap()),
      },
    },
  ];

  return (
    <ReaderDashboard
      workspaceId={user.workspaceId}
      isOwner={isOwner}
      // Seri dışı yazılar normal kullanıcı akışında hiç yok; owner'da arşiv olarak kalır.
      archive={canRead(user.role, "archive") ? getDescriptors() : []}
      // Only what this account may read: a self-registered reader never sees the BOUN row.
      series={series
        .filter(({ collection }) => canRead(user.role, collection))
        .map(({ entry }) => entry)}
    />
  );
}
