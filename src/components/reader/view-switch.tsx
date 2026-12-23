"use client";

import { useRef } from "react";
import { UI } from "@/lib/content/labels";
import type { ReadingView } from "@/lib/reader-data/reading-unit";

const VIEWS: { value: ReadingView; label: string }[] = [
  { value: "ozet", label: UI.ozetView },
  { value: "tam", label: UI.fullView },
];
const MOVES = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

/**
 * The chapter's two views, by name, with the open one marked. Which half looks chosen comes
 * from the page attribute the head script sets, not from React, so it is right from the
 * first paint (see `.view-switch` in globals.css).
 */
export function ViewSwitch({
  view,
  onChoose,
}: {
  view: ReadingView;
  onChoose: (view: ReadingView, byPointer: boolean) => void;
}) {
  const groupRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={groupRef} role="radiogroup" aria-label={UI.viewSwitch} className="view-switch">
      {VIEWS.map(({ value, label }) => (
        <button
          key={value}
          type="button"
          role="radio"
          aria-checked={view === value}
          tabIndex={view === value ? 0 : -1}
          data-view={value}
          // A press of Enter or Space arrives as a click no pointer made.
          onClick={(event) => onChoose(value, event.detail > 0)}
          onKeyDown={(event) => {
            if (!MOVES.has(event.key)) return;
            // Handled here: the paged layout must not turn a page as well.
            event.preventDefault();
            // Two choices, so every arrow leads to the other one.
            const other = value === "ozet" ? "tam" : "ozet";
            groupRef.current?.querySelector<HTMLElement>(`[data-view="${other}"]`)?.focus();
            onChoose(other, false);
          }}
        >
          <span>{label}</span>
        </button>
      ))}
    </div>
  );
}
