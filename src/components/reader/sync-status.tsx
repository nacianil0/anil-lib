"use client";

import Link from "next/link";
import { Cloud, CloudOff, HardDrive, RefreshCw } from "lucide-react";
import { toolbarButton } from "@/components/ui/classes";
import { UI } from "@/lib/content/labels";
import { useReaderData, type SyncStatus as SyncState } from "@/lib/reader-data/use-reader-data";
import { cn } from "@/lib/utils";

function describeSync(status: SyncState) {
  const failed =
    status === "offline" ||
    status === "error" ||
    status === "unavailable" ||
    status === "signed-out";
  const pending = status === "pending" || status === "syncing";
  const label =
    status === "offline"
      ? UI.syncOffline
      : failed
        ? UI.syncError
        : pending
          ? UI.syncPending
          : UI.syncIdle;
  return { label, failed, pending };
}

type Problem = { text: string; action: "retry" | "sign-in" | null };

/**
 * Why the reading is not reaching the account, in words, or null while all is well. An
 * interrupted connection comes back by itself; there is nothing for the reader to press.
 */
export function useSyncProblem(): Problem | null {
  const { syncStatus, mode } = useReaderData();
  if (mode === "local") return null;
  if (syncStatus === "offline") return { text: UI.recordOffline, action: null };
  if (syncStatus === "signed-out") return { text: UI.signedOut, action: "sign-in" };
  if (syncStatus === "error" || syncStatus === "unavailable") {
    return { text: UI.recordNotSaved, action: "retry" };
  }
  return null;
}

export function ProblemAction({
  action,
  className,
}: {
  action: Problem["action"];
  className: string;
}) {
  const { syncNow } = useReaderData();
  if (action === "retry") {
    return (
      <button type="button" onClick={() => void syncNow()} className={className}>
        {UI.retry}
      </button>
    );
  }
  if (action === "sign-in") {
    // Reads the address when it is drawn: signing in leads back to this very page.
    const here = `${window.location.pathname}${window.location.search}`;
    return (
      <a href={`/login?next=${encodeURIComponent(here)}`} className={className}>
        {UI.signIn}
      </a>
    );
  }
  return null;
}

/**
 * Where the reading is kept, in words, for the series reader's menu and settings. The
 * toolbar itself speaks up only when something is wrong (`SyncAlert`).
 */
export function SyncLine({ className }: { className?: string }) {
  const { syncStatus, mode, keepsLocalReading } = useReaderData();
  const problem = useSyncProblem();
  const line = "touch flex w-full items-center gap-2 text-left text-xs text-text-muted";

  if (mode === "local") {
    return (
      <Link href="/gizlilik#yerel-okuma" className={cn(line, "hover:text-text", className)}>
        <HardDrive className="h-4 w-4 shrink-0" aria-hidden="true" />
        {keepsLocalReading ? UI.localReadingKept : UI.localReadingOff}
      </Link>
    );
  }

  const Icon = problem ? CloudOff : Cloud;
  const { pending } = describeSync(syncStatus);
  return (
    <div className={cn(line, className)}>
      <Icon className={cn("h-4 w-4 shrink-0", problem && "text-accent")} aria-hidden="true" />
      <span className="flex-1">
        {problem ? problem.text : pending ? UI.recordSyncing : UI.recordSynced}
      </span>
      {problem && (
        <ProblemAction
          action={problem.action}
          className="touch inline-flex items-center px-2 font-medium text-accent hover:underline"
        />
      )}
    </div>
  );
}

/** The toolbar's word when the reading is not reaching the account; nothing otherwise. */
export function SyncAlert({ className }: { className?: string }) {
  const problem = useSyncProblem();
  return (
    <div role="status" className={cn("flex min-w-0 items-center text-xs text-text", className)}>
      {problem && (
        <>
          <CloudOff className="mr-1.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
          <span className="truncate" title={problem.text}>
            {problem.text}
          </span>
          <ProblemAction action={problem.action} className={cn(toolbarButton, "text-accent")} />
        </>
      )}
    </div>
  );
}

export function SyncStatus() {
  const { syncStatus, syncNow, mode, keepsLocalReading } = useReaderData();

  if (mode === "local") {
    // Nothing syncs without an account. Say where the reading is kept instead, and
    // lead to the page that explains it and lets the visitor turn it off.
    const label = keepsLocalReading ? UI.localReadingKept : UI.localReadingOff;
    return (
      <Link
        href="/gizlilik#yerel-okuma"
        aria-label={label}
        title={label}
        className="inline-flex h-8 w-8 items-center justify-center rounded-md text-text-faint transition-colors hover:bg-surface-muted hover:text-text-muted"
      >
        <HardDrive className="h-4 w-4" aria-hidden="true" />
      </Link>
    );
  }

  const { label, failed, pending } = describeSync(syncStatus);
  const Icon = failed ? CloudOff : pending ? RefreshCw : Cloud;

  return (
    <button
      type="button"
      onClick={() => void syncNow()}
      aria-label={failed ? `${label}. ${UI.retrySync}` : label}
      title={failed ? `${label} · ${UI.retrySync}` : label}
      className={`inline-flex h-8 w-8 items-center justify-center rounded-md transition-colors hover:bg-surface-muted ${
        failed ? "text-accent" : "text-text-faint hover:text-text-muted"
      }`}
    >
      <Icon
        className={`h-4 w-4 ${syncStatus === "syncing" ? "animate-spin" : ""}`}
        aria-hidden="true"
      />
    </button>
  );
}
