"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { readPreferences } from "@/lib/preferences/storage";
import { useReaderPreferences } from "@/lib/preferences/use-reader-preferences";
import {
  applyViewAttribute,
  resolveView,
  VIEW_PARAM,
  viewOfEntry,
  type ReadingView,
} from "./reading-view";

/** On an entry added by the switch: the entry before it is the same chapter's other view. */
const CAME_FROM_SWITCH = "gorunumGecisi";

let steppedSinceLoad = false;
if (typeof window !== "undefined") {
  window.addEventListener("popstate", () => {
    steppedSinceLoad = true;
  });
}

/**
 * Whether Back or Forward led to the entry a chapter opens on. A new entry carries no view yet;
 * one that does was shown before, and is on screen again by such a step or by a reload.
 */
function cameByStep(): boolean {
  if (!viewOfEntry(window.history.state)) return false;
  if (steppedSinceLoad) return true;
  const [load] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
  return load?.type === "back_forward";
}

function openedView(): ReadingView {
  return resolveView({
    state: window.history.state,
    search: window.location.search,
    hash: window.location.hash,
    preference: readPreferences().readingView,
  });
}

/** Notes the view on the entry itself, beside whatever the router keeps there. */
function stampEntry(view: ReadingView): void {
  const state = window.history.state as Record<string, unknown> | null;
  if (state?.[VIEW_PARAM] === view) return;
  window.history.replaceState({ ...state, [VIEW_PARAM]: view }, "");
}

/** What names a saved place or a mark in an address. */
const SPOT_PARAMS = ["place", "highlight"];

/**
 * Takes a saved place or a mark out of the address once the reader has been brought to it.
 * Left there, every reload would bring them back to it from wherever they have read to since.
 */
export function leaveSpotBehind(): void {
  const url = new URL(window.location.href);
  if (!SPOT_PARAMS.some((name) => url.searchParams.has(name))) return;
  for (const name of SPOT_PARAMS) url.searchParams.delete(name);
  // With its own mark in the state the router takes the call for one of its own, does not note
  // the new address and later puts the old one back. It adds the mark again by itself.
  const { __NA: _router, ...state } = (window.history.state ?? {}) as Record<string, unknown>;
  window.history.replaceState(state, "", `${url.pathname}${url.search}${url.hash}`);
}

/** The same chapter's address in the other view, without the parts that named a spot in it. */
function addressIn(view: ReadingView): string {
  const url = new URL(window.location.href);
  url.hash = "";
  for (const name of SPOT_PARAMS) url.searchParams.delete(name);
  if (view === "ozet") url.searchParams.set(VIEW_PARAM, view);
  else url.searchParams.delete(VIEW_PARAM);
  return `${url.pathname}${url.search}`;
}

/**
 * Which of a chapter's two bodies the reader is in. The switch changes the reader's
 * preference; opening a link does not. Back and Forward, within a chapter or from another one,
 * only show the view of their entry: it becomes the preference once the reader reads on in it
 * (`readOn`), so stepping back through a chapter to leave it changes nothing. A reload is no
 * such step: it shows the same view again and leaves the preference as it was.
 *
 * Switching adds one history entry, so Back returns to the view the reader came from.
 * Switching again goes back to that entry rather than adding a third: however often the
 * reader looks something up in the other view, leaving the chapter takes one more step.
 */
export function useReadingView({
  enabled = true,
  articleId,
  hasOzet,
  onLeave,
  onHistoryStep,
}: {
  /** Off in the archive, whose articles have one body. */
  enabled?: boolean;
  articleId: string;
  /** Without a summary the full text is shown, whatever was asked for. */
  hasOzet: boolean;
  /** Called while the view being left is still on screen, to note the reader's place in it. */
  onLeave: () => void;
  /**
   * Called after Back or Forward led to the other view. The browser then scrolls to the
   * offset it kept for that entry, which was measured before any later change of layout.
   */
  onHistoryStep: () => void;
}) {
  const { updatePreference } = useReaderPreferences();
  const [requested, setRequested] = useState<ReadingView>("tam");
  const [resolved, setResolved] = useState(!enabled);
  const [announcement, setAnnouncement] = useState<ReadingView | null>(null);
  const requestedRef = useRef<ReadingView>("tam");
  const steppingBackRef = useRef(false);
  /** A view Back or Forward opened, in which the reader has not read on yet. */
  const openedByStepRef = useRef<ReadingView | null>(null);
  const openedArticleRef = useRef<string | null>(null);
  const onLeaveRef = useRef(onLeave);
  onLeaveRef.current = onLeave;
  const onHistoryStepRef = useRef(onHistoryStep);
  onHistoryStepRef.current = onHistoryStep;

  const show = useCallback((view: ReadingView) => {
    requestedRef.current = view;
    applyViewAttribute(view);
    setRequested(view);
  }, []);

  /** The reader reads on in the view on screen, or goes on to another chapter from it. */
  const readOn = useCallback(() => {
    const view = openedByStepRef.current;
    openedByStepRef.current = null;
    if (view) updatePreference("readingView", view);
  }, [updatePreference]);

  // Before the first paint of this chapter: a client navigation runs no head script.
  useLayoutEffect(() => {
    if (!enabled) return;
    const view = openedView();
    // Run again for the same opening, the effect finds its own mark on the entry.
    if (openedArticleRef.current !== articleId) {
      openedArticleRef.current = articleId;
      const byStep = hasOzet && cameByStep() && view !== (readPreferences().readingView ?? "tam");
      openedByStepRef.current = byStep ? view : null;
    }
    stampEntry(view);
    show(view);
    setAnnouncement(null);
    setResolved(true);
  }, [enabled, articleId, hasOzet, show]);

  useEffect(() => {
    if (!enabled) return;
    const { pathname } = window.location;
    function onPopState() {
      if (window.location.pathname !== pathname) {
        // On their way out. The browser may scroll for the next entry with this one still up.
        openedByStepRef.current = null;
        return;
      }
      const view = openedView();
      stampEntry(view);
      if (view === requestedRef.current) {
        // Arrived at the entry the switch stepped back to; its view is already on screen.
        if (steppingBackRef.current) onHistoryStepRef.current();
        steppingBackRef.current = false;
        return;
      }
      steppingBackRef.current = false;
      onLeaveRef.current();
      show(view);
      // Without a summary there is one body, and reading it says nothing about the two.
      openedByStepRef.current = hasOzet ? view : null;
      // The switch announces its own change; here nothing on screen had the focus.
      setAnnouncement(view);
      onHistoryStepRef.current();
    }
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [enabled, articleId, hasOzet, show]);

  const choose = useCallback(
    (view: ReadingView) => {
      if (view === requestedRef.current) {
        readOn();
        return;
      }
      openedByStepRef.current = null;
      onLeaveRef.current();
      show(view);
      setAnnouncement(null);
      updatePreference("readingView", view);
      const state = window.history.state as Record<string, unknown> | null;
      if (state?.[CAME_FROM_SWITCH]) {
        steppingBackRef.current = true;
        window.history.back();
        // The router copies its own state into an entry that arrives without it.
      } else {
        window.history.pushState(
          { [VIEW_PARAM]: view, [CAME_FROM_SWITCH]: true },
          "",
          addressIn(view),
        );
      }
    },
    [readOn, show, updatePreference],
  );

  const view: ReadingView = hasOzet ? requested : "tam";
  return { view, requested, resolved, choose, readOn, announcement };
}
