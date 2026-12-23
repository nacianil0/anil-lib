"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { UI } from "@/lib/content/labels";
import { usePageKeys } from "@/lib/reader-layout/use-page-keys";

export function ReaderPager({
  pageIndex,
  pageCount,
  onPrevious,
  onNext,
}: {
  pageIndex: number;
  pageCount: number;
  onPrevious: () => void;
  onNext: () => void;
}) {
  const atStart = pageIndex <= 0;
  const atEnd = pageIndex >= pageCount - 1;

  usePageKeys({ atStart, atEnd, onPrevious, onNext });

  return (
    <nav
      aria-label="Sayfa gezintisi"
      className="reader-pager mt-4 flex items-center justify-center gap-3 font-sans"
    >
      <button
        type="button"
        aria-label={UI.previousPage}
        disabled={atStart}
        onClick={onPrevious}
        className="rounded-md border border-border p-1.5 text-text-muted transition-colors hover:border-border-strong hover:bg-surface-muted hover:text-text disabled:cursor-not-allowed disabled:opacity-35"
      >
        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
      </button>
      <span
        aria-live="polite"
        className="min-w-20 text-center font-mono text-2xs tabular-nums text-text-muted"
      >
        {UI.pagePosition(pageIndex + 1, pageCount)}
      </span>
      <button
        type="button"
        aria-label={UI.nextPage}
        disabled={atEnd}
        onClick={onNext}
        className="rounded-md border border-border p-1.5 text-text-muted transition-colors hover:border-border-strong hover:bg-surface-muted hover:text-text disabled:cursor-not-allowed disabled:opacity-35"
      >
        <ChevronRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </nav>
  );
}
