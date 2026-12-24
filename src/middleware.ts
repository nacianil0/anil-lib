import { NextResponse, type NextRequest } from "next/server";
import { isPublicPath, publicLaunchEnabled } from "@/lib/auth/access";
import {
  AUTH_COOKIE_NAME,
  getGateConfig,
  isGateIntended,
  safeNextPath,
  verifySignedSession,
} from "@/lib/auth/password-gate";

const PUBLIC_FILE = /\.(?:avif|gif|ico|jpg|jpeg|png|svg|webp|woff2?)$/i;

/**
 * Once launched (`PUBLIC_LAUNCH=1`), public pages (the AI series, the home page,
 * sign-up and the policy page) pass without a session; the page itself decides what an
 * anonymous visitor sees. Before that only the sign-in page does. Every other path —
 * the other series, management, the reader APIs — always needs a session.
 */
function passesWithoutSession(pathname: string): boolean {
  return (
    isPublicPath(pathname, publicLaunchEnabled()) ||
    pathname.startsWith("/_next/") ||
    PUBLIC_FILE.test(pathname)
  );
}

/**
 * A page leads to the sign-in screen and back. A request from the page's own code gets an
 * answer it can read instead: it would take the sign-in page for a broken connection.
 */
function refuse(request: NextRequest, next: string) {
  if (request.nextUrl.pathname.startsWith("/api/")) {
    return NextResponse.json(
      { error: "unauthorized" },
      { status: 401, headers: { "Cache-Control": "no-store" } },
    );
  }
  const url = request.nextUrl.clone();
  url.pathname = "/login";
  url.searchParams.set("next", safeNextPath(next));
  return NextResponse.redirect(url);
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (passesWithoutSession(pathname)) return NextResponse.next();

  const config = getGateConfig();

  if (!config) {
    if (isGateIntended() || process.env.NODE_ENV === "production") {
      return refuse(request, pathname);
    }
    return NextResponse.next();
  }

  const cookieValue = request.cookies.get(AUTH_COOKIE_NAME)?.value;
  if (await verifySignedSession(cookieValue, config.cookieSecret)) {
    return NextResponse.next();
  }

  return refuse(request, `${pathname}${request.nextUrl.search}`);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image).*)"],
};
