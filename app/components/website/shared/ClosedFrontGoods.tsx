import ProductIcon from "@/app/components/global/ProductIcon";
import ProductPhoto from "@/app/components/global/ProductPhoto";
import { storeCategoryIcon } from "@/app/lib/global/storeCategoryIcons";
import { cn } from "@/app/lib/global/utils";
import type { ProductCard } from "@/app/lib/global/catalogTypes";

type ClosedFrontGoodsProps = {
  /** The store's first product. Without it, or without its photo, the category's icon stands here. */
  product?: ProductCard;
  categorySlug: string;
  /** Whether the store sells what is searched; null when nothing is searched. */
  match: boolean | null;
};

/*
  What a closed front shows of its goods (DESIGN.md, The Street): a 52px
  photo of the store's first product in the plinths' white frame, standing on
  the kerb. On phone strips it is 40px and stands at the strip's end. A match
  grows; the rest fade. Decorative: the front's own control names the store.
*/
export default function ClosedFrontGoods({ product, categorySlug, match }: ClosedFrontGoodsProps) {
  const icon = storeCategoryIcon(categorySlug);
  const searchLook = cn(
    "transition-[opacity,scale] duration-300 ease-spring",
    match === true && "scale-112",
    match === false && "opacity-25",
  );

  function renderGoods() {
    if (product?.image) {
      return (
        <span
          className={cn(
            "relative block aspect-square w-[calc(100%-6px)] max-w-13 origin-bottom overflow-hidden rounded-t-md border-[3px] border-b-0 border-canvas-white bg-store-tint max-md:w-10",
            searchLook,
          )}
        >
          <ProductPhoto product={product} size={52} />
        </span>
      );
    }
    if (!icon) return null;
    return (
      <ProductIcon
        name={icon}
        stroke={5}
        className={cn("mb-4 size-[52px] text-store-tx max-lg:size-10 max-md:mb-0.5 max-md:size-9", searchLook)}
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      className={cn(
        "absolute start-0 end-0 bottom-0 grid justify-items-center transition-opacity delay-250 duration-300",
        "group-data-[state=open]/front:invisible group-data-[state=open]/front:opacity-0 group-data-[state=open]/front:transition-none",
        "max-md:start-auto max-md:end-3.5",
      )}
    >
      {renderGoods()}
    </div>
  );
}
