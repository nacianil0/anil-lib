"use client";

import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import { Highlighter, Trash2 } from "lucide-react";
import { UI } from "@/lib/content/labels";
import { focusInPlace } from "@/lib/focus";
import {
  ANCHOR_BLOCK_SELECTOR,
  globalOffset,
  resolveTextAnchor,
  serializeTextAnchor,
} from "@/lib/highlights/text-anchor";
import type { HighlightRecord } from "@/lib/reader-data/schema";
import { useReaderData } from "@/lib/reader-data/use-reader-data";
import { TOOLBAR_OFFSET_PX } from "@/lib/reader/version";
import { useMediaQuery } from "@/lib/use-media-query";
import { cn } from "@/lib/utils";

/** A selection counts once it has stood still this long; a phone's handles move in steps. */
const SETTLED_MS = 250;
const BUTTON = { width: 136, height: 40 };

type Spot = { left: number; top: number };

/** The words chosen, and the mark already on exactly these words, if there is one. */
type Choice = { range: Range; mark: HighlightRecord | null };

/**
 * Above the selected words, or under them where the toolbar leaves no room. Null while they
 * are out of sight: scrolled away, or on another page of the paged layout.
 */
function besideSelection(range: Range, frame: HTMLElement | null): Spot | null {
  const rect = range.getBoundingClientRect();
  const view = frame?.getBoundingClientRect();
  const visible =
    rect.bottom > TOOLBAR_OFFSET_PX &&
    rect.top < window.innerHeight &&
    (!view?.width || (rect.right > view.left && rect.left < view.right));
  if (!visible) return null;
  const above = rect.top - BUTTON.height - 6;
  return {
    left: Math.min(
      window.innerWidth - BUTTON.width - 8,
      Math.max(8, rect.left + rect.width / 2 - BUTTON.width / 2),
    ),
    top: above >= TOOLBAR_OFFSET_PX ? above : rect.bottom + 6,
  };
}

/**
 * The series reader's way to mark a sentence: select it, press the button. Selecting words
 * that are marked already offers to take the mark back. Beside a mouse
 * the button stands at the selection. By touch it stands at the bottom edge, because the
 * phone's own menu opens over the selected words.
 */
export function MarkAction({
  articleId,
  containerRef,
  onMarked,
  onUnmarked,
}: {
  articleId: string;
  containerRef: RefObject<HTMLElement | null>;
  onMarked: (highlightId: string) => void;
  onUnmarked: (mark: HighlightRecord) => void;
}) {
  const { addHighlight, removeHighlight, highlightsFor } = useReaderData();
  const byTouch = useMediaQuery("(pointer: coarse), (max-width: 767px)");
  const [choice, setChoice] = useState<Choice | null>(null);
  const [spot, setSpot] = useState<Spot | null>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const marksRef = useRef(highlightsFor);
  marksRef.current = highlightsFor;

  const drop = useCallback(() => {
    window.getSelection()?.removeAllRanges();
    setChoice(null);
  }, []);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | null = null;
    let dragging = false;

    function inspect() {
      const root = containerRef.current;
      const selection = window.getSelection();
      const range =
        root && selection && selection.rangeCount === 1 && !selection.isCollapsed
          ? selection.getRangeAt(0).cloneRange()
          : null;
      const anchor = range && serializeTextAnchor(root!, range, { inlineCode: true });
      if (!anchor) {
        setChoice(null);
        return;
      }
      const mark = marksRef.current(articleId).find((candidate) => {
        if (candidate.exactText !== anchor.exactText) return false;
        const found = resolveTextAnchor(root!, candidate);
        return (
          found !== null &&
          globalOffset(root!, found.startContainer, found.startOffset) ===
            globalOffset(root!, range.startContainer, range.startOffset)
        );
      });
      setChoice({ range, mark: mark ?? null });
    }
    function settle() {
      if (timer) clearTimeout(timer);
      if (!dragging) timer = setTimeout(inspect, SETTLED_MS);
    }
    function onPointerDown(event: PointerEvent) {
      dragging = event.pointerType === "mouse" && event.button === 0;
    }
    function onPointerUp() {
      if (!dragging) return;
      dragging = false;
      // The browser settles the selection after this event, not before it.
      if (timer) clearTimeout(timer);
      timer = setTimeout(inspect, 0);
    }
    document.addEventListener("selectionchange", settle);
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("pointerup", onPointerUp);
    document.addEventListener("pointercancel", onPointerUp);
    return () => {
      if (timer) clearTimeout(timer);
      document.removeEventListener("selectionchange", settle);
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("pointerup", onPointerUp);
      document.removeEventListener("pointercancel", onPointerUp);
    };
  }, [articleId, containerRef]);

  // The button follows its words when the page or a wide block scrolls.
  const range = choice?.range;
  useEffect(() => {
    if (!range || byTouch) {
      setSpot(null);
      return;
    }
    const follow = () => setSpot(besideSelection(range, containerRef.current));
    follow();
    window.addEventListener("scroll", follow, { passive: true, capture: true });
    window.addEventListener("resize", follow);
    return () => {
      window.removeEventListener("scroll", follow, { capture: true });
      window.removeEventListener("resize", follow);
    };
  }, [range, byTouch, containerRef]);

  // In the page the button comes after the whole text, so the Tab key is led to it.
  useEffect(() => {
    if (!range) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        drop();
      } else if (
        event.key === "Tab" &&
        !event.shiftKey &&
        document.activeElement !== buttonRef.current
      ) {
        event.preventDefault();
        buttonRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [drop, range]);

  if (!choice || (!byTouch && !spot)) return null;
  const Icon = choice.mark ? Trash2 : Highlighter;

  return (
    <button
      ref={buttonRef}
      type="button"
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-md font-sans font-medium shadow-lg",
        byTouch
          ? "min-h-12 bg-accent-fill px-6 text-base text-white"
          : "fixed z-30 border border-border-strong bg-surface text-sm text-accent hover:border-accent",
      )}
      style={spot && !byTouch ? { ...BUTTON, ...spot } : undefined}
      onMouseDown={(event) => event.preventDefault()}
      onClick={() => {
        const root = containerRef.current;
        const { range, mark } = choice;
        const anchor = root && serializeTextAnchor(root, range, { inlineCode: true });
        const start = range.startContainer;
        const block = (start instanceof Element ? start : start.parentElement)?.closest(
          ANCHOR_BLOCK_SELECTOR,
        );
        drop();
        if (!anchor) return;
        focusInPlace(block);
        if (mark) {
          removeHighlight(mark.id);
          onUnmarked(mark);
        } else {
          onMarked(addHighlight(articleId, anchor));
        }
      }}
    >
      <Icon className="h-4 w-4" aria-hidden="true" />
      {choice.mark ? UI.removeHighlight : UI.markSelection}
    </button>
  );
}
