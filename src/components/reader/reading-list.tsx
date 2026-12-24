"use client";

import { useMemo } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { CATEGORY_LABELS, STATUS_LABELS, pad, UI } from "@/lib/content/labels";
import type { ArticleDescriptor, ReadingStatus } from "@/lib/content/types";
import { groupByPhase, type PhaseOutline } from "@/lib/content/series-progress";
import { useReaderProgress } from "@/lib/progress/use-reader-progress";
import { readBeforeRevision } from "@/lib/content/revision";
import { unitOf, type ReadingView } from "@/lib/reader-data/reading-unit";
import { chapterStatusIn } from "@/lib/reader/series-view";
import { useChapterHref } from "@/lib/reader/use-chapter-href";
import { groupByBatchAndCategory } from "./reading-list-groups";

function StatusMark({ status }: { status: ReadingStatus }) {
  return (
    <span className="flex h-4 w-4 items-center justify-center" aria-hidden="true">
      {status === "completed" && <Check className="h-3.5 w-3.5 text-accent" strokeWidth={2.5} />}
      {status === "in-progress" && <span className="h-1.5 w-1.5 rounded-full bg-cool" />}
    </span>
  );
}

type Props = {
  articles: ArticleDescriptor[];
  currentArticleId: string;
  onNavigate?: () => void;
  idPrefix?: string;
  basePath?: string;
  /**
   * The series roadmap's phases. When given, the list follows the structure the
   * reader sees on the series page; without it (the archive) it keeps the
   * classification batches.
   */
  phases?: PhaseOutline[];
  /** The view the reader is in: rows open it, and show what was read in it. */
  view?: ReadingView;
};

function ArticleItem({
  article,
  isActive,
  href,
  status,
  onNavigate,
  view,
}: {
  article: ArticleDescriptor;
  isActive: boolean;
  href: string;
  status: ReadingStatus;
  onNavigate?: () => void;
  view: ReadingView;
}) {
  const { entryOf } = useReaderProgress();
  const unitId = unitOf(article, view);
  // A revision is made to the full text; a summary is approved against it before it goes out.
  const revisedSinceRead =
    unitId === article.articleId && readBeforeRevision(entryOf(unitId), article.revisedAt);
  return (
    <li className="relative">
      {/* No prefetch: every visible row used to ask the server to render its chapter
          (eighteen dynamic renders per page view) for a route it cannot cache. */}
      <Link
        href={href}
        prefetch={false}
        aria-current={isActive ? "page" : undefined}
        onClick={onNavigate}
        // Portal's row: flat, full width, 14px in from the edge; the current chapter
        // is a soft accent wash with a 2px accent pin on its leading edge.
        className={cn(
          "touch group relative grid min-h-9 grid-cols-[1.25rem_1fr_1rem] items-start gap-x-[9px] px-[14px] py-[9px] font-sans text-[13px] leading-[1.35] transition-colors focus-visible:outline-offset-[-2px]",
          isActive
            ? "bg-accent-soft font-medium text-text before:absolute before:inset-y-0 before:left-0 before:w-[2px] before:bg-accent before:content-['']"
            : "text-text-muted hover:bg-surface hover:text-text",
        )}
      >
        <span
          className={cn(
            "pt-px text-[11px] tabular-nums",
            isActive ? "text-accent" : "text-text-muted",
          )}
        >
          {pad(article.readingOrder)}
        </span>
        <span>
          {article.title}
          {revisedSinceRead && (
            <span
              className="ml-1.5 whitespace-nowrap font-sans text-2xs font-medium text-accent"
              title={UI.revisionMarkLong}
            >
              <span aria-hidden="true">{UI.revisionMark}</span>
              <span className="sr-only">{UI.revisionMarkLong}</span>
            </span>
          )}
        </span>
        <StatusMark status={status} />
        <span className="sr-only">{STATUS_LABELS[status]}</span>
      </Link>
    </li>
  );
}

