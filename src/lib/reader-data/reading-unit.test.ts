import { describe, expect, it } from "vitest";
import { articleIdOf, isOzetUnit, readingUnitId, unitOf, withOzetUnits } from "./reading-unit";

const ARTICLE = "article_0c6f7f0e-7f6b-4b0e-9a57-3f0f3d1f0a01";

describe("reading units", () => {
  it("keeps the full text under the article's own id, so every stored record stays valid", () => {
    expect(readingUnitId(ARTICLE, "tam")).toBe(ARTICLE);
  });

  it("gives the teaching summary an id of its own that leads back to the article", () => {
    const unit = readingUnitId(ARTICLE, "ozet");
    expect(unit).not.toBe(ARTICLE);
    expect(isOzetUnit(unit)).toBe(true);
    expect(isOzetUnit(ARTICLE)).toBe(false);
    expect(articleIdOf(unit)).toBe(ARTICLE);
    expect(articleIdOf(ARTICLE)).toBe(ARTICLE);
    // The stored schema caps an article id at 100 characters.
    expect(unit.length).toBeLessThanOrEqual(100);
  });

  it("reads a chapter without a summary in its full text, whichever view is open", () => {
    expect(unitOf({ articleId: "a", hasOzet: true }, "ozet")).toBe("a~ozet");
    expect(unitOf({ articleId: "a", hasOzet: true }, "tam")).toBe("a");
    expect(unitOf({ articleId: "a" }, "ozet")).toBe("a");
  });

  it("lists both units of every article", () => {
    expect(withOzetUnits(["a", "b"])).toEqual(["a", "b", "a~ozet", "b~ozet"]);
  });
});
