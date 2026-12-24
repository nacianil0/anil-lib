import { act, cleanup, render, waitFor } from "@testing-library/react";
import { useEffect } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { readerDataStorageKey } from "@/lib/reader/version";
import type { SyncRequest, SyncResponse } from "./sync-contract";
import { emptyReaderData, type ProgressRecord } from "./schema";
import type { SeriesReset } from "./series-reset";

const hoisted = vi.hoisted(() => ({
  requests: [] as SyncRequest[],
  serverResetVersion: 5,
  serverSeriesResets: [] as SeriesReset[],
  resetFails: false,
  /** What the account holds from its other devices, sent with the first answer. */
  serverProgress: [] as ProgressRecord[],
  /** How many requests go unanswered before the server is back. */
  failures: 0,
  /** Ids an older server does not know: it settles the write with an error. */
  unknownIds: [] as string[],
}));

vi.mock("./sync-client", () => ({
  requestReaderSync: vi.fn(async (request: SyncRequest): Promise<SyncResponse> => {
    hoisted.requests.push(structuredClone(request));
    if (hoisted.failures > 0) {
      hoisted.failures -= 1;
      throw Object.assign(new Error("down"), { status: 500 });
    }
    return {
      cursor: 60 + hoisted.requests.length,
      resetVersion: hoisted.serverResetVersion,
      seriesResets: hoisted.serverSeriesResets,
      acknowledged: request.operations
        .filter((operation) => !hoisted.unknownIds.includes(operation.entityId))
        .map((operation) => operation.operationId),
      errors: request.operations
        .filter((operation) => hoisted.unknownIds.includes(operation.entityId))
        .map((operation) => ({
          operationId: operation.operationId,
          code: "unknown_article" as const,
        })),
      changes: {
        progress: request.cursor === 0 ? hoisted.serverProgress : [],
        savedPlaces: [],
        highlights: [],
      },
      serverTime: new Date().toISOString(),
    };
  }),
  requestSeriesReset: vi.fn(async () => {
    if (hoisted.resetFails) throw new Error("offline");
    const reset: SeriesReset = { seriesId: "ai", resetVersion: 70, articleIds: ["article-1"] };
    hoisted.serverSeriesResets = [reset];
    return { reset, progress: 1 };
  }),
}));

const { ReaderDataProvider, useReaderData } = await import("./use-reader-data");
type Context = ReturnType<typeof useReaderData>;

const WORKSPACE = "owner";
const DEVICE = "11111111-1111-4111-8111-111111111111";
const AT = "2026-09-01T10:00:00.000Z";

function record(articleId: string, scrollRatio: number, completed: boolean) {
  return {
    articleId,
    headingId: null,
    scrollRatio,
    anchor: null,
    completed,
    lastReadAt: AT,
    clientUpdatedAt: AT,
    deviceId: DEVICE,
    changeVersion: 20,
  };
}

let latest: Context | null = null;

function OpenArticle({ articleId }: { articleId: string }) {
  const context = useReaderData();
  latest = context;
  const { ready, setCurrentArticle } = context;
  useEffect(() => {
    if (ready) setCurrentArticle(articleId);
  }, [ready, articleId, setCurrentArticle]);
  return null;
}

function renderOpen(articleId: string, asksFirst?: boolean) {
  return render(
    <ReaderDataProvider workspaceId={WORKSPACE} asksFirst={asksFirst}>
      <OpenArticle articleId={articleId} />
    </ReaderDataProvider>,
  );
}

afterEach(cleanup);

beforeEach(() => {
  window.localStorage.clear();
  hoisted.requests.length = 0;
  hoisted.serverResetVersion = 5;
  hoisted.serverSeriesResets = [];
  hoisted.resetFails = false;
  hoisted.serverProgress = [];
  hoisted.failures = 0;
  hoisted.unknownIds = [];
  latest = null;
});

