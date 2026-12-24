"use client";

import type { ReactNode } from "react";
import { buttonPrimary, buttonSecondary } from "@/components/ui/classes";
import { UI } from "@/lib/content/labels";
import { SiteHeader } from "./site-header";

/** What a developer needs and nobody else does, closed until asked for. */
export function ErrorDetail({ children }: { children: ReactNode }) {
  return (
    <details className="font-sans text-sm text-text-muted">
      <summary className="inline-flex min-h-11 cursor-pointer items-center underline-offset-4 hover:underline">
        Ayrıntı
      </summary>
      <div className="mt-1 whitespace-pre-line break-words rounded-md border border-border bg-surface px-3 py-2.5 leading-relaxed text-text">
        {children}
      </div>
    </details>
  );
}

/**
 * The one screen for a page that failed. Both ways out load a page afresh: the usual cause
 * is a file of an older release that is gone, and drawing the same page again would only
 * ask for it once more.
 */
export function ErrorScreen({
  body = UI.errorBody,
  detail,
}: {
  body?: string;
  detail?: ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-bg text-text">
      <SiteHeader minimal />
      <main id="main" tabIndex={-1} className="flex flex-1 items-center focus:outline-none">
        <div className="mx-auto w-full max-w-5xl px-5 py-12 sm:px-8">
          <h1 className="font-serif text-3xl font-semibold leading-tight sm:text-4xl">
            {UI.errorTitle}
          </h1>
          <p className="mt-3 max-w-md font-sans text-sm leading-relaxed text-text-muted">{body}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className={buttonPrimary}
            >
              {UI.retry}
            </button>
            <a href="/" className={buttonSecondary}>
              {UI.goHome}
            </a>
          </div>
          {detail && (
            <div className="mt-6 max-w-xl">
              <ErrorDetail>{detail}</ErrorDetail>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
