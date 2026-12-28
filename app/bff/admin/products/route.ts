import { connection, type NextRequest } from "next/server";
import { toAdminFeaturedSearch } from "@/app/helpers/dashboard/adminFeaturedMappers";
import { fromVisitor } from "@/app/helpers/dashboard/answerWithStore";
import { bffFailure, bffJson, bffLocale, bffUnauthenticated } from "@/app/helpers/global/bffResponse";
import { apiAdminProductSearchSchema } from "@/app/lib/dashboard/adminFeaturedSchemas";
import { callLaravel } from "@/app/lib/global/laravelApi";
import { SESSION_COOKIE } from "@/app/lib/global/sessionCookie";

/** What Laravel reads; anything else in the address stays here. */
const PARAMETERS = ["q", "page"];

/** GET /bff/admin/products?q=&page=: the products on sale that match a name. */
export async function GET(request: NextRequest) {
  // Never prepared at build time: the answer belongs to one visitor.
  await connection();

  const token = request.cookies.get(SESSION_COOKIE)?.value;
  if (!token) return bffUnauthenticated();
  const query = new URLSearchParams();
  for (const name of PARAMETERS) {
    const value = request.nextUrl.searchParams.get(name);
    if (value !== null) query.set(name, value);
  }

  const answer = await callLaravel(
    fromVisitor(request, { method: "GET", path: `/api/admin/products?${query}`, token }),
    apiAdminProductSearchSchema,
  );
  if (answer.kind !== "ok") return bffFailure(answer);
  return bffJson(toAdminFeaturedSearch(answer.data, bffLocale(request)));
}
