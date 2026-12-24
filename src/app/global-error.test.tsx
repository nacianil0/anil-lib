import { cleanup, render } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { PREFERENCES_STORAGE_KEY } from "@/lib/reader/version";

vi.mock("next/font/google", () => {
  const font = ({ variable }: { variable: string }) => ({ variable: `has${variable}` });
  return { Inter: font, JetBrains_Mono: font, Newsreader: font };
});

const { default: GlobalError } = await import("./global-error");

afterEach(() => {
  cleanup();
  window.localStorage.clear();
  vi.restoreAllMocks();
});

it("stands in for the layout with the reader's own theme and the site's fonts", () => {
  vi.spyOn(console, "error").mockImplementation(() => {});
  window.localStorage.setItem(PREFERENCES_STORAGE_KEY, JSON.stringify({ theme: "sepia" }));
  render(<GlobalError error={new Error("kök")} />, { container: document as unknown as Element });
  const root = document.documentElement;
  expect(root).toHaveClass("sepia");
  expect(root).not.toHaveClass("dark");
  for (const name of ["newsreader", "inter", "jetbrains"])
    expect(root).toHaveClass(`has--font-${name}`);
});
