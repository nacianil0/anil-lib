"use client";

import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import Link from "next/link";
import { Bookmark, Trash2 } from "lucide-react";
import { pad, UI } from "@/lib/content/labels";
import type { ArticleDescriptor } from "@/lib/content/types";
import { globalOffset, resolveTextAnchor } from "@/lib/highlights/text-anchor";
import {
  textAnchorSchema,
  type HighlightRecord,
  type SavedPlaceRecord,
} from "@/lib/reader-data/schema";
import { useReaderData } from "@/lib/reader-data/use-reader-data";
import { cn } from "@/lib/utils";

type Removed =
  | { kind: "highlight"; record: HighlightRecord }
  | { kind: "place"; record: SavedPlaceRecord };

/** A finger-sized target on a phone, quieter beside a pointer. */
const REMOVE =
  "flex h-11 w-11 shrink-0 items-center justify-center rounded-md text-text-faint transition-colors hover:bg-surface-muted hover:text-accent md:h-8 md:w-8";

/**
 * Marks as the text has them, so the list reads like the chapter's own outline. One whose
 * words are gone goes last. Without the text on screen the order comes from the paragraph
 * each mark was made in.
 */
function inTextOrder(marks: HighlightRecord[], root: HTMLElement | null): HighlightRecord[] {
  const placed = marks.map((mark) => {
    if (!root) return { mark, at: mark.blockIndex, within: mark.startOffset };
    const range = resolveTextAnchor(root, mark);
    const at = range ? globalOffset(root, range.startContainer, range.startOffset) : Infinity;
    return { mark, at, within: 0 };
  });
  const before = (a: number, b: number) => (a === b ? 0 : a < b ? -1 : 1);
  return placed
    .sort((a, b) => before(a.at, b.at) || before(a.within, b.within))
    .map(({ mark }) => mark);
}

/** A chapter of the same series, as far as a list of its marks needs to know it. */
export type MarkedChapter = Pick<
  ArticleDescriptor,
  "articleId" | "slug" | "title" | "readingOrder"
>;

/**
 * What the reader marked: in this chapter first, then in the others of the series, so a
 * mark is found again without knowing where it was made. Removing one is a single tap, so
 * the list keeps the last removal and offers it back for as long as it is open.
 */
