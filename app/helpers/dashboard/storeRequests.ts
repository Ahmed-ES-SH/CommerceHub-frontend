import type { StoreTextChanges } from "@/app/helpers/dashboard/savedStore";
import { sendToBff, type BffAnswer, type BffRequest } from "@/app/helpers/global/sendToBff";
import {
  apiSlugCheckAnswerSchema,
  apiVendorStoreAnswerSchema,
  type ApiSlugCheck,
  type ApiVendorStore,
  type ThemeChoice,
} from "@/app/lib/dashboard/vendorStoreSchemas";
import type { Locale } from "@/app/lib/global/locales";
import { sessionAnswerSchema, type SessionStore } from "@/app/lib/global/me";

/*
  The requests Create store and Store settings make to /bff. None of them
  throws: a request that got no usable answer says why, and the flows decide
  what to do. A change names the store its page shows (`storeId`), and is
  refused with STORE_CHANGED when that is no longer the seller's store.
*/

const REQUEST_TIMEOUT_MS = 15_000;
/** The logo route may run for 30 seconds (its maxDuration). */
const UPLOAD_TIMEOUT_MS = 35_000;

export type StoreAnswer =
  | { kind: "ok"; store: ApiVendorStore }
  | Exclude<BffAnswer, { kind: "ok" }>;

export type NewStoreTexts = { name: string; slug: string; description: string; theme: ThemeChoice };

const UNUSABLE = { kind: "failed", failure: { kind: "unexpected" } } as const;

async function storeAnswer(request: BffRequest): Promise<StoreAnswer> {
  const answer = await sendToBff({ timeoutMs: REQUEST_TIMEOUT_MS, ...request });
  if (answer.kind !== "ok") return answer;
  const parsed = apiVendorStoreAnswerSchema.safeParse(answer.body);
  return parsed.success ? { kind: "ok", store: parsed.data.data } : UNUSABLE;
}

export function openStore(store: NewStoreTexts, locale: Locale): Promise<StoreAnswer> {
  return storeAnswer({ path: "/bff/stores", body: store, locale });
}

export function updateStore(
  storeId: number,
  changes: StoreTextChanges,
  locale: Locale,
): Promise<StoreAnswer> {
  const body = { ...changes, store_id: storeId };
  return storeAnswer({ method: "PATCH", path: "/bff/vendor/store", body, locale });
}

export function uploadStoreLogo(storeId: number, logo: File, locale: Locale): Promise<StoreAnswer> {
  const form = new FormData();
  form.set("logo", logo);
  form.set("store_id", String(storeId));
  return storeAnswer({ path: "/bff/vendor/store/logo", form, locale, timeoutMs: UPLOAD_TIMEOUT_MS });
}

export function removeStoreLogo(storeId: number, locale: Locale): Promise<StoreAnswer> {
  const body = { store_id: storeId };
  return storeAnswer({ method: "DELETE", path: "/bff/vendor/store/logo", body, locale });
}

/** Uploads the picked logo, or removes the saved one. Null when the form asks for neither. */
export function saveStoreLogo(
  change: { logo: File | null; removeLogo: boolean },
  saved: { id: number; logoUrl: string | null },
  locale: Locale,
): Promise<StoreAnswer> | null {
  if (change.logo) return uploadStoreLogo(saved.id, change.logo, locale);
  return change.removeLogo && saved.logoUrl ? removeStoreLogo(saved.id, locale) : null;
}

/** The address goes along, so a page left open for an older store can't delete a newer one. */
export function removeStore(slug: string, locale: Locale): Promise<BffAnswer> {
  const request = { method: "DELETE", path: "/bff/vendor/store", body: { slug } } as const;
  return sendToBff({ ...request, locale, timeoutMs: REQUEST_TIMEOUT_MS });
}

export function resubmitStore(storeId: number, locale: Locale): Promise<StoreAnswer> {
  return storeAnswer({ path: "/bff/vendor/store/resubmit", body: { store_id: storeId }, locale });
}

/** Whether the address is free, or null when nobody could say. */
export async function askStoreSlug(slug: string, locale: Locale): Promise<ApiSlugCheck | null> {
  const answer = await sendToBff({
    method: "GET",
    path: `/bff/store-slugs/${encodeURIComponent(slug)}`,
    locale,
    timeoutMs: REQUEST_TIMEOUT_MS,
  });
  if (answer.kind !== "ok") return null;
  const parsed = apiSlugCheckAnswerSchema.safeParse(answer.body);
  return parsed.success ? parsed.data.data : null;
}

/** The store of the signed-in person, as Laravel has it now. */
export async function askOwnStore(
  locale: Locale,
): Promise<{ kind: "ok"; store: SessionStore | null } | { kind: "noAnswer" }> {
  const answer = await sendToBff({ method: "GET", path: "/bff/me", locale, timeoutMs: REQUEST_TIMEOUT_MS });
  if (answer.kind !== "ok") return { kind: "noAnswer" };
  const parsed = sessionAnswerSchema.safeParse(answer.body);
  // Nobody signed in says nothing about the store; SessionWatch takes over.
  if (!parsed.success || !parsed.data.data) return { kind: "noAnswer" };
  return { kind: "ok", store: parsed.data.data.store };
}
