import type { ReactNode } from "react";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";

/**
 * The narrow single-column page every account screen shares: sign-in, sign-up,
 * recovery and the account itself. One header, one form width, one field style. Without a
 * session the header carries the site's name alone: these pages are the way in, so the
 * links to them have nothing to add.
 */
export function AccountShell({
  signedIn = false,
  footer = true,
  current,
  children,
}: {
  signedIn?: boolean;
  /**
   * Off before the public launch: the sign-in page is the only page anyone can open then,
   * so there is no page behind it to lead to.
   */
  footer?: boolean;
  current?: "hesap";
  children: ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-bg text-text">
      <SiteHeader signedIn={signedIn} minimal={!signedIn} current={current} />
      <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
        <div className="mx-auto max-w-md px-5 py-8 sm:py-14">{children}</div>
      </main>
      {footer && <SiteFooter />}
    </div>
  );
}
