"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { toolbarButton } from "@/components/ui/classes";
import { UI } from "@/lib/content/labels";
import type { AdjacentArticle } from "@/lib/content/types";
import type { ReadingView } from "@/lib/reader-data/reading-unit";
import { withView } from "@/lib/reader/reading-view";
import { usePageKeys } from "@/lib/reader-layout/use-page-keys";
import { cn } from "@/lib/utils";
import { ChapterCompletion } from "./chapter-completion";

/** Never `disabled`: turning to the last page would take the focus off its own button. */
const TURN =
  "inline-flex h-11 w-11 items-center justify-center rounded-md text-text-muted transition-colors hover:bg-surface-muted hover:text-text aria-disabled:cursor-not-allowed aria-disabled:opacity-35";

/**
 * The row under the paged columns: the page turns, and at the chapter's two ends what the
 * flowing layout has under its text. A key only ever turns pages; leaving the chapter is a
 * link the reader presses.
 */
export function SeriesPager({
  pageIndex,
  pageCount,
  onPrevious,
  onNext,
  unitId,
  view,
  linkView,
  prev,
  next,
  basePath,
  meta,
}: {
  pageIndex: number;
  pageCount: number;
  onPrevious: () => void;
  onNext: () => void;
  unitId: string;
  view: ReadingView;
  linkView: ReadingView;
  prev: AdjacentArticle;
  next: AdjacentArticle;
  basePath: string;
  /** Level and reading time, which the flowing layout says under the title. */
  meta: string;
}) {
  const isFirst = pageIndex <= 0;
  const isLast = pageIndex >= pageCount - 1;
  usePageKeys({ atStart: isFirst, atEnd: isLast, onPrevious, onNext, fromControls: true });
  const completion = <ChapterCompletion unitId={unitId} view={view} />;

  return (
    <div className="reader-pager mt-1 grid min-h-11 grid-cols-[1fr_auto_1fr] items-center gap-4 font-sans text-sm">
      <div className="flex min-w-0">
        {isFirst && prev && (
          <ChapterLink direction="prev" to={prev} basePath={basePath} view={linkView} />
        )}
        {isLast && !isFirst && completion}
      </div>

      <nav aria-label="Sayfa gezintisi" className="flex items-center gap-1">
        <button
          type="button"
          aria-label={UI.previousPage}
          title={UI.previousPage}
          aria-disabled={isFirst || undefined}
          onClick={isFirst ? undefined : onPrevious}
          className={TURN}
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>
        <span
          aria-live="polite"
          className="min-w-24 text-center text-[13px] tabular-nums text-text-muted"
        >
          {UI.pagePosition(pageIndex + 1, pageCount)}
        </span>
        <button
          type="button"
          aria-label={UI.nextPage}
          title={UI.nextPage}
          aria-disabled={isLast || undefined}
          onClick={isLast ? undefined : onNext}
          className={TURN}
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </nav>

      <div className="flex min-w-0 items-center justify-end gap-3">
        {isFirst && isLast && completion}
        {isFirst && !isLast && <p className="truncate text-[13px] text-text-muted">{meta}</p>}
        {isLast && next && (
          <ChapterLink direction="next" to={next} basePath={basePath} view={linkView} />
        )}
      </div>
    </div>
  );
}

function ChapterLink({
  direction,
  to,
  basePath,
  view,
}: {
  direction: "prev" | "next";
  to: NonNullable<AdjacentArticle>;
  basePath: string;
  view: ReadingView;
}) {
  const isNext = direction === "next";
  const name = isNext ? UI.nextChapterLabel : UI.previousChapter;
  return (
    <Link
      href={withView(`${basePath}/${to.slug}`, view)}
      rel={direction}
      aria-label={`${name}: ${to.title}`}
      title={`${name}: ${to.title}`}
      className={cn(
        toolbarButton,
        isNext ? "-mr-2.5 font-semibold text-accent hover:text-accent" : "-ml-2.5",
      )}
    >
      {!isNext && <ArrowLeft className="h-4 w-4" aria-hidden="true" />}
      {name}
      {isNext && <ArrowRight className="h-4 w-4" aria-hidden="true" />}
    </Link>
  );
}
