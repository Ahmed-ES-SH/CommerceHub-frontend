import Image from "next/image";
import ProductIcon from "@/app/components/global/ProductIcon";
import { isPickedPhoto } from "@/app/helpers/dashboard/isPickedPhoto";
import type { StockPanelProduct } from "@/app/lib/dashboard/vendorTypes";
import { cn } from "@/app/lib/global/utils";

const BOX_SIZE = { table: "size-14", list: "size-16" } as const;

/*
  The product's first photo, or its line icon when it has none yet. The
  photo says what it shows in the seller's own words, so the alt text is
  not translated.
*/
export default function VendorProductThumb({
  product,
  size,
}: {
  product: Pick<StockPanelProduct, "image" | "icon">;
  /** The table's rows are 56px, the phone list's 64px. */
  size: "table" | "list";
}) {
  const box = cn("shrink-0 rounded-lg", BOX_SIZE[size]);

  if (!product.image) {
    return (
      <span className={cn(box, "grid place-items-center bg-pavement-deep text-night-ink")}>
        <ProductIcon name={product.icon} className="size-8" />
      </span>
    );
  }

  return (
    <Image
      src={product.image.url}
      alt={product.image.alt_text}
      width={64}
      height={64}
      sizes="64px"
      unoptimized={isPickedPhoto(product.image.url)}
      className={cn(box, "object-cover")}
    />
  );
}
