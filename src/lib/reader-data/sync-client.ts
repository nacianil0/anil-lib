import { READER_WORKSPACE_HEADER } from "@/lib/auth/access";
import { syncResponseSchema, type SyncRequest, type SyncResponse } from "./sync-contract";
import { seriesResetResponseSchema, type SeriesId } from "./series-reset";

/** `workspaceId`: the account whose reading this tab holds, for the server to check. */
const headersFor = (workspaceId: string) => ({
  "Content-Type": "application/json",
  [READER_WORKSPACE_HEADER]: workspaceId,
});

export async function requestSeriesReset(seriesId: SeriesId, workspaceId: string) {
  const response = await fetch("/api/reader-reset", {
    method: "POST",
    credentials: "same-origin",
    headers: headersFor(workspaceId),
    body: JSON.stringify({ seriesId }),
  });
  if (!response.ok) {
    throw Object.assign(new Error(`Series reset failed (${response.status})`), {
      status: response.status,
    });
  }
  return seriesResetResponseSchema.parse(await response.json());
}

export async function requestReaderSync(
  request: SyncRequest,
  workspaceId: string,
): Promise<SyncResponse> {
  const response = await fetch("/api/reader-sync", {
    method: "POST",
    credentials: "same-origin",
    headers: headersFor(workspaceId),
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    const error = new Error(`Reader sync failed (${response.status})`);
    Object.assign(error, { status: response.status });
    throw error;
  }
  return syncResponseSchema.parse(await response.json());
}
