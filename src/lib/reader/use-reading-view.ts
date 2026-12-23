"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { readPreferences } from "@/lib/preferences/storage";
import { useReaderPreferences } from "@/lib/preferences/use-reader-preferences";
import { applyViewAttribute, resolveView, VIEW_PARAM, type ReadingView } from "./reading-view";

/** On an entry added by the switch: the entry before it is the same chapter's other view. */
const CAME_FROM_SWITCH = "gorunumGecisi";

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

/** The same chapter's address in the other view, without the parts that named a spot in it. */
function addressIn(view: ReadingView): string {
  const url = new URL(window.location.href);
  url.hash = "";
  url.searchParams.delete("place");
  url.searchParams.delete("highlight");
  if (view === "ozet") url.searchParams.set(VIEW_PARAM, view);
  else url.searchParams.delete(VIEW_PARAM);
  return `${url.pathname}${url.search}`;
}

/**
 * Which of a chapter's two bodies the reader is in. Opening a link never changes the
 * reader's preference; the switch, Back and Forward do, because there the reader moved.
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
  const onLeaveRef = useRef(onLeave);
  onLeaveRef.current = onLeave;
  const onHistoryStepRef = useRef(onHistoryStep);
  onHistoryStepRef.current = onHistoryStep;

  const show = useCallback((view: ReadingView) => {
    requestedRef.current = view;
    applyViewAttribute(view);
    setRequested(view);
  }, []);

  // Before the first paint of this chapter: a client navigation runs no head script.
  useLayoutEffect(() => {
    if (!enabled) return;
    const view = openedView();
    stampEntry(view);
    show(view);
    setAnnouncement(null);
    setResolved(true);
  }, [enabled, articleId, show]);

  useEffect(() => {
    if (!enabled) return;
    const { pathname } = window.location;
    function onPopState() {
      if (window.location.pathname !== pathname) return;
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
      updatePreference("readingView", view);
      // The switch announces its own change; here nothing on screen had the focus.
      setAnnouncement(view);
      onHistoryStepRef.current();
    }
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [enabled, articleId, show, updatePreference]);

  const choose = useCallback(
    (view: ReadingView) => {
      if (view === requestedRef.current) return;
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
    [show, updatePreference],
  );

  const view: ReadingView = hasOzet ? requested : "tam";
  return { view, requested, resolved, choose, announcement };
}
