"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, ChevronRight, Users } from "lucide-react";
import type { ArticleDescriptor } from "@/lib/content/types";
import { pad, UI } from "@/lib/content/labels";
import { nextStep, type NextStep, type PhaseOutline } from "@/lib/content/series-progress";
import { takeLocalReadingCount } from "@/lib/reader-data/local-notice";
import { ReaderDataProvider, useReaderData } from "@/lib/reader-data/use-reader-data";
import { articleIdOf, isOzetUnit, unitOf, withOzetUnits } from "@/lib/reader-data/reading-unit";
import {
  ReaderPreferencesProvider,
  useReaderPreferences,
} from "@/lib/preferences/use-reader-preferences";
import { withView } from "@/lib/reader/reading-view";
import { readSeries } from "@/lib/reader/series-view";
import { RecordNotice } from "@/components/series/record-notice";
import { SeriesBar } from "@/components/series/series-bar";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { buttonPrimary, navLink } from "@/components/ui/classes";

function formatDate(value: string): string {
  try {
    return new Intl.DateTimeFormat("tr-TR", { day: "numeric", month: "short" }).format(
      new Date(value),
    );
  } catch {
    return "";
  }
}

/** Ana sayfada kendi satırıyla görünen bir öğrenme serisi. */
export type DashboardSeries = {
  key: string;
  title: string;
  subtitle: string;
  /** Rota tabanı, ör. "/seri" veya "/boun". */
  basePath: string;
  articles: ArticleDescriptor[];
  phases: PhaseOutline[];
};

type DashboardProps = {
  workspaceId: string;
  series: DashboardSeries[];
  /**
   * Seri öncesi yazılar. Standard kullanıcıda daima boştur; owner'da arşiv girişini
   * ve kendi eski kayıtlarının listelerde görünmesini sağlar.
   */
  archive: ArticleDescriptor[];
  isOwner: boolean;
};

/** What the page leads with: a chapter, why this one, and the button into it. */
type Lead = {
  article: ArticleDescriptor;
  href: string;
  label: string;
  action: string;
  detail: string;
};

const STEP_LABELS: Record<NextStep["kind"], string> = {
  resume: UI.resumeLabel,
  next: UI.nextChapterLabel,
  start: UI.firstChapter,
};

const listRow = "group flex min-h-11 items-baseline gap-3 py-3";

function Section({
  id,
  title,
  className,
  children,
}: {
  id: string;
  title: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby={id} className={className}>
      <h2 id={id} className="mb-2 font-serif text-xl font-semibold leading-snug">
        {title}
      </h2>
      {children}
    </section>
  );
}

/** The newest few, and all of them for a reader who asks: a mark must stay findable. */
function LongList<T>({
  items,
  first,
  className,
  children,
}: {
  items: T[];
  first: number;
  className?: string;
  children: (item: T) => ReactNode;
}) {
  const [all, setAll] = useState(false);
  return (
    <>
      <ol className={className}>{(all ? items : items.slice(0, first)).map(children)}</ol>
      {!all && items.length > first && (
        <button
          type="button"
          onClick={() => setAll(true)}
          className="min-h-11 font-sans text-sm font-semibold text-accent underline-offset-4 hover:underline"
        >
          {UI.showAll(items.length)}
        </button>
      )}
    </>
  );
}

/** Said once: what was read without an account is still here, and is not in these counts. */
function LocalReadingNotice() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const kept = takeLocalReadingCount();
    if (kept > 0) setCount(kept);
  }, []);
  if (count === 0) return null;
  return (
    <p className="mb-6 rounded-md border border-border-strong bg-surface px-4 py-3 font-sans text-sm text-text">
      {UI.localReadingApart(count)}
    </p>
  );
}

