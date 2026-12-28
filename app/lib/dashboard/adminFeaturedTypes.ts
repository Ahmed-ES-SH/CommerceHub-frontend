import type { AdminStore, AdminStoreLook } from "@/app/lib/dashboard/adminTypes";
import type { VendorFeaturedStatus, VendorProductStatus } from "@/app/lib/dashboard/vendorTypes";
import type { ActionResult } from "@/app/lib/global/actionResult";
import type { ImageResource, Paginated } from "@/app/lib/global/catalogTypes";
import type { ProductIconName } from "@/app/lib/global/productIcons";

export type AdminFeaturedProduct = {
  id: string;
  name: string;
  description: string | null;
  /** Null without an active option, as on an archived product. */
  price_from_cents: number | null;
  /** Units on sale: on hand minus reserved, over the active options. */
  available: number;
  /** In the page's language. */
  category_name: string;
  /** True when the product has several prices; the page then says "from". */
  has_price_range: boolean;
  image: ImageResource | null;
  icon: ProductIconName;
  status: VendorProductStatus;
  store: Pick<AdminStore, "id" | "slug" | "name" | "status"> & AdminStoreLook;
  featured_status: VendorFeaturedStatus;
  featured_nominated_at: string | null;
  featured_at: string | null;
};

export type AdminFeaturedLists = {
  /** The oldest requests on sale, oldest first. The server sends no more than 20. */
  nominated: AdminFeaturedProduct[];
  /** Every featured product, newest first. */
  featured: AdminFeaturedProduct[];
  /** All requests on sale, those that `nominated` leaves out too. */
  nominated_total: number;
};

/** What GET /bff/admin/products answers: one page of the products on sale that match. */
export type AdminFeaturedSearchAnswer = Paginated<AdminFeaturedProduct>;

/** The API's own words for the four actions. */
export const adminFeaturedDecisions = ["approve", "reject", "feature", "unfeature"] as const;

export type AdminFeaturedDecision = (typeof adminFeaturedDecisions)[number];

/** What POST /bff/admin/products/{productId}/featured answers. */
export type AdminFeaturedDecisionAnswer = {
  data: Pick<AdminFeaturedProduct, "id" | "featured_status">;
};

/** Where on the page a button stands; one product can have buttons in two places. */
export type AdminFeaturedPlace = "next" | "waiting" | "now" | "search";

export type AdminFeaturedPress = {
  product: AdminFeaturedProduct;
  decision: AdminFeaturedDecision;
  place: AdminFeaturedPlace;
};

/** Why a decision did not go through, as the page tells it apart. */
export type AdminFeaturedProblem =
  /** The product's status doesn't allow it any more. */
  | "ILLEGAL_TRANSITION"
  /** The seller deleted the product. */
  | "GONE"
  /** No usable answer, so the change may or may not have been saved. */
  | "NO_ANSWER"
  | "DEMO_READ_ONLY"
  /** It was turned away, so nothing was saved. */
  | "FAILED";

export type AdminFeaturedResult = ActionResult<AdminFeaturedDecisionAnswer["data"], AdminFeaturedProblem>;
