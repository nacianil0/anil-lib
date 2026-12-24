import { z } from "zod";
import type { AccessRole } from "@/lib/auth/access";

/** Accounts are keyed by the workspace column every reader table is already partitioned by. */
export const OWNER_WORKSPACE_ID = "owner";

/**
 * Identity used when no database is configured (local development). The original
 * single-password gate behaves exactly as before in that mode: the owner signs in
 * against `SITE_PASSWORD_SHA256` and reads their own workspace.
 */
export const LOCAL_OWNER_USER_ID = "owner";

export const DEFAULT_OWNER_USERNAME = "anil";

/**
 * `owner` and `user` live in `users`; `reader` is a self-registered account in
 * `reader_accounts` (see `reader-accounts.ts`). What each may read: `access.ts`.
 */
export type UserRole = AccessRole;
export type HashScheme = "scrypt" | "env-sha256";

/** Public shape. Never carries a password hash — see `users.ts`. */
export type ReaderUser = {
  id: string;
  username: string;
  workspaceId: string;
  role: UserRole;
  lastLoginAt: string | null;
  createdAt: string;
};

/** Case- and whitespace-insensitive so `  Anil ` and `anil` cannot become two accounts. */
export function normalizeUsername(raw: string): string {
  return raw.normalize("NFKC").trim().toLowerCase();
}

const USERNAME_PATTERN = /^[a-z0-9._-]+$/;

export const USERNAME_HINT =
  "3–32 karakter, örneğin ayse.okur. Türkçe harf (ç, ğ, ı, ö, ş, ü) ve boşluk olmaz; rakam, nokta, tire ve alt çizgi olur.";

const inWords = new Intl.ListFormat("tr", { type: "conjunction" });

/**
 * Names the very characters that are not allowed: the rule alone reads as if a Turkish
 * letter were just another small letter. Where only accents and spaces stand in the way,
 * it also gives the name without them.
 */
function characterProblem(username: string): string {
  // Lowercasing "İ" leaves a loose dot behind; the reader typed one letter.
  const typed = [...username.replaceAll("i\u0307", "İ")];
  const refused = [...new Set(typed.filter((char) => !USERNAME_PATTERN.test(char)))];
  const named = inWords.format(refused.map((char) => (/\s/.test(char) ? "boşluk" : `“${char}”`)));
  const plain = typed
    .join("")
    .replaceAll("ı", "i")
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/\s+/g, ".");
  const example = USERNAME_PATTERN.test(plain) ? `; örneğin ${plain} yaz` : "";
  return `Kullanıcı adında ${named} kullanılamaz${example}.`;
}

export const usernameSchema = z
  .string()
  .transform(normalizeUsername)
  .pipe(
    z
      .string()
      .min(3, "Kullanıcı adı en az 3 karakter olmalı.")
      .max(32, "Kullanıcı adı en fazla 32 karakter olabilir.")
      .superRefine((username, context) => {
        if (!username || USERNAME_PATTERN.test(username)) return;
        context.addIssue({ code: z.ZodIssueCode.custom, message: characterProblem(username) });
      }),
  );

/** What is wrong with a username as typed, as a sentence for the form; null when nothing is. */
export function usernameProblem(raw: string): string | null {
  const parsed = usernameSchema.safeParse(raw);
  if (parsed.success) return null;
  return parsed.error.issues[0]?.message ?? "Kullanıcı adı geçersiz.";
}

/** Deliberately short: this is a small private library, not a public sign-up. */
export const MIN_PASSWORD_LENGTH = 4;

export const passwordSchema = z
  .string()
  .min(MIN_PASSWORD_LENGTH, `Parola en az ${MIN_PASSWORD_LENGTH} karakter olmalı.`)
  .max(200, "Parola en fazla 200 karakter olabilir.");

/** The same for the password of an account the owner creates. */
export function passwordProblem(raw: string): string | null {
  const parsed = passwordSchema.safeParse(raw);
  return parsed.success ? null : (parsed.error.issues[0]?.message ?? "Parola geçersiz.");
}

export const createUserSchema = z.object({
  username: usernameSchema,
  password: passwordSchema,
});

/** The synthetic owner identity used when no database is configured. */
export function localOwnerUser(): ReaderUser {
  return {
    id: LOCAL_OWNER_USER_ID,
    username: ownerUsername(),
    workspaceId: OWNER_WORKSPACE_ID,
    role: "owner",
    lastLoginAt: null,
    createdAt: new Date(0).toISOString(),
  };
}

export function ownerUsername(): string {
  const configured = process.env.OWNER_USERNAME;
  if (!configured) return DEFAULT_OWNER_USERNAME;
  const normalized = normalizeUsername(configured);
  return usernameSchema.safeParse(normalized).success ? normalized : DEFAULT_OWNER_USERNAME;
}
