import type { Element, Root, RootContent } from "hast";

const LINK_TEXT = "Bağlantı";
/** A title with none of these letters is taken for English: so are the works cited here. */
const TURKISH_LETTER = /[çğıöşüÇĞİÖŞÜ]/;

const isElement = (node: RootContent, name: string): node is Element =>
  node.type === "element" && node.tagName === name;

function textOf(node: RootContent): string {
  if (node.type === "text") return node.value;
  return "children" in node ? node.children.map(textOf).join("") : "";
}

function find(node: Element, name: string): Element | undefined {
  for (const child of node.children) {
    if (child.type !== "element") continue;
    const found = child.tagName === name ? child : find(child, name);
    if (found) return found;
  }
  return undefined;
}

/**
 * The entries of a chapter's "Kaynakça", for a reader who listens: a title in English is
 * spoken as English, and the link at the end of each entry, which always reads "Bağlantı",
 * says which work it opens. What is on the page stays the same.
 */
export function rehypeReferences() {
  return (tree: Root) => {
    let inside = false;
    for (const node of tree.children) {
      if (isElement(node, "h2")) inside = String(node.properties.id ?? "").endsWith("kaynakça");
      if (!inside || !isElement(node, "ul")) continue;
      for (const item of node.children) {
        if (item.type !== "element") continue;
        const title = find(item, "em");
        if (!title) continue;
        const name = textOf(title);
        if (!TURKISH_LETTER.test(name)) title.properties.lang = "en";
        const link = find(item, "a");
        if (link && textOf(link) === LINK_TEXT) {
          link.properties.ariaLabel = `${LINK_TEXT}: ${name}`;
        }
      }
    }
  };
}
