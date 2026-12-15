import AddToCartButton from "@/app/components/global/AddToCartButton";
import ProductPhoto from "@/app/components/global/ProductPhoto";
import ProductPrice from "@/app/components/global/ProductPrice";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";
import type { ProductCard } from "@/app/lib/global/catalogTypes";

type StreetPlinthProps = { product: ProductCard; index: number; locale: Locale };

// Stepped block heights and tag tilts, in plinth order; tilts mirror in Arabic.
const BLOCK_TOP = ["pt-3", "pt-10 max-lg:pt-6", "pt-[22px]"];
const TAG_TILT = ["-rotate-2 rtl:rotate-2", "rotate-[1.5deg] rtl:-rotate-[1.5deg]", "-rotate-1 rtl:rotate-1"];

/*
  A plinth in the shop window: the product's line icon standing on a
  translucent block with a tilted white price tag (name, price, "excl.
  tax", Add). Below 1080px a plinth keeps a readable width, so the next one
  shows cut off at the window's edge. Auto margins center a row that fits.
*/
export default function StreetPlinth({ product, index, locale }: StreetPlinthProps) {
  return (
    <div className="flex max-w-[210px] min-w-0 flex-1 snap-start flex-col items-center first:ms-auto last:me-auto max-lg:min-w-[clamp(124px,42%,185px)]">
      <span className="relative block size-[84px] max-lg:size-[66px] overflow-hidden rounded-t-md border-[3px] border-b-0 border-canvas-white bg-store-tint">
        <ProductPhoto product={product} size={84} />
      </span>
      <div className={cn("w-full rounded-t bg-canvas-white/55 px-2.5 pb-3.5 max-sm:px-1.5", BLOCK_TOP[index])}>
        <div
          className={cn(
            "rounded-md border border-kerb-line bg-canvas-white px-[11px] pt-2.5 pb-[11px] text-[0.86rem] leading-[1.3] max-sm:px-2",
            TAG_TILT[index],
          )}
        >
          <b className="mb-1.5 block text-[0.92rem] font-semibold">
            <bdi>{product.name}</bdi>
          </b>
          <div className="flex flex-wrap items-center justify-between gap-2 max-sm:flex-col max-sm:items-stretch">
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
