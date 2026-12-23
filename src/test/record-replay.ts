import type { ReadingAnchor, TextAnchor } from "@/lib/reader-data/schema";
import {
  ANCHOR_BLOCK_SELECTOR,
  globalOffset,
  resolveTextAnchor,
  serializeTextAnchor,
  wordsOf,
} from "@/lib/highlights/text-anchor";
import {
  readingAnchorBlocks,
  resolveReadingAnchor,
  serializeReadingAnchor,
} from "@/lib/reader-layout/reading-anchor";

/**
 * Replays a reader's records against an article that was edited since: records are made on
 * the old text exactly as the reader makes them, looked up in the new one with the reader's
 * own code, and each outcome is judged by a measure the lookup does not use. Behind
 * `node tools/series/kayit-gecisi.cjs`.
 */
type Place = { index: number; count: number };
type Common = Place & {
  /** What the reader had in front of them: the paragraph, or the marked sentence. */
  text: string;
};
export type SampleRecord =
  | (Common & { kind: "position"; anchor: ReadingAnchor; headingId: string | null })
  | (Common & { kind: "term" | "sentence"; anchor: TextAnchor });

/** same: word for word; edited: the reworded version of it; missing: said to be gone. */
export type Verdict = "same" | "edited" | "missing" | "wrong";
export type Outcome = {
  kind: SampleRecord["kind"];
  verdict: Verdict;
  from: string;
  to: string | null;
};

const POSITIONS = [0, 0.17, 0.33, 0.5, 0.67, 0.83, 1];
const MARKS = [0.05, 0.5, 0.92];

const sentences = new Intl.Segmenter("tr", { granularity: "sentence" });
const squash = (text: string) => text.replace(/\s+/g, " ").trim();

function headingBefore(root: HTMLElement, block: HTMLElement): string | null {
  let found: string | null = null;
  for (const heading of root.querySelectorAll("h1[id], h2[id], h3[id], h4[id]")) {
    if (heading.compareDocumentPosition(block) & Node.DOCUMENT_POSITION_PRECEDING) break;
    found = heading.id;
  }
  return found;
}

function rangeWithin(block: HTMLElement, start: number, end: number): Range {
  const range = document.createRange();
  const walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT);
  let cursor = 0;
  let started = false;
  for (let node = walker.nextNode() as Text | null; node; node = walker.nextNode() as Text | null) {
    const next = cursor + node.data.length;
    if (!started && start < next) {
      range.setStart(node, start - cursor);
      started = true;
    }
    if (end <= next) {
      range.setEnd(node, end - cursor);
      break;
    }
    cursor = next;
  }
  return range;
}

type Sentence = { start: number; end: number; text: string };

function sentencesOf(block: HTMLElement): Sentence[] {
  return Array.from(sentences.segment(block.textContent ?? ""), ({ index, segment }) => {
    const start = index + (segment.length - segment.trimStart().length);
    return { start, end: start + segment.trim().length, text: squash(segment) };
  }).filter(({ text }) => wordsOf(text).length >= 4);
}

/** The word of the sentence the article repeats most: the hardest single term to tell apart. */
function commonestTerm(sentence: string, counts: Map<string, number>) {
  let best: { index: number; word: string } | null = null;
  for (const match of sentence.matchAll(/\p{L}{4,}/gu)) {
    const seen = counts.get(match[0]) ?? 0;
    if (!best || seen > (counts.get(best.word) ?? 0)) best = { index: match.index, word: match[0] };
  }
  return best;
}

/**
 * The records made at these shares of the way through. A place that cannot hold one — a
 * sentence with code in it, a one-word item — passes its turn to the next.
 */
function pick<Item, Found>(
  items: Item[],
  shares: number[],
  size: "sample" | "all",
  make: (item: Item, index: number) => Found | null,
): Array<{ found: Found; at: number }> {
  const wanted =
    size === "all"
      ? items.map((_, index) => index)
      : shares.map((share) => Math.round(share * (items.length - 1)));
  const made = new Map<number, Found>();
  for (const start of wanted) {
    const ahead = items.slice(start).map((_, index) => start + index);
    const behind = items.slice(0, start).map((_, index) => start - 1 - index);
    for (const index of size === "all" ? [start] : [...ahead, ...behind]) {
      if (made.has(index)) break;
      const found = make(items[index], index);
      if (!found) continue;
      made.set(index, found);
      break;
    }
  }
  return [...made].sort(([a], [b]) => a - b).map(([at, found]) => ({ found, at }));
}

/**
 * Records a reader of this text could have left: positions from its first to its last
 * paragraph, and marks — a whole sentence and a single term — near its start, middle and
 * end. `"all"` takes every paragraph and every sentence instead.
 */
