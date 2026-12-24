/**
 * One set of control styles for every page. Pages compose these instead of restating
 * the classes, so a primary action looks and behaves the same on the front page, a
 * series page, the dashboard and a form.
 *
 * Every control is at least 44px tall, a finger's width. Focus is drawn by the global
 * `:focus-visible` rule in globals.css, so nothing here removes the outline.
 */

/** The page's one main action: a filled accent button. */
export const buttonPrimary =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-accent-fill px-5 font-sans text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:cursor-wait disabled:opacity-60 aria-disabled:cursor-wait aria-disabled:opacity-60";

const outlined =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-md border px-5 font-sans text-sm font-semibold transition-colors disabled:cursor-wait disabled:opacity-60 aria-disabled:cursor-wait aria-disabled:opacity-60";

/** A second, equal-weight choice next to the primary one: an outlined button. */
export const buttonSecondary = `${outlined} border-border-strong text-text hover:border-accent hover:text-accent`;

/** The press that cannot be taken back: outlined like the others, in the accent. */
export const buttonDanger = `${outlined} border-accent text-accent hover:bg-accent-soft`;

/** A quiet text control for headers and toolbars. */
export const navLink =
  "inline-flex min-h-11 items-center gap-1.5 rounded-md px-2.5 font-sans text-sm text-text-muted transition-colors hover:bg-surface-muted hover:text-text aria-[current=page]:text-text";

/** A control of the series reader's toolbar: named, without a frame, a finger tall. */
export const toolbarButton =
  "inline-flex h-11 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md px-2.5 font-sans text-[13px] text-text-muted transition-colors hover:bg-surface-muted hover:text-text";

/** The header's one emphasised account action ("Hesap aç"). */
export const navButton =
  "inline-flex min-h-11 items-center gap-1.5 rounded-md border border-border-strong px-3 font-sans text-sm font-medium text-text transition-colors hover:border-accent hover:text-accent";
