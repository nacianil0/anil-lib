"use client";

import { useEffect } from "react";
import { SITE_NAME } from "@/lib/site";

/** Names the tab for what the page turned into after it was served. */
export function usePageTitle(title: string): void {
  useEffect(() => {
    const full = `${title} — ${SITE_NAME}`;
    document.title = full;
    // The page's own metadata may still arrive after this and put its title back.
    const observer = new MutationObserver(() => {
      if (document.title !== full) document.title = full;
    });
    observer.observe(document.head, { childList: true, subtree: true, characterData: true });
    return () => observer.disconnect();
  }, [title]);
}
