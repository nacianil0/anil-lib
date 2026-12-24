// @vitest-environment node

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  recordHit: vi.fn(),
  find: vi.fn(),
  setPassword: vi.fn(),
  hashPassword: vi.fn(),
}));
vi.mock("@/lib/db/client", () => ({ getDatabaseClient: () => ({}) }));
vi.mock("next/headers", () => ({ headers: async () => new Headers(), cookies: vi.fn() }));
vi.mock("@/lib/auth/session-cookie", () => ({ clearSessionCookie: vi.fn() }));
vi.mock("@/lib/auth/password", () => ({ hashPassword: mocks.hashPassword }));
vi.mock("@/lib/auth/rate-limit", async (original) => ({
  ...(await original<typeof import("@/lib/auth/rate-limit")>()),
  recordHit: mocks.recordHit,
}));
vi.mock("@/lib/auth/reader-accounts", () => ({
  findReaderCredentialsByUsername: mocks.find,
  setReaderPassword: mocks.setPassword,
}));

const { recoverAction } = await import("./actions");
const { hashRecoveryCode } = await import("@/lib/auth/recovery-code");

const PASSWORD = "uzun ve akılda kalan bir parola";
const CODE = "ABCDE-ABCDE-ABCDE-ABCDE-ABCDE";
const idle = { status: "idle" } as const;

const form = (fields: Record<string, string> = {}) => {
  const data = new FormData();
  const values = { username: "okur", code: CODE, password: PASSWORD, ...fields };
  for (const [name, value] of Object.entries(values)) data.set(name, value);
  return data;
};

beforeEach(() => {
  vi.stubEnv("PUBLIC_LAUNCH", "1");
  vi.stubEnv("SITE_PASSWORD_SHA256", "a".repeat(64));
  vi.stubEnv("AUTH_COOKIE_SECRET", "s".repeat(40));
  mocks.recordHit.mockResolvedValue(1);
  mocks.find.mockResolvedValue({
    id: "1",
    username: "okur",
    recoveryCodeHash: hashRecoveryCode(CODE),
  });
  mocks.setPassword.mockResolvedValue({ sessionVersion: 2, recoveryCode: "YENI" });
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.useRealTimers();
  vi.clearAllMocks();
});

describe("recoverAction", () => {
  it("judges the new password before it spends one of the attempts", async () => {
    expect(await recoverAction(idle, form({ password: "kısa" }))).toMatchObject({
      status: "error",
      field: "password",
    });
    expect(await recoverAction(idle, form({ confirm: "tutmayan" }))).toMatchObject({
      status: "error",
      field: "confirm",
    });
    expect(mocks.recordHit).not.toHaveBeenCalled();
  });

  it("does not need the password twice", async () => {
    expect(await recoverAction(idle, form())).toMatchObject({
      status: "recovered",
      recoveryCode: "YENI",
    });
    expect(mocks.recordHit).toHaveBeenCalledTimes(2);
  });

  it("answers an unknown name and a wrong code alike, for the same work", async () => {
    const wrongCode = await recoverAction(idle, form({ code: "00000-00000-00000-00000-00000" }));
    mocks.find.mockResolvedValue(null);
    const unknownName = await recoverAction(idle, form());
    expect(unknownName).toEqual(wrongCode);
    expect(wrongCode).toMatchObject({ status: "error", field: "code" });
    expect(mocks.hashPassword).toHaveBeenCalledTimes(2);
    expect(JSON.stringify(wrongCode)).not.toContain(PASSWORD);
  });

  it("says how long to wait", async () => {
    vi.useFakeTimers({ now: Date.parse("2026-12-23T10:18:00Z") });
    mocks.recordHit.mockResolvedValue(99);
    expect(await recoverAction(idle, form())).toMatchObject({
      message: "Çok fazla deneme oldu. 12 dakika sonra yeniden dene.",
    });
    expect(mocks.find).not.toHaveBeenCalled();
  });
});
