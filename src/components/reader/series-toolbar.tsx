"use client";

import type { ComponentProps } from "react";
import { PanelLeft } from "lucide-react";
import { toolbarButton } from "@/components/ui/classes";
import { UI } from "@/lib/content/labels";
import { cn } from "@/lib/utils";
import { MobileReadingList } from "./mobile-reading-list";
import { ReaderTools } from "./reader-tools";
import { SyncAlert } from "./sync-status";
import { ViewSwitch } from "./view-switch";

/**
 * The series reader's one row of controls. It holds what a reader needs again and again:
 * the reading list, the switch between the chapter's two views and, by name, the contents,
 * the marks and the settings. What belongs to the end of a chapter stands there instead.
 *
 * The row spans the reading area and its two sides share the room left by the switch, so
 * nothing in it moves when a setting changes the width of the text or a tool comes and goes.
 * Only where its words do not fit at all, as with a reader's own letter spacing on a narrow
 * phone, does it break into a second row instead of running out of the window.
 */
export function SeriesToolbar({
  list,
  order,
  total,
  title,
  viewSwitch,
  sidebarOpen,
  onToggleSidebar,
  tools,
}: {
  list: ComponentProps<typeof MobileReadingList>;
  order: number;
  total: number;
  /** The chapter's title once it has scrolled out of the page; null while it is on screen. */
  title: string | null;
  /** Null for a chapter without a summary, which has nothing to switch to. */
  viewSwitch: ComponentProps<typeof ViewSwitch> | null;
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
  tools: ComponentProps<typeof ReaderTools>;
}) {
  const sidebarLabel = sidebarOpen ? UI.hideSidebar : UI.showSidebar;
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg">
      <div className="reader-area reader-bar flex min-h-14 flex-wrap content-center items-center gap-x-2">
        <div className="flex min-w-fit flex-1 basis-0 items-center gap-1 md:min-w-0">
          <MobileReadingList {...list} isSeries />
          <button
            type="button"
            aria-expanded={sidebarOpen}
            aria-label={sidebarLabel}
            title={sidebarLabel}
            onClick={onToggleSidebar}
            className={cn(toolbarButton, "-ml-3 w-11 justify-center max-lg:hidden")}
          >
            <PanelLeft className="h-[18px] w-[18px]" aria-hidden="true" />
          </button>
          <p className="min-w-0 truncate font-sans text-[13px] text-text-muted max-md:hidden">
            <span className="max-lg:hidden">
              <span className="font-medium tabular-nums text-text" aria-hidden="true">
                {UI.chapterShort(order, total)}
              </span>
              <span className="sr-only">{UI.chapter(order, total)}</span>
              {title && <span className="px-1.5 text-text-faint">·</span>}
            </span>
            {title}
          </p>
        </div>

        {viewSwitch && <ViewSwitch {...viewSwitch} />}

        <div className="flex min-w-fit flex-1 basis-0 items-center justify-end">
          <SyncAlert className="max-md:hidden" />
          <ReaderTools {...tools} />
        </div>
      </div>
    </header>
  );
}
