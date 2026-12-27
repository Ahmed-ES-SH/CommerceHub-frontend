import { createAccountCart } from "@/app/lib/global/shopperCart/accountCart";
import { MAX_LINE_QUANTITY } from "@/app/lib/global/shopperCart/cartLines";
import {
  clearCartStorage,
  deleteMergeNotice,
  deleteOldCartKeys,
  GUEST_LINES_KEY,
  readMergeNotice,
  takeStorageChange,
} from "@/app/lib/global/shopperCart/cartStorage";
import { createGuestCart } from "@/app/lib/global/shopperCart/guestCart";
import type {
  AddOutcome,
  CartAudience,
  ChangeOutcome,
  LastAdd,
  OwnedCart,
  ShopperCartSnapshot,
} from "@/app/lib/global/shopperCart/shopperCartTypes";
import { getSessionSnapshot, subscribeSession } from "@/app/lib/global/sessionStore";

/*
  The shopper's cart, for the interface (built like sessionStore.ts, read
  through useShopperCart()). A guest's lines are in this browser, an
  account's cart is in Laravel, and this store shows the one that belongs to
  the current session.
*/

/** Tells the other tabs that the saved cart changed. */
const CHANNEL = "commercehub.cart";

const LOADING_CART: ShopperCartSnapshot = Object.freeze({
  status: "loading",
  owner: "guest",
  count: 0,
  stores: [],
  noLongerSold: [],
  saving: false,
  reading: false,
  askedAt: 0,
  mergeNotice: [],
  lastAdd: null,
});

let state = LOADING_CART;
/** Null until the first component needs the cart. */
let cart: OwnedCart | null = null;
/** Null for a guest, and while nobody knows who is signed in. */
let ownerId: number | null = null;
let lastAdd: LastAdd | null = null;
let channel: BroadcastChannel | null = null;
let bagWatchers = 0;
const listeners = new Set<() => void>();

const audience: CartAudience = {
  hasSubscribers: () => listeners.size > 0,
  showsBags: () => bagWatchers > 0,
};

function buildSnapshot(shown: OwnedCart): ShopperCartSnapshot {
  const view = shown.view();
  // Someone whose session isn't known yet may have a saved cart, so an empty
  // guest cart isn't called empty before that.
  const mayHaveSavedCart = getSessionSnapshot().status === "unknown" && view.count === 0;
  return {
    ...view,
    status: mayHaveSavedCart ? "loading" : view.status,
    owner: ownerId === null ? "guest" : "account",
    mergeNotice: ownerId === null ? [] : readMergeNotice(ownerId),
    lastAdd,
  };
}

function show() {
  if (!cart) return;
  state = buildSnapshot(cart);
  for (const listener of listeners) listener();
}

function openCart(userId: number | null): OwnedCart {
  ownerId = userId;
  if (userId === null) return createGuestCart(audience, show);
  return createAccountCart({
    userId,
    audience,
    onChange: show,
    announceChange: () => channel?.postMessage("changed"),
  });
}

function signedInId(): number | null {
  const session = getSessionSnapshot();
  return session.status === "signedIn" ? session.me.id : null;
}

/** Another person gets another cart; new details of the same one change nothing. */
function followSession() {
  const userId = signedInId();
  if (cart && userId !== ownerId) {
    cart.stop();
    cart = openCart(userId);
  }
  show();
}

function followStorage(event: StorageEvent) {
  if (!takeStorageChange(event.key)) return;
  if (event.key === null || event.key === GUEST_LINES_KEY) cart?.guestLinesChanged();
  show();
}

/** The listeners stay for the life of the page, as in sessionStore.ts. */
function start(): OwnedCart {
  if (cart) return cart;
  deleteOldCartKeys();
  channel = new BroadcastChannel(CHANNEL);
  channel.onmessage = () => cart?.reload();
  window.addEventListener("storage", followStorage);
  // The Back button can bring a whole page back that missed what other tabs did.
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) cart?.reload();
  });
  subscribeSession(followSession);
  const opened = openCart(signedInId());
  cart = opened;
  show();
  return opened;
}

export function subscribeShopperCart(listener: () => void): () => void {
  listeners.add(listener);
  if (!cart) start();
  else if (listeners.size === 1) cart.subscribersChanged();
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) cart?.subscribersChanged();
  };
}

export function getShopperCartSnapshot(): ShopperCartSnapshot {
  return state;
}

/** Pages are prepared without a shopper; the browser fills in the cart. */
export function getServerShopperCartSnapshot(): ShopperCartSnapshot {
  return LOADING_CART;
}

/** Says that bags are on screen, until the returned function is called: their prices and stock are asked again. */
export function watchCartBags(): () => void {
  bagWatchers += 1;
  if (bagWatchers === 1) cart?.bagWatchersChanged();
  return () => {
    bagWatchers -= 1;
    if (bagWatchers === 0) cart?.bagWatchersChanged();
  };
}

/** The id as Laravel has it, or null for one that can't be real, such as a sample's. */
function toVariantNumber(variantId: string): number | null {
  const id = Number(variantId);
  return Number.isSafeInteger(id) && id > 0 ? id : null;
}

/** Adds to the quantity that is already in the cart. */
export async function addToCart(variantId: string, quantity: number): Promise<AddOutcome> {
  const id = toVariantNumber(variantId);
  if (id === null || quantity < 1) return { kind: "failed" };
  const outcome = await start().add(id, Math.min(quantity, MAX_LINE_QUANTITY));
  if (outcome.kind === "added" || outcome.kind === "limited") {
    lastAdd = { variantId, seq: (lastAdd?.seq ?? 0) + 1 };
    show();
  }
  return outcome;
}

/** Sets the quantity of a line; 0 removes it. */
export async function setCartQuantity(variantId: string, quantity: number): Promise<ChangeOutcome> {
  const id = toVariantNumber(variantId);
  if (id === null) return { kind: "failed" };
  return start().setQuantity(id, Math.min(Math.max(quantity, 0), MAX_LINE_QUANTITY));
}

export function removeFromCart(variantId: string): Promise<ChangeOutcome> {
  return setCartQuantity(variantId, 0);
}

/** For the "try again" button. */
export function reloadCart() {
  start().reload();
}

export function dismissMergeNotice() {
  deleteMergeNotice();
  show();
}

/** Empties this browser after signing out. Laravel is not told: the saved cart stays. */
export function clearCartForSignOut() {
  cart?.stop();
  clearCartStorage();
  // The dashboards show no cart. Starting one here would ask for the cart of a session that is over.
  if (!cart) return;
  cart = openCart(null);
  show();
}