export function sampleRecords(root: HTMLElement, size: "sample" | "all" = "sample") {
  const blocks = readingAnchorBlocks(root);
  const counts = new Map<string, number>();
  for (const [word] of (root.textContent ?? "").matchAll(/\p{L}{4,}/gu)) {
    counts.set(word, (counts.get(word) ?? 0) + 1);
  }
  const records: SampleRecord[] = [];

  for (const { found: anchor, at } of pick(blocks, POSITIONS, size, (_block, index) =>
    serializeReadingAnchor(root, blocks, index, 0.5),
  )) {
    records.push({
      kind: "position",
      anchor,
      headingId: headingBefore(root, blocks[at]),
      text: squash(blocks[at].textContent ?? ""),
      index: at,
      count: blocks.length,
    });
  }

  // A list item around a paragraph holds the same sentences; the paragraph gives them.
  const all = blocks
    .filter((block) => !block.querySelector(ANCHOR_BLOCK_SELECTOR))
    .flatMap((block) => sentencesOf(block).map((sentence) => ({ block, sentence })));
  for (const { found: anchor, at } of pick(all, MARKS, size, ({ block, sentence }) =>
    serializeTextAnchor(root, rangeWithin(block, sentence.start, sentence.end)),
  )) {
    const { block, sentence } = all[at];
    const place = { text: sentence.text, index: at, count: all.length };
    records.push({ kind: "sentence", anchor, ...place });
    const raw = (block.textContent ?? "").slice(sentence.start, sentence.end);
    const term = commonestTerm(raw, counts);
    if (!term) continue;
    const start = sentence.start + term.index;
    const termAnchor = serializeTextAnchor(
      root,
      rangeWithin(block, start, start + term.word.length),
    );
    if (termAnchor) records.push({ kind: "term", anchor: termAnchor, ...place });
  }
  return records;
}

/**
 * The judge's own measure: words cut to their first five letters, so that "kaybı" and
 * "kaybın" count as one. The lookup compares whole words in order; this looks at neither.
 */
function stemsOf(text: string): Set<string> {
  return new Set(
    wordsOf(text)
      .filter((word) => word.length >= 3)
      .map((word) => word.slice(0, 5)),
  );
}

function likeness(a: string, b: string): number {
  const [one, other] = [stemsOf(a), stemsOf(b)];
  if (one.size === 0 || other.size === 0) return 0;
  let shared = 0;
  for (const stem of one) if (other.has(stem)) shared += 1;
  return shared / Math.min(one.size, other.size);
}

/** An edited passage keeps at least this much of the shorter text's vocabulary. */
const LIKE = 0.45;
/** Another place this much more alike means the record belongs there. */
const CLEARLY_MORE = 0.2;

function judge(from: string, to: string, others: () => string[]): Verdict {
  if (from && (to.includes(from) || (from.includes(to) && wordsOf(to).length >= 4))) return "same";
  const score = likeness(from, to);
  if (score < LIKE) return "wrong";
  return others().some((other) => likeness(from, other) > score + CLEARLY_MORE)
    ? "wrong"
    : "edited";
}

export function judgePosition(root: HTMLElement, from: string, block: HTMLElement): Verdict {
  const others = () =>
    readingAnchorBlocks(root)
      .filter((other) => !other.contains(block) && !block.contains(other))
      .map((other) => squash(other.textContent ?? ""))
      .filter((text) => wordsOf(text).length >= 6);
  return judge(from, squash(block.textContent ?? ""), others);
}

function sentenceAt(range: Range): { block: HTMLElement; text: string } | null {
  const node = range.startContainer;
  const element = node.nodeType === Node.ELEMENT_NODE ? (node as Element) : node.parentElement;
  const block = element?.closest<HTMLElement>(ANCHOR_BLOCK_SELECTOR);
  if (!block) return null;
  const offset = globalOffset(block, range.startContainer, range.startOffset);
  const all = Array.from(sentences.segment(block.textContent ?? ""));
  const here = all.filter(({ index }) => index <= offset).at(-1);
  return here ? { block, text: squash(here.segment) } : null;
}

export function judgeMark(root: HTMLElement, from: string, range: Range): Verdict {
  const here = sentenceAt(range);
  if (!here) return "wrong";
  const others = () =>
    readingAnchorBlocks(root)
      .filter((block) => !block.querySelector(ANCHOR_BLOCK_SELECTOR))
      .flatMap((block) => sentencesOf(block).map(({ text }) => text))
      .filter((text) => text !== here.text);
  return judge(from, here.text, others);
}

export function replay(root: HTMLElement, record: SampleRecord): Outcome {
  const base = { kind: record.kind, from: record.text };
  if (record.kind === "position") {
    const found = resolveReadingAnchor(root, record.anchor, record.headingId);
    if (!found) return { ...base, verdict: "missing", to: null };
    return {
      ...base,
      verdict: judgePosition(root, record.text, found.block),
      to: squash(found.block.textContent ?? ""),
    };
  }
  const range = resolveTextAnchor(root, record.anchor);
  if (!range) return { ...base, verdict: "missing", to: null };
  return {
    ...base,
    verdict: judgeMark(root, record.text, range),
    to: sentenceAt(range)?.text ?? squash(range.toString()),
  };
}
