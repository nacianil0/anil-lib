import type { Metadata } from "next";
import { AccountShell } from "@/components/account/account-shell";
import { publicLaunchEnabled } from "@/lib/auth/access";
import { issueFormToken } from "@/lib/auth/form-token";
import { getGateConfig, safeNextPath } from "@/lib/auth/password-gate";
import { getSessionUser } from "@/lib/auth/session-user";
import { accountSeriesText, openSeriesText } from "@/lib/content/series-shelf";
import { getDatabaseClient } from "@/lib/db/client";
import { RegisterScreen } from "./register-screen";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Hesap aç",
  description: `${accountSeriesText()} okumak ve ilerlemeni eşitlemek için ücretsiz bir okuyucu hesabı aç.`,
  robots: { index: false, follow: true },
};

type SearchParams = Promise<{ next?: string | string[] }>;

export default async function RegisterPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const next = safeNextPath(Array.isArray(params.next) ? params.next[0] : params.next);
  const viewer = await getSessionUser();
  const config = getGateConfig();
  const available = Boolean(publicLaunchEnabled() && config && getDatabaseClient());

  return (
    <AccountShell signedIn={Boolean(viewer)}>
      <RegisterScreen
        issued={available && config ? issueFormToken(config.cookieSecret) : null}
        next={next}
        viewer={viewer && { username: viewer.username, hasRecoveryCode: viewer.role === "reader" }}
        accountSeries={accountSeriesText()}
        openSeries={openSeriesText()}
      />
    </AccountShell>
  );
}
