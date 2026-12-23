"use client";

import { useEffect, useRef, useState } from "react";
import { CheckboxField } from "@/components/account/form-field";
import { buttonSecondary } from "@/components/ui/classes";
import { ReaderPreferencesProvider } from "@/lib/preferences/use-reader-preferences";
import { LOCAL_NOTICE_STORAGE_KEY } from "@/lib/reader-data/local-notice";
import { isLocalTrackingEnabled, setLocalTrackingEnabled } from "@/lib/reader-data/local-tracking";
import { PREFERENCES_STORAGE_KEY } from "@/lib/reader/version";

const SITE_PREFIX = "anil-lib:";
/** Every account's copy, the one kept without an account, and what older versions left. */
const READING_PREFIXES = ["anil-lib:reader-data:", "anil-lib:reader-progress:"];

type Kept = Array<[key: string, value: string]>;

function siteEntries(): Kept {
  const found: Kept = [];
  for (let index = 0; index < window.localStorage.length; index += 1) {
    const key = window.localStorage.key(index);
    if (key?.startsWith(SITE_PREFIX)) found.push([key, window.localStorage.getItem(key) ?? ""]);
  }
  return found;
}

/** Another tab would hear of it from the browser; this page has to be told. */
function announcePreferences() {
  window.dispatchEvent(
    new StorageEvent("storage", {
      key: PREFERENCES_STORAGE_KEY,
      newValue: window.localStorage.getItem(PREFERENCES_STORAGE_KEY),
    }),
  );
}

function Controls({ signedIn }: { signedIn: boolean }) {
  const [ready, setReady] = useState(false);
  const [available, setAvailable] = useState(true);
  const [tracking, setTracking] = useState(true);
  const [message, setMessage] = useState("");
  /** What the last action took away. In memory only: leaving the page makes it final. */
  const [undo, setUndo] = useState<Kept | null>(null);
  const statusRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    try {
      window.localStorage.getItem(SITE_PREFIX);
      setAvailable(true);
    } catch {
      setAvailable(false);
    }
    setTracking(isLocalTrackingEnabled());
    setReady(true);
  }, []);

  if (ready && !available) {
    return (
      <p role="status" className="font-sans text-sm text-text-muted">
        Bu tarayıcı yerel depolamayı engelliyor; burada senin için saklanan bir şey yok. Okuma yine
        de çalışır, yalnızca kaldığın yer hatırlanmaz.
      </p>
    );
  }

  /** Runs `act`, says what it did, and offers the way back if anything went. */
  function run(act: () => void, done: string, nothing = done) {
    const before = siteEntries();
    act();
    const gone = before.some(([key, value]) => window.localStorage.getItem(key) !== value);
    setUndo(gone ? before : null);
    setMessage(gone ? done : nothing);
  }

  function putBack() {
    for (const [key] of siteEntries()) window.localStorage.removeItem(key);
    for (const [key, value] of undo ?? []) window.localStorage.setItem(key, value);
    announcePreferences();
    setTracking(isLocalTrackingEnabled());
    setUndo(null);
    setMessage("Geri alındı.");
    statusRef.current?.focus();
  }

  return (
    <div className="flex flex-col gap-4" aria-busy={!ready}>
      {!signedIn && (
        <CheckboxField
          name="local-reading"
          label="Hesapsız okurken kaldığım yeri bu tarayıcıda sakla"
          hint="Kapatırsan şimdiye kadar saklanan da silinir ve “Kaldığın yerden devam et” görünmez."
          checked={tracking}
          disabled={!ready}
          onChange={(event) => {
            const enabled = event.target.checked;
            run(
              () => setLocalTrackingEnabled(enabled),
              enabled
                ? "Hesapsız okurken kaldığın yer bu tarayıcıda yeniden saklanacak."
                : "Kapatıldı. Hesapsız okurken bu tarayıcıda hiçbir okuma bilgisi saklanmayacak; saklanmış olan silindi.",
              "Kapatıldı. Hesapsız okurken bu tarayıcıda hiçbir okuma bilgisi saklanmayacak.",
            );
            if (enabled) setUndo(null);
            setTracking(enabled);
          }}
        />
      )}

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          disabled={!ready}
          className={buttonSecondary}
          onClick={() =>
            run(
              () => {
                for (const [key] of siteEntries()) {
                  if (
                    key === LOCAL_NOTICE_STORAGE_KEY ||
                    READING_PREFIXES.some((prefix) => key.startsWith(prefix))
                  ) {
                    window.localStorage.removeItem(key);
                  }
                }
              },
              signedIn
                ? "Bu tarayıcıdaki okuma kayıtların silindi. Hesabındakiler duruyor."
                : "Bu tarayıcıdaki okuma kayıtların silindi.",
              "Bu tarayıcıda silinecek okuma kaydı yoktu.",
            )
          }
        >
          Bu tarayıcıdaki okuma kayıtlarımı sil
        </button>
        <button
          type="button"
          disabled={!ready}
          className={buttonSecondary}
          onClick={() =>
            run(
              () => {
                window.localStorage.removeItem(PREFERENCES_STORAGE_KEY);
                announcePreferences();
              },
              "Okuma ayarların varsayılana döndü.",
              "Okuma ayarların zaten varsayılan.",
            )
          }
        >
          Okuma ayarlarını sıfırla
        </button>
      </div>

      <div className={message ? "flex flex-wrap items-center gap-x-4 gap-y-2" : undefined}>
        <p
          ref={statusRef}
          role="status"
          tabIndex={-1}
          className="font-sans text-sm text-text focus:outline-none"
        >
          {message}
        </p>
        {undo && (
          <button type="button" className={buttonSecondary} onClick={putBack}>
            Geri al
          </button>
        )}
      </div>
    </div>
  );
}

/** The visitor's own controls over what this browser keeps. Nothing here talks to the server. */
export function PrivacyControls({ signedIn }: { signedIn: boolean }) {
  return (
    <ReaderPreferencesProvider>
      <Controls signedIn={signedIn} />
    </ReaderPreferencesProvider>
  );
}
