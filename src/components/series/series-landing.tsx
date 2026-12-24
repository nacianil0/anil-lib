"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { UI } from "@/lib/content/labels";
import { readBeforeRevision } from "@/lib/content/revision";
import type { ArticleDescriptor } from "@/lib/content/types";
import type { SeriesRoadmap } from "@/lib/content/series-roadmap";
import {
  ReaderDataProvider,
  useReaderData,
  type ReaderDataMode,
} from "@/lib/reader-data/use-reader-data";
import {
  ReaderPreferencesProvider,
  useReaderPreferences,
} from "@/lib/preferences/use-reader-preferences";
import { applyViewAttribute } from "@/lib/reader/reading-view";
import { readSeries } from "@/lib/reader/series-view";
import { ViewSwitch } from "@/components/reader/view-switch";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { buttonPrimary } from "@/components/ui/classes";
import { ContinueLink, ContinueTarget } from "./continue-link";
import { PhaseList } from "./phase-list";
import { RecordNotice } from "./record-notice";
import { SeriesBar } from "./series-bar";
import { SeriesProgressReset } from "./series-progress-reset";
import type { SeriesId } from "@/lib/reader-data/series-reset";

type Props = {
  seriesId: SeriesId;
  roadmap: SeriesRoadmap;
  articles: ArticleDescriptor[];
  /** Rota tabanı, ör. "/seri" veya "/boun". */
  basePath: string;
  /** What the series is and how to read it, in a sentence or two. */
  intro: string;
  /** Sayfa sonundaki yayım notu. */
  footerNote: string;
  /** Where a reader goes once they have read everything here. */
  nextSeries: { title: string; href: string; note?: string };
};

function LandingContent({
  roadmap,
  articles,
  basePath,
  intro,
  footerNote,
  seriesId,
  nextSeries,
}: Props) {
  const { statusOf, entryOf, mode, keepsLocalReading, ready, recordState } = useReaderData();
  const { preferences, updatePreference } = useReaderPreferences();
  const signedIn = mode === "account";
  const reading = readSeries(articles, basePath, preferences.readingView, { statusOf, entryOf });
  const { step, view } = reading;
  // A visitor's record is in this browser: there is nothing to wait for but the page itself.
  const known = signedIn ? recordState !== "pending" : ready;
  const planned =
    roadmap.phases.reduce((sum, phase) => sum + phase.articles.length, 0) - articles.length;

  // The switch is drawn from the page attribute, which <head> set from the choice alone.
  useEffect(() => applyViewAttribute(view), [view]);

  return (
    <div className="flex min-h-screen flex-col bg-bg text-text">
      <SiteHeader width="narrow" signedIn={signedIn} returnTo={basePath} />

      <main
        id="main"
        tabIndex={-1}
        className="mx-auto w-full max-w-4xl flex-1 px-5 py-8 focus:outline-none sm:px-8 sm:py-14"
      >
        <RecordNotice />
        <h1 className="max-w-2xl font-serif text-3xl font-semibold leading-tight sm:text-5xl">
          {roadmap.seriesTitle}
        </h1>
        <p className="mt-3 max-w-2xl font-serif text-lg leading-relaxed text-text-muted sm:mt-4">
          {intro}
        </p>

        <div className="mt-6 min-h-[5rem]" aria-busy={signedIn && !known}>
          {signedIn && !known ? (
            <p role="status" className="py-3 font-sans text-sm text-text-muted">
              {UI.recordPending}
            </p>
          ) : step ? (
            <>
              <ContinueLink reading={reading} step={step} />
              <div className="mt-2.5">
                <ContinueTarget reading={reading} step={step} />
              </div>
            </>
          ) : (
            <>
              <p className="font-sans text-sm text-text-muted">
                {reading.countsOzet ? UI.allOzetDone : UI.seriesDone}
              </p>
              <Link href={nextSeries.href} prefetch={false} className={`mt-3 ${buttonPrimary}`}>
                {UI.goToSeries(nextSeries.title)}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              {nextSeries.note && (
                <p className="mt-2.5 font-sans text-sm text-text-muted">{nextSeries.note}</p>
              )}
            </>
          )}
        </div>

        {known && reading.hasRecord && (
          <SeriesBar reading={reading} total={articles.length} className="mt-4 max-w-2xl" />
        )}

        <section className="mt-10" aria-labelledby="bolumler">
          <div className="flex min-h-11 flex-wrap items-center justify-between gap-x-4 gap-y-2">
            <h2 id="bolumler" className="font-serif text-2xl font-semibold">
              {UI.chapters}
            </h2>
            {reading.hasChoice && (
              <ViewSwitch
                view={view}
                onChoose={(chosen) => updatePreference("readingView", chosen)}
              />
            )}
          </div>
          <p className="mb-4 mt-1 font-sans text-sm text-text-muted">
            {planned > 0
              ? UI.publishedAndPlanned(articles.length, planned)
              : `${UI.chapterCount(articles.length)}, ${UI.phaseCount(roadmap.phases.length)}.`}
          </p>
          <PhaseList
            roadmap={roadmap}
            articles={articles}
            reading={reading}
            known={known}
            // A revision is made to the full text; a summary is approved against it first.
            revisedSinceRead={(article) =>
              !(view === "ozet" && article.hasOzet) &&
              readBeforeRevision(entryOf(article.articleId), article.revisedAt)
            }
          />
        </section>

        <div className="mt-10 max-w-2xl font-sans text-sm leading-relaxed text-text-muted">
          {/* Without an account the reading lives in this browser alone. */}
          {!signedIn && (
            <p className="mb-3">
              {ready && !keepsLocalReading ? `${UI.localReadingOff}.` : UI.localReadingNote}{" "}
              <Link
                href="/gizlilik#yerel-okuma"
                className="text-accent underline underline-offset-4 hover:no-underline"
              >
                {UI.localReadingMore}
              </Link>
            </p>
          )}
          <p>{footerNote}</p>
          {/* Rare and destructive, so it waits at the end of the page; the reader's settings
              lead here by this name. */}
          <div id="ilerleme" className="scroll-mt-24">
            <SeriesProgressReset
              seriesId={seriesId}
              title={roadmap.seriesTitle}
              articleIds={articles.map((article) => article.articleId)}
              available={ready && reading.hasRecord}
              startHref={articles[0] && reading.hrefOf(articles[0])}
            />
          </div>
        </div>
      </main>

      <SiteFooter width="narrow" />
    </div>
  );
}

export function SeriesLanding({
  workspaceId,
  mode,
  ...props
}: Props & { workspaceId: string; mode?: ReaderDataMode }) {
  return (
    <ReaderPreferencesProvider>
      <ReaderDataProvider workspaceId={workspaceId} mode={mode}>
        <LandingContent {...props} />
      </ReaderDataProvider>
    </ReaderPreferencesProvider>
  );
}
