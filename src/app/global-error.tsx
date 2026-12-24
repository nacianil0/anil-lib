"use client";

import { useEffect } from "react";
import "./globals.css";
import { ErrorScreen } from "@/components/site/error-screen";
import { PrePaintAgain } from "@/components/site/pre-paint-again";
import { SITE_NAME } from "@/lib/site";
import { fontVariables } from "./fonts";

/** For a failure in the root layout itself, which this page therefore has to stand in for. */
export default function GlobalError({ error }: { error: Error & { digest?: string } }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="tr" suppressHydrationWarning className={fontVariables}>
      <body className="bg-bg font-sans text-text antialiased">
        <PrePaintAgain />
        <title>{SITE_NAME}</title>
        <ErrorScreen />
      </body>
    </html>
  );
}
