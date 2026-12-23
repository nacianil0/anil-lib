import { describe, expect, it } from "vitest";
import { resolveTextAnchor, serializeTextAnchor } from "./text-anchor";

function rangeFor(text: Text, selected: string): Range {
  const start = text.data.indexOf(selected);
  const range = document.createRange();
  range.setStart(text, start);
  range.setEnd(text, start + selected.length);
  return range;
}

describe("text anchors", () => {
  it("serializes and resolves a prose selection", () => {
    const root = document.createElement("div");
    root.innerHTML = `
      <h2 id="giris">Giriş</h2>
      <p>İlk cümle burada. İşaretlenecek önemli cümle burada.</p>
    `;
    document.body.appendChild(root);
    const text = root.querySelector("p")!.firstChild as Text;
    const range = rangeFor(text, "İşaretlenecek önemli cümle");

    const anchor = serializeTextAnchor(root, range);
    expect(anchor).toMatchObject({
      exactText: "İşaretlenecek önemli cümle",
      headingId: "giris",
      blockIndex: 0,
    });
    expect(resolveTextAnchor(root, anchor!)?.toString()).toBe("İşaretlenecek önemli cümle");
    root.remove();
  });

  it("uses prefix context to disambiguate repeated quotes", () => {
    const root = document.createElement("div");
    root.innerHTML = `<p>Birinci bağlam ortak ifade bitti.</p><p>İkinci bağlam ortak ifade seçildi.</p>`;
    document.body.appendChild(root);
    const text = root.querySelectorAll("p")[1].firstChild as Text;
    const anchor = serializeTextAnchor(root, rangeFor(text, "ortak ifade"))!;
    const resolved = resolveTextAnchor(root, anchor)!;

    expect(resolved.startContainer.parentElement).toBe(root.querySelectorAll("p")[1]);
    root.remove();
  });

  it("rejects selections inside code blocks", () => {
    const root = document.createElement("div");
    root.innerHTML = `<pre><code>const secret = true;</code></pre>`;
    document.body.appendChild(root);
    const text = root.querySelector("code")!.firstChild as Text;
    expect(serializeTextAnchor(root, rangeFor(text, "secret"))).toBeNull();
    root.remove();
  });
});

/**
 * Articles get rewritten while readers' marks stay as they were. A mark may land only on the
 * sentence it was made on; when that sentence is gone it must say so, never settle for the
 * nearest lookalike.
 */
describe("text anchors over inline code", () => {
  const SENTENCE = "Önce git status çalıştır, sonra çıktıyı oku.";

  function selectSentence() {
    const root = document.createElement("div");
    root.innerHTML = "<p>Önce <code>git status</code> çalıştır, sonra çıktıyı oku.</p>";
    document.body.appendChild(root);
    const range = document.createRange();
    range.selectNodeContents(root.querySelector("p")!);
    return { root, range };
  }

  it("marks a sentence that names a command, where the reader allows it", () => {
    const { root, range } = selectSentence();
    const anchor = serializeTextAnchor(root, range, { inlineCode: true });
    expect(anchor?.exactText).toBe(SENTENCE);
    expect(resolveTextAnchor(root, anchor!)?.toString()).toBe(SENTENCE);
  });

  it("still leaves it out for a reader that does not ask", () => {
    const { root, range } = selectSentence();
    expect(serializeTextAnchor(root, range)).toBeNull();
  });
});

describe("text anchors in an article edited after the mark was made", () => {
  const OLD = `
    <h2 id="kayip">Kayıp fonksiyonu</h2>
    <p>Model her adımda bir sonraki kelimeyi tahmin eder ve yanıldığı ölçüde ceza alır.</p>
    <p>Bu cezaya kayıp denir; eğitim boyunca küçülmesi beklenen tek sayı odur.</p>
    <h2 id="ornek">Bir örnek</h2>
    <p>Dört kelimelik bir cümlede kayıp, dört tahminin cezasının ortalamasıdır.</p>
  `;

  function mount(html: string): HTMLElement {
    const root = document.createElement("div");
    root.innerHTML = html;
    document.body.replaceChildren(root);
    return root;
  }

  /** Marks `selected` in the paragraph at `paragraph`, then hands back the stored anchor. */
  function markIn(html: string, paragraph: number, selected: string) {
    const root = mount(html);
    const text = root.querySelectorAll("p")[paragraph].firstChild as Text;
    return serializeTextAnchor(root, rangeFor(text, selected))!;
  }

  const paragraphOf = (range: Range | null) =>
    range?.startContainer.parentElement?.closest("p")?.textContent ?? null;

  it("follows a term when the sentences around it were edited", () => {
    const anchor = markIn(OLD, 1, "kayıp");
    const root = mount(
      OLD.replace("ve yanıldığı ölçüde ceza alır", "ve yanılınca bir bedel öder").replace(
        "eğitim boyunca küçülmesi",
        "eğitim ilerledikçe küçülmesi",
      ),
    );
    expect(paragraphOf(resolveTextAnchor(root, anchor))).toMatch(/^Bu cezaya kayıp denir/);
  });

  it("does not settle for the same term elsewhere once its sentence is gone", () => {
    const anchor = markIn(OLD, 1, "kayıp");
    const root = mount(OLD.replace(/<p>Bu cezaya.*?<\/p>/, ""));
    expect(root.textContent).toContain("kayıp");
    expect(resolveTextAnchor(root, anchor)).toBeNull();
  });

  it("refuses to choose between two sentences that fit equally well", () => {
    const sentence = "Bu cezaya kayıp denir; eğitim boyunca küçülmesi beklenen tek sayı odur.";
    const anchor = markIn(OLD, 1, "kayıp");
    const root = mount(`<p>Giriş.</p><p>${sentence}</p><p>Ara söz.</p><p>${sentence}</p>`);
    expect(resolveTextAnchor(root, anchor)).toBeNull();
  });

  it("finds a whole sentence that moved to another section", () => {
    const sentence = "Dört kelimelik bir cümlede kayıp, dört tahminin cezasının ortalamasıdır.";
    const anchor = markIn(OLD, 2, sentence);
    const root = mount(
      `<h2 id="yeni">Baştan</h2><p>Önce küçük bir hesap yapalım. ${sentence}</p><p>Sonra büyütelim.</p>`,
    );
    expect(resolveTextAnchor(root, anchor)?.toString()).toBe(sentence);
  });

  it("says the sentence is gone when its own words were changed", () => {
    const anchor = markIn(OLD, 2, "dört tahminin cezasının ortalamasıdır");
    const root = mount(OLD.replace("cezasının ortalamasıdır", "cezasının toplamıdır"));
    expect(resolveTextAnchor(root, anchor)).toBeNull();
  });

  it("does not mind lines wrapped differently in the source", () => {
    const anchor = markIn(OLD, 1, "küçülmesi beklenen tek sayı");
    const root = mount(OLD.replace("küçülmesi beklenen tek", "küçülmesi\nbeklenen  tek"));
    expect(resolveTextAnchor(root, anchor)?.toString()).toBe("küçülmesi\nbeklenen  tek sayı");
  });
});
