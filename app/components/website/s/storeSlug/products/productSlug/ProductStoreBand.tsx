import PillLink from "@/app/components/global/PillLink";
import StoreName from "@/app/components/global/StoreName";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { cn } from "@/app/lib/global/utils";
import { routes } from "@/app/lib/global/routes";
import type { Locale } from "@/app/lib/global/locales";
import type { ProductPage } from "@/app/lib/global/catalogTypes";

type Props = { product: ProductPage; locale: Locale };

export default function ProductStoreBand({ product, locale }: Props) {
  const t = getTranslations(locale, "product");
  return (
    <div className={cn(
      "flex min-h-14 flex-wrap items-center justify-between gap-3 rounded-t-2xl bg-store px-4 py-1",
      "text-store-on sm:min-h-20 sm:gap-4 sm:px-6 sm:py-3",
    )}>
      <div className="flex min-w-0 flex-wrap items-baseline gap-x-4 gap-y-1">
        <div>
          <StoreName
            store={product.store}
            role="fascia"
            className="text-[1.7rem] leading-tight max-sm:text-lg"
          />
        </div>
        <p className="max-w-[48ch] truncate text-sm opacity-90 max-sm:hidden" dir="auto">
          <bdi>{product.store.description}</bdi>
        </p>
      </div>
      <PillLink
        href={routes.store(locale, product.store.slug)}
        variant="line"
        className="min-h-11 border-store-on text-store-on hover:bg-store-on hover:text-store"
      >
        {t.visitStore}
      </PillLink>
    </div>
  );
}
