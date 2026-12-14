import { formatMoney } from "@/app/helpers/global/formatMoney";
import { findProduct, storeBySlug, storeRef } from "@/app/helpers/website/catalogIndex";
import { scenarioClosesStore, scenarioStock, seedCartFor } from "@/app/helpers/website/cartScenarios";
import { isStoreOpen } from "@/app/helpers/website/isStoreOpen";
import type { CartAdjustment, CartLine, CartState } from "@/app/lib/global/cartStore";
import { FREE_SHIPPING_MIN_CENTS } from "@/app/lib/global/shipping";
import { calculateOrderTotals, type OrderTotalsCents } from "@/app/helpers/website/orderTotals";
import { mockCatalogStores } from "@/app/lib/global/mockData";
import type {
  ImageResource,
  StoreCard,
  StoreRef as StoreRefData,
} from "@/app/lib/global/catalogTypes";
import type { Locale } from "@/app/lib/global/locales";
import type { ProductIconName } from "@/app/lib/global/productIcons";

// SWAP POINT: replace this mock catalog lookup with the cart and availability API response.

export type ResolvedCartLine = CartLine & {
  productName: string;
  variantTitle: string;
  image: ImageResource | null;
  icon: ProductIconName;
  unitPrice: string;
  compareAtPrice: string | null;
  lineTotal: string | null;
  available: number;
  purchasable: boolean;
  adjustment?: CartAdjustment;
  unitPriceCents: number;
};

export type ResolvedCartStore = {
  storeSlug: string;
  store: StoreRefData;
  lines: ResolvedCartLine[];
  itemCount: number;
  subtotal: string;
  freeShippingProgress: number;
  remainingForFreeShipping: string;
  canSell: boolean;
  hasUnavailableItem: boolean;
  totals: OrderTotalsCents;
};

export type ResolvedCart = {
  stores: ResolvedCartStore[];
  adjustments: (CartAdjustment & { productName: string })[];
  seedState: CartState | null;
  recommendations: ResolvedCartRecommendation[];
};

export type ResolvedCartRecommendation = Pick<StoreCard, "slug" | "name" | "theme" | "logo"> & {
  description: string;
  product_count: number;
};

export type CartLineDetails = {
  productName: string;
  variantTitle: string;
  icon: ProductIconName;
  unitPriceCents: number;
  available: number;
};

export function resolveCartStore(storeSlug: string): StoreRefData | null {
  const store = storeBySlug.get(storeSlug);
  return store ? storeRef(store) : null;
}

function findCartVariant(storeSlug: string, productSlug: string, variantId: string) {
  const product = findProduct(storeSlug, productSlug);
  const variant = product?.variants.find((candidate) => candidate.id === variantId);
  return product && variant ? { product, variant } : null;
}

export function resolveCartLine(
  storeSlug: string,
  productSlug: string,
  variantId: string,
): CartLineDetails | null {
  const match = findCartVariant(storeSlug, productSlug, variantId);
  if (!match) return null;
  return {
    productName: match.product.name,
    variantTitle: match.variant.title,
    icon: match.product.icon,
    unitPriceCents: match.variant.price_cents,
    available: match.variant.available,
  };
}

/** The bag a scenario starts from; an empty bag falls back to the shopper's own. */
function initialCart(state: CartState, scenario: string) {
  const seedState = seedCartFor(scenario);
  const shouldSeed = seedState !== null && Object.keys(state).length === 0;
  const resolvedState = scenario === "empty" ? {} : shouldSeed ? seedState : state;
  return { state: resolvedState, seedState };
}

function resolveLine(
  storeSlug: string,
  line: CartLine,
  scenario: string,
  locale: Locale,
): ResolvedCartLine | null {
  const match = findCartVariant(storeSlug, line.productSlug, line.variantId);
  if (!match) return null;
  const { product, variant } = match;
  const stock = scenarioStock(line, variant, scenario);
  const quantity = stock.purchasable ? Math.min(line.qty, stock.available) : line.qty;
  const adjustment = quantity < line.qty
    ? { type: "quantity_reduced" as const, productSlug: line.productSlug, from: line.qty, to: quantity }
    : undefined;
  return {
    ...line,
    qty: quantity,
    productName: product.name,
    variantTitle: variant.title,
    image: product.images[0] ?? null,
    icon: product.icon,
    unitPrice: formatMoney(variant.price_cents, locale),
    compareAtPrice: variant.compare_at_price_cents
      ? formatMoney(variant.compare_at_price_cents, locale)
      : null,
    lineTotal: stock.purchasable ? formatMoney(variant.price_cents * quantity, locale) : null,
    available: stock.available,
    purchasable: stock.purchasable,
    adjustment,
    unitPriceCents: variant.price_cents,
  };
}

function subtotalCents(lines: ResolvedCartLine[]) {
  return lines.reduce((subtotal, line) =>
    subtotal + (line.purchasable ? line.qty * line.unitPriceCents : 0), 0);
}

function resolveStore(
  storeSlug: string,
  lines: readonly CartLine[],
  scenario: string,
  locale: Locale,
): ResolvedCartStore | null {
  const store = resolveCartStore(storeSlug);
  if (!store) return null;
  const resolvedLines = lines.flatMap((line) => {
    const resolved = resolveLine(storeSlug, line, scenario, locale);
    return resolved ? [resolved] : [];
  });
  const cents = subtotalCents(resolvedLines);
  const totals = calculateOrderTotals(cents);
  return {
    storeSlug,
    store,
    lines: resolvedLines,
    itemCount: resolvedLines.reduce((count, line) => count + line.qty, 0),
    subtotal: formatMoney(cents, locale),
    totals,
    freeShippingProgress: Math.min(100, cents / FREE_SHIPPING_MIN_CENTS * 100),
    remainingForFreeShipping: formatMoney(Math.max(0, FREE_SHIPPING_MIN_CENTS - cents), locale),
    canSell: isStoreOpen(storeSlug) && !scenarioClosesStore(storeSlug, scenario),
    hasUnavailableItem: resolvedLines.some(({ purchasable }) => !purchasable),
  };
}

function mergedAdjustments(): ResolvedCart["adjustments"] {
  const adjustments = [
    { type: "quantity_reduced" as const, productSlug: "speckled-stoneware-mug", from: 3, to: 2 },
    { type: "removed_unavailable" as const, productSlug: "bud-vase", from: 1, to: 0 },
  ];
  return adjustments.flatMap((adjustment) => {
    const product = findProduct("copper-kettle", adjustment.productSlug);
    return product ? [{ ...adjustment, productName: product.name }] : [];
  });
}

export function resolveCart(state: CartState, scenario: string, locale: Locale): ResolvedCart {
  const initial = initialCart(state, scenario);
  const stores = Object.entries(initial.state).flatMap(([storeSlug, lines]) => {
    const resolved = resolveStore(storeSlug, lines, scenario, locale);
    return resolved ? [resolved] : [];
  });
  return {
    stores,
    adjustments: scenario === "merged" ? mergedAdjustments() : [],
    seedState: initial.seedState,
    recommendations: scenario === "empty" ? [] : recommendedStores(initial.state),
  };
}

function recommendedStores(state: CartState): ResolvedCartRecommendation[] {
  const bagStoreSlugs = new Set(Object.keys(state));
  return mockCatalogStores
    .filter((store) => !bagStoreSlugs.has(store.slug))
    .slice(0, 3)
    .map(({ slug, name, theme, description, product_count, logo }) => ({
      slug,
      name,
      theme,
      description,
      product_count,
      logo,
    }));
}
