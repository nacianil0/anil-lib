/** How a recovery code is written. Apart from `recovery-code.ts`, so that the form can use it. */

export const RECOVERY_CODE_SYMBOLS = 25;

/**
 * Accepts the code the way people type it back: any case, with or without the
 * dashes and spaces, and with the letters Crockford reads as digits.
 */
export function normalizeRecoveryCode(raw: string): string {
  return raw
    .toUpperCase()
    .replace(/[\s-]+/g, "")
    .replace(/O/g, "0")
    .replace(/[IL]/g, "1");
}

/** Whether a normalized code could be one at all. */
export function isRecoveryCodeShaped(normalized: string): boolean {
  return normalized.length === RECOVERY_CODE_SYMBOLS && !/[^0-9A-HJKMNP-TV-Z]/.test(normalized);
}

/** What is wrong with a code as typed, before anyone is asked whether it is the right one. */
export function recoveryCodeProblem(raw: string): string | null {
  const code = normalizeRecoveryCode(raw);
  if (!code) return "Kurtarma kodunu yaz.";
  if (code.length !== RECOVERY_CODE_SYMBOLS) {
    return `Kod ${RECOVERY_CODE_SYMBOLS} karakter; yazdığın ${code.length} karakter.`;
  }
  return isRecoveryCodeShaped(code) ? null : "Kodda yalnız harf ve rakam olur; U harfi geçmez.";
}
