import "server-only";
import * as z from "zod/mini";
import { readPrivateApi } from "@/app/helpers/dashboard/readPrivateApi";
import type { AdminCategory } from "@/app/lib/dashboard/adminTypes";

const categoryFields = {
  id: z.number(),
  parent_id: z.nullable(z.number()),
  name: z.string(),
  name_ar: z.string(),
  slug: z.string(),
  is_active: z.boolean(),
  product_count: z.number(),
  has_products: z.boolean(),
};

const childSchema = z.object(categoryFields);
const mainSchema = z.object({ ...categoryFields, children: z.array(childSchema) });
const answerSchema = z.object({ data: z.array(mainSchema) });

type CategoryRecord = z.infer<typeof childSchema>;

function toAdminCategory(record: CategoryRecord, children: AdminCategory[]): AdminCategory {
  return {
    id: String(record.id),
    slug: record.slug,
    name: record.name,
    name_ar: record.name_ar,
    parent_id: record.parent_id === null ? null : String(record.parent_id),
    is_active: record.is_active,
    product_count: record.product_count,
    has_products: record.has_products,
    children,
  };
}

export async function getAdminCategories(): Promise<AdminCategory[]> {
  const answer = await readPrivateApi("/api/admin/categories", answerSchema);
  if (answer.kind !== "ok") throw new Error("The admin categories did not load.");
  return answer.data.data.map((main) =>
    toAdminCategory(
      main,
      main.children.map((child) => toAdminCategory(child, [])),
    ),
  );
}
