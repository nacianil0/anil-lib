import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { LOCAL_WORKSPACE_ID } from "@/lib/auth/access";
import { DEFAULT_PREFERENCES } from "@/lib/preferences/schema";
import { emptyReaderData } from "@/lib/reader-data/schema";
import { PREFERENCES_STORAGE_KEY, readerDataStorageKey } from "@/lib/reader/version";
import { PrivacyControls } from "./privacy-controls";

const LOCAL = readerDataStorageKey(LOCAL_WORKSPACE_ID);
const ACCOUNT = readerDataStorageKey("r:1");
const DARK = JSON.stringify({ ...DEFAULT_PREFERENCES, theme: "dark" });
const kept = (key: string) => window.localStorage.getItem(key);
const press = (name: string) => fireEvent.click(screen.getByRole("button", { name }));

beforeEach(() => {
  vi.stubGlobal("matchMedia", () => ({
    matches: false,
    addEventListener: () => {},
    removeEventListener: () => {},
  }));
  window.localStorage.clear();
  window.localStorage.setItem(LOCAL, "local");
  window.localStorage.setItem(ACCOUNT, "account");
  window.localStorage.setItem(PREFERENCES_STORAGE_KEY, DARK);
  window.localStorage.setItem("baska-site", "x");
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  Reflect.deleteProperty(Element.prototype, "scrollIntoView");
  document.documentElement.className = "";
});

