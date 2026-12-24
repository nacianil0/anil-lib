import type { Metadata } from "next";
import { NotFoundScreen } from "@/components/site/not-found-screen";
import { UI } from "@/lib/content/labels";

export const metadata: Metadata = { title: UI.notFoundTitle };

/**
 * Every unknown address ends here: a chapter that does not exist, a page that never
 * did. The page renders without knowing who is looking, so it offers only what
 * everyone may open — the front page and the public series — never a page behind an
 * account, which would send a visitor from one dead end to a sign-in wall.
 */
export default function NotFound() {
  return <NotFoundScreen />;
}