describe("ReaderDataProvider per-series reset", () => {
  function seed() {
    const data = emptyReaderData(WORKSPACE, DEVICE);
    data.progress = {
      "article-1": record("article-1", 1, true),
      "boun-1": record("boun-1", 0.4, false),
    };
    data.lastSyncAt = AT;
    data.savedPlaces["article-1"] = {
      articleId: "article-1",
      scrollRatio: 0.8,
      headingId: null,
      anchor: null,
      previewText: "saved",
      clientUpdatedAt: AT,
      deviceId: DEVICE,
      changeVersion: 0,
      deletedAt: null,
    };
    window.localStorage.setItem(readerDataStorageKey(WORKSPACE), JSON.stringify(data));
    hoisted.serverResetVersion = 0;
  }

  it("applies a successful series reset immediately without touching the open other series", async () => {
    seed();
    renderOpen("boun-1");
    await waitFor(() => expect(latest?.data.lastSyncAt).not.toBe(AT));
    await act(async () => latest!.resetSeries("ai"));
    expect(latest!.data.progress["article-1"]).toBeUndefined();
    expect(latest!.data.progress["boun-1"].scrollRatio).toBe(0.4);
    expect(latest!.savedPlaceOf("article-1")).not.toBeNull();
    expect(latest!.resetVersionOf("article-1")).toBe(70);
    expect(latest!.resetVersionOf("boun-1")).toBe(0);
    expect(latest!.data.currentArticleId).toBe("boun-1");
    const persisted = JSON.parse(window.localStorage.getItem(readerDataStorageKey(WORKSPACE))!);
    expect(persisted.progress["article-1"]).toBeUndefined();
  });

  it("preserves progress when the reset request fails", async () => {
    seed();
    hoisted.resetFails = true;
    renderOpen("boun-1");
    await waitFor(() => expect(latest?.data.lastSyncAt).not.toBe(AT));
    const before = structuredClone(latest!.data);
    await act(async () => {
      await expect(latest!.resetSeries("ai")).rejects.toThrow("offline");
    });
    expect(latest!.data).toEqual(before);
  });

  it("keeps a confirmed reset when a sibling tab writes an older storage snapshot", async () => {
    seed();
    renderOpen("boun-1");
    await waitFor(() => expect(latest?.data.lastSyncAt).not.toBe(AT));
    const old = JSON.stringify(latest!.data);
    await act(async () => latest!.resetSeries("ai"));
    act(() => {
      window.localStorage.setItem(readerDataStorageKey(WORKSPACE), old);
      window.dispatchEvent(
        new StorageEvent("storage", {
          key: readerDataStorageKey(WORKSPACE),
          newValue: old,
        }),
      );
    });
    expect(latest!.resetVersionOf("article-1")).toBe(70);
    expect(latest!.data.progress["article-1"]).toBeUndefined();
    expect(latest!.data.progress["boun-1"]).toBeDefined();
    const persisted = JSON.parse(window.localStorage.getItem(readerDataStorageKey(WORKSPACE))!);
    expect(persisted.seriesResets[0].resetVersion).toBe(70);
  });

  it("learns a remote scoped reset and records an open reset article afresh", async () => {
    seed();
    hoisted.serverSeriesResets = [{ seriesId: "ai", resetVersion: 70, articleIds: ["article-1"] }];
    renderOpen("article-1");
    await waitFor(() => expect(latest?.resetVersionOf("article-1")).toBe(70));
    await waitFor(() => expect(latest?.data.outbox).toEqual([]));
    expect(latest!.data.progress["article-1"]).toMatchObject({ completed: false, scrollRatio: 0 });
    expect(latest!.data.progress["boun-1"].scrollRatio).toBe(0.4);
    expect(hoisted.requests.some((request) => request.seriesResetVersions?.ai === 70)).toBe(true);
  });
});

