import Image from "next/image";
import ProductIcon from "@/app/components/global/ProductIcon";
import type { MyOrder } from "@/app/helpers/dashboard/getMyOrders";
import { cn } from "@/app/lib/global/utils";

type MyOrderPhotosProps = { items: MyOrder["items"] };

/* Build notes 18: one or two photos from the first products, or their icons. */
export default function MyOrderPhotos({ items }: MyOrderPhotosProps) {
  const photos = items.slice(0, 2);

  return (
    <div className={cn("grid h-full gap-3", photos.length > 1 && "grid-rows-2")}>
      {photos.map((orderItem) => (
        <div
          key={orderItem.id}
          className="relative min-h-[96px] overflow-hidden rounded-xl bg-store-tint"
        >
          {orderItem.image ? (
            <Image
              src={orderItem.image.url}
              alt={orderItem.image.alt_text || orderItem.product_name}
              fill
              sizes="(min-width: 1024px) 200px, 96px"
              className="object-cover"
            />
          ) : (
            <span className="grid h-full place-items-center">
              <ProductIcon name={orderItem.icon} className="size-12 text-store-tx" />
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
