import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonPrimary } from "@/components/ui/classes";
import { pad, UI } from "@/lib/content/labels";
import type { NextStep } from "@/lib/content/series-progress";
import type { SeriesReading } from "@/lib/reader/series-view";

/** The page's one filled button: into the series, or back to where the reader is in it. */
export function ContinueLink({ reading, step }: { reading: SeriesReading; step: NextStep }) {
  return (
    <Link href={reading.hrefOf(step.article)} className={buttonPrimary}>
      {step.kind === "start" ? UI.startSeries : UI.continueReading}
      <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </Link>
  );
}

/** Which chapter the button opens: recognising it beats recalling it. */
export function ContinueTarget({ reading, step }: { reading: SeriesReading; step: NextStep }) {
  const percent = step.kind === "resume" ? reading.percentOf(step.article.articleId) : 0;
  return (
    <p className="font-sans text-sm leading-relaxed text-text-muted">
      {step.kind === "next" && `${UI.nextChapterLabel} · `}
      <span className="tabular-nums">{pad(step.article.readingOrder)}</span>
      {" · "}
      <span className="font-serif text-base text-text">{step.article.title}</span>
      {percent > 0 && (
        <span className="whitespace-nowrap">
          {" · "}
          {UI.percentRead(percent)}
        </span>
      )}
    </p>
  );
}
