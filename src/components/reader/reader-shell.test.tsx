import { act, cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { ArticleDescriptor, CurrentArticle } from "@/lib/content/types";
import type { SeriesOzet } from "@/lib/content/series-content";
import { LOCAL_WORKSPACE_ID } from "@/lib/auth/access";
import { DEFAULT_PREFERENCES } from "@/lib/preferences/schema";
import { LOCAL_NOTICE_STORAGE_KEY } from "@/lib/reader-data/local-notice";
import { emptyReaderData } from "@/lib/reader-data/schema";
import { VIEW_ATTRIBUTE } from "@/lib/reader/reading-view";
import { PREFERENCES_STORAGE_KEY, readerDataStorageKey } from "@/lib/reader/version";
import { ReaderShell } from "./reader-shell";

const WORKSPACE = "test-workspace";
const READY: SeriesOzet = {
  content: <p>Kısa anlatım.</p>,
  wordCount: 300,
  readingMinutes: 2,
};

function chapter(order: number, hasOzet = true): ArticleDescriptor {
  return {
    articleId: `article-${order}`,
    slug: `yazi-${order}`,
    title: `Yazı ${order}`,
    category: "foundations",
    level: "beginner",
    readingOrder: order,
    classificationBatch: 0,
    hasOzet,
  };
}

const CHAPTERS = [chapter(1), chapter(2), chapter(3, false)];
const PHASES = [{ id: "faz-1", title: "İlk faz", orders: [1, 2, 3] }];

function shell(
  props: {
    ozet?: SeriesOzet;
    isSeries?: boolean;
    basePath?: string;
    mode?: "local" | "account";
  } = {},
) {
  const { ozet, isSeries = true, basePath = "/seri", mode = "local" } = props;
  const current: CurrentArticle = {
    ...CHAPTERS[1],
    summary: "Tanıtım",
    readingMinutes: 16,
    tags: [],
    totalCount: 3,
  };
  return (
    <ReaderShell
      workspaceId={WORKSPACE}
      mode={mode}
      articles={CHAPTERS}
      current={current}
      prev={{ slug: "yazi-1", title: "Yazı 1", readingOrder: 1 }}
      next={{ slug: "yazi-3", title: "Yazı 3", readingOrder: 3 }}
      basePath={basePath}
      homeHref={basePath}
      phases={isSeries ? PHASES : undefined}
      isSeries={isSeries}
      ozet={ozet}
    >
      <h2 id="bir">Birinci bölüm</h2>
      <p>Tam metnin ilk paragrafı.</p>
    </ReaderShell>
  );
}

const bodies = () => [...document.querySelectorAll<HTMLElement>(".prose-reader")];
const viewSwitch = () => screen.queryByRole("radiogroup", { name: "Görünüm" });
const choose = (name: string) => fireEvent.click(screen.getByRole("radio", { name }));
const chooseOzetForGood = () =>
  window.localStorage.setItem(
    PREFERENCES_STORAGE_KEY,
    JSON.stringify({ ...DEFAULT_PREFERENCES, readingView: "ozet" }),
  );
const stored = () =>
  JSON.parse(window.localStorage.getItem(readerDataStorageKey(WORKSPACE)) ?? "{}");

beforeEach(() => {
  window.localStorage.clear();
  window.history.replaceState(null, "", "/seri/yazi-2");
  document.documentElement.removeAttribute(VIEW_ATTRIBUTE);
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: query === "(min-width: 1024px)",
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  })) as unknown as typeof window.matchMedia;
});
afterEach(cleanup);

