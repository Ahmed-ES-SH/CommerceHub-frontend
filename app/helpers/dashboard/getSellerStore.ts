import "server-only";
import { cookies, headers } from "next/headers";
import type * as z from "zod/mini";
import { clientIp } from "@/app/helpers/global/clientIp";
import {
  apiStoreHistoryAnswerSchema,
  apiVendorStoreAnswerSchema,
  type ApiStoreHistoryEntry,
  type ApiVendorStore,
} from "@/app/lib/dashboard/vendorStoreSchemas";
import { callLaravel } from "@/app/lib/global/laravelApi";
import type { Locale } from "@/app/lib/global/locales";
import { SESSION_COOKIE } from "@/app/lib/global/sessionCookie";

/*
  The store of the signed-in person, read on the server. These read the
  request, so they belong inside <Suspense>.
*/

export type SellerStoreFailure =
  | { kind: "signedOut" }
  /** Laravel's 403: this person has no store, or not any more. */
  | { kind: "noStore" }
  /** Laravel gave no usable answer. It says nothing about the store. */
  | { kind: "unavailable" };

export type SellerStoreResult = { kind: "ok"; store: ApiVendorStore } | SellerStoreFailure;

export type SellerStoreHistoryResult =
  | { kind: "ok"; store: ApiVendorStore; history: ApiStoreHistoryEntry[] }
  | SellerStoreFailure;

async function readFromStore<T>(
  path: "/api/vendor/store" | "/api/vendor/store/history",
  schema: z.ZodMiniType<{ data: T }>,
  locale: Locale,
): Promise<{ kind: "ok"; data: T } | SellerStoreFailure> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return { kind: "signedOut" };

  const answer = await callLaravel(
    { method: "GET", path, token, locale, clientIp: clientIp(await headers()) },
    schema,
  );
  if (answer.kind === "ok") return { kind: "ok", data: answer.data.data };
  if (answer.kind === "refused" && answer.status === 401) return { kind: "signedOut" };
  if (answer.kind === "refused" && answer.status === 403) return { kind: "noStore" };
  return { kind: "unavailable" };
}

/** GET /vendor/store. */
export async function getSellerStore(locale: Locale): Promise<SellerStoreResult> {
  const answer = await readFromStore("/api/vendor/store", apiVendorStoreAnswerSchema, locale);
  return answer.kind === "ok" ? { kind: "ok", store: answer.data } : answer;
}

/** The store and how its status changed. If either can't be read, neither is given. */
export async function getSellerStoreWithHistory(locale: Locale): Promise<SellerStoreHistoryResult> {
  const [store, history] = await Promise.all([
    getSellerStore(locale),
    readFromStore("/api/vendor/store/history", apiStoreHistoryAnswerSchema, locale),
  ]);
  if (store.kind !== "ok") return store;
  if (history.kind !== "ok") return history;
  return { kind: "ok", store: store.store, history: history.data };
}
