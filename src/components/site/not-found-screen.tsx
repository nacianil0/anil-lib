"use client";

import Link from "next/link";
import { buttonPrimary, buttonSecondary } from "@/components/ui/classes";
import { UI } from "@/lib/content/labels";
import { SiteHeader } from "./site-header";
import { usePageTitle } from "./use-page-title";

/**
 * Every address that leads nowhere for whoever is looking. The tab is named here as well:
 * a page's own metadata is written before the page decides it has nothing to show, and its
 * title would tell what is behind the closed door.
 */
export function NotFoundScreen({ body = UI.notFoundBody }: { body?: string }) {
  usePageTitle(UI.notFoundTitle);
  return (
    <div className="flex min-h-screen flex-col bg-bg text-text">
      <SiteHeader minimal />
      <main id="main" tabIndex={-1} className="flex flex-1 items-center focus:outline-none">
        <div className="mx-auto w-full max-w-5xl px-5 py-12 sm:px-8">
          <h1 className="font-serif text-3xl font-semibold leading-tight sm:text-4xl">
            {UI.notFoundTitle}
          </h1>
          <p className="mt-3 max-w-md font-sans text-sm leading-relaxed text-text-muted">{body}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/" className={buttonPrimary}>
              {UI.goHome}
            </Link>
            <Link href="/seri" className={buttonSecondary}>
              {UI.aiSeries}
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
