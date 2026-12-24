"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from "react";
import { buttonSecondary } from "@/components/ui/classes";
import { readBeforeRevision } from "@/lib/content/revision";
import { CATEGORY_LABELS, LEVEL_LABELS, UI } from "@/lib/content/labels";
import type { SeriesOzet } from "@/lib/content/series-content";
import type { AdjacentArticle, ArticleDescriptor, CurrentArticle } from "@/lib/content/types";
import { phaseForOrder, type PhaseOutline } from "@/lib/content/series-progress";
import { ReaderProgressProvider, useReaderProgress } from "@/lib/progress/use-reader-progress";
import { readingUnitId, type ReadingView } from "@/lib/reader-data/reading-unit";
import { useReaderData, type ReaderDataMode } from "@/lib/reader-data/use-reader-data";
import {
  ReaderPreferencesProvider,
  useReaderPreferences,
} from "@/lib/preferences/use-reader-preferences";
import { ReaderSidebar } from "./reader-sidebar";
import { MobileReadingList } from "./mobile-reading-list";
import { ArticleNavigation, CompactArticleNavigation } from "./article-navigation";
import { CompletionControl } from "./completion-control";
import { ReadingSettings } from "./reading-settings";
import { ArticleToc } from "./article-toc";
import { ChapterHeader } from "./chapter-header";
import { ChapterEnd } from "./chapter-end";
import { FigureViewer } from "./figure-viewer";
import { ResumeNotice, type Landing } from "./resume-notice";
import { RevisionNotice } from "./revision-notice";
import { placeAt, SavedPlaceControl } from "./saved-place-control";
import { ScrollRegions } from "./scroll-regions";
import { ArticleMarks } from "./article-marks";
import { HighlightLayer } from "./highlight-layer";
import { LineGuideLayer } from "./line-guide-layer";
import { MarkAction } from "./mark-action";
import { ReaderNoticeBar, useReaderNotice } from "./reader-notice";
import { HighlightSelectionAction } from "./highlight-selection-action";
import { SyncStatus } from "./sync-status";
import { ReaderPager } from "./reader-pager";
import { SeriesChapterEnd } from "./series-chapter-end";
import { SeriesPager } from "./series-pager";
import { SeriesToolbar } from "./series-toolbar";
import { useReaderLayout } from "@/lib/reader-layout/use-reader-layout";
import { useWheelPaging } from "@/lib/reader-layout/use-wheel-paging";
import { sectionStillThere } from "@/lib/reader-layout/reading-anchor";
import { findStoredPlace, type StoredPlace } from "@/lib/reader-layout/stored-place";
import { useOzetCompletion } from "@/lib/reader/use-ozet-completion";
import { leaveSpotBehind, useReadingView } from "@/lib/reader/use-reading-view";
import { STARTED_RATIO, TOOLBAR_OFFSET_PX } from "@/lib/reader/version";
import {
  textAnchorSchema,
  type HighlightRecord,
  type ProgressRecord,
  type SavedPlaceRecord,
} from "@/lib/reader-data/schema";
import { takeLocalReadingCount } from "@/lib/reader-data/local-notice";
import { focusInPlace } from "@/lib/focus";
import { cn } from "@/lib/utils";

/** Where the reader was just put, for the notice that says so. */
type Arrival = { landing: Landing; preview: string | null; at?: HTMLElement | null };

/** The same, said in the series reader's notice bar. */
const ARRIVED: Record<Landing, string> = {
  paragraph: UI.backAtPlace,
  section: UI.paragraphGone,
  start: UI.sectionGone,
  "mark-section": UI.markGoneSection,
  "mark-start": UI.markGoneStart,
};

/** Share of the summary that has passed the bottom edge once its end is on screen. */
const OZET_END_RATIO = 0.97;
/** Closer than this to where another device stopped, there is nothing to offer. */
const FURTHER_RATIO = 0.05;
/** A jump is over once the page has stood still this long. */
const JUMP_SETTLED_MS = 400;

const START: StoredPlace = { anchor: null, headingId: null, ratio: 0 };

/** One opening of one body in one layout, and whether its reader has been placed yet. */
type Visit = { unitId: string; mode: string; done: boolean };

/**
 * What the address led to on this visit, remembered after it is taken out of the address: the
 * account's own word on where the reader was must not pull them away from it.
 */
type LinkedSpot = {
  unitId: string;
  /** The bookmark's place, once this browser knows it; a mark is found by its own layer. */
  bookmark: StoredPlace | null;
  /** False for a bookmark that may still come with the account's record. */
  found: boolean;
};

/** The opening paragraph: a reader who stopped there is already where the page opens. */
function isStartOf({ anchor, headingId, ratio }: StoredPlace) {
  return anchor
    ? anchor.blockIndex === 0 && anchor.blockOffset <= 0
    : !headingId && ratio <= STARTED_RATIO;
}

type Props = {
  articles: ArticleDescriptor[];
  current: CurrentArticle;
  prev: AdjacentArticle;
  next: AdjacentArticle;
  children: ReactNode;
  /** Route base for article links; the series reader passes "/seri". */
  basePath?: string;
  listTitle?: string;
  listSubtitle?: string;
  homeHref?: string;
  /** What `homeHref` is: the series' roadmap (default), or the archive's index. */
  homeLabel?: string;
  /** The series roadmap's phases; the reading list and the chapter header follow them. */
  phases?: PhaseOutline[];
  /**
   * A chapter of a series rather than an archive article. Its title lives in frontmatter
   * and the text opens on an `h2`, so the shell sets the title above it; and the text is
   * revised after publication, so a stored place may no longer be in it.
   */
  isSeries?: boolean;
  /**
   * The chapter's teaching summary, its second view. "none" and "failed" open the full text
   * for a reader of the summaries too, and tell them why. An archive article passes nothing.
   */
  ozet?: SeriesOzet;
};

function placeOf(record: SavedPlaceRecord | ProgressRecord): StoredPlace {
  return { anchor: record.anchor, headingId: record.headingId, ratio: record.scrollRatio };
}

