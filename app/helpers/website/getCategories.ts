import { cacheLife, cacheTag } from "next/cache";
import * as z from "zod/mini";
import { callLaravel } from "@/app/lib/global/laravelApi";
import { CATEGORIES_TAG } from "@/app/lib/global/cacheTags";
import type { CategoryTree } from "@/app/lib/global/catalogTypes";

const categoryFields = {
  id: z.number(),
  slug: z.string(),
  name: z.string(),
  name_ar: z.string(),
};

const childSchema = z.object(categoryFields);
const mainSchema = z.object({ ...categoryFields, children: z.array(childSchema) });
const categoriesSchema = z.object({ data: z.array(mainSchema) });

type MainCategoryRecord = z.infer<typeof mainSchema>;

/** Turns the API's integer ids into strings, like the rest of the catalog. */
function toCategoryTree(record: MainCategoryRecord): CategoryTree {
  return {
    id: String(record.id),
    slug: record.slug,
    name: record.name,
    name_ar: record.name_ar,
    children: record.children.map((child) => ({
      id: String(child.id),
      slug: child.slug,
      name: child.name,
      name_ar: child.name_ar,
    })),
  };
}

/** GET /categories: the platform category tree, or null when it couldn't be read. */
export async function getCategories(): Promise<CategoryTree[] | null> {
  "use cache";
  cacheTag(CATEGORIES_TAG);
  const answer = await callLaravel(
    { method: "GET", path: "/api/categories" },
    categoriesSchema,
  );
  if (answer.kind !== "ok") {
    // Asked again soon. Under 5 minutes of `expire`, the home page could not be prepared in advance.
    cacheLife({ stale: 300, revalidate: 10, expire: 300 });
    return null;
  }
  cacheLife("hours");
  return answer.data.data.map(toCategoryTree);
}

/** The top-level category a `?category=` value names, or null when it names none. */
export function findCategory(
  categories: CategoryTree[],
  slug: string | null | undefined,
): CategoryTree | null {
  return categories.find((category) => category.slug === slug) ?? null;
}
