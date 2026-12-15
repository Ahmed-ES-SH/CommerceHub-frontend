"use client";

import ProductIcon from "@/app/components/global/ProductIcon";
import StoreName from "@/app/components/global/StoreName";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { storeCategoryIcon } from "@/app/lib/global/storeCategoryIcons";
import { routes } from "@/app/lib/global/routes";
import type { ProductStoreRef } from "@/app/lib/global/catalogTypes";
import type { Locale } from "@/app/lib/global/locales";

/*
  The store tag on a product photo (DESIGN.md, Product card): the store's
  category icon, then its name in its own face, linking to the store. The
  hairline in `on` keeps a pale tag visible on a pale photo.
*/
export default function ProductStoreTag({ store, locale }: { store: ProductStoreRef; locale: Locale }) {
  const categoryNames: Record<string, string> = useTranslation("common.storeCategories");
  const icon = storeCategoryIcon(store.category.slug);

  return (
    <StoreName
      store={store}
      role="productTag"
      href={routes.store(locale, store.slug)}
      before={
        icon && (
          <>
            <ProductIcon name={icon} stroke={8} className="size-[18px] shrink-0 fill-none" />
            <span className="sr-only">{categoryNames[store.category.slug] ?? store.category.name}</span>
          </>
        )
      }
      className="absolute start-3 bottom-3 z-10 flex max-w-[calc(100%-24px)] items-center gap-1.5 rounded-md border border-store-on/35 bg-store px-2 py-1 text-store-on no-underline hover:underline max-sm:start-2 max-sm:bottom-2 max-sm:max-w-[calc(100%-16px)] pointer-coarse:after:absolute pointer-coarse:after:-inset-2"
      style={{ lineHeight: 1.2 }}
    />
  );
}
