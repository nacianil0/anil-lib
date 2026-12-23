"use client";

import Link from "next/link";
import { ContinueLink, ContinueTarget } from "@/components/series/continue-link";
import { buttonSecondary } from "@/components/ui/classes";
import { LOCAL_WORKSPACE_ID } from "@/lib/auth/access";
import { UI } from "@/lib/content/labels";
import type { ArticleDescriptor } from "@/lib/content/types";
import {
  ReaderPreferencesProvider,
  useReaderPreferences,
} from "@/lib/preferences/use-reader-preferences";
import { ReaderDataProvider, useReaderData } from "@/lib/reader-data/use-reader-data";
import { readSeries } from "@/lib/reader/series-view";

type Props = { articles: ArticleDescriptor[]; basePath: string };

function Start({ articles, basePath }: Props) {
  const { statusOf, entryOf } = useReaderData();
  const { preferences } = useReaderPreferences();
  const reading = readSeries(articles, basePath, preferences.readingView, { statusOf, entryOf });
  const { step } = reading;

  return (
    <>
      <div className="flex flex-wrap items-center gap-3">
        {step && <ContinueLink reading={reading} step={step} />}
        <Link href={basePath} className={buttonSecondary}>
          {UI.allChapters}
        </Link>
      </div>
      <div className="mt-3">
        {step ? (
          <ContinueTarget reading={reading} step={step} />
        ) : (
          <p className="font-sans text-sm text-text-muted">
            {reading.countsOzet ? UI.allOzetDone : UI.seriesDone}
          </p>
        )}
      </div>
    </>
  );
}

/**
 * The front page's one action: into the series, or, for a visitor who has read here before,
 * back to where they are in it. Their record is this browser's own.
 */
export function HomeStart(props: Props) {
  return (
    <ReaderPreferencesProvider>
      <ReaderDataProvider workspaceId={LOCAL_WORKSPACE_ID} mode="local">
        <Start {...props} />
      </ReaderDataProvider>
    </ReaderPreferencesProvider>
  );
}
