// @vitest-environment node

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { AUTH_COOKIE_NAME, buildSignedSession } from "@/lib/auth/password-gate";
import { middleware } from "./middleware";

const SECRET = "middleware-test-secret-of-32-characters-or-more";
const session = { userId: "00000000-0000-4000-8000-00000000000b", workspaceId: "reader" };

const ask = (path: string, cookie?: string) =>
  middleware(
    new NextRequest(`http://localhost${path}`, {
      headers: cookie ? { cookie: `${AUTH_COOKIE_NAME}=${cookie}` } : {},
    }),
  );

beforeEach(() => {
  vi.stubEnv("SITE_PASSWORD_SHA256", "a".repeat(64));
  vi.stubEnv("AUTH_COOKIE_SECRET", SECRET);
  vi.stubEnv("PUBLIC_LAUNCH", "1");
});
afterEach(() => vi.unstubAllEnvs());

describe("a request without a session", () => {
  const expired = () => buildSignedSession(SECRET, session, Date.now() - 60_000, 30);

  it.each(["/api/reader-sync", "/api/reader-reset"])(
    "%s is told so in an answer the reader's page can read",
    async (path) => {
      for (const cookie of [undefined, "bozuk", await expired()]) {
        const response = await ask(path, cookie);
        expect(response.status).toBe(401);
        expect(await response.json()).toEqual({ error: "unauthorized" });
        expect(response.headers.get("cache-control")).toBe("no-store");
        expect(response.headers.get("location")).toBeNull();
      }
    },
  );

  it("is told so too where no session can be checked", async () => {
    vi.stubEnv("AUTH_COOKIE_SECRET", "");
    const response = await ask("/api/reader-sync");
    expect(response.status).toBe(401);
    expect(response.headers.get("location")).toBeNull();
  });

  it("opens the sign-in page when it was for a page, and leads back to it", async () => {
    for (const cookie of [undefined, await expired()]) {
      const response = await ask("/guvenlik?x=1", cookie);
      expect(response.status).toBe(307);
      const target = new URL(response.headers.get("location")!);
      expect(target.pathname).toBe("/login");
      expect(target.searchParams.get("next")).toBe("/guvenlik?x=1");
    }
  });
});

it("lets a signed-in request through to the API", async () => {
  const response = await ask("/api/reader-sync", await buildSignedSession(SECRET, session));
  expect(response.headers.get("x-middleware-next")).toBe("1");
});
