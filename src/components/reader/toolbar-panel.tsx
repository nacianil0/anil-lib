"use client";

import { useEffect, useRef, type ReactNode, type RefObject } from "react";
import { X } from "lucide-react";
import { UI } from "@/lib/content/labels";
import { lockPageScroll } from "@/lib/reader-layout/scroll-lock";
import { useMediaQuery } from "@/lib/use-media-query";
import { cn } from "@/lib/utils";

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

/** What the Tab key stops at: neither the unchosen of a radio group nor what is not shown. */
function tabStops(panel: HTMLElement): HTMLElement[] {
  return [...panel.querySelectorAll<HTMLElement>(FOCUSABLE)].filter(
    (item) => item.tabIndex >= 0 && item.getClientRects().length > 0,
  );
}

/** Where the toolbar folds into a menu and its panels become sheets (Tailwind's `md`). */
export const PHONE_QUERY = "(max-width: 767px)";

/**
 * The series reader's one panel: a sheet from the bottom edge on a phone, a popover under
 * its button on a wider screen. Always a name, always a close button, never two at once.
 */
export function ToolbarPanel({
  title,
  peek = false,
  action,
  toolRef,
  returnFocusRef,
  onClose,
  children,
}: {
  title: string;
  /** Leaves the text above it undimmed on a phone, for a panel whose choices change it. */
  peek?: boolean;
  /** Beside the title. What comes and goes there moves none of the panel's own controls. */
  action?: ReactNode;
  /** The buttons and their panel; a press anywhere else closes the popover. */
  toolRef: RefObject<HTMLElement | null>;
  /** The button that opened the panel; it may stand elsewhere, and closes the panel itself. */
  returnFocusRef: RefObject<HTMLElement | null>;
  onClose: () => void;
  children: ReactNode;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const isSheet = useMediaQuery(PHONE_QUERY);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    panelRef.current?.focus();
  }, []);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current();
        returnFocusRef.current?.focus();
        return;
      }
      const panel = panelRef.current;
      if (!isSheet || event.key !== "Tab" || !panel) return;
      const stops = tabStops(panel);
      const active = document.activeElement;
      const onwards = event.shiftKey
        ? Node.DOCUMENT_POSITION_PRECEDING
        : Node.DOCUMENT_POSITION_FOLLOWING;
      const staysInside =
        active !== null &&
        panel.contains(active) &&
        stops.some((stop) => active.compareDocumentPosition(stop) & onwards);
      if (staysInside) return;
      event.preventDefault();
      (event.shiftKey ? stops[stops.length - 1] : stops[0])?.focus();
    }
    function closeFromOutside(event: Event) {
      const target = event.target as Node;
      if (toolRef.current?.contains(target) || returnFocusRef.current?.contains(target)) return;
      onCloseRef.current();
    }
    document.addEventListener("keydown", onKeyDown);
    // Under a sheet the page is covered, and the cover closes it. A popover left open
    // would hide what the Tab key goes on to.
    if (!isSheet) {
      document.addEventListener("pointerdown", closeFromOutside);
      document.addEventListener("focusin", closeFromOutside);
    }
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", closeFromOutside);
      document.removeEventListener("focusin", closeFromOutside);
    };
  }, [isSheet, returnFocusRef, toolRef]);

  useEffect(() => (isSheet ? lockPageScroll() : undefined), [isSheet]);

  const close = () => {
    onClose();
    returnFocusRef.current?.focus();
  };

  return (
    <>
      {isSheet && (
        <div
          data-testid="sheet-backdrop"
          aria-hidden="true"
          onClick={close}
          className={cn("fixed inset-0 z-50", !peek && "bg-black/30")}
        />
      )}
      <div
        ref={panelRef}
        role="dialog"
        aria-label={title}
        aria-modal={isSheet || undefined}
        tabIndex={-1}
        className={cn(
          "z-50 overflow-y-auto overscroll-contain border border-border bg-surface font-sans text-text shadow-xl focus:outline-none",
          isSheet
            ? "fixed inset-x-0 bottom-0 max-h-[85dvh] rounded-t-lg border-x-0 border-b-0 pb-[env(safe-area-inset-bottom)]"
            : "absolute right-0 top-full mt-1 max-h-[calc(100dvh-5rem)] w-[27rem] max-w-[calc(100vw-2rem)] rounded-lg",
        )}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-surface pl-4 pr-1">
          <p className="mr-auto text-sm font-semibold">{title}</p>
          {action}
          <button
            type="button"
            onClick={close}
            aria-label={UI.closePanel}
            title={UI.closePanel}
            className="flex h-11 w-11 items-center justify-center rounded-md text-text-muted transition-colors hover:text-text"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
        {children}
      </div>
    </>
  );
}
