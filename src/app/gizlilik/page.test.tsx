import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { AccessRole } from "@/lib/auth/access";

const viewer = vi.hoisted(() => ({ role: null as string | null }));
vi.mock("@/lib/auth/session-user", () => ({
  getSessionUser: async () => (viewer.role ? { role: viewer.role } : null),
}));

const { default: PrivacyPage } = await import("./page");

async function open(role: AccessRole | null) {
  viewer.role = role;
  render(await PrivacyPage());
  return screen.getByRole("main");
}

beforeEach(() => vi.stubGlobal("scrollTo", vi.fn()));
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("what the policy page says about the account", () => {
  it("tells whoever the site owner added what the owner sees, and whom to ask to delete it", async () => {
    const main = await open("user");
    expect(main).toHaveTextContent("Hesabını site sahibi açtı");
    const seen = screen.getByText("Site sahibinin gördükleri:").closest("li")!;
    // The facts of `/yonetim/[userId]`, and the texts its queries never select.
    for (const fact of [
      "hangi yazıyı açtığını",
      "ne zaman ve ne kadarını okuduğunu",
      "bitirdiklerini",
      "şu an okuduğunu",
      "son girişini",
      "yer imi ve işaret sayını",
      "okuma kaydını sıfırlayabilir",
      "İşaretlediğin metinler ona gösterilmez",
    ])
      expect(seen).toHaveTextContent(fact);
    expect(main).toHaveTextContent("silinmesini site sahibinden iste");
    expect(
      within(main)
        .getAllByRole("link")
        .some((link) => link.getAttribute("href") === "#iletisim"),
    ).toBe(true);
    for (const untrue of [
      "istediğin an silebilirsin",
      "Hesabını silersen",
      "sayfasındaki silme işlemi",
      "kendin silebilirsin",
      "kimseyle paylaşılmaz",
      "kurtarma kodun",
      "son parola değişikliği",
    ])
      expect(main).not.toHaveTextContent(untrue);
  });

  it.each([null, "reader", "owner"] as const)("tells %s what it always did", async (role) => {
    const main = await open(role);
    for (const said of [
      "saklanır; hesabını istediğin an silebilirsin.",
      "Hesabını silersen sildiğin tarayıcıdaki kopya da silinir.",
      "“Hesabım” sayfasındaki silme işlemi hesabı ve ona bağlı bütün okuma bilgilerini tek seferde, kalıcı olarak siler.",
      "Hesabını ve okuma bilgilerini kendin silebilirsin; tarayıcındaki bilgiler zaten yalnızca senin elinde.",
      "satılmaz, kimseyle paylaşılmaz.",
      "son giriş ve son parola değişikliği zamanları",
    ])
      expect(main).toHaveTextContent(said);
    expect(main).not.toHaveTextContent("Site sahibinin gördükleri");
  });
});
