"use client";

import { useEffect, useRef, useState } from "react";
import { List } from "lucide-react";
import { UI } from "@/lib/content/labels";
import { TOOLBAR_OFFSET_PX } from "@/lib/reader/version";
import { cn } from "@/lib/utils";

/** As many headings as one column shows on a laptop's screen without scrolling. */
const ONE_COLUMN = 14;

export type HeadingInfo = {
  id: string;
  text: string;
  level: number;
  top: number;
};

export function extractHeadings(container: HTMLElement | null): HeadingInfo[] {
  if (!container) return [];
  const nodes = container.querySelectorAll<HTMLElement>("h2[id], h3[id]");
  return Array.from(nodes).map((node) => ({
    id: node.id,
    text: node.textContent || "",
    level: parseInt(node.tagName.charAt(1), 10),
    top: node.getBoundingClientRect().top + window.scrollY,
  }));
}

export function computeActiveHeading(
  headings: HeadingInfo[],
  scrollY: number,
  offset: number,
): string | null {
  let activeId: string | null = null;
  for (const heading of headings) {
    if (heading.top <= scrollY + offset + 4) {
      activeId = heading.id;
    } else {
      break;
    }
  }
  return activeId;
}

export function ArticleToc({
  containerRef,
  activeHeadingId,
  onNavigate,
}: {
  containerRef: React.RefObject<HTMLElement | null>;
  activeHeadingId?: string | null;
  onNavigate?: (headingId: string) => void;
}) {
  const [headings, setHeadings] = useState<HeadingInfo[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const run = () => {
      setHeadings(extractHeadings(containerRef.current));
    };

    // Need to wait for layout and fonts to settle for accurate positions
    const fonts = document.fonts;
    if (fonts?.ready) {
      fonts.ready.then(() => window.requestAnimationFrame(run));
    } else {
      window.requestAnimationFrame(run);
    }

    window.addEventListener("resize", run);
    return () => window.removeEventListener("resize", run);
  }, [containerRef]);

  useEffect(() => {
    if (activeHeadingId !== undefined) return;
    if (headings.length === 0) return;

    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        // recalculate headings top just in case they moved
        const fresh = extractHeadings(containerRef.current);
        if (fresh.length > 0) {
          setActiveId(computeActiveHeading(fresh, window.scrollY, TOOLBAR_OFFSET_PX));
        }
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [headings, containerRef, activeHeadingId]);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
      }
    }
    function onClick(e: MouseEvent) {
      if (
        panelRef.current &&
        !panelRef.current.contains(e.target as Node) &&
        triggerRef.current &&
        !triggerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    }
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  if (headings.length === 0) return null;
  const isLong = headings.length > ONE_COLUMN;

  return (
    <div className="relative">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(!open)}
        className="inline-flex items-center gap-2 rounded-md border border-border px-2.5 py-1.5 font-sans text-xs text-text-muted transition-colors hover:border-border-strong hover:text-text max-[359px]:px-2"
        aria-label={UI.tableOfContents}
        aria-expanded={open}
        aria-haspopup="dialog"
        title={UI.tableOfContents}
      >
        <List className="h-4 w-4" aria-hidden="true" />
        {/* The way around a long chapter, so it is named wherever the toolbar has the
            room; on a phone the icon stands alone beside the others. */}
        <span className="hidden md:inline">{UI.tableOfContents}</span>
      </button>

      {open && (
        <div
          ref={panelRef}
          role="dialog"
          aria-label={UI.tableOfContents}
          // Anchored to the trigger's right edge like the other toolbar panels: the
          // trigger sits in the right-hand group, so opening rightwards ran 10px
          // past the viewport between 640 and 1100px.
          // A long list goes on in a second column where the window has the room, so that
          // the whole of it is on the screen at once.
          className={cn(
            "absolute right-0 top-full z-50 mt-2 max-h-[calc(100dvh-5rem)] w-[27rem] max-w-[calc(100vw-2rem)] overflow-y-auto overscroll-contain rounded-lg border border-border bg-surface p-3 font-sans shadow-xl max-sm:fixed max-sm:inset-x-0 max-sm:bottom-0 max-sm:top-auto max-sm:max-h-[85dvh] max-sm:w-full max-sm:max-w-none max-sm:rounded-b-none max-sm:border-x-0 max-sm:border-b-0",
            isLong && "xl:w-[52rem]",
          )}
        >
          <div className="mb-2 px-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-text-muted">
              {UI.tableOfContents}
            </span>
          </div>
          <ul className={cn("flex flex-col", isLong && "xl:block xl:columns-2 xl:gap-x-4")}>
            {headings.map((h) => {
              const currentActiveId = activeHeadingId !== undefined ? activeHeadingId : activeId;
              const isActive = h.id === currentActiveId;
              return (
                <li key={h.id} className="flex break-inside-avoid">
                  <a
                    href={`#${h.id}`}
                    aria-current={isActive ? "location" : undefined}
                    onClick={(event) => {
                      if (onNavigate) {
                        event.preventDefault();
                        window.history.pushState(null, "", `#${h.id}`);
                        onNavigate(h.id);
                      }
                      setOpen(false);
                    }}
                    className={`flex-1 rounded-md px-2 py-1.5 text-sm transition-colors ${
                      isLong ? "xl:py-1" : ""
                    } ${h.level === 3 ? "ml-4" : ""} ${
                      isActive
                        ? "bg-surface-muted font-medium text-accent"
                        : "text-text hover:bg-surface-muted hover:text-text"
                    }`}
                  >
                    {h.text}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}
