import type { Metadata } from "next";
import "./globals.css";
import { SITE_DESCRIPTION, SITE_NAME, siteOrigin } from "@/lib/site";
import { PRE_PAINT_SCRIPT } from "@/lib/pre-paint";
import { PrePaintAgain } from "@/components/site/pre-paint-again";
import { fontVariables } from "./fonts";

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin()),
  applicationName: SITE_NAME,
  title: {
    default: SITE_NAME,
    template: `%s — ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  // Closed by default: a page is indexed only when it opts in, and only the public
  // ones do (home, the AI series, the privacy page). Anything behind an account can
  // never become indexable by forgetting a line.
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" suppressHydrationWarning className={fontVariables}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: PRE_PAINT_SCRIPT }} />
      </head>
      <body className="bg-bg font-sans text-text antialiased">
        <PrePaintAgain />
        {children}
      </body>
    </html>
  );
}
