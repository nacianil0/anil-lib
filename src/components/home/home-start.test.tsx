import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import type { ArticleDescriptor } from "@/lib/content/types";
import { LOCAL_WORKSPACE_ID } from "@/lib/auth/access";
import { storeReading, storeView } from "@/test/reader-record";
import { HomeStart } from "./home-start";

const ARTICLES: ArticleDescriptor[] = [1, 2, 3].map((readingOrder) => ({
  articleId: `a${readingOrder}`,
  slug: `bolum-${readingOrder}`,
  title: `${readingOrder}. bölümün adı`,
  category: "foundations",
  level: "beginner",
  readingOrder,
  classificationBatch: 0,
  hasOzet: true,
}));
const show = () => render(<HomeStart articles={ARTICLES} basePath="/seri" />);

beforeEach(() => window.localStorage.clear());
afterEach(cleanup);

describe("the front page's one action", () => {
  it("starts the series for a first visit", () => {
    show();
    expect(screen.getByRole("link", { name: "Seriye başla" })).toHaveAttribute(
      "href",
      "/seri/bolum-1",
    );
    expect(screen.getByRole("link", { name: "Bütün bölümler" })).toHaveAttribute("href", "/seri");
  });

  it("becomes the way back for someone who has read here before", () => {
    storeReading(LOCAL_WORKSPACE_ID, { a2: { ratio: 0.34 } });
    show();
    expect(screen.queryByRole("link", { name: "Seriye başla" })).toBeNull();
    expect(screen.getByRole("link", { name: "Kaldığın yerden devam et" })).toHaveAttribute(
      "href",
      "/seri/bolum-2",
    );
    expect(screen.getByText(/2\. bölümün adı/).closest("p")).toHaveTextContent("%34 okundu");
  });

  it("goes on in the summaries for a reader of those", () => {
    storeView("ozet");
    storeReading(LOCAL_WORKSPACE_ID, { "a1~ozet": { ratio: 1, completed: true } });
    show();
    expect(screen.getByRole("link", { name: "Kaldığın yerden devam et" })).toHaveAttribute(
      "href",
      "/seri/bolum-2?gorunum=ozet",
    );
    expect(screen.getByText(/2\. bölümün adı/).closest("p")).toHaveTextContent("Sıradaki bölüm");
  });
});
