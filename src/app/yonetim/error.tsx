"use client";

import { useEffect } from "react";
import { ErrorScreen } from "@/components/site/error-screen";

/** The same screen, with the code that finds the entry in the server's log. */
export default function ManagementError({ error }: { error: Error & { digest?: string } }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <ErrorScreen
      detail={[error.digest && `Hata kodu: ${error.digest}`, error.message]
        .filter(Boolean)
        .join("\n")}
    />
  );
}
