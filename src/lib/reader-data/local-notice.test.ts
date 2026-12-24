import { beforeEach, describe, expect, it } from "vitest";
import { LOCAL_WORKSPACE_ID } from "@/lib/auth/access";
import { readerDataStorageKey } from "@/lib/reader/version";
import { countLocalReading, LOCAL_NOTICE_STORAGE_KEY, takeLocalReadingCount } from "./local-notice";
import { readReaderData, writeReaderData } from "./storage";

const at = "2026-12-23T10:00:00.000Z";

function keep(entries: Array<{ articleId: string; scrollRatio: number; completed?: boolean }>) {
  const data = readReaderData(LOCAL_WORKSPACE_ID);
  for (const entry of entries) {
    data.progress[entry.articleId] = {
      deviceId: data.deviceId,
      headingId: null,
      anchor: null,
      completed: false,
      lastReadAt: at,
      clientUpdatedAt: at,
      changeVersion: 0,
      ...entry,
    };
  }
  writeReaderData(data);
}

beforeEach(() => window.localStorage.clear());

describe("takeLocalReadingCount", () => {
  it("counts what was read, not what was opened, once for both texts of an article", () => {
    keep([
      { articleId: "a", scrollRatio: 0.4 },
      { articleId: "a~ozet", scrollRatio: 1, completed: true },
      { articleId: "b", scrollRatio: 0.5 },
      { articleId: "c", scrollRatio: 0 },
    ]);
    expect(countLocalReading()).toBe(2);
    expect(takeLocalReadingCount()).toBe(2);
    expect(takeLocalReadingCount()).toBe(0);
    // Asking how many there are is not mentioning them.
    expect(countLocalReading()).toBe(2);
    // Mentioned, not moved: the record itself is where it was.
    expect(window.localStorage.getItem(readerDataStorageKey(LOCAL_WORKSPACE_ID))).not.toBeNull();
  });

  it("leaves no trace where there is nothing to mention", () => {
    expect(takeLocalReadingCount()).toBe(0);
    expect(window.localStorage.getItem(LOCAL_NOTICE_STORAGE_KEY)).toBeNull();
  });
});
