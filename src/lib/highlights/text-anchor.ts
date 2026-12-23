import type { TextAnchor } from "@/lib/reader-data/schema";

/** Blocks an anchor may point at. `blockIndex` is an index into this selector's order. */
export const ANCHOR_BLOCK_SELECTOR = "p, li, blockquote";
const BLOCK_SELECTOR = ANCHOR_BLOCK_SELECTOR;
const FORBIDDEN_SELECTOR = "pre, code, table";
/** The same for a reader whose prose names commands: only blocks of code are left out. */
const FORBIDDEN_BLOCK_SELECTOR = "pre, table";
const CONTEXT_LENGTH = 80;

function textNodes(root: HTMLElement): Text[] {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes: Text[] = [];
  let current = walker.nextNode();
  while (current) {
    nodes.push(current as Text);
    current = walker.nextNode();
  }
  return nodes;
}

/**
 * Number of text characters inside `root` that come before (`container`, `offset`).
 * Shared with the reading anchor so both use one definition of "position in the text".
 */
export function globalOffset(root: HTMLElement, container: Node, offset: number): number {
  const before = document.createRange();
  before.selectNodeContents(root);
  before.setEnd(container, offset);
  return before.toString().length;
}

function rangeAt(root: HTMLElement, start: number, end: number): Range | null {
  const nodes = textNodes(root);
  let cursor = 0;
  let startNode: Text | null = null;
  let endNode: Text | null = null;
  let startOffset = 0;
  let endOffset = 0;

  for (const node of nodes) {
    const next = cursor + node.data.length;
    if (!startNode && start >= cursor && start < next) {
      startNode = node;
      startOffset = start - cursor;
    }
    if (end >= cursor && end <= next) {
      endNode = node;
      endOffset = end - cursor;
      break;
    }
    cursor = next;
  }
  if (!startNode || !endNode) return null;
  const range = document.createRange();
  range.setStart(startNode, startOffset);
  range.setEnd(endNode, endOffset);
  return range;
}

function elementFor(node: Node): Element | null {
  return node.nodeType === Node.ELEMENT_NODE ? (node as Element) : node.parentElement;
}

function headingAt(root: HTMLElement, offset: number): string | null {
  let selected: string | null = null;
  for (const heading of root.querySelectorAll<HTMLElement>("h1[id], h2[id], h3[id], h4[id]")) {
    const headingOffset = globalOffset(root, heading, 0);
    if (headingOffset > offset) break;
    selected = heading.id;
  }
  return selected;
}

export function serializeTextAnchor(
  root: HTMLElement,
  range: Range,
  { inlineCode = false }: { inlineCode?: boolean } = {},
): TextAnchor | null {
  if (
    range.collapsed ||
    !root.contains(range.startContainer) ||
    !root.contains(range.endContainer)
  ) {
    return null;
  }
  const startElement = elementFor(range.startContainer);
  const endElement = elementFor(range.endContainer);
  const forbidden = inlineCode ? FORBIDDEN_BLOCK_SELECTOR : FORBIDDEN_SELECTOR;
  if (
    startElement?.closest(forbidden) ||
    endElement?.closest(forbidden) ||
    range.cloneContents().querySelector?.(forbidden)
  ) {
    return null;
  }

  const exactText = range.toString();
  if (!exactText.trim() || exactText.length > 2_000) return null;
  const fullText = root.textContent ?? "";
  const start = globalOffset(root, range.startContainer, range.startOffset);
  const end = globalOffset(root, range.endContainer, range.endOffset);
  const blocks = Array.from(root.querySelectorAll<HTMLElement>(BLOCK_SELECTOR));
  const block = startElement?.closest<HTMLElement>(BLOCK_SELECTOR) ?? null;
  const blockIndex = block ? Math.max(0, blocks.indexOf(block)) : 0;
  let startOffset = 0;
  let endOffset = exactText.length;
  if (block?.contains(range.startContainer) && block.contains(range.endContainer)) {
    startOffset = globalOffset(block, range.startContainer, range.startOffset);
    endOffset = globalOffset(block, range.endContainer, range.endOffset);
  }

  return {
    exactText,
    prefixText: fullText.slice(Math.max(0, start - CONTEXT_LENGTH), start),
    suffixText: fullText.slice(end, end + CONTEXT_LENGTH),
    headingId: headingAt(root, start),
    blockIndex,
    startOffset,
    endOffset,
  };
}

/**
 * How a stored quote is found again in an article that may have been rewritten since.
 *
 * The words themselves come first: a passage this long, verbatim, is the same passage wherever
 * it now stands. A shorter quote ("kayıp") occurs all over an article, so the shorter the
 * verbatim stretch, the more of its old surroundings a place must still have. A place that
 * cannot show that much, or is not clearly ahead of the next one, is no answer: the mark is
 * reported as not found rather than moved to a sentence the reader never marked.
 */
const DISTINCTIVE_LENGTH = 60;
const COMMON_LENGTH = 30;
const REQUIRED_KINSHIP = 0.6;
const REQUIRED_LEAD = 0.15;
/** Each word further from the quote says a little less about which sentence this is. */
const NEARNESS = 0.85;

