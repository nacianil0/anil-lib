import {
  ANCHOR_BLOCK_SELECTOR,
  globalOffset,
  resolveTextAnchor,
  wordsOf,
} from "@/lib/highlights/text-anchor";
import type { ReadingAnchor } from "@/lib/reader-data/schema";
import { clamp } from "@/lib/utils";

/** Context kept on either side of the anchored text, matching the highlight anchors. */
const CONTEXT_LENGTH = 120;
/** Upper bound on the stored text; also the schema's limit. */
const ANCHOR_TEXT_LENGTH = 400;
/**
 * Below this a block carries too little signal to be found again ("Evet.", a bare
 * number in a list). Such a block is left unanchored and the record falls back to
 * heading + ratio rather than risking a jump to the wrong paragraph.
 */
const MIN_ANCHOR_TEXT_LENGTH = 12;

export function readingAnchorBlocks(root: HTMLElement): HTMLElement[] {
  return Array.from(root.querySelectorAll<HTMLElement>(ANCHOR_BLOCK_SELECTOR));
}

/**
 * Describes the block at `blockIndex` well enough to find it again after the article
 * has reflowed — or after the text around it has been edited.
 */
export function serializeReadingAnchor(
  root: HTMLElement,
  blocks: HTMLElement[],
  blockIndex: number,
  blockOffset: number,
): ReadingAnchor | null {
  const block = blocks[blockIndex];
  if (!block) return null;

  const exactText = (block.textContent ?? "").slice(0, ANCHOR_TEXT_LENGTH);
  if (exactText.trim().length < MIN_ANCHOR_TEXT_LENGTH) return null;

  const fullText = root.textContent ?? "";
  const start = globalOffset(root, block, 0);
  const end = start + exactText.length;

  return {
    exactText,
    prefixText: fullText.slice(Math.max(0, start - CONTEXT_LENGTH), start),
    suffixText: fullText.slice(end, end + CONTEXT_LENGTH),
    blockIndex,
    blockOffset: clamp(blockOffset, 0, 1),
  };
}

function blockOf(node: Node): HTMLElement | null {
  const element =
    node.nodeType === Node.ELEMENT_NODE ? (node as Element) : (node.parentElement ?? null);
  return element?.closest<HTMLElement>(ANCHOR_BLOCK_SELECTOR) ?? null;
}

export type ResolvedReadingAnchor = {
  block: HTMLElement;
  /** How far into the block the reader had got, 0..1. */
  blockOffset: number;
};

/**
 * What an edited paragraph keeps: runs of three words. They survive rewording, merging and
 * moving, and two different paragraphs of one article hardly share any.
 */
const MIN_TRIPLES = 6;
const MIN_SHARED_TRIPLES = 3;
const MIN_TRIPLE_SHARE = 0.25;
const TRIPLE_SHARE_LEAD = 0.15;

function triplesOf(text: string): Set<string> {
  const words = wordsOf(text);
  return new Set(
    words.slice(2).map((word, index) => `${words[index]} ${words[index + 1]} ${word}`),
  );
}

/** The block that carries the edited version of the anchored paragraph, if one clearly does. */
function editedBlock(root: HTMLElement, anchor: ReadingAnchor): HTMLElement | null {
  const old = triplesOf(anchor.exactText);
  if (old.size < MIN_TRIPLES) return null;
  const scored = readingAnchorBlocks(root).map((block, index) => {
    const now = triplesOf(block.textContent ?? "");
    let shared = 0;
    for (const triple of old) if (now.has(triple)) shared += 1;
    return { block, index, shared, share: shared / old.size };
  });
  // Of a list item and the paragraph inside it, the inner one comes later and wins.
  const best = scored.reduce<(typeof scored)[number] | null>(
    (current, item) => (current && current.share > item.share ? current : item),
    null,
  );
  if (!best || best.shared < MIN_SHARED_TRIPLES || best.share < MIN_TRIPLE_SHARE) return null;

  const rivals = scored.filter(
    ({ block, share }) =>
      share > best.share - TRIPLE_SHARE_LEAD &&
      (block === best.block || (!block.contains(best.block) && !best.block.contains(block))),
  );
  // Neighbours that share the old words are one paragraph split in two: reading resumes at
  // the first part. Rivals further apart leave no way to tell.
  const contiguous = rivals.every(
    (rival, position) => position === 0 || rival.index === rivals[position - 1].index + 1,
  );
  return contiguous ? rivals[0].block : null;
}

