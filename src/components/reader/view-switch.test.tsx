import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ViewSwitch } from "./view-switch";

afterEach(cleanup);

describe("ViewSwitch", () => {
  it("says which of the two views is open", () => {
    render(<ViewSwitch view="ozet" onChoose={() => {}} />);
    expect(screen.getByRole("radiogroup", { name: "Görünüm" })).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: "Özet" })).toBeChecked();
    expect(screen.getByRole("radio", { name: "Tam metin" })).not.toBeChecked();
  });

  it("tells a press of a pointer from one of the keyboard", () => {
    const onChoose = vi.fn();
    render(<ViewSwitch view="tam" onChoose={onChoose} />);
    fireEvent.click(screen.getByRole("radio", { name: "Özet" }), { detail: 1 });
    expect(onChoose).toHaveBeenCalledWith("ozet", true);
  });

  it("switches with one click", () => {
    const onChoose = vi.fn();
    render(<ViewSwitch view="tam" onChoose={onChoose} />);
    fireEvent.click(screen.getByRole("radio", { name: "Özet" }));
    expect(onChoose).toHaveBeenCalledWith("ozet", false);
  });

  it("is one stop for the keyboard, and one arrow key switches", () => {
    const onChoose = vi.fn();
    render(<ViewSwitch view="tam" onChoose={onChoose} />);
    const open = screen.getByRole("radio", { name: "Tam metin" });
    expect(open).toHaveAttribute("tabindex", "0");
    expect(screen.getByRole("radio", { name: "Özet" })).toHaveAttribute("tabindex", "-1");

    open.focus();
    fireEvent.keyDown(open, { key: "ArrowLeft" });
    expect(onChoose).toHaveBeenCalledWith("ozet", false);
    expect(screen.getByRole("radio", { name: "Özet" })).toHaveFocus();
  });

  it("keeps its arrow keys from turning a page of the paged layout", () => {
    const onPage = vi.fn();
    window.addEventListener("keydown", (event) => !event.defaultPrevented && onPage());
    render(<ViewSwitch view="tam" onChoose={() => {}} />);
    fireEvent.keyDown(screen.getByRole("radio", { name: "Tam metin" }), { key: "ArrowRight" });
    expect(onPage).not.toHaveBeenCalled();
  });
});
