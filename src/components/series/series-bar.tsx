import { cn } from "@/lib/utils";
import { UI } from "@/lib/content/labels";
import type { SeriesReading } from "@/lib/reader/series-view";

/**
 * How much of a series is read, as one line and in words. Only what is published counts, so
 * a reader who has read everything there is sees a full bar.
 */
export function SeriesBar({
  reading,
  total,
  className,
}: {
  reading: SeriesReading;
  total: number;
  className?: string;
}) {
  const { completed, inProgress, completedElsewhere, countsOzet, view } = reading;
  const elsewhere = view === "ozet" ? UI.finishedInFull : UI.finishedInOzet;
  return (
    <div className={cn("font-sans text-sm text-text-muted", className)}>
      <div className="h-1 overflow-hidden rounded-full bg-border-strong" aria-hidden="true">
        <div
          className="h-full bg-accent-fill"
          style={{ width: `${total > 0 ? (completed / total) * 100 : 0}%` }}
        />
      </div>
      <p className="mt-2 flex flex-wrap gap-x-4 tabular-nums">
        <span>
          {countsOzet
            ? UI.ozetSeriesProgress(completed, total)
            : UI.seriesProgress(completed, total)}
        </span>
        {inProgress > 0 && <span>{UI.inProgressCount(inProgress)}</span>}
        {completedElsewhere > 0 && <span>{elsewhere(completedElsewhere)}</span>}
      </p>
    </div>
  );
}