function squash(text: string | null | undefined): string | null {
  return text?.replace(/\s+/g, " ").trim() || null;
}

function ReaderShellInner({
  articles,
  current,
  prev,
  next,
  children,
  basePath = "/read",
  listTitle,
  listSubtitle,
  homeHref,
  homeLabel = UI.roadmap,
  phases,
  isSeries = false,
  ozet,
}: Props) {
  const { ready, setCurrentArticle, recordPosition, setCompleted, entryOf } = useReaderProgress();
  const {
    progressOf,
    savedPlaceOf,
    savePlace,
    removeSavedPlace,
    addHighlight,
    removeHighlight,
    resetVersionOf,
    placeElsewhere,
    mode,
    recordState,
  } = useReaderData();
  const resetVersion = resetVersionOf(current.articleId);
  const { preferences, updatePreference } = useReaderPreferences();

  // Both bodies are in the page and the stylesheet shows one of them, so switching asks the
  // server for nothing. Everything below that measures, records or turns pages works on the
  // body on screen; marks, headings and figures belong to the full text and stay with it.
  const ozetBody = typeof ozet === "object" ? ozet : null;
  const leaveViewRef = useRef(() => {});
  const holdPlaceRef = useRef(() => {});
  const { view, requested, resolved, choose, readOn, announcement } = useReadingView({
    enabled: isSeries,
    articleId: current.articleId,
    hasOzet: ozetBody !== null,
    onLeave: () => leaveViewRef.current(),
    onHistoryStep: () => holdPlaceRef.current(),
  });
  const unitId = readingUnitId(current.articleId, view);
  const fullRef = useRef<HTMLDivElement>(null);
  const ozetRef = useRef<HTMLDivElement>(null);
  const bodyRef = view === "ozet" ? ozetRef : fullRef;
  // Whether this reader had read the article before its last editorial revision.
  // Decided once, in the render where progress becomes available — the same render
  // that lets the saved position be restored — and frozen for the visit: reading on
  // refreshes lastReadAt and must not flip the notice or the resume pill mid-article.
  // A progress reset arriving mid-visit is the one exception: that reading is gone.
  const revisedSinceRead = useMemo(
    () => (ready ? readBeforeRevision(entryOf(current.articleId), current.revisedAt) : false),
    // eslint-disable-next-line react-hooks/exhaustive-deps -- frozen per article on purpose
    [ready, current.articleId, current.revisedAt, resetVersion],
  );
  const readingAreaRef = useRef<HTMLElement>(null);
  const [activeHeadingId, setActiveHeadingId] = useState<string | null>(null);
  const [arrival, setArrival] = useState<Arrival | null>(null);
  const { notice, say, close: closeNotice } = useReaderNotice();
  const openContentsRef = useRef(() => {});
  const reflowKey = [
    preferences.fontScale,
    preferences.lineSpacing,
    preferences.measure,
    preferences.fontFamily,
    preferences.paragraphSpacing,
    preferences.firstLineIndent,
    preferences.hyphenation,
    preferences.letterSpacing,
  ].join(":");
  const {
    effectiveMode,
    isPagedAvailable,
    measure,
    captureAnchor,
    forgetAnchor,
    readingBlock,
    leaveBody,
    returnToBody,
    isLayoutSettling,
    navigateTo,
    navigateToAnchor,
    navigateToElement,
    pageIndex,
    pageCount,
    previousPage,
    nextPage,
    turnPage,
    layoutVersion,
  } = useReaderLayout({
    containerRef: bodyRef,
    preferredMode: preferences.readingMode,
    reflowKey,
    isSeries,
  });

  // The chapter title sits above the text in the flowing layout. Once it has
  // scrolled under the toolbar, the toolbar says it instead, so the reader can
  // always tell which chapter this is; the paged frame has no room above its
  // columns, so there the toolbar carries it throughout.
  const chapterHeaderRef = useRef<HTMLElement>(null);
  const [titleInView, setTitleInView] = useState(true);
  const headerShown = isSeries && effectiveMode !== "paged";
  useEffect(() => {
    const element = chapterHeaderRef.current;
    if (!headerShown || !element || typeof IntersectionObserver === "undefined") {
      setTitleInView(false);
      return;
    }
    setTitleInView(true);
    const observer = new IntersectionObserver(([entry]) => setTitleInView(entry.isIntersecting), {
      rootMargin: `-${TOOLBAR_OFFSET_PX}px 0px 0px 0px`,
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [headerShown, current.articleId]);
  const currentPhase = phases ? phaseForOrder(current.readingOrder, phases) : null;
  const toolbarContext = isSeries
    ? titleInView
      ? null
      : current.title
    : preferences.focusMode
      ? null
      : CATEGORY_LABELS[current.category];

  // In the paged layout the frame does not scroll, so a scroll over the article is
  // a page turn — one per gesture, however long its momentum runs on.
  useWheelPaging({
    areaRef: readingAreaRef,
    contentRef: bodyRef,
    enabled: effectiveMode === "paged",
    onTurn: turnPage,
  });

  const readyRef = useRef(ready);
  readyRef.current = ready;
  const restoringRef = useRef(false);
  const lastRecordRef = useRef(0);
  // Whether the view was put at a stored position on this visit, and the reset version
  // it was stored under; see the reset effect below.
  const restoredFromStoreRef = useRef(false);
  const seenResetRef = useRef<number | null>(null);
  const resetVersionRef = useRef(resetVersion);
  resetVersionRef.current = resetVersion;
  /**
   * Persisting is held back until the saved position has been put back on screen.
   * Without this a resize — a mobile URL bar collapsing is enough — or an early
   * scroll event overwrites the stored position with the top of the article before
   * the reader ever sees where they were.
   */
  const restoreRef = useRef<Visit>({ unitId: "", mode: "", done: false });
  /** A scroll the record has not caught up with yet; see `recordHere`. */
  const unsavedRef = useRef(false);
  /**
   * The bodies the reader has scrolled in on this visit, rather than only been placed in. Kept
   * for each: a look at the other view does not undo the reading in this one.
   */
  const movedInRef = useRef(new Set<string>());
  /** The offset the reader was last put at; a scroll event that finds them there is not theirs. */
  const putAtRef = useRef(0);
  const offsetRef = useRef<() => number>(() => 0);
  offsetRef.current = () =>
    effectiveMode === "paged" ? (bodyRef.current?.scrollLeft ?? 0) : window.scrollY;
  const linkRef = useRef<LinkedSpot | null>(null);
  /** The reader has a place of their own here now; a bookmark still to come is not awaited. */
  const stopAwaitingBookmark = useCallback(() => {
    if (!isSeries || !linkRef.current || linkRef.current.found) return;
    linkRef.current = null;
    leaveSpotBehind();
  }, [isSeries]);
  /** Running while a jump the reader asked for moves the text; see `noteJump`. */
  const jumpTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  /** The body the reader last saw on this visit; null until the first one is up. */
  const shownUnitRef = useRef<string | null>(null);
  /** Whether the reader went to the other view from the middle of the summary. */
  const leftHalfwayRef = useRef(false);

  /** Puts the reader at a stored place, or at the nearest one an edited text still has. */
  const goToStoredPlace = useCallback(
    (place: StoredPlace, behavior: ScrollBehavior): Arrival => {
      const root = bodyRef.current;
      if (!root) return { landing: "paragraph", preview: null };
      const found = findStoredPlace(root, place, isSeries);
      switch (found.kind) {
        case "paragraph":
          navigateToAnchor(found.at, behavior);
          return {
            landing: "paragraph",
            preview: squash(found.at.block.textContent),
            at: found.at.block,
          };
        case "section":
          navigateTo({ headingId: found.headingId, ratio: 0 }, behavior);
          return {
            landing: "section",
            preview: null,
            at: document.getElementById(found.headingId),
          };
        case "start":
          navigateTo({ headingId: null, ratio: 0 }, behavior);
          return { landing: "start", preview: null };
        case "estimate":
          navigateTo(found, "auto");
          // A ratio measured on older wording can lead out of the section it belongs to.
          if (isSeries && found.headingId && measure().headingId !== found.headingId) {
            navigateTo({ headingId: found.headingId, ratio: 0 }, "auto");
          }
          return { landing: "paragraph", preview: squash(place.anchor?.exactText) };
      }
    },
    [bodyRef, isSeries, measure, navigateTo, navigateToAnchor],
  );

  const dismissArrival = useCallback(() => setArrival(null), []);

  /**
   * Taken to a heading or a mark, a reader has not read what lies before it. Until the page
   * comes to rest its positions are stored without counting the chapter as finished.
   */
  const noteJump = useCallback(() => {
    if (jumpTimerRef.current) clearTimeout(jumpTimerRef.current);
    jumpTimerRef.current = setTimeout(() => {
      jumpTimerRef.current = null;
    }, JUMP_SETTLED_MS);
  }, []);
  useEffect(
    () => () => {
      if (jumpTimerRef.current) clearTimeout(jumpTimerRef.current);
    },
    [],
  );

  const goToHeading = useCallback(
    (headingId: string) => {
      noteJump();
      navigateTo({ headingId, ratio: 0 });
    },
    [navigateTo, noteJump],
  );

  const goToMark = useCallback(
    (target: Range, behavior?: ScrollBehavior) => {
      noteJump();
      navigateToElement(target, behavior);
    },
    [navigateToElement, noteJump],
  );

  /**
   * Says where the reader was put: the archive in its pill, a series in its notice bar.
   * `resumed` is the stored place the chapter opened at. A reader who starts over from it is
   * offered the way back, because a slip there would cost them their place.
   */
  const tellArrival = useCallback(
    (reached: Arrival, resumed?: StoredPlace) => {
      if (!isSeries) {
        setArrival(reached);
        return;
      }
      const revised = view === "tam" && revisedSinceRead;
      const tell = ({ landing }: Arrival) =>
        say({
          text:
            landing === "paragraph" && revised
              ? `${UI.revisionSinceReadLabel}. ${ARRIVED.paragraph}.`
              : ARRIVED[landing],
          revisedSinceRead: revised,
          action:
            resumed && landing !== "start"
              ? { label: UI.startOver, run: () => startOver(resumed) }
              : undefined,
        });
      const startOver = (from: StoredPlace) => {
        noteJump();
        forgetAnchor();
        navigateTo({ headingId: null, ratio: 0 }, "auto");
        say({
          text: UI.startedOver,
          action: {
            label: UI.backToPlace,
            run: () => {
              noteJump();
              tell(goToStoredPlace(from, "auto"));
            },
          },
        });
      };
      tell(reached);
    },
    [forgetAnchor, goToStoredPlace, isSeries, navigateTo, noteJump, revisedSinceRead, say, view],
  );

  const jumpToPlace = useCallback(
    (place: SavedPlaceRecord) => {
      noteJump();
      const reached = goToStoredPlace({ ...place, ratio: place.scrollRatio }, "smooth");
      if (isSeries) focusInPlace(reached.at);
      // Back at their own paragraph the reader sees it; anywhere else needs saying.
      if (reached.landing !== "paragraph") tellArrival(reached);
      else setArrival(null);
    },
    [goToStoredPlace, isSeries, noteJump, tellArrival],
  );

  /** The mark in the address, reached. It stays there in the archive, as it always has. */
  const arriveAtMark = useCallback(
    (target: Range, behavior?: ScrollBehavior) => {
      goToMark(target, behavior);
      if (isSeries) leaveSpotBehind();
    },
    [goToMark, isSeries],
  );

  const showMarkMissing = useCallback(
    (mark: HighlightRecord) => {
      const root = fullRef.current;
      const headingId = root && sectionStillThere(root, mark.headingId) ? mark.headingId : null;
      navigateTo({ headingId, ratio: 0 }, "auto");
      tellArrival({ landing: headingId ? "mark-section" : "mark-start", preview: null });
      // Said once; a reload brings them to where they have read since, not to this again.
      if (isSeries) leaveSpotBehind();
    },
    [isSeries, navigateTo, tellArrival],
  );

  const saveThisPlace = useCallback(() => {
    const root = fullRef.current;
    if (!root) return;
    const { articleId } = current;
    const before = savedPlaceOf(articleId);
    const { headingId, ratio, preview, anchor } = placeAt(root, measure, captureAnchor);
    savePlace(articleId, headingId, ratio, preview, anchor);
    // The bookmark the address asked for is this one now, and the reader is at it.
    stopAwaitingBookmark();
    say({
      text: before ? UI.bookmarkMoved : UI.bookmarkPlaced,
      brief: true,
      action: {
        label: UI.undo,
        run: () => {
          if (!before) removeSavedPlace(articleId);
          else {
            const { headingId, scrollRatio, previewText, anchor } = before;
            savePlace(articleId, headingId, scrollRatio, previewText, anchor);
          }
        },
      },
    });
  }, [
    captureAnchor,
    current,
    measure,
    removeSavedPlace,
    savePlace,
    savedPlaceOf,
    say,
    stopAwaitingBookmark,
  ]);

  const confirmMark = useCallback(
    (highlightId: string) =>
      say({
        text: UI.markSaved,
        brief: true,
        action: { label: UI.undo, run: () => removeHighlight(highlightId) },
      }),
    [removeHighlight, say],
  );
  const confirmUnmark = useCallback(
    (mark: HighlightRecord) =>
      say({
        text: UI.highlightRemoved,
        brief: true,
        action: {
          label: UI.undo,
          run: () => addHighlight(mark.articleId, textAnchorSchema.parse(mark)),
        },
      }),
    [addHighlight, say],
  );

  // Record the visited article once progress has hydrated (avoids clobbering saved state).
  useEffect(() => {
    if (!ready || !resolved) return;
    setCurrentArticle(unitId);
  }, [ready, resolved, unitId, setCurrentArticle]);

  /** Stores where the reader is in the body on screen, unless that is not their place yet. */
  const recordHere = useCallback(
    ({ ratio, headingId } = measure()) => {
      const restore = restoreRef.current;
      if (!readyRef.current || !restore.done || restore.unitId !== unitId) return;
      // A preference change reflows the text under the reader before the position is
      // put back; recording in that window would save a place they never read to.
      if (isLayoutSettling()) return;
      lastRecordRef.current = Date.now();
      unsavedRef.current = false;
      const completion = !isSeries ? "end" : jumpTimerRef.current ? "none" : "arrival";
      recordPosition(unitId, headingId, ratio, captureAnchor(), completion);
    },
    [captureAnchor, isLayoutSettling, isSeries, measure, recordPosition, unitId],
  );

  /** Where the reader was when the notice came; it leaves once they have read on from there. */
  const noticeFromRef = useRef<number | null>(null);
  useEffect(() => {
    noticeFromRef.current = null;
  }, [notice]);
  const leaveNoticeBehind = useCallback(() => {
    const frame = effectiveMode === "paged" ? bodyRef.current : null;
    const at = frame ? frame.scrollLeft : window.scrollY;
    const room = frame ? frame.clientWidth : window.innerHeight;
    if (jumpTimerRef.current) noticeFromRef.current = null;
    else if (noticeFromRef.current === null) noticeFromRef.current = at;
    else if (Math.abs(at - noticeFromRef.current) > room * 0.8) closeNotice();
  }, [bodyRef, closeNotice, effectiveMode]);

  // Track scroll: the active heading every frame, the persisted position at a gentler cadence.
  useEffect(() => {
    let frame = 0;
    let recordTimer: ReturnType<typeof setTimeout> | null = null;

    function capturePosition(persist: boolean) {
      const position = measure();
      setActiveHeadingId(position.headingId);
      if (persist) recordHere(position);
    }

    function onScroll(event: Event) {
      if (restoringRef.current) return;
      if (event.type === "scroll" && Math.abs(offsetRef.current() - putAtRef.current) > 1) {
        movedInRef.current.add(unitId);
        // Before the text is at its place, a scroll is the browser's: it puts back the offset
        // it kept for an entry the reader stepped back to.
        const { unitId: settled, done } = restoreRef.current;
        if (done && settled === unitId) readOn();
        stopAwaitingBookmark();
      }
      unsavedRef.current = true;
      if (jumpTimerRef.current) noteJump();
      leaveNoticeBehind();
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const elapsed = Date.now() - lastRecordRef.current;
        if (elapsed >= 200) {
          if (recordTimer) {
            clearTimeout(recordTimer);
            recordTimer = null;
          }
          capturePosition(true);
          return;
        }

        capturePosition(false);
        if (!recordTimer) {
          recordTimer = setTimeout(() => {
            recordTimer = null;
            if (!restoringRef.current) capturePosition(true);
          }, 200 - elapsed);
        }
      });
    }
    const scrollTarget = effectiveMode === "paged" ? bodyRef.current : window;
    scrollTarget?.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      scrollTarget?.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
      if (recordTimer) clearTimeout(recordTimer);
    };
  }, [
    bodyRef,
    effectiveMode,
    leaveNoticeBehind,
    measure,
    noteJump,
    readOn,
    recordHere,
    stopAwaitingBookmark,
    unitId,
  ]);

  // The reader switched views. The place they leave is noted while it is still on screen;
  // the other body then opens where they left it, or from its stored place or its top when
  // they have not been in it on this visit (the restore effect below).
  leaveViewRef.current = () => {
    if (unsavedRef.current && !restoringRef.current) recordHere();
    // Until the page has settled, what is on screen is the browser's guess at the place, not
    // the reader's: noted here, it would open again instead of the one that is stored.
    const { unitId: settled, done } = restoreRef.current;
    if (done && settled === unitId && !restoringRef.current) leaveBody();
    const readInto = effectiveMode === "paged" ? pageIndex > 0 : window.scrollY > TOOLBAR_OFFSET_PX;
    leftHalfwayRef.current =
      view === "ozet" &&
      movedInRef.current.has(unitId) &&
      readInto &&
      measure().ratio < OZET_END_RATIO;
  };
  useLayoutEffect(() => {
    if (!resolved) return;
    const before = shownUnitRef.current;
    shownUnitRef.current = unitId;
    if (before === null || before === unitId) return;
    closeNotice();
    // Selected words belong to the text that just left the screen.
    window.getSelection()?.removeAllRanges();
    unsavedRef.current = false;
    if (returnToBody()) {
      restoreRef.current = { unitId, mode: effectiveMode, done: true };
      setActiveHeadingId(measure().headingId);
    } else {
      window.scrollTo(0, 0);
    }
    putAtRef.current = offsetRef.current();
  }, [resolved, unitId, closeNotice, effectiveMode, measure, returnToBody]);

  // After Back or Forward the browser scrolls to the offset it kept for that entry; the
  // reader's own place, which survives a change of text size, is put back over it. A body
  // they had not settled in yet has no such place on this visit: it opens where it was last
  // read, as it does without the browser's guess.
  const returnToBodyRef = useRef(returnToBody);
  returnToBodyRef.current = returnToBody;
  const openedAtRef = useRef<{ unitId: string; open: () => void } | null>(null);
  holdPlaceRef.current = () => {
    restoringRef.current = true;
    window.requestAnimationFrame(() =>
      window.requestAnimationFrame(() => {
        const opened = openedAtRef.current;
        if (!returnToBodyRef.current() && opened?.unitId === shownUnitRef.current) opened.open();
        putAtRef.current = offsetRef.current();
        restoringRef.current = false;
      }),
    );
  };

  const tellArrivalRef = useRef(tellArrival);
  tellArrivalRef.current = tellArrival;
  /** Puts the reader at a stored place; nothing is recorded until the page rests there. */
  const settleAt = useCallback(
    (visit: Visit, place: StoredPlace, quietly: boolean) => {
      restoringRef.current = true;
      const reached = goToStoredPlace(place, "auto");
      const placedAt = window.scrollY;
      openedAtRef.current = {
        unitId: visit.unitId,
        open: () => goToStoredPlace(place, "auto"),
      };
      if (!quietly) tellArrivalRef.current(reached, place);
      // Two frames on, the page has settled here; except on a slow reload, where the browser
      // may only now have put back its own offset. Then the reader's place goes over it again.
      const settle = (retry: boolean) =>
        window.requestAnimationFrame(() =>
          window.requestAnimationFrame(() => {
            const wanted = restoreRef.current === visit;
            if (retry && wanted && Math.abs(window.scrollY - placedAt) > 1) {
              goToStoredPlace(place, "auto");
              settle(false);
              return;
            }
            putAtRef.current = offsetRef.current();
            restoringRef.current = false;
            if (!wanted) return;
            visit.done = true;
            if (isSeries && linkRef.current?.bookmark === place) leaveSpotBehind();
            // Seed the layout's remembered paragraph so a preference change made before the
            // first scroll still holds the reader's place.
            captureAnchor();
          }),
        );
      settle(true);
    },
    [captureAnchor, goToStoredPlace, isSeries],
  );

  // Restore the saved position once, after fonts and layout settle.
  const restoredUnitRef = useRef<string | null>(null);
  useEffect(() => {
    if (!ready || !resolved) return;
    const restore = restoreRef.current;
    if (restore.unitId === unitId && restore.mode === effectiveMode) return;
    // The same text laid out anew keeps its reader where they are; they came from nowhere.
    const relaidOut = isSeries && restore.unitId === unitId;
    const restoring = { unitId, mode: effectiveMode, done: false };
    restoreRef.current = restoring;
    const switched = restoredUnitRef.current !== null && restoredUnitRef.current !== unitId;
    restoredUnitRef.current = unitId;
    restoredFromStoreRef.current = false;
    if (!relaidOut) {
      movedInRef.current.delete(unitId);
      putAtRef.current = offsetRef.current();
    }
    openedAtRef.current = null;
    const resetAtStart = resetVersionRef.current;

    const params = new URLSearchParams(window.location.search);
    const saved = params.has("place") ? savedPlaceOf(current.articleId) : null;
    if (params.has("highlight")) linkRef.current = { unitId, bookmark: null, found: true };
    else if (params.has("place")) {
      linkRef.current = { unitId, bookmark: saved && placeOf(saved), found: saved !== null };
    }
    // Laid out anew before they have read on, the text keeps the reader at what they came for,
    // though the address no longer names it.
    const link = relaidOut && linkRef.current?.unitId === unitId ? linkRef.current : null;
    // A mark the text does not have never takes its reader anywhere; they stay where they read.
    const moved = movedInRef.current.has(unitId);
    const toMark = params.has("highlight") && !(relaidOut && moved);
    const explicitPlace = saved ? linkRef.current!.bookmark : link && !moved ? link.bookmark : null;
    const record = progressOf(unitId);
    const place = explicitPlace ?? (record ? placeOf(record) : START);
    setActiveHeadingId(place.headingId);

    const finish = () => {
      restoring.done = true;
      captureAnchor();
    };

    // Nothing to return to when the stored position is the opening paragraph: the
    // reader is already there, and scrolling the title out of view would be worse
    // than doing nothing. A highlight deep link is likewise an explicit destination
    // the automatic restore would only fight; persistence still resumes for both.
    const atArticleStart = isStartOf(place);
    if (toMark || atArticleStart) {
      if (isSeries && saved && !toMark) leaveSpotBehind();
      if (atArticleStart) openedAtRef.current = { unitId, open: () => window.scrollTo(0, 0) };
      finish();
      // Reading on in the summary, they came for more on something: it is further down here,
      // under a heading they have not seen.
      if (atArticleStart && switched && leftHalfwayRef.current) {
        say({
          text: UI.fullTextAtStart,
          action: { label: UI.tableOfContents, run: () => openContentsRef.current() },
        });
      }
      return;
    }

    const run = () => {
      // The reader went to the other view meanwhile; this one is placed when they return.
      if (restoreRef.current !== restoring) return;
      // A progress reset landed while the fonts loaded: the place read above is gone.
      if (!explicitPlace && resetVersionRef.current !== resetAtStart) {
        setActiveHeadingId(null);
        finish();
        return;
      }
      // A saved place is a destination the reader picked; only progress is reset-bound.
      restoredFromStoreRef.current = !explicitPlace;
      settleAt(restoring, place, relaidOut);
    };

    const fonts = document.fonts;
    if (switched && fonts?.status === "loaded") {
      // The page has long settled: open the other body at its place, not above it.
      run();
    } else if (fonts?.ready) {
      fonts.ready.then(() => window.requestAnimationFrame(run)).catch(() => run());
    } else {
      window.requestAnimationFrame(run);
    }
  }, [
    ready,
    resolved,
    current.articleId,
    unitId,
    effectiveMode,
    isSeries,
    progressOf,
    savedPlaceOf,
    captureAnchor,
    say,
    settleAt,
  ]);

  /** Whoever goes on to another chapter takes along the view they are in. */
  const noteChapterLink = ({ target }: MouseEvent) => {
    const link = target instanceof Element ? target.closest("a[href]") : null;
    if (!(link instanceof HTMLAnchorElement)) return;
    const { origin, pathname } = window.location;
    if (link.origin !== origin || link.pathname === pathname) return;
    if (link.pathname.startsWith(`${basePath}/`)) readOn();
  };

  /** Pressing the switch leaves the focus on it, where the arrows would switch again. */
  const chooseView = (chosen: ReadingView, byPointer: boolean) => {
    choose(chosen);
    if (byPointer && effectiveMode === "paged") {
      readingAreaRef.current?.focus({ preventScroll: true });
    }
  };

  const ozetUnitId = readingUnitId(current.articleId, "ozet");
  useOzetCompletion({
    active: view === "ozet" && ready && resolved,
    unitId: ozetUnitId,
    wordCount: ozetBody?.wordCount ?? 0,
    completed: entryOf(ozetUnitId).completed,
    atEnd: () => measure().ratio >= OZET_END_RATIO,
    onRead: () => setCompleted(ozetUnitId, true),
  });

  // The account's reading was reset elsewhere, and this device learned it only after
  // putting the reader back at a place stored before the reset. Left there, the next
  // scroll would save that place — and the completion it implies — straight back. So
  // the reader returns to the start, as after "Baştan başla". A view the reader
  // reached on their own this visit is theirs and stays.
  useEffect(() => {
    if (!ready) return;
    const seen = seenResetRef.current;
    seenResetRef.current = resetVersion;
    if (seen === null || resetVersion <= seen || !restoredFromStoreRef.current) return;
    restoredFromStoreRef.current = false;
    setArrival(null);
    closeNotice();
    forgetAnchor();
    navigateTo({ headingId: null, ratio: 0 }, "auto");
  }, [ready, resetVersion, closeNotice, forgetAnchor, navigateTo]);

  // The account's answer came after the chapter was up: with the bookmark the address asks for,
  // or with word that another device had read on in it. A reader who has not moved is taken
  // there, as if the place had been known from the start; one who has is asked, once, about the
  // reading. After the effect above: a reset that came with the answer clears the older place
  // first.
  const answeredUnitRef = useRef<string | null>(null);
  useEffect(() => {
    if (!isSeries) return;
    const link = linkRef.current?.unitId === unitId ? linkRef.current : null;
    const saved = link && !link.found ? savedPlaceOf(current.articleId) : null;
    const elsewhere =
      placeElsewhere?.articleId === unitId && answeredUnitRef.current !== unitId
        ? placeElsewhere
        : null;
    if (!saved && !elsewhere) return;
    let frame = 0;
    const answer = () => {
      if (!restoreRef.current.done) {
        frame = window.requestAnimationFrame(answer);
        return;
      }
      if (elsewhere) answeredUnitRef.current = unitId;
      if (link?.found) return;
      const goTo = (place: StoredPlace) => {
        restoreRef.current = { unitId, mode: effectiveMode, done: false };
        settleAt(restoreRef.current, place, false);
      };
      const moved = movedInRef.current.has(unitId);
      if (link && saved && !moved) {
        link.found = true;
        link.bookmark = placeOf(saved);
        restoredFromStoreRef.current = false;
        if (!isStartOf(link.bookmark)) {
          goTo(link.bookmark);
          return;
        }
        // At the opening paragraph the page opens with its title, and nothing needs saying.
        closeNotice();
        navigateTo(START, "auto");
        putAtRef.current = offsetRef.current();
        leaveSpotBehind();
        return;
      }
      if (!elsewhere) return;
      const place = placeOf(elsewhere);
      if (isStartOf(place)) return;
      if (!moved) {
        restoredFromStoreRef.current = true;
        goTo(place);
      } else if (place.ratio - measure().ratio > FURTHER_RATIO) {
        say({
          text: UI.readFurtherElsewhere,
          action: {
            label: UI.goThere,
            run: () => {
              noteJump();
              tellArrivalRef.current(goToStoredPlace(place, "auto"), place);
            },
          },
        });
      }
    };
    answer();
    return () => window.cancelAnimationFrame(frame);
  }, [
    placeElsewhere,
    savedPlaceOf,
    current.articleId,
    unitId,
    isSeries,
    effectiveMode,
    closeNotice,
    goToStoredPlace,
    measure,
    navigateTo,
    noteJump,
    say,
    settleAt,
  ]);

  // Someone who opened an account from a chapter comes back to it with an empty record. Told
  // once, here or on the front page, and after the account's own word on where they were.
  const noticeRef = useRef(notice);
  noticeRef.current = notice;
  useEffect(() => {
    if (!isSeries || mode !== "account" || !ready || !resolved || recordState === "pending") return;
    let frame = 0;
    const tell = () => {
      if (!restoreRef.current.done) {
        frame = window.requestAnimationFrame(tell);
        return;
      }
      if (noticeRef.current) return;
      const apart = takeLocalReadingCount();
      if (apart > 0) say({ text: UI.localReadingApart(apart) });
    };
    frame = window.requestAnimationFrame(tell);
    return () => window.cancelAnimationFrame(frame);
  }, [isSeries, mode, ready, resolved, recordState, say]);

  return (
    <div
      className="reader-shell flex min-h-screen bg-bg"
      data-reading-mode={effectiveMode}
      data-line-guide={preferences.lineGuide}
      data-series={isSeries || undefined}
      data-ozet={ozetBody ? "ready" : undefined}
      onClickCapture={noteChapterLink}
    >
      <a
        href="#main"
        className={cn(
          "sr-only z-[60] rounded-md border border-border bg-surface px-3 py-2 font-sans text-sm text-text focus:not-sr-only focus:left-4 focus:top-4",
          // Placed on the page, the focused link pulls the reader to its top, and their place
          // is recorded there; in a series it opens where they are.
          isSeries ? "focus:fixed" : "focus:absolute",
        )}
      >
        {UI.skipToContent}
      </a>

      {!preferences.focusMode && (
        <ReaderSidebar
          articles={articles}
          currentArticleId={current.articleId}
          basePath={basePath}
          title={listTitle}
          subtitle={listSubtitle}
          homeHref={homeHref}
          homeLabel={homeLabel}
          phases={phases}
          view={requested}
        />
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        {isSeries ? (
          <SeriesToolbar
            list={{
              articles,
              currentArticleId: current.articleId,
              basePath,
              title: listTitle,
              subtitle: listSubtitle,
              homeHref,
              homeLabel,
              phases,
              view: requested,
            }}
            order={current.readingOrder}
            total={current.totalCount}
            title={toolbarContext}
            viewSwitch={ozetBody ? { view, onChoose: chooseView } : null}
            sidebarOpen={!preferences.focusMode}
            onToggleSidebar={() => updatePreference("focusMode", !preferences.focusMode)}
            tools={{
              view,
              articleId: current.articleId,
              textRef: fullRef,
              frameRef: readingAreaRef,
              activeHeadingId,
              isPagedAvailable,
              isPaged: effectiveMode === "paged",
              onGoToHeading: goToHeading,
              onJumpToPlace: jumpToPlace,
              onJumpToTarget: goToMark,
              onSavePlace: saveThisPlace,
              chapters: articles,
              basePath,
              openContentsRef,
            }}
          />
        ) : (
          <header className="sticky top-0 z-40 border-b border-border bg-bg">
            <div className="reader-area flex h-14 items-center justify-between gap-3 max-[359px]:gap-2">
              <div className="flex min-w-0 items-center gap-2 max-[359px]:gap-1.5 sm:gap-3">
                <MobileReadingList
                  articles={articles}
                  currentArticleId={current.articleId}
                  basePath={basePath}
                  title={listTitle}
                  subtitle={listSubtitle}
                  homeHref={homeHref}
                  homeLabel={homeLabel}
                  phases={phases}
                />
                <p className="min-w-0 truncate font-sans text-2xs text-text-muted">
                  <span className="font-medium text-text">
                    {/* A phone has ~75px here: "Bölüm 38 / 1…" lost the very number
                        it exists to show, so the word is dropped visually there. */}
                    <span className="sm:hidden" aria-hidden="true">
                      {UI.chapterShort(current.readingOrder, current.totalCount)}
                    </span>
                    <span className="max-sm:sr-only">
                      {UI.chapter(current.readingOrder, current.totalCount)}
                    </span>
                  </span>
                  {toolbarContext && (
                    <span className="hidden sm:inline">
                      <span className="px-1.5 text-text-faint">·</span>
                      {toolbarContext}
                    </span>
                  )}
                </p>
                {/* Chapter navigation sits with the chapter number. Below `lg` the toolbar
                    still carries the reading-list button and has no room for it, so the
                    article footer keeps these controls there. */}
                <div className="hidden shrink-0 lg:block">
                  <CompactArticleNavigation prev={prev} next={next} basePath={basePath} />
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-1.5 max-[359px]:gap-1 sm:gap-3">
                {/* Series chapters show level and time under their title; the paged
                    frame has no title block, so there the toolbar keeps them. */}
                {!preferences.focusMode && !headerShown && (
                  <p className="mr-1 hidden items-center gap-2 font-sans text-2xs text-text-muted sm:flex">
                    <span>{LEVEL_LABELS[current.level]}</span>
                    <span className="text-text-faint">·</span>
                    <span>{UI.readingTime(current.readingMinutes)}</span>
                  </p>
                )}
                <div className="hidden lg:block">
                  <CompletionControl articleId={current.articleId} compact />
                </div>
                <ArticleToc
                  containerRef={bodyRef}
                  activeHeadingId={effectiveMode === "paged" ? activeHeadingId : undefined}
                  onNavigate={(headingId) => navigateTo({ headingId, ratio: 0 })}
                />
                <SavedPlaceControl
                  articleId={current.articleId}
                  containerRef={bodyRef}
                  measure={measure}
                  captureAnchor={captureAnchor}
                />
                <ArticleMarks
                  articleId={current.articleId}
                  containerRef={bodyRef}
                  onJumpToPlace={jumpToPlace}
                  onJumpToTarget={navigateToElement}
                />
                <ReadingSettings isPagedAvailable={isPagedAvailable} />
                <SyncStatus />
              </div>
            </div>
          </header>
        )}
        {isSeries && (
          <p className="sr-only" aria-live="polite">
            {announcement && UI.viewOpened[announcement]}
          </p>
        )}

        {!isSeries && (
          <ResumeNotice
            articleId={current.articleId}
            show={arrival !== null}
            landing={arrival?.landing}
            preview={arrival?.preview}
            revisedSinceRead={revisedSinceRead}
            onDismiss={dismissArrival}
            onStartOver={() => {
              forgetAnchor();
              navigateTo({ headingId: null, ratio: 0 }, "auto");
            }}
          />
        )}

        <main ref={readingAreaRef} id="main" tabIndex={-1} className="flex-1 focus:outline-none">
          <article className="reader-area py-10">
            {isSeries && !headerShown && <h1 className="sr-only">{current.title}</h1>}
            {headerShown && (
              <ChapterHeader
                ref={chapterHeaderRef}
                eyebrow={
                  currentPhase
                    ? `${UI.phase(currentPhase.number)} · ${currentPhase.phase.title}`
                    : CATEGORY_LABELS[current.category]
                }
                title={current.title}
                meta={[
                  { text: LEVEL_LABELS[current.level] },
                  { text: UI.readingTime(current.readingMinutes), view: "tam" },
                  ...(ozetBody
                    ? [
                        { text: UI.readingTime(ozetBody.readingMinutes), view: "ozet" as const },
                        {
                          text: UI.chapterShort(current.readingOrder, current.totalCount),
                          phoneOnly: true,
                        },
                      ]
                    : []),
                ]}
              />
            )}
            {typeof ozet === "string" && (
              <p role="note" className="ozet-missing">
                <span>{ozet === "none" ? UI.ozetMissing : UI.ozetFailed}</span>
              </p>
            )}
            {current.revisedAt && current.revisionNote && (
              <div data-only-view="tam" className="contents">
                <RevisionNotice
                  revisedAt={current.revisedAt}
                  note={current.revisionNote}
                  sinceRead={revisedSinceRead}
                  compact={effectiveMode === "paged"}
                  concealed={effectiveMode === "paged" && pageIndex > 0}
                />
              </div>
            )}
            <div ref={fullRef} className="prose-reader" data-only-view="tam">
              {children}
            </div>
            {ozetBody && (
              <div
                ref={ozetRef}
                className="prose-reader"
                data-only-view="ozet"
                // Its columns scroll, and unlike the full text it holds nothing to focus.
                {...(effectiveMode === "paged" && {
                  tabIndex: 0,
                  role: "group",
                  "aria-label": UI.ozetView,
                })}
              >
                {ozetBody.content}
              </div>
            )}
            {effectiveMode === "paged" &&
              (isSeries ? (
                <SeriesPager
                  pageIndex={pageIndex}
                  pageCount={pageCount}
                  onPrevious={previousPage}
                  onNext={nextPage}
                  unitId={unitId}
                  view={view}
                  linkView={requested}
                  prev={prev}
                  next={next}
                  basePath={basePath}
                  meta={`${LEVEL_LABELS[current.level]} · ${UI.readingTime(
                    (view === "ozet" && ozetBody ? ozetBody : current).readingMinutes,
                  )}`}
                />
              ) : (
                <ReaderPager
                  pageIndex={pageIndex}
                  pageCount={pageCount}
                  onPrevious={previousPage}
                  onNext={nextPage}
                />
              ))}
            <HighlightLayer
              articleId={current.articleId}
              containerRef={fullRef}
              layoutVersion={layoutVersion}
              onNavigateToTarget={arriveAtMark}
              onTargetMissing={showMarkMissing}
            />
            <LineGuideLayer
              enabled={preferences.lineGuide}
              containerRef={bodyRef}
              layoutVersion={layoutVersion}
              articleId={current.articleId}
            />
            {!isSeries && (
              <HighlightSelectionAction articleId={current.articleId} containerRef={fullRef} />
            )}
            <ScrollRegions
              containerRef={fullRef}
              layoutVersion={layoutVersion}
              role={isSeries ? "group" : "region"}
            />
            <FigureViewer containerRef={fullRef} articleId={current.articleId} />
            {ozetBody && effectiveMode !== "paged" && (
              <div data-only-view="ozet" className="ozet-end">
                <button type="button" onClick={() => choose("tam")} className={buttonSecondary}>
                  {UI.readFullText}
                </button>
              </div>
            )}
            {isSeries ? (
              effectiveMode !== "paged" && (
                <SeriesChapterEnd
                  unitId={unitId}
                  view={view}
                  linkView={requested}
                  prev={prev}
                  next={next}
                  basePath={basePath}
                  homeHref={homeHref}
                />
              )
            ) : (
              <>
                {effectiveMode !== "paged" && (
                  <ChapterEnd
                    next={next}
                    basePath={basePath}
                    homeHref={homeHref}
                    homeLabel={homeLabel === UI.archive ? UI.backToArchive : UI.backToRoadmap}
                  />
                )}
                {/* From `lg` up both of these live in the toolbar, where they are reachable
                    without leaving the text — and where the paged layout, which never
                    scrolls the page, can reach them at all. */}
                <footer className="mt-14 flex flex-col gap-6 border-t border-border pt-6 lg:hidden">
                  <CompletionControl articleId={current.articleId} />
                  <ArticleNavigation prev={prev} next={next} basePath={basePath} />
                </footer>
              </>
            )}
          </article>
        </main>
        {isSeries && (
          <div className="reader-float">
            <ReaderNoticeBar
              notice={notice}
              onClose={closeNotice}
              onFocusLost={() => focusInPlace(readingBlock())}
            />
            {view === "tam" && (
              <MarkAction
                articleId={current.articleId}
                containerRef={fullRef}
                onMarked={confirmMark}
                onUnmarked={confirmUnmark}
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export function ReaderShell({
  workspaceId,
  mode,
  ...props
}: Props & { workspaceId: string; mode?: ReaderDataMode }) {
  return (
    <ReaderPreferencesProvider>
      <ReaderProgressProvider workspaceId={workspaceId} mode={mode}>
        <ReaderShellInner {...props} />
      </ReaderProgressProvider>
    </ReaderPreferencesProvider>
  );
}
