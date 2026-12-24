"use client";

import { useRef } from "react";
import { cn } from "@/lib/utils";

export type Segment<T extends string> = { value: T; label: string };

const STEPS: Record<string, number> = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 };

/**
 * The one control for picking one of a few, on every screen: the chapter's two views and
 * the reading preferences look and answer alike (its drawing is `.segmented` in globals.css).
 * One stop for the Tab key; the arrow keys move the choice and go around the ends.
 */
export function Segmented<T extends string>({
  label,
  value,
  options,
  onChoose,
  asButtons = false,
  className,
}: {
  label: string;
  value: T;
  options: readonly Segment<T>[];
  /** `byPointer` is false for a press of Enter, Space or an arrow key. */
  onChoose: (value: T, byPointer: boolean) => void;
  /** The archive's settings have always announced their choices as buttons, and still do. */
  asButtons?: boolean;
  className?: string;
}) {
  const groupRef = useRef<HTMLDivElement>(null);
  const chosen = Math.max(
    0,
    options.findIndex((option) => option.value === value),
  );

  return (
    <div
      ref={groupRef}
      role={asButtons ? "group" : "radiogroup"}
      aria-label={label}
      className={cn("segmented", className)}
    >
      {options.map((option, index) => (
        <button
          key={option.value}
          type="button"
          {...(asButtons
            ? { "aria-pressed": option.value === value }
            : { role: "radio", "aria-checked": option.value === value })}
          tabIndex={index === chosen ? 0 : -1}
          data-value={option.value}
          // A press of Enter or Space arrives as a click no pointer made.
          onClick={(event) => onChoose(option.value, event.detail > 0)}
          onKeyDown={(event) => {
            const step = STEPS[event.key];
            if (!step) return;
            // Handled here: the paged layout must not turn a page as well.
            event.preventDefault();
            const next = (index + step + options.length) % options.length;
            (groupRef.current?.children[next] as HTMLElement | undefined)?.focus();
            onChoose(options[next].value, false);
          }}
        >
          <span data-label={option.label}>{option.label}</span>
        </button>
      ))}
    </div>
  );
}
