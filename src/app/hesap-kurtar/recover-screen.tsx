"use client";

import Link from "next/link";
import { AccountHeading, StepHeading } from "@/components/account/account-heading";
import { FormError, Notice, SubmitButton } from "@/components/account/form-parts";
import { FormField } from "@/components/account/form-field";
import { rememberName } from "@/components/account/known-name";
import { NewPasswordField } from "@/components/account/password-field";
import { RecoveryCodePanel } from "@/components/account/recovery-code-panel";
import { useAccountForm, type FormErrors } from "@/components/account/use-account-form";
import { withReturn } from "@/components/site/site-header";
import { buttonPrimary } from "@/components/ui/classes";
import { newPasswordProblem, READER_MIN_PASSWORD_LENGTH } from "@/lib/auth/password-policy";
import { recoveryCodeProblem } from "@/lib/auth/recovery-code-format";
import { normalizeUsername } from "@/lib/auth/user-schema";
import { recoverAction } from "./actions";
import { initialRecoverState } from "./recover-state";

function check(data: FormData): FormErrors {
  const username = String(data.get("username"));
  return {
    username: username.trim() ? null : "Kullanıcı adını yaz.",
    code: recoveryCodeProblem(String(data.get("code"))),
    password: newPasswordProblem(String(data.get("password")), normalizeUsername(username)),
  };
}

export function RecoverScreen({ available, next }: { available: boolean; next: string }) {
  const { state, errors, pending, formProps } = useAccountForm(recoverAction, initialRecoverState, {
    check,
    unanswered:
      "Yanıt gelmedi; parolan değişmiş olabilir. Önce yeni parolanla giriş yapmayı dene. Girersen kurtarma kodun da değişmiştir; yenisini göremediğin için Hesabım'dan bir tane daha al.",
  });

  if (state.status === "recovered") {
    const login = `/login?${new URLSearchParams({
      ...(next === "/" ? {} : { next }),
      notice: "recovered",
    })}`;
    return (
      <>
        <StepHeading title="Kurtarma kodunu kaydet">
          <p>
            Parolan değişti ve hesabındaki bütün oturumlar kapandı. Kullandığın kod artık geçersiz;
            yenisi bu ve yalnız şimdi görünür.
          </p>
        </StepHeading>
        <div className="mt-6">
          <RecoveryCodePanel username={state.username} code={state.recoveryCode} />
        </div>
        <Link
          href={login}
          onClick={() => rememberName(state.username)}
          className={`mt-6 ${buttonPrimary}`}
        >
          Devam et
        </Link>
      </>
    );
  }

  return (
    <>
      <AccountHeading title="Hesabını kurtar">
        <p>
          Hesap açarken verilen kurtarma koduyla yeni bir parola belirle. Kod bir kez kullanılır;
          işlem bitince yenisi verilir.
        </p>
        <p>Kodun yoksa hesabına dönülemez; yeni bir hesap açman gerekir.</p>
        <p>
          Hesabını senin için site sahibi açtıysa kurtarma kodun yoktur;{" "}
          <Link
            href="/gizlilik#iletisim"
            className="text-accent underline underline-offset-4 hover:no-underline"
          >
            site sahibine yaz
          </Link>
          .
        </p>
      </AccountHeading>

      <div className="mt-8">
        {!available ? (
          <Notice>Hesap kurtarma şu anda kullanılamıyor.</Notice>
        ) : (
          <form {...formProps} className="flex flex-col gap-5">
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
              error={errors.username ?? undefined}
            />
            {/* Not a one-time code: a phone would offer the last text message for it. */}
            <FormField
              label="Kurtarma kodu"
              name="code"
              type="text"
              required
              autoCapitalize="characters"
              autoComplete="off"
              autoCorrect="off"
              spellCheck={false}
              className="font-mono"
              hint="25 karakter, örneğin ABCDE-12345-… Tireleri yazmasan da olur."
              error={errors.code ?? undefined}
            />
            <NewPasswordField
              label="Yeni parola"
              name="password"
              required
              hint={`En az ${READER_MIN_PASSWORD_LENGTH} karakter. Birkaç kelimelik bir cümle hem güçlü hem akılda kalır.`}
              error={errors.password ?? undefined}
            />
            <SubmitButton pending={pending} pendingLabel="Yenileniyor…">
              Parolamı yenile
            </SubmitButton>
          </form>
        )}
      </div>

      <p className="mt-6 flex flex-wrap items-center gap-x-1.5 font-sans text-sm text-text-muted">
        Parolanı hatırladın mı?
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
