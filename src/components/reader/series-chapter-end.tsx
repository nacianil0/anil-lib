"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { buttonPrimary } from "@/components/ui/classes";
import { pad, UI } from "@/lib/content/labels";
import type { AdjacentArticle } from "@/lib/content/types";
import type { ReadingView } from "@/lib/reader-data/reading-unit";
import { useReaderData } from "@/lib/reader-data/use-reader-data";
import { withView } from "@/lib/reader/reading-view";
import { cn } from "@/lib/utils";
import { ChapterCompletion } from "./chapter-completion";
import { SyncLine } from "./sync-status";

const QUIET_LINK =
  "inline-flex min-h-11 min-w-0 items-center gap-2 rounded-md text-text-muted transition-colors hover:text-accent";
/** The one action the end of a chapter asks for, with room for a whole title. */
const MAIN_LINK = cn(buttonPrimary, "max-w-full justify-between py-2.5 text-left max-sm:w-full");

/**
 * Where a chapter of a series ends: what the reader has just finished, the chapter that
 * comes next and the ways back. The same block at every width, in the flowing layout; the
 * paged one has no room under its columns and keeps these beside the pager.
 */
export function SeriesChapterEnd({
  unitId,
  view,
  linkView,
  prev,
  next,
  basePath,
  homeHref,
}: {
  unitId: string;
  view: ReadingView;
  /** The view the neighbouring chapters open in. */
  linkView: ReadingView;
  prev: AdjacentArticle;
  next: AdjacentArticle;
  basePath: string;
  homeHref?: string;
}) {
  const { mode } = useReaderData();

  return (
    <section aria-labelledby="chapter-end-title" className="chapter-end">
      <ChapterCompletion unitId={unitId} view={view} />

      <h2 id="chapter-end-title" className="mt-6 text-sm font-semibold text-text">
        {next ? UI.nextChapterLabel : UI.chapterEnd}
      </h2>
      <nav aria-label={UI.chapterNavigation} className="mt-2 flex flex-col items-start text-sm">
        {next ? (
          <Link
            href={withView(`${basePath}/${next.slug}`, linkView)}
            rel="next"
            className={MAIN_LINK}
          >
            <span>
              <span className="tabular-nums">{pad(next.readingOrder)}</span> · {next.title}
            </span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
        ) : (
          <>
            <p className="mb-3 text-text-muted">{UI.lastChapter}</p>
            {homeHref && (
              <Link href={homeHref} className={MAIN_LINK}>
                {UI.backToRoadmap}
              </Link>
            )}
          </>
        )}
        {prev && (
          <Link
            href={withView(`${basePath}/${prev.slug}`, linkView)}
            rel="prev"
            className={cn(QUIET_LINK, "mt-3 max-w-full")}
          >
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="py-1.5">{`${UI.previousChapter}: ${prev.title}`}</span>
          </Link>
        )}
        {next && homeHref && (
          <Link href={homeHref} className={cn(QUIET_LINK, !prev && "mt-3")}>
            {UI.backToRoadmap}
          </Link>
        )}
      </nav>

      {mode === "local" && <SyncLine className="mt-4 border-t border-border pt-3" />}
    </section>
  );
}
