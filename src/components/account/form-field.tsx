import type { InputHTMLAttributes, ReactNode } from "react";
import { CircleAlert } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * 16px text: iOS zooms the page into a smaller field. A field at fault has a thicker edge
 * and a sentence with a sign under it, so nothing hangs on the colour alone. The focus is
 * drawn in the text's colour: the accent is what a fault wears, and a form opens with its
 * first field focused.
 */
const inputClass =
  "h-11 w-full rounded border border-field-border bg-surface px-3 font-sans text-base text-text outline-none transition-colors placeholder:text-text-faint focus:border-text focus:ring-1 focus:ring-text aria-[invalid=true]:border-2 aria-[invalid=true]:border-accent disabled:cursor-not-allowed disabled:opacity-60";

const noteText = "font-sans text-[0.8125rem] leading-snug";

export function FieldError({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <p id={id} className={cn(noteText, "flex gap-1.5 text-accent")}>
      <CircleAlert className="mt-px h-4 w-4 shrink-0" aria-hidden="true" />
      <span className="min-w-0">{children}</span>
    </p>
  );
}

export type FormFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  name: string;
  hint?: string;
  /** The message to show under the field when it is the one at fault. */
  error?: string;
  /** A control inside the field, at its end. */
  end?: ReactNode;
  /** What the form says about the value while it is typed; gives way to an error. */
  progress?: ReactNode;
};

/** A labelled input whose hint and error are announced with it. */
export function FormField({
  label,
  name,
  hint,
  error,
  end,
  progress,
  id,
  className,
  "aria-describedby": describedElsewhere,
  ...input
}: FormFieldProps) {
  // Several forms on one page may share a field name; `id` keeps their labels apart.
  const fieldId = id ?? name;
  const hintId = hint ? `${fieldId}-hint` : undefined;
  const errorId = error ? `${fieldId}-error` : undefined;
  const describedBy = [errorId, hintId, describedElsewhere].filter(Boolean).join(" ") || undefined;
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={fieldId} className="font-sans text-sm font-medium text-text">
        {label}
      </label>
      <div className="relative">
        <input
          id={fieldId}
          name={name}
          className={cn(inputClass, className)}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          {...input}
        />
        {end}
      </div>
      {error ? <FieldError id={errorId}>{error}</FieldError> : progress}
      {hint && (
        <p id={hintId} className={cn(noteText, "text-text-muted")}>
          {hint}
        </p>
      )}
    </div>
  );
}

/** A box with its sentence: the whole row is pressed, a finger tall. */
export function CheckboxField({
  label,
  hint,
  className,
  ...input
}: InputHTMLAttributes<HTMLInputElement> & { label: ReactNode; hint?: string; name: string }) {
  const id = input.id ?? input.name;
  const hintId = hint ? `${id}-hint` : undefined;
  return (
    <div className={className}>
      <label
        className={cn(
          "flex min-h-11 items-center gap-3 font-sans text-sm",
          input.disabled ? "text-text-muted" : "text-text",
        )}
      >
        <input {...input} id={id} type="checkbox" className="field-box" aria-describedby={hintId} />
        <span className="min-w-0">{label}</span>
      </label>
      {hint && (
        <p id={hintId} className={cn(noteText, "-mt-1 pl-8 text-text-muted")}>
          {hint}
        </p>
      )}
    </div>
  );
}