/** Whether the section a position was stored under is still in the article. */
export function sectionStillThere(root: HTMLElement, headingId: string | null): boolean {
  if (!headingId) return false;
  return Array.from(root.querySelectorAll("h1[id], h2[id], h3[id], h4[id]")).some(
    (heading) => heading.id === headingId,
  );
}

/**
 * Finds the anchored block in the current DOM.
 *
 * `headingId` comes from the same record and only decides between places that are otherwise
 * word for word the same; a stale heading never prevents a match. A paragraph whose wording
 * was edited is recognised by what is left of it. Returns `null` when the text is gone, so
 * the caller can fall back safely instead of scrolling the reader somewhere arbitrary.
 */
export function resolveReadingAnchor(
  root: HTMLElement,
  anchor: ReadingAnchor,
  headingId: string | null,
): ResolvedReadingAnchor | null {
  const range = resolveTextAnchor(root, {
    exactText: anchor.exactText,
    prefixText: anchor.prefixText,
    suffixText: anchor.suffixText,
    headingId,
    blockIndex: anchor.blockIndex,
    startOffset: 0,
    endOffset: anchor.exactText.length,
  });
  const block = range ? blockOf(range.startContainer) : null;
  if (!range || !block || !root.contains(block)) {
    const edited = editedBlock(root, anchor);
    // The reader has not seen this wording, so they return to where it starts.
    return edited ? { block: edited, blockOffset: 0 } : null;
  }

  // Merged into a longer paragraph, or split over two: how far they had got no longer
  // measures anything, and the start of the block is the place that skips nothing.
  const lead = (block.textContent ?? "").slice(
    0,
    globalOffset(block, range.startContainer, range.startOffset),
  );
  const sameBlock = !lead.trim() && block.contains(range.endContainer);
  return { block, blockOffset: sameBlock ? clamp(anchor.blockOffset, 0, 1) : 0 };
}

/**
 * Index of the first block that is not yet fully read, given the y coordinate of the
 * reading line. Binary search keeps this to a handful of layout reads even in a long
 * article, because block order and vertical order agree in the prose column.
 */
export function flowBlockIndexAt(blocks: HTMLElement[], readingTop: number): number {
  if (blocks.length === 0) return -1;
  let low = 0;
  let high = blocks.length - 1;
  let found = blocks.length - 1;
  while (low <= high) {
    const middle = (low + high) >> 1;
    if (blocks[middle].getBoundingClientRect().bottom > readingTop) {
      found = middle;
      high = middle - 1;
    } else {
      low = middle + 1;
    }
  }
  return found;
}

/** Fraction of the block that is already above the reading line, 0..1. */
export function flowBlockOffset(block: HTMLElement, readingTop: number): number {
  const rect = block.getBoundingClientRect();
  if (rect.height <= 0) return 0;
  return clamp((readingTop - rect.top) / rect.height, 0, 1);
}

/**
 * Index of the first block that starts on `pageIndex` or later. Column order follows
 * document order under `column-fill: auto`, so the same binary search applies.
 */
export function pagedBlockIndexAt(
  blocks: HTMLElement[],
  pageIndex: number,
  pageOf: (block: HTMLElement) => number,
): number {
  if (blocks.length === 0) return -1;
  let low = 0;
  let high = blocks.length - 1;
  let found = blocks.length - 1;
  while (low <= high) {
    const middle = (low + high) >> 1;
    if (pageOf(blocks[middle]) >= pageIndex) {
      found = middle;
      high = middle - 1;
    } else {
      low = middle + 1;
    }
  }
  return found;
}
