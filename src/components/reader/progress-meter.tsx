"use client";

import { UI } from "@/lib/content/labels";
import type { ArticleDescriptor } from "@/lib/content/types";
import { useReaderProgress } from "@/lib/progress/use-reader-progress";
import { unitOf, type ReadingView } from "@/lib/reader-data/reading-unit";

export function ProgressMeter({
  articles,
  view = "tam",
}: {
  articles: ArticleDescriptor[];
  view?: ReadingView;
}) {
  const { completedCount } = useReaderProgress();
  const total = articles.length;
  const done = completedCount(articles.map((article) => unitOf(article, view)));
  const percent = total > 0 ? Math.round((done / total) * 100) : 0;
  const summary = view === "ozet" ? UI.ozetProgress(done, total) : UI.progressSummary(done, total);

  return (
    <div className="px-[14px] pb-2.5 pt-3.5">
      <div className="flex items-baseline justify-between gap-2">
        <span className="font-sans text-[10.5px] font-medium uppercase leading-none tracking-[0.08em] text-text-muted">
          {summary}
        </span>
        <span className="font-sans text-[10.5px] tabular-nums leading-none text-text-muted">
          %{percent}
        </span>
      </div>
      <div
        className="mt-2 h-[3px] w-full overflow-hidden bg-border"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        aria-label={summary}
      >
        <div
          className="h-full bg-accent-fill transition-[width] duration-300 ease-out"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