export function ReadingList({
  articles,
  currentArticleId,
  onNavigate,
  idPrefix = "spine",
  basePath = "/read",
  phases,
  view = "tam",
}: Props) {
  const { statusOf } = useReaderProgress();
  const statusIn = chapterStatusIn(articles, view, statusOf);
  const chapterHref = useChapterHref(basePath, view);
  const phaseGroups = useMemo(
    () => (phases && phases.length > 0 ? groupByPhase(articles, phases) : null),
    [articles, phases],
  );
  const batches = useMemo(
    () => (phaseGroups ? [] : groupByBatchAndCategory(articles)),
    [articles, phaseGroups],
  );

  if (phaseGroups) {
    return (
      <nav aria-label={UI.phaseListAriaLabel} className="pb-2">
        <div className="flex flex-col gap-3.5">
          {phaseGroups.map((group) => {
            const done = group.articles.filter(
              (article) => statusIn(article.articleId) === "completed",
            ).length;
            return (
              // Not a region and not a heading: on a wide screen the list comes before the
              // chapter, whose own title would then be the fifteenth in the page. The
              // list's name says the phase and how far it is.
              <section key={group.phase.id}>
                <div className="px-[14px] pb-[5px] font-sans" aria-hidden="true">
                  <span className="flex items-baseline justify-between gap-3">
                    <span className="text-[10.5px] font-medium uppercase leading-none tracking-[0.08em] text-accent">
                      {UI.phase(group.number)}
                    </span>
                    <span className="text-[10.5px] tabular-nums leading-none text-text-muted">
                      {done} / {group.articles.length}
                    </span>
                  </span>
                  <span className="mt-1.5 block text-xs font-medium leading-snug text-text">
                    {group.phase.title}
                  </span>
                </div>
                <ol
                  aria-label={`${UI.phase(group.number)}: ${group.phase.title} — ${UI.phaseProgress(done, group.articles.length)}`}
                  className="flex flex-col"
                >
                  {group.articles.map((article) => (
                    <ArticleItem
                      key={article.articleId}
                      article={article}
                      isActive={article.articleId === currentArticleId}
                      href={chapterHref(article.slug)}
                      status={statusIn(article.articleId)}
                      onNavigate={onNavigate}
                      view={view}
                    />
                  ))}
                </ol>
              </section>
            );
          })}
        </div>
      </nav>
    );
  }

  return (
    <nav aria-label={UI.batchAriaLabel} className="pb-2">
      <div className="flex flex-col gap-5">
        {batches.map((batchGroup) => (
          <div key={`batch-${batchGroup.batch}`} className="flex flex-col gap-3.5">
            <h2
              aria-label={UI.batchHeader(batchGroup.batch, batchGroup.articleCount)}
              className="px-[14px] font-sans text-xs font-medium text-text-muted"
            >
              <span className="inline-flex items-baseline gap-1.5" aria-hidden="true">
                <span>{UI.classification}</span>
                <span className="font-mono text-[0.68rem] font-semibold tabular-nums tracking-[0.08em] text-text">
                  {pad(batchGroup.batch)}
                </span>
                <span>·</span>
                <span>{UI.articleCount(batchGroup.articleCount)}</span>
              </span>
            </h2>

            {batchGroup.categories.map((group) => (
              <section
                key={group.key}
                aria-labelledby={`${idPrefix}-batch-${batchGroup.batch}-${group.key}`}
              >
                <h3
                  id={`${idPrefix}-batch-${batchGroup.batch}-${group.key}`}
                  className="px-[14px] pb-[5px] font-sans text-[10.5px] font-medium uppercase leading-none tracking-[0.08em] text-text-muted"
                >
                  {CATEGORY_LABELS[group.category]}
                </h3>
                <ol className="flex flex-col">
                  {group.articles.map((article) => (
                    <ArticleItem
                      key={article.articleId}
                      article={article}
                      isActive={article.articleId === currentArticleId}
                      href={`${basePath}/${article.slug}`}
                      status={statusIn(article.articleId)}
                      onNavigate={onNavigate}
                      view={view}
                    />
                  ))}
                </ol>
              </section>
            ))}
          </div>
        ))}
      </div>
    </nav>
  );
}
