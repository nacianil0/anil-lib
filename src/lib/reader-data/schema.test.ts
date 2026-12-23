import { describe, expect, it } from "vitest";
import {
  emptyReaderData,
  progressRecordSchema,
  readerDataSchema,
  readingAnchorSchema,
  savedPlaceRecordSchema,
  syncMutationSchema,
} from "./schema";
import { syncRequestSchema, syncResponseSchema } from "./sync-contract";

const DEVICE = "11111111-1111-4111-8111-111111111111";
const NOW = "2026-06-29T10:00:00.000Z";

const ANCHOR = {
  exactText: "Döngü değişmezi, döngünün her turunda korunan bir ifadedir.",
  prefixText: "Bir önceki cümle. ",
  suffixText: " Sonraki cümle.",
  blockIndex: 7,
  blockOffset: 0.42,
};

function legacyProgress(extra: Record<string, unknown> = {}) {
  return {
    articleId: "article-1",
    headingId: "giris",
    scrollRatio: 0.5,
    completed: false,
    lastReadAt: NOW,
    clientUpdatedAt: NOW,
    deviceId: DEVICE,
    ...extra,
  };
}

describe("readingAnchorSchema", () => {
  it("fills the optional context fields", () => {
    const parsed = readingAnchorSchema.parse({ exactText: "Yeterince uzun bir metin." });
    expect(parsed).toEqual({
      exactText: "Yeterince uzun bir metin.",
      prefixText: "",
      suffixText: "",
      blockIndex: 0,
      blockOffset: 0,
    });
  });

  it("clamps a block offset that came back out of range", () => {
    expect(readingAnchorSchema.parse({ ...ANCHOR, blockOffset: 4 }).blockOffset).toBe(1);
    expect(readingAnchorSchema.parse({ ...ANCHOR, blockOffset: -1 }).blockOffset).toBe(0);
    expect(readingAnchorSchema.parse({ ...ANCHOR, blockOffset: "yarım" }).blockOffset).toBe(0);
  });

  it("rejects an empty or oversized text", () => {
    expect(readingAnchorSchema.safeParse({ ...ANCHOR, exactText: "" }).success).toBe(false);
    expect(readingAnchorSchema.safeParse({ ...ANCHOR, exactText: "a".repeat(401) }).success).toBe(
      false,
    );
  });
});

describe("progressRecordSchema", () => {
  it("reads a record written before anchoring existed", () => {
    const parsed = progressRecordSchema.parse(legacyProgress());
    expect(parsed.anchor).toBeNull();
    expect(parsed.scrollRatio).toBe(0.5);
    expect(parsed.headingId).toBe("giris");
  });

  it("keeps a valid anchor", () => {
    expect(progressRecordSchema.parse(legacyProgress({ anchor: ANCHOR })).anchor).toEqual(ANCHOR);
  });

  it("drops a malformed anchor without discarding the position", () => {
    const parsed = progressRecordSchema.parse(
      legacyProgress({ anchor: { exactText: 42, blockIndex: "yedi" } }),
    );
    expect(parsed.anchor).toBeNull();
    expect(parsed.scrollRatio).toBe(0.5);
  });
});

describe("savedPlaceRecordSchema", () => {
  it("reads a saved place written before anchoring existed", () => {
    const parsed = savedPlaceRecordSchema.parse({
      articleId: "article-1",
      headingId: null,
      scrollRatio: 0.3,
      previewText: "Bir paragraf.",
      clientUpdatedAt: NOW,
      deviceId: DEVICE,
      deletedAt: null,
    });
    expect(parsed.anchor).toBeNull();
    expect(parsed.previewText).toBe("Bir paragraf.");
  });
});

describe("readerDataSchema", () => {
  it("still accepts a stored blob from before anchoring, unversioned change", () => {
    const parsed = readerDataSchema.safeParse({
      version: 2,
      workspaceId: "owner",
      deviceId: DEVICE,
      cursor: 3,
      currentArticleId: "article-1",
      progress: { "article-1": legacyProgress() },
      savedPlaces: {},
      highlights: {},
      outbox: [],
      lastSyncAt: NOW,
    });
    expect(parsed.success).toBe(true);
    expect(parsed.success && parsed.data.progress["article-1"].anchor).toBeNull();
  });

  it("reads a blob stored before progress resets existed as never reset", () => {
    const parsed = readerDataSchema.parse({
      version: 2,
      workspaceId: "owner",
      deviceId: DEVICE,
      cursor: 3,
      progress: { "article-1": legacyProgress() },
    });
    expect(parsed.resetVersion).toBe(0);
    expect(parsed.progress["article-1"].scrollRatio).toBe(0.5);
  });
});

describe("sync contract and progress resets", () => {
  it("treats a request from a client that predates resets as never reset", () => {
    expect(syncRequestSchema.parse({ cursor: 5, operations: [] }).resetVersion).toBe(0);
  });

  it("parses a response from a server that predates resets", () => {
    const parsed = syncResponseSchema.parse({
      cursor: 5,
      acknowledged: [],
      errors: [],
      changes: { progress: [], savedPlaces: [], highlights: [] },
      serverTime: NOW,
    });
    expect(parsed.resetVersion).toBe(0);
  });

  it("rejects a negative or fractional reset version", () => {
    expect(syncRequestSchema.safeParse({ resetVersion: -1 }).success).toBe(false);
    expect(syncRequestSchema.safeParse({ resetVersion: 1.5 }).success).toBe(false);
  });
});

describe("syncMutationSchema", () => {
  it("carries the anchor over the wire", () => {
    const parsed = syncMutationSchema.safeParse({
      operationId: "22222222-2222-4222-8222-222222222222",
      entityType: "progress",
      entityId: "article-1",
      operationType: "upsert",
      deviceId: DEVICE,
      clientUpdatedAt: NOW,
      payload: legacyProgress({ anchor: ANCHOR }),
    });
    expect(parsed.success).toBe(true);
    expect(
      parsed.success && parsed.data.entityType === "progress" && parsed.data.payload.anchor,
    ).toEqual(ANCHOR);
  });
});

describe("a teaching-summary record in a tab that predates it", () => {
  it("is carried through unchanged, with the reader's marks and unsent writes", () => {
    // The stored shape did not change: the summary's progress is an ordinary progress
    // record under its own id, so the schema below is the one an older build parses with.
    const at = "2026-12-23T09:00:00.000Z";
    const device = "11111111-1111-4111-8111-111111111111";
    const record = (articleId: string) => ({
      articleId,
      headingId: null,
      scrollRatio: 0.5,
      anchor: null,
      completed: false,
      lastReadAt: at,
      clientUpdatedAt: at,
      deviceId: device,
    });
    const blob = {
      ...emptyReaderData("owner", device),
      currentArticleId: "article-1",
      progress: {
        "article-1": { ...record("article-1"), changeVersion: 4 },
        "article-1~ozet": { ...record("article-1~ozet"), changeVersion: 0 },
      },
      outbox: [
        {
          operationId: "22222222-2222-4222-8222-222222222222",
          entityType: "progress" as const,
          entityId: "article-1~ozet",
          operationType: "upsert" as const,
          deviceId: device,
          clientUpdatedAt: at,
          payload: record("article-1~ozet"),
        },
      ],
    };
    const parsed = readerDataSchema.safeParse(JSON.parse(JSON.stringify(blob)));
    expect(parsed.success && parsed.data).toEqual(blob);
  });
});
