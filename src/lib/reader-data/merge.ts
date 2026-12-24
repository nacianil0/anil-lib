import type { ProgressRecord, ReaderData, SyncMutation } from "./schema";
import type { SyncResponse } from "./sync-contract";
import { articleIdOf, isOzetUnit } from "./reading-unit";
import { resetCovers, resetVersionForArticle, type SeriesReset } from "./series-reset";

function compareUpdates(
  a: { clientUpdatedAt: string; deviceId: string },
  b: { clientUpdatedAt: string; deviceId: string },
) {
  return (
    Date.parse(a.clientUpdatedAt) - Date.parse(b.clientUpdatedAt) ||
    a.deviceId.localeCompare(b.deviceId)
  );
}

/** Storage events are full snapshots, but must obey the same reset barriers as sync. */
export function mergeStoredReaderData(current: ReaderData, incoming: ReaderData): ReaderData {
  const next = mergeSyncResponse(current, {
    cursor: incoming.cursor,
    resetVersion: incoming.resetVersion,
    seriesResets: incoming.seriesResets,
    acknowledged: [],
    errors: [],
    changes: {
      progress: Object.values(incoming.progress).filter((record) => {
        const previous = current.progress[record.articleId];
        const newlyReset =
          incoming.resetVersion > current.resetVersion ||
          incoming.seriesResets.some(
            (reset) =>
              resetCovers(reset, record.articleId) &&
              reset.resetVersion >
                (current.seriesResets.find((item) => item.seriesId === reset.seriesId)
                  ?.resetVersion ?? 0),
          );
        return newlyReset || !previous || compareUpdates(record, previous) >= 0;
      }),
      savedPlaces: Object.values(incoming.savedPlaces).filter(
        (record) =>
          !current.savedPlaces[record.articleId] ||
          compareUpdates(record, current.savedPlaces[record.articleId]) >= 0,
      ),
      highlights: Object.values(incoming.highlights).filter(
        (record) =>
          !current.highlights[record.id] ||
          compareUpdates(record, current.highlights[record.id]) >= 0,
      ),
    },
    serverTime: incoming.lastSyncAt ?? current.lastSyncAt ?? new Date().toISOString(),
  });
  const operations = new Map(next.outbox.map((operation) => [mutationKey(operation), operation]));
  for (const operation of incoming.outbox) {
    if (
      operation.entityType === "progress" &&
      (incoming.resetVersion < next.resetVersion ||
        next.seriesResets.some(
          (reset) =>
            resetCovers(reset, operation.payload.articleId) &&
            (incoming.seriesResets.find((item) => item.seriesId === reset.seriesId)?.resetVersion ??
              0) < reset.resetVersion,
        ))
    )
      continue;
    const key = mutationKey(operation);
    const previous = operations.get(key);
    const stored =
      operation.entityType === "progress"
        ? next.progress[operation.entityId]
        : operation.entityType === "saved-place"
          ? next.savedPlaces[operation.entityId]
          : next.highlights[operation.entityId];
    if (
      (previous && compareUpdates(previous, operation) > 0) ||
      (stored && compareUpdates(stored, operation) > 0)
    )
      continue;
    operations.set(key, operation);
    // These writes were made under the incoming reset epoch. Their payload is the
    // pending local truth, including records that did not exist in this tab yet.
    if (operation.entityType === "progress") {
      next.progress[operation.payload.articleId] = {
        ...operation.payload,
        changeVersion: incoming.progress[operation.payload.articleId]?.changeVersion ?? 0,
      };
    } else if (operation.entityType === "saved-place") {
      next.savedPlaces[operation.payload.articleId] = {
        ...operation.payload,
        changeVersion: incoming.savedPlaces[operation.payload.articleId]?.changeVersion ?? 0,
      };
    } else {
      next.highlights[operation.payload.id] = {
        ...operation.payload,
        changeVersion: incoming.highlights[operation.payload.id]?.changeVersion ?? 0,
      };
    }
  }
  next.outbox = [...operations.values()];
  if (
    !next.currentArticleId &&
    incoming.currentArticleId &&
    next.progress[incoming.currentArticleId]
  ) {
    next.currentArticleId = incoming.currentArticleId;
  }
  return next;
}

/**
 * Puts a deleted copy back beside what was read after the deletion. That reading is newer than
 * every reset the copy had heard of, even where it was begun without knowing them. A chapter
 * opened again meanwhile keeps its finished mark, unless the account has spoken of it since.
 * Without an account nothing tells a mark finished and taken back again in that short while
 * from one never set, so there it comes back too.
 */
export function restoreReaderData(now: ReaderData, before: ReaderData): ReaderData {
  const known = new Map(now.seriesResets.map((reset) => [reset.seriesId, reset]));
  for (const reset of before.seriesResets) {
    if (reset.resetVersion > (known.get(reset.seriesId)?.resetVersion ?? 0))
      known.set(reset.seriesId, reset);
  }
  const current: ReaderData = {
    ...now,
    resetVersion: Math.max(now.resetVersion, before.resetVersion),
    seriesResets: [...known.values()],
  };
  const next = mergeStoredReaderData(current, before);
  for (const record of Object.values(before.progress)) {
    const { articleId, completed } = record;
    if (
      completed &&
      !now.progress[articleId]?.changeVersion &&
      resetVersionForArticle(current, articleId) === resetVersionForArticle(before, articleId)
    )
      keepFinished(next, record);
  }
  return next;
}

