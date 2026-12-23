"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import {
  BookOpenText,
  ChevronDown,
  Minus,
  Monitor,
  Moon,
  Plus,
  SlidersHorizontal,
  Sun,
  X,
} from "lucide-react";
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

type SegmentOption<T extends string> = {
  value: T;
  label: string;
};

function PreferenceSegments<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: readonly SegmentOption<T>[];
  onChange: (value: T) => void;
}) {
  return (
    <div className="min-w-0">
      <span className="mb-1.5 block text-xs font-medium text-text-muted">{label}</span>
      <div
        role="group"
        aria-label={label}
        className="flex rounded-md border border-border bg-surface-muted p-0.5"
      >
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            aria-pressed={value === option.value}
            onClick={() => onChange(option.value)}
            className={`touch min-w-0 flex-1 rounded px-1.5 py-1.5 text-[11px] font-medium transition-all duration-200 ${
              value === option.value
                ? "bg-surface text-text shadow-sm ring-1 ring-black/5 dark:ring-white/10"
                : "text-text-muted hover:bg-black/5 hover:text-text dark:hover:bg-white/5"
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}

/**
 * A boolean preference laid out like the segmented controls: label above, one row
 * below. The whole row is the switch, so the tap target is the row and not the 32px
 * knob; the short description doubles as the row's text.
 */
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
    <div className="min-w-0">
      <span id={labelId} className="mb-1.5 block text-xs font-medium text-text-muted">
        {label}
      </span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-labelledby={labelId}
        aria-describedby={descriptionId}
        onClick={() => onChange(!checked)}
        className="touch flex min-h-[31px] w-full items-center justify-between gap-3 rounded-md border border-border bg-surface-muted pl-2.5 pr-2 text-left text-[11px] transition-colors hover:bg-surface"
      >
        <span id={descriptionId} className="min-w-0 truncate text-text-muted">
          {description}
        </span>
        <span
          aria-hidden="true"
          className={`relative inline-flex h-4 w-8 shrink-0 items-center rounded-full transition-colors ${
            checked ? "bg-accent" : "bg-border-strong"
          }`}
        >
          <span
            className={`inline-block h-3 w-3 rounded-full bg-surface shadow-sm transition-transform ${
              checked ? "translate-x-[18px]" : "translate-x-[2px]"
            }`}
          />
        </span>
      </button>
    </div>
  );
}

function SettingsSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="settings-heading mb-2 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-text-faint">
        {title}
      </h2>
      {children}
    </section>
  );
}

/**
 * Every reading preference. In a series reader a choice that would change nothing on this
 * screen is left out: a phone has one column width, one layout and no side bar to hide.
 * `widths` are the column widths that come out different here.
 */
export function ReadingSettingsFields({
  isPagedAvailable,
  isSeries = false,
  widths = MEASURES,
}: {
  isPagedAvailable: boolean;
  isSeries?: boolean;
  widths?: readonly Measure[];
}) {
  const { preferences, updatePreference, resetPreferences, restorePreferences } =
    useReaderPreferences();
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

  const currentSizeIndex = TEXT_SIZES.indexOf(preferences.fontScale);
  const sizePercentages = [80, 90, 100, 110, 120, 135];
  const sizePercentage = currentSizeIndex !== -1 ? sizePercentages[currentSizeIndex] : 100;
  // The series reader's panel is one narrow column, so the text it changes stays in sight.
  const columns = (wide: string) => cn("grid gap-x-4 gap-y-3.5", !isSeries && wide);
  // A width saved on a larger screen shows as the widest one this screen can tell apart.
  const width =
    [...widths]
      .reverse()
      .find((choice) => MEASURES.indexOf(choice) <= MEASURES.indexOf(preferences.measure)) ??
    widths[0];

  // `disabled` would drop the focus from the button that reached the end of the range.
  const atEnd = (reached: boolean) =>
    isSeries ? { "aria-disabled": reached || undefined } : { disabled: reached };

  function decreaseSize() {
    if (currentSizeIndex > 0) {
      updatePreference("fontScale", TEXT_SIZES[currentSizeIndex - 1]);
    }
  }

  function increaseSize() {
    if (currentSizeIndex < TEXT_SIZES.length - 1) {
      updatePreference("fontScale", TEXT_SIZES[currentSizeIndex + 1]);
    }
  }

  function handleReset() {
    if (resetConfirm) {
      resetPreferences();
      setResetConfirm(false);
    } else {
      setResetConfirm(true);
    }
  }

  return (
    <>
      <div className="space-y-4">
        {/* What a reader reaches for first: size, theme, face and leading. */}
        <SettingsSection title={UI.settingsReading}>
          <div className={columns("sm:grid-cols-2")}>
            <div>
              <span className="mb-1.5 block text-xs font-medium text-text-muted">
                {UI.textSize}
              </span>
              <div className="flex min-h-[31px] items-center justify-between rounded-md border border-border bg-surface-muted p-0.5">
                <button
                  type="button"
                  {...atEnd(currentSizeIndex <= 0)}
                  onClick={decreaseSize}
                  className="touch flex items-center justify-center rounded p-1 text-text-muted transition-colors hover:bg-black/5 disabled:opacity-40 aria-disabled:opacity-40 dark:hover:bg-white/5"
                  aria-label={UI.decreaseTextSize}
                >
                  <Minus className="h-4 w-4" aria-hidden="true" />
                </button>
                <span
                  role={isSeries ? "status" : undefined}
                  className="font-mono text-[11px] font-semibold tabular-nums text-text"
                >
                  {sizePercentage}%
                </span>
                <button
                  type="button"
                  {...atEnd(currentSizeIndex >= TEXT_SIZES.length - 1)}
                  onClick={increaseSize}
                  className="touch flex items-center justify-center rounded p-1 text-text-muted transition-colors hover:bg-black/5 disabled:opacity-40 aria-disabled:opacity-40 dark:hover:bg-white/5"
                  aria-label={UI.increaseTextSize}
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {isSeries ? (
              <PreferenceSegments
                label={UI.theme}
                value={preferences.theme}
                options={[
                  { value: "light", label: UI.themeNames.light },
                  { value: "sepia", label: UI.themeNames.sepia },
                  { value: "dark", label: UI.themeNames.dark },
                  { value: "system", label: UI.themeNames.system },
                ]}
                onChange={(value) => updatePreference("theme", value)}
              />
            ) : (
              <div className="min-w-0">
                <span className="mb-1.5 block text-xs font-medium text-text-muted">{UI.theme}</span>
                <div
                  role="group"
                  aria-label={UI.theme}
                  className="flex h-[31px] rounded-md border border-border bg-surface-muted p-0.5"
                >
                  {(["light", "sepia", "dark", "system"] as const).map((value) => {
                    const Icon =
                      value === "light"
                        ? Sun
                        : value === "sepia"
                          ? BookOpenText
                          : value === "dark"
                            ? Moon
                            : Monitor;
                    const label =
                      value === "light"
                        ? UI.themeLight
                        : value === "sepia"
                          ? UI.themeSepia
                          : value === "dark"
                            ? UI.themeDark
                            : UI.themeSystem;
                    return (
                      <button
                        key={value}
                        type="button"
                        onClick={() => updatePreference("theme", value)}
                        aria-label={label}
                        aria-pressed={preferences.theme === value}
                        title={label}
                        className={`flex flex-1 items-center justify-center rounded py-1 transition-all duration-200 ${
                          preferences.theme === value
                            ? "bg-surface text-text shadow-sm ring-1 ring-black/5 dark:ring-white/10"
                            : "text-text-muted hover:bg-black/5 hover:text-text dark:hover:bg-white/5"
                        }`}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <PreferenceSegments
              label={UI.articleFont}
              value={preferences.fontFamily}
              options={[
                { value: "editorial", label: UI.fontEditorial },
                { value: "sans", label: UI.fontSans },
              ]}
              onChange={(value) => updatePreference("fontFamily", value)}
            />

            <PreferenceSegments
              label={UI.lineSpacing}
              value={preferences.lineSpacing}
              options={[
                { value: "compact", label: UI.spacingCompact },
                { value: "balanced", label: UI.spacingBalanced },
                { value: "relaxed", label: UI.spacingRelaxed },
              ]}
              onChange={(value) => updatePreference("lineSpacing", value)}
            />
          </div>
        </SettingsSection>

        <div className="border-t border-border" />

        <SettingsSection title={UI.settingsLayout}>
          <div className={columns("sm:grid-cols-2")}>
            {(!isSeries || isPagedAvailable) && (
              <div>
                <PreferenceSegments
                  label={UI.readingMode}
                  value={preferences.readingMode}
                  options={[
                    { value: "flow", label: UI.readingModeFlow },
                    { value: "paged", label: UI.readingModePaged },
                  ]}
                  onChange={(value) => updatePreference("readingMode", value)}
                />
                <p className="mt-1 text-[11px] text-text-faint">
                  {preferences.readingMode === "paged" && !isPagedAvailable
                    ? UI.readingModeFlowActive
                    : UI.readingModeHint}
                </p>
              </div>
            )}
            {widths.length > 1 && (
              <PreferenceSegments
                label={UI.columnWidth}
                value={width}
                options={widths.map((value) => ({ value, label: MEASURE_LABELS[value] }))}
                onChange={(value) => updatePreference("measure", value)}
              />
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
          </div>
        </SettingsSection>

        <div className="border-t border-border" />

        <section>
          <button
            type="button"
            aria-expanded={fineOpen}
            aria-controls={fineId}
            onClick={() => setFineOpen((value) => !value)}
            className="touch -mx-1 flex w-[calc(100%+0.5rem)] items-center gap-2 rounded px-1 py-1 text-left transition-colors hover:bg-surface-muted"
          >
            <span className="settings-heading font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-text-muted">
              {UI.settingsFine}
            </span>
            {fineChanged > 0 && (
              <span className="text-[11px] text-accent">{UI.settingsFineChanged(fineChanged)}</span>
            )}
            <ChevronDown
              className={`ml-auto h-4 w-4 text-text-muted transition-transform ${
                fineOpen ? "rotate-180" : ""
              }`}
              aria-hidden="true"
            />
          </button>
          {fineOpen && (
            <div id={fineId} className={cn("mt-3", columns("sm:grid-cols-3"))}>
              <PreferenceSegments
                label={UI.fontWeight}
                value={preferences.fontWeight}
                options={[
                  { value: "light", label: UI.fontWeightLight },
                  { value: "regular", label: UI.fontWeightRegular },
                  { value: "medium", label: UI.fontWeightMedium },
                ]}
                onChange={(value) => updatePreference("fontWeight", value)}
              />

              <PreferenceSegments
                label={UI.paragraphSpacing}
                value={preferences.paragraphSpacing}
                options={[
                  { value: "compact", label: UI.spacingCompact },
                  { value: "balanced", label: UI.spacingBalanced },
                  { value: "relaxed", label: UI.spacingRelaxed },
                ]}
                onChange={(value) => updatePreference("paragraphSpacing", value)}
              />

              <PreferenceSegments
                label={UI.firstLineIndent}
                value={preferences.firstLineIndent}
                options={[
                  { value: "none", label: UI.indentNone },
                  { value: "subtle", label: UI.indentSubtle },
                  { value: "classic", label: UI.indentClassic },
                ]}
                onChange={(value) => updatePreference("firstLineIndent", value)}
              />

              <PreferenceSegments
                label={UI.letterSpacing}
                value={preferences.letterSpacing}
                options={[
                  { value: "tight", label: UI.letterSpacingTight },
                  { value: "normal", label: UI.letterSpacingNormal },
                  { value: "relaxed", label: UI.letterSpacingRelaxed },
                ]}
                onChange={(value) => updatePreference("letterSpacing", value)}
              />

              {hyphenates && (
                <PreferenceSegments
                  label={UI.hyphenation}
                  value={preferences.hyphenation}
                  options={[
                    { value: "off", label: UI.hyphenationOff },
                    { value: "auto", label: UI.hyphenationAuto },
                  ]}
                  onChange={(value) => updatePreference("hyphenation", value)}
                />
              )}
            </div>
          )}
        </section>
      </div>

      {isSeries ? (
        <BackToDefaults
          preferences={preferences}
          onReset={resetPreferences}
          onRestore={restorePreferences}
        />
      ) : (
        <div className="mt-3 flex items-center justify-between gap-3 border-t border-border pt-2.5">
          <span
            className={`min-w-0 text-[11px] ${resetConfirm ? "text-accent" : "text-text-faint"}`}
          >
            {resetConfirm ? UI.resetPreferencesArmed : UI.resetPreferencesHint}
          </span>
          <button
            type="button"
            onClick={handleReset}
            className={`touch shrink-0 rounded px-2 py-1 text-xs font-medium transition-colors ${
              resetConfirm
                ? "bg-accent text-surface hover:bg-accent-fill"
                : "text-text hover:bg-surface-muted"
            }`}
          >
            {resetConfirm ? UI.resetConfirm : UI.resetPreferences}
          </button>
        </div>
      )}
    </>
  );
}

/** Offered only while something differs from the defaults, and undone as easily as done. */
function BackToDefaults({
  preferences,
  onReset,
  onRestore,
}: {
  preferences: ReaderPreferences;
  onReset: () => void;
  onRestore: (preferences: ReaderPreferences) => void;
}) {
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
      onRestore({ ...before, readingView: preferences.readingView });
      setBefore(null);
    } else {
      setBefore(preferences);
      onReset();
    }
  };

  return (
    <div
      className={cn(
        "flex items-center justify-between gap-3 text-xs text-text-muted",
        (changed || undoable) && "mt-3 border-t border-border pt-2.5",
      )}
    >
      <p role="status">{undoable && UI.backAtDefaults}</p>
      {(changed || undoable) && (
        <button
          key={undoable ? "undo" : "reset"}
          ref={buttonRef}
          type="button"
          onClick={press}
          className="touch shrink-0 rounded-md px-2 py-1.5 text-xs font-medium text-accent hover:underline"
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
          <div className="mb-4 flex items-start justify-between gap-3 border-b border-border pb-3">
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
