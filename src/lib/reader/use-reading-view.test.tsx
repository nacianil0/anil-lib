import type { ReactNode } from "react";
import { act, cleanup, renderHook, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ReaderPreferencesProvider } from "@/lib/preferences/use-reader-preferences";
import { readPreferences, writePreferences } from "@/lib/preferences/storage";
import { DEFAULT_PREFERENCES } from "@/lib/preferences/schema";
import { VIEW_ATTRIBUTE } from "./reading-view";
import { useReadingView } from "./use-reading-view";

const wrapper = ({ children }: { children: ReactNode }) => (
  <ReaderPreferencesProvider>{children}</ReaderPreferencesProvider>
);

function open(hasOzet = true, onLeave = vi.fn(), enabled = true) {
  const onHistoryStep = vi.fn();
  const hook = renderHook(
    () => useReadingView({ enabled, articleId: "article_1", hasOzet, onLeave, onHistoryStep }),
    { wrapper },
  );
  return { ...hook, onLeave, onHistoryStep };
}

const address = () => window.location.pathname + window.location.search + window.location.hash;

beforeEach(() => {
  window.matchMedia = vi.fn().mockReturnValue({
    matches: false,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }) as unknown as typeof window.matchMedia;
  window.localStorage.clear();
  window.history.replaceState(null, "", "/seri/bir-yazi");
});
afterEach(cleanup);

describe("opening a chapter", () => {
  it("shows the full text to a reader who never chose", () => {
    const { result } = open();
    expect(result.current).toMatchObject({ view: "tam", requested: "tam", resolved: true });
    expect(document.documentElement.getAttribute(VIEW_ATTRIBUTE)).toBe("tam");
  });

  it("shows the summary to a reader who chose it", () => {
    writePreferences({ ...DEFAULT_PREFERENCES, readingView: "ozet" });
    expect(open().result.current.view).toBe("ozet");
  });

  it("shows the full text where there is no summary, and keeps what was asked for", () => {
    writePreferences({ ...DEFAULT_PREFERENCES, readingView: "ozet" });
    expect(open(false).result.current).toMatchObject({ view: "tam", requested: "ozet" });
  });

  it("does not write a preference the reader did not express", () => {
    window.history.replaceState(null, "", "/seri/bir-yazi?gorunum=ozet");
    expect(open().result.current.view).toBe("ozet");
    expect(readPreferences().readingView).toBeUndefined();
  });

  it("marks the entry without dropping what the router keeps in it", () => {
    window.history.replaceState({ __NA: true, tree: [1] }, "", "/seri/bir-yazi");
    open();
    expect(window.history.state).toEqual({ __NA: true, tree: [1], gorunum: "tam" });
  });
});

describe("choosing a view", () => {
  it("switches, remembers the choice and gives the view an address", () => {
    const { result, onLeave } = open();
    act(() => result.current.choose("ozet"));
    expect(result.current.view).toBe("ozet");
    expect(document.documentElement.getAttribute(VIEW_ATTRIBUTE)).toBe("ozet");
    expect(readPreferences().readingView).toBe("ozet");
    expect(address()).toBe("/seri/bir-yazi?gorunum=ozet");
    expect(onLeave).toHaveBeenCalledTimes(1);
  });

  it("leaves the old view before the new one is shown, while its place can still be read", () => {
    const seen: (string | null)[] = [];
    const { result } = open(
      true,
      vi.fn(() => seen.push(document.documentElement.getAttribute(VIEW_ATTRIBUTE))),
    );
    act(() => result.current.choose("ozet"));
    expect(seen).toEqual(["tam"]);
  });

  it("does nothing when the chosen view is already open", () => {
    const { result, onLeave } = open();
    const entries = window.history.length;
    act(() => result.current.choose("tam"));
    expect(window.history.length).toBe(entries);
    expect(onLeave).not.toHaveBeenCalled();
    expect(readPreferences().readingView).toBeUndefined();
  });

  it("drops a place, a highlight or a section from the address: that link was for the other entry", () => {
    window.history.replaceState(null, "", "/seri/bir-yazi?place=1&x=2#bolum");
    const { result } = open();
    act(() => result.current.choose("ozet"));
    expect(address()).toBe("/seri/bir-yazi?x=2&gorunum=ozet");
  });

  it("goes back to the entry it came from instead of stacking a third one", async () => {
    const { result } = open();
    act(() => result.current.choose("ozet"));
    const entries = window.history.length;
    act(() => result.current.choose("tam"));
    expect(result.current.view).toBe("tam");
    await waitFor(() => expect(address()).toBe("/seri/bir-yazi"));
    expect(window.history.length).toBe(entries);
    expect(result.current.view).toBe("tam");
    expect(readPreferences().readingView).toBe("tam");
  });
});

describe("back and forward", () => {
  it("reopen each entry in its own view and move the preference with the reader", async () => {
    const { result, onLeave } = open();
    act(() => result.current.choose("ozet"));

    act(() => window.history.back());
    await waitFor(() => expect(result.current.view).toBe("tam"));
    expect(document.documentElement.getAttribute(VIEW_ATTRIBUTE)).toBe("tam");
    expect(readPreferences().readingView).toBe("tam");
    expect(result.current.announcement).toBe("tam");
    expect(onLeave).toHaveBeenCalledTimes(2);

    act(() => window.history.forward());
    await waitFor(() => expect(result.current.view).toBe("ozet"));
    expect(readPreferences().readingView).toBe("ozet");
  });

  it("leave another page's entries alone", async () => {
    window.history.replaceState(null, "", "/seri");
    window.history.pushState(null, "", "/seri/bir-yazi?gorunum=ozet");
    const { result, onLeave } = open();
    act(() => window.history.back());
    await waitFor(() => expect(address()).toBe("/seri"));
    expect(result.current.view).toBe("ozet");
    expect(onLeave).not.toHaveBeenCalled();
    expect(readPreferences().readingView).toBeUndefined();
  });
});

describe("after a step in the history", () => {
  it("asks for the reader's place again, once the browser has scrolled on its own", async () => {
    const { result, onHistoryStep } = open();
    act(() => result.current.choose("ozet"));
    expect(onHistoryStep).not.toHaveBeenCalled();
    act(() => window.history.back());
    await waitFor(() => expect(result.current.view).toBe("tam"));
    expect(onHistoryStep).toHaveBeenCalledTimes(1);
  });

  it("does so too when the switch itself stepped back", async () => {
    const { result, onHistoryStep } = open();
    act(() => result.current.choose("ozet"));
    act(() => result.current.choose("tam"));
    await waitFor(() => expect(onHistoryStep).toHaveBeenCalledTimes(1));
    expect(result.current.view).toBe("tam");
  });
});

describe("in the archive", () => {
  it("does nothing: no attribute, no mark on the entry, no change of view", () => {
    document.documentElement.removeAttribute(VIEW_ATTRIBUTE);
    writePreferences({ ...DEFAULT_PREFERENCES, readingView: "ozet" });
    const { result } = open(false, vi.fn(), false);
    expect(result.current).toMatchObject({ view: "tam", requested: "tam", resolved: true });
    expect(document.documentElement.hasAttribute(VIEW_ATTRIBUTE)).toBe(false);
    expect(window.history.state).toBeNull();
  });
});
