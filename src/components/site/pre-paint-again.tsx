"use client";

import { useLayoutEffect } from "react";
import { PRE_PAINT_MARK, PRE_PAINT_SCRIPT } from "@/lib/pre-paint";

/**
 * React puts <html> together again from its own props when it gives up on the page the server
 * sent: on every address that does not exist, and now and then on one that arrives in pieces.
 * What the script in <head> had written there (theme, reading view, scrollbars) goes with the
 * old element, so the same script runs once more, still before the paint. It stands first in
 * <body>: the page's own effects, which may read or set these, come after it.
 */
export function PrePaintAgain() {
  useLayoutEffect(() => {
    if (document.documentElement.hasAttribute(PRE_PAINT_MARK)) return;
    const script = document.createElement("script");
    script.textContent = PRE_PAINT_SCRIPT;
    document.head.append(script);
    script.remove();
  }, []);
  return null;
}
