import { readFile } from "node:fs/promises";
import {
  expect,
  test,
  type Browser,
  type BrowserContextOptions,
  type Page,
} from "@playwright/test";
import {
  chaptersOf,
  hydrated,
  leaveReading,
  LOCAL_KEY,
  reading,
  sidewaysOverflow,
  signIn,
  smallTargets,
} from "./series-helpers";

/**
 * Accounts from end to end: opening one, the recovery code, signing in and out, changing
 * and losing a password, deleting it all, and the owner's own screens. Everything here is
 * written to a real database, so it runs where a server with one is up.
 */
const PASSWORD = "uzun ve akılda kalan bir parola";
const NEW_PASSWORD = "bambaşka ama yine uzun bir parola";
const CODE = /^[0-9A-HJKMNP-TV-Z]{5}(-[0-9A-HJKMNP-TV-Z]{5}){4}$/;
const ACCOUNT_KEY = "anil-lib:reader-data:v2:r:";
const PHONE = { width: 375, height: 812 };
const FIRST = chaptersOf("series")[0];
const SECOND = chaptersOf("series")[1];
const BOUN = chaptersOf("series-boun")[0];
const SERIES = ["series", "series-boun", "series-guvenlik", "series-darbogaz"] as const;

test.setTimeout(120_000);

test.beforeEach(async ({ request }) => {
  const page = await (await request.get("/kayit")).text();
  test.skip(page.includes("Hesap açma şu anda kullanılamıyor"), "no database behind this server");
});

let made = 0;
/** A name nobody has taken, in this run or in an earlier one against the same database. */
const newName = (prefix = "okur") => `${prefix}-${Date.now().toString(36)}-${(made += 1)}`;

/** Someone else at another address: attempts are counted per address. */
async function person(browser: Browser, options: BrowserContextOptions = {}): Promise<Page> {
  const part = () => Math.floor(Math.random() * 254) + 1;
  const context = await browser.newContext({
    ...options,
    extraHTTPHeaders: { "x-real-ip": `10.${part()}.${part()}.${part()}` },
  });
  return context.newPage();
}

const main = (page: Page) => page.locator("main");
const heading = (page: Page) => page.getByRole("heading", { level: 1 });
const username = (page: Page) => page.getByLabel("Kullanıcı adı", { exact: true });
const password = (page: Page, label = "Parola") => page.getByLabel(label, { exact: true });
const button = (page: Page, name: string) => main(page).getByRole("button", { name, exact: true });

async function fillIn(page: Page, name: string, secret: string) {
  await username(page).fill(name);
  await password(page).fill(secret);
}

async function openForm(page: Page, address = "/kayit") {
  await page.goto(address);
  await hydrated(page, "main form");
}

/** Opens an account and stops at the step that shows its recovery code. */
async function openAccount(page: Page, name = newName(), next = "") {
  await openForm(page, next ? `/kayit?next=${encodeURIComponent(next)}` : "/kayit");
  await fillIn(page, name, PASSWORD);
  await button(page, "Hesap aç").click();
  await expect(heading(page)).toHaveText("Kurtarma kodunu kaydet");
  return { name, code: await shownCode(page) };
}

const codeOf = (page: Page) => page.getByRole("group", { name: "Kurtarma kodu" });

async function shownCode(page: Page) {
  const code = (await codeOf(page).innerText()).replace(/\s+/g, "");
  expect(code).toMatch(CODE);
  return code;
}

async function enter(page: Page, name: string, secret: string, next = "/") {
  await openForm(page, `/login?next=${encodeURIComponent(next)}`);
  await fillIn(page, name, secret);
  await button(page, "Giriş yap").click();
  await page.waitForURL((url) => !url.pathname.startsWith("/login"));
}

async function signOut(page: Page) {
  await page.goto("/hesap");
  await button(page, "Çıkış yap").click();
  await page.waitForURL((url) => url.pathname === "/");
}

/** One of the closed rows of /hesap, opened. */
async function openRow(page: Page, title: string) {
  await page.goto("/hesap");
  await hydrated(page, "main details form");
  await page.locator("summary", { hasText: title }).click();
  return page.locator("details[open]");
}

const session = async (page: Page) =>
  (await page.context().cookies()).find((cookie) => cookie.name === "anil_lib_auth");

const filledButtons = (page: Page) =>
  page.evaluate(
    () =>
      [...document.querySelectorAll<HTMLElement>("main a, main button")].filter(
        (element) =>
          element.classList.contains("bg-accent-fill") && element.getBoundingClientRect().width > 0,
      ).length,
  );

