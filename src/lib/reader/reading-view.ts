import type { ReadingView } from "@/lib/reader-data/reading-unit";
import { PREFERENCES_STORAGE_KEY } from "@/lib/reader/version";

export type { ReadingView };

/**
 * Names the view in an address (`?gorunum=ozet`) and in a history entry's state. The entry
 * remembers the view it was shown in, so Back reopens that one even if the reader has
 * chosen the other since.
 */
export const VIEW_PARAM = "gorunum";

/** On <html>: the view the page was asked for. The stylesheet shows the matching body. */
export const VIEW_ATTRIBUTE = "data-reading-view";

/** The skip link's target; it is in both views, so it says nothing about either. */
const MAIN_HASH = "#main";

const isView = (value: unknown): value is ReadingView => value === "tam" || value === "ozet";

export function viewOfEntry(state: unknown): ReadingView | null {
  if (typeof state !== "object" || state === null) return null;
  const view = (state as Record<string, unknown>)[VIEW_PARAM];
  return isView(view) ? view : null;
}

/**
 * The view an address names, or null when it leaves the choice to the reader. Saved places,
 * highlights and headings are in the full text, so a link to one always opens it.
 */
export function viewFromAddress(search: string, hash: string): ReadingView | null {
  const params = new URLSearchParams(search);
  if (params.has("place") || params.has("highlight")) return "tam";
  if (hash && hash !== MAIN_HASH) return "tam";
  const named = params.get(VIEW_PARAM);
  return isView(named) ? named : null;
}

/** The entry itself, then the address, then the reader's choice, then the full text. */
export function resolveView(opened: {
  state: unknown;
  search: string;
  hash: string;
  preference: ReadingView | undefined;
}): ReadingView {
  return (
    viewOfEntry(opened.state) ??
    viewFromAddress(opened.search, opened.hash) ??
    opened.preference ??
    "tam"
  );
}

/** A link that stays in the reader's view. Full-text links keep the plain address. */
export function withView(href: string, view: ReadingView): string {
  if (view === "tam") return href;
  return `${href}${href.includes("?") ? "&" : "?"}${VIEW_PARAM}=${view}`;
}

export function applyViewAttribute(view: ReadingView): void {
  document.documentElement.setAttribute(VIEW_ATTRIBUTE, view);
}

/**
 * `resolveView` for <head>, before the first paint. The server sends both bodies and does
 * not know the preference (it stays in this browser); without this the full text would
 * flash in front of a reader who chose the summary.
 */
export const READING_VIEW_SCRIPT = `(()=>{var v="tam",k=function(x){return x==="tam"||x==="ozet"};try{var s=history.state,q=new URLSearchParams(location.search),g=q.get("${VIEW_PARAM}"),h=location.hash;if(s&&k(s.${VIEW_PARAM}))v=s.${VIEW_PARAM};else if(q.has("place")||q.has("highlight")||(h&&h!=="${MAIN_HASH}"))v="tam";else if(k(g))v=g;else{var p=JSON.parse(localStorage.getItem("${PREFERENCES_STORAGE_KEY}")||"null");if(p&&k(p.readingView))v=p.readingView;}}catch(e){}document.documentElement.setAttribute("${VIEW_ATTRIBUTE}",v);})();`;
