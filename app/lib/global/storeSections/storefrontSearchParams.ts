/**
 * The route's `searchParams` promise, the shape Next's PageProps supplies.
 * Only the product grid receives it, and only reads it inside a Suspense
 * boundary, so the rest of the page stays in the static shell.
 */
export type StorefrontSearchParams = Promise<Record<string, string | string[] | undefined>>;