test.describe("opening an account", () => {
  test("every mistake is said at its own field and nothing typed is lost", async ({ browser }) => {
    const page = await person(browser);
    const name = newName();
    await openForm(page);
    const send = () => button(page, "Hesap aç").click();

    await send();
    await expect(username(page)).toHaveAttribute("aria-invalid", "true");
    await expect(username(page)).toBeFocused();

    await fillIn(page, "Çiğdem Okur", PASSWORD);
    await send();
    await expect(username(page)).toHaveAccessibleDescription(
      /“ç”, “ğ” ve boşluk kullanılamaz; örneğin cigdem\.okur yaz\./,
    );
    await expect(username(page)).toBeFocused();
    await expect(password(page)).toHaveValue(PASSWORD);

    await fillIn(page, name, "kısa");
    await expect(main(page).getByText("15 karakterin 4'ü")).toBeVisible();
    // Looking at what is being typed is not leaving the field; going elsewhere is.
    await main(page).getByRole("button", { name: "Göster: Parola" }).click();
    await expect(main(page).getByText("15 karakterin 4'ü")).toBeVisible();
    await username(page).click();
    await expect(password(page)).toHaveAttribute("aria-invalid", "true");
    await send();
    await expect(password(page)).toHaveAccessibleDescription(/en az 15 karakter/);
    await expect(password(page)).toBeFocused();
    await expect(password(page)).toHaveValue("kısa");
    await expect(username(page)).toHaveValue(name);

    await password(page).fill(`${name} benim parolam`);
    // Said while typing, before anything is sent.
    await expect(main(page).getByText("Parola kullanıcı adını içermemeli.").first()).toBeVisible();

    await password(page).fill("password password");
    await send();
    await expect(password(page)).toHaveAccessibleDescription(/sızıntı listelerinde/);

    await password(page).fill(PASSWORD);
    await expect(main(page).getByText("Uzunluk tamam").first()).toBeVisible();
    await username(page).fill("anil");
    await send();
    await expect(username(page)).toHaveAccessibleDescription(/kullanılamaz/);
    await expect(password(page)).toHaveValue(PASSWORD);

    // Five fixable mistakes later the right answer still opens the account.
    await username(page).fill(name);
    await send();
    await expect(heading(page)).toHaveText("Kurtarma kodunu kaydet");
  });

  test("a lost connection costs nothing that was typed", async ({ browser }) => {
    const { name, code } = await openAccount(await person(browser));
    const page = await person(browser, { viewport: PHONE });
    const failed = "Bağlantı kurulamadı. Yazdıkların duruyor; yeniden dene.";
    const offline = async (send: string) => {
      await page.context().setOffline(true);
      await button(page, send).click();
      await expect(main(page).getByRole("alert")).toHaveText(failed);
      await expect(button(page, send)).not.toHaveAttribute("aria-disabled", "true");
      await page.context().setOffline(false);
    };

    await openForm(page, "/hesap-kurtar");
    await username(page).fill(name);
    const codeField = page.getByLabel("Kurtarma kodu", { exact: true });
    await codeField.fill(code);
    await password(page, "Yeni parola").fill(NEW_PASSWORD);
    await offline("Parolamı yenile");
    await expect(username(page)).toHaveValue(name);
    await expect(codeField).toHaveValue(code);
    await expect(password(page, "Yeni parola")).toHaveValue(NEW_PASSWORD);
    await button(page, "Parolamı yenile").click();
    await expect(heading(page)).toHaveText("Kurtarma kodunu kaydet");

    await openForm(page, "/login");
    await fillIn(page, name, NEW_PASSWORD);
    await page.getByLabel(/Beni hatırla/).check();
    await offline("Giriş yap");
    await expect(username(page)).toHaveValue(name);
    await expect(password(page)).toHaveValue(NEW_PASSWORD);
    await expect(page.getByLabel(/Beni hatırla/)).toBeChecked();
    await button(page, "Giriş yap").click();
    await page.waitForURL((url) => url.pathname === "/");

    // What the last sending achieved is not said beside what this one did not.
    const row = await openRow(page, "Parolayı değiştir");
    const change = async (from: string, to: string) => {
      await row.getByLabel("Şu anki parola", { exact: true }).fill(from);
      await row.getByLabel("Yeni parola", { exact: true }).fill(to);
    };
    await change(NEW_PASSWORD, PASSWORD);
    await button(page, "Parolayı değiştir").click();
    await expect(row.getByText(/^Parolan değişti/)).toBeVisible();
    await change(PASSWORD, NEW_PASSWORD);
    await offline("Parolayı değiştir");
    await expect(row.getByText(/^Parolan değişti/)).toHaveCount(0);
    await expect(row.getByLabel("Yeni parola", { exact: true })).toHaveValue(NEW_PASSWORD);

    await page.context().clearCookies();
    await openForm(page);
    const other = newName();
    await fillIn(page, other, PASSWORD);
    await offline("Hesap aç");
    await expect(username(page)).toHaveValue(other);
    await expect(password(page)).toHaveValue(PASSWORD);
    await button(page, "Hesap aç").click();
    await expect(heading(page)).toHaveText("Kurtarma kodunu kaydet");
  });

  test("an answer that never arrives does not send the reader the wrong way", async ({
    browser,
  }) => {
    /** The server does the work of the next post to this page; its answer is lost on the way. */
    const loseAnswer = (page: Page, address: string) => {
      let lost = false;
      return page.route(
        (url) => url.pathname === address,
        async (route) => {
          if (lost || route.request().method() !== "POST") return route.fallback();
          lost = true;
          expect((await route.fetch()).status()).toBe(200);
          await route.abort("connectionreset");
        },
      );
    };
    const said = (page: Page) => main(page).getByRole("alert");

    const first = await person(browser);
    const name = newName();
    await openForm(first);
    await loseAnswer(first, "/kayit");
    await fillIn(first, name, PASSWORD);
    await button(first, "Hesap aç").click();
    await expect(said(first)).toContainText("hesabın açılmış olabilir. Önce aynı bilgilerle giriş");
    await enter(await person(browser), name, PASSWORD);

    const { name: other, code } = await openAccount(await person(browser));
    const page = await person(browser);
    await openForm(page, "/hesap-kurtar");
    await loseAnswer(page, "/hesap-kurtar");
    await username(page).fill(other);
    await page.getByLabel("Kurtarma kodu", { exact: true }).fill(code);
    await password(page, "Yeni parola").fill(NEW_PASSWORD);
    await button(page, "Parolamı yenile").click();
    await expect(said(page)).toContainText("Önce yeni parolanla giriş yapmayı dene.");
    await expect(said(page)).toContainText("Hesabım'dan bir tane daha al.");
    await enter(page, other, NEW_PASSWORD);

    const row = await openRow(page, "Parolayı değiştir");
    await loseAnswer(page, "/hesap");
    await row.getByLabel("Şu anki parola", { exact: true }).fill(NEW_PASSWORD);
    await row.getByLabel("Yeni parola", { exact: true }).fill(PASSWORD);
    await button(page, "Parolayı değiştir").click();
    await expect(said(page)).toContainText("Önce çıkış yapıp yeni parolanla giriş yapmayı dene");
    await signOut(page);
    await enter(page, other, PASSWORD);
  });

  test("a taken name is said at the name, with the focus on it", async ({ browser }) => {
    const { name } = await openAccount(await person(browser));
    const page = await person(browser);
    await openForm(page);
    await fillIn(page, name.toUpperCase(), PASSWORD);
    await button(page, "Hesap aç").click();
    await expect(username(page)).toHaveAccessibleDescription(/alınmış/);
    await expect(username(page)).toBeFocused();
    await expect(password(page)).toHaveValue(PASSWORD);
  });

  test("the password can be looked at before it is sent", async ({ browser }) => {
    const page = await person(browser, { viewport: PHONE });
    await openForm(page);
    await password(page).fill(PASSWORD);
    await expect(password(page)).toHaveAttribute("type", "password");
    const show = page.getByRole("button", { name: "Göster: Parola" });
    const box = (await show.boundingBox())!;
    expect(Math.min(box.width, box.height)).toBeGreaterThanOrEqual(44);
    await show.click();
    await expect(password(page)).toHaveAttribute("type", "text");
    await page.getByRole("button", { name: "Gizle: Parola" }).click();
    await expect(password(page)).toHaveAttribute("type", "password");
  });

  test("a form filled in at once waits its two seconds instead of failing", async ({ browser }) => {
    const page = await person(browser);
    await openForm(page);
    await fillIn(page, newName(), PASSWORD);
    await button(page, "Hesap aç").click();
    await expect(button(page, "Hesap açılıyor…")).toHaveAttribute("aria-disabled", "true");
    await expect(heading(page)).toHaveText("Kurtarma kodunu kaydet");
  });

  test("too many names asked for closes the door and says for how long", async ({ browser }) => {
    const { name } = await openAccount(await person(browser));
    const page = await person(browser);
    await openForm(page);
    for (let attempt = 0; attempt < 5; attempt += 1) {
      await fillIn(page, name, PASSWORD);
      await button(page, "Hesap aç").click();
      await expect(username(page)).toHaveAccessibleDescription(/alınmış/);
    }
    await username(page).fill(newName());
    await button(page, "Hesap aç").click();
    await expect(main(page).getByRole("alert")).toHaveText(
      /^Çok fazla deneme oldu\. \d+ dakika sonra yeniden dene\.$/,
    );
    await expect(password(page)).toHaveValue(PASSWORD);
  });

  test("says what an account opens and what stays in this browser", async ({ browser }) => {
    const page = await person(browser);
    await page.goto("/kayit");
    await expect(main(page)).toContainText("Güven Sınırı");
    await expect(main(page)).toContainText(
      "Hesapsız okudukların bu tarayıcıda kalır, hesaba geçmez.",
    );
    // The closed series is not advertised to someone who could not read it.
    await expect(main(page)).not.toContainText("Mülakat");
  });
});

