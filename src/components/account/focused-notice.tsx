"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Says that something is done and takes the focus: the button that was pressed is often
 * gone by then, and the focus would fall to the top of the page. Give it a new `key` for
 * each new outcome.
 */
export function FocusedNotice({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    ref.current?.focus();
  }, []);
  return (
    <p
      ref={ref}
      role="status"
      tabIndex={-1}
      className="rounded-md border border-cool-soft bg-cool-soft px-3 py-2.5 font-sans text-sm leading-snug text-cool"
    >
      {children}
    </p>
  );
}
