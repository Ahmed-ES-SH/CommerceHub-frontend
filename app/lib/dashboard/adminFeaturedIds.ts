/* The elements of the featured products page that take the focus after a change. */
export const ADMIN_FEATURED_IDS = {
  searchOpen: "featured-search-open",
  nextTitle: "featured-next-title",
  waitingTitle: "featured-waiting-title",
  nowTitle: "featured-now-title",
  result: (productId: string) => `featured-result-${productId}`,
} as const;