test.describe("the recovery code", () => {
  test("is a step of its own, whole on a phone's first screen", async ({ browser }) => {
    const page = await person(browser, {
      viewport: PHONE,
      permissions: ["clipboard-read", "clipboard-write"],
      acceptDownloads: true,
    });
    const { name, code } = await openAccount(page, newName(), "/guvenlik");
    await expect(page).toHaveTitle("Kurtarma kodunu kaydet — Anıl Lib");
    await expect(heading(page)).toBeFocused();
    await expect(main(page).getByText("Hesabın var mı?")).toHaveCount(0);
    expect(await filledButtons(page)).toBe(1);

    const next = main(page).getByRole("link", { name: "Devam et", exact: true });
    const box = (await next.boundingBox())!;
    expect(box.y + box.height).toBeLessThanOrEqual(PHONE.height);
    // No group of five is broken over two lines.
    const broken = await codeOf(page).evaluate((element) => {
      const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
      let count = 0;
      while (walker.nextNode()) {
        const range = document.createRange();
        range.selectNodeContents(walker.currentNode);
        if (new Set([...range.getClientRects()].map((rect) => rect.top)).size > 1) count += 1;
      }
      return count;
    });
    expect(broken).toBe(0);
    expect(await smallTargets(page)).toEqual([]);

    await button(page, "Kopyala").click();
    await expect(button(page, "Kopyalandı")).toBeVisible();
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(code);
    const download = page.waitForEvent("download");
    await button(page, "Dosya olarak kaydet").click();
    const file = await download;
    expect(file.suggestedFilename()).toContain(name);
    // Opened months later, the file has to say which site it is for.
    const text = await readFile((await file.path())!, "utf8");
    expect(text).toContain(code);
    expect(text).toContain(`${new URL(page.url()).origin}/hesap-kurtar`);
    await expect(main(page).getByRole("status")).toHaveText("Dosya kaydedildi.");

    await next.click();
    await page.waitForURL("**/guvenlik");

    // Coming back finds no code, and says where another one is.
    await page.goto("/kayit");
    await expect(heading(page)).toHaveText(`${name} olarak giriş yaptın.`);
    await expect(main(page)).toContainText("Kodu kaydetmediysen Hesabım'dan yenisini al.");
  });

  test("brings back an account whose password is lost", async ({ browser }) => {
    const { name, code } = await openAccount(await person(browser));
    const page = await person(browser);
    await openForm(page, "/login?next=%2Fguvenlik");
    await main(page).getByRole("link", { name: "Parolamı unuttum" }).click();
    await page.waitForURL("**/hesap-kurtar?next=%2Fguvenlik");
    await hydrated(page, "main form");
    await expect(main(page)).toContainText(
      "Kodun yoksa hesabına dönülemez; yeni bir hesap açman gerekir.",
    );
    await expect(main(page).getByRole("link", { name: "site sahibine yaz" })).toHaveAttribute(
      "href",
      "/gizlilik#iletisim",
    );
    const codeField = page.getByLabel("Kurtarma kodu", { exact: true });
    await expect(codeField).toHaveAttribute("autocomplete", "off");

    await username(page).fill(name);
    await codeField.fill("ABCDE-12345");
    await password(page, "Yeni parola").fill(NEW_PASSWORD);
    await button(page, "Parolamı yenile").click();
    await expect(codeField).toHaveAccessibleDescription(/25 karakter/);
    await expect(codeField).toBeFocused();

    await codeField.fill("00000-00000-00000-00000-00000");
    await button(page, "Parolamı yenile").click();
    await expect(codeField).toHaveAccessibleDescription(/eşleşmedi/);
    await expect(codeField).toHaveValue("00000-00000-00000-00000-00000");
    await expect(password(page, "Yeni parola")).toHaveValue(NEW_PASSWORD);

    // Typed the way people type it back: small letters, no dashes.
    await codeField.fill(code.replaceAll("-", "").toLowerCase());
    await button(page, "Parolamı yenile").click();
    await expect(heading(page)).toHaveText("Kurtarma kodunu kaydet");
    await expect(page).toHaveTitle("Kurtarma kodunu kaydet — Anıl Lib");
    expect(await shownCode(page)).not.toBe(code);

    await main(page).getByRole("link", { name: "Devam et", exact: true }).click();
    await page.waitForURL("**/login?**");
    expect(page.url()).not.toContain(name);
    await expect(main(page).getByRole("status")).toContainText("Parolan değişti");
    await expect(username(page)).toHaveValue(name);
    await password(page).fill(NEW_PASSWORD);
    await button(page, "Giriş yap").click();
    await page.waitForURL("**/guvenlik");
  });
});

