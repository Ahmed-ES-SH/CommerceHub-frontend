import Image from "next/image";
import ProductIcon from "@/app/components/global/ProductIcon";
import type { AdminOrderFirstItem } from "@/app/lib/dashboard/adminTypes";
import { cn } from "@/app/lib/global/utils";

const SIZES = {
  compact: { box: "size-14 rounded-[10px]", icon: "size-7", pixels: 56 },
  row: { box: "size-12 rounded-[10px]", icon: "size-6", pixels: 48 },
  item: { box: "size-[120px] rounded-xl max-sm:size-20", icon: "size-12", pixels: 120 },
  detail: { box: "size-20 rounded-xl max-sm:size-14", icon: "size-9", pixels: 80 },
  panel: { box: "size-40 rounded-xl max-sm:size-28", icon: "size-16", pixels: 160 },
  single: { box: "size-60 rounded-xl max-sm:size-40", icon: "size-24", pixels: 240 },
  card: { box: "aspect-square w-full rounded-xl", icon: "size-1/3", pixels: 320 },
} as const;

/* A product of an order, or of the featured products. One without a photo shows the icon of its kind, so no row has a hole. */
export default function AdminOrderPhoto({
  product,
  size,
  decorative = false,
}: {
  product: AdminOrderFirstItem;
  size: keyof typeof SIZES;
  decorative?: boolean;
}) {
  const { box, icon, pixels } = SIZES[size];

  return (
    <span className={cn("grid flex-none place-items-center overflow-hidden bg-pavement-deep text-night-ink", box)}>
      {product.image ? (
        <Image
          src={product.image.url}
          alt={decorative ? "" : product.image.alt_text || product.product_name}
          width={pixels}
          height={pixels}
          sizes={`${pixels}px`}
          className="size-full object-cover"
        />
      ) : (
        <ProductIcon name={product.icon} className={icon} />
      )}
    </span>
  );
}