describe("a series chapter with a summary", () => {
  it("carries both bodies, the full text first and open", () => {
    render(shell({ ozet: READY }));
    expect(bodies()).toHaveLength(2);
    expect(bodies()[0]).toHaveTextContent("Tam metnin ilk paragrafı.");
    expect(bodies()[1]).toHaveTextContent("Kısa anlatım.");
    expect(document.querySelector(".reader-shell")).toHaveAttribute("data-ozet", "ready");
    expect(document.documentElement).toHaveAttribute(VIEW_ATTRIBUTE, "tam");
    expect(screen.getByRole("radio", { name: "Tam metin" })).toBeChecked();
  });

  it("switches with one click and remembers it for the next chapter", () => {
    render(shell({ ozet: READY }));
    choose("Özet");
    expect(document.documentElement).toHaveAttribute(VIEW_ATTRIBUTE, "ozet");
    expect(screen.getByRole("radio", { name: "Özet" })).toBeChecked();
    expect(JSON.parse(window.localStorage.getItem(PREFERENCES_STORAGE_KEY)!).readingView).toBe(
      "ozet",
    );
    const list = screen.getByRole("navigation", { name: "Fazlara göre okuma listesi" });
    for (const link of within(list).getAllByRole("link")) {
      expect(link.getAttribute("href")).toMatch(/\?gorunum=ozet$/);
    }
    for (const link of screen.getAllByRole("link", { name: /Yazı 3/ })) {
      expect(link.getAttribute("href")).toBe("/seri/yazi-3?gorunum=ozet");
    }
  });

  it("keeps the plain addresses for a reader of the full texts", () => {
    render(shell({ ozet: READY }));
    const list = screen.getByRole("navigation", { name: "Fazlara göre okuma listesi" });
    expect(within(list).getByRole("link", { name: /Yazı 1/ })).toHaveAttribute(
      "href",
      "/seri/yazi-1",
    );
  });

  it("keeps the two readings apart", async () => {
    render(shell({ ozet: READY }));
    choose("Özet");
    fireEvent.click(screen.getByRole("button", { name: "Özeti tamamlandı olarak işaretle" }));
    await waitFor(() =>
      expect(stored().progress["article-2~ozet"]).toMatchObject({ completed: true }),
    );
    expect(stored().progress["article-2"]?.completed ?? false).toBe(false);

    choose("Tam metin");
    expect(screen.getByRole("button", { name: "Tamamlandı olarak işaretle" })).toBeInTheDocument();
  });

  it("counts what was read in the open view, a chapter without a summary by its text", async () => {
    chooseOzetForGood();
    render(shell({ ozet: READY }));
    await waitFor(() => expect(screen.getByRole("radio", { name: "Özet" })).toBeChecked());
    expect(screen.getAllByText("0/3 özet tamamlandı")[0]).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Özeti tamamlandı olarak işaretle" }));
    expect((await screen.findAllByText("1/3 özet tamamlandı"))[0]).toBeInTheDocument();
    choose("Tam metin");
    expect(screen.getAllByText("0/3 bölüm tamamlandı")[0]).toBeInTheDocument();
  });

  it("says in the list what was finished in the other view", async () => {
    render(shell({ ozet: READY }));
    expect(screen.queryByText(/tamamladığın: /)).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Tamamlandı olarak işaretle" }));
    choose("Özet");
    expect(screen.getAllByText("0/3 özet tamamlandı")[0]).toBeInTheDocument();
    expect(screen.getAllByText("Tam metinde tamamladığın: 1")[0]).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Özeti tamamlandı olarak işaretle" }));
    choose("Tam metin");
    expect(screen.getAllByText("Özette tamamladığın: 1")[0]).toBeInTheDocument();
  });

  it("offers the full text again where the summary ends", () => {
    render(shell({ ozet: READY }));
    choose("Özet");
    fireEvent.click(screen.getByRole("button", { name: "Tam metni oku" }));
    expect(screen.getByRole("radio", { name: "Tam metin" })).toBeChecked();
  });

  it("offers marks and the contents only in the full text, where they belong", () => {
    render(shell({ ozet: READY }));
    expect(screen.getByRole("button", { name: "İçindekiler" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "İşaretler" })).toBeInTheDocument();
    choose("Özet");
    expect(screen.queryByRole("button", { name: "İçindekiler" })).toBeNull();
    expect(screen.queryByRole("button", { name: "İşaretler" })).toBeNull();
    expect(screen.getByRole("button", { name: "Okuma ayarları" })).toBeInTheDocument();
  });

  it("says aloud which view a step back opened", async () => {
    render(shell({ ozet: READY }));
    choose("Özet");
    act(() => window.history.back());
    await waitFor(() => expect(screen.getByRole("radio", { name: "Tam metin" })).toBeChecked());
    expect(screen.getByText("Tam metin açıldı")).toHaveAttribute("aria-live", "polite");
  });

  it("in the paged layout the summary itself takes the keyboard, for it has no control inside", async () => {
    const media = vi.spyOn(window, "matchMedia").mockImplementation(
      (query: string) =>
        ({
          matches: query.includes("min-width"),
          media: query,
          addEventListener: () => {},
          removeEventListener: () => {},
          addListener: () => {},
          removeListener: () => {},
          dispatchEvent: () => false,
          onchange: null,
        }) as MediaQueryList,
    );
    window.localStorage.setItem(
      PREFERENCES_STORAGE_KEY,
      JSON.stringify({ ...DEFAULT_PREFERENCES, readingMode: "paged", readingView: "ozet" }),
    );
    render(shell({ ozet: READY }));
    await waitFor(() =>
      expect(document.querySelector("[data-reading-mode]")?.getAttribute("data-reading-mode")).toBe(
        "paged",
      ),
    );
    const summary = document.querySelector<HTMLElement>('.prose-reader[data-only-view="ozet"]')!;
    expect(summary.tabIndex).toBe(0);
    expect(summary.getAttribute("role")).toBe("group");
    expect(summary.getAttribute("aria-label")).toBe("Özet");
    media.mockRestore();
  });
});

