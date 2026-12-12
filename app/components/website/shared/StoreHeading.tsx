import type { CSSProperties, ReactNode } from "react";
import { storeFaces } from "@/app/lib/global/storeFaces";
import { cn } from "@/app/lib/global/utils";
import type { StoreRef } from "@/app/lib/website/types";

type StoreHeadingProps = {
  store: StoreRef;
  /** "hero": the landing page headline; "section": a section heading. */
  size: "hero" | "section";
  as?: "h1" | "h2" | "h3";
  id?: string;
  className?: string;
  /** Vendor text; it is isolated in <bdi> here. */
  children: ReactNode;
};

/*
  A heading the vendor wrote, set in the store's own face (DESIGN.md, The
  Own Type Rule) and its `tx` color, on a store's own page. Sizes scale the
  face's optical base size like store names do: section headings match the
  directory name (1.6 x fs, 1.15 x fs below 560px); the hero runs larger.
  Platform headings keep text-headline; this is for store content only.
*/
const FACTORS = { hero: [2.3, 1.5], section: [1.6, 1.15] } as const;

export default function StoreHeading({ store, size, as: Heading = "h2", id, className, children }: StoreHeadingProps) {
  const face = storeFaces[store.theme.face];
  const [large, small] = FACTORS[size];
  const style = {
    fontFamily: face.family,
    fontWeight: face.weight,
    letterSpacing: `${face.tracking}em`,
    fontVariationSettings: face.variation,
    "--name-lg": `${(face.baseSize * large).toFixed(3)}rem`,
    "--name-sm": `${(face.baseSize * small).toFixed(3)}rem`,
  } as CSSProperties;

  return (
    <Heading
      id={id}
      style={style}
      className={cn(
        "text-(length:--name-lg) leading-[1.04] text-balance text-store-tx max-sm:text-(length:--name-sm)",
        className,
      )}
    >
      <bdi>{children}</bdi>
    </Heading>
  );
}
