import "server-only";

/*
  The visitor's address for Laravel's rate limits, or null when nobody
  guarantees it. Vercel writes x-vercel-forwarded-for itself on every request,
  so a visitor cannot choose its value. On any other host the same header
  would be the visitor's own words, so it counts only where Vercel's VERCEL
  variable is set. Another host needs its own rule here.
*/
export function clientIp(headers: Pick<Headers, "get">): string | null {
  if (process.env.VERCEL !== "1") return null;
  const forwarded = headers.get("x-vercel-forwarded-for");
  return forwarded?.split(",")[0].trim() || null;
}