test.describe("signing in and out", () => {
  test("a wrong password costs only the password", async ({ browser }) => {
    const { name } = await openAccount(await person(browser));
    const page = await person(browser);
    await openForm(page, "/login?next=%2Fguvenlik");
    await fillIn(page, name, "yanlış bir parola");
    await page.getByLabel(/Beni hatırla/).check();
    await button(page, "Giriş yap").click();
    await expect(main(page).getByRole("alert")).toHaveText("Kullanıcı adı veya parola hatalı.");
    await expect(username(page)).toHaveValue(name);
    await expect(page.getByLabel(/Beni hatırla/)).toBeChecked();
    await expect(password(page)).toHaveValue("");
    await expect(password(page)).toBeFocused();
    expect(page.url()).not.toContain(name);
    expect(await session(page)).toBeUndefined();

    await password(page).fill(PASSWORD);
    await button(page, "Giriş yap").click();
    await page.waitForURL("**/guvenlik");
    expect((await session(page))!.expires).toBeGreaterThan(Date.now() / 1000 + 6 * 86_400);
  });

  test("a field ready to be typed in does not look like one at fault", async ({ browser }) => {
    const page = await person(browser);
    await openForm(page, "/login");
    await expect(username(page)).toBeFocused();
    const edge = () =>
      username(page).evaluate((element) => {
        const style = getComputedStyle(element);
        return [style.borderColor, style.boxShadow, style.outlineStyle].join(" ");
      });
    const ready = await edge();
    const accent = await button(page, "Giriş yap").evaluate(
      (element) => getComputedStyle(element).backgroundColor,
    );
    expect(ready).not.toContain(accent);
    await button(page, "Giriş yap").click();
    await expect(username(page)).toHaveAttribute("aria-invalid", "true");
    await expect.poll(edge).toContain(accent);
  });

  test("the button says it is working and cannot be pressed twice", async ({ browser }) => {
    const { name } = await openAccount(await person(browser));
    const page = await person(browser);
    await openForm(page, "/login");
    let posts = 0;
    await page.route("**/login", async (route) => {
      if (route.request().method() === "POST") {
        posts += 1;
        await new Promise((resolve) => setTimeout(resolve, 1200));
      }
      await route.continue();
    });
    await fillIn(page, name, PASSWORD);
    await button(page, "Giriş yap").click();
    const busy = button(page, "Giriş yapılıyor…");
    await expect(busy).toHaveAttribute("aria-disabled", "true");
    await busy.click({ force: true });
    await page.waitForURL((url) => url.pathname === "/");
    expect(posts).toBe(1);
  });

  test("signing out opens the front page, says so once and leads back in", async ({ browser }) => {
    const page = await person(browser);
    const { name } = await openAccount(page);
    await signOut(page);
    await expect(main(page).getByRole("status").first()).toHaveText("Çıkış yaptın.");
    await expect(heading(page)).toContainText("Yapay zekâyı sıfırdan");
    expect(await session(page)).toBeUndefined();
    await page.reload();
    await expect(main(page).getByText("Çıkış yaptın.")).toHaveCount(0);

    await enter(page, name, PASSWORD);
    await expect(page.getByRole("heading", { name: "Seriler", exact: true })).toBeVisible();
  });

  test("someone signed in finds no empty form", async ({ browser }) => {
    const page = await person(browser);
    const { name } = await openAccount(page);
    for (const address of [
      "/login?next=%2Fseri",
      "/kayit?next=%2Fseri",
      "/hesap-kurtar?next=%2Fseri",
    ]) {
      await page.goto(address);
      await expect(heading(page), address).toHaveText(`${name} olarak giriş yaptın.`);
      await expect(main(page).locator("form"), address).toHaveCount(0);
      await expect(main(page).getByRole("link", { name: "Okumaya dön" }), address).toHaveAttribute(
        "href",
        "/seri",
      );
      await expect(
        page.getByRole("banner").getByRole("link", { name: "Hesabım" }),
        address,
      ).toBeVisible();
    }
  });

  test("no address given as the way back leads to another site", async ({ browser }) => {
    const elsewhere = [
      "/\\evil.example/x",
      "/\t/evil.example/x",
      "/\n/evil.example/x",
      "/.//evil.example/x",
    ];
    const page = await person(browser);
    const { name } = await openAccount(page, newName(), elsewhere[0]);
    await expect(main(page).getByRole("link", { name: "Devam et", exact: true })).toHaveAttribute(
      "href",
      "/",
    );
    for (const next of elsewhere) {
      for (const form of ["/login", "/kayit", "/hesap-kurtar"]) {
        await page.goto(`${form}?next=${encodeURIComponent(next)}`);
        await expect(main(page).getByRole("link", { name: "Okumaya dön" })).toHaveAttribute(
          "href",
          "/",
        );
      }
    }

    // Sent before the page's script has run, the form is answered with a plain redirect.
    const plain = await person(browser, { javaScriptEnabled: false });
    await plain.goto(`/login?next=${encodeURIComponent(elsewhere[0])}`);
    await fillIn(plain, name, PASSWORD);
    const answer = plain.waitForResponse((response) => response.request().method() === "POST");
    await button(plain, "Giriş yap").click();
    expect((await answer).headers().location).toBe("/");
  });

  test("the sign-in page says why it was opened", async ({ browser }) => {
    const page = await person(browser);
    const closed = "Bu adres hesap istiyor ya da böyle bir sayfa yok.";
    for (const address of [
      "/boun",
      `/boun/${BOUN.slug}`,
      "/read",
      "/yonetim",
      "/boyle-bir-sayfa-yok",
    ]) {
      await page.goto(address);
      await expect(main(page).getByText(closed), address).toBeVisible();
      await expect(
        main(page).getByRole("link", { name: "Ana sayfaya dön" }),
        address,
      ).toHaveAttribute("href", "/");
    }
    await page.goto("/guvenlik");
    await expect(main(page)).toContainText(
      "Güven Sınırı serisini okumak için giriş yap ya da ücretsiz hesap aç.",
    );
    // Coming from an open page there is nothing to explain, only the way back to it.
    await page.goto(`/login?next=${encodeURIComponent(`/seri/${FIRST.slug}`)}`);
    await expect(main(page).getByText(closed)).toHaveCount(0);
    await expect(main(page).getByRole("link", { name: "Hesapsız okumaya dön" })).toHaveAttribute(
      "href",
      `/seri/${FIRST.slug}`,
    );
  });

  test("signing in again opens the chapter the way the link did", async ({ browser }) => {
    const page = await person(browser);
    const { name } = await openAccount(page);
    const elsewhere = await person(browser);
    await enter(elsewhere, name, PASSWORD);
    const row = await openRow(elsewhere, "Parolayı değiştir");
    await row.getByLabel("Şu anki parola", { exact: true }).fill(PASSWORD);
    await row.getByLabel("Yeni parola", { exact: true }).fill(NEW_PASSWORD);
    await row.getByRole("button", { name: "Parolayı değiştir" }).click();
    await expect(row.getByRole("status").filter({ hasText: "Parolan değişti" })).toBeVisible();

    // Here the cookie still looks good; only the chapter's page learns that it is not.
    const address = `/darbogaz/${chaptersOf("series-darbogaz")[0].slug}?gorunum=tam`;
    await page.goto(address);
    await page.waitForURL("**/login?**");
    await hydrated(page, "main form");
    await fillIn(page, name, NEW_PASSWORD);
    await button(page, "Giriş yap").click();
    await page.waitForURL((url) => url.pathname.startsWith("/darbogaz/"));
    const { pathname, search } = new URL(page.url());
    expect(`${pathname}${search}`).toBe(address);
  });

  test("what was read without an account is mentioned once, not counted", async ({ browser }) => {
    const page = await person(browser);
    await leaveReading(page, [
      reading(FIRST.articleId, 1),
      reading(`${SECOND.articleId}~ozet`, 0.4),
    ]);
    await openAccount(page);
    await main(page).getByRole("link", { name: "Devam et", exact: true }).click();
    const note =
      "Hesapsız okuduğun 2 yazının kaydı bu tarayıcıda, hesabından ayrı duruyor. Bir şey yapman gerekmez; çıkış yapınca onu yine bulursun.";
    await expect(main(page).getByText(note)).toBeVisible();
    await page.reload();
    await expect(page.getByRole("heading", { name: "Seriler", exact: true })).toBeVisible();
    await expect(main(page).getByText(note)).toHaveCount(0);
    expect(await page.evaluate((key) => localStorage.getItem(key), LOCAL_KEY)).not.toBeNull();
  });

  test("a chapter returned to says where the reading without an account is", async ({
    browser,
  }) => {
    const page = await person(browser);
    await leaveReading(page, [reading(FIRST.articleId, 0.4)]);
    await openAccount(page, newName(), `/seri/${FIRST.slug}`);
    await main(page).getByRole("link", { name: "Devam et", exact: true }).click();
    await page.waitForURL((url) => url.pathname === `/seri/${FIRST.slug}`);
    await expect(
      page.locator(".reader-float").getByText(/^Hesapsız okuduğun 1 yazının kaydı bu tarayıcıda/),
    ).toBeVisible();

    // The account cannot bring that reading back, so the button that deletes it says so first.
    await page.goto("/gizlilik");
    await expect(main(page).getByText(/hesapsız okuduklarının kaydı/)).toBeVisible();
    await button(page, "Bu tarayıcıdaki okuma kayıtlarımı sil").click();
    await expect(main(page).getByRole("status")).toContainText(
      "hesapsız okuduğun 1 yazının kaydı da gitti. Hesabındakiler duruyor.",
    );
  });
});