/** Text with runs of whitespace collapsed, and the way back to the original offsets. */
function collapse(raw: string): { text: string; rawOffsets: number[] } {
  let text = "";
  const rawOffsets: number[] = [];
  let pendingSpace = -1;
  for (let index = 0; index < raw.length; index += 1) {
    if (/\s/.test(raw[index])) {
      if (pendingSpace < 0) pendingSpace = index;
      continue;
    }
    if (pendingSpace >= 0 && text) {
      text += " ";
      rawOffsets.push(pendingSpace);
    }
    pendingSpace = -1;
    text += raw[index];
    rawOffsets.push(index);
  }
  return { text, rawOffsets };
}

export function wordsOf(text: string): string[] {
  return text.toLocaleLowerCase("tr").match(/[\p{L}\p{N}]+/gu) ?? [];
}

/** Length of the stretch two strings share, counted from the end or from the start. */
function sharedStretch(a: string, b: string, from: "end" | "start"): number {
  const limit = Math.min(a.length, b.length);
  let length = 0;
  while (
    length < limit &&
    (from === "start"
      ? a[length] === b[length]
      : a[a.length - 1 - length] === b[b.length - 1 - length])
  ) {
    length += 1;
  }
  return length;
}

/**
 * How much of the old words, listed nearest first, still stands in the same order among the
 * new ones — words inserted or dropped in between do not hide the rest. Returns the weight
 * kept and the weight there was.
 */
function keptWeight(old: string[], now: string[]): [kept: number, total: number] {
  let previous = new Array<number>(now.length + 1).fill(0);
  let total = 0;
  old.forEach((word, distance) => {
    const weight = NEARNESS ** distance;
    total += weight;
    const row = [0];
    now.forEach((candidate, index) => {
      const skipped = Math.max(previous[index + 1], row[index]);
      row.push(candidate === word ? Math.max(skipped, previous[index] + weight) : skipped);
    });
    previous = row;
  });
  return [previous[now.length], total];
}

type Occurrence = {
  start: number;
  /** The surroundings are word for word the stored ones. */
  untouched: boolean;
  /** Share of the stored surroundings still around this place, 0..1. */
  kinship: number;
  /** Verbatim stretch around and including the quote, in characters. */
  stretch: number;
};

function occurrencesOf(quote: string, before: string, after: string, text: string): Occurrence[] {
  const oldBefore = wordsOf(before).reverse();
  const oldAfter = wordsOf(after);
  const found: Occurrence[] = [];
  let start = text.indexOf(quote);
  while (start >= 0) {
    const end = start + quote.length;
    // Twice the stored context, so a sentence inserted next to the quote does not push the
    // words that identify it out of sight.
    const nowBefore = text.slice(Math.max(0, start - before.length * 2 - 1), start).trimEnd();
    const nowAfter = text.slice(end, end + after.length * 2 + 1).trimStart();
    const sharedBefore = sharedStretch(before, nowBefore, "end");
    const sharedAfter = sharedStretch(after, nowAfter, "start");
    const [keptBefore, totalBefore] = keptWeight(oldBefore, wordsOf(nowBefore).reverse());
    const [keptAfter, totalAfter] = keptWeight(oldAfter, wordsOf(nowAfter));
    const total = totalBefore + totalAfter;
    found.push({
      start,
      untouched: sharedBefore === before.length && sharedAfter === after.length,
      kinship: total > 0 ? (keptBefore + keptAfter) / total : 0,
      stretch: sharedBefore + quote.length + sharedAfter,
    });
    start = text.indexOf(quote, end);
  }
  return found;
}

function requiredKinship(stretch: number): number {
  const common = (DISTINCTIVE_LENGTH - stretch) / (DISTINCTIVE_LENGTH - COMMON_LENGTH);
  return REQUIRED_KINSHIP * Math.min(1, Math.max(0, common));
}

/**
 * Finds a stored passage in the current text, or returns null when it is no longer there —
 * including when several places fit it equally well.
 */
export function resolveTextAnchor(root: HTMLElement, anchor: TextAnchor): Range | null {
  const quote = collapse(anchor.exactText).text;
  if (!quote) return null;
  const article = collapse(root.textContent ?? "");
  const before = collapse(anchor.prefixText).text;
  const after = collapse(anchor.suffixText).text;
  const rangeFor = ({ start }: Occurrence) =>
    rangeAt(root, article.rawOffsets[start], article.rawOffsets[start + quote.length - 1] + 1);

  const occurrences = occurrencesOf(quote, before, after, article.text);
  const untouched = occurrences.filter((occurrence) => occurrence.untouched);
  if (untouched.length > 0) {
    if (untouched.length === 1) return rangeFor(untouched[0]);
    // The same words in the same surroundings twice: only the section can tell them apart.
    const here = untouched.filter(
      ({ start }) => headingAt(root, article.rawOffsets[start]) === anchor.headingId,
    );
    return here.length === 1 ? rangeFor(here[0]) : null;
  }

  const [best, next] = occurrences.sort((a, b) => b.kinship - a.kinship);
  if (!best || best.kinship < requiredKinship(best.stretch)) return null;
  if (next && best.kinship - next.kinship < REQUIRED_LEAD) return null;
  return rangeFor(best);
}
