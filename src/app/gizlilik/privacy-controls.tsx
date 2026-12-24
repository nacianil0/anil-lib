"use client";

import { useEffect, useRef, useState } from "react";
import { CheckboxField } from "@/components/account/form-field";
import { buttonSecondary } from "@/components/ui/classes";
import { ReaderPreferencesProvider } from "@/lib/preferences/use-reader-preferences";
import { countLocalReading, LOCAL_NOTICE_STORAGE_KEY } from "@/lib/reader-data/local-notice";
import { isLocalTrackingEnabled, setLocalTrackingEnabled } from "@/lib/reader-data/local-tracking";
import { PREFERENCES_STORAGE_KEY } from "@/lib/reader/version";

const SITE_PREFIX = "anil-lib:";
/** Every account's copy, the one kept without an account, and what older versions left. */
const READING_PREFIXES = ["anil-lib:reader-data:", "anil-lib:reader-progress:"];

type Kept = Array<[key: string, value: string]>;
/** What an action took away, and the storage as it was before it. */
type Step = { took: string; before: Kept };
/** `took`: what went, in words that still hold after a later press. `nothing`: when none did. */
type Words = { done: string; took?: string; nothing?: string };

const READING_GONE = "Bu tarayıcıdaki okuma kayıtların silindi";

/** What the button took. The account keeps its own reading; one made without it is nowhere else. */
function readingGone(signedIn: boolean): string {
  if (!signedIn) return `${READING_GONE}.`;
  const apart = countLocalReading();
  return `${READING_GONE}${apart > 0 ? `; hesapsız okuduğun ${apart} yazının kaydı da gitti` : ""}. Hesabındakiler duruyor.`;
}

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
  /** What the last press did. An object of its own each time, so the same words count again. */
  const [outcome, setOutcome] = useState({ text: "" });
  /** The way back, latest last. In memory only: leaving the page makes it all final. */
  const [steps, setSteps] = useState<Step[]>([]);
  const resultRef = useRef<HTMLDivElement>(null);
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

  // The outcome is said under the buttons, which is often under the edge of the window. At
  // once, not smoothly: a second press lands in a moving page and can stop it halfway.
  useEffect(() => {
    if (outcome.text) resultRef.current?.scrollIntoView?.({ block: "nearest" });
  }, [outcome]);

  if (ready && !available) {
    return (
      <p role="status" className="font-sans text-sm text-text-muted">
        Bu tarayıcı yerel depolamayı engelliyor; burada senin için saklanan bir şey yok. Okuma yine
        de çalışır, yalnızca kaldığın yer hatırlanmaz.
      </p>
    );
  }

  /** Says what was done, and what "Geri al" would bring back when that was an earlier press. */
  function tell(text: string, left: Step | null = steps.at(-1) ?? null) {
    setOutcome({ text: left && left.took !== text ? `${text} ${left.took}` : text });
  }

  /** Runs `act`, says what it did, and offers the way back if anything went. */
  function run(act: () => void, { done, took = done, nothing = done }: Words) {
    const before = siteEntries();
    act();
    if (before.some(([key, value]) => window.localStorage.getItem(key) !== value)) {
      setSteps([...steps, { took, before }]);
      setOutcome({ text: done });
    } else {
      // Pressed again with nothing left to take: that costs no one the way back.
      tell(steps.at(-1)?.took === took ? took : nothing);
    }
  }

  function putBack() {
    for (const [key] of siteEntries()) window.localStorage.removeItem(key);
    for (const [key, value] of steps.at(-1)?.before ?? []) window.localStorage.setItem(key, value);
    announcePreferences();
    setTracking(isLocalTrackingEnabled());
    setSteps(steps.slice(0, -1));
    tell("Geri alındı.", steps.at(-2) ?? null);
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
            if (enabled) {
              setLocalTrackingEnabled(true);
              tell("Hesapsız okurken kaldığın yer bu tarayıcıda yeniden saklanacak.");
            } else {
              run(() => setLocalTrackingEnabled(false), {
                done: "Kapatıldı. Hesapsız okurken bu tarayıcıda hiçbir okuma bilgisi saklanmayacak; saklanmış olan silindi.",
                took: "Saklanmış olan okuma kaydın silindi.",
                nothing:
                  "Kapatıldı. Hesapsız okurken bu tarayıcıda hiçbir okuma bilgisi saklanmayacak.",
              });
            }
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
              {
                done: readingGone(signedIn),
                took: `${READING_GONE}.`,
                nothing: "Bu tarayıcıda silinecek okuma kaydı yoktu.",
              },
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
              {
                done: "Okuma ayarların varsayılana döndü.",
                nothing: "Okuma ayarların zaten varsayılan.",
              },
            )
          }
        >
          Okuma ayarlarını sıfırla
        </button>
      </div>

      <div
        ref={resultRef}
        className={
          outcome.text ? "flex scroll-mb-6 flex-wrap items-center gap-x-4 gap-y-2" : undefined
        }
      >
        <p
          ref={statusRef}
          role="status"
          tabIndex={-1}
          className="font-sans text-sm text-text focus:outline-none"
        >
          {outcome.text}
        </p>
        {steps.length > 0 && (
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
