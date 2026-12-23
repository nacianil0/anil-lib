"use client";

import { useEffect } from "react";

const CONTROLS = "a, button, summary, [role='button']";
/**
 * Inside a panel or the figure viewer the arrows belong to it; turning the page behind an
 * open dialog would move the text the reader is not looking at. A wide code block or table
 * the reader has focused keeps them too: they scroll it.
 */
const OWNERS =
  "input, select, textarea, [contenteditable='true'], [role='dialog'], [data-scroll-region]";

/**
 * The paged frame never scrolls, so the keys that would normally move down the
 * article have to turn pages instead — otherwise they would silently do nothing.
 */
const PREVIOUS_KEYS = new Set(["ArrowLeft", "ArrowUp", "PageUp"]);
const NEXT_KEYS = new Set(["ArrowRight", "ArrowDown", "PageDown", " "]);

export function usePageKeys({
  atStart,
  atEnd,
  onPrevious,
  onNext,
  fromControls = false,
}: {
  atStart: boolean;
  atEnd: boolean;
  onPrevious: () => void;
  onNext: () => void;
  /**
   * Whether the keys also turn pages while a button or a link has the focus, as it does
   * after every press of one. Space is left to the control, which it activates.
   */
  fromControls?: boolean;
}) {
  useEffect(() => {
    function isTaken(event: KeyboardEvent): boolean {
      if (!(event.target instanceof HTMLElement)) return false;
      if (event.target.closest(OWNERS)) return true;
      return (!fromControls || event.key === " ") && event.target.closest(CONTROLS) !== null;
    }
    function onKeyDown(event: KeyboardEvent) {
      if (
        event.defaultPrevented ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey
      ) {
        return;
      }
      if (isTaken(event) || window.getSelection()?.toString()) return;
      if (PREVIOUS_KEYS.has(event.key) && !atStart) {
        event.preventDefault();
        onPrevious();
      }
      if (NEXT_KEYS.has(event.key) && !atEnd) {
        event.preventDefault();
        onNext();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [atEnd, atStart, fromControls, onNext, onPrevious]);
}
