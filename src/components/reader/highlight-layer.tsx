"use client";

import { useEffect, useRef, type RefObject } from "react";
import type { HighlightRecord } from "@/lib/reader-data/schema";
import { useReaderData } from "@/lib/reader-data/use-reader-data";
import { clearRegisteredHighlights, registerHighlights } from "@/lib/highlights/highlight-registry";

export function HighlightLayer({
  articleId,
  containerRef,
  layoutVersion,
  onNavigateToTarget,
  onTargetMissing,
}: {
  articleId: string;
  containerRef: RefObject<HTMLElement | null>;
  layoutVersion: number;
  onNavigateToTarget: (target: Range, behavior?: ScrollBehavior) => void;
  /** The linked mark exists, but its sentence is no longer in the text. */
  onTargetMissing: (highlight: HighlightRecord) => void;
}) {
  const { highlightsFor } = useReaderData();
  const highlights = highlightsFor(articleId);
  const arrivedAtRef = useRef<string | null>(null);

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;
    const resolved = registerHighlights(root, highlights);
    const highlightId = new URLSearchParams(window.location.search).get("highlight");
    const linked = highlights.find((highlight) => highlight.id === highlightId);
    // Once per link, when the fonts have settled the page: a mark made or a font changed
    // later on must not pull the reader back here.
    if (linked && layoutVersion > 0 && arrivedAtRef.current !== linked.id) {
      arrivedAtRef.current = linked.id;
      const target = resolved.get(linked.id);
      if (target) onNavigateToTarget(target, "smooth");
      else onTargetMissing(linked);
    }
    return clearRegisteredHighlights;
  }, [containerRef, highlights, layoutVersion, onNavigateToTarget, onTargetMissing]);

  return null;
}
