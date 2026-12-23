"use client";

import { useEffect } from "react";
import { ErrorScreen } from "@/components/site/error-screen";

export default function PageError({ error }: { error: Error & { digest?: string } }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return <ErrorScreen />;
}
