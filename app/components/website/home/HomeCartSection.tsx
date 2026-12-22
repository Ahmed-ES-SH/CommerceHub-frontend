"use client";

import HomeBags from "@/app/components/website/home/HomeBags";
import HomeSteps from "@/app/components/website/home/HomeSteps";
import SectionHead from "@/app/components/website/shared/SectionHead";
import { useCart } from "@/app/hooks/global/useCart";
import { useCartBags } from "@/app/hooks/global/useCartBags";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { cn } from "@/app/lib/global/utils";

/*
  "Your cart, packed by store": the three steps beside the shopper's live
  bags. With no bag the steps run in one row and the empty-cart line stands
  under them. The server can't see the cart, so that is also the first
  render; its line stays unseen until the saved cart has been read.
*/
export default function HomeCartSection() {
  const t = useTranslation("home.cart");
  const emptyText = useTranslation("common.cart.empty");
  const { hydrated } = useCart();
  const bags = useCartBags();
  const hasBags = bags.length > 0;

  return (
    <section id="cart" aria-labelledby="cart-heading" className="pt-section">
      <div
        className={cn(
          "site-wrap",
          hasBags &&
            "grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] items-end gap-16 max-lg:grid-cols-1 max-lg:gap-11",
        )}
      >
        <div>
          <SectionHead id="cart-heading" title={t.title} lede={t.lede} rail />
          <HomeSteps inOneRow={!hasBags} />
        </div>
        {hasBags ? (
          <HomeBags bags={bags} />
        ) : (
          <p className={cn("mt-6 text-dusk-ink", !hydrated && "invisible")}>{emptyText}</p>
        )}
      </div>
    </section>
  );
}
