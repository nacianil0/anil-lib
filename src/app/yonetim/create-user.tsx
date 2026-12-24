"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { FocusedNotice } from "@/components/account/focused-notice";
import { FormError, SubmitButton } from "@/components/account/form-parts";
import { FormField } from "@/components/account/form-field";
import { PasswordField } from "@/components/account/password-field";
import { useAccountForm, type FormErrors } from "@/components/account/use-account-form";
import { ErrorDetail } from "@/components/site/error-screen";
import { buttonSecondary } from "@/components/ui/classes";
import {
  MIN_PASSWORD_LENGTH,
  passwordProblem,
  USERNAME_HINT,
  usernameProblem,
} from "@/lib/auth/user-schema";
import { createUserAction } from "./actions";
import { initialCreateUserState } from "./create-user-state";

function check(data: FormData): FormErrors {
  return {
    username: usernameProblem(String(data.get("username"))),
    password: passwordProblem(String(data.get("password"))),
  };
}

function CreateUserForm({
  onDone,
  onCancel,
}: {
  onDone: (username: string) => void;
  onCancel: () => void;
}) {
  const { state, errors, pending, formProps } = useAccountForm(
    createUserAction,
    initialCreateUserState,
    {
      check,
      onResult: (result) => {
        if (result.status === "success") onDone(result.username);
      },
    },
  );

  return (
    <form
      {...formProps}
      aria-labelledby="yeni-kullanici"
      className="mt-6 max-w-md rounded-md border border-border bg-surface p-5 sm:p-6"
    >
      <h2 id="yeni-kullanici" className="font-serif text-xl font-semibold">
        Yeni kullanıcı
      </h2>
      <p className="mt-1.5 font-sans text-sm leading-relaxed text-text-muted">
        Bütün serileri okur. Arşivi ve bu ekranı görmez.
      </p>
      <div className="mt-5 flex flex-col gap-5">
        {errors.form && (
          <div>
            <FormError>{errors.form}</FormError>
            {state.status === "error" && state.detail && <ErrorDetail>{state.detail}</ErrorDetail>}
          </div>
        )}
        <FormField
          label="Kullanıcı adı"
          name="username"
          type="text"
          required
          autoFocus
          autoCapitalize="none"
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          hint={USERNAME_HINT}
          error={errors.username ?? undefined}
        />
        <PasswordField
          label="Parola"
          name="password"
          required
          autoComplete="new-password"
          hint={`En az ${MIN_PASSWORD_LENGTH} karakter. Kullanıcıya sen ileteceksin; sonradan buradan değiştirilemez.`}
          error={errors.password ?? undefined}
        />
        <div className="flex flex-wrap gap-3">
          <SubmitButton pending={pending} pendingLabel="Oluşturuluyor…">
            Kullanıcı oluştur
          </SubmitButton>
          <button type="button" disabled={pending} onClick={onCancel} className={buttonSecondary}>
            Vazgeç
          </button>
        </div>
      </div>
    </form>
  );
}

/** The page's heading with the way to add an account beside it; the form waits behind it. */
export function CreateUser({ title }: { title: string }) {
  const [open, setOpen] = useState(false);
  const [created, setCreated] = useState<string | null>(null);
  const addRef = useRef<HTMLButtonElement>(null);
  const returning = useRef(false);
  const router = useRouter();

  useEffect(() => {
    if (open || !returning.current) return;
    returning.current = false;
    addRef.current?.focus();
  }, [open]);

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
        <h1 className="font-serif text-3xl font-semibold leading-tight sm:text-4xl">{title}</h1>
        {!open && (
          <button
            ref={addRef}
            type="button"
            onClick={() => {
              setCreated(null);
              setOpen(true);
            }}
            className={buttonSecondary}
          >
            Kullanıcı ekle
          </button>
        )}
      </div>
      {open && (
        <CreateUserForm
          onDone={(username) => {
            setOpen(false);
            setCreated(username);
            // Only after the account is reported: a list that fails to render must not
            // look like an account that was not created.
            router.refresh();
          }}
          onCancel={() => {
            returning.current = true;
            setOpen(false);
          }}
        />
      )}
      {created && (
        <div className="mt-6">
          <FocusedNotice key={created}>{created} oluşturuldu.</FocusedNotice>
        </div>
      )}
    </>
  );
}
