import { notFound } from "next/navigation";
import FreshVisit from "@/app/components/global/FreshVisit";
import ProductForm from "@/app/components/vendorDashboard/vendor/products/productId/ProductForm";
import ProductFormFailure from "@/app/components/vendorDashboard/vendor/products/productId/ProductFormFailure";
import { getProductFormData } from "@/app/helpers/dashboard/getProductFormData";
import { requireStoreOwner } from "@/app/helpers/global/currentUser";
import { getMockScenario } from "@/app/helpers/global/getMockScenario";
import type { Locale } from "@/app/lib/global/locales";

type SearchParams = Record<string, string | string[] | undefined>;

/*
  Loads the product form's data, then hands it to the client form. A wrong id,
  or another store's product, is the same "Page not found" answer as a missing
  page; a failed load keeps its own panel.
*/
export default async function ProductFormScreen({
  locale,
  productId,
  searchParams,
}: {
  locale: Locale;
  productId?: string;
  searchParams: Promise<SearchParams>;
}) {
  await requireStoreOwner(locale);
  const params = await searchParams;
  const outcome = await getProductFormData({ locale, productId, searchParams: params });

  if (!outcome.ok) {
    if (outcome.code === "NOT_FOUND") notFound();
    return <ProductFormFailure />;
  }

  return (
    <FreshVisit>
      <ProductForm data={outcome.data} scenario={getMockScenario(params)} />
    </FreshVisit>
  );
}