describe("the series reader's controls", () => {
  const nameOf = (name: string | RegExp) => screen.getByRole("button", { name });
  // jsdom lays nothing out, so every scroll reads as the end of the text.
  const scrollToEnd = async () => {
    fireEvent.scroll(window);
    await act(() => new Promise((resolve) => setTimeout(resolve, 300)));
  };

  it("opens the reading list from the chapter's number", () => {
    render(shell({ ozet: READY }));
    const list = nameOf("Bölüm 02: okuma listesini aç");
    expect(list).toHaveTextContent("Bölüm 02");
    fireEvent.click(list);
    expect(screen.getByRole("dialog", { name: "Okuma listesi" })).toBeInTheDocument();
  });

  it("puts the side bar away and brings it back from the same button", () => {
    render(shell({ ozet: READY }));
    expect(document.querySelector("aside")).not.toBeNull();
    fireEvent.click(nameOf("Okuma listesini gizle"));
    expect(document.querySelector("aside")).toBeNull();
    fireEvent.click(nameOf("Okuma listesini göster"));
    expect(document.querySelector("aside")).not.toBeNull();
  });

  it("offers one way on, at the end of the text", () => {
    render(shell({ ozet: READY }));
    expect(screen.getAllByRole("navigation", { name: "Bölümler arası gezinme" })).toHaveLength(1);
    expect(screen.getAllByRole("button", { name: "Tamamlandı olarak işaretle" })).toHaveLength(1);
    expect(document.querySelector(".reader-bar a")).toBeNull();
  });

  it("marks a text read to its end, and leaves alone a mark the reader took back", async () => {
    render(shell({ ozet: READY }));
    await scrollToEnd();
    expect(screen.getByText("Sonuna geldin; bu bölüm tamamlandı")).toBeInTheDocument();
    fireEvent.click(nameOf("Geri al"));
    await scrollToEnd();
    expect(nameOf("Tamamlandı olarak işaretle")).toBeInTheDocument();
  });

  it("does not count a jump through the contents as reading", async () => {
    render(shell({ ozet: READY }));
    fireEvent.click(nameOf("İçindekiler"));
    fireEvent.click(screen.getByRole("link", { name: "Birinci bölüm" }));
    await scrollToEnd();
    expect(nameOf("Tamamlandı olarak işaretle")).toBeInTheDocument();
  });

  it("has no switch for the side bar among the reading settings", () => {
    render(shell({ ozet: READY }));
    fireEvent.click(nameOf("Okuma ayarları"));
    expect(screen.queryByRole("switch", { name: /Odak modu/ })).toBeNull();
  });
});

const DEVICE = "11111111-1111-4111-8111-111111111111";
const PLACE = "Tam metnin ilk paragrafı.";
const status = () => document.querySelector(".reader-float [role=status]")!;

