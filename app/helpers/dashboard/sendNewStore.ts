import { sendProblemOf, type SendProblem } from "@/app/helpers/dashboard/sendProblem";
import {
  askOwnStore,
  askStoreSlug,
  openStore,
  uploadStoreLogo,
  type NewStoreTexts,
} from "@/app/helpers/dashboard/storeRequests";
import type { Locale } from "@/app/lib/global/locales";
import type { Messages } from "@/app/lib/global/translations";

/*
  Opening a store: the store first, then its logo. The answer to the first can
  get lost after Laravel made the store, so before any error is shown the
  person's own store is looked up, and pressing send again is safe.
*/

export type NewStore = NewStoreTexts & { logo: File | null };

/** The shared demo account that asked, and so which explanation it reads. */
export type DemoVisitor = keyof Messages["createStore"]["demo"];

export type NewStoreOutcome =
  /** The store waits for review. A logo that didn't arrive can be added later. */
  | { kind: "sent"; logoFailed: boolean }
  /** The store the person has now is not the one that was sent. */
  | { kind: "haveStore" }
  | { kind: "slugTaken"; slug: string; suggestion: string | null }
  /** A shared demo account can't open a store. */
  | { kind: "demo"; who: DemoVisitor }
  | { kind: "problem"; problem: SendProblem };

const FAILED: SendProblem = { kind: "failed" };

async function addLogo(storeId: number, logo: File | null, locale: Locale): Promise<NewStoreOutcome> {
  if (!logo) return { kind: "sent", logoFailed: false };
  const answer = await uploadStoreLogo(storeId, logo, locale);
  if (answer.kind === "refused" && answer.code === "STORE_CHANGED") return { kind: "haveStore" };
  return { kind: "sent", logoFailed: answer.kind !== "ok" };
}

/** `problem` is what to say when it turns out that no store was made. */
async function checkWhetherOpened(
  { slug, logo }: NewStore,
  problem: SendProblem,
  locale: Locale,
): Promise<NewStoreOutcome> {
  const own = await askOwnStore(locale);
  if (own.kind === "noAnswer") return { kind: "problem", problem: { kind: "offline" } };
  if (!own.store) return { kind: "problem", problem };
  return own.store.slug === slug ? addLogo(own.store.id, logo, locale) : { kind: "haveStore" };
}

async function takenAddress(slug: string, locale: Locale): Promise<NewStoreOutcome> {
  const check = await askStoreSlug(slug, locale);
  // Free after all: the refusal was about something else in the address.
  if (check?.available) return { kind: "problem", problem: FAILED };
  return { kind: "slugTaken", slug, suggestion: check?.suggestion ?? null };
}

export async function sendNewStore(store: NewStore, locale: Locale): Promise<NewStoreOutcome> {
  const { name, slug, description, theme, logo } = store;
  const answer = await openStore({ name, slug, description, theme }, locale);
  if (answer.kind === "ok") return addLogo(answer.store.id, logo, locale);
  if (answer.kind === "failed") return checkWhetherOpened(store, sendProblemOf(answer.failure), locale);
  if (answer.code === "STORE_ALREADY_EXISTS") return checkWhetherOpened(store, FAILED, locale);
  if (answer.code === "DEMO_RESTRICTED") return { kind: "demo", who: "customer" };
  if (answer.code === "DEMO_READ_ONLY") return { kind: "demo", who: "admin" };
  if (answer.fields.includes("slug")) return takenAddress(slug, locale);
  return { kind: "problem", problem: FAILED };
}
