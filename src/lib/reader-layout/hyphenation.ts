/**
 * Whether this browser breaks Turkish words at a line's end. Safari and Firefox do; Chrome
 * and Edge have no Turkish dictionary, so there the choice would change nothing on screen.
 */
export function hyphenatesTurkish(): boolean {
  const probe = document.createElement("p");
  probe.lang = "tr";
  probe.textContent = "karşılaştırmalarımızdan çekirdeklerindekilere";
  Object.assign(probe.style, {
    position: "absolute",
    visibility: "hidden",
    width: "5em",
    font: "16px serif",
  });
  document.body.append(probe);
  const [whole, broken] = (["manual", "auto"] as const).map((hyphens) => {
    probe.style.hyphens = hyphens;
    return probe.offsetHeight;
  });
  probe.remove();
  return whole !== broken;
}
