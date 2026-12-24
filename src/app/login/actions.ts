"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { authenticateUser } from "@/lib/auth/authenticate";
import { clientIpFrom } from "@/lib/auth/client-ip";
import { getGateConfig, safeNextPath } from "@/lib/auth/password-gate";
import {
  bucketKey,
  isOverLimit,
  RATE_LIMITS,
  recordHit,
  tooManyAttempts,
} from "@/lib/auth/rate-limit";
import { clearSessionCookie, issueSessionCookie } from "@/lib/auth/session-cookie";
import { normalizeUsername } from "@/lib/auth/user-schema";
import { getDatabaseClient } from "@/lib/db/client";
import { LOGIN_CLOSED, type LoginState } from "./login-state";

/**
 * Failed sign-ins are counted per address and per username (whether or not that
 * username exists, so the limit itself reveals nothing). A broken counter must not
 * lock everyone out, so a limiter failure is logged and the attempt goes ahead; the
 * table exists from migration 0006 on, which runs before every deploy.
 */
async function throttleState(username: string, ip: string, secret: string) {
  const sql = getDatabaseClient();
  if (!sql) return { limited: false, recordFailure: async () => {} };
  const ipKey = bucketKey(RATE_LIMITS.loginIp, ip, secret);
  const accountKey = bucketKey(RATE_LIMITS.loginAccount, username, secret);
  let limited = false;
  try {
    const [ipOver, accountOver] = await Promise.all([
      isOverLimit(sql, ipKey, RATE_LIMITS.loginIp),
      isOverLimit(sql, accountKey, RATE_LIMITS.loginAccount),
    ]);
    limited = ipOver || accountOver;
  } catch (error) {
    console.error("[auth] login limiter unavailable", error);
  }
  return {
    limited,
    recordFailure: async () => {
      try {
        await Promise.all([
          recordHit(sql, ipKey, RATE_LIMITS.loginIp),
          recordHit(sql, accountKey, RATE_LIMITS.loginAccount),
        ]);
      } catch (error) {
        console.error("[auth] login limiter unavailable", error);
      }
    },
  };
}

/**
 * Signs in, or answers in place: the name and the box go back to the form in the answer,
 * never in an address, and the password goes nowhere.
 */
export async function login(_previous: LoginState, formData: FormData): Promise<LoginState> {
  const username = formData.get("username");
  const password = formData.get("password");
  const remember = formData.get("remember") === "on";
  const next = safeNextPath(formData.get("next")?.toString());
  const config = getGateConfig();

  const refuse = (message: string, field?: "password"): LoginState => ({
    status: "error",
    message,
    ...(field ? { field } : {}),
    ...(typeof username === "string" ? { username: username.slice(0, 64) } : {}),
    remember,
  });
  const wrongPair = () => refuse("Kullanıcı adı veya parola hatalı.", "password");

  if (!config) return refuse(LOGIN_CLOSED);
  if (typeof username !== "string" || typeof password !== "string") return wrongPair();

  const normalized = normalizeUsername(username);
  const throttle = await throttleState(
    normalized,
    clientIpFrom(await headers()),
    config.cookieSecret,
  );
  if (throttle.limited) {
    // Both limits run over the same window.
    return refuse(tooManyAttempts(RATE_LIMITS.loginAccount));
  }

  const result = await authenticateUser(normalized, password, config.passwordHash);

  if (result.status === "unavailable") {
    return refuse("Giriş şu anda yapılamıyor. Birazdan yeniden dene.");
  }
  if (result.status !== "ok") {
    await throttle.recordFailure();
    return wrongPair();
  }

  await issueSessionCookie(
    config.cookieSecret,
    {
      userId: result.user.id,
      workspaceId: result.user.workspaceId,
      ...(result.sessionVersion !== undefined ? { sessionVersion: result.sessionVersion } : {}),
    },
    remember,
  );

  // Drop anything the previous account rendered so a switch inside one tab cannot
  // serve their pages from the router cache.
  revalidatePath("/", "layout");
  redirect(next);
}

/** Ends the session on the front page, which anyone may read and which says so. */
export async function logout(): Promise<void> {
  await clearSessionCookie();
  revalidatePath("/", "layout");
  redirect("/?notice=signed-out");
}
