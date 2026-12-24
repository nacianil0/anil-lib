// @vitest-environment node

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  verifyPassword: vi.fn(),
  setPassword: vi.fn(),
  deleteAccount: vi.fn(),
  recordHit: vi.fn(),
  role: "reader",
}));
vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));
vi.mock("next/headers", () => ({
  headers: async () => new Headers(),
  cookies: async () => ({ get: () => undefined }),
}));
vi.mock("next/navigation", () => ({
  redirect: (target: string) => {
    throw new Error(`redirect:${target}`);
  },
}));
vi.mock("@/lib/db/client", () => ({ getDatabaseClient: () => ({}) }));
vi.mock("@/lib/auth/session-user", () => ({
  getSessionUser: async () => ({ id: "1", username: "okur", role: mocks.role }),
}));
vi.mock("@/lib/auth/password", () => ({ verifyPassword: mocks.verifyPassword }));
vi.mock("@/lib/auth/session-cookie", () => ({
  issueSessionCookie: vi.fn(),
  clearSessionCookie: vi.fn(),
}));
vi.mock("@/lib/auth/rate-limit", async (original) => ({
  ...(await original<typeof import("@/lib/auth/rate-limit")>()),
  isOverLimit: async () => false,
  recordHit: mocks.recordHit,
}));
vi.mock("@/lib/auth/reader-accounts", () => ({
  findReaderCredentialsById: async () => ({
    id: "1",
    username: "okur",
    workspaceId: "r:1",
    passwordHash: "hash",
  }),
  setReaderPassword: mocks.setPassword,
  deleteReaderAccount: mocks.deleteAccount,
  replaceRecoveryCode: vi.fn(),
}));

const { changePasswordAction, deleteAccountAction } = await import("./actions");
const idle = { status: "idle" } as const;
const CURRENT = "uzun ve akılda kalan bir parola";
const NEXT = "bambaşka ama yine uzun bir parola";

const form = (fields: Record<string, string>) => {
  const data = new FormData();
  for (const [name, value] of Object.entries({ current: CURRENT, ...fields }))
    data.set(name, value);
  return data;
};

beforeEach(() => {
  vi.stubEnv("SITE_PASSWORD_SHA256", "a".repeat(64));
  vi.stubEnv("AUTH_COOKIE_SECRET", "s".repeat(40));
  mocks.role = "reader";
  mocks.verifyPassword.mockImplementation(async (typed: string) => typed === CURRENT);
  mocks.setPassword.mockResolvedValue({ sessionVersion: 2, recoveryCode: null });
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.clearAllMocks();
});

describe("changePasswordAction", () => {
  it("ties every refusal to the field it is about", async () => {
    expect(await changePasswordAction(idle, form({ current: "x", password: NEXT }))).toMatchObject({
      status: "error",
      field: "current",
    });
    for (const password of ["kısa", "okur burada bir parola yazdı", CURRENT]) {
      expect(await changePasswordAction(idle, form({ password }))).toMatchObject({
        status: "error",
        field: "password",
      });
    }
    expect(
      await changePasswordAction(idle, form({ password: NEXT, confirm: "tutmayan" })),
    ).toMatchObject({ status: "error", field: "confirm" });
    expect(mocks.setPassword).not.toHaveBeenCalled();
  });

  it("does not need the new password twice", async () => {
    expect(await changePasswordAction(idle, form({ password: NEXT }))).toMatchObject({
      status: "done",
    });
  });
});

describe("deleteAccountAction", () => {
  it("takes the name as the sign-in form does", async () => {
    await expect(deleteAccountAction(idle, form({ confirmUsername: " OKUR " }))).rejects.toThrow(
      "redirect:/?notice=deleted",
    );
    expect(mocks.deleteAccount).toHaveBeenCalledTimes(1);
  });

  it("deletes nothing for another name, a wrong password or another kind of account", async () => {
    expect(await deleteAccountAction(idle, form({ confirmUsername: "baska" }))).toMatchObject({
      status: "error",
      field: "confirmUsername",
    });
    expect(
      await deleteAccountAction(idle, form({ current: "x", confirmUsername: "okur" })),
    ).toMatchObject({ status: "error", field: "current" });
    mocks.role = "user";
    expect(await deleteAccountAction(idle, form({ confirmUsername: "okur" }))).toMatchObject({
      status: "error",
    });
    expect(mocks.deleteAccount).not.toHaveBeenCalled();
  });
});
