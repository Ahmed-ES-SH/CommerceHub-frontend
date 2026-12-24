import "server-only";
import { cookies, headers } from "next/headers";
import type * as z from "zod/mini";
import { clientIp } from "@/app/helpers/global/clientIp";
import { callLaravel, type LaravelAnswer } from "@/app/lib/global/laravelApi";
import { SESSION_COOKIE } from "@/app/lib/global/sessionCookie";

/*
  Reads of the signed-in person's own data (the admin's, the seller's, the
  shopper's orders), never cached.
  They read the request, so they belong inside <Suspense>.
*/

type PrivatePath = `/api/admin/${string}` | `/api/vendor/${string}` | `/api/orders${string}`;

export async function readPrivateApi<T>(
  path: PrivatePath,
  schema: z.ZodMiniType<T>,
): Promise<LaravelAnswer<T>> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  return callLaravel({ method: "GET", path, token, clientIp: clientIp(await headers()) }, schema);
}

/**
 * The page of a list that `query` names, or the last one when it names a page
 * past the end. Null when the list can't be read.
 */
export async function readPrivatePage<T extends { meta: { current_page: number; last_page: number } }>(
  path: PrivatePath,
  query: URLSearchParams,
  schema: z.ZodMiniType<T>,
): Promise<T | null> {
  const answer = await readPrivateApi(`${path}?${query}`, schema);
  if (answer.kind !== "ok") return null;
  const { current_page: page, last_page: lastPage } = answer.data.meta;
  if (page <= lastPage) return answer.data;

  query.set("page", String(lastPage));
  const last = await readPrivateApi(`${path}?${query}`, schema);
  return last.kind === "ok" ? last.data : null;
}