test.describe("the account page", () => {
  test("opens with what is read and signing out; the rest waits in closed rows", async ({
    browser,
  }) => {
    const page = await person(browser, { viewport: PHONE });
    const { name } = await openAccount(page);
    await page.goto("/hesap");
    await expect(main(page)).toContainText(name);
    await expect(main(page)).toContainText(
      "Bu hesapla Yapay Zekâ, Güven Sınırı ve Darboğaz serilerini okuyabilirsin.",
    );
    await expect(main(page)).not.toContainText("Mülakat");
    await expect(button(page, "Çıkış yap")).toBeVisible();
    await expect(page.locator("details[open]")).toHaveCount(0);
    await expect(main(page).getByRole("link", { name: "Kullanıcılar" })).toHaveCount(0);
    for (const row of ["Parolayı değiştir", "Yeni kurtarma kodu al", "Hesabı sil"]) {
      await page.locator("summary", { hasText: row }).click();
      await expect(page.locator("details[open]")).toHaveCount(1);
      expect(await smallTargets(page), row).toEqual([]);
      expect(await filledButtons(page), row).toBeLessThanOrEqual(1);
    }
  });

  test("changes the password, and ends every other session", async ({ browser }) => {
    const page = await person(browser);
    const { name } = await openAccount(page);
    const elsewhere = await person(browser);
    await enter(elsewhere, name, PASSWORD);

    const row = await openRow(page, "Parolayı değiştir");
    const current = row.getByLabel("Şu anki parola", { exact: true });
    const next = row.getByLabel("Yeni parola", { exact: true });
    const send = row.getByRole("button", { name: "Parolayı değiştir" });
    await current.fill("yanlış parola");
    await next.fill(NEW_PASSWORD);
    await send.click();
    await expect(current).toHaveAccessibleDescription(/eşleşmedi/);
    await expect(current).toBeFocused();
    await expect(next).toHaveValue(NEW_PASSWORD);

    await current.fill(PASSWORD);
    await next.fill(PASSWORD);
    await send.click();
    await expect(next).toHaveAccessibleDescription(/farklı olmalı/);

    await next.fill(NEW_PASSWORD);
    await send.click();
    await expect(row.getByRole("status").filter({ hasText: "Parolan değişti" })).toBeFocused();
    await expect(current).toHaveValue("");

    await elsewhere.goto("/hesap");
    expect(new URL(elsewhere.url()).pathname).toBe("/login");
    await enter(elsewhere, name, NEW_PASSWORD);
  });

  test("gives a new recovery code and voids the old one", async ({ browser }) => {
    const page = await person(browser);
    const { name, code } = await openAccount(page);
    const row = await openRow(page, "Yeni kurtarma kodu al");
    await row.getByLabel("Şu anki parola", { exact: true }).fill(PASSWORD);
    await row.getByRole("button", { name: "Yeni kod oluştur" }).click();
    await expect(codeOf(page)).toBeVisible();
    expect(await shownCode(page)).not.toBe(code);

    const other = await person(browser);
    await openForm(other, "/hesap-kurtar");
    await username(other).fill(name);
    await other.getByLabel("Kurtarma kodu", { exact: true }).fill(code);
    await password(other, "Yeni parola").fill(NEW_PASSWORD);
    await button(other, "Parolamı yenile").click();
    await expect(other.getByLabel("Kurtarma kodu", { exact: true })).toHaveAccessibleDescription(
      /eşleşmedi/,
    );
  });

  test("deletes the account with what this browser kept of it, and nothing else", async ({
    browser,
  }) => {
    const page = await person(browser);
    const { name } = await openAccount(page);
    await page.goto(`/seri/${FIRST.slug}`);
    await hydrated(page);
    const kept = () =>
      page.evaluate(
        (prefix) => Object.keys(localStorage).filter((key) => key.startsWith(prefix)),
        ACCOUNT_KEY,
      );
    await expect.poll(async () => (await kept()).length).toBe(1);
    await page.evaluate((prefix) => localStorage.setItem(`${prefix}baska`, "{}"), ACCOUNT_KEY);

    const row = await openRow(page, "Hesabı sil");
    const send = row.getByRole("button", { name: "Hesabımı kalıcı olarak sil" });
    // What cannot be taken back does not look like the other outlined buttons.
    const accent = await page
      .locator('a[href="/gizlilik"]')
      .first()
      .evaluate(() => {
        const probe = document.body.appendChild(document.createElement("span"));
        probe.className = "text-accent";
        const { color } = getComputedStyle(probe);
        probe.remove();
        return color;
      });
    await expect(send).toHaveCSS("color", accent);
    await expect(send).toHaveCSS("border-top-color", accent);
    const confirm = row.getByLabel(`Onaylamak için kullanıcı adını yaz: ${name}`);
    await row.getByLabel("Şu anki parola", { exact: true }).fill(PASSWORD);
    await confirm.fill("baska-biri");
    await send.click();
    await expect(confirm).toHaveAttribute("aria-invalid", "true");
    await expect(confirm).toBeFocused();
    await expect(row.getByLabel("Şu anki parola", { exact: true })).toHaveValue(PASSWORD);
    expect((await kept()).length).toBe(2);

    // The sign-in form takes the name in capitals; so does this one.
    await confirm.fill(name.toUpperCase());
    await send.click();
    await page.waitForURL((url) => url.pathname === "/");
    await expect(main(page).getByRole("status").first()).toHaveText(
      "Hesabın ve hesaba bağlı okuma verilerin silindi.",
    );
    expect(await kept()).toEqual([`${ACCOUNT_KEY}baska`]);
    expect(await session(page)).toBeUndefined();

    await openForm(page, "/login");
    await fillIn(page, name, PASSWORD);
    await button(page, "Giriş yap").click();
    await expect(main(page).getByRole("alert")).toHaveText("Kullanıcı adı veya parola hatalı.");
  });

  test("after the account is gone, says what reading without it left here", async ({ browser }) => {
    const page = await person(browser);
    await leaveReading(page, [reading(FIRST.articleId, 0.4)]);
    const { name } = await openAccount(page);
    const row = await openRow(page, "Hesabı sil");
    await row.getByLabel("Şu anki parola", { exact: true }).fill(PASSWORD);
    await row.getByLabel(`Onaylamak için kullanıcı adını yaz: ${name}`).fill(name);
    await row.getByRole("button", { name: "Hesabımı kalıcı olarak sil" }).click();
    await page.waitForURL((url) => url.pathname === "/");
    const notice = main(page).getByRole("status").first();
    await expect(notice).toHaveText(
      "Hesabın ve hesaba bağlı okuma verilerin silindi. Hesapsız okuduğun yazıların kaydı bu tarayıcıda duruyor; istersen Gizlilik ve çerezler sayfasından silebilirsin.",
    );
    await expect(notice).toBeFocused();
    await notice.getByRole("link", { name: "Gizlilik ve çerezler" }).click();
    await page.waitForURL("**/gizlilik#kontroller");
  });
});

