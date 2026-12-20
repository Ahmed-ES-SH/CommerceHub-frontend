import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, hasLocale, type Locale } from "@/app/lib/global/locales";
import { PAGE_PATH_HEADER } from "@/app/lib/global/pagePathHeader";

// Every page lives under app/[locale]. A path without a locale is sent to the
// visitor's preferred language: "/" becomes "/ar" or "/en".
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const firstSegment = pathname.split("/")[1] ?? "";
  if (hasLocale(firstSegment)) return withPagePath(request);

  const locale = preferredLocale(request);
  request.nextUrl.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

// Tells the page its own address, so a guard can send the visitor back to it
// after signing in. This is not access control: the pages check for themselves
// (app/helpers/global/currentUser.ts).
function withPagePath(request: NextRequest) {
  const headers = new Headers(request.headers);
  headers.set(PAGE_PATH_HEADER, request.nextUrl.pathname + request.nextUrl.search);
  return NextResponse.next({ request: { headers } });
}

// A saved choice (the "locale" cookie, set by a future language switcher)
// wins; otherwise the best Accept-Language match; otherwise the default.
function preferredLocale(request: NextRequest): Locale {
  const saved = request.cookies.get("locale")?.value;
  if (saved && hasLocale(saved)) return saved;

  const ranked = (request.headers.get("accept-language") ?? "")
    .split(",")
    .map((part) => {
      const [tag, q] = part.trim().split(";q=");
      return { lang: tag.split("-")[0].toLowerCase(), q: q ? Number(q) : 1 };
    })
    .filter(({ lang, q }) => lang && q > 0)
    .sort((a, b) => b.q - a.q);

  const match = ranked.find(({ lang }) => hasLocale(lang));
  return match ? (match.lang as Locale) : defaultLocale;
}

export const config = {
  // Skip Next internals, API routes, the /bff/ route handlers and files with an
  // extension (public/).
  matcher: ["/((?!_next|api|bff/|.*\\..*).*)"],
};
