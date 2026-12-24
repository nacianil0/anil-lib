"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { forgetDeletedAccount } from "@/components/account/deleted-account";
import { FocusedNotice } from "@/components/account/focused-notice";
import { ARRIVAL_MESSAGES, type Arrival } from "@/lib/account-arrival";
import { countLocalReading } from "@/lib/reader-data/local-notice";

/** What just happened to the account, said once: a reload or a shared address does not repeat it. */
export function ArrivalNotice({ arrival }: { arrival: Arrival }) {
  // The page below goes on from what was read here without the account, which would look like
  // the data that was just said to be gone.
  const [localStays, setLocalStays] = useState(false);
  useEffect(() => {
    if (arrival === "deleted") {
      forgetDeletedAccount();
      setLocalStays(countLocalReading() > 0);
    }
    window.history.replaceState(null, "", window.location.pathname + window.location.hash);
  }, [arrival]);
  return (
    <div className="mx-auto max-w-5xl px-5 pt-5 sm:px-8">
      <FocusedNotice>
        {ARRIVAL_MESSAGES[arrival]}
        {localStays && (
          <>
            {" "}
            Hesapsız okuduğun yazıların kaydı bu tarayıcıda duruyor; istersen{" "}
            <Link
              href="/gizlilik#kontroller"
              className="underline underline-offset-4 hover:no-underline"
            >
              Gizlilik ve çerezler
            </Link>{" "}
            sayfasından silebilirsin.
          </>
        )}
      </FocusedNotice>
    </div>
  );
}
