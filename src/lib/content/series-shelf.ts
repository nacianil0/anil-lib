import { canRead, type AccessRole, type ReadableCollection } from "@/lib/auth/access";
import { SERIES_BASE_PATH, SERIES_TITLE } from "./series";
import { BOUN_BASE_PATH, BOUN_TITLE } from "./series-boun";
import { DARBOGAZ_BASE_PATH, DARBOGAZ_TITLE } from "./series-darbogaz";
import { GUVENLIK_BASE_PATH, GUVENLIK_TITLE } from "./series-guvenlik";

type SeriesCollection = Exclude<ReadableCollection, "archive">;

export type ShelfEntry = {
  collection: SeriesCollection;
  title: string;
  /** What a sentence calls the series; its title says the subject as well. */
  name: string;
  basePath: string;
};

/**
 * Every series by the collection its access rule is written for. A record, so that a
 * collection added to `access.ts` does not compile until it is named here: everything
 * the site says about who reads what is put together from these two.
 */
const SERIES: Record<SeriesCollection, Omit<ShelfEntry, "collection">> = {
  ai: { title: SERIES_TITLE, name: "Yapay Zekâ", basePath: SERIES_BASE_PATH },
  boun: { title: BOUN_TITLE, name: "Mülakat Aynası", basePath: BOUN_BASE_PATH },
  guvenlik: { title: GUVENLIK_TITLE, name: "Güven Sınırı", basePath: GUVENLIK_BASE_PATH },
  darbogaz: { title: DARBOGAZ_TITLE, name: "Darboğaz", basePath: DARBOGAZ_BASE_PATH },
};

export const SERIES_SHELF: readonly ShelfEntry[] = (
  Object.keys(SERIES) as SeriesCollection[]
).map((collection) => ({ collection, ...SERIES[collection] }));

/** `null` is a visitor without an account. */
export function readableSeries(role: AccessRole | null): ShelfEntry[] {
  return SERIES_SHELF.filter((entry) => canRead(role, entry.collection));
}

/** The series whose pages live at this base path. */
export function seriesAt(basePath: string): ShelfEntry {
  const entry = SERIES_SHELF.find((candidate) => candidate.basePath === basePath);
  if (!entry) throw new Error(`no series at ${basePath}`);
  return entry;
}

/** The series an address belongs to, whether or not there is such a page. */
export function seriesForPath(path: string): ShelfEntry | null {
  const pathname = path.split(/[?#]/, 1)[0];
  return (
    SERIES_SHELF.find(
      ({ basePath }) => pathname === basePath || pathname.startsWith(`${basePath}/`),
    ) ?? null
  );
}

/** "A", "A ve B", "A, B ve C". */
export function joinNames(names: string[]): string {
  if (names.length < 2) return names.join("");
  return `${names.slice(0, -1).join(", ")} ve ${names.at(-1)}`;
}

/** The names with the word after them in the accusative: "Güven Sınırı serisini". */
function asObject(entries: ShelfEntry[]): string {
  const names = joinNames(entries.map((entry) => entry.name));
  return `${names} ${entries.length > 1 ? "serilerini" : "serisini"}`;
}

/** What anyone may read without an account. */
export function openSeriesText(): string {
  return asObject(readableSeries(null));
}

/** What an account people open themselves adds to that. */
export function accountSeriesText(): string {
  return asObject(readableSeries("reader").filter((entry) => !canRead(null, entry.collection)));
}

/** What the account opens, for its own page; whether any of it was read is not known here. */
export function accessSentence(role: AccessRole): string {
  const readable = readableSeries(role);
  const series = readable.length === SERIES_SHELF.length ? "bütün serileri" : asObject(readable);
  return `Bu hesapla ${series}${canRead(role, "archive") ? " ve arşivi" : ""} okuyabilirsin.`;
}
