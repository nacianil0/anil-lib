"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { buttonSecondary } from "@/components/ui/classes";
import { SITE_NAME } from "@/lib/site";

/** Three groups and two: where a code too wide for its line is broken. */
function rows(code: string): string[][] {
  const groups = code
    .split("-")
    .map((group, index, all) => (index < all.length - 1 ? `${group}-` : group));
  return [groups.slice(0, 3), groups.slice(3)];
}

/**
 * Shows a recovery code the one time it exists in readable form. It is never sent
 * again: the server keeps only its digest.
 */
export function RecoveryCodePanel({ username, code }: { username: string; code: string }) {
  const [outcome, setOutcome] = useState<"idle" | "copied" | "copy-failed" | "saved">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setOutcome("copied");
    } catch {
      setOutcome("copy-failed");
    }
  }

  function save() {
    // Read months later, away from the site: it says where the code is typed in full.
    const text = [
      `${SITE_NAME} kurtarma kodu`,
      `Kullanıcı adı: ${username}`,
      `Kod: ${code}`,
      "",
      `Parolanı unutursan ${window.location.origin}/hesap-kurtar adresini aç ve bu kodu yaz.`,
      "Oraya giriş sayfasındaki “Parolamı unuttum” bağlantısıyla da ulaşırsın.",
      "Kod bir kez kullanılır; işlem bitince yenisi verilir.",
      "",
    ].join("\n");
    const url = URL.createObjectURL(new Blob([text], { type: "text/plain;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `anil-lib-kurtarma-${username}.txt`;
    link.click();
    URL.revokeObjectURL(url);
    setOutcome("saved");
  }

  return (
    <div>
      <div
        role="group"
        aria-label="Kurtarma kodu"
        className="select-all rounded border border-border-strong bg-surface px-3 py-3 text-center font-mono text-lg tracking-wider text-text"
      >
        {rows(code).map((row) => (
          <span key={row[0]} className="inline-block">
            {row.map((group) => (
              <span key={group} className="inline-block whitespace-nowrap">
                {group}
              </span>
            ))}
          </span>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" onClick={() => void copy()} className={buttonSecondary}>
          {outcome === "copied" && <Check className="h-4 w-4" aria-hidden="true" />}
          {outcome === "copied" ? "Kopyalandı" : "Kopyala"}
        </button>
        <button type="button" onClick={save} className={buttonSecondary}>
          Dosya olarak kaydet
        </button>
      </div>
      <p role="status" className="font-sans text-[0.8125rem] text-text-muted [&:not(:empty)]:mt-2">
        {outcome === "copied"
          ? "Kod panoya kopyalandı."
          : outcome === "copy-failed"
            ? "Kopyalanamadı; kodu elle seç."
            : outcome === "saved"
              ? "Dosya kaydedildi."
              : ""}
      </p>
    </div>
  );
}
