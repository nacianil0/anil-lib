import type { ReadingAnchor } from "@/lib/reader-data/schema";
import {
  resolveReadingAnchor,
  sectionStillThere,
  type ResolvedReadingAnchor,
} from "./reading-anchor";

/** What a progress record and a saved place both know about where the reader was. */
export type StoredPlace = {
  anchor: ReadingAnchor | null;
  headingId: string | null;
  ratio: number;
};

/** Where a stored place leads in the text as it stands today. */
export type PlaceInText =
  /** The paragraph itself, or the edited version of it. */
  | { kind: "paragraph"; at: ResolvedReadingAnchor }
  /** The paragraph is gone, its section is not. */
  | { kind: "section"; headingId: string }
  /** The section is gone too. */
  | { kind: "start" }
  /** A share of the page: exact while the text is the one it was measured on. */
  | { kind: "estimate"; headingId: string | null; ratio: number };

/**
 * Finds a stored place in a text that may have been edited since.
 *
 * In a text that is never edited, heading and ratio still point where they pointed. In one
 * that is (`revisable`), a ratio measured on the old wording lands in some other section
 * without anything to show for it, so the reader is taken to the start of the section they
 * were in, or of the text when that section was removed, and is told so.
 */
export function findStoredPlace(
  root: HTMLElement,
  place: StoredPlace,
  revisable: boolean,
): PlaceInText {
  const at = place.anchor ? resolveReadingAnchor(root, place.anchor, place.headingId) : null;
  if (at) return { kind: "paragraph", at };

  const { headingId, ratio } = place;
  const estimate: PlaceInText = { kind: "estimate", headingId, ratio };
  if (!revisable || (!place.anchor && !headingId)) return estimate;
  if (!headingId || !sectionStillThere(root, headingId)) return { kind: "start" };
  return place.anchor ? { kind: "section", headingId } : estimate;
}
