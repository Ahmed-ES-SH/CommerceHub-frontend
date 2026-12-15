import Image from "next/image";
import ProductIcon from "@/app/components/global/ProductIcon";
import type { ImageResource } from "@/app/lib/global/catalogTypes";
import type { ProductIconName } from "@/app/lib/global/productIcons";

const SIZES = {
  md: { box: "size-12", icon: "size-6", pixels: 48 },
  lg: { box: "size-16", icon: "size-8", pixels: 64 },
  xl: { box: "size-28 max-sm:size-20", icon: "size-12", pixels: 112 },
} as const;

/*
  The photo of an order's item in the seller's lists and panels. An item
  with no photo shows the icon of its kind, so the row never has a hole.
*/
export default function VendorOrderThumb({
  image,
  icon,
  name,
  size,
}: {
  image: ImageResource | null;
  icon: ProductIconName;
  name: string;
  size: keyof typeof SIZES;
}) {
  const { box, icon: iconSize, pixels } = SIZES[size];

  return (
    <span className={`grid ${box} shrink-0 place-items-center overflow-hidden rounded-xl bg-pavement-deep text-night-ink`}>
      {image ? (
        <Image
          src={image.url}
          alt={image.alt_text || name}
          width={pixels}
          height={pixels}
          sizes={`${pixels}px`}
          className={`${box} object-cover`}
        />
      ) : (
        <ProductIcon name={icon} className={iconSize} />
      )}
    </span>
  );
}
