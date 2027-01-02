import { apiStoreUnavailableSchema } from "@/app/lib/website/catalogSchemas";
import type { LaravelError } from "@/app/lib/global/laravelApi";
import type { UnavailableStore } from "@/app/lib/global/catalogTypes";

/*
  How a catalogue refusal reaches the page: a 404 STORE_UNAVAILABLE carries
  the store's public name and becomes the "store unavailable" answer, a
  plain 404 is "not found", and anything else is a failed read.
*/
export type CatalogRefusal =
  | { kind: "store-unavailable"; value: UnavailableStore }
  | { kind: "not-found" }
  | { kind: "failure" };

export function classifyRefusal(status: number, error: LaravelError): CatalogRefusal {
  if (status === 404 && error.code === "STORE_UNAVAILABLE") {
    const parsed = apiStoreUnavailableSchema.safeParse(error.details);
    if (!parsed.success) return { kind: "failure" };
    return { kind: "store-unavailable", value: { unavailable: true, store: parsed.data.store } };
  }
  if (status === 404) return { kind: "not-found" };
  return { kind: "failure" };
}

/*
  A read without a usable answer is thrown, not returned: a page that throws
  while it is refreshed keeps its last good version, and an empty answer would
  replace it. callLaravel has already logged the cause.
*/
export function catalogueUnread(): Error {
  return new Error("The catalogue could not be read");
}
