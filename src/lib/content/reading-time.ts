/** Calm silent reading; every reading time shown to a reader is counted at this pace. */
export const WORDS_PER_MINUTE = 200;

export function countWords(body: string): number {
  return body.trim().split(/\s+/u).filter(Boolean).length;
}

export function estimateReadingMinutes(body: string): number {
  return Math.max(1, Math.round(countWords(body) / WORDS_PER_MINUTE));
}
