import { cleanup, render, waitFor } from "@testing-library/react";
import { useRef } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { ScrollRegions } from "./scroll-regions";

function Page({ role }: { role?: "group" | "region" }) {
  const root = useRef<HTMLDivElement>(null);
  return (
    <div ref={root}>
      <pre data-testid="genis">uzun komut</pre>
      <pre data-testid="dar">kısa</pre>
      <ScrollRegions containerRef={root} layoutVersion={0} role={role} />
    </div>
  );
}

const own = Object.getOwnPropertyDescriptor(Element.prototype, "scrollWidth");

describe("ScrollRegions", () => {
  beforeEach(() => {
    // jsdom lays nothing out: one block is said to be wider than its column.
    Object.defineProperty(Element.prototype, "scrollWidth", {
      configurable: true,
      get(this: Element) {
        return this.matches("[data-testid='genis']") ? 500 : 0;
      },
    });
  });
  afterEach(() => {
    cleanup();
    if (own) Object.defineProperty(Element.prototype, "scrollWidth", own);
  });

  it("makes only the block that overflows reachable by keyboard, and says what it is", async () => {
    const { getByTestId } = render(<Page />);
    await waitFor(() => expect(getByTestId("genis").getAttribute("tabindex")).toBe("0"));
    expect(getByTestId("genis").getAttribute("aria-label")).toBe("Kod örneği, yana kaydırılır");
    expect(getByTestId("genis").getAttribute("role")).toBe("region");
    expect(getByTestId("dar").hasAttribute("tabindex")).toBe(false);
  });

  it("can name them without adding a landmark for each", async () => {
    const { getByTestId } = render(<Page role="group" />);
    await waitFor(() => expect(getByTestId("genis").getAttribute("role")).toBe("group"));
    expect(getByTestId("genis").getAttribute("aria-label")).toBe("Kod örneği, yana kaydırılır");
  });
});
