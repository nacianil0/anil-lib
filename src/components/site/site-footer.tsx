import Link from "next/link";
import { cn } from "@/lib/utils";
import { SITE_WIDTH, type SiteWidth } from "./site-header";

/**
 * The footer of every page outside the reader: what the site does not do with its readers,
 * and the page that explains the rest. Ways into the site belong to the header.
 *
 * `signedIn` is still passed by the archive's page; what is said here holds for everyone.
 */
export function SiteFooter({ width = "default" }: { width?: SiteWidth; signedIn?: boolean }) {
  return (
    <footer className="border-t border-border bg-surface">
      <div
        className={cn(
          "mx-auto flex flex-wrap items-center justify-between gap-x-8 px-5 py-5 font-sans text-sm text-text-muted sm:px-8",
          SITE_WIDTH[width],
        )}
      >
        <p>Analitik, reklam ya da üçüncü taraf izleme çerezi kullanılmaz.</p>
        <Link
          href="/gizlilik"
          className="inline-flex min-h-11 items-center underline-offset-4 transition-colors hover:text-text hover:underline"
        >
          Gizlilik ve çerezler
        </Link>
      </div>
    </footer>
  );
}
