"use client";

import { useEffect, useState } from "react";
import { Check, CircleAlert } from "lucide-react";
import { passwordProgress, type PasswordProgress } from "@/lib/auth/password-policy";
import { FormField, type FormFieldProps } from "./form-field";

/**
 * A password with a way to look at it, which is what makes typing it twice unnecessary.
 * Hidden to begin with, and hidden again when the form is sent: a browser that finds plain
 * text in the field then would remember it as text.
 */
export function PasswordField({
  progress,
  ...props
}: Omit<FormFieldProps, "type" | "end" | "progress"> & { progress?: PasswordProgress | null }) {
  const [shown, setShown] = useState(false);
  const fieldId = props.id ?? props.name;

  useEffect(() => {
    const form = document.getElementById(fieldId)?.closest("form");
    const hide = () => setShown(false);
    form?.addEventListener("submit", hide);
    return () => form?.removeEventListener("submit", hide);
  }, [fieldId]);

  return (
    <FormField
      {...props}
      type={shown ? "text" : "password"}
      autoCapitalize="none"
      autoCorrect="off"
      spellCheck={false}
      className="pr-[5.25rem] [&::-ms-reveal]:hidden"
      end={
        <button
          type="button"
          disabled={props.disabled}
          aria-label={`${shown ? "Gizle" : "Göster"}: ${props.label}`}
          aria-controls={fieldId}
          onClick={() => setShown((value) => !value)}
          className="absolute inset-y-0 right-0 inline-flex min-w-[4.5rem] items-center justify-center rounded font-sans text-sm font-medium text-text-muted transition-colors hover:text-text disabled:opacity-60"
        >
          {shown ? "Gizle" : "Göster"}
        </button>
      }
      progress={
        progress !== undefined && (
          <>
            {progress && (
              <p
                className={`flex items-center gap-1.5 font-sans text-[0.8125rem] tabular-nums leading-snug ${
                  progress.state === "problem" ? "text-accent" : "text-text-muted"
                }`}
              >
                {progress.state === "ok" && (
                  <Check className="h-4 w-4 shrink-0 text-cool" aria-hidden="true" />
                )}
                {progress.state === "problem" && (
                  <CircleAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
                )}
                {progress.text}
              </p>
            )}
            {/* Heard once when it changes, not at every letter of the count. */}
            <span role="status" className="sr-only">
              {progress && progress.state !== "short" ? progress.text : ""}
            </span>
          </>
        )
      }
    />
  );
}

/**
 * A password being chosen: says how far it is while it is typed. The name it must not
 * contain is the form's own `username`, which may still be changing beside it.
 */
export function NewPasswordField(props: Omit<FormFieldProps, "type" | "end" | "progress">) {
  const [progress, setProgress] = useState<PasswordProgress | null>(null);
  const fieldId = props.id ?? props.name;

  useEffect(() => {
    const field = document.getElementById(fieldId) as HTMLInputElement | null;
    const form = field?.form;
    if (!field || !form) return;
    const read = () => {
      const username = form.elements.namedItem("username");
      setProgress(
        passwordProgress(field.value, username instanceof HTMLInputElement ? username.value : ""),
      );
    };
    // "reset" comes before the fields are emptied.
    const clear = () => setProgress(null);
    read();
    form.addEventListener("input", read);
    form.addEventListener("reset", clear);
    return () => {
      form.removeEventListener("input", read);
      form.removeEventListener("reset", clear);
    };
  }, [fieldId]);

  return <PasswordField autoComplete="new-password" {...props} progress={progress} />;
}
