"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { ReadingStatus } from "@/lib/content/types";
import { COMPLETION_THRESHOLD, readerDataStorageKey, STARTED_RATIO } from "@/lib/reader/version";
import { clamp } from "@/lib/utils";
import type { ArticleProgress, ReaderProgress } from "@/lib/progress/schema";
import { applySeriesReset, mergeStoredReaderData, mergeSyncResponse } from "./merge";
import { articleIdOf, isOzetUnit } from "./reading-unit";
import { resetVersionForArticle, type SeriesId } from "./series-reset";
import {
  emptyReaderData,
  type HighlightRecord,
  type ProgressRecord,
  type ReaderData,
  type ReadingAnchor,
  type SavedPlaceRecord,
  type TextAnchor,
} from "./schema";
import {
  finishLegacyMigration,
  isReaderDataStorageAvailable,
  parseReaderData,
  readReaderData,
  writeReaderData,
} from "./storage";
import { requestReaderSync, requestSeriesReset } from "./sync-client";
import { isLocalTrackingEnabled } from "./local-tracking";

const SAVE_THROTTLE_MS = 250;
const PLACEHOLDER_DEVICE_ID = "00000000-0000-4000-8000-000000000000";

/**
 * `account`: the signed-in reader's state, synced through `/api/reader-sync`.
 * `local`: a visitor without an account. The same reader, but the state stays in this
 * browser — no request ever leaves for the server, and nothing is queued for one.
 */
export type ReaderDataMode = "account" | "local";

export type SyncStatus =
  | "idle"
  | "syncing"
  | "pending"
  | "offline"
  | "error"
  | "unavailable"
  /** The session has ended; trying again without signing in cannot help. */
  | "signed-out"
  /** Local mode: nothing to sync, by design. */
  | "local";

/**
 * When a position near the end of a full text also marks it read. "end": whenever the
 * reader is there. "arrival": when they get there from above, so a mark they took back
 * stays off. "none": they were taken there and have not read the way.
 */
export type CompletionRule = "end" | "arrival" | "none";

/**
 * Progress is kept per reading unit: the article's id is its full text, and its teaching
 * summary has an id of its own (`reading-unit.ts`). Every progress call below takes a unit.
 * Saved places and highlights belong to the full text only.
 */
export type ReaderDataContextValue = {
  ready: boolean;
  storageAvailable: boolean;
  mode: ReaderDataMode;
  /** Local mode only: whether the visitor lets this browser keep their reading. */
  keepsLocalReading: boolean;
  data: ReaderData;
  progress: ReaderProgress;
  syncStatus: SyncStatus;
  /**
   * What is known of the account's reading on a device that has never synced it. "pending":
   * nothing yet, the first answer is on its way. "missing": that answer failed. An empty
   * record shown in either case would read as lost progress.
   */
  recordState: "known" | "pending" | "missing";
  /** The account's latest progress reset this device has applied; rises when one lands. */
  resetVersion: number;
  resetVersionOf: (articleId: string) => number;
  /**
   * Starts a series over. An account asks the server, which knows the series' articles;
   * local mode resets them here, so it needs `articleIds`.
   */
  resetSeries: (seriesId: SeriesId, articleIds?: string[]) => Promise<void>;
  /** Where another device left the open article, once the account has said so on this visit. */
  placeElsewhere: ProgressRecord | null;
  entryOf: (articleId: string) => ArticleProgress;
  /** The stored record, including the resolvable reading anchor the shell restores. */
  progressOf: (articleId: string) => ProgressRecord | null;
  statusOf: (articleId: string) => ReadingStatus;
  completedCount: (articleIds: string[]) => number;
  setCurrentArticle: (articleId: string) => void;
  recordPosition: (
    articleId: string,
    headingId: string | null,
    ratio: number,
    anchor: ReadingAnchor | null,
    completion?: CompletionRule,
  ) => void;
  setCompleted: (articleId: string, completed: boolean) => void;
  toggleCompleted: (articleId: string) => void;
  resetPosition: (articleId: string) => void;
  savedPlaceOf: (articleId: string) => SavedPlaceRecord | null;
  savePlace: (
    articleId: string,
    headingId: string | null,
    ratio: number,
    previewText: string,
    anchor: ReadingAnchor | null,
  ) => void;
  removeSavedPlace: (articleId: string) => void;
  highlightsFor: (articleId: string) => HighlightRecord[];
  addHighlight: (articleId: string, anchor: TextAnchor) => string;
  removeHighlight: (highlightId: string) => void;
  syncNow: () => Promise<void>;
};

