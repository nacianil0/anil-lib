import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { logout } from "@/app/login/actions";
import { AccountHeading } from "@/components/account/account-heading";
import { AccountShell } from "@/components/account/account-shell";
import { buttonSecondary } from "@/components/ui/classes";
import { requireSessionUser } from "@/lib/auth/session-user";
import { accessSentence } from "@/lib/content/series-shelf";
import { AccountForms } from "./account-forms";

/** Renders per request: it shows the signed-in account and must never be prerendered. */
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Hesabım",
  robots: { index: false, follow: false },
};

function formatDate(value: string): string {
  try {
    return new Intl.DateTimeFormat("tr-TR", {
      dateStyle: "long",
      timeZone: "Europe/Istanbul",
    }).format(new Date(value));
  } catch {
    return "";
  }
}

export default async function AccountPage() {
  const user = await requireSessionUser();
  const isReader = user.role === "reader";

  return (
    <AccountShell signedIn current="hesap">
      <AccountHeading title="Hesabım">
        <p className="break-words text-base font-semibold text-text">{user.username}</p>
        <p>{accessSentence(user.role)}</p>
        {isReader && <p>Hesap açılışı: {formatDate(user.createdAt)}</p>}
        {user.role === "user" && (
          <p>Bu hesabı site sahibi açtı. Parolası buradan değiştirilemez.</p>
        )}
      </AccountHeading>
      <form action={logout} className="mt-5">
        <button type="submit" className={buttonSecondary}>
          Çıkış yap
        </button>
      </form>

      {user.role === "owner" && (
        <Link
          href="/yonetim"
          className="mt-10 flex min-h-14 items-center justify-between gap-3 border-y border-border font-sans text-base font-medium transition-colors hover:text-accent"
        >
          Kullanıcılar
          <ChevronRight className="h-5 w-5 shrink-0 text-text-muted" aria-hidden="true" />
        </Link>
      )}
      {isReader && (
        <div className="mt-10">
          <AccountForms username={user.username} workspaceId={user.workspaceId} />
        </div>
      )}
    </AccountShell>
  );
}
