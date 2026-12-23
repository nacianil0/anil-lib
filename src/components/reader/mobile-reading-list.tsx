"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ListTree, Map as MapIcon, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { UI } from "@/lib/content/labels";
import { navLink, toolbarButton } from "@/components/ui/classes";
import type { ArticleDescriptor } from "@/lib/content/types";
import type { PhaseOutline } from "@/lib/content/series-progress";
import type { ReadingView } from "@/lib/reader-data/reading-unit";
import { LockButton } from "./lock-button";
import { ReadingList } from "./reading-list";
import { ProgressMeter } from "./progress-meter";
import { useReaderPreferences } from "@/lib/preferences/use-reader-preferences";
import { lockPageScroll } from "@/lib/reader-layout/scroll-lock";

type Props = {
  articles: ArticleDescriptor[];
  currentArticleId: string;
  basePath?: string;
  title?: string;
  subtitle?: string;
  homeHref?: string;
  /** What `homeHref` is: the series' roadmap, or the archive's index. */
  homeLabel?: string;
  phases?: PhaseOutline[];
  view?: ReadingView;
  /** The series toolbar opens the list from the chapter's number, on every screen in words. */
  isSeries?: boolean;
};

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function MobileReadingList({
  articles,
  currentArticleId,
  basePath = "/read",
  title = UI.libraryTitle,
  subtitle = UI.librarySubtitle,
  homeHref = "/",
  homeLabel = UI.roadmap,
  phases,
  view,
  isSeries = false,
}: Props) {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const { preferences } = useReaderPreferences();
  const order =
    articles.find((article) => article.articleId === currentArticleId)?.readingOrder ?? 1;

  const close = useCallback(() => {
    setOpen(false);
    triggerRef.current?.focus();
  }, []);

  useEffect(() => {
    // Focus mode hides the side bar of a wide screen. In the series reader, where a phone
    // does not offer it, a choice made elsewhere must not keep the list shut.
    if (open && preferences.focusMode && !isSeries) {
      close();
    }
  }, [open, preferences.focusMode, isSeries, close]);

  useEffect(() => {
    if (!open) return;

    const panel = panelRef.current;
    const focusables = () =>
      panel ? Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE)) : [];

    focusables()[0]?.focus();

    // Open on the chapter being read, not on chapter one: in a series of a hundred
    // chapters the reader would otherwise scroll the whole list to find their place.
    // Scoped to the list, like the desktop sidebar, so the page behind stays put.
    const list = listRef.current;
    const active = list?.querySelector<HTMLElement>('[aria-current="page"]');
    if (list && active) {
      const listRect = list.getBoundingClientRect();
      const activeRect = active.getBoundingClientRect();
      list.scrollTop += activeRect.top - listRect.top - list.clientHeight / 3;
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }
      if (event.key !== "Tab") return;
      const items = focusables();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    // The drawer and its button are hidden from the desktop breakpoint up (`lg:`), where
    // the sidebar takes over. A window widened past it while the drawer is open would
    // otherwise keep the page locked behind an invisible drawer.
    const desktop = window.matchMedia("(min-width: 1024px)");
    function onBreakpoint() {
      if (desktop.matches) setOpen(false);
    }

    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onBreakpoint);
    const releaseScroll = lockPageScroll();
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onBreakpoint);
      releaseScroll();
    };
  }, [open, close]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={
          isSeries ? `${UI.chapterNumber(order)}: ${UI.openReadingListFrom}` : UI.openReadingList
        }
        className={
          isSeries
            ? cn(toolbarButton, "-ml-2.5 font-medium lg:hidden")
            : "inline-flex items-center gap-2 rounded-md border border-border px-2.5 py-1.5 font-sans text-xs text-text-muted transition-colors hover:border-border-strong hover:text-text max-sm:gap-0 max-[359px]:px-2 lg:hidden"
        }
      >
        <ListTree
          className={cn("h-4 w-4 shrink-0", isSeries && "max-[359px]:hidden")}
          aria-hidden="true"
        />
        {isSeries ? (
          <span className="tabular-nums">{UI.chapterNumber(order)}</span>
        ) : (
          <span className="max-sm:sr-only">{UI.readingList}</span>
        )}
      </button>

      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            tabIndex={-1}
            aria-hidden="true"
            onClick={close}
            className="absolute inset-0 h-full w-full cursor-default bg-black/40"
          />
          <div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={UI.readingList}
            className="reading-rail absolute inset-y-0 left-0 flex w-[min(20rem,86vw)] flex-col border-r border-border shadow-xl"
          >
            <div className="flex h-16 shrink-0 items-center justify-between gap-2 border-b border-border pl-[18px] pr-3">
              <div className="min-w-0">
                <p className="truncate font-serif text-base font-semibold leading-tight text-text">
                  {title}
                </p>
                <p className="mt-0.5 truncate font-sans text-2xs text-text-muted" title={subtitle}>
                  {subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={close}
                aria-label={UI.closeReadingList}
                className="touch flex h-8 w-8 shrink-0 items-center justify-center rounded-[3px] text-text-muted transition-colors hover:bg-surface hover:text-text"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="shrink-0">
              <ProgressMeter articles={articles} view={view} />
            </div>
            <div
              ref={listRef}
              className="reading-rail-scroll min-h-0 flex-1 overflow-y-auto pb-4 pt-1"
            >
              <ReadingList
                articles={articles}
                currentArticleId={currentArticleId}
                onNavigate={close}
                idPrefix="mobile"
                basePath={basePath}
                phases={phases}
                view={view}
              />
            </div>
            <div className="flex h-12 shrink-0 items-center justify-between gap-2 border-t border-border pl-[10px] pr-2">
              <Link
                href={homeHref}
                onClick={close}
                className={cn(navLink, "touch min-h-8 px-2 text-xs")}
              >
                <MapIcon className="h-3.5 w-3.5" aria-hidden="true" />
                {homeLabel}
              </Link>
              <LockButton />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