const ReaderDataContext = createContext<ReaderDataContextValue | null>(null);

function defaultEntry(): ArticleProgress {
  return { headingId: null, scrollRatio: 0, completed: false, lastReadAt: "" };
}

function progressPayload(record: ProgressRecord) {
  const { changeVersion: _changeVersion, ...payload } = record;
  return payload;
}

function savedPlacePayload(record: SavedPlaceRecord) {
  const { changeVersion: _changeVersion, ...payload } = record;
  return payload;
}

function highlightPayload(record: HighlightRecord) {
  const { changeVersion: _changeVersion, ...payload } = record;
  return payload;
}

function withoutPendingEntity(
  outbox: ReaderData["outbox"],
  entityType: ReaderData["outbox"][number]["entityType"],
  entityId: string,
) {
  return outbox.filter(
    (operation) => operation.entityType !== entityType || operation.entityId !== entityId,
  );
}

/**
 * The record for opening an article now: its stored position kept, the visit renewed. The
 * place in it is only what this device knew, so it is dated a moment after that knowledge
 * and not now: a reading on another device that has not arrived here yet stays the later one.
 */
function openedRecord(data: ReaderData, articleId: string, now: string): ProgressRecord {
  const previous = data.progress[articleId];
  return {
    articleId,
    headingId: previous?.headingId ?? null,
    scrollRatio: previous?.scrollRatio ?? 0,
    anchor: previous?.anchor ?? null,
    completed: previous?.completed ?? false,
    lastReadAt: now,
    clientUpdatedAt: new Date(
      previous ? Date.parse(previous.clientUpdatedAt) + 1 : 0,
    ).toISOString(),
    deviceId: data.deviceId,
    changeVersion: previous?.changeVersion ?? 0,
  };
}

/** Stores a progress record and queues it for sync, replacing any pending write for it. */
function withProgressWrite(
  data: ReaderData,
  record: ProgressRecord,
  currentArticleId?: string,
): ReaderData {
  return {
    ...data,
    currentArticleId: currentArticleId ?? data.currentArticleId,
    progress: { ...data.progress, [record.articleId]: record },
    outbox: [
      ...withoutPendingEntity(data.outbox, "progress", record.articleId),
      {
        operationId: crypto.randomUUID(),
        entityType: "progress",
        entityId: record.articleId,
        operationType: "upsert",
        deviceId: data.deviceId,
        clientUpdatedAt: record.clientUpdatedAt,
        payload: progressPayload(record),
      },
    ],
  };
}

/**
 * Summary records the server has never taken, queued again. A server from before the summaries
 * answers their writes with an error, which settles the write but not the record: it stays
 * here, and once the server knows it, this is what delivers it.
 */
function withUndeliveredOzetWrites(data: ReaderData): ReaderData {
  const pending = new Set(data.outbox.map((operation) => operation.entityId));
  return Object.values(data.progress)
    .filter(
      (record) =>
        isOzetUnit(record.articleId) &&
        record.changeVersion === 0 &&
        !pending.has(record.articleId),
    )
    .reduce((next, record) => withProgressWrite(next, record), data);
}

