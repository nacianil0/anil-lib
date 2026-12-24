import type { Metadata } from "next";
import Link from "next/link";
import { AccountHeading } from "@/components/account/account-heading";
import { AccountShell } from "@/components/account/account-shell";
import { Notice } from "@/components/account/form-parts";
import { SignedInNote } from "@/components/account/signed-in-note";
import { withReturn } from "@/components/site/site-header";
import { canRead, isPublicPath, publicLaunchEnabled } from "@/lib/auth/access";
import { getGateConfig, safeNextPath } from "@/lib/auth/password-gate";
import { getSessionUser } from "@/lib/auth/session-user";
import { accountSeriesText, openSeriesText, seriesForPath } from "@/lib/content/series-shelf";
import { LoginForm } from "./login-form";
import { LOGIN_CLOSED } from "./login-state";

type SearchParams = Promise<{
  next?: string | string[];
  notice?: string | string[];
}>;

export const metadata: Metadata = {
  title: "Giriş",
  robots: { index: false, follow: false },
};

function firstParam(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

const NOTICES: Record<string, string> = {
  recovered: "Parolan değişti ve eski oturumların kapandı. Yeni parolanla giriş yap.",
};

const quietLink =
  "inline-flex min-h-11 items-center text-text-muted underline-offset-4 hover:text-text hover:underline";
const inlineLink = "text-accent underline underline-offset-4 hover:no-underline";

/**
 * Why this page opened instead of the one that was asked for. A series an account opens is
 * named; any other address gets one sentence whether or not there is a page behind it, so
 * the answer does not tell which closed addresses exist.
 */
function Reason({ next }: { next: string }) {
  const series = seriesForPath(next);
  if (series && canRead("reader", series.collection)) {
    return <p>{series.name} serisini okumak için giriş yap ya da ücretsiz hesap aç.</p>;
  }
  return (
    <p>
      Bu adres hesap istiyor ya da böyle bir sayfa yok.{" "}
      <Link href="/" className={inlineLink}>
        Ana sayfaya dön
      </Link>
    </p>
  );
}

export default async function LoginPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const next = safeNextPath(firstParam(params.next));
  const notice = NOTICES[firstParam(params.notice) ?? ""];
  // Before the launch there is no sign-up and nothing to read without an account.
  const launched = publicLaunchEnabled();
  const viewer = await getSessionUser();
  if (viewer) {
    return (
      <AccountShell signedIn>
        <SignedInNote username={viewer.username} next={next}>
          <p>
            Başka bir hesaba geçmek için önce{" "}
            <Link href="/hesap" className={inlineLink}>
              Hesabım
            </Link>{" "}
            sayfasından çıkış yap.
          </p>
        </SignedInNote>
      </AccountShell>
    );
  }

  const closed = !getGateConfig();
  if (closed) {
    console.error("[auth] sign-in is closed: SITE_PASSWORD_SHA256 or AUTH_COOKIE_SECRET is unset");
  }
  const cameFromOpenPage = isPublicPath(next.split(/[?#]/, 1)[0], launched);

  return (
    <AccountShell footer={launched}>
      <AccountHeading title="Giriş yap">
        {!launched ? (
          <p>Okuma listesine erişmek için kullanıcı adını ve parolanı gir.</p>
        ) : cameFromOpenPage ? (
          <p>
            Hesabınla {accountSeriesText()} de okursun, ilerlemen cihazların arasında eşitlenir.{" "}
            {openSeriesText()} okumak için hesap gerekmez.
          </p>
        ) : (
          <Reason next={next} />
        )}
      </AccountHeading>

      <div className="mt-8">
        {closed && <Notice className="mb-6">{LOGIN_CLOSED}</Notice>}
        {notice && <Notice className="mb-6">{notice}</Notice>}
        <LoginForm next={next} closed={closed} />
      </div>

      {launched && (
        <nav
          aria-label="Hesap seçenekleri"
          className="mt-6 flex flex-col items-start font-sans text-sm"
        >
          <Link
            href={withReturn("/kayit", next)}
            className="inline-flex min-h-11 items-center text-accent underline-offset-4 hover:underline"
          >
            Ücretsiz hesap aç
          </Link>
          <Link href={withReturn("/hesap-kurtar", next)} className={quietLink}>
            Parolamı unuttum
          </Link>
          {cameFromOpenPage && next !== "/" && (
            <Link href={next} className={quietLink}>
              Hesapsız okumaya dön
            </Link>
          )}
        </nav>
      )}
    </AccountShell>
  );
}
