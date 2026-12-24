"use client";

import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { rememberDeletion } from "@/components/account/deleted-account";
import { FocusedNotice } from "@/components/account/focused-notice";
import { FormField } from "@/components/account/form-field";
import { FormError, SubmitButton } from "@/components/account/form-parts";
import { NewPasswordField, PasswordField } from "@/components/account/password-field";
import { RecoveryCodePanel } from "@/components/account/recovery-code-panel";
import { useAccountForm, type FormErrors } from "@/components/account/use-account-form";
import { buttonDanger, buttonSecondary } from "@/components/ui/classes";
import { newPasswordProblem, READER_MIN_PASSWORD_LENGTH } from "@/lib/auth/password-policy";
import { normalizeUsername } from "@/lib/auth/user-schema";
import { changePasswordAction, deleteAccountAction, newRecoveryCodeAction } from "./actions";
import { initialAccountActionState } from "./account-state";

const currentProblem = (data: FormData) => (data.get("current") ? null : "Şu anki parolanı yaz.");

/** A closed row; opening one closes the others, which share its `name`. */
function Row({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details name="hesap" className="group border-b border-border">
      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 transition-colors hover:text-accent [&::-webkit-details-marker]:hidden">
        <h2 className="font-sans text-base font-medium">{title}</h2>
        <ChevronRight
          className="h-5 w-5 shrink-0 text-text-muted transition-transform group-open:rotate-90 motion-reduce:transition-none"
          aria-hidden="true"
        />
      </summary>
      <div className="flex flex-col gap-5 pb-8 pt-2">{children}</div>
    </details>
  );
}

const explanation = "font-sans text-sm leading-relaxed text-text-muted";

function PasswordRow({ username }: { username: string }) {
  const { state, errors, pending, formProps } = useAccountForm(
    changePasswordAction,
    initialAccountActionState,
    {
      check: (data): FormErrors => ({
        current: currentProblem(data),
        password: newPasswordProblem(String(data.get("password")), username),
      }),
      unanswered:
        "Yanıt gelmedi; parolan değişmiş olabilir. Önce çıkış yapıp yeni parolanla giriş yapmayı dene; olmazsa eski parolan geçerlidir.",
      onResult: (result, form) => {
        if (result.status === "done") form?.reset();
      },
    },
  );
  return (
    <Row title="Parolayı değiştir">
      <form {...formProps} className="flex flex-col gap-5">
        {/* For the password manager: whose password this is. */}
        <input
          type="text"
          name="username"
          autoComplete="username"
          value={username}
          readOnly
          hidden
        />
        <FormError>{errors.form}</FormError>
        <PasswordField
          label="Şu anki parola"
          name="current"
          id="current-for-password"
          required
          autoComplete="current-password"
          error={errors.current ?? undefined}
        />
        <NewPasswordField
          label="Yeni parola"
          name="password"
          required
          hint={`En az ${READER_MIN_PASSWORD_LENGTH} karakter. Değişince bu cihaz dışındaki oturumların kapanır.`}
          error={errors.password ?? undefined}
        />
        {state.status === "done" && !pending && <FocusedNotice>{state.message}</FocusedNotice>}
        <SubmitButton pending={pending} pendingLabel="Değiştiriliyor…">
          Parolayı değiştir
        </SubmitButton>
      </form>
    </Row>
  );
}

function RecoveryCodeRow({ username }: { username: string }) {
  const { state, errors, pending, formProps } = useAccountForm(
    newRecoveryCodeAction,
    initialAccountActionState,
    {
      check: (data): FormErrors => ({ current: currentProblem(data) }),
      unanswered:
        "Yanıt gelmedi; eski kodun geçersiz olmuş olabilir. Yeniden dene: yeni bir kod verilir.",
    },
  );
  return (
    <Row title="Yeni kurtarma kodu al">
      {state.status === "done" && state.recoveryCode ? (
        <>
          <FocusedNotice>{state.message}</FocusedNotice>
          <RecoveryCodePanel username={state.username ?? username} code={state.recoveryCode} />
        </>
      ) : (
        <>
          <p className={explanation}>
            Kodunu kaybettiysen ya da başkası görmüş olabilirse yenisini al. Eski kod hemen geçersiz
            olur.
          </p>
          <form {...formProps} className="flex flex-col gap-5">
            <FormError>{errors.form}</FormError>
            <PasswordField
              label="Şu anki parola"
              name="current"
              id="current-for-code"
              required
              autoComplete="current-password"
              error={errors.current ?? undefined}
            />
            <SubmitButton
              pending={pending}
              pendingLabel="Hazırlanıyor…"
              className={buttonSecondary}
            >
              Yeni kod oluştur
            </SubmitButton>
          </form>
        </>
      )}
    </Row>
  );
}

function DeleteRow({ username, workspaceId }: { username: string; workspaceId: string }) {
  const { errors, pending, formProps } = useAccountForm(
    deleteAccountAction,
    initialAccountActionState,
    {
      check: (data): FormErrors => ({
        current: currentProblem(data),
        confirmUsername:
          normalizeUsername(String(data.get("confirmUsername"))) === username
            ? null
            : `Kullanıcı adın tutmuyor. Şunu yaz: ${username}`,
      }),
      beforeSend: () => {
        rememberDeletion(workspaceId);
        return undefined;
      },
      unanswered:
        "Yanıt gelmedi; hesabın silinmiş olabilir. Önce sayfayı yenile: giriş ekranı açılırsa hesabın silinmiştir.",
    },
  );
  return (
    <Row title="Hesabı sil">
      <p className={explanation}>
        Hesabın ve ona bağlı bütün okuma verilerin (ilerleme, yer imleri, işaretler) kalıcı olarak
        silinir. Bu tarayıcıdaki kopyası da gider. Geri alınamaz.
      </p>
      <form {...formProps} className="flex flex-col gap-5">
        <FormError>{errors.form}</FormError>
        <PasswordField
          label="Şu anki parola"
          name="current"
          id="current-for-delete"
          required
          autoComplete="current-password"
          error={errors.current ?? undefined}
        />
        <FormField
          label={`Onaylamak için kullanıcı adını yaz: ${username}`}
          name="confirmUsername"
          type="text"
          required
          autoCapitalize="none"
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          error={errors.confirmUsername ?? undefined}
        />
        <SubmitButton pending={pending} pendingLabel="Siliniyor…" className={buttonDanger}>
          Hesabımı kalıcı olarak sil
        </SubmitButton>
      </form>
    </Row>
  );
}

export function AccountForms({ username, workspaceId }: { username: string; workspaceId: string }) {
  return (
    <div className="border-t border-border">
      <PasswordRow username={username} />
      <RecoveryCodeRow username={username} />
      <DeleteRow username={username} workspaceId={workspaceId} />
    </div>
  );
}
