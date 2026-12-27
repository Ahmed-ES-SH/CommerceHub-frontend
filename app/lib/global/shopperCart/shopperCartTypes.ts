import type { CartAdjustment, CartStore } from "@/app/lib/global/cartTypes";

/** What happened to an "Add to cart", for the message the page shows. */
export type AddOutcome =
  | { kind: "added" }
  /** The cart holds `quantity` of it now, less than was asked for. */
  | { kind: "limited"; quantity: number }
  | { kind: "soldOut" }
  | { kind: "storeClosed" }
  /** A guest cart holds 50 different items at most. */
  | { kind: "cartFull" }
  | { kind: "failed" };

/** What happened to a new quantity or a removal. */
export type ChangeOutcome =
  | { kind: "saved" }
  | { kind: "limited"; quantity: number }
  | { kind: "notSold" }
  | { kind: "soldOut" }
  | { kind: "storeClosed" }
  | { kind: "failed" };

export type ShopperCartStore = CartStore & {
  /** The subtotal is still the one from before the shopper's last change. */
  updating: boolean;
};

/** The cart as one owner has it: a guest's in this browser, or the saved one of an account. */
export type CartView = {
  /**
   * loading: also while a guest cart is merged into the account.
   * failed: there is nothing to show; the page offers to try again.
   */
  status: "loading" | "ready" | "failed";
  stores: ShopperCartStore[];
  /** Units in the cart. Known for a guest before the stores are. */
  count: number;
  /** Lines the cart still holds although nobody can buy them any more. They are in no store. */
  noLongerSold: CartAdjustment[];
  /** A change of this tab still waits for Laravel's answer, so the saved cart may differ from this one. */
  saving: boolean;
  /** The saved cart is being asked for, so it may turn out to differ from this one. */
  reading: boolean;
  /**
   * When these stores were asked for (Date.now()): what changed in the saved
   * cart before that is in them. 0 for a guest, and before the first answer.
   */
  askedAt: number;
};

/** The latest add in this tab. `seq` grows with each one, so an animation can start again. */
export type LastAdd = { variantId: string; seq: number };

export type ShopperCartSnapshot = CartView & {
  owner: "guest" | "account";
  /** What the merge after sign-in changed, until the shopper dismisses it. Empty: no notice. */
  mergeNotice: CartAdjustment[];
  lastAdd: LastAdd | null;
};

/** Which parts of the page need the cart. */
export type CartAudience = {
  /** A component needs the cart, maybe only its count. Nothing is asked in the background without one. */
  hasSubscribers: () => boolean;
  /** Bags are on screen, so prices and stock have to be fresh. */
  showsBags: () => boolean;
};

/** What the store needs from a guest's cart and from an account's cart. */
export type OwnedCart = {
  view: () => CartView;
  add: (variantId: number, quantity: number) => Promise<AddOutcome>;
  /** 0 removes the line. */
  setQuantity: (variantId: number, quantity: number) => Promise<ChangeOutcome>;
  /** Asks for the cart again. */
  reload: () => void;
  /** Another tab wrote the guest lines. */
  guestLinesChanged: () => void;
  /** The first component that needs the cart appeared, or the last one went. */
  subscribersChanged: () => void;
  /** The first bags came on screen, or the last ones went. */
  bagWatchersChanged: () => void;
  /** Someone else owns the cart from now on: later answers are ignored. */
  stop: () => void;
};
