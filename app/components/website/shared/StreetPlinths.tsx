"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronRight } from "lucide-react";
import StreetPlinth from "@/app/components/website/shared/StreetPlinth";
import type { ProductCard } from "@/app/lib/global/catalogTypes";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";

type StreetPlinthsProps = { products: ProductCard[]; locale: Locale };

/** The last plinth counts as seen when this much of it shows. */
const SEEN_RATIO = 0.95;

/*
  The shop window's row of plinths (DESIGN.md, The Street). Below 1080px it
  slides sideways when the plinths don't all fit. Until the last one is in
  view, the row fades out at its inline end under a chevron, so a cut-off
  plinth reads as "there is more".
*/
export default function StreetPlinths({ products, locale }: StreetPlinthsProps) {
  const rowRef = useRef<HTMLDivElement>(null);
  const [moreToSee, setMoreToSee] = useState(false);

  useEffect(() => {
    const lastPlinth = rowRef.current?.lastElementChild;
    if (!lastPlinth) return;
    const observer = new IntersectionObserver(
      ([entry]) => setMoreToSee(entry.intersectionRatio < SEEN_RATIO),
      { root: rowRef.current, threshold: SEEN_RATIO },
    );
    observer.observe(lastPlinth);
    return () => observer.disconnect();
  }, [products]);

  return (
    <div className="relative mt-3 flex shrink-0 grow max-lg:-mx-5 max-md:-mx-4 max-md:mt-0">
      <div
        ref={rowRef}
        className="flex w-full gap-[18px] max-lg:snap-x max-lg:snap-proximity max-lg:scroll-px-5 max-lg:gap-3 max-lg:overflow-x-auto max-lg:overflow-y-hidden max-lg:px-5 max-lg:[scrollbar-width:thin] max-lg:pointer-coarse:[scrollbar-width:none] max-md:scroll-px-4 max-md:px-4"
      >
        {products.map((product, index) => (
          <StreetPlinth key={product.id} product={product} index={index} locale={locale} />
        ))}
      </div>
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-y-0 end-0 flex w-16 items-center justify-end bg-linear-to-r from-transparent to-store-tint to-85% pe-1.5 text-store-tx transition-opacity duration-150 rtl:bg-linear-to-l lg:hidden",
          moreToSee ? "opacity-100" : "opacity-0",
        )}
      >
        <ChevronRight strokeWidth={2.5} className="size-6 rtl:rotate-180" />
      </span>
    </div>
  );
}
