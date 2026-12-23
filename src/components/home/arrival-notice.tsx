"use client";

import { useEffect } from "react";
import { forgetDeletedAccount } from "@/components/account/deleted-account";
import { FocusedNotice } from "@/components/account/focused-notice";
import { ARRIVAL_MESSAGES, type Arrival } from "@/lib/account-arrival";

/** What just happened to the account, said once: a reload or a shared address does not repeat it. */
export function ArrivalNotice({ arrival }: { arrival: Arrival }) {
  useEffect(() => {
    if (arrival === "deleted") forgetDeletedAccount();
    window.history.replaceState(null, "", window.location.pathname + window.location.hash);
  }, [arrival]);
  return (
    <div className="mx-auto max-w-5xl px-5 pt-5 sm:px-8">
      <FocusedNotice>{ARRIVAL_MESSAGES[arrival]}</FocusedNotice>
    </div>
  );
}
