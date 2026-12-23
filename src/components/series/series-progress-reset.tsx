"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { buttonSecondary } from "@/components/ui/classes";
import { UI } from "@/lib/content/labels";
import { useReaderData } from "@/lib/reader-data/use-reader-data";
import type { SeriesId } from "@/lib/reader-data/series-reset";

export function SeriesProgressReset({
  seriesId,
  title,
  articleIds,
  available = true,
  startHref,
}: {
  seriesId: SeriesId;
  /** The series' own name, as the page shows it. */
  title: string;
  /** The series' published articles; a visitor without an account resets them in place. */
  articleIds: string[];
  /**
   * Whether there is any reading of this series to reset. Without it the control is
   * not offered at all; a confirmation already open, and its outcome, stay on screen.
   */
  available?: boolean;
  /** The first chapter, offered once there is nothing left to go back to. */
  startHref?: string;
}) {
  const { ready, resetSeries, mode } = useReaderData();
  const [armed, setArmed] = useState(false);
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const armedAt = useRef(0);
  const busy = useRef(false);
  const cancelButton = useRef<HTMLButtonElement>(null);
  const armButton = useRef<HTMLButtonElement>(null);
  const statusRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (armed) cancelButton.current?.focus();
  }, [armed]);

  // After a reset there is nothing left to reset, so the button that held focus is
  // gone; the confirmation sentence takes it instead of letting it fall to the page.
  useEffect(() => {
    if (!message) return;
    (armButton.current ?? statusRef.current)?.focus();
  }, [message]);

  function cancel() {
    if (busy.current) return;
    setArmed(false);
    setError("");
    requestAnimationFrame(() => armButton.current?.focus());
  }

  async function confirm() {
    if (!armed || busy.current || Date.now() - armedAt.current < 500) return;
    busy.current = true;
    setPending(true);
    setError("");
    try {
      await resetSeries(seriesId, articleIds);
      setArmed(false);
      setMessage("İlerlemen sıfırlandı.");
    } catch {
      setError("İlerleme sıfırlanamadı. Bağlantını kontrol edip yeniden dene.");
    } finally {
      busy.current = false;
      setPending(false);
    }
  }

  return (
    <div
      className="mt-6 font-sans"
      onPointerDown={(event) => {
        if (armed && !pending && Date.now() - armedAt.current < 500) {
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
            İlerlemeyi sıfırla
          </button>
        )
      ) : (
        <div className="rounded-md border border-border bg-surface p-4" aria-busy={pending}>
          <p
            id={`reset-description-${seriesId}`}
            className="max-w-xl text-sm leading-relaxed text-text-muted"
          >
            “{title}” serisinde tamamladığın bölümler ve kaldığın yerler, özet ve tam metin için
            birlikte silinecek{mode === "local" ? " (yalnızca bu tarayıcıda)" : ""}. Öteki
            serilerdeki ilerlemen, yer imlerin ve işaretlerin korunacak. Bu işlem geri alınamaz.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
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
              aria-describedby={`reset-description-${seriesId}`}
              className={`${buttonSecondary} text-accent`}
              onClick={() => void confirm()}
            >
              {pending ? "Sıfırlanıyor…" : "Sıfırla"}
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
      {message && startHref && (
        <Link
          href={startHref}
          className="inline-flex min-h-11 items-center font-semibold text-accent underline-offset-4 hover:underline"
        >
          {UI.startSeries}
        </Link>
      )}
      {error && (
        <p role="alert" className="mt-2 leading-relaxed text-accent">
          {error}
        </p>
      )}
    </div>
  );
}
