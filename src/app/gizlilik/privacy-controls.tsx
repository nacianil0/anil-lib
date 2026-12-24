"use client";

import { useEffect, useRef, useState } from "react";
import { CheckboxField } from "@/components/account/form-field";
import { buttonSecondary } from "@/components/ui/classes";
import { LOCAL_WORKSPACE_ID } from "@/lib/auth/access";
import { ReaderPreferencesProvider } from "@/lib/preferences/use-reader-preferences";
import { countLocalReading, LOCAL_NOTICE_STORAGE_KEY } from "@/lib/reader-data/local-notice";
import {
  isLocalTrackingEnabled,
  LOCAL_TRACKING_STORAGE_KEY,
  setLocalTrackingEnabled,
} from "@/lib/reader-data/local-tracking";
import { restoreReaderData } from "@/lib/reader-data/merge";
import { parseReaderData } from "@/lib/reader-data/storage";
import { PREFERENCES_STORAGE_KEY, readerDataStorageKey } from "@/lib/reader/version";

const SITE_PREFIX = "anil-lib:";
/** Every account's copy, the one kept without an account, and what older versions left. */
const READING_PREFIXES = ["anil-lib:reader-data:", "anil-lib:reader-progress:"];
const LOCAL_READING_KEY = readerDataStorageKey(LOCAL_WORKSPACE_ID);

/** What an action took away, and what it changed as it was before; null for what was not there. */
type Step = { took: string; before: Array<[key: string, value: string | null]> };
/** `took`: what went, in words that still hold after a later press. `nothing`: when none did. */
type Words = { done: string; took?: string; nothing?: string };

const READING_GONE = "Bu tarayıcıdaki okuma kayıtların silindi";
const KEEPS_AGAIN = "Hesapsız okurken kaldığın yer bu tarayıcıda yeniden saklanacak.";
const KEEPS_NOTHING =
  "Kapatıldı. Hesapsız okurken bu tarayıcıda hiçbir okuma bilgisi saklanmayacak";

/** What the button took. The account keeps its own reading; one made without it is nowhere else. */
function readingGone(signedIn: boolean): string {
  if (!signedIn) return `${READING_GONE}.`;
  const apart = countLocalReading();
  return `${READING_GONE}${apart > 0 ? `; hesapsız okuduğun ${apart} yazının kaydı da gitti` : ""}. Hesabındakiler duruyor.`;
}

function siteEntries(): Map<string, string> {
  const found = new Map<string, string>();
  for (let index = 0; index < window.localStorage.length; index += 1) {
    const key = window.localStorage.key(index);
    if (key?.startsWith(SITE_PREFIX)) found.set(key, window.localStorage.getItem(key) ?? "");
  }
  return found;
}

/** Another tab may have read on since: what it left there stays, joined with the old copy. */
function joined(key: string, before: string): string {
  const workspaceId = key.slice(readerDataStorageKey("").length);
  if (key !== readerDataStorageKey(workspaceId)) return before;
  const now = parseReaderData(window.localStorage.getItem(key), workspaceId);
  const old = parseReaderData(before, workspaceId);
  return now && old ? JSON.stringify(restoreReaderData(now, old)) : before;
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

  /** Runs `act`, says what it did, and offers the way back if anything went or was turned off. */
  function run(act: () => void, { done, took = done, nothing = done }: Words) {
    const all = siteEntries();
    act();
    const now = siteEntries();
    const before = [...new Set([...all.keys(), ...now.keys()])]
      .filter((key) => all.get(key) !== now.get(key))
      .map((key): Step["before"][number] => [key, all.get(key) ?? null]);
    if (before.some(([key, value]) => value !== null || key === LOCAL_TRACKING_STORAGE_KEY)) {
      setSteps([...steps, { took, before }]);
      setOutcome({ text: done });
    } else {
      // Pressed again with nothing left to take: that costs no one the way back.
      tell(steps.at(-1)?.took === took ? took : nothing);
    }
  }

  function putBack() {
    const before = steps.at(-1)?.before ?? [];
    // Reading kept without an account may lie here only while keeping it is on. First, so a tab
    // that hears of the record takes it.
    let turnedOn = false;
    if (before.some(([key, value]) => key === LOCAL_READING_KEY && value !== null)) {
      turnedOn =
        !isLocalTrackingEnabled() && !before.some(([key]) => key === LOCAL_TRACKING_STORAGE_KEY);
      setLocalTrackingEnabled(true);
    }
    for (const [key, value] of before) {
      if (value === null) window.localStorage.removeItem(key);
      else window.localStorage.setItem(key, joined(key, value));
    }
    announcePreferences();
    setTracking(isLocalTrackingEnabled());
    setSteps(steps.slice(0, -1));
    tell(turnedOn ? `Geri alındı. ${KEEPS_AGAIN}` : "Geri alındı.", steps.at(-2) ?? null);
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
              // A step that only turned it off has nothing left to undo.
              const left = steps.filter(({ before }) =>
                before.some(([key]) => key !== LOCAL_TRACKING_STORAGE_KEY),
              );
              setSteps(left);
              tell(KEEPS_AGAIN, left.at(-1) ?? null);
            } else {
              const kept = window.localStorage.getItem(LOCAL_READING_KEY) !== null;
              run(
                () => setLocalTrackingEnabled(false),
                kept
                  ? {
                      done: `${KEEPS_NOTHING}; saklanmış olan silindi.`,
                      took: "Saklanmış olan okuma kaydın silindi.",
                    }
                  : {
                      done: `${KEEPS_NOTHING}.`,
                      took: "Hesapsız okurken kaldığın yer artık saklanmıyor.",
                    },
              );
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
                for (const key of siteEntries().keys()) {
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
