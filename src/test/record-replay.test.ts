import { afterEach, describe, expect, it } from "vitest";
import { judgeMark, judgePosition, replay, sampleRecords } from "./record-replay";

/**
 * Yazı düzenlenince eldeki kayıtların nereye düştüğünü sayan denetimin kendisi. Yanlış yeri
 * "doğru" sayan bir hakem, yer bulma kodundaki bir hatayı gizlerdi.
 */
const OLD = `
  <h2 id="kayip">Kayıp neyi ölçer</h2>
  <p>Model her adımda sıradaki kelimeye bir olasılık verir. Doğru kelimeye verilen olasılık azaldıkça ceza büyür.</p>
  <p>Ceza toplandığı için iki bağımsız olayın şaşkınlığı da toplanır. Bu yüzden logaritma gerekir.</p>
  <h2 id="ornek">Küçük bir örnek</h2>
  <p>Üç kelimelik bir cümlede olasılıklar 0,5, 0,25 ve 0,1 olsun. Cezalar 1, 2 ve 3,32 bit eder.</p>
  <ul><li>Birinci kelime en az şaşırtan kelimedir ve cezası bir bittir.</li></ul>
  <h2 id="kaynakca">Kaynakça</h2>
  <ul><li>Shannon, C. E. (1948). A Mathematical Theory of Communication.</li></ul>
`;

function page(html: string): HTMLElement {
  const root = document.createElement("div");
  root.innerHTML = html;
  document.body.appendChild(root);
  return root;
}

const block = (root: HTMLElement, part: string) =>
  Array.from(root.querySelectorAll<HTMLElement>("p, li")).find((node) =>
    node.textContent!.includes(part),
  )!;

function rangeOf(root: HTMLElement, part: string): Range {
  const text = block(root, part).firstChild as Text;
  const range = document.createRange();
  range.setStart(text, text.data.indexOf(part));
  range.setEnd(text, text.data.indexOf(part) + part.length);
  return range;
}

afterEach(() => {
  document.body.innerHTML = "";
});

describe("örnek kayıtlar", () => {
  it("başta, ortada ve sonda konum; tek terim ve tam cümle vurgusu üretir", () => {
    const records = sampleRecords(page(OLD));
    const positions = records.filter((record) => record.kind === "position");
    expect(positions.length).toBeGreaterThanOrEqual(3);
    expect(positions[0].text).toContain("Model her adımda");
    expect(positions.at(-1)!.text).toContain("Shannon");
    const marks = records.filter((record) => record.kind !== "position");
    expect(marks.some((record) => record.kind === "term")).toBe(true);
    expect(marks.some((record) => record.kind === "sentence")).toBe(true);
  });

  it("değişmemiş metinde her kaydı kendi yerinde bulur", () => {
    const root = page(OLD);
    for (const record of sampleRecords(root, "all")) {
      expect(replay(root, record), record.text).toMatchObject({ verdict: "same" });
    }
  });
});

describe("düzenlenmiş metinde", () => {
  it("aynı cümlenin düzenlenmiş hâlini doğru yer sayar", () => {
    const old = page(OLD);
    const record = sampleRecords(old, "all").find(
      ({ kind, text }) => kind === "position" && text.includes("Ceza toplandığı"),
    )!;
    const now = page(
      OLD.replace(
        "Ceza toplandığı için iki bağımsız olayın şaşkınlığı da toplanır. Bu yüzden logaritma gerekir.",
        "Cümle uzadıkça cezalar toplanır; iki bağımsız olayın şaşkınlığı da toplanır. Bu koşulu yalnız logaritma sağlar.",
      ),
    );
    expect(replay(now, record)).toMatchObject({ verdict: "edited" });
  });

  it("metni kaldırılmış kaydı bulunamadı sayar", () => {
    const old = page(OLD);
    const record = sampleRecords(old, "all").find(
      ({ kind, text }) => kind === "position" && text.includes("Üç kelimelik"),
    )!;
    const now = page(OLD.replace(/<p>Üç kelimelik[^<]*<\/p>/, ""));
    expect(replay(now, record)).toMatchObject({ verdict: "missing", to: null });
  });

  it("başka bir paragrafa düşen konumu yanlış yer sayar", () => {
    const root = page(OLD);
    const from = block(root, "Üç kelimelik").textContent!;
    expect(judgePosition(root, from, block(root, "Model her adımda"))).toBe("wrong");
    expect(judgePosition(root, from, block(root, "Üç kelimelik"))).toBe("same");
  });

  it("başka bir cümledeki aynı terime düşen vurguyu yanlış yer sayar", () => {
    const root = page(OLD);
    const from = "Birinci kelime en az şaşırtan kelimedir ve cezası bir bittir.";
    expect(judgeMark(root, from, rangeOf(root, "kelime en az"))).toBe("same");
    expect(judgeMark(root, from, rangeOf(root, "kelimeye bir olasılık"))).toBe("wrong");
  });
});
