"use client";

import { useEffect, useRef } from "react";
import { FormError, SubmitButton } from "@/components/account/form-parts";
import { CheckboxField, FormField } from "@/components/account/form-field";
import { takeName } from "@/components/account/known-name";
import { PasswordField } from "@/components/account/password-field";
import { fieldOf, useAccountForm, type FormErrors } from "@/components/account/use-account-form";
import { buttonPrimary } from "@/components/ui/classes";
import { login } from "./actions";
import { initialLoginState } from "./login-state";

function check(data: FormData): FormErrors {
  return {
    username: String(data.get("username")).trim() ? null : "Kullanıcı adını yaz.",
    password: data.get("password") ? null : "Parolanı yaz.",
  };
}

export function LoginForm({ next, closed }: { next: string; closed: boolean }) {
  const { state, errors, pending, formProps } = useAccountForm(login, initialLoginState, {
    check,
    onResult(result, form) {
      const password = fieldOf(form, "password");
      if (result.status === "error" && password) password.value = "";
    },
  });
  const refused = state.status === "error" ? state : null;
  // Which of the two was wrong is not said, so both carry the message.
  const wrongPair = Boolean(refused?.field && errors.password === refused.message);
  const general = errors.form ?? (wrongPair ? refused?.message : null);
  const together = general
    ? { "aria-describedby": "login-error", "aria-invalid": wrongPair || undefined }
    : {};

  const greeted = useRef(false);
  useEffect(() => {
    if (greeted.current) return;
    greeted.current = true;
    const name = takeName();
    const username = fieldOf(formProps.ref.current, "username");
    if (!name || !username || username.value) return;
    username.value = name;
    fieldOf(formProps.ref.current, "password")?.focus();
  }, [formProps.ref]);

  return (
    <form {...formProps} className="flex flex-col gap-5">
      <input type="hidden" name="next" value={next} />
      <FormError id="login-error">{general}</FormError>

      <FormField
        label="Kullanıcı adı"
        name="username"
        type="text"
        autoCapitalize="none"
        autoComplete="username"
        autoCorrect="off"
        autoFocus
        spellCheck={false}
        required
        disabled={closed}
        defaultValue={refused?.username}
        error={errors.username ?? undefined}
        {...together}
      />
      <PasswordField
        label="Parola"
        name="password"
        autoComplete="current-password"
        required
        disabled={closed}
        error={wrongPair ? undefined : (errors.password ?? undefined)}
        {...together}
      />
      <CheckboxField
        label="Beni hatırla"
        name="remember"
        disabled={closed}
        defaultChecked={refused?.remember}
        hint="İşaretlersen oturumun 7 gün açık kalır; bunun için kalıcı bir çerez yazılır. İşaretlemezsen tarayıcıyı kapatınca, en geç 12 saat sonra kapanır."
      />

      {closed ? (
        <button type="submit" disabled className={buttonPrimary}>
          Giriş yap
        </button>
      ) : (
        <SubmitButton pending={pending} pendingLabel="Giriş yapılıyor…">
          Giriş yap
        </SubmitButton>
      )}
    </form>
  );
}
