import { act, cleanup, render, waitFor } from "@testing-library/react";
import { useEffect } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { readerDataStorageKey } from "@/lib/reader/version";
import type { SyncRequest, SyncResponse } from "./sync-contract";
import { emptyReaderData, type ProgressRecord, type ReaderData } from "./schema";
import type { SeriesReset } from "./series-reset";

const hoisted = vi.hoisted(() => ({
  requests: [] as SyncRequest[],
  /** Whose reading each request said it carries. */
  owners: [] as string[],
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
  /** Answers every request with this status instead: 401 is a session that has ended. */
  refuseWith: null as number | null,
  /** Answers well, but says of no write whether it was taken. */
  settlesNothing: false,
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
  requestReaderSync: vi.fn(async (request: SyncRequest, owner: string): Promise<SyncResponse> => {
    hoisted.requests.push(structuredClone(request));
    hoisted.owners.push(owner);
    if (hoisted.refuseWith !== null)
      throw Object.assign(new Error("refused"), { status: hoisted.refuseWith });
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
      acknowledged: (hoisted.settlesNothing ? [] : request.operations)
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
  requestSeriesReset: vi.fn(async (_seriesId: string, owner: string) => {
    hoisted.owners.push(owner);
    if (hoisted.refuseWith !== null)
      throw Object.assign(new Error("refused"), { status: hoisted.refuseWith });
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

const openIn = (workspaceId: string, articleId: string) => (
  <ReaderDataProvider workspaceId={workspaceId}>
    <OpenArticle articleId={articleId} />
  </ReaderDataProvider>
);
const renderOpen = (articleId: string) => render(openIn(WORKSPACE, articleId));

afterEach(cleanup);

beforeEach(() => {
  window.localStorage.clear();
  hoisted.requests.length = 0;
  hoisted.owners.length = 0;
  hoisted.refuseWith = null;
  hoisted.serverResetVersion = 5;
  hoisted.serverSeriesResets = [];
  hoisted.resetFails = false;
  hoisted.unknownIds = [];
  hoisted.account = null;
  hoisted.release = null;
  hoisted.holdNext = false;
  hoisted.failNext = false;
  hoisted.settlesNothing = false;
  latest = null;
});

describe("ReaderDataProvider and an answer that settles nothing", () => {
  const waiting = () => latest!.data.outbox.length;

  it("keeps the write, and asks again when there is a reason to instead of at once", async () => {
    hoisted.settlesNothing = true;
    renderOpen("article-1");
    await waitFor(() => expect(hoisted.requests.some((r) => r.operations.length > 0)).toBe(true));
    const asked = hoisted.requests.length;
    await act(() => new Promise((resolve) => setTimeout(resolve, 200)));
    expect(hoisted.requests.length).toBeLessThanOrEqual(asked + 1);
    expect(waiting()).toBeGreaterThan(0);

    hoisted.settlesNothing = false;
    act(() => void document.dispatchEvent(new Event("visibilitychange")));
    await waitFor(() => expect(waiting()).toBe(0));
  });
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

  it("offers a summary the account already knew again too, once an older server has gone", async () => {
    const data = emptyReaderData(WORKSPACE, DEVICE);
    data.progress["article-1~ozet"] = record("article-1~ozet", 0.4, false);
    data.cursor = 20;
    data.lastSyncAt = AT;
    window.localStorage.setItem(readerDataStorageKey(WORKSPACE), JSON.stringify(data));
    hoisted.unknownIds = ["article-1~ozet"];
    const first = renderOpen("article-1~ozet");
    await waitFor(() => expect(latest?.data.lastSyncAt).not.toBe(AT));
    act(() => latest!.setCompleted("article-1~ozet", true));
    await waitFor(() => expect(latest?.data.outbox).toEqual([]));
    first.unmount();

    hoisted.unknownIds = [];
    hoisted.requests.length = 0;
    renderOpen("article-2");
    await waitFor(() => expect(latest?.data.outbox).toEqual([]));
    const sent = hoisted.requests
      .flatMap((request) => request.operations)
      .filter((operation) => operation.entityId === "article-1~ozet");
    expect(sent).toHaveLength(1);
    expect(sent[0].payload).toMatchObject({ completed: true });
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

  it.each([
    { name: "before the first answer", reload: false },
    { name: "in a visit that ended before any answer", reload: true },
  ])("leaves a mark the reader took back off: $name", async ({ reload }) => {
    seedOlderCopy(true);
    hoisted.account = [theirs(0.6, true)];
    hoisted.holdNext = true;
    const first = renderOpen("article-1");
    await waitFor(() => expect(hoisted.release).not.toBeNull());
    act(() => latest!.setCompleted("article-1", false));
    // Reading on after that replaces the waiting write; it is still the reader's word.
    act(() => latest!.recordPosition("article-1", null, 0.12, null));
    if (reload) {
      first.unmount();
      act(() => hoisted.release!());
      renderOpen("article-1");
    } else {
      act(() => hoisted.release!());
    }
    await settled();
    expect(inAccount()).toMatchObject({ scrollRatio: 0.12, completed: false });
    expect(latest!.data.progress["article-1"].completed).toBe(false);

    // Settled, it does not outlive its write: a later finish elsewhere counts again.
    hoisted.release = null;
    hoisted.holdNext = true;
    const later = new Date().toISOString();
    hoisted.account = [
      { ...theirs(0.9, true), clientUpdatedAt: later, lastReadAt: later, changeVersion: 500 },
    ];
    act(() => window.dispatchEvent(new Event("online")));
    await waitFor(() => expect(hoisted.release).not.toBeNull());
    act(() => latest!.recordPosition("article-1", null, 0.2, null));
    act(() => hoisted.release!());
    await settled();
    expect(inAccount()).toMatchObject({ scrollRatio: 0.2, completed: true });
  });

  it.each([
    { name: "nothing read here since", readsOn: false },
    { name: "read on here after it", readsOn: true },
  ])(
    "keeps a finish from another device later than the taking back: $name",
    async ({ readsOn }) => {
      seedOlderCopy(true);
      const clock = vi.spyOn(Date.prototype, "toISOString");
      const at = (time: string) => clock.mockReturnValue(time);
      const online = vi.spyOn(navigator, "onLine", "get").mockReturnValue(false);
      try {
        at("2026-09-03T10:00:00.000Z");
        renderOpen("article-1");
        await waitFor(() => expect(latest?.syncStatus).toBe("offline"));
        act(() => latest!.setCompleted("article-1", false));
        at("2026-09-05T10:00:00.000Z");
        if (readsOn) act(() => latest!.recordPosition("article-1", null, 0.12, null));
        const finished = "2026-09-04T10:00:00.000Z";
        hoisted.account = [{ ...theirs(1, true), clientUpdatedAt: finished, lastReadAt: finished }];
        online.mockReturnValue(true);
        act(() => window.dispatchEvent(new Event("online")));
        await settled();
        expect(latest!.data.progress["article-1"].completed).toBe(true);
        at("2026-09-06T10:00:00.000Z");
        act(() => latest!.recordPosition("article-1", null, 0.14, null));
        await settled();
        expect(inAccount()).toMatchObject({ scrollRatio: 0.14, completed: true });
      } finally {
        clock.mockRestore();
        online.mockRestore();
      }
    },
  );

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

const kept = (workspaceId = WORKSPACE) =>
  JSON.parse(
    window.localStorage.getItem(readerDataStorageKey(workspaceId)) ?? "null",
  ) as ReaderData | null;

/** What this tab hears when another one changes the stored copy. */
function elsewhere(value: string | null) {
  const key = readerDataStorageKey(WORKSPACE);
  act(() => {
    if (value === null) window.localStorage.removeItem(key);
    else window.localStorage.setItem(key, value);
    window.dispatchEvent(new StorageEvent("storage", { key, newValue: value }));
  });
}

const pause = (ms = 300) => act(() => new Promise<void>((resolve) => setTimeout(resolve, ms)));

function seedFinished() {
  const data = emptyReaderData(WORKSPACE, DEVICE);
  data.progress = {
    "article-1": record("article-1", 1, true),
    "article-2": record("article-2", 0.5, false),
  };
  data.cursor = 40;
  data.lastSyncAt = AT;
  data.resetVersion = 5;
  window.localStorage.setItem(readerDataStorageKey(WORKSPACE), JSON.stringify(data));
}

describe("ReaderDataProvider in a tab whose session is over", () => {
  it("says whose reading it sends, and keeps it with that account when refused", async () => {
    seedFinished();
    renderOpen("article-2");
    await waitFor(() => expect(latest?.data.outbox).toEqual([]));
    hoisted.refuseWith = 401;
    act(() => latest!.recordPosition("article-2", null, 0.7, null));
    await waitFor(() => expect(latest?.syncStatus).toBe("signed-out"));
    await pause();
    expect(new Set(hoisted.owners)).toEqual(new Set([WORKSPACE]));
    expect(kept()!.progress["article-2"].scrollRatio).toBe(0.7);
    expect(kept()!.outbox.map((operation) => operation.entityId)).toEqual(["article-2"]);

    // Signed in again in another tab: the change goes where it belongs.
    hoisted.refuseWith = null;
    act(() => window.dispatchEvent(new Event("online")));
    await waitFor(() => expect(latest?.data.outbox).toEqual([]));
    expect(latest?.syncStatus).toBe("idle");
  });

  it("says so as well when starting a series over is refused", async () => {
    seedFinished();
    renderOpen("article-2");
    await waitFor(() => expect(latest?.data.outbox).toEqual([]));
    hoisted.refuseWith = 401;
    await act(async () => {
      await expect(latest!.resetSeries("ai")).rejects.toThrow("refused");
    });
    expect(hoisted.owners.at(-1)).toBe(WORKSPACE);
    expect(latest?.syncStatus).toBe("signed-out");
  });

  it("gives the next account nothing of an answer meant for the last one", async () => {
    hoisted.account = [record("article-1", 0.6, true)];
    hoisted.holdNext = true;
    const page = renderOpen("article-2");
    await waitFor(() => expect(hoisted.release).not.toBeNull());
    hoisted.account = null;
    page.rerender(openIn("r:other", "article-2"));
    act(() => hoisted.release!());
    await waitFor(() => expect(latest?.data.workspaceId).toBe("r:other"));
    await waitFor(() => expect(latest?.data.outbox).toEqual([]));
    expect(Object.keys(latest!.data.progress)).toEqual(["article-2"]);
    expect(Object.keys(kept("r:other")!.progress)).toEqual(["article-2"]);
    expect(hoisted.owners.at(-1)).toBe("r:other");
  });
});

describe("ReaderDataProvider when another tab deletes the stored copy", () => {
  const settled = () => waitFor(() => expect(latest?.data.outbox).toEqual([]));

  it("lets go of it here too, and waits with nothing to write back", async () => {
    seedFinished();
    const page = renderOpen("article-2");
    await settled();
    act(() => latest!.recordPosition("article-2", null, 0.55, null));
    const inAccount = { ...record("article-3", 0.2, false), changeVersion: 90 };
    hoisted.account = [inAccount];
    elsewhere(null);
    expect(latest!.data.progress).toEqual({});
    await pause();
    // What the account holds is shown again; the copy waits for the next reading.
    expect(latest!.data.progress).toEqual({ "article-3": inAccount });
    expect(latest!.recordState).toBe("known");
    expect(kept()).toBeNull();
    page.unmount();
    expect(kept()).toBeNull();
  });

  it("brings the account's record back with the next reading, its finished mark included", async () => {
    seedFinished();
    renderOpen("article-1");
    await settled();
    hoisted.account = [
      { ...record("article-1", 1, true), changeVersion: 40 },
      { ...record("article-2", 0.5, false), changeVersion: 41 },
    ];
    elsewhere(null);
    act(() => latest!.recordPosition("article-1", null, 0.3, null));
    await waitFor(() => expect(kept()?.progress["article-2"]).toBeDefined());
    await settled();
    expect(kept()!.progress["article-1"]).toMatchObject({ scrollRatio: 0.3, completed: true });
    expect(kept()!.currentArticleId).toBe("article-1");
    expect(hoisted.account.find((row) => row.articleId === "article-1")).toMatchObject({
      completed: true,
    });
    // The place it finds in the account is its own, not another device's.
    expect(latest!.placeElsewhere).toBeNull();
  });

  it("does not take an answer to a question from before the deletion", async () => {
    seedFinished();
    renderOpen("article-1");
    await settled();
    hoisted.account = [
      { ...record("article-1", 1, true), changeVersion: 40 },
      { ...record("article-2", 0.5, false), changeVersion: 41 },
    ];
    hoisted.release = null;
    hoisted.holdNext = true;
    act(() => window.dispatchEvent(new Event("online")));
    await waitFor(() => expect(hoisted.release).not.toBeNull());
    elsewhere(null);
    act(() => hoisted.release!());
    await pause();
    expect(kept()).toBeNull();
    act(() => latest!.recordPosition("article-1", null, 0.3, null));
    await waitFor(() => expect(kept()?.progress["article-2"]).toBeDefined());
  });

  it("does not make the record of a deleted account again", async () => {
    seedFinished();
    const page = renderOpen("article-2");
    await settled();
    hoisted.refuseWith = 401;
    elsewhere(null);
    await waitFor(() => expect(latest?.syncStatus).toBe("signed-out"));
    act(() => latest!.recordPosition("article-2", null, 0.7, null));
    act(() => latest!.setCompleted("article-2", true));
    await pause();
    expect(kept()).toBeNull();
    // Nor when the connection drops after that answer.
    hoisted.refuseWith = 500;
    act(() => latest!.recordPosition("article-2", null, 0.8, null));
    await pause();
    page.unmount();
    expect(kept()).toBeNull();
  });

  it("keeps what is read next when the account cannot be asked", async () => {
    seedFinished();
    renderOpen("article-2");
    await settled();
    hoisted.refuseWith = 503;
    elsewhere(null);
    act(() => latest!.recordPosition("article-2", null, 0.7, null));
    await waitFor(() => expect(kept()?.progress["article-2"].scrollRatio).toBe(0.7));
    expect(Object.keys(kept()!.progress)).toEqual(["article-2"]);
  });

  it("takes the copy back when it is put back", async () => {
    seedFinished();
    renderOpen("article-2");
    await settled();
    const before = JSON.stringify(kept());
    elsewhere(null);
    elsewhere(before);
    expect(latest!.entryOf("article-1").completed).toBe(true);
    act(() => latest!.recordPosition("article-2", null, 0.7, null));
    await waitFor(() => expect(kept()!.progress["article-2"].scrollRatio).toBe(0.7));
    expect(kept()!.progress["article-1"].completed).toBe(true);
  });
});
