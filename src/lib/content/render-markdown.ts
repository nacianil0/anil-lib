import type { ReactNode } from "react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { unified, type PluggableList } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeSlug from "rehype-slug";
import rehypeReact from "rehype-react";
import { mdxComponents } from "@/components/reader/markdown-components";
import { rehypeCodeLines } from "./rehype-code-lines";
import { rehypeInlineSvg } from "./rehype-inline-svg";
import { rehypeReferences } from "./rehype-references";
import { rehypeTableHeads } from "./rehype-table-heads";

/**
 * Markdown → React for a series chapter and for its teaching summary. The check that
 * replays old reading records against edited text (`tools/series/kayit-gecisi.cjs`) uses
 * it too, so what it measures is the markup the reader is served.
 *
 * `remark-rehype` runs without `allowDangerousHtml`: raw HTML in a file is dropped, not
 * injected. Diagrams are inlined from `assetsDir`; a text without one has none.
 */
export async function renderMarkdown(body: string, assetsDir?: string): Promise<ReactNode> {
  const diagrams: PluggableList = assetsDir ? [[rehypeInlineSvg, { assetsDir }]] : [];
  const processed = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype)
    .use(rehypeSlug)
    .use(rehypeReferences)
    .use(rehypeCodeLines)
    .use(rehypeTableHeads)
    .use(diagrams)
    .use(rehypeReact, { Fragment, jsx, jsxs, components: mdxComponents })
    .process(body);
  return processed.result as ReactNode;
}
