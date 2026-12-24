"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { UI } from "@/lib/content/labels";
import { cn } from "@/lib/utils";

export type ReaderNotice = {
  /** New with every notice, so the same words said twice are announced twice. */
  id: number;
  text: string;
  action?: { label: string; run: () => void };
  /**
   * A confirmation: it leaves by itself. What its button does can be done elsewhere too.
   * Any other notice explains where the reader is and waits for them.
   */
  brief?: boolean;
  /** The chapter was revised since this reader last read it. */
  revisedSinceRead?: boolean;
};

const BRIEF_MS = 6000;

export function useReaderNotice() {
  const [notice, setNotice] = useState<ReaderNotice | null>(null);
  const lastIdRef = useRef(0);
  const say = useCallback((said: Omit<ReaderNotice, "id">) => {
    lastIdRef.current += 1;
    setNotice({ ...said, id: lastIdRef.current });
  }, []);
  const close = useCallback(() => setNotice(null), []);
  return { notice, say, close };
}

/**
 * The series reader's one notice, at the bottom edge where it covers no line being read.
 * Its live region stays in the page while it is empty; one added together with its words
 * would not be read out everywhere.
 */
export function ReaderNoticeBar({
  notice,
  onClose,
  onFocusLost,
}: {
  notice: ReaderNotice | null;
  onClose: () => void;
  /** The notice left with the focus on one of its buttons, and nothing else has taken it. */
  onFocusLost?: () => void;
}) {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const shown = notice !== null;
  const leaving = notice?.brief === true && !hovered && !focused;

  useEffect(() => {
    if (!leaving) return;
    const timer = setTimeout(onClose, BRIEF_MS);
    return () => clearTimeout(timer);
    // Counted anew for every notice.
  }, [leaving, notice?.id, onClose]);

  const heldFocusRef = useRef(false);
  heldFocusRef.current = focused;
  const onFocusLostRef = useRef(onFocusLost);
  onFocusLostRef.current = onFocusLost;
  useEffect(() => {
    if (shown) return;
    // What the button opened may have taken the focus already.
    const lost = !document.activeElement || document.activeElement === document.body;
    if (heldFocusRef.current && lost) onFocusLostRef.current?.();
    setHovered(false);
    setFocused(false);
  }, [shown]);

  return (
    <div
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocused(false);
      }}
      className={cn(
        "font-sans text-sm text-text",
        shown &&
          "flex w-full max-w-xl items-center rounded-lg border border-border-strong bg-surface shadow-lg sm:w-max",
      )}
    >
      <p
        role="status"
        data-revised-since-read={notice?.revisedSinceRead || undefined}
        className={cn("min-w-0 flex-1", shown && "py-2.5 pl-4 pr-2 leading-snug")}
      >
        {notice && <span key={notice.id}>{notice.text}</span>}
      </p>
      {notice?.action && (
        <button
          type="button"
          onClick={() => {
            // First, so that what the button does may say something of its own.
            onClose();
            notice.action?.run();
          }}
          className="min-h-11 shrink-0 whitespace-nowrap rounded-md px-2.5 font-medium text-accent hover:underline"
        >
          {notice.action.label}
        </button>
      )}
      {notice && (
        <button
          type="button"
          onClick={onClose}
          aria-label={UI.dismiss}
          title={UI.dismiss}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md text-text-muted transition-colors hover:text-text"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
