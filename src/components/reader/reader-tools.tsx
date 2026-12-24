"use client";

import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type MutableRefObject,
  type RefObject,
} from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ALargeSmall,
  ChevronRight,
  CircleUser,
  CloudOff,
  Ellipsis,
  Highlighter,
  List,
  LogIn,
  type LucideIcon,
} from "lucide-react";
import { withReturn } from "@/components/site/site-header";
import { toolbarButton } from "@/components/ui/classes";
import { UI } from "@/lib/content/labels";
import { useReaderPreferences } from "@/lib/preferences/use-reader-preferences";
import type { ReadingView } from "@/lib/reader-data/reading-unit";
import type { SavedPlaceRecord } from "@/lib/reader-data/schema";
import { useReaderData } from "@/lib/reader-data/use-reader-data";
import { distinctWidths } from "@/lib/reader-layout/distinct-widths";
import { VIEW_PARAM } from "@/lib/reader/reading-view";
import { useMediaQuery } from "@/lib/use-media-query";
import { cn } from "@/lib/utils";
import { extractHeadings } from "./article-toc";
import { MarksList, type MarkedChapter } from "./marks-list";
import { BackToDefaults, ReadingSettingsFields, type Measure } from "./reading-settings";
import { SyncAlert, SyncLine, useSyncProblem } from "./sync-status";
import { PHONE_QUERY, ToolbarPanel } from "./toolbar-panel";

type Tool = "toc" | "marks" | "settings";

const TOOLS: Record<Tool, { title: string; short: string; menu: string; Icon: LucideIcon }> = {
  toc: {
    title: UI.tableOfContents,
    short: UI.tableOfContents,
    menu: UI.tableOfContents,
    Icon: List,
  },
  marks: {
    title: UI.articleMarks,
    short: UI.articleMarks,
    menu: UI.articleMarks,
    Icon: Highlighter,
  },
  settings: {
    title: UI.readingSettings,
    short: UI.readingSettingsShort,
    menu: UI.readingSettingsMenu,
    Icon: ALargeSmall,
  },
};

const menuRow =
  "flex min-h-12 w-full items-center gap-3 px-4 text-left text-base transition-colors hover:bg-surface-muted";

type Props = {
  view: ReadingView;
  articleId: string;
  /** The full text; its headings and marks are what the panels list. */
  textRef: RefObject<HTMLElement | null>;
  /** The room the text has, for the column widths worth offering. */
  frameRef: RefObject<HTMLElement | null>;
  activeHeadingId: string | null;
  isPagedAvailable: boolean;
  isPaged: boolean;
  onGoToHeading: (headingId: string) => void;
  onJumpToPlace: (place: SavedPlaceRecord) => void;
  onJumpToTarget: (target: Range) => void;
  onSavePlace: () => void;
  /** Every chapter of the series, whose marks the panel lists after this one's. */
  chapters: readonly MarkedChapter[];
  basePath: string;
  /** Filled in with a way to open the contents from elsewhere in the reader. */
  openContentsRef?: MutableRefObject<() => void>;
};

/**
 * The series reader's tools. Beside a pointer each has its own named button; on a phone,
 * where the row has no room for names, one button opens a menu that has them. The panels
 * are the same either way, and only one is ever open.
 */
