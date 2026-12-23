import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ReaderProgressProvider } from "@/lib/progress/use-reader-progress";
import { ResumeNotice, type Landing } from "./resume-notice";

function show(landing: Landing, revisedSinceRead = false) {
  render(
    <ReaderProgressProvider workspaceId="test-workspace">
      <ResumeNotice
        articleId="article-1"
        show
        landing={landing}
        preview="Eğimi elli olan yerde küçük bir adım"
        revisedSinceRead={revisedSinceRead}
        onDismiss={vi.fn()}
        onStartOver={vi.fn()}
      />
    </ReaderProgressProvider>,
  );
  return screen.getByRole("status");
}

describe("ResumeNotice", () => {
  afterEach(cleanup);

  it("says the reader is back at their paragraph", () => {
    const notice = show("paragraph");
    expect(notice).toHaveTextContent("Kaldığın yere dönüldü");
    expect(notice).toHaveTextContent("Eğimi elli olan yerde");
    expect(screen.getByRole("button", { name: "Baştan başla" })).toBeVisible();
  });

  it("says the paragraph changed and where the reader stands instead", () => {
    const notice = show("section");
    expect(notice).toHaveTextContent("Kaldığın paragraf değişti; bölümün başındasın");
    expect(notice).not.toHaveTextContent("Kaldığın yere dönüldü");
    // The stored words are no longer in the text; quoting them would mislead.
    expect(notice).not.toHaveTextContent("Eğimi elli olan yerde");
  });

  it("says the section is gone, and does not offer the start the reader is already at", () => {
    expect(show("start")).toHaveTextContent("Kaldığın bölüm değişti; yazının başındasın");
    expect(screen.queryByRole("button", { name: "Baştan başla" })).toBeNull();
  });

  it("names the mark, not the reading, when a mark led here", () => {
    expect(show("mark-section")).toHaveTextContent(
      "İşaretlediğin cümle değişti; bölümün başındasın",
    );
    expect(screen.queryByRole("button", { name: "Baştan başla" })).toBeNull();
  });

  it("puts a changed paragraph ahead of the general revision line", () => {
    const notice = show("section", true);
    expect(notice).toHaveTextContent("Kaldığın paragraf değişti");
    expect(notice).not.toHaveTextContent("gözden geçirildi");
  });
});
