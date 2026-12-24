"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Minus, Plus, SlidersHorizontal, X } from "lucide-react";
import { Segmented, type Segment } from "@/components/ui/segmented";
import { UI } from "@/lib/content/labels";
import { cn } from "@/lib/utils";
import {
  DEFAULT_PREFERENCES,
  MEASURES,
  TEXT_SIZES,
  type ReaderPreferences,
} from "@/lib/preferences/schema";
import { useReaderPreferences } from "@/lib/preferences/use-reader-preferences";
import { hyphenatesTurkish } from "@/lib/reader-layout/hyphenation";

/**
 * Typography a reader rarely touches once it suits them. They stay available, one
 * disclosure away, so the panel opens on the choices that change reading most.
 */
const FINE_KEYS = [
  "fontWeight",
  "paragraphSpacing",
  "firstLineIndent",
  "letterSpacing",
  "hyphenation",
] as const;

/** How the text looks; which of a chapter's two texts is open is not part of it. */
const LOOK_KEYS = (Object.keys(DEFAULT_PREFERENCES) as (keyof ReaderPreferences)[]).filter(
  (key) => key !== "version" && key !== "readingView",
);

export type Measure = ReaderPreferences["measure"];

const MEASURE_LABELS: Record<Measure, string> = {
  standard: UI.measureStandard,
  wide: UI.measureWide,
  "extra-wide": UI.measureExtraWide,
  full: UI.measureFull,
};

/** One preference on one line: its name, and beside it the control that changes it. */
function PreferenceRow({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="settings-row">
      <span className="settings-label">{label}</span>
      <div className="settings-control">
        {children}
        {hint && <p className="settings-hint">{hint}</p>}
      </div>
    </div>
  );
}

/** A boolean preference: the whole line is the switch, its description beside its name. */
function PreferenceSwitch({
  label,
  description,
  checked,
  onChange,
}: {
  label: string;
  description: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  const labelId = useId();
  const descriptionId = useId();
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-labelledby={labelId}
      aria-describedby={descriptionId}
      onClick={() => onChange(!checked)}
      className="settings-row text-left"
    >
      <span id={labelId} className="settings-label">
        {label}
      </span>
      <span className="settings-control settings-switch">
        <span id={descriptionId}>{description}</span>
        <span aria-hidden="true" className="settings-knob" />
      </span>
    </button>
  );
}

/**
 * Every reading preference. In a series reader a choice that would change nothing on this
 * screen is left out: a phone has one column width, one layout and no side bar to hide.
 * `widths` are the column widths that come out different here.
 *
 * There the finer typography takes the panel's place while it is open, instead of making the
 * panel longer than the screen; the archive's wide panel has the room to unfold it.
 */
