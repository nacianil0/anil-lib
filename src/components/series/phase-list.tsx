"use client";

import { useEffect, useLayoutEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { Check, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { pad, STATUS_LABELS, UI } from "@/lib/content/labels";
import type { SeriesRoadmap } from "@/lib/content/series-roadmap";
import type { ArticleDescriptor } from "@/lib/content/types";
import type { SeriesReading } from "@/lib/reader/series-view";

/** On the history entry: the phases the reader had open, for when they come back to it. */
const OPEN_PHASES = "acik-fazlar";

function phasesOfEntry(): string[] | null {
  const open = (window.history.state as Record<string, unknown> | null)?.[OPEN_PHASES];
  return Array.isArray(open) ? open.filter((id): id is string => typeof id === "string") : null;
}

const useBrowserLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/** A native disclosure, so it opens without a script and the browser's own search finds into it. */
function Disclosure({
  id,
  open,
  onToggle,
  heading,
  children,
}: {
  id?: string;
  open?: boolean;
  onToggle?: (open: boolean) => void;
  heading: ReactNode;
  children: ReactNode;
}) {
  return (
    <details
      id={id}
      open={open}
      onToggle={(event) => onToggle?.(event.currentTarget.open)}
      className="group scroll-mt-4 border-b border-border"
    >
      <summary
        onClick={(event) => {
          if (!onToggle) return;
          event.preventDefault();
          onToggle(!open);
        }}
        className="flex min-h-12 cursor-pointer list-none items-center gap-2 rounded-md py-2 pr-2 transition-colors hover:bg-surface-muted [&::-webkit-details-marker]:hidden"
      >
        <ChevronRight
          className="h-4 w-4 shrink-0 text-text-muted transition-transform group-open:rotate-90"
          aria-hidden="true"
        />
        {heading}
      </summary>
      {children}
    </details>
  );
}

function ChapterRow({
  article,
  reading,
  revised,
}: {
  article: ArticleDescriptor;
  reading: SeriesReading;
  revised: boolean;
}) {
  const status = reading.statusOf(article.articleId);
  const percent = reading.percentOf(article.articleId);
  const isStep =
    reading.step?.article.articleId === article.articleId && reading.step.kind !== "start";
  return (
    <li>
      {/* No prefetch: a hundred chapter links would each ask the server to render a
          dynamic route the moment they scroll into view. */}
      <Link
        href={reading.hrefOf(article)}
        prefetch={false}
        aria-current={isStep ? "step" : undefined}
        className={cn(
          "group/row relative grid min-h-11 grid-cols-[2.25rem_1fr_auto] items-center gap-x-2 py-2 pl-2 pr-2 transition-colors hover:bg-surface-muted",
          isStep &&
            "bg-accent-soft before:absolute before:inset-y-0 before:left-0 before:w-[2px] before:bg-accent before:content-['']",
        )}
      >
        <span className="text-right font-sans text-xs tabular-nums text-text-muted">
          {pad(article.readingOrder)}
        </span>
        <span className="min-w-0 break-words">
          <span className="font-serif text-base leading-snug text-text group-hover/row:text-accent">
            {article.title}
          </span>
          {revised && (
            <span
              className="ml-1.5 whitespace-nowrap font-sans text-xs font-medium text-accent"
              title={UI.revisionMarkLong}
            >
              <span aria-hidden="true">{UI.revisionMark}</span>
              <span className="sr-only">{UI.revisionMarkLong}</span>
            </span>
          )}
          {isStep && (
            <span className="block font-sans text-xs font-medium tabular-nums text-accent">
              {status === "in-progress" ? UI.leftHere(percent) : UI.upNext}
            </span>
          )}
        </span>
        <span className="flex items-center gap-1.5 font-sans text-xs tabular-nums text-text-muted">
          {reading.view === "ozet" && !article.hasOzet && UI.noOzet}
          {status === "completed" && (
            <Check className="h-4 w-4 text-accent" strokeWidth={2.5} aria-hidden="true" />
          )}
          {status === "in-progress" && !isStep && <span aria-hidden="true">%{percent}</span>}
          <span className="sr-only">
            {STATUS_LABELS[status]}
            {status === "in-progress" && !isStep && `, %${percent}`}
          </span>
        </span>
      </Link>
    </li>
  );
}

/**
 * The series' chapters under their phases, one phase open: the one the reader is in. A
 * hundred rows in one column hid the structure and buried the reader's own place in it.
 */
export function PhaseList({
  roadmap,
  articles,
  reading,
  known,
  revisedSinceRead,
}: {
  roadmap: SeriesRoadmap;
  articles: ArticleDescriptor[];
  reading: SeriesReading;
  /** Whether the reader's record is on screen; until then no phase can be called theirs. */
  known: boolean;
  revisedSinceRead: (article: ArticleDescriptor) => boolean;
}) {
  const bySlug = new Map(articles.map((article) => [article.slug, article]));
  const phases = roadmap.phases.map((phase, index) => ({
    ...phase,
    number: index + 1,
    chapters: phase.articles.flatMap((entry) => {
      const article = entry.slug ? bySlug.get(entry.slug) : undefined;
      return article ? [article] : [];
    }),
  }));
  const published = phases.filter((phase) => phase.chapters.length > 0);
  const planned = roadmap.phases.flatMap((phase) =>
    phase.articles.filter((entry) => !entry.slug || !bySlug.has(entry.slug)),
  );
  const currentPhase = published.find((phase) =>
    phase.chapters.some((article) => article.articleId === reading.step?.article.articleId),
  )?.id;

  // Null while the reader has opened or closed nothing: the list follows their place.
  const [chosen, setChosen] = useState<string[] | null>(null);
  const open = chosen ?? (known && currentPhase ? [currentPhase] : []);

  useBrowserLayoutEffect(() => {
    const openNamed = () => {
      // Phase ids are plain slugs. Decoding would throw on a damaged address.
      const named = window.location.hash.slice(1);
      const phase = document.getElementById(named);
      if (!named || !(phase instanceof HTMLDetailsElement)) return;
      setChosen([named]);
      window.requestAnimationFrame(() => phase.scrollIntoView({ block: "start" }));
    };
    const kept = phasesOfEntry();
    if (kept) setChosen(kept);
    else openNamed();
    window.addEventListener("hashchange", openNamed);
    return () => window.removeEventListener("hashchange", openNamed);
  }, []);

  const toggle = (id: string, next: boolean) => {
    if (open.includes(id) === next) return;
    const phasesOpen = next ? [...open, id] : open.filter((other) => other !== id);
    setChosen(phasesOpen);
    window.history.replaceState({ ...window.history.state, [OPEN_PHASES]: phasesOpen }, "");
  };

  return (
    <div className="border-t border-border">
      {published.map((phase) => {
        const done = phase.chapters.filter(
          (article) => reading.statusOf(article.articleId) === "completed",
        ).length;
        return (
          <Disclosure
            key={phase.id}
            id={phase.id}
            open={open.includes(phase.id)}
            onToggle={(next) => toggle(phase.id, next)}
            heading={
              <>
                <span className="w-5 shrink-0 text-right font-sans text-sm tabular-nums text-text-muted">
                  {phase.number}
                </span>
                <h3 className="min-w-0 flex-1 break-words font-serif text-lg font-semibold leading-snug">
                  {phase.title}
                </h3>
                <span className="shrink-0 font-sans text-xs tabular-nums text-text-muted">
                  {reading.hasRecord && known ? (
                    <>
                      {done} / {phase.chapters.length}
                      <span className="sr-only"> tamamlandı</span>
                    </>
                  ) : (
                    UI.chapterCount(phase.chapters.length)
                  )}
                </span>
              </>
            }
          >
            <p className="pb-2 pl-[3.25rem] pr-2 font-sans text-sm leading-relaxed text-text-muted">
              {phase.description}
            </p>
            <ol className="flex flex-col pb-4">
              {phase.chapters.map((article) => (
                <ChapterRow
                  key={article.articleId}
                  article={article}
                  reading={reading}
                  revised={revisedSinceRead(article)}
                />
              ))}
            </ol>
          </Disclosure>
        );
      })}
      {planned.length > 0 && (
        <Disclosure
          heading={
            <>
              <h3 className="min-w-0 flex-1 break-words pl-7 font-serif text-lg leading-snug text-text-muted">
                {UI.plannedChapters}
              </h3>
              <span className="shrink-0 font-sans text-xs tabular-nums text-text-muted">
                {UI.chapterCount(planned.length)}
              </span>
            </>
          }
        >
          <ol className="flex flex-col pb-4">
            {planned.map((entry) => (
              <li
                key={entry.order}
                className="grid grid-cols-[2.25rem_1fr] items-baseline gap-x-2 px-2 py-1.5 text-text-muted"
              >
                <span className="text-right font-sans text-xs tabular-nums">
                  {pad(entry.order)}
                </span>
                <span className="min-w-0 break-words font-serif text-base leading-snug">
                  {entry.title}
                </span>
              </li>
            ))}
          </ol>
        </Disclosure>
      )}
    </div>
  );
}
