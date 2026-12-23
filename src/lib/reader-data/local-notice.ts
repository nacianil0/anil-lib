import { LOCAL_WORKSPACE_ID } from "@/lib/auth/access";
import { readerDataStorageKey, STARTED_RATIO } from "@/lib/reader/version";
import { articleIdOf } from "./reading-unit";
import { parseReaderData } from "./storage";

/** Set once a signed-in reader has been told that what they read without an account stays apart. */
export const LOCAL_NOTICE_STORAGE_KEY = "anil-lib:local-notice:v1";

/**
 * How many articles this browser keeps from reading without an account, the first time it is
 * asked for a signed-in reader; 0 ever after. An article read in both its texts counts once.
 */
export function takeLocalReadingCount(): number {
  try {
    if (window.localStorage.getItem(LOCAL_NOTICE_STORAGE_KEY)) return 0;
    const kept = parseReaderData(
      window.localStorage.getItem(readerDataStorageKey(LOCAL_WORKSPACE_ID)),
      LOCAL_WORKSPACE_ID,
    );
    const read = Object.values(kept?.progress ?? {}).filter(
      (entry) => entry.completed || entry.scrollRatio > STARTED_RATIO,
    );
    const count = new Set(read.map((entry) => articleIdOf(entry.articleId))).size;
    if (count > 0) window.localStorage.setItem(LOCAL_NOTICE_STORAGE_KEY, "1");
    return count;
  } catch {
    return 0;
  }
}
