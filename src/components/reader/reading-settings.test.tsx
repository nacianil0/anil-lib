import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { DEFAULT_PREFERENCES } from "@/lib/preferences/schema";
import { PREFERENCES_STORAGE_KEY } from "@/lib/reader/version";
import { ReaderPreferencesProvider } from "@/lib/preferences/use-reader-preferences";
import { ReadingSettings, ReadingSettingsFields } from "./reading-settings";

describe("ReadingSettings", () => {
  afterEach(cleanup);

  beforeEach(() => {
    window.localStorage.clear();
    Object.defineProperty(window, "matchMedia", {
      configurable: true,
      value: () => ({
        matches: false,
        addEventListener: () => undefined,
        removeEventListener: () => undefined,
      }),
    });
  });

  it("applies and persists the expanded typography controls", async () => {
    render(
      <ReaderPreferencesProvider>
        <ReadingSettings />
      </ReaderPreferencesProvider>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Okuma ayarları" }));
    const dialog = screen.getByRole("dialog", { name: "Okuma ayarları" });
    const controls = within(dialog);

    fireEvent.click(
      within(controls.getByRole("group", { name: "Okuma düzeni" })).getByRole("button", {
        name: "Sayfalı",
      }),
    );
    fireEvent.click(
      within(controls.getByRole("group", { name: "Okuma alanı" })).getByRole("button", {
        name: "Tam",
      }),
    );
    fireEvent.click(controls.getByRole("button", { name: "Metni büyüt" }));
    fireEvent.click(
      within(controls.getByRole("group", { name: "Satır aralığı" })).getByRole("button", {
        name: "Ferah",
      }),
    );

    // The finer typography waits behind one disclosure.
    expect(controls.queryByRole("group", { name: "Paragraf aralığı" })).toBeNull();
    const fine = controls.getByRole("button", { name: /İnce ayarlar/ });
    expect(fine).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(fine);
    expect(fine).toHaveAttribute("aria-expanded", "true");

    fireEvent.click(
      within(controls.getByRole("group", { name: "Paragraf aralığı" })).getByRole("button", {
        name: "Ferah",
      }),
    );
    fireEvent.click(
      within(controls.getByRole("group", { name: "İlk satır girintisi" })).getByRole("button", {
        name: "Klasik",
      }),
    );
    fireEvent.click(
      within(controls.getByRole("group", { name: "Heceleme" })).getByRole("button", {
        name: "Otomatik",
      }),
    );
    fireEvent.click(
      within(controls.getByRole("group", { name: "Yazı tipi" })).getByRole("button", {
        name: "Sade",
      }),
    );
    fireEvent.click(
      within(controls.getByRole("group", { name: "Harf aralığı" })).getByRole("button", {
        name: "Ferah",
      }),
    );
    fireEvent.click(
      within(controls.getByRole("group", { name: "Tema" })).getByRole("button", {
        name: "Sepya",
      }),
    );
    fireEvent.click(controls.getByRole("switch", { name: "Odak modu" }));

    await waitFor(() => {
      expect(document.documentElement.style.getPropertyValue("--reader-paragraph-spacing")).toBe(
        "1.75rem",
      );
      expect(document.documentElement.style.getPropertyValue("--reader-first-line-indent")).toBe(
        "1.75em",
      );
      expect(document.documentElement.style.getPropertyValue("--reader-hyphens")).toBe("auto");
      expect(document.documentElement.style.getPropertyValue("--reader-flow-width")).toBe("100%");
      expect(document.documentElement.style.getPropertyValue("--reader-letter-spacing")).toBe(
        "0.025em",
      );
      expect(document.documentElement).toHaveClass("sepia");
    });

    // Changed fine settings stay visible when the disclosure is folded again.
    fireEvent.click(controls.getByRole("button", { name: /İnce ayarlar/ }));
    expect(controls.getByText("3 değişiklik")).toBeInTheDocument();

    const stored = JSON.parse(window.localStorage.getItem(PREFERENCES_STORAGE_KEY) ?? "{}");
    expect(stored).toMatchObject({
      paragraphSpacing: "relaxed",
      firstLineIndent: "classic",
      hyphenation: "auto",
      readingMode: "paged",
      measure: "full",
      fontScale: "large",
      lineSpacing: "relaxed",
      fontFamily: "sans",
      letterSpacing: "relaxed",
      theme: "sepia",
      focusMode: true,
    });
  });

  it("offers the line guide as a switch and no longer offers text alignment", async () => {
    render(
      <ReaderPreferencesProvider>
        <ReadingSettings />
      </ReaderPreferencesProvider>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Okuma ayarları" }));
    const dialog = screen.getByRole("dialog", { name: "Okuma ayarları" });
    expect(within(dialog).queryByRole("group", { name: "Metin hizası" })).toBeNull();

    const lineGuide = within(dialog).getByRole("switch", { name: "Satır kılavuzu" });
    expect(lineGuide).toHaveAttribute("aria-checked", "false");
    expect(lineGuide).toHaveAccessibleDescription("Satırları dönüşümlü tonlar");
    expect(within(dialog).getByRole("switch", { name: "Odak modu" })).toHaveAccessibleDescription(
      "Kenar çubuğunu gizler",
    );

    fireEvent.click(lineGuide);
    await waitFor(() => expect(lineGuide).toHaveAttribute("aria-checked", "true"));

    const stored = JSON.parse(window.localStorage.getItem(PREFERENCES_STORAGE_KEY) ?? "{}");
    expect(stored.lineGuide).toBe(true);
    expect(stored).not.toHaveProperty("textAlign");
    expect(stored).not.toHaveProperty("coloredLines");
  });

  it("closes from the panel and hands focus back to the trigger", async () => {
    render(
      <ReaderPreferencesProvider>
        <ReadingSettings />
      </ReaderPreferencesProvider>,
    );

    const trigger = screen.getByRole("button", { name: "Okuma ayarları" });
    fireEvent.click(trigger);
    const dialog = screen.getByRole("dialog", { name: "Okuma ayarları" });
    // Keyboard users must land inside the panel rather than tabbing the whole page.
    await waitFor(() => expect(document.activeElement).toBe(dialog));

    fireEvent.click(within(dialog).getByRole("button", { name: "Ayarları kapat" }));
    await waitFor(() =>
      expect(screen.queryByRole("dialog", { name: "Okuma ayarları" })).toBeNull(),
    );
    expect(document.activeElement).toBe(trigger);
  });

  it("says when the paged layout cannot apply at this width", async () => {
    render(
      <ReaderPreferencesProvider>
        <ReadingSettings isPagedAvailable={false} />
      </ReaderPreferencesProvider>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Okuma ayarları" }));
    const dialog = screen.getByRole("dialog", { name: "Okuma ayarları" });
    expect(within(dialog).getByText("Geniş ekranlarda iki sütun")).toBeInTheDocument();

    fireEvent.click(
      within(within(dialog).getByRole("group", { name: "Okuma düzeni" })).getByRole("button", {
        name: "Sayfalı",
      }),
    );
    await waitFor(() =>
      expect(
        within(dialog).getByText("Bu ekran genişliğinde tek sütun kullanılıyor."),
      ).toBeInTheDocument(),
    );
  });

  it("explains the reset before it happens and disarms when the panel is reopened", async () => {
    render(
      <ReaderPreferencesProvider>
        <ReadingSettings />
      </ReaderPreferencesProvider>,
    );

    const trigger = screen.getByRole("button", { name: "Okuma ayarları" });
    fireEvent.click(trigger);
    const dialog = screen.getByRole("dialog", { name: "Okuma ayarları" });
    expect(
      within(dialog).getByText("Bütün okuma tercihleri varsayılana döner."),
    ).toBeInTheDocument();

    fireEvent.click(within(dialog).getByRole("button", { name: "Tercihleri sıfırla" }));
    await waitFor(() =>
      expect(
        within(dialog).getByText("Emin misin? Onaylamak için tekrar dokun."),
      ).toBeInTheDocument(),
    );

    // Closing and reopening must not leave a primed destructive action behind.
    fireEvent.keyDown(document, { key: "Escape" });
    fireEvent.click(trigger);
    const reopened = screen.getByRole("dialog", { name: "Okuma ayarları" });
    expect(
      within(reopened).getByText("Bütün okuma tercihleri varsayılana döner."),
    ).toBeInTheDocument();
  });

  it("supports the full text-size range and resets every preference", async () => {
    render(
      <ReaderPreferencesProvider>
        <ReadingSettings />
      </ReaderPreferencesProvider>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Okuma ayarları" }));
    const dialog = screen.getByRole("dialog", { name: "Okuma ayarları" });
    const decrease = within(dialog).getByRole("button", { name: "Metni küçült" });
    const increase = within(dialog).getByRole("button", { name: "Metni büyüt" });

    fireEvent.click(decrease);
    fireEvent.click(decrease);
    await waitFor(() => expect(within(dialog).getByText("80%")).toBeInTheDocument());
    expect(decrease).toBeDisabled();

    for (let step = 0; step < 5; step += 1) fireEvent.click(increase);
    await waitFor(() => expect(within(dialog).getByText("135%")).toBeInTheDocument());
    expect(increase).toBeDisabled();

    fireEvent.click(within(dialog).getByRole("button", { name: "Tercihleri sıfırla" }));
    fireEvent.click(within(dialog).getByRole("button", { name: "Sıfırla" }));

    await waitFor(() => expect(within(dialog).getByText("100%")).toBeInTheDocument());
    const stored = JSON.parse(window.localStorage.getItem(PREFERENCES_STORAGE_KEY) ?? "{}");
    expect(stored).toMatchObject({
      fontScale: "standard",
      readingMode: "flow",
      measure: "standard",
      letterSpacing: "normal",
      theme: "system",
      focusMode: false,
    });
  });
});

describe("ReadingSettingsFields in a series reader", () => {
  afterEach(cleanup);
  beforeEach(() => {
    window.localStorage.clear();
    Object.defineProperty(window, "matchMedia", {
      configurable: true,
      value: () => ({
        matches: false,
        addEventListener: () => undefined,
        removeEventListener: () => undefined,
      }),
    });
  });

  it("leaves out on a phone what would change nothing there", () => {
    render(
      <ReaderPreferencesProvider>
        <ReadingSettingsFields isSeries isPagedAvailable={false} widths={["standard"]} />
      </ReaderPreferencesProvider>,
    );
    expect(screen.queryByRole("radiogroup", { name: "Okuma düzeni" })).toBeNull();
    expect(screen.queryByRole("radiogroup", { name: "Okuma alanı" })).toBeNull();
    expect(screen.queryByRole("switch", { name: "Odak modu" })).toBeNull();
    expect(screen.getByRole("button", { name: "Metni büyüt" })).toBeInTheDocument();
    expect(screen.getByRole("switch", { name: "Satır kılavuzu" })).toBeInTheDocument();
  });

  it("offers only the widths that differ here, and shows a wider choice as the widest", () => {
    window.localStorage.setItem(
      PREFERENCES_STORAGE_KEY,
      JSON.stringify({ ...DEFAULT_PREFERENCES, measure: "full" }),
    );
    render(
      <ReaderPreferencesProvider>
        <ReadingSettingsFields isSeries isPagedAvailable widths={["standard", "wide"]} />
      </ReaderPreferencesProvider>,
    );
    const widths = within(screen.getByRole("radiogroup", { name: "Okuma alanı" }));
    expect(widths.getAllByRole("radio").map((option) => option.textContent)).toEqual([
      "Standart",
      "Geniş",
    ]);
    expect(widths.getByRole("radio", { name: "Geniş" })).toBeChecked();
  });

  it("says the text size aloud and keeps the focus on the button at either end", () => {
    render(
      <ReaderPreferencesProvider>
        <ReadingSettingsFields isSeries isPagedAvailable />
      </ReaderPreferencesProvider>,
    );
    const bigger = screen.getByRole("button", { name: "Metni büyüt" });
    const said = () => screen.getAllByRole("status")[0];
    fireEvent.click(bigger);
    expect(said()).toHaveTextContent("110%");
    fireEvent.click(bigger);
    fireEvent.click(bigger);
    expect(said()).toHaveTextContent("135%");
    expect(bigger).toBeEnabled();
    expect(bigger).toHaveAttribute("aria-disabled", "true");
    fireEvent.click(bigger);
    expect(said()).toHaveTextContent("135%");
  });

  it("goes back to the defaults in one press, and undoes that in one more", () => {
    render(
      <ReaderPreferencesProvider>
        <ReadingSettingsFields isSeries isPagedAvailable />
      </ReaderPreferencesProvider>,
    );
    const press = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
    const size = () => document.documentElement.style.getPropertyValue("--reader-font-size");
    expect(screen.queryByRole("button", { name: "Varsayılana dön" })).toBeNull();
    const standard = size();
    press("Metni büyüt");
    const larger = size();
    expect(larger).not.toBe(standard);
    press("Varsayılana dön");
    expect(size()).toBe(standard);
    expect(screen.getByText("Varsayılana dönüldü")).toBeVisible();
    expect(screen.getByRole("button", { name: "Geri al" })).toHaveFocus();
    press("Geri al");
    expect(size()).toBe(larger);
    expect(screen.getByRole("button", { name: "Varsayılana dön" })).toHaveFocus();
  });

  it("offers hyphenation only in a browser that hyphenates Turkish", () => {
    const rows = vi.spyOn(HTMLElement.prototype, "offsetHeight", "get");
    const panel = () => {
      cleanup();
      render(
        <ReaderPreferencesProvider>
          <ReadingSettingsFields isSeries isPagedAvailable />
        </ReaderPreferencesProvider>,
      );
      fireEvent.click(screen.getByRole("button", { name: /İnce ayarlar/ }));
      return screen.queryByRole("radiogroup", { name: "Heceleme" });
    };
    rows.mockReturnValue(20);
    expect(panel()).toBeNull();
    rows.mockImplementation(function (this: HTMLElement) {
      return this.style.hyphens === "auto" ? 40 : 20;
    });
    expect(panel()).not.toBeNull();
    rows.mockRestore();
  });

  it("opens the finer typography in the panel's place, and comes back to its row", () => {
    render(
      <ReaderPreferencesProvider>
        <ReadingSettingsFields isSeries isPagedAvailable />
      </ReaderPreferencesProvider>,
    );
    const shown = () => screen.getAllByRole("radiogroup").map((group) => group.ariaLabel);
    const first = shown();
    expect(first).toEqual(["Tema", "Yazı tipi", "Satır aralığı", "Okuma düzeni", "Okuma alanı"]);

    fireEvent.click(screen.getByRole("button", { name: "İnce ayarlar" }));
    expect(screen.getByRole("button", { name: "Geri" })).toHaveFocus();
    expect(shown()).toEqual([
      "Yazı kalınlığı",
      "Paragraf aralığı",
      "İlk satır girintisi",
      "Harf aralığı",
    ]);
    fireEvent.click(
      within(screen.getByRole("radiogroup", { name: "Paragraf aralığı" })).getByRole("radio", {
        name: "Ferah",
      }),
    );

    fireEvent.click(screen.getByRole("button", { name: "Geri" }));
    expect(shown()).toEqual(first);
    // What was changed there stays visible here.
    expect(screen.getByRole("button", { name: /^İnce ayarlar.*1 değişiklik/ })).toHaveFocus();
  });

  it("names the themes instead of drawing them", () => {
    render(
      <ReaderPreferencesProvider>
        <ReadingSettingsFields isSeries isPagedAvailable />
      </ReaderPreferencesProvider>,
    );
    const themes = within(screen.getByRole("radiogroup", { name: "Tema" }));
    expect(themes.getAllByRole("radio").map((option) => option.textContent)).toEqual([
      "Açık",
      "Sepya",
      "Koyu",
      "Sistem",
    ]);
  });
});