describe("ReaderDataProvider and a server-side progress reset", () => {
  it("clears a device that read before the reset, and records the open article afresh", async () => {
    window.localStorage.setItem(
      readerDataStorageKey(WORKSPACE),
      JSON.stringify({
        version: 2,
        workspaceId: WORKSPACE,
        deviceId: DEVICE,
        cursor: 40,
        resetVersion: 0,
        currentArticleId: "article-2",
        progress: {
          "article-1": record("article-1", 1, true),
          "article-2": record("article-2", 0.5, false),
        },
        savedPlaces: {},
        highlights: {},
        outbox: [],
        lastSyncAt: AT,
      }),
    );

    renderOpen("article-1");

    await waitFor(() => expect(latest?.resetVersion).toBe(5));
    await waitFor(() => expect(latest?.data.outbox).toEqual([]));

    // The first request still speaks for the old state; it is not a fresh device.
    expect(hoisted.requests[0].resetVersion).toBe(0);
    const data = latest!.data;
    expect(Object.keys(data.progress)).toEqual(["article-1"]);
    expect(data.progress["article-1"]).toMatchObject({ completed: false, scrollRatio: 0 });
    expect(data.currentArticleId).toBe("article-1");
    // The visit is sent again, now under the new reset, so the server keeps it.
    const resent = hoisted.requests.find((request) => request.resetVersion === 5);
    expect(resent?.operations.map((operation) => operation.entityId)).toContain("article-1");
  });

  it("lets a new browser adopt the reset without losing what it has read since", async () => {
    renderOpen("article-3");

    await waitFor(() => expect(latest?.resetVersion).toBe(5));

    expect(hoisted.requests[0].resetVersion).toBeNull();
    // It asks first; what it has read goes out once it knows what the account holds.
    expect(hoisted.requests[0].operations).toEqual([]);
    await waitFor(() => expect(latest?.data.outbox).toEqual([]));
    expect(
      hoisted.requests[1].operations.map((operation) => [operation.entityId, operation.entityType]),
    ).toEqual([["article-3", "progress"]]);
    expect(hoisted.requests[1].resetVersion).toBe(5);
    expect(latest!.data.progress["article-3"]).toBeDefined();
    expect(latest!.data.currentArticleId).toBe("article-3");
    // Later requests carry the adopted version.
    await waitFor(() => expect(latest?.data.lastSyncAt).not.toBeNull());
  });

  it("changes nothing for an account that was never reset", async () => {
    hoisted.serverResetVersion = 0;
    window.localStorage.setItem(
      readerDataStorageKey(WORKSPACE),
      JSON.stringify({
        version: 2,
        workspaceId: WORKSPACE,
        deviceId: DEVICE,
        cursor: 40,
        progress: { "article-2": record("article-2", 0.5, false) },
        lastSyncAt: AT,
      }),
    );

    renderOpen("article-1");

    await waitFor(() => expect(hoisted.requests.length).toBeGreaterThan(0));
    await waitFor(() => expect(latest?.data.outbox).toEqual([]));
    expect(latest!.data.progress["article-2"]).toMatchObject({ scrollRatio: 0.5 });
    expect(latest!.resetVersion).toBe(0);
  });
});

describe("an account's first visit on a device", () => {
  const sentRatios = () =>
    hoisted.requests.flatMap((request) =>
      request.operations.flatMap((operation) =>
        operation.entityType === "progress" ? [operation.payload.scrollRatio] : [],
      ),
    );

  beforeEach(() => {
    hoisted.serverResetVersion = 0;
    hoisted.serverProgress = [record("article-1", 0.4, false)];
  });

  it("does not write the top of a chapter over the place the account holds", async () => {
    renderOpen("article-1");
    await waitFor(() => expect(latest?.recordState).toBe("known"));
    await waitFor(() => expect(latest?.data.outbox).toEqual([]));
    expect(latest!.entryOf("article-1").scrollRatio).toBe(0.4);
    expect(sentRatios()).not.toContain(0);
  });

  it("nor when the first answer failed and the reader went on meanwhile", async () => {
    hoisted.failures = 1;
    renderOpen("article-1");
    await waitFor(() => expect(latest?.recordState).toBe("missing"));
    act(() => latest!.recordPosition("article-1", null, 0.05, null));
    await waitFor(() => expect(latest?.recordState).toBe("known"));
    await waitFor(() => expect(latest?.data.outbox).toEqual([]));
    expect(latest!.entryOf("article-1").scrollRatio).toBe(0.4);
    expect(sentRatios()).toEqual([]);
  });

  it("keeps what was read further here, and what was finished on either side", async () => {
    hoisted.failures = 1;
    hoisted.serverProgress = [record("article-1", 0.4, true), record("article-2", 0.7, false)];
    renderOpen("article-1");
    await waitFor(() => expect(latest?.recordState).toBe("missing"));
    act(() => {
      latest!.recordPosition("article-1", null, 0.6, null);
      latest!.setCompleted("article-2", true);
    });
    await waitFor(() => expect(latest?.recordState).toBe("known"));
    await waitFor(() => expect(latest?.data.outbox).toEqual([]));
    expect(latest!.entryOf("article-1")).toMatchObject({ scrollRatio: 0.6, completed: true });
    expect(latest!.entryOf("article-2")).toMatchObject({ scrollRatio: 0.7, completed: true });
    expect(sentRatios().sort()).toEqual([0.6, 0.7]);
  });

  it("leaves the archive's reader recording from the moment it opens", async () => {
    renderOpen("article-1", false);
    await waitFor(() => expect(hoisted.requests).not.toHaveLength(0));
    expect(hoisted.requests[0].operations.map((operation) => operation.entityId)).toEqual([
      "article-1",
    ]);
  });
});

