import * as z from "zod/mini";
import { paginationMetaSchema } from "@/app/lib/website/catalogSchemas";
import { productIconSchema, storeThemeSchema } from "@/app/lib/global/catalogTypeSchemas";
import type { Locale } from "@/app/lib/global/locales";
import type { Paginated, ProductCard } from "@/app/lib/global/catalogTypes";

const SEARCH_PATH = "/bff/search";

const imageSchema = z.object({
  id: z.string(),
  url: z.string(),
  alt_text: z.string(),
  width: z.number(),
  height: z.number(),
  sort_order: z.number(),
});

const productCardSchema = z.object({
  id: z.string(),
  slug: z.string(),
  name: z.string(),
  price_from_cents: z.number(),
  compare_at_from_cents: z.nullable(z.number()),
  image: z.nullable(imageSchema),
  icon: productIconSchema,
  store: z.object({
    slug: z.string(),
    name: z.string(),
    theme: storeThemeSchema,
    category: z.object({
      id: z.string(),
      slug: z.string(),
      name: z.string(),
      name_ar: z.optional(z.string()),
    }),
  }),
  default_variant_id: z.nullable(z.string()),
  has_options: z.boolean(),
});

const searchAnswerSchema = z.object({
  data: z.array(productCardSchema),
  meta: paginationMetaSchema,
});

/** GET /bff/search?q=: first page of product cards matching the query. */
export async function fetchSearch(
  query: string,
  locale: Locale,
  signal: AbortSignal,
): Promise<Paginated<ProductCard>> {
  const params = new URLSearchParams({ q: query });
  const response = await fetch(`${SEARCH_PATH}?${params.toString()}`, {
    cache: "no-store",
    headers: { "Accept-Language": locale },
    signal,
  });
  if (!response.ok) throw new Error(`Search answered ${response.status}`);
  const payload: unknown = await response.json();
  const parsed = searchAnswerSchema.safeParse(payload);
  if (!parsed.success) throw new Error("Search answer could not be read");
  return parsed.data;
}
