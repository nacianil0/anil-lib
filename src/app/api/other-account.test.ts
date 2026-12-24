// @vitest-environment node

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { AUTH_COOKIE_NAME, buildSignedSession } from "@/lib/auth/password-gate";

const mocks = vi.hoisted(() => ({
  database: vi.fn(),
  session: vi.fn(),
  sync: vi.fn(),
  reset: vi.fn(),
}));

vi.mock("@/lib/db/client", () => ({ getDatabaseClient: mocks.database }));
vi.mock("@/lib/auth/session-user", () => ({ getSessionUser: mocks.session }));
vi.mock("@/lib/reader-data/server/sync-service", () => ({ synchronizeReaderData: mocks.sync }));
vi.mock("@/lib/reader-data/server/reset-service", () => ({
  resetSeriesReadingProgress: mocks.reset,
  SeriesResetNotAllowedError: class extends Error {},
}));

const { POST: sync } = await import("./reader-sync/route");
const { POST: reset } = await import("./reader-reset/route");

const SECRET = "other-account-test-secret-of-32-characters";
const SIGNED_IN = "account-b";
const actor = { id: "00000000-0000-4000-8000-00000000000b", workspaceId: SIGNED_IN };

/** What a tab sends while the browser is signed in as `account-b`. */
async function request(path: string, body: unknown, tab?: string) {
  const cookie = await buildSignedSession(SECRET, { userId: actor.id, workspaceId: SIGNED_IN });
  return new NextRequest(`http://localhost${path}`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      origin: "http://localhost",
      host: "localhost",
      cookie: `${AUTH_COOKIE_NAME}=${cookie}`,
      ...(tab === undefined ? {} : { "x-reader-workspace": tab }),
    },
    body: JSON.stringify(body),
  });
}

beforeEach(() => {
  vi.clearAllMocks();
  vi.stubEnv("SITE_PASSWORD_SHA256", "a".repeat(64));
  vi.stubEnv("AUTH_COOKIE_SECRET", SECRET);
  vi.spyOn(console, "info").mockImplementation(() => {});
  mocks.database.mockReturnValue(vi.fn());
  mocks.session.mockResolvedValue(actor);
  mocks.sync.mockResolvedValue({ cursor: 1 });
  mocks.reset.mockResolvedValue({ reset: { seriesId: "ai", resetVersion: 1 }, progress: 0 });
});
afterEach(() => vi.unstubAllEnvs());

describe.each([
  { path: "/api/reader-sync", post: sync, body: { cursor: 0, operations: [] }, work: mocks.sync },
  { path: "/api/reader-reset", post: reset, body: { seriesId: "ai" }, work: mocks.reset },
])("$path from a tab that says whose reading it holds", ({ path, post, body, work }) => {
  it("turns a tab of another account away before anything is read or written", async () => {
    const response = await post(await request(path, body, "account-a"));
    expect(response.status).toBe(401);
    expect(response.headers.get("cache-control")).toBe("no-store");
    expect(mocks.database).not.toHaveBeenCalled();
    expect(work).not.toHaveBeenCalled();
  });

  it("serves the account's own tab, and one from before tabs said so", async () => {
    for (const tab of [SIGNED_IN, undefined]) {
      const response = await post(await request(path, body, tab));
      expect(response.status).toBe(200);
    }
    expect(work).toHaveBeenCalledTimes(2);
  });
});
