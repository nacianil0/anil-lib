/**
 * Moves the keyboard and a screen reader to where the reader was taken, without moving the
 * page. The next Tab then goes on from there instead of from the top of the document.
 */
export function focusInPlace(element: Element | null | undefined) {
  if (!(element instanceof HTMLElement)) return;
  if (!element.hasAttribute("tabindex")) element.tabIndex = -1;
  element.focus({ preventScroll: true });
}
