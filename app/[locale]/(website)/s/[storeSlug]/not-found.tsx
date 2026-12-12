import { locale as rootLocale } from "next/root-params";
import StoreNotFound from "@/app/components/website/s/storeSlug/StoreNotFound";
import { defaultLocale, hasLocale } from "@/app/lib/global/locales";

// An unknown store slug (getStore returned null). not-found gets no params,
// so the locale comes from the root segment.
export default async function StorefrontNotFound() {
  const value = await rootLocale();
  return <StoreNotFound locale={hasLocale(value) ? value : defaultLocale} />;
}
