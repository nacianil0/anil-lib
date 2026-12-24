import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { ResetReadingState } from "./reset-reading-state";

const hoisted = vi.hoisted(() => ({
  refresh: vi.fn(),
  action: vi.fn(),
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ refresh: hoisted.refresh }),
}));

vi.mock("./actions", () => ({
  resetReadingAction: hoisted.action,
}));

const { ResetReadingForm } = await import("./reset-reading-form");

const USER_ID = "00000000-0000-4000-8000-00000000000a";

function renderForm(counts: { savedPlaceCount?: number; highlightCount?: number } = {}) {
  return render(
    <ResetReadingForm
      highlightCount={counts.highlightCount ?? 2}
      savedPlaceCount={counts.savedPlaceCount ?? 3}
      userId={USER_ID}
      username="anil"
    />,
  );
}

describe("ResetReadingForm", () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  // The confirm ignores presses in the first moments after arming; tests move the
  // clock on explicitly when they mean a deliberate confirm.
  let now = 1_000_000;
  function later() {
    now += 1_000;
  }

  beforeEach(() => {
    now = 1_000_000;
    vi.spyOn(Date, "now").mockImplementation(() => now);
    hoisted.refresh.mockClear();
    hoisted.action.mockReset();
    hoisted.action.mockImplementation(
      async (): Promise<ResetReadingState> => ({
        status: "success",
        progress: 7,
        savedPlaces: 3,
        highlights: 0,
      }),
    );
  });

  const start = () => screen.getByRole("button", { name: "Okuma ilerlemesini sıfırla" });
  const confirm = () => screen.getByRole("button", { name: "Sıfırla" });
  const cancel = () => screen.getByRole("button", { name: "Vazgeç" });

  it("needs two presses: the first only asks, and can be taken back", async () => {
    renderForm();
    expect(screen.queryByRole("button", { name: "Sıfırla" })).toBeNull();

    fireEvent.click(start());
    expect(
      screen.getByText(
        "anil için bütün serilerdeki ilerleme silinir. Yer imleri ve vurgular, aşağıda seçmezsen kalır. Geri alınamaz.",
      ),
    ).toBeInTheDocument();
    fireEvent.click(cancel());
    expect(screen.queryByRole("button", { name: "Sıfırla" })).toBeNull();
    await waitFor(() => expect(start()).toHaveFocus());

    // Escape backs out as well.
    fireEvent.click(start());
    fireEvent.keyDown(cancel(), { key: "Escape" });
    expect(screen.queryByRole("button", { name: "Sıfırla" })).toBeNull();
    expect(hoisted.action).not.toHaveBeenCalled();
  });

  it("sends the chosen extras with the account id, reports the counts and refreshes", async () => {
    renderForm();

    fireEvent.click(start());
    fireEvent.click(screen.getByRole("checkbox", { name: /Yer imlerini de sil/ }));
    later();
    fireEvent.click(confirm());

    await waitFor(() => expect(hoisted.refresh).toHaveBeenCalled());
    const [, formData] = hoisted.action.mock.calls[0] as [unknown, FormData];
    expect(formData.get("userId")).toBe(USER_ID);
    expect(formData.get("savedPlaces")).toBe("on");
    expect(formData.get("highlights")).toBeNull();
    expect(
      await screen.findByText(/Sıfırlandı: 7 yazının ilerlemesi silindi, 3 yer imi kaldırıldı/),
    ).toBeInTheDocument();
    // Another reset needs two presses again, and starts from no extras.
    fireEvent.click(start());
    expect(screen.getByRole("checkbox", { name: /Yer imlerini de sil/ })).not.toBeChecked();
  });

  it("puts focus on backing out, and ignores a confirm that follows the first press", () => {
    renderForm();
    fireEvent.click(start());
    expect(cancel()).toHaveFocus();

    // The second click of a double-click, a double-tap or a repeated key press.
    now += 200;
    fireEvent.click(confirm());
    expect(hoisted.action).not.toHaveBeenCalled();
    expect(confirm()).toBeInTheDocument();
  });

  it("offers no extra that has nothing to remove", () => {
    renderForm({ savedPlaceCount: 0, highlightCount: 0 });
    fireEvent.click(start());
    expect(screen.getByRole("checkbox", { name: /Yer imlerini de sil/ })).toBeDisabled();
    expect(screen.getByRole("checkbox", { name: /Vurguları da sil/ })).toBeDisabled();
  });

  it("says in the site's language that the connection failed, and keeps the choices", async () => {
    hoisted.action.mockRejectedValue(new TypeError("Failed to fetch"));
    renderForm();
    fireEvent.click(start());
    fireEvent.click(screen.getByRole("checkbox", { name: /Yer imlerini de sil/ }));
    later();
    fireEvent.click(confirm());

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Sıfırlanamadı. Bağlantını kontrol edip yeniden dene.",
    );
    expect(screen.getByRole("checkbox", { name: /Yer imlerini de sil/ })).toBeChecked();
    expect(hoisted.refresh).not.toHaveBeenCalled();
  });

  it("shows the server's refusal and keeps the question open", async () => {
    hoisted.action.mockImplementation(
      async (): Promise<ResetReadingState> => ({
        status: "error",
        message: "Bu işlem için yetkin yok.",
      }),
    );
    renderForm();
    fireEvent.click(start());
    later();
    fireEvent.click(confirm());

    expect(await screen.findByText("Bu işlem için yetkin yok.")).toBeInTheDocument();
    expect(confirm()).toBeInTheDocument();
    expect(hoisted.refresh).not.toHaveBeenCalled();
  });
});
