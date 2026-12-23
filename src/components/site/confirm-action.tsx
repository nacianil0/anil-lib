"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { FieldError } from "@/components/account/form-field";
import { buttonSecondary } from "@/components/ui/classes";

/** A press this soon after the first one is the tail of the same gesture, not a decision. */
const CONFIRM_DELAY_MS = 500;

/**
 * Something that cannot be taken back, in two steps: the first press only asks. The
 * question says what goes and what stays, the focus lands on backing out, Escape closes it,
 * and the confirming button is outlined, never the page's filled one.
 */
export function ConfirmAction({
  label,
  confirmLabel,
  pendingLabel,
  description,
  extra,
  ready = true,
  available = true,
  onConfirm,
  after,
}: {
  label: string;
  confirmLabel: string;
  pendingLabel: string;
  description: ReactNode;
  /** Choices that belong to the question. */
  extra?: ReactNode;
  ready?: boolean;
  /** Off when there is nothing to act on; an open question and its outcome stay on screen. */
  available?: boolean;
  /** Does it. What it resolves with is said as the outcome, what it throws as the error. */
  onConfirm: () => Promise<string>;
  /** Shown once it is done. */
  after?: ReactNode;
}) {
  const [armed, setArmed] = useState(false);
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const armedAt = useRef(0);
  const busy = useRef(false);
  const cancelButton = useRef<HTMLButtonElement>(null);
  const armButton = useRef<HTMLButtonElement>(null);
  const statusRef = useRef<HTMLParagraphElement>(null);
  const descriptionId = useId();

  useEffect(() => {
    if (armed) cancelButton.current?.focus();
  }, [armed]);

  // The button that held the focus may be gone with what it acted on; the sentence that
  // says so takes the focus instead of letting it fall to the page.
  useEffect(() => {
    if (!message) return;
    (armButton.current ?? statusRef.current)?.focus();
  }, [message]);

  const tooSoon = () => Date.now() - armedAt.current < CONFIRM_DELAY_MS;

  function cancel() {
    if (busy.current) return;
    setArmed(false);
    setError("");
    requestAnimationFrame(() => armButton.current?.focus());
  }

  async function confirm() {
    if (!armed || busy.current || tooSoon()) return;
    busy.current = true;
    setPending(true);
    setError("");
    try {
      const done = await onConfirm();
      setArmed(false);
      setMessage(done);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : String(reason));
    } finally {
      busy.current = false;
      setPending(false);
    }
  }

  return (
    <div
      className="mt-6 font-sans"
      onPointerDown={(event) => {
        if (armed && !pending && tooSoon()) {
          event.preventDefault();
          cancelButton.current?.focus();
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && armed && !pending) {
          event.preventDefault();
          cancel();
        }
      }}
    >
      {!armed ? (
        available && (
          <button
            key="arm"
            ref={armButton}
            type="button"
            disabled={!ready}
            className={buttonSecondary}
            onClick={(event) => {
              event.preventDefault();
              armedAt.current = Date.now();
              setMessage("");
              setError("");
              setArmed(true);
            }}
          >
            {label}
          </button>
        )
      ) : (
        <div className="rounded-md border border-border bg-surface p-4" aria-busy={pending}>
          <p id={descriptionId} className="max-w-xl text-sm leading-relaxed text-text-muted">
            {description}
          </p>
          {extra && (
            <fieldset disabled={pending} className="mt-2">
              {extra}
            </fieldset>
          )}
          <div className="mt-3 flex flex-wrap gap-3">
            <button
              key="cancel"
              ref={cancelButton}
              type="button"
              disabled={pending}
              className={buttonSecondary}
              onClick={cancel}
            >
              Vazgeç
            </button>
            <button
              key="confirm"
              type="button"
              disabled={pending}
              aria-describedby={descriptionId}
              className={`${buttonSecondary} text-accent`}
              onClick={() => void confirm()}
            >
              {pending ? pendingLabel : confirmLabel}
            </button>
          </div>
        </div>
      )}
      <p
        ref={statusRef}
        role="status"
        tabIndex={-1}
        className="leading-relaxed text-text focus:outline-none"
      >
        {message}
      </p>
      {message && after}
      {error && (
        <div role="alert" className="mt-2">
          <FieldError>{error}</FieldError>
        </div>
      )}
    </div>
  );
}
