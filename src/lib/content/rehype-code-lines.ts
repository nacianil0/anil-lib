import type { Element, ElementContent, Root, RootContent } from "hast";

const TAB = 8;

const isElement = (node: RootContent | ElementContent | undefined, name: string): node is Element =>
  node?.type === "element" && node.tagName === name;

/** How many columns a line starts in, with a tab reaching to the next stop. */
function indentOf(line: string): number {
  let columns = 0;
  for (const character of line) {
    if (character === " ") columns += 1;
    else if (character === "\t") columns += TAB - (columns % TAB);
    else break;
  }
  return columns;
}

function splitIntoLines(code: Element) {
  const [only] = code.children;
  if (code.children.length !== 1 || only.type !== "text") return;
  // Each line keeps its own line break, so the text of the block, what is copied from it
  // and every place measured in it stay the same to the character.
  const lines = only.value.match(/[^\n]*\n|[^\n]+$/g) ?? [];
  code.children = lines.map((value) => {
    const indent = indentOf(value);
    return {
      type: "element",
      tagName: "span",
      properties: { className: ["code-line"], ...(indent && { style: `--indent: ${indent}ch` }) },
      children: [{ type: "text", value }],
    };
  });
}

/**
 * The lines of a code block, each an element of its own. A line longer than the column then
 * goes on below itself, set in from where it began (`.code-line` in globals.css), and no
 * code block needs a scrollbar to be read to its end.
 */
export function rehypeCodeLines() {
  const visit = (nodes: (RootContent | ElementContent)[]) => {
    for (const node of nodes) {
      if (node.type !== "element") continue;
      const [code] = node.children;
      if (isElement(node, "pre") && isElement(code, "code")) splitIntoLines(code);
      else visit(node.children);
    }
  };
  return (tree: Root) => visit(tree.children);
}
