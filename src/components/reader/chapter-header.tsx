import type { Ref } from "react";
import type { ReadingView } from "@/lib/reader-data/reading-unit";

/**
 * The chapter's own title at the top of the text. Series chapters keep their title
 * in frontmatter and open on an `h2` (docs/seri/SOZLESME.md), so without this the
 * page began mid-thought and the title lived only in the browser tab.
 *
 * Deliberately outside `.prose-reader`: highlights and the reading anchor are
 * measured against that element's text, and a title inside it would shift them.
 */
export function ChapterHeader({
  ref,
  eyebrow,
  title,
  meta,
}: {
  ref?: Ref<HTMLElement>;
  /** Where the chapter sits in the series: its phase, or its category. */
  eyebrow: string;
  title: string;
  /**
   * Worth knowing before the first line, not on every screen: where the chapter stands,
   * its level, its reading time. The time differs between a chapter's two views.
   */
  meta: { text: string; view?: ReadingView; phoneOnly?: boolean }[];
}) {
  return (
    <header ref={ref} className="chapter-header">
      <p className="font-sans text-xs font-medium text-text-muted">{eyebrow}</p>
      <h1 className="chapter-header-title">{title}</h1>
      <p className="chapter-header-meta font-sans text-xs text-text-muted">
        {meta.map(({ text, view, phoneOnly }) => (
          <span key={text} data-only-view={view} className={phoneOnly ? "md:hidden" : undefined}>
            {text}
          </span>
        ))}
      </p>
    </header>
  );
}
