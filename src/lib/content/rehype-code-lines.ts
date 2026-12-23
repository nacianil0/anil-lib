import type { Element, ElementContent, Root, RootContent, Text } from "hast";

const TAB = 8;

/** A line up to its first word: the indentation and, in a numbered listing, the number. */
const LEAD = /^[ \t]*(?:\d+ {2,})?/;
/** Space that sets the rest of a line apart: a note beside the code, the next column. */
const GAP = /((?: {2,}|\t)[ \t]*(?=\S))/;
const NOTE = /^(?:#|\/\/|--|\/\*|\(\*|;)/;
/** Lines drawn side by side: the bars of fractions, the underlines of columns. */
const BARS = /-{3,}\s+\S\s+-{3,}/;

type Cell = { gap: string; text: string };
type Line = { value: string; lead: string; first: string; cells: Cell[]; end: string };

const isElement = (node: RootContent | ElementContent | undefined, name: string): node is Element =>
  node?.type === "element" && node.tagName === name;

const text = (value: string): Text => ({ type: "text", value });

const span = (className: string, children: ElementContent[], style?: string): Element => ({
  type: "element",
  tagName: "span",
  properties: { className: [className], ...(style && { style }) },
  children,
});

/** How many columns a piece of a line takes from its start, with a tab reaching to the next stop. */
function columnsOf(piece: string): number {
  let columns = 0;
  for (const character of piece) columns += character === "\t" ? TAB - (columns % TAB) : 1;
  return columns;
}

function readLine(value: string): Line {
  const lead = LEAD.exec(value)![0];
  const rest = value.slice(lead.length);
  const words = rest.trimEnd();
  const [first, ...more] = words.split(GAP);
  const cells: Cell[] = [];
  for (let at = 0; at < more.length; at += 2) cells.push({ gap: more[at], text: more[at + 1] });
  return { value, lead, first, cells, end: rest.slice(words.length) };
}

/** Whether the lines only mean something under each other, so that none of them may be broken. */
function isDrawing(lines: Line[]): boolean {
  if (lines.some((line) => BARS.test(line.value))) return true;
  // Two listings beside each other: unlike in a table, each side is indented on its own.
  const pairs = lines
    .filter(({ cells }) => cells.length === 1 && !NOTE.test(cells[0].text))
    .map(({ lead, first, cells: [cell] }) => ({
      leftEnd: columnsOf(lead + first),
      rightStart: columnsOf(lead + first + cell.gap),
    }));
  const starts = pairs.map((pair) => pair.rightStart);
  return (
    pairs.length >= 4 &&
    pairs.length >= 0.6 * lines.filter((line) => line.value.trim()).length &&
    Math.max(...pairs.map((pair) => pair.leftEnd)) <= Math.min(...starts) &&
    new Set(starts).size > 1
  );
}

function lineElement({ value, lead, first, cells, end }: Line): Element {
  const indent = columnsOf(lead);
  const children: ElementContent[] = [];
  let before = lead + first;
  for (const { gap, text: cell } of cells) {
    children.push(text(before + gap), span("code-cell", [text(cell)]));
    before = "";
  }
  return span(
    "code-line",
    cells.length ? [...children, ...(end ? [text(end)] : [])] : [text(value)],
    indent ? `--indent: ${indent}ch` : undefined,
  );
}

function splitIntoLines(pre: Element, code: Element) {
  const [only] = code.children;
  if (code.children.length !== 1 || only.type !== "text") return;
  // Each line keeps its own line break, so the text of the block, what is copied from it
  // and every place measured in it stay the same to the character.
  const lines = (only.value.match(/[^\n]*\n|[^\n]+$/g) ?? []).map(readLine);
  if (isDrawing(lines)) {
    pre.properties.className = ["code-drawing"];
    code.children = lines.map((line) => span("code-line", [text(line.value)]));
  } else {
    code.children = lines.map(lineElement);
  }
}

/**
 * The lines of a code block, each an element of its own. A line longer than the column then
 * goes on below itself, set in from where it began (`.code-line` in globals.css), and no
 * code block needs a scrollbar to be read to its end. What a gap sets apart in the line, a
 * note or a column, goes below in one piece (`.code-cell`).
 */
export function rehypeCodeLines() {
  const visit = (nodes: (RootContent | ElementContent)[]) => {
    for (const node of nodes) {
      if (node.type !== "element") continue;
      const [code] = node.children;
      if (isElement(node, "pre") && isElement(code, "code")) splitIntoLines(node, code);
      else visit(node.children);
    }
  };
  return (tree: Root) => visit(tree.children);
}
