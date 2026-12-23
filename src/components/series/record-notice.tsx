"use client";

import { CloudOff } from "lucide-react";
import { ProblemAction, useSyncProblem } from "@/components/reader/sync-status";
import { UI } from "@/lib/content/labels";
import { useReaderData } from "@/lib/reader-data/use-reader-data";

/**
 * On a page that counts what was read: why the counts may be short, or that the reading of
 * this device is not reaching the account. Nothing while all is well.
 */
export function RecordNotice() {
  const { recordState } = useReaderData();
  const problem = useSyncProblem();
  return (
    <div role="status">
      {problem && (
        <p className="mb-6 flex flex-wrap items-center gap-x-3 rounded-md border border-border-strong bg-surface px-4 py-1 font-sans text-sm text-text">
          <CloudOff className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
          <span className="min-w-0 flex-1 py-2">
            {recordState === "missing" && problem.action !== "sign-in"
              ? UI.recordMissing
              : `${problem.text}.`}
          </span>
          <ProblemAction
            action={problem.action}
            className="inline-flex min-h-11 items-center font-semibold text-accent underline-offset-4 hover:underline"
          />
        </p>
      )}
    </div>
  );
}
