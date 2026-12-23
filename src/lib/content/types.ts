import type { Category, Level } from "./schema";

/** Minimal, serializable article shape passed from server components to the UI. */
export type ArticleDescriptor = {
  articleId: string;
  slug: string;
  title: string;
  category: Category;
  level: Level;
  readingOrder: number;
  classificationBatch: number;
  /** YYYY-MM-DD of the last meaningful editorial revision; absent if never revised. */
  revisedAt?: string;
  /** A series chapter with a teaching summary; absent for the others and in the archive. */
  hasOzet?: boolean;
};

/** The article currently being read, with presentation metadata. */
export type CurrentArticle = ArticleDescriptor & {
  summary: string;
  readingMinutes: number;
  tags: string[];
  totalCount: number;
  /** Reader-facing sentence about the last revision; present exactly when `revisedAt` is. */
  revisionNote?: string;
};

/** A previous/next navigation target, or null at the ends of the sequence. */
export type AdjacentArticle = {
  slug: string;
  title: string;
  readingOrder: number;
} | null;

/** Reading status derived from persisted progress. */
export type ReadingStatus = "unread" | "in-progress" | "completed";