export function MarksList({
  articleId,
  containerRef,
  onJumpToPlace,
  onJumpToTarget,
  onSavePlace,
  otherChapters,
  basePath,
}: {
  articleId: string;
  containerRef: RefObject<HTMLElement | null>;
  onJumpToPlace: (place: SavedPlaceRecord) => void;
  onJumpToTarget: (target: Range) => void;
  onSavePlace: () => void;
  otherChapters: readonly MarkedChapter[];
  basePath: string;
}) {
  const {
    savedPlaceOf,
    savePlace,
    removeSavedPlace,
    highlightsFor,
    addHighlight,
    removeHighlight,
  } = useReaderData();
  const savedPlace = savedPlaceOf(articleId);
  const highlights = inTextOrder(highlightsFor(articleId), containerRef.current);
  const [removed, setRemoved] = useState<Removed | null>(null);
  const undoRef = useRef<HTMLButtonElement>(null);
  const placeRef = useRef<HTMLButtonElement>(null);

  // The button that was pressed is gone with its mark; the way back takes the focus.
  useEffect(() => {
    if (removed) undoRef.current?.focus();
  }, [removed]);

  function undo() {
    if (removed?.kind === "highlight") {
      addHighlight(articleId, textAnchorSchema.parse(removed.record));
    } else if (removed) {
      const { headingId, scrollRatio, previewText, anchor } = removed.record;
      savePlace(articleId, headingId, scrollRatio, previewText, anchor);
    }
    setRemoved(null);
    placeRef.current?.focus();
  }

  const elsewhere = otherChapters
    .map((chapter) => ({
      chapter,
      place: savedPlaceOf(chapter.articleId),
      marks: inTextOrder(highlightsFor(chapter.articleId), null),
    }))
    .filter(({ place, marks }) => place || marks.length > 0)
    .sort((a, b) => a.chapter.readingOrder - b.chapter.readingOrder);

  return (
    <div className="space-y-2">
      <button
        ref={placeRef}
        type="button"
        onClick={onSavePlace}
        className="flex min-h-11 w-full items-center gap-2 rounded-md border border-border-strong px-3 text-left text-sm font-medium text-text transition-colors hover:border-accent hover:text-accent"
      >
        <Bookmark className="h-4 w-4 shrink-0" aria-hidden="true" />
        {savedPlace ? UI.moveBookmark : UI.placeBookmark}
      </button>

      <div
        className={cn(
          "flex items-center justify-between rounded-md bg-surface-muted text-sm text-text",
          removed && "pl-3",
        )}
      >
        <p role="status">
          {removed && (removed.kind === "highlight" ? UI.highlightRemoved : UI.bookmarkRemoved)}
        </p>
        {removed && (
          <button
            ref={undoRef}
            type="button"
            onClick={undo}
            className="min-h-11 shrink-0 px-3 font-medium text-accent hover:underline md:min-h-9"
          >
            {UI.undo}
          </button>
        )}
      </div>

      {savedPlace && (
        <div className="flex items-start rounded-md bg-accent-soft">
          <button
            type="button"
            className="min-h-11 min-w-0 flex-1 p-2.5 text-left"
            onClick={() => onJumpToPlace(savedPlace)}
          >
            <span className="flex items-center gap-1.5 text-xs font-semibold text-accent">
              <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
              {UI.bookmark}
            </span>
            {savedPlace.previewText && (
              <span className="mt-1 line-clamp-2 font-serif text-sm leading-snug text-text">
                {savedPlace.previewText}
              </span>
            )}
          </button>
          <button
            type="button"
            aria-label={UI.removeBookmark}
            title={UI.removeBookmark}
            onClick={() => {
              removeSavedPlace(articleId);
              setRemoved({ kind: "place", record: savedPlace });
            }}
            className={REMOVE}
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}

      {highlights.length > 0 && (
        <ul className="divide-y divide-border">
          {highlights.map((highlight) => {
            // Looked up while the panel is open, so the list says what a tap would do.
            const root = containerRef.current;
            const range = root ? resolveTextAnchor(root, highlight) : null;
            const quote = (
              <span className="line-clamp-3 font-serif text-sm leading-snug text-text">
                “{highlight.exactText.trim()}”
              </span>
            );
            return (
              <li key={highlight.id} className="flex items-start">
                {range ? (
                  <button
                    type="button"
                    className="min-h-11 min-w-0 flex-1 px-1 py-2.5 text-left"
                    onClick={() => onJumpToTarget(range)}
                  >
                    {quote}
                  </button>
                ) : (
                  <div className="min-w-0 flex-1 px-1 py-2.5">
                    {quote}
                    <span className="mt-1 block text-xs text-text-muted">{UI.markNotFound}</span>
                  </div>
                )}
                <button
                  type="button"
                  aria-label={UI.removeHighlight}
                  title={UI.removeHighlight}
                  onClick={() => {
                    removeHighlight(highlight.id);
                    setRemoved({ kind: "highlight", record: highlight });
                  }}
                  className={REMOVE}
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </li>
            );
          })}
        </ul>
      )}

      {highlights.length === 0 && removed?.kind !== "highlight" && (
        <div className="px-1 py-2 text-sm leading-relaxed">
          <p className="font-medium text-text">{UI.noMarksHere}</p>
          <p className="mt-0.5 text-text-muted">{UI.howToMark}</p>
        </div>
      )}

      {elsewhere.length > 0 && (
        <section aria-labelledby="marks-elsewhere" className="border-t border-border pt-3">
          <h2 id="marks-elsewhere" className="px-1 text-sm font-semibold text-text">
            {UI.marksElsewhere}
          </h2>
          {elsewhere.map(({ chapter, place, marks }) => (
            <div key={chapter.articleId} className="mt-2.5">
              <h3 className="px-1 text-xs text-text-muted">
                {pad(chapter.readingOrder)} · {chapter.title}
              </h3>
              <ul className="divide-y divide-border">
                {place && (
                  <MarkLink href={`${basePath}/${chapter.slug}?place=1`}>
                    <span className="font-sans font-medium text-accent">{UI.bookmark}</span>
                    {place.previewText && ` · ${place.previewText}`}
                  </MarkLink>
                )}
                {marks.map((mark) => (
                  <MarkLink key={mark.id} href={`${basePath}/${chapter.slug}?highlight=${mark.id}`}>
                    “{mark.exactText.trim()}”
                  </MarkLink>
                ))}
              </ul>
            </div>
          ))}
        </section>
      )}
    </div>
  );
}

function MarkLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <li>
      <Link
        href={href}
        prefetch={false}
        className="flex min-h-11 items-center rounded-md px-1 py-2 transition-colors hover:bg-surface-muted"
      >
        <span className="line-clamp-2 font-serif text-sm leading-snug text-text">{children}</span>
      </Link>
    </li>
  );
}
