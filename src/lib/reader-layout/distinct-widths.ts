import { CSS_MAPPINGS, MEASURES, type ReaderPreferences } from "@/lib/preferences/schema";

type Measure = ReaderPreferences["measure"];

/**
 * The column widths that come out different in this window, narrowest first. A narrow
 * window cuts the wider ones to the same column, and offering those would be offering a
 * setting that does nothing. Measured in place, because `ch` depends on the loaded font.
 */
export function distinctWidths(frame: HTMLElement, paged: boolean): Measure[] {
  const caps = paged ? CSS_MAPPINGS.pagedMeasure : CSS_MAPPINGS.measure;
  const probe = document.createElement("div");
  probe.className = "reader-area";
  frame.append(probe);
  let widest = 0;
  const widths = MEASURES.filter((measure) => {
    probe.style.maxWidth = caps[measure];
    const isWider = probe.offsetWidth > widest;
    if (isWider) widest = probe.offsetWidth;
    return isWider;
  });
  probe.remove();
  return widths;
}