export function ReadingSettingsFields({
  isPagedAvailable,
  isSeries = false,
  widths = MEASURES,
  resetHref,
}: {
  isPagedAvailable: boolean;
  isSeries?: boolean;
  widths?: readonly Measure[];
  /** Where the reading of this series is reset; it is looked for among the settings. */
  resetHref?: string;
}) {
  const { preferences, updatePreference, resetPreferences } = useReaderPreferences();
  const [hyphenates, setHyphenates] = useState(!isSeries);
  useEffect(() => {
    if (isSeries) setHyphenates(hyphenatesTurkish());
  }, [isSeries]);
  const [resetConfirm, setResetConfirm] = useState(false);
  const [fineOpen, setFineOpen] = useState(false);
  const fineId = useId();
  const fineChanged = FINE_KEYS.filter(
    (key) => preferences[key] !== DEFAULT_PREFERENCES[key] && (hyphenates || key !== "hyphenation"),
  ).length;

  // One page takes the other's place, and the focus goes to the button that leads back.
  const pageButtonRef = useRef<HTMLButtonElement>(null);
  const turnedRef = useRef(false);
  useEffect(() => {
    if (turnedRef.current) pageButtonRef.current?.focus();
    turnedRef.current = false;
  }, [fineOpen]);
  const turnPage = () => {
    turnedRef.current = isSeries;
    setFineOpen((value) => !value);
  };

  const currentSizeIndex = TEXT_SIZES.indexOf(preferences.fontScale);
  const sizePercentages = [80, 90, 100, 110, 120, 135];
  const sizePercentage = currentSizeIndex !== -1 ? sizePercentages[currentSizeIndex] : 100;
  // The series reader's panel is one narrow column, so the text it changes stays in sight.
  const rows = cn("settings-rows", !isSeries && "sm:grid-cols-2");
  // A width saved on a larger screen shows as the widest one this screen can tell apart.
  const width =
    [...widths]
      .reverse()
      .find((choice) => MEASURES.indexOf(choice) <= MEASURES.indexOf(preferences.measure)) ??
    widths[0];

  // `disabled` would drop the focus from the button that reached the end of the range.
  const atEnd = (reached: boolean) =>
    isSeries ? { "aria-disabled": reached || undefined } : { disabled: reached };

  /** The one selector of the site, on a line of its own preference. */
  function choice<K extends keyof ReaderPreferences>(
    key: K,
    label: string,
    options: readonly Segment<ReaderPreferences[K] & string>[],
    { value = preferences[key], hint }: { value?: ReaderPreferences[K]; hint?: string } = {},
  ) {
    return (
      <PreferenceRow label={label} hint={hint}>
        <Segmented
          asButtons={!isSeries}
          label={label}
          value={value as ReaderPreferences[K] & string}
          options={options}
          onChoose={(chosen) => updatePreference(key, chosen)}
        />
      </PreferenceRow>
    );
  }

  function changeSize(step: -1 | 1) {
    const next = TEXT_SIZES[currentSizeIndex + step];
    if (next) updatePreference("fontScale", next);
  }

  function handleReset() {
    if (resetConfirm) {
      resetPreferences();
      setResetConfirm(false);
    } else {
      setResetConfirm(true);
    }
  }

  const fineRows = (
    <>
      {choice("fontWeight", UI.fontWeight, [
        { value: "light", label: UI.fontWeightLight },
        { value: "regular", label: UI.fontWeightRegular },
        { value: "medium", label: UI.fontWeightMedium },
      ])}
      {choice("paragraphSpacing", UI.paragraphSpacing, [
        { value: "compact", label: UI.spacingCompact },
        { value: "balanced", label: UI.spacingBalanced },
        { value: "relaxed", label: UI.spacingRelaxed },
      ])}
      {choice("firstLineIndent", UI.firstLineIndent, [
        { value: "none", label: UI.indentNone },
        { value: "subtle", label: UI.indentSubtle },
        { value: "classic", label: UI.indentClassic },
      ])}
      {choice("letterSpacing", UI.letterSpacing, [
        { value: "tight", label: UI.letterSpacingTight },
        { value: "normal", label: UI.letterSpacingNormal },
        { value: "relaxed", label: UI.letterSpacingRelaxed },
      ])}
      {hyphenates &&
        choice("hyphenation", UI.hyphenation, [
          { value: "off", label: UI.hyphenationOff },
          { value: "auto", label: UI.hyphenationAuto },
        ])}
    </>
  );

  return (
    <div className="settings-fields">
      {isSeries && fineOpen ? (
        <section aria-label={UI.settingsFine}>
          <div className="mb-1 flex items-center gap-1 border-b border-border">
            <button
              ref={pageButtonRef}
              type="button"
              onClick={turnPage}
              className="settings-page -ml-2 pr-3 text-accent"
            >
              <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              {UI.back}
            </button>
            <p className="font-semibold">{UI.settingsFine}</p>
          </div>
          <div className={rows}>{fineRows}</div>
          {resetHref && (
            <div className="settings-group">
              <Link href={resetHref} className="settings-page w-full">
                <span className="font-medium">{UI.resetSeriesProgress}</span>
                <ChevronRight
                  className="ml-auto h-4 w-4 shrink-0 text-text-muted"
                  aria-hidden="true"
                />
              </Link>
            </div>
          )}
        </section>
      ) : (
        <>
          {/* What a reader reaches for first: size, theme, face and leading. */}
          <section aria-label={UI.settingsReading} className={rows}>
            <PreferenceRow label={UI.textSize}>
              <div role="group" aria-label={UI.textSize} className="stepper">
                <button
                  type="button"
                  {...atEnd(currentSizeIndex <= 0)}
                  onClick={() => changeSize(-1)}
                  aria-label={UI.decreaseTextSize}
                >
                  <Minus className="h-4 w-4" aria-hidden="true" />
                </button>
                <span role={isSeries ? "status" : undefined}>{sizePercentage}%</span>
                <button
                  type="button"
                  {...atEnd(currentSizeIndex >= TEXT_SIZES.length - 1)}
                  onClick={() => changeSize(1)}
                  aria-label={UI.increaseTextSize}
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </PreferenceRow>
            {choice("theme", UI.theme, [
              { value: "light", label: UI.themeNames.light },
              { value: "sepia", label: UI.themeNames.sepia },
              { value: "dark", label: UI.themeNames.dark },
              { value: "system", label: UI.themeNames.system },
            ])}
            {choice("fontFamily", UI.articleFont, [
              { value: "editorial", label: UI.fontEditorial },
              { value: "sans", label: UI.fontSans },
            ])}
            {choice("lineSpacing", UI.lineSpacing, [
              { value: "compact", label: UI.spacingCompact },
              { value: "balanced", label: UI.spacingBalanced },
              { value: "relaxed", label: UI.spacingRelaxed },
            ])}
          </section>

          <section aria-label={UI.settingsLayout} className={cn(rows, "settings-group")}>
            {(!isSeries || isPagedAvailable) &&
              choice(
                "readingMode",
                UI.readingMode,
                [
                  { value: "flow", label: UI.readingModeFlow },
                  { value: "paged", label: UI.readingModePaged },
                ],
                {
                  hint:
                    preferences.readingMode === "paged" && !isPagedAvailable
                      ? UI.readingModeFlowActive
                      : UI.readingModeHint,
                },
              )}
            {widths.length > 1 &&
              choice(
                "measure",
                UI.columnWidth,
                widths.map((value) => ({ value, label: MEASURE_LABELS[value] })),
                { value: width },
              )}
            <PreferenceSwitch
              label={UI.lineGuide}
              description={UI.lineGuideHint}
              checked={preferences.lineGuide}
              onChange={(value) => updatePreference("lineGuide", value)}
            />
            {/* The series toolbar has a button for the side bar. */}
            {!isSeries && (
              <PreferenceSwitch
                label={UI.focusMode}
                description={UI.focusModeHint}
                checked={preferences.focusMode}
                onChange={(value) => updatePreference("focusMode", value)}
              />
            )}
          </section>

          <section className="settings-group">
            <button
              ref={pageButtonRef}
              type="button"
              {...(!isSeries && { "aria-expanded": fineOpen, "aria-controls": fineId })}
              onClick={turnPage}
              className="settings-page w-full"
            >
              <span className="font-medium">{UI.settingsFine}</span>
              {fineChanged > 0 && (
                <span className="text-xs text-accent">{UI.settingsFineChanged(fineChanged)}</span>
              )}
              <ChevronRight
                className={cn(
                  "ml-auto h-4 w-4 shrink-0 text-text-muted transition-transform",
                  !isSeries && (fineOpen ? "-rotate-90" : "rotate-90"),
                )}
                aria-hidden="true"
              />
            </button>
            {!isSeries && fineOpen && (
              <div id={fineId} className={rows}>
                {fineRows}
              </div>
            )}
          </section>
        </>
      )}

      {/* In a series reader the way back to the defaults stands in the panel's head. */}
      {!isSeries && (
        <div className="settings-group flex items-center justify-between gap-3">
          <span className={`min-w-0 text-xs ${resetConfirm ? "text-accent" : "text-text-faint"}`}>
            {resetConfirm ? UI.resetPreferencesArmed : UI.resetPreferencesHint}
          </span>
          <button
            type="button"
            onClick={handleReset}
            className={`touch my-1 shrink-0 rounded px-2 py-1.5 text-xs font-medium transition-colors ${
              resetConfirm
                ? "bg-accent text-surface hover:bg-accent-fill"
                : "text-text hover:bg-surface-muted"
            }`}
          >
            {resetConfirm ? UI.resetConfirm : UI.resetPreferences}
          </button>
        </div>
      )}
    </div>
  );
}

