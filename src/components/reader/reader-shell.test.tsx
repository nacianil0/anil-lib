import { act, cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import type { ReactNode } from "react";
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
const ALL_WITH_SUMMARY = [chapter(1), chapter(2), chapter(3)];
const PHASES = [{ id: "faz-1", title: "İlk faz", orders: [1, 2, 3] }];

function shell(
  props: {
    articles?: ArticleDescriptor[];
    ozet?: SeriesOzet;
    isSeries?: boolean;
    basePath?: string;
    mode?: "local" | "account";
    opening?: ReactNode;
  } = {},
) {
  const { articles = CHAPTERS, ozet, isSeries = true, basePath = "/seri", opening } = props;
  const { mode = "local" } = props;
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
      articles={articles}
      current={current}
      prev={{ slug: "yazi-1", title: "Yazı 1", readingOrder: 1 }}
      next={{ slug: "yazi-3", title: "Yazı 3", readingOrder: 3 }}
      basePath={basePath}
      homeHref={basePath}
      phases={isSeries ? PHASES : undefined}
      isSeries={isSeries}
      ozet={ozet}
    >
      {opening}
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

  it("counts what was read in the open view once every chapter has a summary", async () => {
    chooseOzetForGood();
    render(shell({ ozet: READY, articles: ALL_WITH_SUMMARY }));
    await waitFor(() => expect(screen.getByRole("radio", { name: "Özet" })).toBeChecked());
    expect(screen.getAllByText("0/3 özet tamamlandı")[0]).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Özeti tamamlandı olarak işaretle" }));
    expect((await screen.findAllByText("1/3 özet tamamlandı"))[0]).toBeInTheDocument();
    choose("Tam metin");
    expect(screen.getAllByText("0/3 bölüm tamamlandı")[0]).toBeInTheDocument();
  });

  it("counts a chapter once, whichever text it was read in, while some have no summary", async () => {
    chooseOzetForGood();
    render(shell({ ozet: READY }));
    await waitFor(() => expect(screen.getByRole("radio", { name: "Özet" })).toBeChecked());
    fireEvent.click(screen.getByRole("button", { name: "Özeti tamamlandı olarak işaretle" }));
    expect((await screen.findAllByText("1/3 bölüm tamamlandı"))[0]).toBeInTheDocument();
    choose("Tam metin");
    expect(screen.getAllByText("1/3 bölüm tamamlandı")[0]).toBeInTheDocument();
    expect(screen.queryByText(/tamamladığın: /)).toBeNull();
  });

  it("says in the list what was finished in the other view", async () => {
    render(shell({ ozet: READY, articles: ALL_WITH_SUMMARY }));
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

describe("stepping back to the chapter's other view", () => {
  const preference = () =>
    JSON.parse(window.localStorage.getItem(PREFERENCES_STORAGE_KEY)!).readingView;
  const settled = () => act(() => new Promise((resolve) => setTimeout(resolve, 100)));

  /** From the summary they chose back to the full text, by the browser's own button. */
  async function stepBack() {
    render(shell({ ozet: READY }));
    choose("Özet");
    act(() => window.history.back());
    await waitFor(() => expect(screen.getByRole("radio", { name: "Tam metin" })).toBeChecked());
    await settled();
  }
  afterEach(() => vi.unstubAllGlobals());

  it("keeps the reader's choice while they are only put back at their place", async () => {
    await stepBack();
    fireEvent.scroll(window);
    await settled();
    expect(preference()).toBe("ozet");
  });

  it("follows the reader once they scroll on in it", async () => {
    await stepBack();
    vi.stubGlobal("scrollY", 600);
    fireEvent.scroll(window);
    await settled();
    expect(preference()).toBe("tam");
  });

  it("goes along to another chapter, but not to the series' own page", async () => {
    // Next's link leaves a click alone that something has already dealt with.
    const stay = (event: Event) => event.preventDefault();
    window.addEventListener("click", stay, true);
    await stepBack();
    fireEvent.click(document.querySelector('a[href="/seri"]')!);
    expect(preference()).toBe("ozet");
    fireEvent.click(document.querySelector('a[href^="/seri/yazi-3"]')!);
    expect(preference()).toBe("tam");
    window.removeEventListener("click", stay, true);
  });
});

describe("stepping back to a chapter left in the full text", () => {
  const preference = () =>
    JSON.parse(window.localStorage.getItem(PREFERENCES_STORAGE_KEY)!).readingView;
  const settled = () => act(() => new Promise((resolve) => setTimeout(resolve, 100)));
  const scrolledTo = (y: number) => {
    vi.stubGlobal("scrollY", y);
    fireEvent.scroll(window);
  };
  afterEach(() => vi.unstubAllGlobals());

  it("takes the browser's own scroll for no reading, and the reader's for one", async () => {
    window.history.replaceState({ gorunum: "tam" }, "", "/seri/yazi-2");
    window.history.pushState(null, "", "/seri/yazi-3");
    act(() => window.history.back());
    await waitFor(() => expect(window.location.pathname).toBe("/seri/yazi-2"));
    leaveBehind("bir", PLACE);
    chooseOzetForGood();
    render(shell({ ozet: READY }));
    // The offset kept for this entry, before the reader's place has been put back.
    scrolledTo(300);
    await settled();
    expect(status()).toHaveTextContent("Kaldığın yerdesin");
    expect(preference()).toBe("ozet");
    scrolledTo(900);
    expect(preference()).toBe("tam");
  });
});

describe("a selection made in the full text", () => {
  beforeEach(() => {
    Range.prototype.getBoundingClientRect = () => new DOMRect(40, 300, 200, 24);
  });

  it("is let go with the view, so nothing out of sight can be marked", async () => {
    render(shell({ ozet: READY }));
    const button = () => screen.queryByRole("button", { name: "İşaretle" });
    window.getSelection()!.selectAllChildren(screen.getByText(PLACE));
    fireEvent(document, new Event("selectionchange"));
    await waitFor(() => expect(button()).toBeInTheDocument());
    choose("Özet");
    expect(button()).toBeNull();
    expect(window.getSelection()!.toString()).toBe("");
    choose("Tam metin");
    await act(() => new Promise((resolve) => setTimeout(resolve, 300)));
    expect(button()).toBeNull();
  });
});

describe("a link to a bookmark or a mark", () => {
  const MARK = "22222222-2222-4222-8222-222222222222";
  const GONE = "Artık metinde olmayan, eskiden burada duran uzunca bir cümle.";
  const CAME_BACK = "Kaldığın yerdesin";
  const PARAGRAPH_GONE = "Kaldığın paragraf değişti; bölümün başındasın";
  const at = "2026-12-01T10:00:00.000Z";
  const stamp = { clientUpdatedAt: at, deviceId: DEVICE, changeVersion: 1 };
  const spot = (exactText: string) => ({
    articleId: "article-2",
    headingId: "bir",
    scrollRatio: 0.4,
    anchor: { exactText, prefixText: "", suffixText: "", blockIndex: 1, blockOffset: 0.2 },
    ...stamp,
  });
  const bookmark = (words: string) => ({ ...spot(words), previewText: words, deletedAt: null });
  const reading = (words: string) => ({ ...spot(words), completed: false, lastReadAt: at });
  const mark = (words: string) => ({
    id: MARK,
    articleId: "article-2",
    exactText: words,
    headingId: "bir",
    createdAt: at,
    deletedAt: null,
    ...stamp,
  });
  const settled = (ms = 100) => act(() => new Promise((resolve) => setTimeout(resolve, ms)));
  const query = () => window.location.search;

  function store(records: Record<string, unknown>) {
    window.localStorage.setItem(
      readerDataStorageKey(WORKSPACE),
      JSON.stringify({ ...emptyReaderData(WORKSPACE, MARK), ...records }),
    );
  }

  /** The account's record, which comes when the returned function is called. */
  function accountHolds(changes: Record<string, unknown[]>) {
    let answer = () => {};
    const asked = new Promise<void>((resolve) => (answer = resolve));
    vi.stubGlobal(
      "fetch",
      vi.fn(async (_: string, init: RequestInit) => {
        await asked;
        const { operations } = JSON.parse(init.body as string);
        return new Response(
          JSON.stringify({
            cursor: 5,
            resetVersion: 0,
            seriesResets: [],
            acknowledged: operations.map((entry: { operationId: string }) => entry.operationId),
            errors: [],
            changes: { progress: [], savedPlaces: [], highlights: [], ...changes },
            serverTime: at,
          }),
        );
      }),
    );
    return async () => {
      answer();
      await settled(400);
    };
  }

  beforeEach(() => {
    Range.prototype.getBoundingClientRect = () => new DOMRect(40, 300, 200, 24);
    vi.stubGlobal("CSS", {});
  });
  afterEach(() => vi.unstubAllGlobals());

  it("goes to a bookmark that only comes with the account's record", async () => {
    window.history.replaceState({ kendi: 1 }, "", "/seri/yazi-2?place=1&x=2");
    const answer = accountHolds({ savedPlaces: [bookmark(PLACE)], progress: [reading(GONE)] });
    render(shell({ ozet: READY, mode: "account" }));
    await settled();
    expect(status()).toBeEmptyDOMElement();
    expect(query()).toBe("?place=1&x=2");
    await answer();
    await waitFor(() => expect(status()).toHaveTextContent(CAME_BACK));
    await waitFor(() => expect(query()).toBe("?x=2"));
    expect(window.history.state).toMatchObject({ kendi: 1, gorunum: "tam" });
  });

  it("goes to the account's place when there is no bookmark", async () => {
    window.history.replaceState(null, "", "/seri/yazi-2?place=1");
    const answer = accountHolds({ progress: [reading(GONE)] });
    render(shell({ ozet: READY, mode: "account" }));
    await settled();
    await answer();
    await waitFor(() => expect(status()).toHaveTextContent(PARAGRAPH_GONE));
  });

  it("leaves a reader who has scrolled already where they are", async () => {
    window.history.replaceState(null, "", "/seri/yazi-2?place=1");
    const answer = accountHolds({ savedPlaces: [bookmark(PLACE)] });
    render(shell({ ozet: READY, mode: "account" }));
    await settled();
    vi.stubGlobal("scrollY", 600);
    fireEvent.scroll(window);
    await settled(300);
    // A reload must not bring them back to it either.
    expect(query()).toBe("");
    await answer();
    expect(status()).toBeEmptyDOMElement();
    choose("Özet");
    await settled();
    choose("Tam metin");
    await settled(300);
    expect(status()).toBeEmptyDOMElement();
  });

  it("still asks a reader who has scrolled about a reading further on", async () => {
    window.history.replaceState(null, "", "/seri/yazi-2?place=1");
    const further = { ...reading(PLACE), scrollRatio: 0.9 };
    const answer = accountHolds({ savedPlaces: [bookmark(PLACE)], progress: [further] });
    vi.spyOn(HTMLElement.prototype, "offsetHeight", "get").mockReturnValue(10_000);
    render(shell({ ozet: READY, mode: "account" }));
    await settled();
    vi.stubGlobal("scrollY", 600);
    fireEvent.scroll(window);
    await settled(300);
    await answer();
    expect(status()).toHaveTextContent("Başka bir cihazda daha ileri okumuştun");
    vi.restoreAllMocks();
  });

  it.each([
    ["behind, leaves them where they read", 0.1, null],
    ["further on, asks them", 0.9, "Başka bir cihazda daha ileri okumuştun"],
  ])(
    "to a reader back from a look at the summary, a place %s",
    async (_, scrollRatio, question) => {
      const answer = accountHolds({ progress: [{ ...reading(PLACE), scrollRatio }] });
      vi.spyOn(HTMLElement.prototype, "offsetHeight", "get").mockReturnValue(10_000);
      render(shell({ ozet: READY, mode: "account" }));
      await settled();
      vi.stubGlobal("scrollY", 5000);
      fireEvent.scroll(window);
      await settled(300);
      choose("Özet");
      await settled();
      choose("Tam metin");
      await settled();
      await answer();
      if (question) expect(status()).toHaveTextContent(question);
      else expect(status()).toBeEmptyDOMElement();
      vi.restoreAllMocks();
    },
  );

  it("does not take the bookmark the reader puts here themselves for the one in the link", async () => {
    window.history.replaceState(null, "", "/seri/yazi-2?place=1");
    render(shell({ ozet: READY }));
    await settled();
    fireEvent.click(screen.getByRole("button", { name: "İşaretler" }));
    fireEvent.click(screen.getByRole("button", { name: "Buraya yer imi koy" }));
    await settled();
    expect(status()).toHaveTextContent("Yer imi kondu");
    expect(query()).toBe("");
  });

  it("is used up on arrival, so a reload opens where the reader read last", async () => {
    window.history.replaceState(null, "", "/seri/yazi-2?place=1");
    store({
      savedPlaces: { "article-2": bookmark(PLACE) },
      progress: { "article-2": reading(GONE) },
    });
    render(shell({ ozet: READY }));
    await waitFor(() => expect(status()).toHaveTextContent(CAME_BACK));
    await waitFor(() => expect(query()).toBe(""));
    cleanup();
    render(shell({ ozet: READY }));
    await waitFor(() => expect(status()).toHaveTextContent(PARAGRAPH_GONE));
  });

  it("keeps the reader at the bookmark when the account's place comes after it", async () => {
    window.history.replaceState(null, "", "/seri/yazi-2?place=1");
    store({ savedPlaces: { "article-2": bookmark(PLACE) } });
    const answer = accountHolds({ progress: [reading(GONE)] });
    render(shell({ ozet: READY, mode: "account" }));
    await waitFor(() => expect(query()).toBe(""));
    await answer();
    expect(status()).toHaveTextContent(CAME_BACK);
  });

  it("is used up by a mark too, and its place is not left for the account's", async () => {
    window.history.replaceState(null, "", `/seri/yazi-2?highlight=${MARK}`);
    store({ highlights: { [MARK]: mark(PLACE) } });
    const answer = accountHolds({ progress: [reading(GONE)] });
    render(shell({ ozet: READY, mode: "account" }));
    await waitFor(() => expect(query()).toBe(""));
    await answer();
    expect(status()).toBeEmptyDOMElement();
  });

  it.each([
    {
      stay: "at the mark",
      spot: `highlight=${MARK}`,
      holds: { highlights: { [MARK]: mark(PLACE) } },
    },
    {
      stay: "where they have read to, if there is no such mark",
      spot: `highlight=${MARK}`,
      holds: {},
      readTo: 1950,
    },
    {
      stay: "where they have read to from a bookmark, after a look at the summary",
      spot: "place=1",
      holds: { savedPlaces: { "article-2": bookmark(PLACE) } },
      readTo: 0,
      glance: true,
      left: 0,
    },
  ])("when the text goes into two columns, keeps the reader $stay", async (reader) => {
    const { spot, holds, readTo, glance = false, left = 1000 } = reader;
    const PAGE = 1000;
    let scrolled = 0;
    vi.stubGlobal("scrollTo", (to: number | ScrollToOptions, top = 0) => {
      scrolled = typeof to === "number" ? top : (to.top ?? 0);
      vi.stubGlobal("scrollY", scrolled);
      fireEvent.scroll(window);
    });
    vi.spyOn(HTMLElement.prototype, "clientWidth", "get").mockReturnValue(PAGE);
    vi.spyOn(HTMLElement.prototype, "scrollWidth", "get").mockReturnValue(3 * PAGE);
    const paged = () => document.querySelector("[data-reading-mode=paged]") !== null;
    // The marked paragraph is far down the text, on the second page.
    const placeOfText = (marked: boolean) =>
      paged()
        ? new DOMRect((marked ? PAGE : 0) - bodies()[0].scrollLeft, 100, 400, 200)
        : new DOMRect(40, (marked ? 2000 : 100) - scrolled, 400, 200);
    Range.prototype.getBoundingClientRect = () => placeOfText(true);
    vi.spyOn(Element.prototype, "getBoundingClientRect").mockImplementation(function (
      this: Element,
    ) {
      if (this.textContent === PLACE) return placeOfText(true);
      return this.localName === "p" ? placeOfText(false) : new DOMRect();
    });

    window.history.replaceState(null, "", `/seri/yazi-2?${spot}`);
    store(holds);
    render(shell({ ozet: READY, opening: <p>Metnin açıldığı, işaretsiz paragraf.</p> }));
    await settled(500);
    if (readTo !== 1950) expect(scrolled).toBeGreaterThan(1000);
    if (readTo !== undefined) act(() => window.scrollTo(0, readTo));
    await settled(500);
    if (glance) {
      choose("Özet");
      await settled(300);
      choose("Tam metin");
      await settled(300);
    }
    if (readTo !== undefined) expect(scrolled).toBe(readTo);

    const look = JSON.stringify({ ...DEFAULT_PREFERENCES, readingMode: "paged" });
    window.localStorage.setItem(PREFERENCES_STORAGE_KEY, look);
    fireEvent(
      window,
      new StorageEvent("storage", { key: PREFERENCES_STORAGE_KEY, newValue: look }),
    );
    await waitFor(() => expect(paged()).toBe(true));
    await settled(300);
    expect(bodies()[0].scrollLeft).toBe(left);
    vi.restoreAllMocks();
  });

  it("still says so when the marked sentence is gone", async () => {
    window.history.replaceState(null, "", `/seri/yazi-2?highlight=${MARK}`);
    store({ highlights: { [MARK]: mark(GONE) } });
    render(shell({ ozet: READY }));
    await waitFor(() => expect(status()).toHaveTextContent("İşaretlediğin cümle değişti"));
    await settled(200);
    expect(status()).toHaveTextContent("İşaretlediğin cümle değişti");
  });

  it("stays in the archive's address", async () => {
    window.history.replaceState(null, "", "/read/yazi-2?place=1");
    store({ savedPlaces: { "article-2": bookmark(PLACE) } });
    render(shell({ isSeries: false, basePath: "/read" }));
    await waitFor(() => expect(screen.getByText(/Kaldığın/)).toBeInTheDocument());
    await settled(200);
    expect(query()).toBe("?place=1");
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
