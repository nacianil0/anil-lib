import { createRef } from "react";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ReaderPreferencesProvider } from "@/lib/preferences/use-reader-preferences";
import { ReaderDataProvider } from "@/lib/reader-data/use-reader-data";
import type { ReadingView } from "@/lib/reader-data/reading-unit";
import { emptyReaderData } from "@/lib/reader-data/schema";
import { ReaderTools } from "./reader-tools";

vi.mock("next/navigation", () => ({ usePathname: () => "/seri/yazi-2" }));

let phone = false;

const DEVICE = "11111111-1111-4111-8111-111111111111";

function withPlace(articleId: string) {
  const now = "2026-12-01T10:00:00.000Z";
  return {
    ...emptyReaderData("test-workspace", DEVICE),
    savedPlaces: {
      [articleId]: {
        articleId,
        headingId: "bir",
        scrollRatio: 0.4,
        anchor: null,
        previewText: "Bir paragraf",
        clientUpdatedAt: now,
        deviceId: DEVICE,
        deletedAt: null,
        changeVersion: 0,
      },
    },
  };
}

const chapter = (order: number) => ({
  articleId: `article-${order}`,
  slug: `yazi-${order}`,
  title: `Yazı ${order}`,
  readingOrder: order,
});

function setup(view: ReadingView = "tam", mode: "local" | "account" = "local") {
  const textRef = createRef<HTMLDivElement>();
  const frameRef = createRef<HTMLElement>();
  const onGoToHeading = vi.fn();
  const onSavePlace = vi.fn();
  render(
    <ReaderPreferencesProvider>
      <ReaderDataProvider workspaceId="test-workspace" mode={mode}>
        <ReaderTools
          view={view}
          articleId="article-1"
          textRef={textRef}
          frameRef={frameRef}
          activeHeadingId="iki"
          isPagedAvailable={!phone}
          isPaged={false}
          onGoToHeading={onGoToHeading}
          onJumpToPlace={vi.fn()}
          onJumpToTarget={vi.fn()}
          onSavePlace={onSavePlace}
          chapters={[chapter(1), chapter(2)]}
          basePath="/seri"
        />
        <main ref={frameRef}>
          <div ref={textRef}>
            <h2 id="bir">Birinci bölüm</h2>
            <h3 id="iki">İkinci başlık</h3>
          </div>
        </main>
      </ReaderDataProvider>
    </ReaderPreferencesProvider>,
  );
  return { onGoToHeading, onSavePlace };
}

const button = (name: string) => screen.getByRole("button", { name });
const panel = (name: string) => screen.queryByRole("dialog", { name });

beforeEach(() => {
  window.localStorage.clear();
  window.history.replaceState(null, "", "/seri/yazi-2");
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: query.includes("max-width") ? phone : !phone,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  })) as unknown as typeof window.matchMedia;
});
afterEach(() => {
  cleanup();
  phone = false;
});

describe("ReaderTools beside a pointer", () => {
  it("opens one panel at a time", () => {
    setup();
    fireEvent.click(button("İçindekiler"));
    expect(panel("İçindekiler")).toBeInTheDocument();
    expect(button("İçindekiler")).toHaveAttribute("aria-expanded", "true");

    fireEvent.click(button("Okuma ayarları"));
    expect(panel("İçindekiler")).toBeNull();
    expect(panel("Okuma ayarları")).toBeInTheDocument();

    fireEvent.click(button("Okuma ayarları"));
    expect(panel("Okuma ayarları")).toBeNull();
  });

  it("goes to a heading, marks the current one, and leaves an entry that reopens the text", () => {
    const { onGoToHeading } = setup();
    fireEvent.click(button("İçindekiler"));
    expect(screen.getByRole("link", { name: "İkinci başlık" })).toHaveAttribute(
      "aria-current",
      "location",
    );
    fireEvent.click(screen.getByRole("link", { name: "Birinci bölüm" }));
    expect(onGoToHeading).toHaveBeenCalledWith("bir");
    expect(panel("İçindekiler")).toBeNull();
    expect(window.location.hash).toBe("#bir");
    expect(window.history.state).toMatchObject({ gorunum: "tam" });
    expect(document.getElementById("bir")).toHaveFocus();
  });

  it("puts a bookmark from the marks panel, and goes back to the text", () => {
    const { onSavePlace } = setup();
    fireEvent.click(button("İşaretler"));
    fireEvent.click(button("Buraya yer imi koy"));
    expect(onSavePlace).toHaveBeenCalledOnce();
    expect(panel("İşaretler")).toBeNull();
  });

  it("says in the button's name how many marks there are", () => {
    window.localStorage.setItem(
      "anil-lib:reader-data:v2:test-workspace",
      JSON.stringify(withPlace("article-1")),
    );
    setup();
    expect(button("İşaretler, 1 kayıt")).toBeInTheDocument();
  });

  it("counts what the list behind it shows: every chapter of the series, and no other series", () => {
    const { savedPlaces, ...data } = withPlace("article-1");
    window.localStorage.setItem(
      "anil-lib:reader-data:v2:test-workspace",
      JSON.stringify({
        ...data,
        savedPlaces: {
          ...savedPlaces,
          ...withPlace("article-2").savedPlaces,
          ...withPlace("another-series").savedPlaces,
        },
      }),
    );
    setup();
    expect(button("İşaretler, 2 kayıt")).toBeInTheDocument();
  });

  it("shows, from the finer settings, where the reading of the series is reset", () => {
    setup();
    fireEvent.click(button("Okuma ayarları"));
    const settings = within(panel("Okuma ayarları")!);
    const reset = { name: "Serideki ilerlemeyi sıfırla" };
    expect(settings.queryByRole("link", reset)).toBeNull();
    fireEvent.click(settings.getByRole("button", { name: /İnce ayarlar/ }));
    expect(settings.getByRole("link", reset)).toHaveAttribute("href", "/seri#ilerleme");
  });
});

