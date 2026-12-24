"use client";

import { useEffect, useRef } from "react";
import { WORDS_PER_MINUTE } from "@/lib/content/reading-time";
import { useReaderData } from "@/lib/reader-data/use-reader-data";

/** Share of a calm read after which a reader who has seen the end has read the summary. */
const ENOUGH_OF_A_READ = 0.4;
const SHORTEST_READ_SECONDS = 15;
/**
 * The least asked of a reader who comes back near the end. The place is where their screen
 * begins, so a screen of text is still ahead. It also keeps a mark they took back, before
 * scrolling up a little, from returning the moment they look in again.
 */
const SHORTEST_RETURN_SECONDS = 12;
/** A place this far down has the end on screen, as the shell measures it. */
const END_ON_SCREEN_RATIO = 0.97;

export function ozetReadingSeconds(wordCount: number): number {
  const calm = (wordCount / WORDS_PER_MINUTE) * 60;
  return Math.max(SHORTEST_READ_SECONDS, Math.round(calm * ENOUGH_OF_A_READ));
}

/**
 * What is left of that time for a reader who comes back to a stored place. A record at the
 * very end earns nothing: it says that the end was on screen, as it is at once when the
 * summary fits, or that the reader took the mark back.
 */
function secondsFrom(place: number, wordCount: number): number {
  const whole = ozetReadingSeconds(wordCount);
  if (place >= END_ON_SCREEN_RATIO) return whole;
  return Math.max(SHORTEST_RETURN_SECONDS, Math.round(whole * (1 - place)));
}

type Visit = {
  unitId: string;
  /** Seconds asked of this visit; null until the record it began from is known. */
  needed: number | null;
  seconds: number;
  sawEnd: boolean;
  settled: boolean;
};
const newVisit = (unitId: string): Visit => ({
  unitId,
  needed: null,
  seconds: 0,
  sawEnd: false,
  settled: false,
});

/**
 * Marks a teaching summary as read. A full text finishes when the reader reaches its end;
 * a summary often fits the screen, where the end is reached by opening it. So it also takes
 * time on screen, less of it when an earlier visit has read a part. Once a summary has been
 * finished on this visit, by the clock or by hand, the clock stays out of it: a reader who
 * unmarks it means it.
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
  const { ready, entryOf, placeElsewhere } = useReaderData();
  // The account may answer after the visit began; what was read elsewhere counts as well.
  const elsewhere = placeElsewhere?.articleId === unitId ? placeElsewhere.scrollRatio : null;
  const entryOfRef = useRef(entryOf);
  entryOfRef.current = entryOf;
  const visitRef = useRef(newVisit(unitId));
  const atEndRef = useRef(atEnd);
  atEndRef.current = atEnd;
  const onReadRef = useRef(onRead);
  onReadRef.current = onRead;

  useEffect(() => {
    if (visitRef.current.unitId !== unitId) visitRef.current = newVisit(unitId);
    const visit = visitRef.current;
    if (completed) visit.settled = true;
    if (!ready || !active || visit.settled) return;
    // Now, before this visit's own scrolling moves the record.
    visit.needed ??= secondsFrom(entryOfRef.current(unitId).scrollRatio, wordCount);
    if (elsewhere !== null) {
      visit.needed = Math.min(visit.needed, secondsFrom(elsewhere, wordCount));
    }
    const needed = visit.needed;

    const timer = setInterval(() => {
      if (document.visibilityState !== "visible") return;
      visit.seconds += 1;
      visit.sawEnd ||= atEndRef.current();
      if (!visit.sawEnd || visit.seconds < needed) return;
      visit.settled = true;
      clearInterval(timer);
      onReadRef.current();
    }, 1000);
    return () => clearInterval(timer);
  }, [active, completed, elsewhere, ready, unitId, wordCount]);
}
