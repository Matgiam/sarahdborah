import { NextResponse, type NextRequest } from "next/server";

import { locales, defaultLocale, type Locale } from "@/lib/i18n";
import { updateAdminSession } from "@/lib/supabase/proxy";

/** Best-effort language pick from the browser's Accept-Language header. */
function detectLocale(request: NextRequest): Locale {
  const header = request.headers.get("accept-language");
  if (!header) return defaultLocale;

  const ranked = header
    .split(",")
    .map((part) => {
      const [tag, q] = part.trim().split(";q=");
      return { tag: tag.toLowerCase(), q: q ? Number(q) : 1 };
    })
    .sort((a, b) => b.q - a.q);

  for (const { tag } of ranked) {
    const base = tag.split("-")[0];
    if (base === "en") return "en";
    // French is the site's home language; Dutch-speaking Belgium reads it too.
    if (base === "fr" || base === "nl") return "fr";
  }

  return defaultLocale;
}

/**
 * Two jobs:
 *  - `/admin/*` keeps the Supabase session fresh and sends signed-out visitors
 *    to the login page. The real check happens again in the admin layout and in
 *    every Server Action.
 *  - Everything else is sent to its language prefix, e.g. /music -> /fr/music.
 */
export default async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    return updateAdminSession(request);
  }

  const hasLocale = locales.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  );
  if (hasLocale) return;

  const url = request.nextUrl.clone();
  url.pathname = `/${detectLocale(request)}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Everything except Next internals, static assets and files with an extension.
  matcher: ["/((?!_next|api|images|favicon.ico|.*\\.).*)"],
};
