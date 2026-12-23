import "server-only";
import { cookies, headers } from "next/headers";
import type * as z from "zod/mini";
import { clientIp } from "@/app/helpers/global/clientIp";
import { callLaravel, type LaravelAnswer } from "@/app/lib/global/laravelApi";
import { SESSION_COOKIE } from "@/app/lib/global/sessionCookie";

/*
  One read of the admin API as the signed-in admin, never cached. It reads the
  request, so it belongs inside <Suspense>.
*/
export async function readAdminApi<T>(
  path: `/api/admin/${string}`,
  schema: z.ZodMiniType<T>,
): Promise<LaravelAnswer<T>> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  return callLaravel({ method: "GET", path, token, clientIp: clientIp(await headers()) }, schema);
}
