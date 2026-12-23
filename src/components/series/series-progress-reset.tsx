"use client";

import Link from "next/link";
import { ConfirmAction } from "@/components/site/confirm-action";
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
  /** Whether there is any reading of this series to reset. */
  available?: boolean;
  /** The first chapter, offered once there is nothing left to go back to. */
  startHref?: string;
}) {
  const { ready, resetSeries, mode } = useReaderData();
  return (
    <ConfirmAction
      label="İlerlemeyi sıfırla"
      confirmLabel="Sıfırla"
      pendingLabel="Sıfırlanıyor…"
      ready={ready}
      available={available}
      description={
        <>
          “{title}” serisinde tamamladığın bölümler ve kaldığın yerler, özet ve tam metin için
          birlikte silinecek{mode === "local" ? " (yalnızca bu tarayıcıda)" : ""}. Öteki serilerdeki
          ilerlemen, yer imlerin ve işaretlerin korunacak. Bu işlem geri alınamaz.
        </>
      }
      onConfirm={async () => {
        try {
          await resetSeries(seriesId, articleIds);
        } catch {
          throw new Error("İlerleme sıfırlanamadı. Bağlantını kontrol edip yeniden dene.");
        }
        return "İlerlemen sıfırlandı.";
      }}
      after={
        startHref && (
          <Link
            href={startHref}
            className="inline-flex min-h-11 items-center font-semibold text-accent underline-offset-4 hover:underline"
          >
            {UI.startSeries}
          </Link>
        )
      }
    />
  );
}
