import { afterEach, describe, expect, it } from "vitest";
import { PREFERENCES_STORAGE_KEY } from "@/lib/reader/version";
import {
  applyViewAttribute,
  inView,
  READING_VIEW_SCRIPT,
  resolveView,
  sameOpening,
  VIEW_ATTRIBUTE,
  viewFromAddress,
  viewOfEntry,
  withView,
} from "./reading-view";

const OPENED_PLAIN = { state: null, search: "", hash: "", preference: undefined };

/** What the head script leaves on the page before the first paint. */
function viewBeforePaint(address: string, stored: string | null, state: unknown = null) {
  window.history.replaceState(state, "", `/seri/bir-yazi${address}`);
  if (stored === null) window.localStorage.removeItem(PREFERENCES_STORAGE_KEY);
  else window.localStorage.setItem(PREFERENCES_STORAGE_KEY, stored);
  document.documentElement.removeAttribute(VIEW_ATTRIBUTE);
  new Function(READING_VIEW_SCRIPT)();
  return document.documentElement.getAttribute(VIEW_ATTRIBUTE);
}

afterEach(() => {
  window.localStorage.clear();
  window.history.replaceState(null, "", "/");
  document.documentElement.removeAttribute(VIEW_ATTRIBUTE);
});

describe("the view an address names", () => {
  it("is none when the address says nothing about it", () => {
    expect(viewFromAddress("", "")).toBeNull();
    expect(viewFromAddress("?baska=1", "")).toBeNull();
    expect(viewFromAddress("?gorunum=resim", "")).toBeNull();
  });

  it("is the one in the query", () => {
    expect(viewFromAddress("?gorunum=ozet", "")).toBe("ozet");
    expect(viewFromAddress("?gorunum=tam&x=1", "")).toBe("tam");
  });

  it("is the full text for a saved place, a highlight or a section, which live there", () => {
    expect(viewFromAddress("?place=1", "")).toBe("tam");
    expect(viewFromAddress("?highlight=abc&gorunum=ozet", "")).toBe("tam");
    expect(viewFromAddress("", "#softmax")).toBe("tam");
  });

  it("is not decided by the skip link, which exists in both views", () => {
    expect(viewFromAddress("", "#main")).toBeNull();
    expect(viewFromAddress("?gorunum=ozet", "#main")).toBe("ozet");
  });
});

describe("the view a history entry was shown in", () => {
  it("is read from the entry", () => {
    expect(viewOfEntry({ gorunum: "ozet", __NA: true })).toBe("ozet");
    expect(viewOfEntry({ gorunum: "tam" })).toBe("tam");
  });

  it("is unknown for an entry nobody stamped", () => {
    expect(viewOfEntry(null)).toBeNull();
    expect(viewOfEntry("ozet")).toBeNull();
    expect(viewOfEntry({ gorunum: "resim" })).toBeNull();
  });
});

describe("resolveView", () => {
  it("gives a reader who never chose the full text", () => {
    expect(resolveView(OPENED_PLAIN)).toBe("tam");
  });

  it("follows the preference when the address leaves the choice open", () => {
    expect(resolveView({ ...OPENED_PLAIN, preference: "ozet" })).toBe("ozet");
  });

  it("puts the address before the preference", () => {
    const opened = { ...OPENED_PLAIN, preference: "ozet" as const };
    expect(resolveView({ ...opened, search: "?gorunum=tam" })).toBe("tam");
    expect(resolveView({ ...opened, search: "?place=1" })).toBe("tam");
    expect(resolveView({ ...OPENED_PLAIN, search: "?gorunum=ozet" })).toBe("ozet");
  });

  it("reopens an entry in the view it was left in, whatever was chosen since", () => {
    expect(resolveView({ ...OPENED_PLAIN, state: { gorunum: "tam" }, preference: "ozet" })).toBe(
      "tam",
    );
    expect(resolveView({ ...OPENED_PLAIN, state: { gorunum: "ozet" }, search: "?place=1" })).toBe(
      "ozet",
    );
  });
});