/** A reading of the full text that stopped at the paragraph with these words. */
function leaveBehind(headingId: string, exactText: string, workspace = WORKSPACE) {
  const stamp = {
    clientUpdatedAt: "2026-12-01T10:00:00.000Z",
    deviceId: DEVICE,
    changeVersion: 0,
  };
  window.localStorage.setItem(
    readerDataStorageKey(workspace),
    JSON.stringify({
      ...emptyReaderData(workspace, DEVICE),
      progress: {
        "article-2": {
          articleId: "article-2",
          headingId,
          scrollRatio: 0.4,
          anchor: {
            exactText,
            prefixText: "",
            suffixText: "",
            headingId,
            blockIndex: 1,
            blockOffset: 0.2,
          },
          completed: false,
          lastReadAt: stamp.clientUpdatedAt,
          ...stamp,
        },
      },
    }),
  );
}

describe("leaving a summary halfway", () => {
  const AT_START = "Tam metnin başındasın; aradığın bölümü seçebilirsin.";
  const settled = () => act(() => new Promise((resolve) => setTimeout(resolve, 100)));

  /** A page long enough to be read halfway, and the reader that far down in it. */
  async function readTo(scrollY: number, height = 3000) {
    vi.spyOn(HTMLElement.prototype, "offsetHeight", "get").mockReturnValue(height);
    await settled();
    vi.stubGlobal("scrollY", scrollY);
    fireEvent.scroll(window);
    await settled();
  }
  beforeEach(() => chooseOzetForGood());
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("says that the full text opened at its start, and offers its contents", async () => {
    render(shell({ ozet: READY }));
    await readTo(600);
    choose("Tam metin");
    await waitFor(() => expect(status()).toHaveTextContent(AT_START));
    const bar = document.querySelector<HTMLElement>(".reader-float")!;
    const offer = within(bar).getByRole("button", { name: "İçindekiler" });
    offer.focus();
    fireEvent.click(offer);
    const contents = screen.getByRole("dialog", { name: "İçindekiler" });
    expect(contents).toHaveFocus();
    expect(within(contents).getByRole("link", { name: "Birinci bölüm" })).toBeInTheDocument();
    expect(status()).toBeEmptyDOMElement();
  });

  it("says nothing to someone who has not read into the summary", async () => {
    render(shell({ ozet: READY }));
    await settled();
    choose("Tam metin");
    await settled();
    expect(status()).toBeEmptyDOMElement();
  });

  it("says nothing to someone who has read it to the end", async () => {
    render(shell({ ozet: READY }));
    await readTo(600, 700);
    fireEvent.click(screen.getByRole("button", { name: "Tam metni oku" }));
    await settled();
    expect(status()).toBeEmptyDOMElement();
  });

  it("says something else to someone who has a place in the full text", async () => {
    leaveBehind("bir", PLACE);
    chooseOzetForGood();
    render(shell({ ozet: READY }));
    await readTo(600);
    choose("Tam metin");
    await waitFor(() => expect(status()).toHaveTextContent("Kaldığın yerdesin"));
  });
});

describe("a chapter opened with an account after reading without one", () => {
  const APART =
    "Hesapsız okuduğun 1 yazının kaydı bu tarayıcıda, hesabından ayrı duruyor. Bir şey yapman gerekmez; çıkış yapınca onu yine bulursun.";
  const settled = () => act(() => new Promise((resolve) => setTimeout(resolve, 200)));
  beforeEach(() => {
    vi.stubGlobal(
      "fetch",
      vi.fn(() => Promise.reject(new TypeError("Failed to fetch"))),
    );
    leaveBehind("bir", PLACE, LOCAL_WORKSPACE_ID);
  });
  afterEach(() => vi.unstubAllGlobals());

  it("says once where that reading is", async () => {
    render(shell({ ozet: READY, mode: "account" }));
    await waitFor(() => expect(status()).toHaveTextContent(APART));
    cleanup();
    render(shell({ ozet: READY, mode: "account" }));
    await settled();
    expect(status()).toBeEmptyDOMElement();
  });

  it("speaks of the reader's place first, and keeps the other word for later", async () => {
    leaveBehind("bir", PLACE);
    render(shell({ ozet: READY, mode: "account" }));
    await waitFor(() => expect(status()).toHaveTextContent("Kaldığın yerdesin"));
    await settled();
    expect(status()).toHaveTextContent("Kaldığın yerdesin");
    expect(window.localStorage.getItem(LOCAL_NOTICE_STORAGE_KEY)).toBeNull();
  });

  it("says nothing to someone still reading without an account, or in the archive", async () => {
    render(shell({ ozet: READY }));
    await settled();
    expect(status()).toBeEmptyDOMElement();
    cleanup();
    render(shell({ isSeries: false, basePath: "/read", mode: "account" }));
    await settled();
    expect(screen.queryByText(APART)).toBeNull();
    expect(window.localStorage.getItem(LOCAL_NOTICE_STORAGE_KEY)).toBeNull();
  });
});

