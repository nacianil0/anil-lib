"use client";

import { Check } from "lucide-react";
import { UI } from "@/lib/content/labels";
import { useReaderProgress } from "@/lib/progress/use-reader-progress";
import type { ReadingView } from "@/lib/reader-data/reading-unit";
import { cn } from "@/lib/utils";

/**
 * Whether this chapter counts as read, and the way to change it. Reading to the end marks
 * it by itself, so the state is said in words and taken back from the same button.
 */
export function ChapterCompletion({
  unitId,
  view,
  className,
}: {
  /** The reading it marks: the chapter's full text, or its summary. */
  unitId: string;
  view: ReadingView;
  className?: string;
}) {
  const { entryOf, setCompleted } = useReaderProgress();
  const completed = entryOf(unitId).completed;

  return (
    <div className={cn("flex items-center font-sans text-sm", className)}>
      <p role="status" className="inline-flex items-center gap-2 font-medium text-text">
        {completed && (
          <>
            <Check className="h-4 w-4 text-accent" strokeWidth={3} aria-hidden="true" />
            {view === "ozet" ? UI.ozetDone : UI.chapterDone}
          </>
        )}
      </p>
      <button
        type="button"
        onClick={() => setCompleted(unitId, !completed)}
        className={cn(
          "inline-flex min-h-11 items-center gap-2 rounded-md text-text-muted transition-colors hover:text-accent",
          completed ? "px-3 text-accent hover:underline" : "-ml-1 px-1",
        )}
      >
        {!completed && (
          <span
            aria-hidden="true"
            className="h-[18px] w-[18px] rounded-full border-2 border-border-strong"
          />
        )}
        {completed ? UI.undo : view === "ozet" ? UI.markOzetComplete : UI.markComplete}
      </button>
    </div>
  );
}