export function ReaderTools({
  view,
  articleId,
  textRef,
  frameRef,
  activeHeadingId,
  isPagedAvailable,
  isPaged,
  onGoToHeading,
  onJumpToPlace,
  onJumpToTarget,
  onSavePlace,
  chapters,
  basePath,
  openContentsRef,
}: Props) {
  const { highlightsFor, savedPlaceOf } = useReaderData();
  const isPhone = useMediaQuery(PHONE_QUERY);
  const syncProblem = useSyncProblem();
  const [open, setOpen] = useState<Tool | "menu" | null>(null);
  const groupRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const contentsButtonRef = useRef<HTMLButtonElement>(null);
  const settingsButtonRef = useRef<HTMLButtonElement>(null);

  // A panel belongs to the view and the screen it was opened in.
  useEffect(() => setOpen(null), [view, isPhone]);

  // The summary is short and carries no headings; marks are kept in the full text.
  const tools: Tool[] = view === "ozet" ? ["settings"] : ["toc", "marks", "settings"];
  // As many as the list behind the button has: a mark does not vanish in the next chapter.
  const markCount = useMemo(
    () =>
      [...new Set([articleId, ...chapters.map((chapter) => chapter.articleId)])].reduce(
        (sum, id) => sum + highlightsFor(id).length + (savedPlaceOf(id) ? 1 : 0),
        0,
      ),
    [articleId, chapters, highlightsFor, savedPlaceOf],
  );
  const close = () => setOpen(null);
  const toggle = (what: Tool | "menu", opener: HTMLButtonElement) => {
    openerRef.current = opener;
    setOpen((current) => (current === what ? null : what));
  };
  useEffect(() => {
    if (!openContentsRef) return;
    openContentsRef.current = () => {
      // Closed again, the panel gives the focus to the button that opens it here.
      openerRef.current = (isPhone ? menuButtonRef : contentsButtonRef).current;
      setOpen("toc");
    };
  }, [isPhone, openContentsRef]);

  // The sign that opened the settings goes as soon as the record gets through.
  useEffect(() => {
    if (openerRef.current?.isConnected === false) openerRef.current = settingsButtonRef.current;
  }, [syncProblem]);
  // Whoever comes from the sign looks for what it said, which a low window has below its edge.
  useEffect(() => {
    const opener = openerRef.current;
    if (open !== "settings" || !opener || groupRef.current?.contains(opener)) return;
    const settings = groupRef.current?.querySelector('[role="dialog"]');
    if (settings) settings.scrollTop = settings.scrollHeight;
  }, [open]);

  return (
    <>
      <SyncAlert
        className="max-md:hidden"
        expanded={!isPhone && open === "settings"}
        onOpen={(sign) => toggle("settings", sign)}
      />
      <div ref={groupRef} className="relative flex shrink-0 items-center">
        <button
          ref={menuButtonRef}
          type="button"
          aria-haspopup="dialog"
          aria-expanded={isPhone && open !== null}
          aria-label={syncProblem ? `${UI.readerMenu}. ${syncProblem.text}` : undefined}
          onClick={(event) => toggle("menu", event.currentTarget)}
          className={cn(toolbarButton, "-mr-2.5 md:hidden")}
        >
          {UI.readerMenu}
          {syncProblem ? (
            <CloudOff className="h-4 w-4 text-accent" aria-hidden="true" />
          ) : (
            <Ellipsis className="h-4 w-4 max-[359px]:hidden" aria-hidden="true" />
          )}
        </button>

        {tools.map((tool) => {
          const { title, short } = TOOLS[tool];
          return (
            <button
              key={tool}
              ref={{ toc: contentsButtonRef, marks: undefined, settings: settingsButtonRef }[tool]}
              type="button"
              aria-label={tool === "marks" && markCount > 0 ? UI.marksWithCount(markCount) : title}
              aria-haspopup="dialog"
              aria-expanded={!isPhone && open === tool}
              data-only-view={tool === "settings" ? undefined : "tam"}
              onClick={(event) => toggle(tool, event.currentTarget)}
              className={cn(
                toolbarButton,
                "aria-expanded:text-text max-md:hidden",
                // Not `last:`, which an open panel would take away, moving the whole row.
                tool === "settings" && "-mr-2.5",
              )}
            >
              {short}
              {tool === "marks" && markCount > 0 && <Count value={markCount} />}
            </button>
          );
        })}

        {open === "menu" && (
          <ToolbarPanel
            title={UI.readerMenu}
            toolRef={groupRef}
            returnFocusRef={openerRef}
            onClose={close}
          >
            <ul className="py-1">
              {tools.map((tool) => {
                const { menu, Icon } = TOOLS[tool];
                return (
                  <li key={tool}>
                    <button type="button" onClick={() => setOpen(tool)} className={menuRow}>
                      <Icon className="h-5 w-5 shrink-0 text-text-muted" aria-hidden="true" />
                      <span>{menu}</span>
                      {tool === "marks" && markCount > 0 && <Count value={markCount} />}
                      <ChevronRight
                        className="ml-auto h-4 w-4 shrink-0 text-text-faint"
                        aria-hidden="true"
                      />
                    </button>
                  </li>
                );
              })}
              {view === "ozet" && (
                <li className="px-4 py-2 text-sm leading-snug text-text-muted">
                  {UI.toolsInFullText}
                </li>
              )}
              <li>
                <AccountRow />
              </li>
            </ul>
            <SyncLine className="border-t border-border px-4 py-2" />
          </ToolbarPanel>
        )}

        {open && open !== "menu" && (
          <ToolbarPanel
            key={open}
            title={TOOLS[open].title}
            peek={open === "settings"}
            action={open === "settings" && <BackToDefaults />}
            toolRef={groupRef}
            returnFocusRef={openerRef}
            onClose={close}
          >
            {open === "toc" && (
              <Contents
                textRef={textRef}
                activeHeadingId={activeHeadingId}
                onChoose={(headingId) => {
                  close();
                  onGoToHeading(headingId);
                }}
              />
            )}
            {open === "marks" && (
              <div className="p-3">
                <MarksList
                  articleId={articleId}
                  containerRef={textRef}
                  otherChapters={chapters.filter((chapter) => chapter.articleId !== articleId)}
                  basePath={basePath}
                  onSavePlace={() => {
                    close();
                    onSavePlace();
                  }}
                  onJumpToPlace={(place) => {
                    close();
                    onJumpToPlace(place);
                  }}
                  onJumpToTarget={(target) => {
                    close();
                    onJumpToTarget(target);
                  }}
                />
              </div>
            )}
            {open === "settings" && (
              <div className="px-4 py-1.5">
                <Settings
                  frameRef={frameRef}
                  isPagedAvailable={isPagedAvailable}
                  isPaged={isPaged}
                  resetHref={`${basePath}#ilerleme`}
                />
                <SyncLine className="settings-group py-2 max-md:hidden" />
              </div>
            )}
          </ToolbarPanel>
        )}
      </div>
    </>
  );
}

