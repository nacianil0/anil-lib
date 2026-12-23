import type { ReadingView } from "@/lib/reader-data/reading-unit";
import { emptyReaderData, type ReaderData } from "@/lib/reader-data/schema";
import { DEFAULT_PREFERENCES } from "@/lib/preferences/schema";
import { PREFERENCES_STORAGE_KEY, readerDataStorageKey } from "@/lib/reader/version";

export const DEVICE = "11111111-1111-4111-8111-111111111111";

type Reading = { ratio: number; completed?: boolean; at?: string };

/** Puts a reading record in this browser, as an earlier visit would have left it. */
export function storeReading(
  workspaceId: string,
  progress: Record<string, Reading>,
  rest: Partial<ReaderData> = {},
) {
  const at = "2026-12-01T10:00:00.000Z";
  const data: ReaderData = {
    ...emptyReaderData(workspaceId, DEVICE),
    progress: Object.fromEntries(
      Object.entries(progress).map(([unitId, reading]) => [
        unitId,
        {
          articleId: unitId,
          headingId: null,
          scrollRatio: reading.ratio,
          anchor: null,
          completed: reading.completed ?? false,
          lastReadAt: reading.at ?? at,
          clientUpdatedAt: reading.at ?? at,
          deviceId: DEVICE,
          changeVersion: 1,
        },
      ]),
    ),
    ...rest,
  };
  window.localStorage.setItem(readerDataStorageKey(workspaceId), JSON.stringify(data));
}

export function storeView(readingView: ReadingView) {
  window.localStorage.setItem(
    PREFERENCES_STORAGE_KEY,
    JSON.stringify({ ...DEFAULT_PREFERENCES, readingView }),
  );
}
