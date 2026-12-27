import type { Cart } from "@/app/lib/global/cartTypes";
import {
  addToLines,
  unitsIn,
  withLineQuantity,
  type GuestLines,
} from "@/app/lib/global/shopperCart/cartLines";
import { overlayCart } from "@/app/lib/global/shopperCart/cartOverlay";
import { previewGuestCart, retryDelay } from "@/app/lib/global/shopperCart/cartRequests";
import { readGuestLines, writeGuestLines } from "@/app/lib/global/shopperCart/cartStorage";
import type { CartAudience, CartView, OwnedCart } from "@/app/lib/global/shopperCart/shopperCartTypes";

/** Quick changes become one preview: Laravel allows 60 a minute. */
const PREVIEW_DELAY_MS = 300;

/**
 * The cart of a visitor without an account, or of one we don't know yet: the
 * lines are in this browser, and Laravel prices them while bags are on screen.
 */
export function createGuestCart(audience: CartAudience, onChange: () => void): OwnedCart {
  let lines = readGuestLines();
  /** The last answer about these lines, maybe with older quantities. */
  let preview: Cart | null = null;
  let previewFailed = false;
  let failures = 0;
  let blockedUntil = 0;
  let lastRequest = 0;
  let stopped = false;
  let timer: ReturnType<typeof setTimeout> | undefined;

  async function loadPreview() {
    const request = ++lastRequest;
    const answer = await previewGuestCart(lines);
    if (stopped || request !== lastRequest) return;
    if (answer.kind === "cart") {
      preview = answer.cart;
      failures = 0;
    }
    previewFailed = answer.kind !== "cart";
    if (answer.kind === "failed") {
      const delay = retryDelay(failures, answer.failure);
      failures += 1;
      if (answer.failure.kind === "tooMany") blockedUntil = Date.now() + delay;
      schedulePreview(delay);
    }
    onChange();
  }

  function schedulePreview(delay: number) {
    clearTimeout(timer);
    if (stopped || lines.length === 0 || !audience.showsBags()) return;
    timer = setTimeout(() => void loadPreview(), Math.max(delay, blockedUntil - Date.now()));
  }

  function showLines(next: GuestLines) {
    lines = next;
    if (lines.length === 0) {
      preview = null;
      previewFailed = false;
      // An answer on its way is about lines that are gone.
      lastRequest += 1;
    }
    schedulePreview(PREVIEW_DELAY_MS);
    onChange();
  }

  function view(): CartView {
    const count = unitsIn(lines);
    // A guest's lines are in this browser: nothing of theirs is saved or read back.
    const atRest = { saving: false, reading: false, askedAt: 0 };
    if (count === 0) return { status: "ready", stores: [], count, noLongerSold: [], ...atRest };
    const quantities = new Map(lines.map((line) => [String(line.variant_id), line.quantity]));
    const { stores, noLongerSold } = preview
      ? overlayCart(preview, (variantId) => quantities.get(variantId) ?? 0)
      : { stores: [], noLongerSold: [] };
    // A preview about none of these lines is as good as no preview.
    const hasBags = stores.length > 0 || noLongerSold.length > 0;
    const withoutBags = previewFailed ? "failed" : "loading";
    const status = hasBags ? "ready" : withoutBags;
    return { status, stores, count, noLongerSold, ...atRest };
  }

  // Bags may already be on screen: they mounted first, or the last person's session just ended.
  schedulePreview(0);

  return {
    view,
    // Both read storage again: another tab may have written since.
    async add(variantId, quantity) {
      const added = addToLines(readGuestLines(), variantId, quantity);
      writeGuestLines(added.lines);
      showLines(added.lines);
      return added.outcome;
    },
    async setQuantity(variantId, quantity) {
      const next = withLineQuantity(readGuestLines(), variantId, quantity);
      writeGuestLines(next);
      showLines(next);
      return { kind: "saved" };
    },
    reload() {
      previewFailed = false;
      lines = readGuestLines();
      schedulePreview(0);
      onChange();
    },
    guestLinesChanged: () => showLines(readGuestLines()),
    subscribersChanged: () => schedulePreview(0),
    bagWatchersChanged: () => schedulePreview(0),
    stop() {
      stopped = true;
      clearTimeout(timer);
    },
  };
}