describe("coming back to a series chapter", () => {
  const press = (name: string) => fireEvent.click(screen.getByRole("button", { name }));

  it("says so, starts over on request, and offers the way back to the place", async () => {
    leaveBehind("bir", PLACE);
    render(shell({ ozet: READY }));
    await waitFor(() => expect(status()).toHaveTextContent("Kaldığın yerdesin"));
    press("Baştan başla");
    expect(status()).toHaveTextContent("Baştan başladın");
    press("Kaldığın yere dön");
    expect(status()).toHaveTextContent("Kaldığın yerdesin");
  });

  it("says where the reader stands when their paragraph is gone", async () => {
    leaveBehind("bir", "Artık metinde olmayan, eskiden burada duran uzunca bir cümle.");
    render(shell({ ozet: READY }));
    await waitFor(() =>
      expect(status()).toHaveTextContent("Kaldığın paragraf değişti; bölümün başındasın"),
    );
  });

  it("puts a bookmark, says so, and takes it back", () => {
    render(shell({ ozet: READY }));
    press("İşaretler");
    press("Buraya yer imi koy");
    expect(status()).toHaveTextContent("Yer imi kondu");
    expect(screen.getByRole("button", { name: "İşaretler, 1 kayıt" })).toBeInTheDocument();
    press("Geri al");
    expect(screen.getByRole("button", { name: "İşaretler" })).toBeInTheDocument();
    expect(status()).toBeEmptyDOMElement();
  });
});

describe("a series chapter whose summary cannot be shown", () => {
  it.each([
    ["none", "Bu bölümün özeti henüz yok; tam metni açtık."],
    ["failed", "Özet açılamadı; tam metni açtık."],
  ] as const)("opens the full text and says so (%s)", (ozet, message) => {
    chooseOzetForGood();
    render(shell({ ozet }));
    expect(bodies()).toHaveLength(1);
    expect(document.querySelector(".reader-shell")).not.toHaveAttribute("data-ozet");
    expect(viewSwitch()).toBeNull();
    expect(screen.getByText(message).closest(".ozet-missing")).toHaveAttribute("role", "note");
    // The reader stays in the summaries for the chapters that have one.
    expect(document.documentElement).toHaveAttribute(VIEW_ATTRIBUTE, "ozet");
  });

  it("records the reading under the full text", async () => {
    chooseOzetForGood();
    render(shell({ ozet: "none" }));
    fireEvent.click(screen.getByRole("button", { name: "Tamamlandı olarak işaretle" }));
    await waitFor(() => expect(stored().progress["article-2"]).toMatchObject({ completed: true }));
    expect(stored().progress["article-2~ozet"]).toBeUndefined();
  });
});

describe("an archive article", () => {
  it("knows nothing of the views, whatever the reader chose in a series", () => {
    chooseOzetForGood();
    render(shell({ isSeries: false, basePath: "/read" }));
    expect(bodies()).toHaveLength(1);
    expect(viewSwitch()).toBeNull();
    expect(document.querySelector(".ozet-missing")).toBeNull();
    expect(window.history.state).toBeNull();
    for (const link of screen.getAllByRole("link", { name: /Yazı 3/ })) {
      expect(link.getAttribute("href")).toBe("/read/yazi-3");
    }
    expect(screen.getByRole("button", { name: "Burada kaldım" })).toBeInTheDocument();
  });
});