/**
 * A blob that has never synced and holds no progress has nothing a server-side reset
 * could void, so its first sync adopts the account's reset instead of being treated
 * as behind it — otherwise a new browser would lose the reading it did before its
 * first sync answered.
 */
function holdsNoPriorProgress(data: ReaderData): boolean {
  return data.lastSyncAt === null && data.cursor === 0 && Object.keys(data.progress).length === 0;
}

const SYNC_FAILURES: ReadonlySet<SyncStatus> = new Set([
  "offline",
  "error",
  "unavailable",
  "signed-out",
]);

/**
 * `workspaceId` comes from the server-resolved session. It scopes the storage key,
 * the in-memory blob and the outbox, so signing in as a different account in the
 * same browser starts from an empty, isolated state.
 */
export function ReaderDataProvider({
  children,
  workspaceId,
  mode = "account",
}: {
  children: ReactNode;
  workspaceId: string;
  mode?: ReaderDataMode;
}) {
  const localOnly = mode === "local";
  const [data, setData] = useState<ReaderData>(() =>
    emptyReaderData(workspaceId, PLACEHOLDER_DEVICE_ID),
  );
  const [ready, setReady] = useState(false);
  const [storageAvailable, setStorageAvailable] = useState(true);
  const [syncStatus, setSyncStatus] = useState<SyncStatus>(localOnly ? "local" : "idle");
  // Local mode with the visitor's "keep my reading" switch off: everything stays in memory.
  const [keepsLocalReading, setKeepsLocalReading] = useState(true);
  const storeRef = useRef(true);
  const dataRef = useRef(data);
  dataRef.current = data;
  const syncInFlightRef = useRef(false);
  // A sync can settle after the provider is gone (navigation, or a test tearing the
  // environment down); state must not be written at that point.
  const mountedRef = useRef(true);
  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastWriteRef = useRef(0);
  // Decided once per load; see `holdsNoPriorProgress`. Cleared by the first sync.
  const freshRef = useRef(false);
  // The article open on this page, so a reset learned mid-visit can record it again.
  const openArticleRef = useRef<string | null>(null);
  // When it was opened, and whether the account has answered since; see `syncNow`.
  const openedAtRef = useRef("");
  const answeredRef = useRef(false);
  const [placeElsewhere, setPlaceElsewhere] = useState<ProgressRecord | null>(null);

  /** The one way to the durable copy, so local mode's switch holds everywhere. */
  const store = useCallback((next: ReaderData) => {
    if (storeRef.current) writeReaderData(next);
  }, []);

  const persist = useCallback(
    (incoming: ReaderData, immediate = true) => {
      // Local mode never syncs, so a queued mutation would only ever grow.
      const next = localOnly && incoming.outbox.length > 0 ? { ...incoming, outbox: [] } : incoming;
      dataRef.current = next;
      setData(next);
      if (immediate) {
        if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
        saveTimerRef.current = null;
        lastWriteRef.current = Date.now();
        store(next);
        return;
      }
      const delay = Math.max(0, SAVE_THROTTLE_MS - (Date.now() - lastWriteRef.current));
      if (delay === 0) {
        lastWriteRef.current = Date.now();
        store(next);
      } else if (!saveTimerRef.current) {
        saveTimerRef.current = setTimeout(() => {
          saveTimerRef.current = null;
          lastWriteRef.current = Date.now();
          store(dataRef.current);
        }, delay);
      }
    },
    [localOnly, store],
  );

  const syncNow = useCallback(async () => {
    if (localOnly) return;
    if (!ready || syncInFlightRef.current || !mountedRef.current) return;
    if (typeof navigator !== "undefined" && !navigator.onLine) {
      setSyncStatus("offline");
      return;
    }
    syncInFlightRef.current = true;
    setSyncStatus("syncing");
    try {
      const snapshot = dataRef.current;
      const adoptReset = freshRef.current;
      // How far the reader has come in the open article waits for the account's first answer:
      // another device may have read on in it, and this later write would replace that place
      // before anyone here had heard of it. The opening itself is dated by what this device
      // knew (`openedRecord`), so it can go.
      const operations = answeredRef.current
        ? snapshot.outbox
        : snapshot.outbox.filter(
            (operation) =>
              operation.entityType !== "progress" ||
              operation.entityId !== openArticleRef.current ||
              operation.clientUpdatedAt < openedAtRef.current,
          );
      const response = await requestReaderSync({
        cursor: snapshot.cursor,
        resetVersion: adoptReset ? null : snapshot.resetVersion,
        seriesResetVersions: Object.fromEntries(
          snapshot.seriesResets.map((reset) => [reset.seriesId, reset.resetVersion]),
        ),
        operations: operations.slice(0, 100),
      });
      if (!mountedRef.current) return;
      const before = dataRef.current;
      let merged = mergeSyncResponse(before, response, { adoptReset });
      freshRef.current = false;
      answeredRef.current = true;
      // The account was reset while an article is open here: the merge dropped this
      // visit along with everything else, so record it again, from nothing.
      const openArticleId = openArticleRef.current;
      if (
        !adoptReset &&
        openArticleId &&
        resetVersionForArticle(merged, openArticleId) >
          resetVersionForArticle(before, openArticleId)
      ) {
        merged = withProgressWrite(
          merged,
          openedRecord(merged, openArticleId, new Date().toISOString()),
          articleIdOf(openArticleId),
        );
      }
      const elsewhere = response.changes.progress.find(
        (record) => record.articleId === openArticleId && record.deviceId !== merged.deviceId,
      );
      if (elsewhere) setPlaceElsewhere(elsewhere);
      persist(merged);
      finishLegacyMigration(workspaceId);
      setSyncStatus(merged.outbox.length > 0 ? "pending" : "idle");
      if (merged.outbox.length > 0) setTimeout(() => void syncNow(), 0);
    } catch (error) {
      if (!mountedRef.current) return;
      const status = (error as { status?: number }).status;
      setSyncStatus(
        status === 503
          ? "unavailable"
          : status === 401
            ? "signed-out"
            : navigator.onLine
              ? "error"
              : "offline",
      );
    } finally {
      syncInFlightRef.current = false;
    }
  }, [localOnly, persist, ready, workspaceId]);

  const scheduleSync = useCallback(() => {
    if (localOnly) return;
    setSyncStatus((current) => (current === "syncing" ? current : "pending"));
    queueMicrotask(() => void syncNow());
  }, [localOnly, syncNow]);

  useEffect(() => {
    setReady(false);
    const keep = !localOnly || isLocalTrackingEnabled();
    storeRef.current = keep;
    setKeepsLocalReading(keep);
    const kept = keep ? readReaderData(workspaceId) : emptyReaderData(workspaceId);
    freshRef.current = holdsNoPriorProgress(kept);
    const stored = localOnly ? kept : withUndeliveredOzetWrites(kept);
    dataRef.current = stored;
    setData(stored);
    setStorageAvailable(keep && isReaderDataStorageAvailable());
    setReady(true);
  }, [localOnly, workspaceId]);

  useEffect(() => {
    if (ready) void syncNow();
  }, [ready, syncNow]);

  useEffect(() => {
    function onStorage(event: StorageEvent) {
      if (event.key !== readerDataStorageKey(workspaceId)) return;
      const incoming = parseReaderData(event.newValue, workspaceId);
      if (incoming && storeRef.current) {
        const next = mergeStoredReaderData(dataRef.current, incoming);
        freshRef.current = false;
        dataRef.current = next;
        setData(next);
        // Repair a stale tab's durable copy once; the repaired epoch cannot regress.
        if (
          next.resetVersion > incoming.resetVersion ||
          next.seriesResets.some(
            (reset) =>
              reset.resetVersion >
              (incoming.seriesResets.find((item) => item.seriesId === reset.seriesId)
                ?.resetVersion ?? 0),
          )
        )
          store(next);
      }
    }
    function onOnline() {
      void syncNow();
    }
    function onVisibility() {
      if (document.visibilityState === "visible") void syncNow();
    }
    window.addEventListener("storage", onStorage);
    window.addEventListener("online", onOnline);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("online", onOnline);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [store, syncNow, workspaceId]);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
      store(dataRef.current);
    };
  }, [store]);

  const mutateProgress = useCallback(
    (record: ProgressRecord, immediate = false, currentArticleId?: string) => {
      persist(withProgressWrite(dataRef.current, record, currentArticleId), immediate);
      scheduleSync();
    },
    [persist, scheduleSync],
  );

  const setCurrentArticle = useCallback(
    (articleId: string) => {
      const now = new Date().toISOString();
      openArticleRef.current = articleId;
      openedAtRef.current = now;
      answeredRef.current = false;
      setPlaceElsewhere(null);
      const record = openedRecord(dataRef.current, articleId, now);
      mutateProgress(record, true, articleIdOf(articleId));
    },
    [mutateProgress],
  );

  const recordPosition = useCallback(
    (
      articleId: string,
      headingId: string | null,
      ratio: number,
      anchor: ReadingAnchor | null,
      completion: CompletionRule = "end",
    ) => {
      const current = dataRef.current;
      const previous = current.progress[articleId];
      const scrollRatio = clamp(ratio, 0, 1);
      const reachedEnd =
        scrollRatio >= COMPLETION_THRESHOLD &&
        (completion === "end" ||
          (completion === "arrival" && (previous?.scrollRatio ?? 0) < COMPLETION_THRESHOLD));
      // A summary often fits the screen, so its ratio is 1 before a word is read. Reaching the
      // end finishes a full text only; the shell decides when a summary has been read.
      const completed = Boolean(previous?.completed || (!isOzetUnit(articleId) && reachedEnd));
      if (
        previous?.headingId === headingId &&
        Math.abs((previous?.scrollRatio ?? 0) - scrollRatio) < 0.001 &&
        previous?.completed === completed &&
        (previous?.anchor?.blockIndex ?? -1) === (anchor?.blockIndex ?? -1)
      ) {
        return;
      }
      const now = new Date().toISOString();
      mutateProgress({
        articleId,
        headingId,
        scrollRatio,
        // A position that could not be anchored keeps the previous anchor rather
        // than dropping to a coarser record; the ratio still moves with the reader.
        anchor: anchor ?? previous?.anchor ?? null,
        completed,
        lastReadAt: now,
        clientUpdatedAt: now,
        deviceId: current.deviceId,
        changeVersion: previous?.changeVersion ?? 0,
      });
    },
    [mutateProgress],
  );

  const setCompleted = useCallback(
    (articleId: string, completed: boolean) => {
      const current = dataRef.current;
      const previous = current.progress[articleId];
      const now = new Date().toISOString();
      mutateProgress(
        {
          articleId,
          headingId: previous?.headingId ?? null,
          scrollRatio: previous?.scrollRatio ?? 0,
          anchor: previous?.anchor ?? null,
          completed,
          lastReadAt: now,
          clientUpdatedAt: now,
          deviceId: current.deviceId,
          changeVersion: previous?.changeVersion ?? 0,
        },
        true,
      );
    },
    [mutateProgress],
  );

  const resetPosition = useCallback(
    (articleId: string) => {
      const previous = dataRef.current.progress[articleId];
      if (!previous) return;
      mutateProgress(
        {
          ...previous,
          headingId: null,
          scrollRatio: 0,
          anchor: null,
          clientUpdatedAt: new Date().toISOString(),
          deviceId: dataRef.current.deviceId,
        },
        true,
      );
    },
    [mutateProgress],
  );

  const savePlace = useCallback(
    (
      articleId: string,
      headingId: string | null,
      ratio: number,
      previewText: string,
      anchor: ReadingAnchor | null,
    ) => {
      const current = dataRef.current;
      const now = new Date().toISOString();
      const previous = current.savedPlaces[articleId];
      const record: SavedPlaceRecord = {
        articleId,
        headingId,
        scrollRatio: clamp(ratio, 0, 1),
        anchor,
        previewText: previewText.trim().slice(0, 280),
        clientUpdatedAt: now,
        deviceId: current.deviceId,
        deletedAt: null,
        changeVersion: previous?.changeVersion ?? 0,
      };
      persist({
        ...current,
        savedPlaces: { ...current.savedPlaces, [articleId]: record },
        outbox: [
          ...withoutPendingEntity(current.outbox, "saved-place", articleId),
          {
            operationId: crypto.randomUUID(),
            entityType: "saved-place",
            entityId: articleId,
            operationType: "upsert",
            deviceId: current.deviceId,
            clientUpdatedAt: now,
            payload: savedPlacePayload(record),
          },
        ],
      });
      scheduleSync();
    },
    [persist, scheduleSync],
  );

  const removeSavedPlace = useCallback(
    (articleId: string) => {
      const current = dataRef.current;
      const previous = current.savedPlaces[articleId];
      if (!previous || previous.deletedAt) return;
      const now = new Date().toISOString();
      const record = {
        ...previous,
        clientUpdatedAt: now,
        deviceId: current.deviceId,
        deletedAt: now,
      };
      persist({
        ...current,
        savedPlaces: { ...current.savedPlaces, [articleId]: record },
        outbox: [
          ...withoutPendingEntity(current.outbox, "saved-place", articleId),
          {
            operationId: crypto.randomUUID(),
            entityType: "saved-place",
            entityId: articleId,
            operationType: "delete",
            deviceId: current.deviceId,
            clientUpdatedAt: now,
            payload: savedPlacePayload(record),
          },
        ],
      });
      scheduleSync();
    },
    [persist, scheduleSync],
  );

  const addHighlight = useCallback(
    (articleId: string, anchor: TextAnchor) => {
      const current = dataRef.current;
      const now = new Date().toISOString();
      const id = crypto.randomUUID();
      const record: HighlightRecord = {
        id,
        articleId,
        ...anchor,
        createdAt: now,
        clientUpdatedAt: now,
        deviceId: current.deviceId,
        deletedAt: null,
        changeVersion: 0,
      };
      persist({
        ...current,
        highlights: { ...current.highlights, [id]: record },
        outbox: [
          ...current.outbox,
          {
            operationId: crypto.randomUUID(),
            entityType: "highlight",
            entityId: id,
            operationType: "upsert",
            deviceId: current.deviceId,
            clientUpdatedAt: now,
            payload: highlightPayload(record),
          },
        ],
      });
      scheduleSync();
      return id;
    },
    [persist, scheduleSync],
  );

  const removeHighlight = useCallback(
    (highlightId: string) => {
      const current = dataRef.current;
      const previous = current.highlights[highlightId];
      if (!previous || previous.deletedAt) return;
      const now = new Date().toISOString();
      const record = {
        ...previous,
        clientUpdatedAt: now,
        deviceId: current.deviceId,
        deletedAt: now,
      };
      persist({
        ...current,
        highlights: { ...current.highlights, [highlightId]: record },
        outbox: [
          ...current.outbox,
          {
            operationId: crypto.randomUUID(),
            entityType: "highlight",
            entityId: highlightId,
            operationType: "delete",
            deviceId: current.deviceId,
            clientUpdatedAt: now,
            payload: highlightPayload(record),
          },
        ],
      });
      scheduleSync();
    },
    [persist, scheduleSync],
  );

  const resetSeries = useCallback(
    async (seriesId: SeriesId, articleIds?: string[]) => {
      if (localOnly) {
        if (!articleIds) throw new Error("local_reset_needs_article_ids");
        const current = dataRef.current;
        // No server hands out epochs here; any version above every one applied will do.
        const applied = Math.max(
          current.resetVersion,
          ...current.seriesResets.map((reset) => reset.resetVersion),
        );
        persist(applySeriesReset(current, { seriesId, resetVersion: applied + 1, articleIds }));
        return;
      }
      const response = await requestSeriesReset(seriesId);
      if (!mountedRef.current) return;
      freshRef.current = false;
      persist(applySeriesReset(dataRef.current, response.reset));
      finishLegacyMigration(workspaceId);
    },
    [localOnly, persist, workspaceId],
  );

  const neverSynced = !localOnly && (!ready || data.lastSyncAt === null);
  const recordState = !neverSynced
    ? "known"
    : ready && SYNC_FAILURES.has(syncStatus)
      ? "missing"
      : "pending";

  const value = useMemo<ReaderDataContextValue>(() => {
    const entryOf = (articleId: string): ArticleProgress => {
      const entry = data.progress[articleId];
      return entry
        ? {
            headingId: entry.headingId,
            scrollRatio: entry.scrollRatio,
            completed: entry.completed,
            lastReadAt: entry.lastReadAt,
          }
        : defaultEntry();
    };
    const statusOf = (articleId: string): ReadingStatus => {
      const entry = data.progress[articleId];
      if (!entry) return "unread";
      if (entry.completed) return "completed";
      return entry.scrollRatio > STARTED_RATIO ? "in-progress" : "unread";
    };
    const progress: ReaderProgress = {
      currentArticleId: data.currentArticleId ? articleIdOf(data.currentArticleId) : null,
      articles: Object.fromEntries(Object.keys(data.progress).map((id) => [id, entryOf(id)])),
    };
    return {
      ready,
      storageAvailable,
      mode,
      keepsLocalReading,
      data,
      progress,
      resetVersion: data.resetVersion,
      resetVersionOf: (articleId: string) => resetVersionForArticle(data, articleId),
      resetSeries,
      placeElsewhere,
      syncStatus,
      recordState,
      entryOf,
      progressOf: (articleId) => data.progress[articleId] ?? null,
      statusOf,
      completedCount: (articleIds) =>
        articleIds.reduce(
          (count, articleId) => count + (data.progress[articleId]?.completed ? 1 : 0),
          0,
        ),
      setCurrentArticle,
      recordPosition,
      setCompleted,
      toggleCompleted: (articleId) => setCompleted(articleId, !entryOf(articleId).completed),
      resetPosition,
      savedPlaceOf: (articleId) => {
        const place = data.savedPlaces[articleId];
        return place && !place.deletedAt ? place : null;
      },
      savePlace,
      removeSavedPlace,
      highlightsFor: (articleId) =>
        Object.values(data.highlights)
          .filter((item) => item.articleId === articleId && !item.deletedAt)
          .sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
      addHighlight,
      removeHighlight,
      syncNow,
    };
  }, [
    ready,
    storageAvailable,
    mode,
    keepsLocalReading,
    data,
    placeElsewhere,
    syncStatus,
    recordState,
    setCurrentArticle,
    recordPosition,
    setCompleted,
    resetPosition,
    savePlace,
    removeSavedPlace,
    addHighlight,
    removeHighlight,
    syncNow,
    resetSeries,
  ]);

  return <ReaderDataContext.Provider value={value}>{children}</ReaderDataContext.Provider>;
}

export function useReaderData(): ReaderDataContextValue {
  const context = useContext(ReaderDataContext);
  if (!context) throw new Error("useReaderData, ReaderDataProvider içinde kullanılmalı");
  return context;
}

/** For controls that also render outside a provider: `account` when there is none. */
export function useReaderDataMode(): ReaderDataMode {
  return useContext(ReaderDataContext)?.mode ?? "account";
}
