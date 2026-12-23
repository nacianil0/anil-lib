"use client";

import { Segmented, type Segment } from "@/components/ui/segmented";
import { UI } from "@/lib/content/labels";
import type { ReadingView } from "@/lib/reader-data/reading-unit";

const VIEWS: Segment<ReadingView>[] = [
  { value: "ozet", label: UI.ozetView },
  { value: "tam", label: UI.fullView },
];

/**
 * The chapter's two views, by name, with the open one marked. Which half looks chosen comes
 * from the page attribute the head script sets, not from React, so it is right from the
 * first paint (see `.view-switch` in globals.css).
 */
export function ViewSwitch({
  view,
  onChoose,
}: {
  view: ReadingView;
  onChoose: (view: ReadingView, byPointer: boolean) => void;
}) {
  return (
    <Segmented
      label={UI.viewSwitch}
      value={view}
      options={VIEWS}
      onChoose={onChoose}
      className="view-switch"
    />
  );
}
