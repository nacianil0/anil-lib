"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePageTitle } from "@/components/site/use-page-title";

/** The heading of an account screen and the sentence or two under it. */
export function AccountHeading({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <>
      <h1 className="break-words font-serif text-3xl font-semibold leading-tight">{title}</h1>
      {children && (
        <div className="mt-3 space-y-2 font-sans text-sm leading-relaxed text-text-muted">
          {children}
        </div>
      )}
    </>
  );
}

/**
 * A step that takes a form's place without the address changing: it names the tab and takes
 * the focus, as a page of its own would.
 */
export function StepHeading({ title, children }: { title: string; children?: ReactNode }) {
  const ref = useRef<HTMLHeadingElement>(null);
  usePageTitle(title);
  useEffect(() => {
    ref.current?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }, []);
  return (
    <>
      <h1
        ref={ref}
        tabIndex={-1}
        className="font-serif text-3xl font-semibold leading-tight focus:outline-none"
      >
        {title}
      </h1>
      <div className="mt-3 space-y-2 font-sans text-sm leading-relaxed text-text-muted">
        {children}
      </div>
    </>
  );
}
