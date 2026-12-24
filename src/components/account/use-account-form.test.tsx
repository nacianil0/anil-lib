import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const act = vi.hoisted(() => vi.fn());
vi.mock("@/app/kayit/actions", () => ({ registerAction: act }));
vi.mock("@/app/hesap-kurtar/actions", () => ({ recoverAction: act }));
vi.mock("@/app/login/actions", () => ({ login: act }));
vi.mock("@/app/hesap/actions", () => ({
  changePasswordAction: act,
  newRecoveryCodeAction: act,
  deleteAccountAction: act,
}));

const { RegisterScreen } = await import("@/app/kayit/register-screen");
const { RecoverScreen } = await import("@/app/hesap-kurtar/recover-screen");
const { AccountForms } = await import("@/app/hesap/account-forms");
const { LoginForm } = await import("@/app/login/login-form");

const SECRET = "uzun ve akılda kalan bir parola";
const type = (name: string, value: string, form: HTMLFormElement) =>
  fireEvent.change(form.elements.namedItem(name) as HTMLInputElement, { target: { value } });
const formOf = (button: string) => screen.getByRole("button", { name: button, hidden: true });

/** Each form, filled in, and what it says when the server's answer never arrives. */
const FORMS = [
  {
    name: "sign-up",
    screen: <RegisterScreen issued="1" next="/" viewer={null} accountSeries="A" openSeries="B" />,
    button: "Hesap aç",
    fields: { username: "okur", password: SECRET },
    unanswered:
      "Yanıt gelmedi; hesabın açılmış olabilir. Önce aynı bilgilerle giriş yapmayı dene; girersen kurtarma kodunu Hesabım'dan alırsın.",
  },
  {
    name: "recovery",
    screen: <RecoverScreen available next="/" />,
    button: "Parolamı yenile",
    fields: { username: "okur", code: "ABCDE-12345-ABCDE-12345-ABCDE", password: SECRET },
    unanswered:
      "Yanıt gelmedi; parolan değişmiş olabilir. Önce yeni parolanla giriş yapmayı dene. Girersen kurtarma kodun da değişmiştir; yenisini göremediğin için Hesabım'dan bir tane daha al.",
  },
  {
    name: "password change",
    screen: <AccountForms username="okur" workspaceId="r:1" />,
    button: "Parolayı değiştir",
    fields: { current: "eski", password: SECRET },
    unanswered:
      "Yanıt gelmedi; parolan değişmiş olabilir. Önce çıkış yapıp yeni parolanla giriş yapmayı dene; olmazsa eski parolan geçerlidir.",
  },
  {
    name: "new recovery code",
    screen: <AccountForms username="okur" workspaceId="r:1" />,
    button: "Yeni kod oluştur",
    fields: { current: "eski" },
    unanswered:
      "Yanıt gelmedi; eski kodun geçersiz olmuş olabilir. Yeniden dene: yeni bir kod verilir.",
  },
  {
    name: "account deletion",
    screen: <AccountForms username="okur" workspaceId="r:1" />,
    button: "Hesabımı kalıcı olarak sil",
    fields: { current: "eski", confirmUsername: "okur" },
    unanswered:
      "Yanıt gelmedi; hesabın silinmiş olabilir. Önce sayfayı yenile: giriş ekranı açılırsa hesabın silinmiştir.",
  },
  {
    // Nothing is lost by signing in once more.
    name: "sign-in",
    screen: <LoginForm next="/" closed={false} />,
    button: "Giriş yap",
    fields: { username: "okur", password: SECRET },
    unanswered: "Bağlantı kurulamadı. Yazdıkların duruyor; yeniden dene.",
  },
];

let online = true;
let clock = 0;

beforeEach(() => {
  online = true;
  act.mockReset();
  vi.spyOn(navigator, "onLine", "get").mockImplementation(() => online);
  // The sign-up form waits until it has been open for two seconds.
  vi.spyOn(performance, "now").mockImplementation(() => (clock += 5_000));
});
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe.each(FORMS)("the $name form", ({ screen: shown, button, fields, unanswered }) => {
  function send() {
    render(shown);
    const form = formOf(button).closest("form")!;
    for (const [name, value] of Object.entries(fields)) type(name, value, form);
    fireEvent.submit(form);
    return form;
  }
  const alert = async () => (await screen.findByRole("alert", { hidden: true })).textContent;

  it("says what may have happened when the answer does not arrive, and what to try first", async () => {
    act.mockImplementation(async () => {
      // The connection that dropped with the answer may still be down by now.
      online = false;
      throw new TypeError("Failed to fetch");
    });
    const form = send();
    expect(await alert()).toBe(unanswered);
    expect(form.elements.namedItem("password") ?? form.elements.namedItem("current")).toHaveValue(
      "password" in fields ? fields.password : fields.current,
    );
  });

  it("says that nothing was sent when the browser was offline", async () => {
    online = false;
    act.mockRejectedValue(new TypeError("Failed to fetch"));
    send();
    await waitFor(() => expect(act).toHaveBeenCalled());
    expect(await alert()).toBe("Bağlantı kurulamadı. Yazdıkların duruyor; yeniden dene.");
  });
});
