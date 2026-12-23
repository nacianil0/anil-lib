/**
 * What a progress record is about: an article's full text, or its teaching summary.
 *
 * The full text keeps the article's own id, so every record written before the summaries
 * existed stays valid. The summary has an id of its own in the same store. The two places are
 * then two records: reading one never moves the other, on this device or on another, and a tab
 * or a server from before the summaries carries the record along instead of dropping the data
 * around it.
 */
export type ReadingView = "tam" | "ozet";

/** Article ids are `article_<uuid>`, so this suffix can never be part of one. */
const OZET_SUFFIX = "~ozet";

export function readingUnitId(articleId: string, view: ReadingView): string {
  return view === "ozet" ? `${articleId}${OZET_SUFFIX}` : articleId;
}

export function isOzetUnit(unitId: string): boolean {
  return unitId.endsWith(OZET_SUFFIX);
}

/** The article a unit belongs to; an article id is returned as it is. */
export function articleIdOf(unitId: string): string {
  return isOzetUnit(unitId) ? unitId.slice(0, -OZET_SUFFIX.length) : unitId;
}

/** The record a reader of this view keeps for a chapter; one without a summary is read in full. */
export function unitOf(
  chapter: { articleId: string; hasOzet?: boolean },
  view: ReadingView,
): string {
  return readingUnitId(chapter.articleId, chapter.hasOzet ? view : "tam");
}

/** The ids of the articles, followed by the ids of their teaching summaries. */
export function withOzetUnits(articleIds: string[]): string[] {
  return [...articleIds, ...articleIds.map((articleId) => readingUnitId(articleId, "ozet"))];
}