/** Apply server-confirmed reset immediately, even while an older sync is in flight. */
export function applySeriesReset(current: ReaderData, reset: SeriesReset): ReaderData {
  return mergeSyncResponse(current, {
    cursor: current.cursor,
    resetVersion: current.resetVersion,
    seriesResets: [reset],
    acknowledged: [],
    errors: [],
    changes: { progress: [], savedPlaces: [], highlights: [] },
    serverTime: current.lastSyncAt ?? new Date().toISOString(),
  });
}

function mutationKey(mutation: SyncMutation): string {
  return `${mutation.entityType}:${mutation.entityId}`;
}

/**
 * The reader has moved here since another device finished the article, before this one heard
 * of it. Their place here is the later one and stays; the finished mark stays with it, unless
 * they took it back here themselves after `finished` was written.
 */
function keepFinished(data: ReaderData, finished: ProgressRecord) {
  const { articleId } = finished;
  const tookBack = data.outbox.some(
    (operation) =>
      operation.entityType === "progress" &&
      operation.entityId === articleId &&
      operation.tookBack &&
      compareUpdates({ ...operation, clientUpdatedAt: operation.tookBack }, finished) > 0,
  );
  if (tookBack) return;
  const here = data.progress[articleId];
  if (here) data.progress[articleId] = { ...here, completed: true };
  data.outbox = data.outbox.map((operation) =>
    operation.entityType === "progress" && operation.entityId === articleId
      ? { ...operation, payload: { ...operation.payload, completed: true } }
      : operation,
  );
}

/**
 * `adoptReset`: the request came from a device with no progress from before (see
 * `holdsNoPriorProgress`), which the server treated as current. Its reset version is
 * taken over without clearing anything.
 */
export function mergeSyncResponse(
  current: ReaderData,
  response: SyncResponse,
  options: { adoptReset?: boolean } = {},
): ReaderData {
  const settled = new Set([
    ...response.acknowledged,
    ...response.errors.map((error) => error.operationId),
  ]);
  // The account's reading progress was reset after this device last synced. Every
  // progress record held here predates the reset, and every pending progress write
  // was made on top of it, so both are dropped; the server has already discarded
  // them. Progress written since the reset arrives in `changes` like any other row.
  // Saved places and highlights are not progress and are left to their own sync.
  const reset = !options.adoptReset && response.resetVersion > current.resetVersion;
  const incomingResets = response.seriesResets ?? [];
  const newResets = incomingResets.filter((incoming) => {
    const previous = current.seriesResets.find((item) => item.seriesId === incoming.seriesId);
    return !options.adoptReset && incoming.resetVersion > (previous?.resetVersion ?? 0);
  });
  const wasReset = (unitId: string) => newResets.some((item) => resetCovers(item, unitId));
  const seriesResets = [...current.seriesResets];
  for (const incoming of incomingResets) {
    const index = seriesResets.findIndex((item) => item.seriesId === incoming.seriesId);
    if (index < 0) seriesResets.push(incoming);
    else if (incoming.resetVersion >= seriesResets[index].resetVersion)
      seriesResets[index] = incoming;
  }
  // Resets this device has applied and the sender has not: its progress is from before them.
  const unseenResets = current.seriesResets.filter((previous) => {
    const incoming = incomingResets.find((item) => item.seriesId === previous.seriesId);
    return (incoming?.resetVersion ?? 0) < previous.resetVersion;
  });
  const outbox = current.outbox.filter(
    (operation) =>
      !settled.has(operation.operationId) &&
      !(operation.entityType === "progress" && (reset || wasReset(operation.payload.articleId))),
  );
  const pending = new Set(outbox.map(mutationKey));
  const next: ReaderData = {
    ...current,
    cursor: Math.max(current.cursor, response.cursor),
    resetVersion: Math.max(current.resetVersion, response.resetVersion),
    seriesResets,
    currentArticleId:
      reset || wasReset(current.currentArticleId ?? "") ? null : current.currentArticleId,
    outbox,
    lastSyncAt: response.serverTime,
    progress: reset
      ? {}
      : Object.fromEntries(
          Object.entries(current.progress).filter(([unitId]) => !wasReset(unitId)),
        ),
    savedPlaces: { ...current.savedPlaces },
    highlights: { ...current.highlights },
  };

  // A server from before the summaries settles their writes without taking them. Counted as
  // never delivered, the record is offered again (`withUndeliveredOzetWrites`).
  const refused = new Set(
    response.errors
      .filter((error) => error.code === "unknown_article")
      .map((error) => error.operationId),
  );
  for (const { entityId, entityType, operationId } of current.outbox) {
    const record = next.progress[entityId];
    if (record && entityType === "progress" && refused.has(operationId) && isOzetUnit(entityId))
      next.progress[entityId] = { ...record, changeVersion: 0 };
  }

  for (const record of response.changes.progress) {
    if (
      response.resetVersion < current.resetVersion ||
      unseenResets.some((item) => resetCovers(item, record.articleId))
    )
      continue;
    if (!pending.has(`progress:${record.articleId}`)) next.progress[record.articleId] = record;
    else if (record.completed && record.deviceId !== current.deviceId) keepFinished(next, record);
  }
  for (const record of response.changes.savedPlaces) {
    if (!pending.has(`saved-place:${record.articleId}`)) {
      next.savedPlaces[record.articleId] = record;
    }
  }
  for (const record of response.changes.highlights) {
    if (!pending.has(`highlight:${record.id}`)) next.highlights[record.id] = record;
  }

  if (!next.currentArticleId) {
    const latest = Object.values(next.progress).sort((a, b) =>
      b.lastReadAt.localeCompare(a.lastReadAt),
    )[0];
    next.currentArticleId = latest ? articleIdOf(latest.articleId) : null;
  }
  return next;
}
