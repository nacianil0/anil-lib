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
  /** Ids an older server does not know: it settles the write with an error. */
  unknownIds: [] as string[],
  /** What the account holds, when a test plays another device too; null leaves it unsaid. */
  account: null as ProgressRecord[] | null,
  /** Holds the next answer back until it is called. */
  release: null as (() => void) | null,
  holdNext: false,
  /** The next request ends in an error; the account never sees it. */
  failNext: false,
}));

/** The server's rule: a write counts unless what the account holds is later. */
function settle(account: ProgressRecord[], request: SyncRequest): ProgressRecord[] {
  let version = Math.max(100, ...account.map((row) => row.changeVersion));
  for (const { entityType, payload } of request.operations) {
    if (entityType !== "progress") continue;
    const at = account.findIndex((row) => row.articleId === payload.articleId);
    if (at >= 0 && Date.parse(payload.clientUpdatedAt) < Date.parse(account[at].clientUpdatedAt))
      continue;
    const row = { ...(payload as ProgressRecord), changeVersion: ++version };
    if (at < 0) account.push(row);
    else account[at] = row;
  }
  return account.filter((row) => row.changeVersion > request.cursor);
}

vi.mock("./sync-client", () => ({
  requestReaderSync: vi.fn(async (request: SyncRequest): Promise<SyncResponse> => {
    hoisted.requests.push(structuredClone(request));
    if (hoisted.failNext) {
      hoisted.failNext = false;
      throw Object.assign(new Error("sync failed"), { status: 500 });
    }
    const progress = hoisted.account ? structuredClone(settle(hoisted.account, request)) : [];
    if (hoisted.holdNext) {
      hoisted.holdNext = false;
      await new Promise<void>((resolve) => (hoisted.release = resolve));
    }
    return {
      cursor: hoisted.account
        ? Math.max(request.cursor, ...progress.map((row) => row.changeVersion))
        : 60 + hoisted.requests.length,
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
      changes: { progress, savedPlaces: [], highlights: [] },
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

function renderOpen(articleId: string) {
  return render(
    <ReaderDataProvider workspaceId={WORKSPACE}>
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
  hoisted.unknownIds = [];
  hoisted.account = null;
  hoisted.release = null;
  hoisted.holdNext = false;
  hoisted.failNext = false;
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
    expect(hoisted.requests[0].operations.map((operation) => operation.entityId)).toEqual([
      "article-3",
    ]);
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

describe("ReaderDataProvider on a device that is behind the account", () => {
  const OTHER = "99999999-9999-4999-8999-999999999999";
  const LATER = "2026-09-02T10:00:00.000Z";
  const theirs = (scrollRatio: number, completed = false): ProgressRecord => ({
    ...record("article-1", scrollRatio, completed),
    lastReadAt: LATER,
    clientUpdatedAt: LATER,
    deviceId: OTHER,
    changeVersion: 90,
  });
  const inAccount = () => hoisted.account!.find((row) => row.articleId === "article-1")!;
  const settled = () =>
    waitFor(() => {
      expect(latest?.data.lastSyncAt).not.toBeNull();
      expect(latest?.data.outbox).toEqual([]);
    });

  /** This device last heard from the account a day before the other one read on. */
  function seedOlderCopy(completed = false) {
    const data = emptyReaderData(WORKSPACE, DEVICE);
    data.progress = { "article-1": record("article-1", 0.1, completed) };
    data.cursor = 40;
    data.lastSyncAt = AT;
    data.resetVersion = 5;
    window.localStorage.setItem(readerDataStorageKey(WORKSPACE), JSON.stringify(data));
  }

  it("leaves the account's place alone when a new device opens the article", async () => {
    hoisted.account = [theirs(0.6, true)];
    renderOpen("article-1");
    await settled();
    expect(inAccount()).toMatchObject({ scrollRatio: 0.6, completed: true });
    expect(latest!.data.progress["article-1"]).toMatchObject({ scrollRatio: 0.6, completed: true });
  });

  it("leaves it alone when a device with an older copy opens the article", async () => {
    seedOlderCopy();
    hoisted.account = [theirs(0.6, true)];
    renderOpen("article-1");
    await settled();
    expect(inAccount()).toMatchObject({ scrollRatio: 0.6, completed: true });
    expect(latest!.data.progress["article-1"]).toMatchObject({ scrollRatio: 0.6, completed: true });
  });

  it("still records an opening the account has not heard of, dated when it happened", async () => {
    hoisted.account = [];
    const before = new Date().toISOString();
    renderOpen("article-1");
    await settled();
    expect(inAccount()).toMatchObject({ scrollRatio: 0, completed: false });
    expect(inAccount().lastReadAt >= before).toBe(true);
  });

  it("dates the article by the reading that follows, not by the other device's", async () => {
    hoisted.account = [theirs(0.6)];
    const before = new Date().toISOString();
    renderOpen("article-1");
    await settled();
    act(() => latest!.recordPosition("article-1", null, 0.7, null));
    await settled();
    expect(inAccount()).toMatchObject({ scrollRatio: 0.7, deviceId: latest!.data.deviceId });
    expect(inAccount().lastReadAt >= before).toBe(true);
  });

  it("keeps the finished mark when the reader moves before the first answer", async () => {
    hoisted.account = [theirs(0.6, true)];
    hoisted.holdNext = true;
    renderOpen("article-1");
    await waitFor(() => expect(hoisted.release).not.toBeNull());
    act(() => latest!.recordPosition("article-1", null, 0.05, null));
    act(() => hoisted.release!());
    await settled();
    expect(inAccount()).toMatchObject({ scrollRatio: 0.05, completed: true });
    expect(latest!.data.progress["article-1"].completed).toBe(true);
    expect(latest!.placeElsewhere).toMatchObject({ articleId: "article-1", scrollRatio: 0.6 });
  });

  it("does not write over a place it has not heard of when the first answer never came", async () => {
    hoisted.account = [theirs(0.6, true)];
    hoisted.failNext = true;
    renderOpen("article-1");
    await waitFor(() => expect(latest?.syncStatus).toBe("error"));
    act(() => latest!.recordPosition("article-1", null, 0.05, null));
    await settled();
    // Heard of first, then written over: the reader has been told what the other device left.
    expect(latest!.placeElsewhere).toMatchObject({ articleId: "article-1", scrollRatio: 0.6 });
    expect(inAccount()).toMatchObject({ scrollRatio: 0.05, completed: true });
  });

  it("lets a finished mark be taken back while the mark itself is still on its way", async () => {
    seedOlderCopy();
    hoisted.account = [{ ...record("article-1", 0.1, false), changeVersion: 40 }];
    renderOpen("article-1");
    await settled();
    hoisted.release = null;
    hoisted.holdNext = true;
    act(() => latest!.setCompleted("article-1", true));
    await waitFor(() => expect(hoisted.release).not.toBeNull());
    act(() => latest!.setCompleted("article-1", false));
    act(() => hoisted.release!());
    await settled();
    expect(inAccount().completed).toBe(false);
    expect(latest!.data.progress["article-1"].completed).toBe(false);
    expect(latest!.placeElsewhere).toBeNull();
  });
});
