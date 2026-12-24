"use client";

import { useReaderPreferences } from "@/lib/preferences/use-reader-preferences";
import type { ReadingView } from "@/lib/reader-data/reading-unit";
import { withView } from "./reading-view";

/**
 * The address of a series' other chapters, in the view the reader is in. A link can open a
 * view other than the one they have chosen; whoever goes on from there stays in it.
 */
export function useChapterHref(basePath: string, view: ReadingView): (slug: string) => string {
  const { preferences } = useReaderPreferences();
  return (slug) => withView(`${basePath}/${slug}`, view, preferences.readingView);
}
