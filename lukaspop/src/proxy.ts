import { NextResponse, type NextRequest } from "next/server";
import { routePairs, type Locale } from "@/lib/routes";

/**
 * Keeps the language the visitor picked in the menu (cookie "lang") and serves the 404 page in the
 * right language. Without the cookie nothing is redirected, so search engines see both versions.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const chosen = request.cookies.get("lang")?.value;
  const lang: Locale | undefined = chosen === "cs" || chosen === "en" ? chosen : undefined;

  const pair = routePairs.find((p) => p.en === pathname || p.cs === pathname);
  if (!pair) {
    const czech = lang ? lang === "cs" : /^\/cs(\/|$)/.test(pathname);
    return NextResponse.rewrite(new URL(czech ? "/cs/missing" : "/missing", request.url), {
      status: 404,
    });
  }

  if (!lang || pair[lang] === pathname) return;
  const response = NextResponse.redirect(new URL(pair[lang], request.url));
  response.headers.set("Cache-Control", "no-store");
  return response;
}

export const config = { matcher: ["/((?!_next/|.*\\.).*)"] };
