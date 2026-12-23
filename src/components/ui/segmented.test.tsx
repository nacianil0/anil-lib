import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Segmented } from "./segmented";

afterEach(cleanup);

const OPTIONS = [
  { value: "compact", label: "Sıkı" },
  { value: "balanced", label: "Dengeli" },
  { value: "relaxed", label: "Ferah" },
] as const;

function show(onChoose = vi.fn()) {
  render(
    <Segmented label="Satır aralığı" value="balanced" options={OPTIONS} onChoose={onChoose} />,
  );
  return onChoose;
}

describe("Segmented", () => {
  it("is a named group of choices with the chosen one marked", () => {
    show();
    const group = within(screen.getByRole("radiogroup", { name: "Satır aralığı" }));
    expect(group.getAllByRole("radio").map((option) => option.textContent)).toEqual([
      "Sıkı",
      "Dengeli",
      "Ferah",
    ]);
    expect(group.getByRole("radio", { name: "Dengeli" })).toBeChecked();
    expect(group.getByRole("radio", { name: "Ferah" })).not.toBeChecked();
  });

  it("chooses with one press, and says whether a pointer made it", () => {
    const onChoose = show();
    fireEvent.click(screen.getByRole("radio", { name: "Ferah" }), { detail: 1 });
    expect(onChoose).toHaveBeenCalledWith("relaxed", true);
    fireEvent.click(screen.getByRole("radio", { name: "Sıkı" }));
    expect(onChoose).toHaveBeenLastCalledWith("compact", false);
  });

  it("is one stop for the Tab key", () => {
    show();
    expect(screen.getAllByRole("radio").map((option) => option.tabIndex)).toEqual([-1, 0, -1]);
  });

  it("moves the choice and the focus with the arrow keys, around the ends too", () => {
    const onChoose = show();
    const at = (name: string) => screen.getByRole("radio", { name });
    fireEvent.keyDown(at("Dengeli"), { key: "ArrowRight" });
    expect(onChoose).toHaveBeenLastCalledWith("relaxed", false);
    expect(at("Ferah")).toHaveFocus();
    fireEvent.keyDown(at("Ferah"), { key: "ArrowDown" });
    expect(onChoose).toHaveBeenLastCalledWith("compact", false);
    expect(at("Sıkı")).toHaveFocus();
    fireEvent.keyDown(at("Sıkı"), { key: "ArrowUp" });
    expect(onChoose).toHaveBeenLastCalledWith("relaxed", false);
  });

  it("keeps its arrow keys from turning a page of the paged layout", () => {
    const onPage = vi.fn();
    const listen = (event: KeyboardEvent) => !event.defaultPrevented && onPage();
    window.addEventListener("keydown", listen);
    show();
    fireEvent.keyDown(screen.getByRole("radio", { name: "Dengeli" }), { key: "ArrowRight" });
    expect(onPage).not.toHaveBeenCalled();
    fireEvent.keyDown(screen.getByRole("radio", { name: "Dengeli" }), { key: "PageDown" });
    expect(onPage).toHaveBeenCalledOnce();
    window.removeEventListener("keydown", listen);
  });

  it("stays reachable when the saved value is none of the choices on this screen", () => {
    render(
      <Segmented
        label="Okuma alanı"
        value={"full" as string}
        options={OPTIONS}
        onChoose={vi.fn()}
      />,
    );
    expect(screen.getAllByRole("radio").map((option) => option.tabIndex)).toEqual([0, -1, -1]);
  });

  it("answers the same way in the archive, where each choice is announced as a button", () => {
    const onChoose = vi.fn();
    render(
      <Segmented
        asButtons
        label="Satır aralığı"
        value="balanced"
        options={OPTIONS}
        onChoose={onChoose}
      />,
    );
    const group = within(screen.getByRole("group", { name: "Satır aralığı" }));
    const chosen = group.getByRole("button", { name: "Dengeli" });
    expect(chosen).toHaveAttribute("aria-pressed", "true");
    expect(group.getByRole("button", { name: "Ferah" })).toHaveAttribute("aria-pressed", "false");
    fireEvent.keyDown(chosen, { key: "ArrowRight" });
    expect(onChoose).toHaveBeenCalledWith("relaxed", false);
    expect(group.getByRole("button", { name: "Ferah" })).toHaveFocus();
  });
});
