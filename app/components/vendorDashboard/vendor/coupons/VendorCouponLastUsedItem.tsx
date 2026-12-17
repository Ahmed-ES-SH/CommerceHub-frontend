import Image from "next/image";
import ProductIcon from "@/app/components/global/ProductIcon";
import type { CouponLastUse } from "@/app/lib/dashboard/couponTypes";
import { cn } from "@/app/lib/global/utils";

/* One item photo of the last coupon order, 56px, with the name for screen readers. */
export default function VendorCouponLastUsedItem({
  item,
  className,
}: {
  item: CouponLastUse["items"][number];
  className?: string;
}) {
  return (
    <li className={cn("relative shrink-0", className)}>
      <span className="grid size-14 place-items-center overflow-hidden rounded-[8px] bg-pavement-deep text-night-ink">
        {item.image ? (
          <Image
            src={item.image.url}
            alt=""
            width={56}
            height={56}
            sizes="56px"
            className="size-14 object-cover"
          />
        ) : (
          <ProductIcon name={item.icon} className="size-7" />
        )}
      </span>
      <span className="sr-only">
        <bdi>{item.product_name}</bdi>
      </span>
    </li>
  );
}
