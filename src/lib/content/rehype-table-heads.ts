import type { Element, ElementContent, Root, RootContent } from "hast";

/**
 * The letters a row of headers can hold at the standard measure (806px) with every header on
 * one line. A column's padding takes about the room of four letters.
 */
const ONE_LINE = 100;
const PADDING = 4;
const SOFT_HYPHEN = /\u00ad/g;

const lettersOf = (node: ElementContent): number => {
  if (node.type === "text") return node.value.replace(SOFT_HYPHEN, "").length;
  return node.type === "element" ? node.children.reduce((sum, it) => sum + lettersOf(it), 0) : 0;
};

const childNamed = (node: Element | undefined, name: string) =>
  node?.children.find((it): it is Element => it.type === "element" && it.tagName === name);

/**
 * Marks a table whose headers are too long to stand side by side (`.long-heads` in
 * globals.css): they may then take a second line, and the table fits without a scrollbar.
 * Every other table keeps its headers on one line.
 */
export function rehypeTableHeads() {
  const visit = (nodes: (RootContent | ElementContent)[]) => {
    for (const node of nodes) {
      if (node.type !== "element") continue;
      if (node.tagName !== "table") {
        visit(node.children);
        continue;
      }
      const heads = (childNamed(childNamed(node, "thead"), "tr")?.children ?? []).filter(
        (it) => it.type === "element",
      );
      const taken = heads.reduce((sum, head) => sum + lettersOf(head) + PADDING, 0);
      if (taken > ONE_LINE) node.properties.className = ["long-heads"];
    }
  };
  return (tree: Root) => visit(tree.children);
}
