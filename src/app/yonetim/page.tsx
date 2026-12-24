import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { notFound } from "next/navigation";
import { getSessionUser } from "@/lib/auth/session-user";
import { UI } from "@/lib/content/labels";
import { seriesAt } from "@/lib/content/series-shelf";
import type { UserStats } from "@/lib/stats/aggregate";
import { getUserStatsOverview, type OverviewResult } from "@/lib/stats/server/user-stats";
import { formatDateTime } from "@/lib/stats/format";
import { ErrorDetail, ErrorScreen } from "@/components/site/error-screen";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { CreateUser } from "./create-user";

export const dynamic = "force-dynamic";

const TITLE = "Kullanıcılar";

export async function generateMetadata(): Promise<Metadata> {
  const viewer = await getSessionUser().catch(() => null);
  return {
    title: viewer?.role === "owner" ? TITLE : UI.notFoundTitle,
    robots: { index: false, follow: false },
  };
}

/**
 * What the database said, for the owner alone. Rendered instead of thrown: a thrown error
 * here becomes an opaque 500 in the browser, which tells the owner nothing.
 */
function describeError(error: unknown): string {
  const candidate = error as {
    code?: unknown;
    message?: unknown;
    sourceError?: { code?: unknown; message?: unknown };
  } | null;
  const code = candidate?.code ?? candidate?.sourceError?.code;
  const message = candidate?.message ?? candidate?.sourceError?.message ?? String(error);
  return code ? `${String(code)}: ${String(message)}` : String(message);
}

const nameOf = (entry: UserStats) => (
  <>
    {entry.user.username}
    {entry.user.role === "owner" && (
      <span className="ml-2 font-sans text-sm font-normal text-text-muted">site sahibi</span>
    )}
  </>
);

/** On a phone: one account a row, the whole row opens it. */
function AccountList({ stats }: { stats: UserStats[] }) {
  return (
    <ul className="border-t border-border md:hidden">
      {stats.map((entry) => (
        <li key={entry.user.id} className="border-b border-border">
          <Link
            href={`/yonetim/${entry.user.id}`}
            className="flex min-h-16 items-center gap-3 py-3 transition-colors hover:text-accent"
          >
            <span className="min-w-0 flex-1">
              <span className="block break-words font-serif text-lg font-semibold leading-snug">
                {nameOf(entry)}
              </span>
              <span className="mt-1 block font-sans text-sm tabular-nums leading-relaxed text-text-muted">
                {entry.series.map((series, index) => (
                  <span key={series.key}>
                    {index > 0 && " · "}
                    <span className="whitespace-nowrap">
                      {seriesAt(series.basePath).name} {series.completed}/{series.total}
                    </span>
                  </span>
                ))}
              </span>
              <span className="mt-0.5 block font-sans text-sm text-text-muted">
                {entry.lastActivityAt
                  ? `Son etkinlik ${formatDateTime(entry.lastActivityAt)}`
                  : "Henüz okumadı"}
              </span>
            </span>
            <ChevronRight className="h-5 w-5 shrink-0 text-text-muted" aria-hidden="true" />
          </Link>
        </li>
      ))}
    </ul>
  );
}

function AccountTable({ stats }: { stats: UserStats[] }) {
  const column = "px-4 py-3 font-medium";
  return (
    <div
      role="region"
      aria-label="Hesaplar"
      // Scrolls in its own frame where it does not fit; focusable so the keyboard can.
      tabIndex={0}
      className="relative overflow-x-auto rounded-md border border-border max-md:hidden"
    >
      <table className="w-full min-w-[43rem] border-collapse text-left font-sans text-sm">
        <thead className="bg-surface">
          <tr className="border-b border-border">
            <th scope="col" className={column}>
              Kullanıcı
            </th>
            {stats[0]?.series.map((series) => (
              <th key={series.key} scope="col" className={column}>
                {seriesAt(series.basePath).name}
              </th>
            ))}
            <th scope="col" className={column}>
              Son etkinlik
            </th>
          </tr>
        </thead>
        <tbody>
          {stats.map((entry) => (
            <tr key={entry.user.id} className="border-b border-border last:border-b-0">
              <th scope="row" className="px-4 py-2 font-normal">
                <Link
                  href={`/yonetim/${entry.user.id}`}
                  className="inline-flex min-h-11 items-center font-serif text-base font-semibold text-accent underline-offset-4 hover:underline"
                >
                  {nameOf(entry)}
                </Link>
              </th>
              {entry.series.map((series) => (
                <td key={series.key} className="px-4 py-3">
                  <span className="block whitespace-nowrap tabular-nums">
                    {series.completed}/{series.total}
                    <span className="ml-2 text-text-muted">%{series.percent}</span>
                  </span>
                  {(series.started > 0 || series.completedOzet > 0) && (
                    <span className="mt-0.5 block text-[0.8125rem] text-text-muted">
                      {[
                        series.started > 0 && `${series.started} yazı sürüyor`,
                        series.completedOzet > 0 && `${series.completedOzet} özet okundu`,
                      ]
                        .filter(Boolean)
                        .join(" · ")}
                    </span>
                  )}
                </td>
              ))}
              <td className="whitespace-nowrap px-4 py-3 text-text-muted">
                {formatDateTime(entry.lastActivityAt)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default async function ManagementPage() {
  let owner;
  try {
    owner = await getSessionUser();
  } catch (error) {
    console.error("[yonetim] session resolution failed", error);
    return <ErrorScreen detail={`Oturum çözülemedi. ${describeError(error)}`} />;
  }

  // A signed-in standard user gets a 404 so the route's existence stays hidden. An
  // unresolvable session is a server-side problem, not an authorization answer.
  if (owner && owner.role !== "owner") notFound();
  if (!owner) {
    return (
      <ErrorScreen
        body="Oturumun okunamadı. Yeniden dene; düzelmezse ana sayfadan yeniden giriş yap."
        detail="Çerez geçerli, ama hesabı veritabanından okunamadı."
      />
    );
  }

  let overview: OverviewResult;
  try {
    overview = await getUserStatsOverview(owner);
  } catch (error) {
    console.error("[yonetim] overview failed", error);
    return <ErrorScreen detail={`Sayılar okunamadı. ${describeError(error)}`} />;
  }

  return (
    <div className="flex min-h-screen flex-col bg-bg text-text">
      <SiteHeader signedIn />

      <main
        id="main"
        tabIndex={-1}
        className="mx-auto w-full max-w-5xl flex-1 px-5 py-8 focus:outline-none sm:px-8 sm:py-14"
      >
        <CreateUser title={TITLE} />

        <div className="mt-8">
          {overview.status !== "ok" ? (
            <>
              <p role="status" className="font-sans text-sm leading-relaxed text-text">
                Kullanıcı listesi şu anda okunamıyor.
              </p>
              <ErrorDetail>
                Veritabanı bağlantısı tanımlı değil (DATABASE_URL), veritabanına ulaşılamıyor ya da
                kullanıcı tablosu henüz kurulmadı.
              </ErrorDetail>
            </>
          ) : (
            <>
              <AccountList stats={overview.stats} />
              <AccountTable stats={overview.stats} />
              <div className="mt-4 space-y-1 font-sans text-sm leading-relaxed text-text-muted">
                <p>Sayılar serilerden gelir; arşiv sayılmaz.</p>
                <p>Kendi hesabını açan okurlar burada listelenmez.</p>
              </div>
            </>
          )}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