/**
 * Offered only while something differs from the defaults, and undone as easily as done. It
 * stands in the head of the panel: among the settings, coming with the first change, it
 * would move the button that a finger is about to press again.
 */
export function BackToDefaults() {
  const { preferences, resetPreferences, restorePreferences } = useReaderPreferences();
  const [before, setBefore] = useState<ReaderPreferences | null>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const pressedRef = useRef(false);
  const changed = LOOK_KEYS.some((key) => preferences[key] !== DEFAULT_PREFERENCES[key]);
  // A choice made after going back to the defaults is the reader's newer wish.
  const undoable = before !== null && !changed;

  // One button takes the other's place, and its focus with it.
  useEffect(() => {
    if (pressedRef.current) buttonRef.current?.focus();
    pressedRef.current = false;
  }, [undoable]);

  const press = () => {
    pressedRef.current = true;
    if (undoable) {
      restorePreferences({ ...before, readingView: preferences.readingView });
      setBefore(null);
    } else {
      setBefore(preferences);
      resetPreferences();
    }
  };

  return (
    <div className="flex items-center gap-1 text-[13px]">
      <p role="status" className="text-text-muted max-[359px]:sr-only">
        {undoable && UI.backAtDefaults}
      </p>
      {(changed || undoable) && (
        <button
          key={undoable ? "undo" : "reset"}
          ref={buttonRef}
          type="button"
          onClick={press}
          className="min-h-11 shrink-0 rounded-md px-2 font-medium text-accent hover:underline"
        >
          {undoable ? UI.undo : UI.backToDefaults}
        </button>
      )}
    </div>
  );
}

