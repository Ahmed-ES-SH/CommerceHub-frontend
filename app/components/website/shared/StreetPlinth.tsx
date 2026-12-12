import AddToCartButton from "@/app/components/website/shared/AddToCartButton";
import ProductIcon from "@/app/components/website/shared/ProductIcon";
import ProductPrice from "@/app/components/website/shared/ProductPrice";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";
import type { ProductCard } from "@/app/lib/website/types";

type StreetPlinthProps = { product: ProductCard; index: number; locale: Locale };

// Stepped block heights and tag tilts, in plinth order; tilts mirror in Arabic.
const BLOCK_TOP = ["pt-3", "pt-10 max-md:pt-6", "pt-[22px]"];
const TAG_TILT = ["-rotate-2 rtl:rotate-2", "rotate-[1.5deg] rtl:-rotate-[1.5deg]", "-rotate-1 rtl:rotate-1"];

/*
  A plinth in the shop window: the product's line icon standing on a
  translucent block with a tilted white price tag (name, price, "excl.
  tax", Add). The third plinth hides below 1080px.
*/
export default function StreetPlinth({ product, index, locale }: StreetPlinthProps) {
  return (
    <div className={cn("flex max-w-[210px] min-w-0 flex-1 flex-col items-center", index === 2 && "max-lg:hidden")}>
      <ProductIcon name={product.icon} stroke={4} className="-mb-0.5 size-[84px] text-store-tx max-md:size-[66px]" />
      <div className={cn("w-full rounded-t bg-canvas-white/55 px-2.5 pb-3.5", BLOCK_TOP[index])}>
        <div
          className={cn(
            "rounded-md border border-kerb-line bg-canvas-white px-[11px] pt-2.5 pb-[11px] text-[0.86rem] leading-[1.3]",
            TAG_TILT[index],
          )}
        >
          <b className="mb-1.5 block text-[0.92rem] font-semibold">
            <bdi>{product.name}</bdi>
          </b>
          <div className="flex items-center justify-between gap-2 max-sm:flex-col max-sm:items-stretch">
            <ProductPrice
              size="tag"
              priceCents={product.price_from_cents}
              compareAtCents={product.compare_at_from_cents}
              locale={locale}
            />
            <AddToCartButton product={product} variant="lineSmall" />
          </div>
        </div>
      </div>
    </div>
  );
}
