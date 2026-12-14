import { storeBySlug } from "@/app/helpers/website/catalogIndex";
import type { StoreCard } from "@/app/lib/global/catalogTypes";

/*
  The three values of an unsubscribe link (build notes 21). The email is
  personal, so this helper only reads the link: it never writes the address
  anywhere, and neither does the page.
*/

/** What a valid link may show of the store. A deleted store has no name to give. */
export type UnsubscribeStore =
  | { state: "active"; store: StoreCard }
  | { state: "suspended"; name: string }
  | { state: "deleted" };

export type UnsubscribeLinkValues = {
  store: string;
  email: string;
  signature: string;
};

export type UnsubscribeLink =
  | { valid: true; email: string; store: UnsubscribeStore; request: UnsubscribeLinkValues }
  | { valid: false };

/*
  One sample signature works in the demo, for a link such as
  /en/unsubscribe?store=copper-kettle&email=mona.hassan@example.com&signature=sample-signature

  SWAP POINT: replace this check with GET /api/newsletter/unsubscribe and
  keep its answer: an unknown or already unsubscribed address gets the same
  success page, and a wrong signature answers 403.
*/
const SAMPLE_SIGNATURE = "sample-signature";

/**
 * Reads the link the email carried. A link that is incomplete or carries the
 * wrong signature is answered with { valid: false }, which names no store and
 * no address, because the link cannot be trusted (build notes 21).
 */
export function verifyUnsubscribeLink(link: UnsubscribeLinkValues): UnsubscribeLink {
  if (!link.store || !link.email || !link.signature) return { valid: false };
  if (link.signature !== SAMPLE_SIGNATURE) return { valid: false };

  const request: UnsubscribeLinkValues = {
    store: link.store,
    email: link.email,
    signature: link.signature,
  };
  const store = storeBySlug.get(link.store);
  if (!store || store.status === "rejected" || store.status === "pending") {
    return { valid: true, email: link.email, store: { state: "deleted" }, request };
  }
  if (store.status === "suspended") {
    return { valid: true, email: link.email, store: { state: "suspended", name: store.name }, request };
  }
  return { valid: true, email: link.email, store: { state: "active", store }, request };
}
