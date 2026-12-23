"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react";
import { clamp } from "@/lib/utils";
import { TOOLBAR_OFFSET_PX } from "@/lib/reader/version";
import type { ReaderPreferences } from "@/lib/preferences/schema";
import type { ReadingAnchor } from "@/lib/reader-data/schema";
import {
  flowBlockIndexAt,
  flowBlockOffset,
  pagedBlockIndexAt,
  readingAnchorBlocks,
  serializeReadingAnchor,
  type ResolvedReadingAnchor,
} from "./reading-anchor";
import {
  clampPage,
  commandedPageHolds,
  pageForLogicalOffset,
  pageForRatio,
  pageMetrics,
  ratioForPage,
  scrollLeftForPage,
  type PageMetrics,
} from "./pagination";
import type { PageTurn } from "./wheel-paging";

/** What rendered frames have shown of the article's offset since the last page command. */
type ScrollMotion = { left: number; movedAt: number; seenAt: number };

/**
 * Records what a rendered frame shows of the article: its offset, and whether that
 * moved since the frame before. Only rendered frames count as looking: a machine too
 * busy to render one has not shown a scroll stopping, however long it went quiet.
 */
function noteFrame(element: HTMLElement, motion: ScrollMotion): void {
  const now = Date.now();
  if (element.scrollLeft !== motion.left) {
    motion.left = element.scrollLeft;
    motion.movedAt = now;
  }
  motion.seenAt = now;
}

/** Whether a page command still decides the page; see `commandedPageHolds`. */
function commandHolds(
  element: HTMLElement,
  metrics: PageMetrics,
  target: { index: number; issuedAt: number },
  motion: ScrollMotion,
): boolean {
  return commandedPageHolds({
    // Landing is measured against the exact offset, not the rounded page: a smooth
    // scroll rounds to its destination halfway through, and treating that as arrival
    // would hand the next gesture a page the reader is still leaving.
    landed: Math.abs(element.scrollLeft - scrollLeftForPage(target.index, metrics)) <= 1,
    age: Date.now() - target.issuedAt,
    // An offset that moved since the last frame was looked at is still on the move.
    stillFor: element.scrollLeft === motion.left ? motion.seenAt - motion.movedAt : 0,
  });
}

export type ReadingPosition = { ratio: number; headingId: string | null };

/** Where one body of the chapter was when the reader left it for the other. */
type LeftPlace = { layout: string; windowTop: number; columnLeft: number };
type NavigableTarget = { getBoundingClientRect(): DOMRect };

/** The y coordinate the reader actually reads from: just below the sticky toolbar. */
const READING_LINE_PX = TOOLBAR_OFFSET_PX + 4;
/** Breathing room left above a restored position so it does not hug the toolbar. */
const RESTORE_GAP_PX = 12;

function columnGapOf(element: HTMLElement): number {
  const value = Number.parseFloat(window.getComputedStyle(element).columnGap);
  return Number.isFinite(value) ? value : 0;
}

function metricsOf(element: HTMLElement): PageMetrics {
  return pageMetrics(
    element.scrollWidth,
    element.clientWidth,
    element.scrollLeft,
    columnGapOf(element),
  );
}

function motionSafeBehavior(behavior: ScrollBehavior): ScrollBehavior {
  if (behavior !== "smooth") return behavior;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
}

function logicalLeftOf(element: HTMLElement, target: NavigableTarget): number {
  const rootRect = element.getBoundingClientRect();
  const targetRect = target.getBoundingClientRect();
  return targetRect.left - rootRect.left + element.scrollLeft;
}

function pagedHeadingId(element: HTMLElement, metrics: PageMetrics): string | null {
  let headingId: string | null = null;
  const headings = element.querySelectorAll<HTMLElement>("h1[id], h2[id], h3[id], h4[id]");
  for (const heading of headings) {
    const headingPage = pageForLogicalOffset(logicalLeftOf(element, heading), metrics);
    if (headingPage <= metrics.pageIndex) headingId = heading.id;
    else break;
  }
  return headingId;
}

function flowHeadingId(element: HTMLElement, line: number): string | null {
  let headingId: string | null = null;
  const headings = element.querySelectorAll<HTMLElement>("h1[id], h2[id], h3[id], h4[id]");
  for (const heading of headings) {
    if (heading.getBoundingClientRect().top <= line) headingId = heading.id;
    else break;
  }
  return headingId;
}

