import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { LOCAL_WORKSPACE_ID } from "@/lib/auth/access";
import { DEFAULT_PREFERENCES } from "@/lib/preferences/schema";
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
    expect(screen.getByRole("status")).toHaveTextContent("Geri alındı.");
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
    expect(box).toBeChecked();
    expect(kept(LOCAL)).toBe("local");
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
