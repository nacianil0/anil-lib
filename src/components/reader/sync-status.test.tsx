import { act, cleanup, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ReaderDataProvider } from "@/lib/reader-data/use-reader-data";
import { SyncAlert, SyncLine } from "./sync-status";

/** The account's record, answering with this status. */
function answer(status: number) {
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => new Response(JSON.stringify({ message: "olmadı" }), { status })),
  );
}

async function show() {
  await act(async () => {
    render(
      <ReaderDataProvider workspaceId="test-workspace" mode="account">
        <SyncAlert expanded={false} onOpen={() => {}} />
        <SyncLine />
      </ReaderDataProvider>,
    );
  });
}

beforeEach(() => {
  window.localStorage.clear();
  window.history.replaceState(null, "", "/seri/yazi?gorunum=ozet");
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("a reading that does not reach the account", () => {
  it("is said in words, with a way to try again", async () => {
    answer(500);
    await show();
    await waitFor(() =>
      // Once in the toolbar, once in the line that the menu and the settings carry.
      expect(screen.getAllByText("Okuman hesabına kaydedilemedi")).toHaveLength(2),
    );
    expect(screen.getAllByRole("button", { name: "Yeniden dene" })).toHaveLength(2);
  });

  it("sends a signed-out reader to sign in, and back to this very page", async () => {
    answer(401);
    await show();
    await waitFor(() => expect(screen.getAllByText("Oturumun kapanmış")).toHaveLength(2));
    const links = screen.getAllByRole("link", { name: "Giriş yap" });
    expect(links).toHaveLength(2);
    for (const link of links) {
      expect(link).toHaveAttribute(
        "href",
        `/login?next=${encodeURIComponent("/seri/yazi?gorunum=ozet")}`,
      );
    }
    expect(screen.queryByRole("button", { name: "Yeniden dene" })).toBeNull();
  });
});
