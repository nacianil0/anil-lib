import { useRef, useState } from "react";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ToolbarPanel } from "./toolbar-panel";

let phone = false;

function Tool() {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const tool = useRef<HTMLDivElement>(null);
  return (
    <>
      <div ref={tool}>
        <button ref={trigger} type="button" onClick={() => setOpen((value) => !value)}>
          İçindekiler
        </button>
        {open && (
          <ToolbarPanel
            title="İçindekiler"
            toolRef={tool}
            returnFocusRef={trigger}
            onClose={() => setOpen(false)}
          >
            <a href="#bir">Birinci bölüm</a>
          </ToolbarPanel>
        )}
      </div>
      <button type="button">Başka bir düğme</button>
    </>
  );
}

const panel = () => screen.queryByRole("dialog", { name: "İçindekiler" });
const trigger = () => screen.getByRole("button", { name: "İçindekiler" });

beforeEach(() => {
  window.matchMedia = vi.fn().mockImplementation(() => ({
    matches: phone,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  })) as unknown as typeof window.matchMedia;
});
afterEach(() => {
  cleanup();
  phone = false;
});

describe.each([
  ["on a wide screen", false],
  ["on a phone", true],
])("ToolbarPanel %s", (_, isPhone) => {
  beforeEach(() => {
    phone = isPhone;
    render(<Tool />);
    fireEvent.click(trigger());
  });

  it("is named, takes the focus and always shows a way out", () => {
    expect(panel()).toHaveFocus();
    fireEvent.click(screen.getByRole("button", { name: "Kapat" }));
    expect(panel()).toBeNull();
    expect(trigger()).toHaveFocus();
  });

  it("closes on Escape and gives the focus back", () => {
    fireEvent.keyDown(document, { key: "Escape" });
    expect(panel()).toBeNull();
    expect(trigger()).toHaveFocus();
  });
});

describe("ToolbarPanel on a wide screen", () => {
  beforeEach(() => {
    render(<Tool />);
    fireEvent.click(trigger());
  });

  it("closes when the reader uses something else, and leaves the focus to it", () => {
    const other = screen.getByRole("button", { name: "Başka bir düğme" });
    fireEvent.pointerDown(other);
    act(() => other.focus());
    expect(panel()).toBeNull();
    expect(other).toHaveFocus();
  });

  it("closes when the Tab key leaves it, so nothing focused lies hidden under it", () => {
    screen.getByRole("link", { name: "Birinci bölüm" }).focus();
    expect(panel()).not.toBeNull();
    const other = screen.getByRole("button", { name: "Başka bir düğme" });
    act(() => other.focus());
    expect(panel()).toBeNull();
    expect(other).toHaveFocus();
  });

  it("leaves its own button to its own click", () => {
    fireEvent.pointerDown(trigger());
    expect(panel()).not.toBeNull();
    fireEvent.click(trigger());
    expect(panel()).toBeNull();
  });

  it("does not lock the page behind it", () => {
    expect(document.body.style.overflow).toBe("");
  });
});

describe("ToolbarPanel on a phone", () => {
  beforeEach(() => {
    phone = true;
    render(<Tool />);
    fireEvent.click(trigger());
  });

  it("is modal: the page behind stays where it is until the sheet closes", () => {
    expect(panel()).toHaveAttribute("aria-modal", "true");
    expect(document.body.style.overflow).toBe("hidden");
    fireEvent.keyDown(document, { key: "Escape" });
    expect(document.body.style.overflow).toBe("");
  });

  it("closes on a tap outside", () => {
    fireEvent.click(screen.getByTestId("sheet-backdrop"));
    expect(panel()).toBeNull();
  });

  it("keeps Tab inside", () => {
    const link = screen.getByRole("link", { name: "Birinci bölüm" });
    link.focus();
    fireEvent.keyDown(document, { key: "Tab" });
    expect(screen.getByRole("button", { name: "Kapat" })).toHaveFocus();
    fireEvent.keyDown(document, { key: "Tab", shiftKey: true });
    expect(link).toHaveFocus();
  });
});
