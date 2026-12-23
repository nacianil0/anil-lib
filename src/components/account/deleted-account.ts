import { readerDataStorageKey } from "@/lib/reader/version";

/**
 * The account whose deletion was just asked for. The server cannot reach what this browser
 * kept of it, and the page that asked is gone once the server answers, so the page that
 * says "deleted" removes the copy. Only this tab knows which one it was.
 */
let asked: string | null = null;

export function rememberDeletion(workspaceId: string): void {
  asked = workspaceId;
}

export function forgetDeletedAccount(): void {
  if (!asked) return;
  try {
    window.localStorage.removeItem(readerDataStorageKey(asked));
  } catch {
    // Storage blocked: nothing was kept.
  }
  asked = null;
}
