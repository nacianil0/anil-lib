"use client";

import { useEffect } from "react";
import "./globals.css";
import { ErrorScreen } from "@/components/site/error-screen";
import { SITE_NAME } from "@/lib/site";

/** For a failure in the root layout itself, which this page therefore has to stand in for. */
export default function GlobalError({ error }: { error: Error & { digest?: string } }) {
  useEffect(() => {
    console.error(error);
    document.documentElement.classList.toggle(
      "dark",
      window.matchMedia("(prefers-color-scheme: dark)").matches,
    );
  }, [error]);

  return (
    <html lang="tr" suppressHydrationWarning>
      <body className="bg-bg font-sans text-text antialiased">
        <title>{SITE_NAME}</title>
        <ErrorScreen />
      </body>
    </html>
  );
}