describe("going back to the defaults", () => {
  const settings = () => within(panel("Okuma ayarları")!);
  const press = (name: string) => fireEvent.click(settings().getByRole("button", { name }));
  const size = () => document.documentElement.style.getPropertyValue("--reader-font-size");

  it("takes one press, and undoing it one more", () => {
    setup();
    fireEvent.click(button("Okuma ayarları"));
    expect(settings().queryByRole("button", { name: "Varsayılana dön" })).toBeNull();
    const standard = size();
    press("Metni büyüt");
    const larger = size();
    expect(larger).not.toBe(standard);
    press("Varsayılana dön");
    expect(size()).toBe(standard);
    expect(settings().getByText("Varsayılana dönüldü")).toBeInTheDocument();
    expect(settings().getByRole("button", { name: "Geri al" })).toHaveFocus();
    press("Geri al");
    expect(size()).toBe(larger);
    expect(settings().getByRole("button", { name: "Varsayılana dön" })).toHaveFocus();
  });

  it("stands in the panel's head, so that no setting moves when it appears", () => {
    setup();
    fireEvent.click(button("Okuma ayarları"));
    press("Metni büyüt");
    const head = settings().getByRole("button", { name: "Kapat" }).parentElement!;
    expect(within(head).getByRole("button", { name: "Varsayılana dön" })).toBeInTheDocument();
  });

  it("belongs to the settings alone", () => {
    setup();
    fireEvent.click(button("Okuma ayarları"));
    press("Metni büyüt");
    fireEvent.click(button("İçindekiler"));
    expect(screen.queryByRole("button", { name: "Varsayılana dön" })).toBeNull();
  });
});

describe("ReaderTools on a phone", () => {
  beforeEach(() => {
    phone = true;
  });

  it("puts every tool behind one named button, each by name", () => {
    setup();
    fireEvent.click(button("Menü"));
    const menu = within(panel("Menü")!);
    expect(menu.getByRole("button", { name: "İçindekiler" })).toBeInTheDocument();
    expect(menu.getByRole("button", { name: "İşaretler" })).toBeInTheDocument();
    fireEvent.click(menu.getByRole("button", { name: "Yazı boyutu ve tema" }));
    expect(panel("Menü")).toBeNull();
    expect(panel("Okuma ayarları")).toBeInTheDocument();
  });

  it("leads to the account from the menu", () => {
    setup("ozet", "account");
    fireEvent.click(button("Menü"));
    const menu = within(panel("Menü")!);
    expect(menu.getByRole("link", { name: "Hesabım" })).toHaveAttribute("href", "/hesap");
    expect(menu.queryByRole("link", { name: "Giriş yap" })).toBeNull();
  });

  it("offers signing in, and the way back, to a visitor without an account", () => {
    setup();
    fireEvent.click(button("Menü"));
    const menu = within(panel("Menü")!);
    expect(menu.getByRole("link", { name: "Giriş yap" })).toHaveAttribute(
      "href",
      "/login?next=%2Fseri%2Fyazi-2",
    );
    expect(menu.queryByRole("link", { name: "Hesabım" })).toBeNull();
  });

  it("gives the focus back to the menu button", () => {
    setup();
    fireEvent.click(button("Menü"));
    fireEvent.click(within(panel("Menü")!).getByRole("button", { name: "İşaretler" }));
    fireEvent.keyDown(document, { key: "Escape" });
    expect(panel("İşaretler")).toBeNull();
    expect(button("Menü")).toHaveFocus();
  });

  it("offers a summary only what works in it", () => {
    setup("ozet");
    fireEvent.click(button("Menü"));
    const menu = within(panel("Menü")!);
    expect(menu.queryByRole("button", { name: "İçindekiler" })).toBeNull();
    expect(menu.queryByRole("button", { name: "İşaretler" })).toBeNull();
    expect(menu.getByRole("button", { name: "Yazı boyutu ve tema" })).toBeInTheDocument();
  });

  it("says in a summary where the tools it leaves out are", () => {
    const where = "İçindekiler, yer imi ve işaretler tam metinde kullanılır.";
    setup("ozet");
    fireEvent.click(button("Menü"));
    expect(within(panel("Menü")!).getByText(where)).toBeInTheDocument();
    cleanup();
    setup("tam");
    fireEvent.click(button("Menü"));
    expect(within(panel("Menü")!).queryByText(where)).toBeNull();
  });
});
