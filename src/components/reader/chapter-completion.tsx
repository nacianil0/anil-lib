"use client";

import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import { UI } from "@/lib/content/labels";
import { useReaderProgress } from "@/lib/progress/use-reader-progress";
import type { ReadingView } from "@/lib/reader-data/reading-unit";
import { cn } from "@/lib/utils";

const DONE = {
  tam: { before: UI.chapterDone, atEnd: UI.chapterDoneAtEnd },
  ozet: { before: UI.ozetDone, atEnd: UI.ozetDoneAtEnd },
};

/**
 * Whether this chapter counts as read, and the way to change it. Reading to the end marks
 * it by itself, so the state is said in words, with its reason when it has just come about,
 * and taken back from the same button.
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
  const { ready, entryOf, setCompleted } = useReaderProgress();
  const completed = entryOf(unitId).completed;
  /** What the button last set, or what was found here; a change to it came from reading. */
  const knownRef = useRef<{ unitId: string; completed: boolean } | null>(null);
  const [atEnd, setAtEnd] = useState(false);
  useEffect(() => {
    if (!ready) return;
    const known = knownRef.current;
    knownRef.current = { unitId, completed };
    if (known?.unitId !== unitId) setAtEnd(false);
    else if (known.completed !== completed) setAtEnd(completed);
  }, [ready, unitId, completed]);

  const press = () => {
    knownRef.current = { unitId, completed: !completed };
    setAtEnd(false);
    setCompleted(unitId, !completed);
  };

  return (
    <div className={cn("flex items-center font-sans text-sm", className)}>
      <p role="status" className="inline-flex items-center gap-2 font-medium text-text">
        {completed && (
          <>
            <Check className="h-4 w-4 text-accent" strokeWidth={3} aria-hidden="true" />
            {DONE[view][atEnd ? "atEnd" : "before"]}
          </>
        )}
      </p>
      <button
        type="button"
        onClick={press}
        className={cn(
          "inline-flex min-h-11 items-center gap-2 rounded-md text-text-muted transition-colors hover:text-accent",
          completed ? "shrink-0 px-3 text-accent hover:underline" : "-ml-1 px-1",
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