function scrollWindowTo(top: number, behavior: ScrollBehavior) {
  const target = Math.max(0, top);
  if (behavior === "auto") window.scrollTo(0, target);
  else window.scrollTo({ top: target, behavior });
}

export function useReaderLayout({
  containerRef,
  preferredMode,
  reflowKey,
  isSeries = false,
}: {
  containerRef: RefObject<HTMLElement | null>;
  preferredMode: ReaderPreferences["readingMode"];
  reflowKey: string;
  /**
   * A chapter of a series has its title above the text, so a reader at the start stays at
   * the top of the page when a setting reflows it; held by its first paragraph the text
   * would open without its title. A section also counts as reached where a jump to it
   * stops, a few pixels under the reading line.
   */
  isSeries?: boolean;
}) {
  const [wideViewport, setWideViewport] = useState(false);
  const [pageState, setPageState] = useState({ pageIndex: 0, pageCount: 1 });
  const [layoutVersion, setLayoutVersion] = useState(0);
  const lastPositionRef = useRef<ReadingPosition>({ ratio: 0, headingId: null });
  /**
   * The block the reader was on, kept as a live DOM reference. A preference change
   * reflows the text but leaves the nodes in place, so this restores the exact
   * paragraph afterwards without re-resolving any text. One per body: a chapter's full
   * text and its summary are two texts, and the reader has a place in each.
   */
  const anchorsRef = useRef(new WeakMap<RefObject<HTMLElement | null>, ResolvedReadingAnchor>());
  const leftPlacesRef = useRef(new WeakMap<RefObject<HTMLElement | null>, LeftPlace>());
  /**
   * The page a scroll was commanded to. A smooth scroll reports offsets between two
   * pages while it runs; taking those at face value would flicker the page counter and
   * let the next gesture turn from a page nobody is on. The command stays the
   * authoritative page while that scroll is still on its way (`commandedPageHolds`).
   */
  const pageTargetRef = useRef<{ index: number; issuedAt: number } | null>(null);
  /** Tells a scroll still running from one that stopped; see `noteFrame`. */
  const scrollMotionRef = useRef<ScrollMotion>({ left: 0, movedAt: 0, seenAt: 0 });
  /** Mode + preference signature of the last layout that settled; see the reflow effect. */
  const settledKeyRef = useRef<string | null>(null);
  /**
   * True from the moment a preference reflows the article until the reading position
   * has been put back. While it is set the text under the reading line is not where
   * the reader left it, so nothing may be captured or persisted from it.
   */
  const settlingRef = useRef(false);
  const effectiveMode = preferredMode === "paged" && wideViewport ? "paged" : "flow";

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");
    const update = () => setWideViewport(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  const measure = useCallback((): ReadingPosition => {
    const element = containerRef.current;
    if (!element) return lastPositionRef.current;

    if (effectiveMode === "paged") {
      const metrics = metricsOf(element);
      const position = {
        ratio: ratioForPage(metrics.pageIndex, metrics.pageCount),
        headingId: pagedHeadingId(element, metrics),
      };
      lastPositionRef.current = position;
      return position;
    }

    const elementTop = element.getBoundingClientRect().top + window.scrollY;
    const elementHeight = element.offsetHeight || 1;
    const scrolledPast = window.scrollY + window.innerHeight - elementTop;
    const position = {
      ratio: clamp(scrolledPast / elementHeight, 0, 1),
      headingId: flowHeadingId(element, READING_LINE_PX + (isSeries ? RESTORE_GAP_PX : 0)),
    };
    lastPositionRef.current = position;
    return position;
  }, [containerRef, effectiveMode, isSeries]);

  /**
   * Describes the paragraph at the reading line. Deliberately separate from
   * `measure`: it reads layout for a handful of blocks, so the shell only calls it
   * on the throttled persistence path, never on every scroll frame.
   */
  const captureAnchor = useCallback((): ReadingAnchor | null => {
    const element = containerRef.current;
    if (!element) return null;
    const blocks = readingAnchorBlocks(element);
    if (blocks.length === 0) return null;

    let blockIndex: number;
    let blockOffset = 0;
    if (effectiveMode === "paged") {
      const metrics = metricsOf(element);
      blockIndex = pagedBlockIndexAt(blocks, metrics.pageIndex, (block) =>
        pageForLogicalOffset(logicalLeftOf(element, block), metrics),
      );
    } else {
      blockIndex = flowBlockIndexAt(blocks, READING_LINE_PX);
      if (blockIndex >= 0) blockOffset = flowBlockOffset(blocks[blockIndex], READING_LINE_PX);
    }
    if (blockIndex < 0) return null;

    anchorsRef.current.set(containerRef, { block: blocks[blockIndex], blockOffset });
    return serializeReadingAnchor(element, blocks, blockIndex, blockOffset);
  }, [containerRef, effectiveMode]);

  /** Scrolls the article to a page and makes that page the one everything reports. */
  const commitPage = useCallback(
    (element: HTMLElement, pageIndex: number, metrics: PageMetrics, behavior: ScrollBehavior) => {
      const left = scrollLeftForPage(pageIndex, metrics);
      if (behavior === "auto") element.scrollLeft = left;
      else element.scrollTo({ left, behavior });
      const index = clampPage(pageIndex, metrics.pageCount);
      const issuedAt = Date.now();
      pageTargetRef.current = { index, issuedAt };
      scrollMotionRef.current = { left: element.scrollLeft, movedAt: issuedAt, seenAt: issuedAt };
      setPageState({ pageIndex: index, pageCount: metrics.pageCount });
      return index;
    },
    [],
  );

  const updatePageState = useCallback(() => {
    const element = containerRef.current;
    if (!element || effectiveMode !== "paged") {
      pageTargetRef.current = null;
      setPageState((current) =>
        current.pageIndex === 0 && current.pageCount === 1
          ? current
          : { pageIndex: 0, pageCount: 1 },
      );
      return;
    }
    const metrics = metricsOf(element);
    const target = pageTargetRef.current;
    if (target) {
      // Ignore the intermediate offsets of a scroll that is still on its way to the
      // page it was sent to; drop the command once it lands there or stops short.
      if (commandHolds(element, metrics, target, scrollMotionRef.current)) return;
      pageTargetRef.current = null;
    }
    setPageState((current) =>
      current.pageIndex === metrics.pageIndex && current.pageCount === metrics.pageCount
        ? current
        : { pageIndex: metrics.pageIndex, pageCount: metrics.pageCount },
    );
  }, [containerRef, effectiveMode]);

  const navigateToElement = useCallback(
    (target: NavigableTarget, behavior: ScrollBehavior = "smooth") => {
      const element = containerRef.current;
      if (!element) return;
      const resolvedBehavior = motionSafeBehavior(behavior);
      if (effectiveMode === "paged") {
        const metrics = metricsOf(element);
        const page = pageForLogicalOffset(logicalLeftOf(element, target), metrics);
        commitPage(element, page, metrics, resolvedBehavior);
        return;
      }
      const rect = target.getBoundingClientRect();
      scrollWindowTo(
        rect.top + window.scrollY - TOOLBAR_OFFSET_PX - RESTORE_GAP_PX,
        resolvedBehavior,
      );
    },
    [commitPage, containerRef, effectiveMode],
  );

  /**
   * Puts a resolved paragraph back under the reading line, keeping the fraction of it
   * the reader had already got through. Because that fraction is relative to the
   * block, it stays meaningful after the text has grown or shrunk.
   */
  const navigateToAnchor = useCallback(
    (resolved: ResolvedReadingAnchor, behavior: ScrollBehavior = "smooth") => {
      const element = containerRef.current;
      if (!element || !element.contains(resolved.block)) return false;
      const resolvedBehavior = motionSafeBehavior(behavior);
      anchorsRef.current.set(containerRef, resolved);

      if (effectiveMode === "paged") {
        navigateToElement(resolved.block, resolvedBehavior);
        return true;
      }
      const rect = resolved.block.getBoundingClientRect();
      scrollWindowTo(
        rect.top +
          window.scrollY +
          resolved.blockOffset * rect.height -
          TOOLBAR_OFFSET_PX -
          RESTORE_GAP_PX,
        resolvedBehavior,
      );
      return true;
    },
    [containerRef, effectiveMode, navigateToElement],
  );

  const navigateTo = useCallback(
    (position: ReadingPosition, behavior: ScrollBehavior = "smooth") => {
      const element = containerRef.current;
      if (!element) return;
      const resolvedBehavior = motionSafeBehavior(behavior);
      const heading = position.headingId ? document.getElementById(position.headingId) : null;
      if (heading && effectiveMode === "paged") {
        const metrics = metricsOf(element);
        const headingPage = pageForLogicalOffset(logicalLeftOf(element, heading), metrics);
        const ratioPage = pageForRatio(position.ratio, metrics.pageCount);
        commitPage(element, Math.max(headingPage, ratioPage), metrics, resolvedBehavior);
        lastPositionRef.current = position;
        return;
      }

      if (effectiveMode === "paged") {
        const metrics = metricsOf(element);
        commitPage(
          element,
          pageForRatio(position.ratio, metrics.pageCount),
          metrics,
          resolvedBehavior,
        );
        lastPositionRef.current = position;
        return;
      }

      const elementTop = element.getBoundingClientRect().top + window.scrollY;
      const ratioTop =
        elementTop + clamp(position.ratio, 0, 1) * element.offsetHeight - window.innerHeight;

      if (heading) {
        // The ratio is the finer of the two: the heading is only the last one the
        // reader had passed, so on its own it always lands at the top of a section.
        // Both estimates are lower bounds on the real position, so take the later.
        const headingTop =
          heading.getBoundingClientRect().top + window.scrollY - TOOLBAR_OFFSET_PX - RESTORE_GAP_PX;
        scrollWindowTo(
          position.ratio > 0 ? Math.max(headingTop, ratioTop) : headingTop,
          resolvedBehavior,
        );
        lastPositionRef.current = position;
        return;
      }

      scrollWindowTo(ratioTop, resolvedBehavior);
      lastPositionRef.current = position;
    },
    [commitPage, containerRef, effectiveMode],
  );

  const goToPage = useCallback(
    (pageIndex: number, behavior: ScrollBehavior = "smooth") => {
      const element = containerRef.current;
      if (!element || effectiveMode !== "paged") return;
      const metrics = metricsOf(element);
      const index = commitPage(element, pageIndex, metrics, motionSafeBehavior(behavior));
      lastPositionRef.current = {
        ratio: ratioForPage(index, metrics.pageCount),
        headingId: pagedHeadingId(element, { ...metrics, pageIndex: index }),
      };
    },
    [commitPage, containerRef, effectiveMode],
  );

  /**
   * Moves one page in either direction. The base is the page that was last
   * commanded rather than the live scroll offset, so a second gesture arriving
   * mid-animation — however long the animation takes — still turns to the page
   * after the one already on its way.
   */
  const turnPage = useCallback(
    (direction: PageTurn) => {
      const element = containerRef.current;
      if (!element || effectiveMode !== "paged" || direction === 0) return;
      const metrics = metricsOf(element);
      const target = pageTargetRef.current;
      const base =
        target && commandHolds(element, metrics, target, scrollMotionRef.current)
          ? target.index
          : metrics.pageIndex;
      // At a cover this re-seats the page it is already on rather than doing nothing:
      // a smooth scroll the reader cut short can leave the column a few pixels off,
      // and pushing against the edge is exactly when that should be put right.
      goToPage(clampPage(base + direction, metrics.pageCount));
    },
    [containerRef, effectiveMode, goToPage],
  );

  useEffect(() => {
    const element = containerRef.current;
    if (!element || effectiveMode !== "paged") return;
    let frame = 0;
    const watch = () => {
      frame = 0;
      noteFrame(element, scrollMotionRef.current);
      updatePageState();
      // A scroll that stops short of its page sends no further event, so while a
      // command is out every frame is looked at, not just those a scroll event
      // arrives in: the counter follows the scroll once frames show it standing still.
      if (pageTargetRef.current) frame = window.requestAnimationFrame(watch);
    };
    const update = () => {
      if (!frame) frame = window.requestAnimationFrame(watch);
    };
    const onResize = () => {
      // A resize reflows the columns, so the page a scroll was sent to no longer
      // means anything: read the new layout instead of waiting for that command.
      pageTargetRef.current = null;
      update();
    };
    element.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      element.removeEventListener("scroll", update);
      window.removeEventListener("resize", onResize);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [containerRef, effectiveMode, updatePageState]);

  // A typography or layout preference change reflows the article under the reader.
  // Hold the paragraph they were on rather than the pixel offset, which now points
  // at different words.
  useEffect(() => {
    let cancelled = false;
    // The first layout after mount is not a reflow: the shell owns the opening
    // position there, and moving it here would fight the restore and yank back a
    // reader who started scrolling while the web fonts were still loading. The
    // marker is written synchronously so a settle cancelled by a rapid second
    // change cannot lose it and make the next change look like the first.
    const layoutKey = `${effectiveMode}:${reflowKey}`;
    const previousKey = settledKeyRef.current;
    settledKeyRef.current = layoutKey;
    const isReflow = previousKey !== null && previousKey !== layoutKey;
    if (isReflow) settlingRef.current = true;

    const settle = () => {
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          if (cancelled) return;
          updatePageState();
          if (isReflow) {
            const anchor = anchorsRef.current.get(containerRef);
            const element = containerRef.current;
            const atStart =
              isSeries &&
              effectiveMode === "flow" &&
              anchor !== undefined &&
              anchor.blockOffset <= 0 &&
              element !== null &&
              readingAnchorBlocks(element)[0] === anchor.block;
            if (atStart) lastPositionRef.current = measure();
            else if (anchor) navigateToAnchor(anchor, "auto");
            else if (effectiveMode === "paged") navigateTo(lastPositionRef.current, "auto");
            settlingRef.current = false;
          }
          setLayoutVersion((value) => value + 1);
        });
      });
    };
    const fonts = document.fonts;
    if (fonts?.ready) {
      void fonts.ready.then(settle).catch(settle);
    } else {
      settle();
    }
    return () => {
      cancelled = true;
    };
  }, [
    containerRef,
    effectiveMode,
    isSeries,
    measure,
    navigateTo,
    navigateToAnchor,
    reflowKey,
    updatePageState,
  ]);

  // The other body has pages of its own; the pager must not count the ones just left.
  useLayoutEffect(() => {
    pageTargetRef.current = null;
    updatePageState();
  }, [containerRef, updatePageState]);

  /** Everything a raw scroll offset depends on; with any of it changed, only the paragraph holds. */
  const layoutSignature = useCallback(
    () => [effectiveMode, reflowKey, window.innerWidth, window.innerHeight].join("|"),
    [effectiveMode, reflowKey],
  );

  /** Notes where this body is before the other one takes its place on screen. */
  const leaveBody = useCallback(() => {
    captureAnchor();
    leftPlacesRef.current.set(containerRef, {
      layout: layoutSignature(),
      windowTop: window.scrollY,
      columnLeft: containerRef.current?.scrollLeft ?? 0,
    });
  }, [captureAnchor, containerRef, layoutSignature]);

  /**
   * Puts this body back where the reader left it on this visit: to the pixel while the
   * layout is the same one, by paragraph once a setting or the window changed it. False
   * when they have not been here yet.
   */
  const returnToBody = useCallback(() => {
    const element = containerRef.current;
    const left = leftPlacesRef.current.get(containerRef);
    if (!element || !left) return false;
    const anchor = anchorsRef.current.get(containerRef);
    if (left.layout !== layoutSignature() && anchor) return navigateToAnchor(anchor, "auto");
    if (effectiveMode === "paged") {
      element.scrollLeft = left.columnLeft;
      updatePageState();
    } else {
      scrollWindowTo(left.windowTop, "auto");
    }
    return true;
  }, [containerRef, effectiveMode, layoutSignature, navigateToAnchor, updatePageState]);

  const previousPage = useCallback(() => turnPage(-1), [turnPage]);
  const nextPage = useCallback(() => turnPage(1), [turnPage]);

  /** The block the reader is on, for handing it the focus. */
  const readingBlock = useCallback((): HTMLElement | null => {
    captureAnchor();
    return anchorsRef.current.get(containerRef)?.block ?? null;
  }, [captureAnchor, containerRef]);

  /** Drops the remembered paragraph, e.g. when the reader deliberately starts over. */
  const forgetAnchor = useCallback(() => {
    anchorsRef.current.delete(containerRef);
  }, [containerRef]);

  /** True while a preference change is still being absorbed by the layout. */
  const isLayoutSettling = useCallback(() => settlingRef.current, []);

  return {
    effectiveMode,
    isPagedAvailable: wideViewport,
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
    pageIndex: pageState.pageIndex,
    pageCount: pageState.pageCount,
    previousPage,
    nextPage,
    turnPage,
    layoutVersion,
  };
}
