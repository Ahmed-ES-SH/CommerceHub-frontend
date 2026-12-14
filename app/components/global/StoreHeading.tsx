import type { ComponentPropsWithoutRef, CSSProperties, ReactNode } from "react";
import { storeFaces } from "@/app/lib/global/storeFaces";
import { cn } from "@/app/lib/global/utils";
import type { StoreRef } from "@/app/lib/global/catalogTypes";

/** Where a vendor's heading sits on a store's page, and how big its face sets it. */
export type StoreHeadingSize = "hero" | "section" | "bannerLarge" | "bannerMedium" | "bannerSmall";

type StoreHeadingProps = {
  store: StoreRef;
  /** The size role; each one scales the face's optical base size. */
  size: StoreHeadingSize;
  /**
   * "ground": the store's text colour, for a light ground.
   * "fill": the colour that reads on the store's own fill.
   */
  tone?: "ground" | "fill";
  as?: "h1" | "h2" | "h3";
  className?: string;
  /** Vendor text; it is isolated in <bdi> here. */
  children: ReactNode;
  /** The heading's own attributes, such as an id or a caller's data marker. */
} & Omit<ComponentPropsWithoutRef<"h2">, "className" | "children" | "style">;

/*
  A heading the vendor wrote, set in the store's own face (DESIGN.md, The
  Own Type Rule) and its `tx` color, on a store's own page. Sizes scale the
  face's optical base size like store names do: section headings match the
  directory name (1.6 x fs, 1.15 x fs below 560px); the hero runs larger;
  the banner's line steps down as it grows. Platform headings keep
  text-headline; this is for store content only.
*/
const FACTORS = {
  hero: [2.3, 1.5],
  section: [1.6, 1.15],
  bannerLarge: [1.85, 1.3],
  bannerMedium: [1.32, 1.0],
  bannerSmall: [1.0, 0.8],
} as const;

export default function StoreHeading({
  store,
  size,
  tone = "ground",
  as: Heading = "h2",
  className,
  children,
  ...rest
}: StoreHeadingProps) {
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
      {...rest}
      style={style}
      className={cn(
        "text-(length:--name-lg) leading-[1.04] text-balance max-sm:text-(length:--name-sm)",
        tone === "fill" ? "text-store-on" : "text-store-tx",
        className,
      )}
    >
      <bdi>{children}</bdi>
    </Heading>
  );
}
