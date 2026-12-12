import Link from "next/link";
import AddToCartButton from "@/app/components/website/shared/AddToCartButton";
import ProductIcon from "@/app/components/website/shared/ProductIcon";
import ProductPrice from "@/app/components/website/shared/ProductPrice";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";
import { routes } from "@/app/lib/website/routes";
import type { ProductCard } from "@/app/lib/website/types";

type StoreFeaturedPlinthProps = { product: ProductCard; index: number; locale: Locale };

// Stepped block heights and tag tilts, in plinth order; tilts mirror in Arabic.
const BLOCK_TOP = ["pt-14", "pt-24 max-md:pt-16", "pt-[72px]", "pt-[38px]"];
const TAG_TILT = [
  "-rotate-2 rtl:rotate-2",
  "rotate-[1.5deg] rtl:-rotate-[1.5deg]",
  "-rotate-1 rtl:rotate-1",
  "rotate-1 rtl:-rotate-1",
];

/*
  One featured product on display (DESIGN.md, The Street: plinths): its
  line icon standing on a block of the store's tint, with a tilted white
  price tag on the block's face (name linking to the product, price,
  "excl. tax", Add). The plinths stand on one Night Ink kerb.
*/
export default function StoreFeaturedPlinth({ product, index, locale }: StoreFeaturedPlinthProps) {
  const step = index % BLOCK_TOP.length;
  return (
    <li className="flex w-[236px] min-w-0 shrink-0 flex-col items-center max-md:w-[200px]">
      <ProductIcon name={product.icon} stroke={4} className="-mb-0.5 size-[112px] text-store-tx max-md:size-[88px]" />
      <div className={cn("w-full rounded-t bg-store-tint px-3 pb-5", BLOCK_TOP[step])}>
        <div
          className={cn(
            "rounded-md border border-kerb-line bg-canvas-white px-3 pt-2.5 pb-3 text-[0.88rem] leading-[1.3]",
            TAG_TILT[step],
          )}
        >
          <Link
            href={routes.product(locale, product.store.slug, product.slug)}
            className="mb-2 block text-[0.95rem] font-semibold no-underline hover:underline"
          >
            <bdi>{product.name}</bdi>
          </Link>
          <div className="flex items-center justify-between gap-2">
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
    </li>
  );
}
