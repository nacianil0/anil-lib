"use client";

import { useEffect, useRef } from "react";
import { WORDS_PER_MINUTE } from "@/lib/content/reading-time";

/** Share of a calm read after which a reader who has seen the end has read the summary. */
const ENOUGH_OF_A_READ = 0.4;
const SHORTEST_READ_SECONDS = 15;

export function ozetReadingSeconds(wordCount: number): number {
  const calm = (wordCount / WORDS_PER_MINUTE) * 60;
  return Math.max(SHORTEST_READ_SECONDS, Math.round(calm * ENOUGH_OF_A_READ));
}

/**
 * Marks a teaching summary as read. A full text finishes when the reader reaches its end;
 * a summary often fits the screen, where the end is reached by opening it. So it also takes
 * time on screen. Once a summary has been finished on this visit, by the clock or by hand,
 * the clock stays out of it: a reader who unmarks it means it.
 */
export function useOzetCompletion({
  active,
  unitId,
  wordCount,
  completed,
  atEnd,
  onRead,
}: {
  /** The summary is the view on screen, and its record is known. */
  active: boolean;
  unitId: string;
  wordCount: number;
  completed: boolean;
  /** Whether the end of the summary is on screen now. */
  atEnd: () => boolean;
  onRead: () => void;
}) {
  const visitRef = useRef({ unitId, seconds: 0, sawEnd: false, settled: false });
  const atEndRef = useRef(atEnd);
  atEndRef.current = atEnd;
  const onReadRef = useRef(onRead);
  onReadRef.current = onRead;

  useEffect(() => {
    if (visitRef.current.unitId !== unitId) {
      visitRef.current = { unitId, seconds: 0, sawEnd: false, settled: false };
    }
    const visit = visitRef.current;
    if (completed) visit.settled = true;
    if (!active || visit.settled) return;

    const timer = setInterval(() => {
      if (document.visibilityState !== "visible") return;
      visit.seconds += 1;
      visit.sawEnd ||= atEndRef.current();
      if (!visit.sawEnd || visit.seconds < ozetReadingSeconds(wordCount)) return;
      visit.settled = true;
      clearInterval(timer);
      onReadRef.current();
    }, 1000);
    return () => clearInterval(timer);
  }, [active, completed, unitId, wordCount]);
}