test.describe("the owner's screens", () => {
  test("adds an account and starts its reading over", async ({ browser }) => {
    const owner = await person(browser, { viewport: PHONE });
    await signIn(owner, "/hesap");
    await expect(main(owner)).toContainText("bütün serileri ve arşivi");
    await main(owner).getByRole("link", { name: "Kullanıcılar" }).click();
    await owner.waitForURL("**/yonetim");
    await hydrated(owner, "main button");
    await expect(owner.locator('input[name="username"]')).toHaveCount(0);

    const name = newName("kisi");
    const add = button(owner, "Kullanıcı ekle");
    await add.click();
    await expect(username(owner)).toBeFocused();
    await button(owner, "Vazgeç").click();
    await expect(add).toBeFocused();
    await add.click();
    await fillIn(owner, name, "abc");
    await button(owner, "Kullanıcı oluştur").click();
    await expect(password(owner)).toHaveAccessibleDescription(/en az 4 karakter/);
    await expect(password(owner)).toBeFocused();
    await fillIn(owner, "anil", "abcd1234");
    await button(owner, "Kullanıcı oluştur").click();
    await expect(username(owner)).toHaveAccessibleDescription(/zaten var/);
    await expect(password(owner)).toHaveValue("abcd1234");
    await username(owner).fill(name);
    await button(owner, "Kullanıcı oluştur").click();
    await expect(main(owner).getByRole("status").filter({ hasText: name })).toBeFocused();
    await expect(owner.locator('input[name="password"]')).toHaveCount(0);

    // The new account reads, so there is something to start over.
    const user = await person(browser);
    await enter(user, name, "abcd1234", `/seri/${FIRST.slug}`);
    await hydrated(user);
    await user.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight / 2));
    await expect
      .poll(() =>
        user.evaluate(() => {
          const key = Object.keys(localStorage).find((k) =>
            k.startsWith("anil-lib:reader-data:v2:"),
          );
          const data = JSON.parse(localStorage.getItem(key ?? "") ?? "null");
          return Boolean(data?.lastSyncAt) && data.outbox.length === 0;
        }),
      )
      .toBe(true);
    await user.goto("/hesap");
    await expect(main(user)).toContainText("Bu hesapla bütün serileri okuyabilirsin.");
    await expect(main(user)).toContainText(
      "Bu hesabı site sahibi açtı. Parolası buradan değiştirilemez.",
    );
    await expect(main(user).locator("details")).toHaveCount(0);

    await owner.reload();
    const row = main(owner)
      .getByRole("listitem")
      .getByRole("link", { name: new RegExp(name) });
    expect((await row.boundingBox())!.height).toBeGreaterThanOrEqual(64);
    await row.click();
    await expect(heading(owner)).toHaveText(name);
    await expect(owner).toHaveTitle(`${name} — Anıl Lib`);
    await expect(main(owner).getByRole("listitem")).toHaveCount(1);
    await expect(main(owner).getByText(/^Açılmayan \d+ yazı$/)).toHaveCount(SERIES.length);

    const start = button(owner, "Okuma ilerlemesini sıfırla");
    await hydrated(owner, "main button");
    await start.click();
    await expect(main(owner)).toContainText(
      `${name} için bütün serilerdeki ilerleme silinir. Yer imleri ve vurgular, aşağıda seçmezsen kalır. Geri alınamaz.`,
    );
    await expect(button(owner, "Vazgeç")).toBeFocused();
    await owner.keyboard.press("Escape");
    await expect(start).toBeFocused();
    await start.click();
    await owner.waitForTimeout(600);
    await owner.context().setOffline(true);
    await button(owner, "Sıfırla").click();
    await expect(main(owner).getByRole("alert")).toHaveText(
      "Sıfırlanamadı. Bağlantını kontrol edip yeniden dene.",
    );
    await owner.context().setOffline(false);
    await button(owner, "Sıfırla").click();
    await expect(main(owner).getByRole("status").filter({ hasText: "Sıfırlandı" })).toBeVisible();
    await expect(main(owner).getByRole("listitem")).toHaveCount(0);
  });

  for (const width of [320, 375, 768, 1280]) {
    test(`nothing scrolls sideways at ${width}px`, async ({ browser }) => {
      const page = await person(browser, { viewport: { width, height: 812 } });
      await signIn(page, "/yonetim");
      expect(await sidewaysOverflow(page)).toBe(0);
      if (width < 768) {
        expect(await smallTargets(page)).toEqual([]);
      } else {
        // The table scrolls in its own frame, and the keyboard can reach it.
        await expect(page.getByRole("region", { name: "Hesaplar" })).toHaveAttribute(
          "tabindex",
          "0",
        );
      }
      await main(page).getByRole("link", { name: /^anil/ }).first().click();
      await page.waitForURL("**/yonetim/*");
      await expect(heading(page)).toHaveText("anil");
      expect(await sidewaysOverflow(page)).toBe(0);
      if (width < 768) expect(await smallTargets(page)).toEqual([]);
    });
  }
});

test.describe("closed and missing pages", () => {
  test("look the same in the tab and give nothing away", async ({ browser }) => {
    const page = await person(browser);
    await openAccount(page);
    const missing = [
      "/yonetim",
      "/yonetim/00000000-0000-4000-8000-00000000000a",
      "/read",
      "/boyle-bir-sayfa-yok",
      "/guvenlik/boyle-bir-yazi-yok",
      "/seri/boyle-bir-yazi-yok",
    ];
    for (const address of missing) {
      const response = await page.goto(address);
      expect(response!.status(), address).toBe(404);
      await expect(heading(page), address).toHaveText("Sayfa bulunamadı");
      await expect(page, address).toHaveTitle("Sayfa bulunamadı — Anıl Lib");
    }

    const invited =
      "Bu sayfa yalnız davetli hesaplara açık. Yapay Zekâ serisini hesapsız okuyabilirsin.";
    const seen: string[] = [];
    for (const address of ["/boun", `/boun/${BOUN.slug}`, "/boun/boyle-bir-yazi-yok"]) {
      const response = await page.goto(address);
      expect(response!.status(), address).toBe(404);
      await expect(main(page).getByText(invited), address).toBeVisible();
      await expect(page, address).toHaveTitle("Sayfa bulunamadı — Anıl Lib");
      const source = await response!.text();
      expect(source, address).not.toContain(BOUN.title);
      expect(source, address).not.toContain("Mülakat");
      seen.push(await main(page).innerText());
    }
    // A chapter that exists and one that does not answer in the same words.
    expect(new Set(seen).size).toBe(1);
  });

  test("an invited reader meets the ordinary page at a wrong address", async ({ browser }) => {
    const page = await person(browser);
    await signIn(page, "/boun/boyle-bir-yazi-yok");
    await expect(heading(page)).toHaveText("Sayfa bulunamadı");
    await expect(main(page)).not.toContainText("davetli");
  });
});