describe("PrivacyControls", () => {
  it("deletes the reading kept here and can put it back", () => {
    render(<PrivacyControls signedIn={false} />);
    expect(screen.queryByRole("button", { name: "Geri al" })).toBeNull();

    press("Bu tarayıcıdaki okuma kayıtlarımı sil");
    expect([kept(LOCAL), kept(ACCOUNT)]).toEqual([null, null]);
    // How the text looks is another matter, with a button of its own.
    expect(kept(PREFERENCES_STORAGE_KEY)).toBe(DARK);
    expect(kept("baska-site")).toBe("x");

    press("Geri al");
    expect([kept(LOCAL), kept(ACCOUNT)]).toEqual(["local", "account"]);
    expect(screen.getByRole("status")).toHaveTextContent(/^Geri alındı\.$/);
    expect(screen.getByRole("status")).toHaveFocus();
    expect(screen.queryByRole("button", { name: "Geri al" })).toBeNull();
  });

  it("resets the settings on this very page, and back", () => {
    render(<PrivacyControls signedIn={false} />);
    expect(document.documentElement).toHaveClass("dark");
    press("Okuma ayarlarını sıfırla");
    expect(document.documentElement).not.toHaveClass("dark");
    expect(kept(PREFERENCES_STORAGE_KEY)).toBeNull();
    expect(kept(LOCAL)).toBe("local");
    press("Geri al");
    expect(screen.getByRole("status")).toHaveTextContent(/^Geri alındı\.$/);
    expect(document.documentElement).toHaveClass("dark");
    expect(kept(PREFERENCES_STORAGE_KEY)).toBe(DARK);
  });

  it("turning the memory off forgets, and can be undone too", () => {
    render(<PrivacyControls signedIn={false} />);
    const box = screen.getByRole("checkbox", { name: /kaldığım yeri bu tarayıcıda sakla/ });
    fireEvent.click(box);
    expect(box).not.toBeChecked();
    expect(kept(LOCAL)).toBeNull();
    press("Geri al");
    expect(screen.getByRole("status")).toHaveTextContent(/^Geri alındı\.$/);
    expect(box).toBeChecked();
    expect(kept(LOCAL)).toBe("local");
  });

  it("a second press takes nothing away: the first can still be undone", () => {
    render(<PrivacyControls signedIn={false} />);
    press("Bu tarayıcıdaki okuma kayıtlarımı sil");
    press("Bu tarayıcıdaki okuma kayıtlarımı sil");
    expect(screen.getByRole("status")).toHaveTextContent(
      /^Bu tarayıcıdaki okuma kayıtların silindi\.$/,
    );
    press("Geri al");
    expect([kept(LOCAL), kept(ACCOUNT)]).toEqual(["local", "account"]);
  });

  it("undoes one step at a time, and says which one is left", () => {
    render(<PrivacyControls signedIn={false} />);
    press("Bu tarayıcıdaki okuma kayıtlarımı sil");
    press("Okuma ayarlarını sıfırla");
    press("Geri al");
    expect(kept(PREFERENCES_STORAGE_KEY)).toBe(DARK);
    expect(kept(LOCAL)).toBeNull();
    expect(screen.getByRole("status")).toHaveTextContent(
      "Geri alındı. Bu tarayıcıdaki okuma kayıtların silindi.",
    );
    press("Geri al");
    expect(kept(LOCAL)).toBe("local");
    expect(screen.getByRole("status")).toHaveTextContent(/^Geri alındı\.$/);
    expect(screen.queryByRole("button", { name: "Geri al" })).toBeNull();
  });

  it("turning the memory back on does not cost the way back to what it forgot", () => {
    render(<PrivacyControls signedIn={false} />);
    const box = screen.getByRole("checkbox", { name: /kaldığım yeri bu tarayıcıda sakla/ });
    fireEvent.click(box);
    fireEvent.click(box);
    expect(box).toBeChecked();
    expect(screen.getByRole("status")).toHaveTextContent("Saklanmış olan okuma kaydın silindi.");
    press("Geri al");
    expect(box).toBeChecked();
    expect(kept(LOCAL)).toBe("local");
  });

  it("brings the outcome into view each time", () => {
    const seen = vi.fn();
    Element.prototype.scrollIntoView = seen;
    render(<PrivacyControls signedIn={false} />);
    expect(seen).not.toHaveBeenCalled();
    press("Bu tarayıcıdaki okuma kayıtlarımı sil");
    expect(seen).toHaveBeenCalledTimes(1);
    press("Bu tarayıcıdaki okuma kayıtlarımı sil");
    expect(seen).toHaveBeenCalledTimes(2);
    expect(seen.mock.contexts[0]).toContainElement(screen.getByRole("button", { name: "Geri al" }));
  });

  it("tells a signed-in reader that what they read without an account went as well", () => {
    const device = "11111111-1111-4111-8111-111111111111";
    const at = "2026-12-01T10:00:00.000Z";
    const read = (articleId: string) => ({
      articleId,
      headingId: null,
      scrollRatio: 0.4,
      anchor: null,
      completed: false,
      lastReadAt: at,
      clientUpdatedAt: at,
      deviceId: device,
      changeVersion: 0,
    });
    const local = JSON.stringify({
      ...emptyReaderData(LOCAL_WORKSPACE_ID, device),
      progress: { a: read("a"), "a~ozet": read("a~ozet"), b: read("b") },
    });
    window.localStorage.setItem(LOCAL, local);
    render(<PrivacyControls signedIn />);
    press("Bu tarayıcıdaki okuma kayıtlarımı sil");
    expect(screen.getByRole("status")).toHaveTextContent(
      /^Bu tarayıcıdaki okuma kayıtların silindi; hesapsız okuduğun 2 yazının kaydı da gitti\. Hesabındakiler duruyor\.$/,
    );
    press("Geri al");
    expect(kept(LOCAL)).toBe(local);
  });

  it("does not speak of reading without an account when there was none", () => {
    window.localStorage.removeItem(LOCAL);
    render(<PrivacyControls signedIn />);
    press("Bu tarayıcıdaki okuma kayıtlarımı sil");
    expect(screen.getByRole("status")).toHaveTextContent(
      /^Bu tarayıcıdaki okuma kayıtların silindi\. Hesabındakiler duruyor\.$/,
    );
  });

  it("offers a signed-in reader only what concerns them, and nothing to undo when nothing went", () => {
    window.localStorage.clear();
    render(<PrivacyControls signedIn />);
    expect(screen.queryByRole("checkbox")).toBeNull();
    press("Bu tarayıcıdaki okuma kayıtlarımı sil");
    expect(screen.getByRole("status")).toHaveTextContent("silinecek okuma kaydı yoktu");
    expect(screen.queryByRole("button", { name: "Geri al" })).toBeNull();
  });
});
