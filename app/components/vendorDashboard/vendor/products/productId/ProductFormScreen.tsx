import { notFound } from "next/navigation";
import FreshVisit from "@/app/components/global/FreshVisit";
import ProductForm from "@/app/components/vendorDashboard/vendor/products/productId/ProductForm";
import ProductFormFailure from "@/app/components/vendorDashboard/vendor/products/productId/ProductFormFailure";
import { getProductFormData } from "@/app/helpers/dashboard/getProductFormData";
import { requireStoreOwner } from "@/app/helpers/global/currentUser";
import type { Locale } from "@/app/lib/global/locales";

/*
  Loads the product form's data, then hands it to the client form. A wrong id,
  or another store's product, is the same "Page not found" answer as a missing
  page; a failed load keeps its own panel.
*/
export default async function ProductFormScreen({
  locale,
  productId,
}: {
  locale: Locale;
  productId?: string;
}) {
  const me = await requireStoreOwner(locale);
  const outcome = await getProductFormData(locale, productId);

  if (outcome.kind === "notFound") notFound();
  if (outcome.kind === "failed") return <ProductFormFailure />;

  return (
    <FreshVisit>
      <ProductForm data={outcome.data} demoSeller={me.demo_role === "vendor"} />
    </FreshVisit>
  );
}
