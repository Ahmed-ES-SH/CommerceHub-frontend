import "server-only";
import type { NextResponse } from "next/server";

/*
  The cookie that holds the Laravel token. Browser code cannot read it, and
  without a Domain attribute it stays on this site's own host.
*/

export const SESSION_COOKIE = "ch_session";

const cookieOptions = {
  httpOnly: true,
  sameSite: "lax",
  path: "/",
  secure: process.env.NODE_ENV === "production",
} as const;

/** Without `expires` the cookie ends with the browser session. */
export function setSessionCookie(response: NextResponse, token: string, expires?: Date) {
  response.cookies.set(SESSION_COOKIE, token, { ...cookieOptions, expires });
}

export function clearSessionCookie(response: NextResponse) {
  response.cookies.set(SESSION_COOKIE, "", { ...cookieOptions, maxAge: 0 });
}