export function ReadingSettings({
  /** False on narrow viewports, where the paged layout falls back to a single column. */
  isPagedAvailable = true,
}: {
  isPagedAvailable?: boolean;
} = {}) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const closePanel = useCallback(() => {
    setOpen(false);
    triggerRef.current?.focus();
  }, []);

  // Keyboard users land inside the panel rather than having to tab past the page.
  useEffect(() => {
    if (open) panelRef.current?.focus();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        closePanel();
      }
    }
    function onClick(e: MouseEvent) {
      if (
        panelRef.current &&
        !panelRef.current.contains(e.target as Node) &&
        triggerRef.current &&
        !triggerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    }
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open, closePanel]);

  return (
    <div className="relative">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(!open)}
        className="inline-flex items-center gap-2 rounded-md border border-border px-2.5 py-1.5 font-sans text-2xs text-text-muted transition-colors hover:border-border-strong hover:text-text max-[359px]:px-2"
        aria-label={UI.readingSettings}
        aria-expanded={open}
        aria-haspopup="dialog"
        title={UI.readingSettings}
      >
        <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
      </button>

      {open && (
        <div
          ref={panelRef}
          role="dialog"
          aria-label={UI.readingSettings}
          tabIndex={-1}
          className="fixed inset-x-0 bottom-0 z-[55] max-h-[85dvh] w-full overflow-y-auto overscroll-contain rounded-xl rounded-b-none border border-x-0 border-b-0 border-border bg-surface p-4 font-sans text-text shadow-2xl focus:outline-none sm:inset-x-auto sm:bottom-auto sm:right-4 sm:top-[66px] sm:max-h-[calc(100vh-5rem)] sm:w-[46rem] sm:max-w-[calc(100vw-2rem)] sm:rounded-b-xl sm:border-x sm:border-b"
        >
          <div className="mb-2 flex items-start justify-between gap-3 border-b border-border pb-2">
            <div className="min-w-0">
              <p className="text-sm font-semibold">{UI.readingSettings}</p>
              <p className="mt-0.5 text-[11px] text-text-faint">{UI.settingsSubtitle}</p>
            </div>
            <button
              type="button"
              onClick={closePanel}
              aria-label={UI.closeSettings}
              title={UI.dismiss}
              className="-mr-1 -mt-1 shrink-0 rounded-md p-1.5 text-text-muted transition-colors hover:bg-surface-muted hover:text-text"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <ReadingSettingsFields isPagedAvailable={isPagedAvailable} />
        </div>
      )}
    </div>
  );
}
