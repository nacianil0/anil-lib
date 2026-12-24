// @vitest-environment node

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  authenticate: vi.fn(),
  issue: vi.fn(),
  clear: vi.fn(),
  isOverLimit: vi.fn(),
  recordHit: vi.fn(),
  redirect: vi.fn((target: string) => {
    throw new Error(`redirect:${target}`);
  }),
}));
vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));
vi.mock("next/headers", () => ({ headers: async () => new Headers(), cookies: vi.fn() }));
vi.mock("next/navigation", () => ({ redirect: mocks.redirect }));
vi.mock("@/lib/db/client", () => ({ getDatabaseClient: () => ({}) }));
vi.mock("@/lib/auth/authenticate", () => ({ authenticateUser: mocks.authenticate }));
vi.mock("@/lib/auth/session-cookie", () => ({
  issueSessionCookie: mocks.issue,
  clearSessionCookie: mocks.clear,
}));
vi.mock("@/lib/auth/rate-limit", async (original) => ({
  ...(await original<typeof import("@/lib/auth/rate-limit")>()),
  isOverLimit: mocks.isOverLimit,
  recordHit: mocks.recordHit,
}));

const { login, logout } = await import("./actions");
const idle = { status: "idle" } as const;

const form = (fields: Record<string, string> = {}) => {
  const data = new FormData();
  const values = { username: " Okur ", password: "gizli parola", next: "/guvenlik", ...fields };
  for (const [name, value] of Object.entries(values)) data.set(name, value);
  return data;
};

beforeEach(() => {
  vi.stubEnv("SITE_PASSWORD_SHA256", "a".repeat(64));
  vi.stubEnv("AUTH_COOKIE_SECRET", "s".repeat(40));
  mocks.isOverLimit.mockResolvedValue(false);
  mocks.authenticate.mockResolvedValue({ status: "invalid" });
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.useRealTimers();
  vi.clearAllMocks();
});

describe("login", () => {
  it("answers a wrong password in place: name and box kept, password not returned", async () => {
    const state = await login(idle, form({ remember: "on" }));
    expect(state).toEqual({
      status: "error",
      message: "Kullanıcı adı veya parola hatalı.",
      field: "password",
      username: " Okur ",
      remember: true,
    });
    // No address carries the name: nothing is redirected.
    expect(mocks.redirect).not.toHaveBeenCalled();
    expect(mocks.recordHit).toHaveBeenCalledTimes(2);
    expect(mocks.issue).not.toHaveBeenCalled();
  });

  it("signs in to the page that was asked for", async () => {
    mocks.authenticate.mockResolvedValue({
      status: "ok",
      user: { id: "1", workspaceId: "r:1" },
      sessionVersion: 3,
    });
    await expect(login(idle, form({ remember: "on" }))).rejects.toThrow("redirect:/guvenlik");
    expect(mocks.authenticate).toHaveBeenCalledWith("okur", "gizli parola", "a".repeat(64));
    expect(mocks.issue).toHaveBeenCalledWith(
      "s".repeat(40),
      { userId: "1", workspaceId: "r:1", sessionVersion: 3 },
      true,
    );
  });

  it("does not check a password while the door is closed", async () => {
    vi.useFakeTimers({ now: Date.parse("2026-12-23T10:18:00Z") });
    mocks.isOverLimit.mockResolvedValue(true);
    expect(await login(idle, form())).toMatchObject({
      message: "Çok fazla deneme oldu. 12 dakika sonra yeniden dene.",
    });
    expect(mocks.authenticate).not.toHaveBeenCalled();
  });

  it("says plainly that signing in is closed when the site is not set up", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.stubEnv("AUTH_COOKIE_SECRET", "");
    const state = await login(idle, form());
    expect(state).toMatchObject({ message: "Giriş şu anda kapalı. Daha sonra yeniden dene." });
  });
});

describe("logout", () => {
  it("leads to the front page, which says so", async () => {
    await expect(logout()).rejects.toThrow("redirect:/?notice=signed-out");
    expect(mocks.clear).toHaveBeenCalled();
  });
});
