"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CircleUser, LogIn } from "lucide-react";
import { cn } from "@/lib/utils";
import { navLink } from "@/components/ui/classes";
import { SignOutButton } from "@/components/site/sign-out-button";
import { UI } from "@/lib/content/labels";
import { useReaderDataMode } from "@/lib/reader-data/use-reader-data";

/**
 * The account link of the reading list: the account page, where signing out is, or — for
 * a visitor reading without an account — sign in and come back to this same page. The
 * archive keeps signing out in its own list.
 */
export function LockButton() {
  const mode = useReaderDataMode();
  const pathname = usePathname();

  if (mode === "local") {
    const next = pathname && pathname !== "/" ? `?${new URLSearchParams({ next: pathname })}` : "";
    return (
      <Link
        href={`/login${next}`}
        aria-label="Giriş yap"
        className={cn(navLink, "touch min-h-8 px-2 text-xs")}
      >
        <LogIn className="h-3.5 w-3.5" aria-hidden="true" />
        Giriş yap
      </Link>
    );
  }

  if (pathname?.startsWith("/read/")) return <SignOutButton label="always" size="sm" />;

  return (
    <Link href="/hesap" className={cn(navLink, "touch min-h-8 px-2 text-xs")}>
      <CircleUser className="h-3.5 w-3.5" aria-hidden="true" />
      {UI.account}
    </Link>
  );
}
