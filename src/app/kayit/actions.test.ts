// @vitest-environment node

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  database: vi.fn(),
  headers: vi.fn(),
  recordHit: vi.fn(),
  createReaderAccount: vi.fn(),
  issueSessionCookie: vi.fn(),
}));
vi.mock("@/lib/db/client", () => ({ getDatabaseClient: mocks.database }));
vi.mock("next/headers", () => ({ headers: mocks.headers, cookies: vi.fn() }));
vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));
vi.mock("@/lib/auth/rate-limit", async (original) => ({
  ...(await original<typeof import("@/lib/auth/rate-limit")>()),
  recordHit: mocks.recordHit,
}));
vi.mock("@/lib/auth/reader-accounts", async (original) => ({
  ...(await original<typeof import("@/lib/auth/reader-accounts")>()),
  createReaderAccount: mocks.createReaderAccount,
}));
vi.mock("@/lib/auth/session-cookie", () => ({
  issueSessionCookie: mocks.issueSessionCookie,
  clearSessionCookie: vi.fn(),
}));

const { registerAction } = await import("./actions");
const { recoverAction } = await import("../hesap-kurtar/actions");
const { issueFormToken } = await import("@/lib/auth/form-token");
const { DuplicateUsernameError } = await import("@/lib/auth/users");

const PASSWORD = "uzun ve akılda kalan bir parola";
const SECRET = "s".repeat(40);
const idle = { status: "idle" } as const;

const form = (fields: Record<string, string> = {}) => {
  const data = new FormData();
  const values = {
    username: "okur",
    password: PASSWORD,
    code: "00000-00000-00000-00000-00000",
    issued: issueFormToken(SECRET, Date.now() - 10_000),
    ...fields,
  };
  for (const [name, value] of Object.entries(values)) data.set(name, value);
  return data;
};

beforeEach(() => {
  vi.stubEnv("PUBLIC_LAUNCH", "1");
  vi.stubEnv("SITE_PASSWORD_SHA256", "a".repeat(64));
  vi.stubEnv("AUTH_COOKIE_SECRET", SECRET);
  mocks.database.mockReturnValue({ query: vi.fn(), transaction: vi.fn() });
  mocks.headers.mockResolvedValue(new Headers());
  mocks.recordHit.mockResolvedValue(1);
  mocks.createReaderAccount.mockResolvedValue({
    account: { id: "1", username: "okur", workspaceId: "r:1", sessionVersion: 1 },
    recoveryCode: "ABCDE-ABCDE-ABCDE-ABCDE-ABCDE",
  });
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.useRealTimers();
  vi.clearAllMocks();
});

describe("sign-up and recovery before the launch", () => {
  // Server actions answer through any path, so the closed middleware alone would not stop them.
  it("refuse without touching the database while PUBLIC_LAUNCH is unset", async () => {
    vi.stubEnv("PUBLIC_LAUNCH", "");

    expect(await registerAction(idle, form())).toMatchObject({
      status: "error",
      message: "Hesap açma şu anda kullanılamıyor.",
    });
    expect(await recoverAction(idle, form())).toMatchObject({
      status: "error",
      message: "Hesap kurtarma şu anda kullanılamıyor.",
    });
    expect(mocks.headers).not.toHaveBeenCalled();
    const sql = mocks.database.mock.results[0]?.value as { query: ReturnType<typeof vi.fn> };
    expect(sql.query).not.toHaveBeenCalled();
    expect(mocks.recordHit).not.toHaveBeenCalled();
  });
});

describe("sign-up", () => {
  it("counts only an attempt that would ask whether the name is taken", async () => {
    const fixable: Array<[Record<string, string>, string | undefined]> = [
      [{ username: "Çiğdem Okur" }, "username"],
      [{ username: "sahip" }, "username"],
      [{ password: "kısa" }, "password"],
      [{ password: "okur burada bir parola yazdı" }, "password"],
      [{ password: "password password" }, "password"],
      [{ confirm: "tutmayan başka bir parola" }, "confirm"],
      [{ issued: issueFormToken(SECRET) }, undefined],
      [{ website: "https://ornek.example" }, undefined],
    ];
    for (const [fields, field] of fixable) {
      const state = await registerAction(idle, form(fields));
      expect(state, JSON.stringify(fields)).toMatchObject({ status: "error" });
      expect("field" in state ? state.field : undefined).toBe(field);
    }
    expect(mocks.recordHit).not.toHaveBeenCalled();

    expect(await registerAction(idle, form())).toMatchObject({ status: "created" });
    // One for the address, one for all sign-ups together.
    expect(mocks.recordHit).toHaveBeenCalledTimes(2);
  });

  it("takes a form without the repeated password, and an older tab's with it", async () => {
    expect(await registerAction(idle, form())).toMatchObject({ status: "created" });
    expect(await registerAction(idle, form({ confirm: PASSWORD }))).toMatchObject({
      status: "created",
    });
  });

  it("counts a taken name and never sends a password back", async () => {
    mocks.createReaderAccount.mockRejectedValue(new DuplicateUsernameError());
    const state = await registerAction(idle, form());
    expect(state).toMatchObject({ status: "error", field: "username", username: "okur" });
    expect(mocks.recordHit).toHaveBeenCalledTimes(2);
    expect(JSON.stringify(state)).not.toContain(PASSWORD);
  });

  it("says how long the door stays closed, and asks the database nothing", async () => {
    vi.useFakeTimers({ now: Date.parse("2026-12-23T10:18:00Z") });
    mocks.recordHit.mockResolvedValue(6);
    expect(await registerAction(idle, form())).toMatchObject({
      status: "error",
      message: "Çok fazla deneme oldu. 42 dakika sonra yeniden dene.",
    });
    expect(mocks.createReaderAccount).not.toHaveBeenCalled();
  });

  it("stays closed when attempts cannot be counted", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    mocks.recordHit.mockRejectedValue(new Error("no table"));
    expect(await registerAction(idle, form())).toMatchObject({ status: "error" });
    expect(mocks.createReaderAccount).not.toHaveBeenCalled();
  });
});
