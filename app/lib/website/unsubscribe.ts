import type { StoreCard } from "@/app/lib/global/catalogTypes";

/** The four products on the unsubscribe shelf; fewer than four hide the shelf (build notes 21). */
export const UNSUBSCRIBE_SHELF_SIZE = 4;

/** The three values of an unsubscribe link, which the button sends back. */
export type UnsubscribeLinkValues = {
  store: string;
  email: string;
  signature: string;
};

/** What a valid link may show of its store. A closed one doesn't say why; a deleted one has no name. */
export type UnsubscribeStore =
  | { state: "open"; store: StoreCard }
  | { state: "closed"; name: string }
  | { state: "deleted" };

/** What the unsubscribe page knows about its link before the visitor presses anything. */
export type UnsubscribeLink =
  | { kind: "valid"; email: string; store: UnsubscribeStore; request: UnsubscribeLinkValues }
  | { kind: "wrongLink" }
  | { kind: "tooMany"; seconds: number }
  /** Nobody could check the link, which says nothing about it. */
  | { kind: "unchecked" };
