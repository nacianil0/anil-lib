import { useRef } from "react";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { FigureViewer } from "./figure-viewer";

function Page() {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <>
      <div ref={ref}>
        <figure className="series-figure">
          <div className="series-figure-scroll">
            <svg viewBox="0 0 800 400" />
          </div>
          <button type="button" data-figure-zoom="">
            Şekli büyüt
          </button>
          <figcaption>Şekil 1. Kayıp eğrisi</figcaption>
        </figure>
      </div>
      <FigureViewer containerRef={ref} articleId="article-1" />
    </>
  );
}

const viewer = () => screen.queryByRole("dialog", { name: "Şekil 1. Kayıp eğrisi" });
const open = () => fireEvent.click(screen.getByRole("button", { name: "Şekli büyüt" }));

beforeEach(() => {
  vi.stubGlobal(
    "ResizeObserver",
    class {
      observe() {}
      disconnect() {}
    },
  );
  window.history.replaceState({ gorunum: "tam" }, "", "/seri/yazi");
  render(<Page />);
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("FigureViewer", () => {
  it("closes on the browser's Back, which would otherwise leave the chapter", async () => {
    open();
    expect(viewer()).toBeVisible();
    // The reader reads its view off the entry it is on, so the new one carries it too.
    expect(window.history.state).toMatchObject({ gorunum: "tam" });
    window.history.back();
    await waitFor(() => expect(viewer()).toBeNull());
    expect(window.location.pathname).toBe("/seri/yazi");
    expect(screen.getByRole("button", { name: "Şekli büyüt" })).toHaveFocus();
  });

  it("leaves no step behind when it is closed by its button or by Escape", async () => {
    const steps = window.history.length;
    open();
    fireEvent.click(screen.getByRole("button", { name: "Şekli kapat" }));
    await waitFor(() => expect(viewer()).toBeNull());
    open();
    fireEvent.keyDown(document, { key: "Escape" });
    await waitFor(() => expect(viewer()).toBeNull());
    expect(window.history.length).toBeLessThanOrEqual(steps + 1);
    expect(window.history.state).toMatchObject({ gorunum: "tam" });
  });
});
