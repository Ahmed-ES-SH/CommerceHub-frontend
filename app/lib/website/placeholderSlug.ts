/**
 * Placeholder param returned by generateStaticParams when the API returns no
 * slugs. Cache Components requires at least one param, and the API may be
 * unreachable at build time; getStore and getProduct return null for it so
 * the page answers notFound().
 */
export const PLACEHOLDER_SLUG = "__placeholder__";
