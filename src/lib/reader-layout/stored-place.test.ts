import { afterEach, describe, expect, it } from "vitest";
import type { ReadingAnchor } from "@/lib/reader-data/schema";
import { findStoredPlace, type StoredPlace } from "./stored-place";

/** An article of the kind a series chapter is: it opens on an `h2`. */
const ARTICLE = `
  <h2 id="giris">Giriş</h2>
  <p>Bir modelin kaybı, tahmini ile gerçek arasındaki uzaklığı tek sayıya indirir.</p>
  <h2 id="ornek">Örnek</h2>
  <p>Eğimi elli olan yerde küçük bir adım kaybı belirgin biçimde düşürür.</p>
  <h2 id="sinir">Sınır</h2>
  <p>Adım büyüdükçe doğrusal yaklaşım bozulur ve kayıp yeniden artabilir.</p>
`;

function render(html = ARTICLE): HTMLElement {
  const root = document.createElement("div");
  root.innerHTML = html;
  document.body.append(root);
  return root;
}

function anchorOn(exactText: string, blockIndex = 1): ReadingAnchor {
  return { exactText, prefixText: "", suffixText: "", blockIndex, blockOffset: 0.4 };
}

function stored(part: Partial<StoredPlace>): StoredPlace {
  return { anchor: null, headingId: "ornek", ratio: 0.5, ...part };
}

const KEPT = "Eğimi elli olan yerde küçük bir adım kaybı belirgin biçimde düşürür.";
const REMOVED = "Bu paragraf yeni metinde hiçbir biçimde yer almıyor, sözcükleri de başka.";

describe("findStoredPlace", () => {
  afterEach(() => document.body.replaceChildren());

  it("returns to the paragraph itself while it is still in the text", () => {
    const root = render();
    const place = findStoredPlace(root, stored({ anchor: anchorOn(KEPT) }), true);

    expect(place.kind).toBe("paragraph");
    if (place.kind !== "paragraph") return;
    expect(place.at.block.textContent).toBe(KEPT);
    expect(place.at.blockOffset).toBe(0.4);
  });

  it("falls back to the start of the section, not to a share of the page", () => {
    const root = render();
    expect(findStoredPlace(root, stored({ anchor: anchorOn(REMOVED) }), true)).toEqual({
      kind: "section",
      headingId: "ornek",
    });
  });

  it("goes to the start of the text when the section was removed as well", () => {
    const root = render();
    const gone = stored({ anchor: anchorOn(REMOVED), headingId: "kaldirilan-bolum", ratio: 0.9 });
    expect(findStoredPlace(root, gone, true)).toEqual({ kind: "start" });
  });

  it("does not trust a bare ratio once its section is gone", () => {
    const root = render();
    const old = stored({ headingId: "kaldirilan-bolum", ratio: 0.9 });
    expect(findStoredPlace(root, old, true)).toEqual({ kind: "start" });
  });

  it("estimates within the section for a record that never had a paragraph", () => {
    const root = render();
    expect(findStoredPlace(root, stored({ ratio: 0.5 }), true)).toEqual({
      kind: "estimate",
      headingId: "ornek",
      ratio: 0.5,
    });
  });

  it("has nothing but the ratio for a record tied to neither a paragraph nor a section", () => {
    const root = render();
    expect(findStoredPlace(root, stored({ headingId: null, ratio: 0.5 }), true)).toEqual({
      kind: "estimate",
      headingId: null,
      ratio: 0.5,
    });
  });

  it("goes to the start when a paragraph above the first heading is gone", () => {
    const root = render();
    const intro = stored({ anchor: anchorOn(REMOVED, 0), headingId: null });
    expect(findStoredPlace(root, intro, true)).toEqual({ kind: "start" });
  });

  it("keeps the old estimate for a text that is never edited", () => {
    const root = render();
    const lost = stored({ anchor: anchorOn(REMOVED), headingId: "kaldirilan-bolum", ratio: 0.9 });
    expect(findStoredPlace(root, lost, false)).toEqual({
      kind: "estimate",
      headingId: "kaldirilan-bolum",
      ratio: 0.9,
    });
  });
});