describe("ReaderDataProvider and the teaching summary", () => {
  beforeEach(() => {
    hoisted.serverResetVersion = 0;
  });

  it("does not finish a summary that merely fits the screen, as the ratio does a full text", async () => {
    renderOpen("article-1~ozet");
    await waitFor(() => expect(latest?.ready).toBe(true));
    act(() => {
      latest!.recordPosition("article-1~ozet", null, 1, null);
      latest!.recordPosition("article-1", null, 1, null);
    });
    expect(latest!.entryOf("article-1~ozet").completed).toBe(false);
    expect(latest!.entryOf("article-1").completed).toBe(true);
    act(() => latest!.setCompleted("article-1~ozet", true));
    expect(latest!.entryOf("article-1~ozet").completed).toBe(true);
  });

  it("opens the summary without moving the full text's place, and names the article as current", async () => {
    const data = emptyReaderData(WORKSPACE, DEVICE);
    data.progress["article-1"] = record("article-1", 0.4, false);
    data.lastSyncAt = AT;
    window.localStorage.setItem(readerDataStorageKey(WORKSPACE), JSON.stringify(data));
    renderOpen("article-1~ozet");
    await waitFor(() => expect(latest?.data.progress["article-1~ozet"]).toBeDefined());
    act(() => latest!.recordPosition("article-1~ozet", null, 0.9, null));
    expect(latest!.data.progress["article-1"]).toEqual(record("article-1", 0.4, false));
    expect(latest!.statusOf("article-1")).toBe("in-progress");
    expect(latest!.data.currentArticleId).toBe("article-1");
  });

  it("keeps the record when an older server refuses it, and offers it again on the next load", async () => {
    hoisted.unknownIds = ["article-1~ozet"];
    const first = renderOpen("article-1~ozet");
    await waitFor(() => expect(latest?.data.progress["article-1~ozet"]).toBeDefined());
    act(() => latest!.setCompleted("article-1~ozet", true));
    await waitFor(() => expect(latest?.data.outbox).toEqual([]));
    expect(latest!.entryOf("article-1~ozet").completed).toBe(true);
    first.unmount();

    hoisted.unknownIds = [];
    hoisted.requests.length = 0;
    renderOpen("article-2");
    await waitFor(() =>
      expect(
        hoisted.requests.flatMap((request) => request.operations.map((item) => item.entityId)),
      ).toContain("article-1~ozet"),
    );
    const sent = hoisted.requests
      .flatMap((request) => request.operations)
      .find((operation) => operation.entityId === "article-1~ozet");
    expect(sent?.payload).toMatchObject({ completed: true });
  });

  it("records an open summary afresh when its series was reset elsewhere", async () => {
    const data = emptyReaderData(WORKSPACE, DEVICE);
    data.progress["article-1~ozet"] = record("article-1~ozet", 1, true);
    data.lastSyncAt = AT;
    window.localStorage.setItem(readerDataStorageKey(WORKSPACE), JSON.stringify(data));
    hoisted.serverSeriesResets = [{ seriesId: "ai", resetVersion: 70, articleIds: ["article-1"] }];
    renderOpen("article-1~ozet");
    await waitFor(() => expect(latest?.resetVersionOf("article-1~ozet")).toBe(70));
    await waitFor(() => expect(latest?.data.outbox).toEqual([]));
    expect(latest!.data.progress["article-1~ozet"]).toMatchObject({
      completed: false,
      scrollRatio: 0,
    });
    expect(latest!.data.currentArticleId).toBe("article-1");
  });
});
