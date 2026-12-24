"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { AccountHeading, StepHeading } from "@/components/account/account-heading";
import { FormError, Notice, SubmitButton } from "@/components/account/form-parts";
import { FormField } from "@/components/account/form-field";
import { NewPasswordField } from "@/components/account/password-field";
import { RecoveryCodePanel } from "@/components/account/recovery-code-panel";
import { SignedInNote } from "@/components/account/signed-in-note";
import { useAccountForm, type FormErrors } from "@/components/account/use-account-form";
import { withReturn } from "@/components/site/site-header";
import { buttonPrimary } from "@/components/ui/classes";
import { newPasswordProblem, READER_MIN_PASSWORD_LENGTH } from "@/lib/auth/password-policy";
import { normalizeUsername, USERNAME_HINT, usernameProblem } from "@/lib/auth/user-schema";
import { registerAction } from "./actions";
import { initialRegisterState } from "./register-state";

/** Just over the two seconds the server wants a form to have been open (`form-token.ts`). */
const MIN_OPEN_MS = 2_200;

const inlineLink = "text-accent underline underline-offset-4 hover:no-underline";

function check(data: FormData): FormErrors {
  const username = String(data.get("username"));
  return {
    username: username.trim() ? usernameProblem(username) : "Bir kullanıcı adı yaz.",
    password: newPasswordProblem(String(data.get("password")), normalizeUsername(username)),
  };
}

/**
 * The sign-up form, the step that shows the recovery code, and what a signed-in visitor
 * finds here. One component, because signing up makes Next render the page again for the
 * new session: a form taken off the page then would take the code with it.
 */
export function RegisterScreen({
  issued,
  next,
  viewer,
  accountSeries,
  openSeries,
}: {
  /** Null while sign-up is closed. */
  issued: string | null;
  next: string;
  viewer: { username: string; hasRecoveryCode: boolean } | null;
  accountSeries: string;
  openSeries: string;
}) {
  const openedAt = useRef(0);
  useEffect(() => {
    openedAt.current = performance.now();
  }, []);

  const { state, errors, pending, formProps } = useAccountForm(
    registerAction,
    initialRegisterState,
    {
      check,
      beforeSend() {
        const left = MIN_OPEN_MS - (performance.now() - openedAt.current);
        return left > 0 ? new Promise((resolve) => window.setTimeout(resolve, left)) : undefined;
      },
      unanswered:
        "Yanıt gelmedi; hesabın açılmış olabilir. Önce aynı bilgilerle giriş yapmayı dene; girersen kurtarma kodunu Hesabım'dan alırsın.",
    },
  );

  if (state.status === "created") {
    return (
      <>
        <StepHeading title="Kurtarma kodunu kaydet">
          <p>
            Hesabın açıldı, {state.username}. Parolanı unutursan hesabına bu kodla dönersin. Kod
            yalnız şimdi görünür; kaybedersen Hesabım&apos;dan yenisini alırsın.
          </p>
        </StepHeading>
        <div className="mt-6">
          <RecoveryCodePanel username={state.username} code={state.recoveryCode} />
        </div>
        {/* A full load, so the next page is rendered for the new session from scratch. */}
        <a href={state.next} className={`mt-6 ${buttonPrimary}`}>
          Devam et
        </a>
      </>
    );
  }

  if (viewer) {
    return (
      <SignedInNote username={viewer.username} next={next}>
        {viewer.hasRecoveryCode && (
          <p>
            Kodu kaydetmediysen{" "}
            <Link href="/hesap" className={inlineLink}>
              Hesabım
            </Link>
            &apos;dan yenisini al.
          </p>
        )}
      </SignedInNote>
    );
  }

  return (
    <>
      <AccountHeading title="Hesap aç">
        <p>
          Ücretsiz bir hesapla {accountSeries} de okursun; ilerlemen, yer imlerin ve işaretlerin
          cihazların arasında eşitlenir. {openSeries} okumak için hesap gerekmez.
        </p>
        <p>Hesapsız okudukların bu tarayıcıda kalır, hesaba geçmez.</p>
      </AccountHeading>

      <div className="mt-8">
        {issued === null ? (
          <Notice>Hesap açma şu anda kullanılamıyor.</Notice>
        ) : (
          <form {...formProps} className="flex flex-col gap-5">
            <input type="hidden" name="issued" value={issued} />
            <input type="hidden" name="next" value={next} />
            {/* Left empty by people; a script filling every field fills this one too. */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
              <label>
                Web sitesi
                <input type="text" name="website" tabIndex={-1} autoComplete="off" />
              </label>
            </div>

            <FormError>{errors.form}</FormError>
            <FormField
              label="Kullanıcı adı"
              name="username"
              type="text"
              required
              maxLength={64}
              autoCapitalize="none"
              autoComplete="username"
              autoCorrect="off"
              spellCheck={false}
              defaultValue={state.status === "error" ? state.username : undefined}
              hint={`${USERNAME_HINT} Başkalarına gösterilmez.`}
              error={errors.username ?? undefined}
            />
            <NewPasswordField
              label="Parola"
              name="password"
              required
              hint={`En az ${READER_MIN_PASSWORD_LENGTH} karakter. Birkaç kelimelik bir cümle hem güçlü hem akılda kalır.`}
              error={errors.password ?? undefined}
            />
            <p className="font-sans text-[0.8125rem] leading-relaxed text-text-muted">
              E-posta istenmez. Hesap açılınca, parolanı unutursan kullanacağın bir kurtarma kodu
              verilir. Saklanan bilgiler{" "}
              <Link href="/gizlilik#hesap" className={inlineLink}>
                Gizlilik ve çerezler
              </Link>{" "}
              sayfasında.
            </p>
            <SubmitButton pending={pending} pendingLabel="Hesap açılıyor…">
              Hesap aç
            </SubmitButton>
          </form>
        )}
      </div>

      <p className="mt-6 flex flex-wrap items-center gap-x-1.5 font-sans text-sm text-text-muted">
        Hesabın var mı?
        <Link
          href={withReturn("/login", next)}
          className="inline-flex min-h-11 min-w-11 items-center text-accent underline-offset-4 hover:underline"
        >
          Giriş yap
        </Link>
      </p>
    </>
  );
}