function DashboardContent({ series, archive, isOwner }: DashboardProps) {
  const { data, statusOf, entryOf, recordState } = useReaderData();
  const { preferences } = useReaderPreferences();
  const known = recordState !== "pending";

  const shelves = series.map((entry) => ({
    ...entry,
    reading: readSeries(entry.articles, entry.basePath, preferences.readingView, {
      statusOf,
      entryOf,
    }),
  }));
  type Shelf = (typeof shelves)[number];
  const shelfOf = new Map(
    shelves.flatMap((shelf) =>
      shelf.articles.map((article) => [article.articleId, shelf] as const),
    ),
  );
  // Görünür küme kullanıcıya göre değişir: seri dışı yazılar yalnızca owner'da var.
  const byId = new Map(
    [...series.flatMap((entry) => entry.articles), ...archive].map((article) => [
      article.articleId,
      article,
    ]),
  );
  const addressOf = (article: ArticleDescriptor) =>
    `${shelfOf.get(article.articleId)?.basePath ?? "/read"}/${article.slug}`;
  /** A record opens in the text it is about, which the plain address leaves to the choice. */
  const recordHref = (unitId: string, article: ArticleDescriptor) => {
    // The archive's articles have one text, so there is no choice to name there.
    const choice = shelfOf.has(article.articleId) ? preferences.readingView : undefined;
    return withView(addressOf(article), isOzetUnit(unitId) ? "ozet" : "tam", choice);
  };
  const seriesTitleOf = (article: ArticleDescriptor) =>
    shelfOf.get(article.articleId)?.title ?? UI.archive;

  // Newest first, each chapter once: in the text it was last read in.
  const recent = [
    ...new Map(
      Object.values(data.progress)
        .filter((entry) => byId.has(articleIdOf(entry.articleId)))
        .sort((a, b) => a.lastReadAt.localeCompare(b.lastReadAt))
        .map((entry) => [articleIdOf(entry.articleId), entry] as const),
    ).values(),
  ].sort((a, b) => b.lastReadAt.localeCompare(a.lastReadAt));
  const lastId =
    data.currentArticleId && byId.has(articleIdOf(data.currentArticleId))
      ? articleIdOf(data.currentArticleId)
      : recent[0] && articleIdOf(recent[0].articleId);
  const last = lastId ? byId.get(lastId) : undefined;

  const leadFromSeries = (shelf: Shelf, step: NextStep): Lead => {
    const percent = step.kind === "resume" ? shelf.reading.percentOf(step.article.articleId) : 0;
    return {
      article: step.article,
      href: shelf.reading.hrefOf(step.article),
      label: STEP_LABELS[step.kind],
      action: step.kind === "start" ? UI.startSeries : UI.continueReading,
      detail: [
        shelf.title,
        UI.chapter(step.article.readingOrder, shelf.articles.length),
        percent > 0 && UI.percentRead(percent),
      ]
        .filter(Boolean)
        .join(" · "),
    };
  };
  // The one action the page leads with: on in the series read last, then in whatever
  // another one has waiting. The archive has no order to go on in; it leads only while an
  // article of it lies open, or has the next one of its own.
  const findLead = (): Lead | null => {
    const lastShelf = last && shelfOf.get(last.articleId);
    if (last && !lastShelf) {
      const next = nextStep(archive, {
        statusOf,
        lastReadAt: (articleId) => entryOf(articleId).lastReadAt,
      });
      const article = statusOf(last.articleId) !== "completed" ? last : next?.article;
      if (article) {
        const percent = Math.round(entryOf(article.articleId).scrollRatio * 100);
        return {
          article,
          href: addressOf(article),
          label: article === last ? UI.resumeLabel : UI.nextChapterLabel,
          action: UI.continueReading,
          detail: [UI.archive, percent > 0 && UI.percentRead(percent)].filter(Boolean).join(" · "),
        };
      }
    }
    for (const shelf of lastShelf ? [lastShelf, ...shelves] : shelves) {
      if (shelf.reading.step) return leadFromSeries(shelf, shelf.reading.step);
    }
    if (!last) return null;
    // Nothing is left to read, so this chapter is finished: in the reader's view, or else in
    // the other one.
    const finished = [
      unitOf(last, lastShelf?.reading.view ?? "tam"),
      ...withOzetUnits([last.articleId]),
    ].find((unitId) => statusOf(unitId) === "completed");
    return {
      article: last,
      href: recordHref(finished ?? last.articleId, last),
      label: UI.lastRead,
      action: UI.openAgain,
      detail: `${seriesTitleOf(last)} · ${UI.markedComplete}`,
    };
  };
  const lead = known ? findLead() : null;

  const places = Object.values(data.savedPlaces)
    .filter((place) => !place.deletedAt && byId.has(place.articleId))
    .sort((a, b) => b.clientUpdatedAt.localeCompare(a.clientUpdatedAt));
  const highlights = Object.values(data.highlights)
    .filter((highlight) => !highlight.deletedAt && byId.has(highlight.articleId))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const recentRest = recent.filter(
    (entry) => articleIdOf(entry.articleId) !== lead?.article.articleId,
  );

  return (
    <div className="flex min-h-screen flex-col bg-bg text-text">
      <SiteHeader
        signedIn
        actions={
          isOwner && (
            <Link href="/yonetim" className={navLink}>
              <Users className="h-4 w-4 max-sm:hidden" aria-hidden="true" />
              Kullanıcılar
            </Link>
          )
        }
      />

      <main
        id="main"
        tabIndex={-1}
        className="mx-auto w-full max-w-5xl flex-1 px-5 py-8 focus:outline-none sm:px-8 sm:py-14"
      >
        <RecordNotice />
        <LocalReadingNotice />
        <section
          aria-labelledby={lead ? "continue-title" : undefined}
          aria-busy={!known}
          className="min-h-[13rem] border-b border-border pb-10"
        >
          {lead ? (
            <>
              <p className="font-sans text-sm font-medium text-text-muted">{lead.label}</p>
              <h1
                id="continue-title"
                className="mt-2 max-w-2xl font-serif text-3xl font-semibold leading-tight sm:text-4xl"
              >
                {lead.article.title}
              </h1>
              <p className="mt-2 font-sans text-sm text-text-muted">{lead.detail}</p>
              <Link href={lead.href} className={`mt-6 ${buttonPrimary}`}>
                {lead.action}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </>
          ) : (
            <>
              <h1 className="font-serif text-3xl font-semibold leading-tight sm:text-4xl">
                {UI.yourReading}
              </h1>
              <p role="status" className="mt-3 font-sans text-sm text-text-muted">
                {known ? UI.nothingToRead : UI.recordPending}
              </p>
            </>
          )}
        </section>

        <Section id="series-title" title="Seriler" className="border-b border-border py-10">
          <ol className="flex flex-col gap-8">
            {shelves.map((shelf) => {
              const { reading } = shelf;
              const step = known ? reading.step : null;
              const started = known && reading.hasRecord;
              const percent =
                step?.kind === "resume" ? reading.percentOf(step.article.articleId) : 0;
              return (
                <li key={shelf.key}>
                  <h3 className="font-serif text-xl font-semibold leading-snug sm:text-2xl">
                    <Link
                      href={shelf.basePath}
                      className="inline-flex min-h-11 items-center gap-1.5 transition-colors hover:text-accent"
                    >
                      {shelf.title}
                      <ChevronRight
                        className="h-5 w-5 shrink-0 text-text-muted"
                        aria-hidden="true"
                      />
                    </Link>
                  </h3>
                  {started ? (
                    <SeriesBar
                      reading={reading}
                      total={shelf.articles.length}
                      className="mt-2 max-w-2xl"
                    />
                  ) : (
                    <p className="max-w-2xl font-sans text-sm leading-relaxed text-text-muted">
                      {shelf.subtitle} {UI.chapterCount(shelf.articles.length)}.
                    </p>
                  )}
                  {started && !step && (
                    <p className="mt-2 font-sans text-sm text-text-muted">
                      {reading.countsOzet ? UI.allOzetDone : UI.seriesDone}
                    </p>
                  )}
                  {step && step.article.articleId !== lead?.article.articleId && (
                    <Link
                      href={reading.hrefOf(step.article)}
                      className={`${listRow} mt-1 max-w-2xl`}
                    >
                      <span className="min-w-0 flex-1">
                        <span className="block font-sans text-xs tabular-nums text-text-muted">
                          {STEP_LABELS[step.kind]}
                          {percent > 0 && ` · ${UI.percentRead(percent)}`}
                        </span>
                        <span className="mt-0.5 block font-serif text-base font-semibold leading-snug transition-colors group-hover:text-accent">
                          <span className="tabular-nums text-text-muted">
                            {pad(step.article.readingOrder)}
                          </span>{" "}
                          {step.article.title}
                        </span>
                      </span>
                      <ChevronRight
                        className="h-4 w-4 shrink-0 self-center text-text-muted"
                        aria-hidden="true"
                      />
                    </Link>
                  )}
                </li>
              );
            })}
          </ol>

          {isOwner && archive.length > 0 && (
            <Link
              href="/read"
              className="mt-6 inline-flex min-h-11 items-center font-sans text-sm text-text-muted transition-colors hover:text-text"
            >
              Arşiv
              <span className="whitespace-pre"> · {archive.length} seri öncesi yazı</span>
            </Link>
          )}
        </Section>

        {known && (
          <div className="grid gap-x-12 gap-y-10 pt-10 lg:grid-cols-2">
            {highlights.length === 0 && places.length === 0 && (
              <Section
                id="marks-title"
                title={`${UI.articleMarks} ve yer imleri`}
                className="lg:col-span-2"
              >
                <p className="max-w-2xl font-sans text-sm leading-relaxed text-text-muted">
                  {UI.howMarksArrive}
                </p>
              </Section>
            )}

            {highlights.length > 0 && (
              <Section id="highlights-title" title={UI.articleMarks}>
                <LongList items={highlights} first={6} className="flex flex-col gap-2">
                  {(highlight) => {
                    const article = byId.get(highlight.articleId)!;
                    return (
                      <li key={highlight.id}>
                        <Link
                          href={`${addressOf(article)}?highlight=${highlight.id}`}
                          className="block border-l-2 border-border-strong py-2 pl-4 transition-colors hover:border-accent"
                        >
                          <span className="line-clamp-3 font-serif text-base leading-relaxed text-text">
                            “{highlight.exactText.trim()}”
                          </span>
                          <span className="mt-1 block font-sans text-xs text-text-muted">
                            {article.title} · {formatDate(highlight.createdAt)}
                          </span>
                        </Link>
                      </li>
                    );
                  }}
                </LongList>
              </Section>
            )}

            {places.length > 0 && (
              <Section id="saved-places-title" title={UI.bookmarks}>
                <LongList items={places} first={6} className="divide-y divide-border">
                  {(place) => {
                    const article = byId.get(place.articleId)!;
                    return (
                      <li key={place.articleId}>
                        <Link href={`${addressOf(article)}?place=1`} className={listRow}>
                          <span className="font-sans text-xs tabular-nums text-text-muted">
                            {pad(article.readingOrder)}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block font-serif text-base font-semibold leading-snug transition-colors group-hover:text-accent">
                              {article.title}
                            </span>
                            <span className="mt-0.5 line-clamp-2 font-serif text-sm leading-relaxed text-text-muted">
                              {place.previewText}
                            </span>
                          </span>
                          <span className="shrink-0 font-sans text-xs text-text-muted">
                            {formatDate(place.clientUpdatedAt)}
                          </span>
                        </Link>
                      </li>
                    );
                  }}
                </LongList>
              </Section>
            )}

            {recentRest.length > 0 && (
              <Section id="recent-title" title="Son okunanlar" className="lg:col-span-2">
                <ol className="grid sm:grid-cols-2 sm:gap-x-12">
                  {recentRest.slice(0, 6).map((entry) => {
                    const article = byId.get(articleIdOf(entry.articleId))!;
                    const view = isOzetUnit(entry.articleId) ? "ozet" : "tam";
                    const percent = Math.round(entry.scrollRatio * 100);
                    return (
                      <li key={article.articleId} className="border-t border-border">
                        <Link href={recordHref(entry.articleId, article)} className={listRow}>
                          <span className="font-sans text-xs tabular-nums text-text-muted">
                            {pad(article.readingOrder)}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="line-clamp-2 font-serif text-base font-semibold leading-snug transition-colors group-hover:text-accent">
                              {article.title}
                            </span>
                            <span className="mt-0.5 block font-sans text-xs tabular-nums text-text-muted">
                              {[
                                seriesTitleOf(article),
                                view === "ozet" && UI.ozetView,
                                entry.completed
                                  ? UI.markedComplete
                                  : percent > 0 && UI.percentRead(percent),
                              ]
                                .filter(Boolean)
                                .join(" · ")}
                            </span>
                          </span>
                          <span className="shrink-0 font-sans text-xs text-text-muted">
                            {formatDate(entry.lastReadAt)}
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ol>
              </Section>
            )}
          </div>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}

export function ReaderDashboard(props: DashboardProps) {
  return (
    <ReaderPreferencesProvider>
      <ReaderDataProvider workspaceId={props.workspaceId}>
        <DashboardContent {...props} />
      </ReaderDataProvider>
    </ReaderPreferencesProvider>
  );
}
