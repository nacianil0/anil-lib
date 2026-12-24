"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CheckboxField } from "@/components/account/form-field";
import { ConfirmAction } from "@/components/site/confirm-action";
import { resetReadingAction } from "./actions";
import { initialResetReadingState } from "./reset-reading-state";

type Props = {
  userId: string;
  username: string;
  savedPlaceCount: number;
  highlightCount: number;
  /** The owner reads the archive too, and a reset starts that over with the rest. */
  hasArchive?: boolean;
};

/**
 * Owner-only "start this account's reading over", asked the way the reader's own reset of
 * a series is (`ConfirmAction`).
 */
export function ResetReadingForm({
  userId,
  username,
  savedPlaceCount,
  highlightCount,
  hasArchive = false,
}: Props) {
  const [savedPlaces, setSavedPlaces] = useState(false);
  const [highlights, setHighlights] = useState(false);
  const router = useRouter();

  async function reset(): Promise<string> {
    const form = new FormData();
    form.set("userId", userId);
    if (savedPlaces) form.set("savedPlaces", "on");
    if (highlights) form.set("highlights", "on");
    const result = await resetReadingAction(initialResetReadingState, form).catch(() => {
      throw new Error("Sıfırlanamadı. Bağlantını kontrol edip yeniden dene.");
    });
    if (result.status !== "success") {
      throw new Error(result.status === "error" ? result.message : "Sıfırlanamadı.");
    }
    setSavedPlaces(false);
    setHighlights(false);
    // Only now: a page that fails to render must not look like a reset that failed.
    router.refresh();
    const removed = [
      result.savedPlaces > 0 && `${result.savedPlaces} yer imi kaldırıldı`,
      result.highlights > 0 && `${result.highlights} vurgu kaldırıldı`,
    ].filter(Boolean);
    return `Sıfırlandı: ${[`${result.progress} yazının ilerlemesi silindi`, ...removed].join(", ")}.`;
  }

  return (
    <ConfirmAction
      label="Okuma ilerlemesini sıfırla"
      confirmLabel="Sıfırla"
      pendingLabel="Sıfırlanıyor…"
      description={
        <>
          {username} için bütün serilerdeki{hasArchive && " ve arşivdeki"} ilerleme silinir. Yer
          imleri ve vurgular, aşağıda seçmezsen kalır. Geri alınamaz.
        </>
      }
      extra={
        <>
          <legend className="sr-only">Birlikte silinecekler</legend>
          <CheckboxField
            name="savedPlaces"
            label={`Yer imlerini de sil (${savedPlaceCount})`}
            disabled={savedPlaceCount === 0}
            checked={savedPlaces}
            onChange={(event) => setSavedPlaces(event.target.checked)}
          />
          <CheckboxField
            name="highlights"
            label={`Vurguları da sil (${highlightCount})`}
            disabled={highlightCount === 0}
            checked={highlights}
            onChange={(event) => setHighlights(event.target.checked)}
          />
        </>
      }
      onConfirm={reset}
    />
  );
}
