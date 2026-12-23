import type { Metadata } from "next";
import { AccountShell } from "@/components/account/account-shell";
import { SignedInNote } from "@/components/account/signed-in-note";
import { publicLaunchEnabled } from "@/lib/auth/access";
import { getGateConfig, safeNextPath } from "@/lib/auth/password-gate";
import { getSessionUser } from "@/lib/auth/session-user";
import { getDatabaseClient } from "@/lib/db/client";
import { RecoverScreen } from "./recover-screen";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Hesabını kurtar",
  robots: { index: false, follow: true },
};

type SearchParams = Promise<{ next?: string | string[] }>;

export default async function RecoverPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const next = safeNextPath(Array.isArray(params.next) ? params.next[0] : params.next);
  const viewer = await getSessionUser();
  const available = Boolean(publicLaunchEnabled() && getGateConfig() && getDatabaseClient());

  return (
    <AccountShell signedIn={Boolean(viewer)}>
      {viewer ? (
        <SignedInNote username={viewer.username} next={next}>
          {viewer.role === "reader" && (
            <p>Parolanı ve kurtarma kodunu Hesabım sayfasından değiştirebilirsin.</p>
          )}
        </SignedInNote>
      ) : (
        <RecoverScreen available={available} next={next} />
      )}
    </AccountShell>
  );
}
