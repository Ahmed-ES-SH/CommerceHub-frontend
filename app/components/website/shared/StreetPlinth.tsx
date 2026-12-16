import AddToCartButton from "@/app/components/global/AddToCartButton";
import ProductPhoto from "@/app/components/global/ProductPhoto";
import ProductPrice from "@/app/components/global/ProductPrice";
import type { Locale } from "@/app/lib/global/locales";
import { plinthStepDown, plinthTagTilt } from "@/app/lib/global/plinthStyles";
import { cn } from "@/app/lib/global/utils";
import type { ProductCard } from "@/app/lib/global/catalogTypes";

type StreetPlinthProps = { product: ProductCard; index: number; locale: Locale };

/*
  A plinth in the shop window: the product's photo standing on a
  translucent block with a tilted white price tag (name, price, "excl.
  tax", Add). The block reaches the floor, so it takes up the height that a
  short tag leaves. Below 1080px a plinth keeps a readable width, so the next
  one shows cut off at the window's edge. Auto margins center a row that fits.
*/
export default function StreetPlinth({ product, index, locale }: StreetPlinthProps) {
  return (
    <div
      className={cn(
        "flex max-w-[210px] min-w-0 flex-1 snap-start flex-col items-center first:ms-auto last:me-auto max-lg:min-w-[clamp(124px,42%,185px)]",
        plinthStepDown[index],
      )}
    >
      <span className="relative block size-28 flex-none overflow-hidden rounded-t-md border-[3px] border-b-0 border-canvas-white bg-store-tint max-lg:size-[66px]">
        <ProductPhoto product={product} size={112} />
      </span>
      <div className="w-full flex-1 rounded-t bg-canvas-white/55 px-2.5 pt-3 pb-2.5 max-sm:px-1.5">
        <div
          className={cn(
            "rounded-md border border-kerb-line bg-canvas-white px-[11px] pt-2.5 pb-[11px] text-[0.86rem] leading-[1.3] max-sm:px-2",
            plinthTagTilt[index],
          )}
        >
          <b className="mb-1.5 block text-[0.92rem] font-semibold">
            <bdi>{product.name}</bdi>
          </b>
          <div className="flex flex-col gap-2">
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