test.describe("the account's place in a chapter", () => {
  const address = `/seri/${FIRST.slug}?gorunum=tam`;

  /** Reads on with the wheel until the account holds the place, and says which share it is. */
  async function readOn(page: Page) {
    await page.goto(address);
    await hydrated(page);
    await expect(heldPlace(page)).resolves.toMatchObject({ known: true });
    await page.evaluate(() =>
      window.scrollTo(0, document.querySelector(".prose-reader")!.clientHeight * 0.3),
    );
    await expect.poll(async () => (await heldPlace(page)).ratio).toBeGreaterThan(0.2);
    await expect.poll(async () => (await heldPlace(page)).waiting).toBe(0);
    return (await heldPlace(page)).ratio;
  }

  const heldPlace = (page: Page) =>
    page.evaluate(
      async ({ prefix, unit }) => {
        const deadline = Date.now() + 10_000;
        for (;;) {
          const key = Object.keys(localStorage).find((name) => name.startsWith(prefix));
          const data = JSON.parse(localStorage.getItem(key ?? "") ?? "null");
          if (data?.lastSyncAt || Date.now() > deadline) {
            return {
              known: Boolean(data?.lastSyncAt),
              waiting: data?.outbox.length ?? 0,
              ratio: (data?.progress[unit]?.scrollRatio ?? 0) as number,
            };
          }
          await new Promise((resolve) => setTimeout(resolve, 50));
        }
      },
      { prefix: ACCOUNT_KEY, unit: FIRST.articleId },
    );

  /** Opens the chapter without an account and signs in from its own link. */
  async function signInFromChapter(page: Page, name: string) {
    await page.goto(address);
    await hydrated(page);
    await page.getByRole("link", { name: "Giriş yap", exact: true }).click();
    await page.waitForURL("**/login?**");
    await hydrated(page, "main form");
    await fillIn(page, name, PASSWORD);
    await button(page, "Giriş yap").click();
    await page.waitForURL((url) => url.pathname === `/seri/${FIRST.slug}`);
    await hydrated(page);
  }

  async function continues(page: Page) {
    await page.goto("/");
    await expect(main(page).getByText("Kaldığın yerden devam et").first()).toBeVisible();
  }

  test("survives signing in from the chapter on a new device", async ({ browser }) => {
    const old = await person(browser);
    const { name } = await openAccount(old);
    const ratio = await readOn(old);

    const fresh = await person(browser);
    await signInFromChapter(fresh, name);
    await expect(fresh.getByText("Kaldığın yerdesin")).toBeVisible();
    expect(await fresh.evaluate(() => window.scrollY)).toBeGreaterThan(300);
    await expect.poll(async () => (await heldPlace(fresh)).waiting).toBe(0);
    expect((await heldPlace(fresh)).ratio).toBeCloseTo(ratio, 1);
    await continues(fresh);
    await continues(old);
    expect((await heldPlace(old)).ratio).toBeGreaterThan(0.2);
  });

  test("survives signing in again after this browser's copy was deleted", async ({ browser }) => {
    const page = await person(browser);
    const { name } = await openAccount(page);
    const ratio = await readOn(page);
    await signOut(page);
    await page.goto("/gizlilik");
    await page.getByRole("button", { name: "Bu tarayıcıdaki okuma kayıtlarımı sil" }).click();
    await signInFromChapter(page, name);
    await expect(page.getByText("Kaldığın yerdesin")).toBeVisible();
    expect((await heldPlace(page)).ratio).toBeCloseTo(ratio, 1);
    await continues(page);
  });

  test("survives a first answer that never came", async ({ browser }) => {
    const old = await person(browser);
    const { name } = await openAccount(old);
    const ratio = await readOn(old);

    const fresh = await person(browser);
    let down = true;
    await fresh.route("**/api/reader-sync", (route) =>
      down ? route.fulfill({ status: 500, json: {} }) : route.continue(),
    );
    await signInFromChapter(fresh, name);
    await fresh.waitForTimeout(500);
    await fresh.mouse.move(600, 400);
    await fresh.mouse.wheel(0, 200);
    await fresh.waitForTimeout(500);
    down = false;
    await fresh.mouse.wheel(0, 50);
    // Reading had begun here, so the reader is asked rather than moved.
    await fresh.getByRole("button", { name: "Oraya git" }).click();
    await expect.poll(async () => (await heldPlace(fresh)).ratio).toBeCloseTo(ratio, 1);
    await expect.poll(async () => (await heldPlace(fresh)).waiting).toBe(0);
    // Reading on from there is recorded as ever.
    await fresh.mouse.wheel(0, 900);
    await expect.poll(async () => (await heldPlace(fresh)).ratio).toBeGreaterThan(ratio + 0.01);
  });
});

/** A chapter left open in a tab while something changes in another tab of the same browser. */
test.describe("a chapter left open", () => {
  const address = `/seri/${FIRST.slug}?gorunum=tam`;

  const store = (page: Page, prefix: string) =>
    page.evaluate((prefix) => {
      const key = Object.keys(localStorage).find((name) => name.startsWith(prefix));
      return key
        ? (JSON.parse(localStorage.getItem(key)!) as {
            progress: Record<string, { scrollRatio: number; completed: boolean }>;
            outbox: unknown[];
          })
        : null;
    }, prefix);

  async function openChapter(page: Page) {
    await page.goto(address);
    await hydrated(page);
  }

  /** Reads on a little; long enough for a throttled write and an answer. */
  async function readOn(page: Page) {
    await page.bringToFront();
    await page.mouse.move(700, 500);
    await page.mouse.wheel(0, 900);
    await page.waitForTimeout(1_500);
  }

  test("never carries one account's reading into another", async ({ browser }) => {
    const tab = await person(browser);
    const { name } = await openAccount(tab);
    await openChapter(tab);
    await readOn(tab);
    const mine = Object.keys((await store(tab, ACCOUNT_KEY))!.progress);
    expect(mine).toContain(FIRST.articleId);

    const other = await tab.context().newPage();
    await signOut(other);
    await openAccount(other);
    await readOn(tab);
    const held = await other.evaluate(async () => {
      const response = await fetch("/api/reader-sync", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ cursor: 0, resetVersion: null, operations: [] }),
      });
      return (await response.json()) as { changes: { progress: unknown[] } };
    });
    expect(held.changes.progress).toEqual([]);
    await expect(tab.getByText("Oturumun kapanmış").first()).toBeVisible();
    // What was read meanwhile waits for its own account.
    expect((await store(tab, ACCOUNT_KEY))!.outbox.length).toBeGreaterThan(0);
    await signOut(other);
    await enter(other, name, PASSWORD);
    await readOn(tab);
    await expect.poll(async () => (await store(tab, ACCOUNT_KEY))!.outbox.length).toBe(0);
  });

  test("says that the session has ended, and leads back in with nothing lost", async ({
    browser,
  }) => {
    const tab = await person(browser);
    const { name } = await openAccount(tab);
    await openChapter(tab);
    await readOn(tab);
    await signOut(await tab.context().newPage());
    await readOn(tab);
    await expect(tab.getByText("Oturumun kapanmış").first()).toBeVisible();
    const place = (await store(tab, ACCOUNT_KEY))!.progress[FIRST.articleId].scrollRatio;
    expect((await store(tab, ACCOUNT_KEY))!.outbox.length).toBeGreaterThan(0);

    await tab.getByRole("link", { name: "Giriş yap", exact: true }).first().click();
    await tab.waitForURL("**/login?**");
    await hydrated(tab, "main form");
    await fillIn(tab, name, PASSWORD);
    await button(tab, "Giriş yap").click();
    await tab.waitForURL((url) => url.pathname === `/seri/${FIRST.slug}`);
    await hydrated(tab);
    await expect.poll(async () => (await store(tab, ACCOUNT_KEY))!.outbox.length).toBe(0);
    expect((await store(tab, ACCOUNT_KEY))!.progress[FIRST.articleId].scrollRatio).toBeCloseTo(
      place,
      1,
    );
  });

  test("does not bring back a reading deleted, or no longer kept, elsewhere", async ({
    browser,
  }) => {
    const tab = await person(browser);
    await leaveReading(tab, [reading(SECOND.articleId, 1)]);
    await openChapter(tab);
    await readOn(tab);
    const settings = await tab.context().newPage();
    await settings.goto("/gizlilik");
    const remove = button(settings, "Bu tarayıcıdaki okuma kayıtlarımı sil");
    await expect(remove).toBeEnabled();
    await remove.click();
    await readOn(tab);
    expect(Object.keys((await store(tab, LOCAL_KEY))!.progress)).toEqual([FIRST.articleId]);

    await settings.bringToFront();
    await settings.getByRole("checkbox", { name: /kaldığım yeri bu tarayıcıda sakla/ }).uncheck();
    await readOn(tab);
    expect(await store(tab, LOCAL_KEY)).toBeNull();
    await tab.goto("/");
    expect(await store(settings, LOCAL_KEY)).toBeNull();
  });

  test("does not make the record of a deleted account again", async ({ browser }) => {
    const tab = await person(browser);
    const { name } = await openAccount(tab);
    await openChapter(tab);
    await readOn(tab);
    const account = await tab.context().newPage();
    const row = await openRow(account, "Hesabı sil");
    await row.getByLabel("Şu anki parola", { exact: true }).fill(PASSWORD);
    await row.getByLabel(`Onaylamak için kullanıcı adını yaz: ${name}`).fill(name);
    await row.getByRole("button", { name: "Hesabımı kalıcı olarak sil" }).click();
    await account.waitForURL((url) => url.pathname === "/");
    await expect.poll(() => store(account, ACCOUNT_KEY)).toBeNull();
    await readOn(tab);
    expect(await store(tab, ACCOUNT_KEY)).toBeNull();
    await expect(tab.getByText("Oturumun kapanmış").first()).toBeVisible();
    await tab.goto("/");
    expect(await store(account, ACCOUNT_KEY)).toBeNull();
  });
});

