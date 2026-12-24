import { cache, type ReactNode } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check } from "lucide-react";
import { getOwnerUser, requireOwnerUser } from "@/lib/auth/session-user";
import {
  getUserStatsDetail,
  type ArticleProgressRow,
  type DetailResult,
} from "@/lib/stats/server/user-stats";
import { formatDate, formatDateTime } from "@/lib/stats/format";
import { pad, UI } from "@/lib/content/labels";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { ResetReadingForm } from "../reset-reading-form";

export const dynamic = "force-dynamic";

const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

/** Read once for the tab's name and the page. An address that is no id is no account. */
const loadDetail = cache(async (userId: string): Promise<DetailResult> => {
  if (!UUID.test(userId)) return { status: "not_found" };
  return getUserStatsDetail(await getOwnerUser(), userId);
});

type Props = { params: Promise<{ userId: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const robots = { index: false, follow: false };
  if (!(await getOwnerUser())) return { title: UI.notFoundTitle, robots };
  const result = await loadDetail((await params).userId);
  if (result.status === "ok") return { title: result.detail.stats.user.username, robots };
  return { title: result.status === "not_found" ? UI.notFoundTitle : "Kullanıcı", robots };
}

function Frame({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-bg text-text">
      <SiteHeader signedIn width="narrow" />
      <main
        id="main"
        tabIndex={-1}
        className="mx-auto w-full max-w-4xl flex-1 px-5 py-6 focus:outline-none sm:px-8 sm:py-10"
      >
        <Link
          href="/yonetim"
          className="mb-3 inline-flex min-h-11 items-center gap-1.5 font-sans text-sm text-text-muted transition-colors hover:text-text"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Kullanıcılar
        </Link>
        {children}
      </main>
      <SiteFooter width="narrow" />
    </div>
  );
}

function Fact({ label, wide, children }: { label: string; wide?: boolean; children: ReactNode }) {
  return (
    <div className={wide ? "col-span-2" : undefined}>
      <dt className="text-sm text-text-muted">{label}</dt>
      <dd className="mt-0.5 text-base font-medium">{children}</dd>
    </div>
  );
}

function OpenedRow({ row }: { row: ArticleProgressRow }) {
  return (
    <li className="grid grid-cols-[2rem_1fr_auto] items-baseline gap-x-3 border-b border-border py-2.5">
      <span className="font-sans text-[0.8125rem] tabular-nums text-text-muted">
        {pad(row.order)}
      </span>
      <span className="min-w-0">
        <span className="block font-serif text-base leading-snug">{row.title}</span>
        <span className="mt-0.5 block font-sans text-[0.8125rem] text-text-muted">
          {formatDateTime(row.lastActivityAt)}
        </span>
      </span>
      <span className="flex flex-col items-end gap-0.5 font-sans text-[0.8125rem] tabular-nums text-text-muted">
        {row.completed ? (
          <span className="inline-flex items-center gap-1">
            <Check className="h-3.5 w-3.5 text-cool" strokeWidth={2.5} aria-hidden="true" />
            Tamamlandı
          </span>
        ) : (
          row.percent > 0 && <span>%{row.percent}</span>
        )}
        {row.ozet && (
          <span>{row.ozet.completed ? "Özet okundu" : `Özet %${row.ozet.percent}`}</span>
        )}
      </span>
    </li>
  );
}

export default async function UserDetailPage({ params }: Props) {
  await requireOwnerUser();
  const { userId } = await params;
  const result = await loadDetail(userId);
  if (result.status === "not_found") notFound();

  if (result.status === "unavailable") {
    return (
      <Frame>
        <h1 className="font-serif text-3xl font-semibold leading-tight">Kullanıcı</h1>
        <p role="status" className="mt-4 font-sans text-sm text-text">
          Bu hesabın bilgileri şu anda okunamıyor. Birazdan yeniden dene.
        </p>
      </Frame>
    );
  }

  const { stats, articles } = result.detail;
  const isOwner = stats.user.role === "owner";

  return (
    <Frame>
      <h1 className="break-words font-serif text-3xl font-semibold leading-tight sm:text-4xl">
        {stats.user.username}
      </h1>
      {isOwner && <p className="mt-1 font-sans text-sm text-text-muted">Site sahibi</p>}

      <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-5 border-y border-border py-5 font-sans sm:grid-cols-4">
        <Fact label="Tamamlanan">
          <span className="tabular-nums">
            {stats.completedTotal}/{stats.articleTotal}
          </span>
          {stats.completedOzetTotal > 0 && (
            <span className="ml-2 text-sm text-text-muted">{stats.completedOzetTotal} özet</span>
          )}
        </Fact>
        <Fact label="Yer imi">{stats.savedPlaceCount}</Fact>
        <Fact label="Vurgu">{stats.highlightCount}</Fact>
        <Fact label="Hesap açılışı">{formatDate(stats.user.createdAt)}</Fact>
        <Fact label="Son etkinlik">{formatDateTime(stats.lastActivityAt)}</Fact>
        <Fact label="Son giriş">{formatDateTime(stats.user.lastLoginAt)}</Fact>
        <Fact label="Şu an okuduğu" wide>
          {stats.currentArticle ? (
            <>
              {stats.currentArticle.title}
              <span className="ml-2 tabular-nums text-text-muted">
                %{stats.currentArticle.percent}
              </span>
              <span className="mt-0.5 block text-sm font-normal text-text-muted">
                {stats.currentArticle.seriesTitle}
                {stats.currentArticle.view === "ozet" && " · Özet"}
              </span>
            </>
          ) : (
            "—"
          )}
        </Fact>
      </dl>

      {articles.map(({ scope, rows }) => {
        const series = stats.series.find((entry) => entry.key === scope.key);
        const opened = rows.filter((row) => row.lastActivityAt !== null);
        const unopened = rows.length - opened.length;
        return (
          <section key={scope.key} className="mt-10" aria-labelledby={`seri-${scope.key}`}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-border pb-2">
              <h2 id={`seri-${scope.key}`} className="font-serif text-xl font-semibold">
                {scope.title}
              </h2>
              <p className="font-sans text-sm tabular-nums text-text-muted">
                {series?.completed ?? 0}/{series?.total ?? rows.length} tamamlandı
              </p>
            </div>
            {opened.length > 0 && (
              <ol>
                {opened.map((row) => (
                  <OpenedRow key={row.articleId} row={row} />
                ))}
              </ol>
            )}
            {unopened > 0 && (
              <p className="pt-2.5 font-sans text-sm text-text-muted">Açılmayan {unopened} yazı</p>
            )}
          </section>
        );
      })}

      <section aria-labelledby="sifirla" className="mt-12 border-t border-border pt-8">
        <h2 id="sifirla" className="font-serif text-xl font-semibold">
          Baştan başlat
        </h2>
        <ResetReadingForm
          hasArchive={isOwner}
          highlightCount={stats.highlightCount}
          savedPlaceCount={stats.savedPlaceCount}
          userId={stats.user.id}
          username={stats.user.username}
        />
      </section>
    </Frame>
  );
}
