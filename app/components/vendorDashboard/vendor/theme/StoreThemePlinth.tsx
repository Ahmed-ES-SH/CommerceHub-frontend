import ProductPhoto from "@/app/components/global/ProductPhoto";
import ProductPrice from "@/app/components/global/ProductPrice";
import type { ProductCard } from "@/app/lib/global/catalogTypes";
import type { Locale } from "@/app/lib/global/locales";
import { plinthStepDown, plinthTagTilt } from "@/app/lib/global/plinthStyles";
import { cn } from "@/app/lib/global/utils";

/*
  A product in the preview of the shop window (DESIGN.md, The Street): its
  photo in a white frame on a stepped block that reaches the floor, with its
  price tag. A picture of the street's plinth, so it has no "Add", and its
  photo is smaller because this window is lower. A phone shows the window
  160px tall, without the tags. Needs the store layer on an ancestor.
*/
export default function StoreThemePlinth({
  product,
  index,
  locale,
}: {
  product: ProductCard;
  index: number;
  locale: Locale;
}) {
  return (
    <div className={cn("flex max-w-[190px] min-w-0 flex-1 flex-col items-center", plinthStepDown[index])}>
      <span className="relative block size-[84px] flex-none overflow-hidden rounded-t-md border-[3px] border-b-0 border-canvas-white bg-store-tint max-md:size-16">
        <ProductPhoto product={product} size={84} />
      </span>
      <div className="w-full flex-1 rounded-t bg-canvas-white/55 px-2 pt-3">
        <div
          className={cn(
            "rounded-md border border-kerb-line bg-canvas-white px-2.5 py-2 text-[0.86rem] leading-[1.3] text-night-ink max-md:hidden",
            plinthTagTilt[index],
          )}
        >
          <b className="mb-1 line-clamp-1 text-[0.92rem] font-semibold">
            <bdi>{product.name}</bdi>
          </b>
          <ProductPrice
            size="tag"
            priceCents={product.price_from_cents}
            compareAtCents={product.compare_at_from_cents}
            locale={locale}
          />
        </div>
      </div>
    </div>
  );
}