test.describe("what this browser keeps", () => {
  test("putting it back keeps what another tab read in between", async ({ browser }) => {
    const page = await person(browser);
    await leaveReading(page, [reading(SECOND.articleId, 0.4)]);
    await page.goto("/gizlilik");
    const remove = button(page, "Bu tarayıcıdaki okuma kayıtlarımı sil");
    await expect(remove).toBeEnabled();
    await remove.click();

    const chapter = await page.context().newPage();
    await chapter.goto(`/seri/${FIRST.slug}?gorunum=tam`);
    await hydrated(chapter);
    await chapter.mouse.move(700, 500);
    await chapter.mouse.wheel(0, 900);
    await chapter.waitForTimeout(1_000);
    const progress = () =>
      page.evaluate(
        (key) =>
          (
            JSON.parse(localStorage.getItem(key) ?? "null") as {
              progress: Record<string, { scrollRatio: number }>;
            } | null
          )?.progress ?? {},
        LOCAL_KEY,
      );
    const between = (await progress())[FIRST.articleId].scrollRatio;
    expect(between).toBeGreaterThan(0);

    await page.bringToFront();
    await button(page, "Geri al").click();
    await expect(main(page).getByRole("status")).toHaveText("Geri alındı.");
    expect(await progress()).toMatchObject({
      [FIRST.articleId]: { scrollRatio: between },
      [SECOND.articleId]: { scrollRatio: 0.4 },
    });
  });

  test("the policy page tells an account the owner added what the owner sees", async ({
    browser,
  }) => {
    const owner = await person(browser);
    await signIn(owner, "/yonetim");
    await hydrated(owner, "main button");
    await button(owner, "Kullanıcı ekle").click();
    const name = newName("kisi");
    await fillIn(owner, name, "abcd1234");
    await button(owner, "Kullanıcı oluştur").click();
    await expect(main(owner).getByRole("status").filter({ hasText: name })).toBeVisible();

    const user = await person(browser);
    await enter(user, name, "abcd1234", "/gizlilik");
    await expect(main(user)).toContainText("Site sahibinin gördükleri:");
    await expect(main(user)).not.toContainText("kendin silebilirsin");
    await main(user).getByRole("link", { name: "site sahibinden iste" }).click();
    await expect(user.locator("#iletisim")).toBeInViewport();
  });

  test("deleting it says so on screen, and pressing again does not cost the way back", async ({
    browser,
  }) => {
    for (const viewport of [{ width: 1366, height: 768 }, PHONE]) {
      const page = await person(browser, { viewport });
      await leaveReading(page, [reading(FIRST.articleId, 0.4)]);
      await page.goto("/gizlilik");
      const kept = () => page.evaluate((key) => window.localStorage.getItem(key), LOCAL_KEY);
      const before = await kept();
      const remove = button(page, "Bu tarayıcıdaki okuma kayıtlarımı sil");
      const undo = button(page, "Geri al");
      await expect(remove).toBeEnabled();
      await remove.click();
      await expect(undo).toBeInViewport({ ratio: 1 });
      await expect(main(page).getByRole("status")).toBeInViewport({ ratio: 1 });
      expect(await kept()).toBeNull();
      await remove.click();
      await expect(undo).toBeInViewport({ ratio: 1 });
      await undo.click();
      expect(await kept()).toBe(before);
    }
  });
});

test.describe("on a phone", () => {
  test("what the site keeps can be read without scrolling sideways", async ({ browser }) => {
    const page = await person(browser, { viewport: { width: 320, height: 640 } });
    await page.goto("/gizlilik");
    // The names a developer looks for wait closed; none of them is in the text itself.
    const technical = main(page).locator("details", { hasText: "Teknik ayrıntı" });
    await expect(technical).toHaveCount(3);
    expect(await main(page).innerText()).not.toMatch(
      /localStorage|HttpOnly|SHA-256|HMAC|scrypt|anil[-_]lib[:_]/,
    );
    for (const row of await technical.all()) await row.locator("summary").click();
    // While its arrow turns, a row is a pixel or two wider than itself.
    await page.evaluate(() =>
      Promise.all(document.getAnimations().map((animation) => animation.finished)),
    );
    await expect(main(page).getByText("anil-lib:reader-data:v2:local")).toBeVisible();
    const cut = await main(page).evaluate((element) =>
      [...element.querySelectorAll<HTMLElement>("*")]
        .filter((child) => child.clientWidth > 0 && child.scrollWidth > child.clientWidth + 1)
        .filter((child) => getComputedStyle(child).display !== "inline")
        .filter((child) => !child.classList.contains("sr-only"))
        .map((child) => child.tagName + child.innerText.slice(0, 40)),
    );
    expect(cut).toEqual([]);
  });

  const signedOut = ["/login", "/kayit", "/hesap-kurtar", "/gizlilik", "/seri/boyle-bir-yazi-yok"];

  test("every control is a finger wide and nothing runs off the page", async ({ browser }) => {
    const page = await person(browser, { viewport: PHONE });
    for (const address of signedOut) {
      await page.goto(address);
      expect(await smallTargets(page), address).toEqual([]);
    }
    await page.setViewportSize({ width: 320, height: 640 });
    for (const address of signedOut) {
      await page.goto(address);
      expect(await sidewaysOverflow(page), address).toBe(0);
    }
    await openAccount(page);
    expect(await sidewaysOverflow(page)).toBe(0);
    await page.goto("/hesap");
    expect(await sidewaysOverflow(page)).toBe(0);
  });

  test("twice the text size still fits the window", async ({ browser }) => {
    const page = await person(browser, { viewport: PHONE });
    await page.addInitScript(() => {
      document.addEventListener("DOMContentLoaded", () => {
        document.documentElement.style.fontSize = "200%";
      });
    });
    for (const address of ["/", "/seri", ...signedOut]) {
      await page.goto(address);
      expect(await sidewaysOverflow(page), address).toBe(0);
    }
    await signIn(page, "/hesap");
    for (const address of ["/hesap", "/yonetim", "/"]) {
      await page.goto(address);
      expect(await sidewaysOverflow(page), address).toBe(0);
    }
  });
});