describe("withView", () => {
  it("leaves a full-text link at today's address", () => {
    expect(withView("/seri/a", "tam")).toBe("/seri/a");
  });

  it("carries the summary view in the address", () => {
    expect(withView("/seri/a", "ozet")).toBe("/seri/a?gorunum=ozet");
    expect(withView("/seri/a?x=1", "ozet")).toBe("/seri/a?x=1&gorunum=ozet");
  });

  it("names the full text for a reader whose choice would open the summary", () => {
    expect(withView("/seri/a", "tam", "ozet")).toBe("/seri/a?gorunum=tam");
    expect(withView("/seri/a", "tam", "tam")).toBe("/seri/a");
    expect(withView("/seri/a", "ozet", "tam")).toBe("/seri/a?gorunum=ozet");
  });
});

describe("inView", () => {
  it("names the full text too, so the reader's choice of the summaries does not decide", () => {
    expect(inView("/seri/a", "tam")).toBe("/seri/a?gorunum=tam");
    expect(inView("/seri/a?x=1", "ozet")).toBe("/seri/a?x=1&gorunum=ozet");
    expect(resolveView({ ...OPENED_PLAIN, search: "?gorunum=tam", preference: "ozet" })).toBe(
      "tam",
    );
  });
});

describe("sameOpening", () => {
  it("keeps what the chapter reads from its address, and nothing else", () => {
    expect(sameOpening("/boun/a", {})).toBe("/boun/a");
    expect(sameOpening("/boun/a", { gorunum: "tam" })).toBe("/boun/a?gorunum=tam");
    expect(sameOpening("/boun/a", { gorunum: "ozet", utm_source: "x" })).toBe(
      "/boun/a?gorunum=ozet",
    );
    expect(sameOpening("/boun/a", { place: "1" })).toBe("/boun/a?place=1");
    const marked = sameOpening("/boun/a", { highlight: "a&b=c d" });
    expect(new URL(marked, "http://x").searchParams.get("highlight")).toBe("a&b=c d");
    expect(sameOpening("/boun/a", { gorunum: ["ozet", "tam"] })).toBe("/boun/a");
  });
});

describe("the head script", () => {
  const store = (readingView: unknown) => JSON.stringify({ version: 1, readingView });

  it.each([
    ["", null, null],
    ["", store("ozet"), null],
    ["", store("tam"), null],
    ["?gorunum=ozet", null, null],
    ["?gorunum=tam", store("ozet"), null],
    ["?gorunum=resim", store("ozet"), null],
    ["?place=1", store("ozet"), null],
    ["?highlight=h1", store("ozet"), null],
    ["#softmax", store("ozet"), null],
    ["#main", store("ozet"), null],
    ["", store("ozet"), { gorunum: "tam" }],
    ["?place=1", store("tam"), { gorunum: "ozet" }],
    ["", store("ozet"), { gorunum: "resim" }],
  ])("picks what the application will pick: %s %s %o", (address, stored, state) => {
    const url = new URL(`https://ornek.test/${address}`);
    const preference = stored ? (JSON.parse(stored).readingView as "tam" | "ozet") : undefined;
    expect(viewBeforePaint(address, stored, state)).toBe(
      resolveView({ state, search: url.search, hash: url.hash, preference }),
    );
  });

  it("falls back to the full text on a record it cannot read", () => {
    expect(viewBeforePaint("", "{bozuk")).toBe("tam");
    expect(viewBeforePaint("", store("resim"))).toBe("tam");
    expect(viewBeforePaint("", "null")).toBe("tam");
  });

  it("cannot close the script element it is written into", () => {
    expect(READING_VIEW_SCRIPT).not.toMatch(/<\/script/i);
  });
});

it("applyViewAttribute tells the stylesheet which body to show", () => {
  applyViewAttribute("ozet");
  expect(document.documentElement.getAttribute(VIEW_ATTRIBUTE)).toBe("ozet");
  applyViewAttribute("tam");
  expect(document.documentElement.getAttribute(VIEW_ATTRIBUTE)).toBe("tam");
});
