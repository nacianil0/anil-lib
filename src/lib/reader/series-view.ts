import { nextStep, type NextStep } from "@/lib/content/series-progress";
import type { ArticleDescriptor, ReadingStatus } from "@/lib/content/types";
import type { ArticleProgress } from "@/lib/progress/schema";
import { readingUnitId, unitOf, type ReadingView } from "@/lib/reader-data/reading-unit";
import { withView } from "./reading-view";

type Chapter = { articleId: string; hasOzet?: boolean };

/**
 * The view a page about a series counts in and links to: the one the reader chose in this
 * browser; else the one they last read this series in, since they may have chosen it on
 * another device; else the full text.
 */
export function seriesView(
  chapters: Chapter[],
  preference: ReadingView | undefined,
  lastReadAt: (unitId: string) => string,
): ReadingView {
  if (!chapters.some((chapter) => chapter.hasOzet)) return "tam";
  if (preference) return preference;
  let view: ReadingView = "tam";
  let latest = "";
  const consider = (candidate: ReadingView, at: string) => {
    if (at > latest) [view, latest] = [candidate, at];
  };
  for (const { articleId, hasOzet } of chapters) {
    consider("tam", lastReadAt(articleId));
    if (hasOzet) consider("ozet", lastReadAt(readingUnitId(articleId, "ozet")));
  }
  return view;
}

/**
 * How far each chapter of a series is for a reader of this view. Where only some chapters
 * have a summary, one reading goes through both kinds of text, so a chapter finished in
 * either is finished. Once every chapter has a summary the two are followed apart.
 */
export function chapterStatusIn(
  chapters: Chapter[],
  view: ReadingView,
  statusOf: (unitId: string) => ReadingStatus,
): (articleId: string) => ReadingStatus {
  const units = new Map(chapters.map((chapter) => [chapter.articleId, unitOf(chapter, view)]));
  const apart = chapters.every((chapter) => chapter.hasOzet);
  return (articleId) => {
    const finishedInEither =
      !apart &&
      [articleId, readingUnitId(articleId, "ozet")].some((unit) => statusOf(unit) === "completed");
    return finishedInEither ? "completed" : statusOf(units.get(articleId) ?? articleId);
  };
}

/** How far the reader is in one series, in the view its links open. */
export type SeriesReading = {
  view: ReadingView;
  /** Whether there is a choice of view: at least one chapter has a summary. */
  hasChoice: boolean;
  /** Every chapter has a summary, so what is counted in that view is summaries. */
  countsOzet: boolean;
  /** Whether either view of any chapter was ever opened. */
  hasRecord: boolean;
  completed: number;
  inProgress: number;
  /** Chapters finished in the view the reader is not in, where the two are counted apart. */
  completedElsewhere: number;
  /** Where the reader goes on; null once every chapter is finished in this view. */
  step: NextStep | null;
  statusOf: (articleId: string) => ReadingStatus;
  percentOf: (articleId: string) => number;
  hrefOf: (article: ArticleDescriptor) => string;
};

export function readSeries(
  articles: ArticleDescriptor[],
  basePath: string,
  preference: ReadingView | undefined,
  record: {
    statusOf: (unitId: string) => ReadingStatus;
    entryOf: (unitId: string) => ArticleProgress;
  },
): SeriesReading {
  const view = seriesView(articles, preference, (unitId) => record.entryOf(unitId).lastReadAt);
  const other: ReadingView = view === "ozet" ? "tam" : "ozet";
  const units = new Map(articles.map((article) => [article.articleId, unitOf(article, view)]));
  const unit = (articleId: string) => units.get(articleId) ?? articleId;
  const everyOzet = articles.every((article) => article.hasOzet);
  const statusOf = chapterStatusIn(articles, view, record.statusOf);
  const count = (status: ReadingStatus) =>
    articles.filter((article) => statusOf(article.articleId) === status).length;

  return {
    view,
    hasChoice: articles.some((article) => article.hasOzet),
    countsOzet: view === "ozet" && everyOzet,
    hasRecord: articles.some(
      (article) =>
        record.entryOf(article.articleId).lastReadAt !== "" ||
        record.entryOf(readingUnitId(article.articleId, "ozet")).lastReadAt !== "",
    ),
    completed: count("completed"),
    inProgress: count("in-progress"),
    completedElsewhere: articles.filter(
      (article) => everyOzet && record.statusOf(unitOf(article, other)) === "completed",
    ).length,
    step: nextStep(articles, {
      statusOf,
      lastReadAt: (articleId) => record.entryOf(unit(articleId)).lastReadAt,
    }),
    statusOf,
    percentOf: (articleId) => Math.round(record.entryOf(unit(articleId)).scrollRatio * 100),
    hrefOf: (article) => withView(`${basePath}/${article.slug}`, article.hasOzet ? view : "tam"),
  };
}