/** The reader has no site header: on a phone this is where the account is looked for. */
function AccountRow() {
  const { mode } = useReaderData();
  const pathname = usePathname();
  const signedOut = mode === "local";
  const Icon = signedOut ? LogIn : CircleUser;
  return (
    <Link
      href={signedOut ? withReturn("/login", pathname ?? undefined) : "/hesap"}
      className={menuRow}
    >
      <Icon className="h-5 w-5 shrink-0 text-text-muted" aria-hidden="true" />
      {signedOut ? UI.signIn : UI.account}
    </Link>
  );
}

function Count({ value }: { value: number }) {
  return (
    <span className="rounded-full bg-accent-soft px-1.5 text-2xs font-medium tabular-nums text-accent">
      {value}
    </span>
  );
}

function Contents({
  textRef,
  activeHeadingId,
  onChoose,
}: {
  textRef: RefObject<HTMLElement | null>;
  activeHeadingId: string | null;
  onChoose: (headingId: string) => void;
}) {
  const [headings] = useState(() => extractHeadings(textRef.current));
  const listRef = useRef<HTMLUListElement>(null);

  // A long chapter opens its list on the section being read, not on the first one. Only the
  // panel moves: `scrollIntoView` would take the page, and the reader's place, along with it.
  useLayoutEffect(() => {
    const current = listRef.current?.querySelector('[aria-current="location"]');
    const panel = listRef.current?.closest('[role="dialog"]');
    if (!current || !panel) return;
    panel.scrollTop +=
      current.getBoundingClientRect().top -
      panel.getBoundingClientRect().top -
      panel.clientHeight / 3;
  }, []);

  return (
    <ul ref={listRef} className="p-2">
      {headings.map((heading) => (
        <li key={heading.id}>
          <a
            href={`#${heading.id}`}
            aria-current={heading.id === activeHeadingId ? "location" : undefined}
            onClick={(event) => {
              event.preventDefault();
              // The heading is in the full text, and so is the entry that leads back to it.
              window.history.pushState({ [VIEW_PARAM]: "tam" }, "", `#${heading.id}`);
              onChoose(heading.id);
              const target = document.getElementById(heading.id);
              if (!target) return;
              target.tabIndex = -1;
              target.focus({ preventScroll: true });
            }}
            className={cn(
              "touch flex items-center rounded-md px-2 py-1.5 text-sm text-text transition-colors hover:bg-surface-muted",
              "aria-[current=location]:bg-accent-soft aria-[current=location]:font-medium aria-[current=location]:text-accent",
              heading.level === 3 && "pl-6 text-text-muted",
            )}
          >
            {heading.text}
          </a>
        </li>
      ))}
    </ul>
  );
}

function Settings({
  frameRef,
  isPagedAvailable,
  isPaged,
  resetHref,
}: {
  frameRef: RefObject<HTMLElement | null>;
  isPagedAvailable: boolean;
  isPaged: boolean;
  resetHref: string;
}) {
  const { preferences } = useReaderPreferences();
  const [widths, setWidths] = useState<Measure[]>([]);

  useLayoutEffect(() => {
    const update = () => {
      if (frameRef.current) setWidths(distinctWidths(frameRef.current, isPaged));
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
    // Focus mode gives the text the side bar's room, and more widths with it.
  }, [frameRef, isPaged, preferences.focusMode]);

  return (
    <ReadingSettingsFields
      isSeries
      isPagedAvailable={isPagedAvailable}
      widths={widths}
      resetHref={resetHref}
    />
  );
}
