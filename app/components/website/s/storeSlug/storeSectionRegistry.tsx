import type { ReactNode } from "react";
import StoreFeaturedSection from "@/app/components/website/s/storeSlug/StoreFeaturedSection";
import StoreHeroSection from "@/app/components/website/s/storeSlug/StoreHeroSection";
import StoreNewsletterSection from "@/app/components/website/s/storeSlug/StoreNewsletterSection";
import StoreProductGridSection from "@/app/components/website/s/storeSlug/StoreProductGridSection";
import {
  parseFeatured,
  parseHero,
  parseNewsletter,
  parseProductGrid,
  parseText,
} from "@/app/components/website/s/storeSlug/storeSectionSchemas";
import StoreTextSection from "@/app/components/website/s/storeSlug/StoreTextSection";
import type { Locale } from "@/app/lib/global/locales";
import type { StoreCard, StoreSectionType } from "@/app/lib/website/types";

/** What every section component receives besides its own checked props. */
export type SectionContext = {
  store: StoreCard;
  locale: Locale;
  /** The section's id from the page builder, unique on the page. */
  sectionId: string;
};

export type SectionComponent<P> = (props: SectionContext & { data: P }) => ReactNode | Promise<ReactNode>;

type SectionEntry = {
  /** Checks the raw props; renders the section, or null when they fail. */
  render: (rawProps: unknown, context: SectionContext) => ReactNode;
};

/** Pairs a type's parser with its component, so props reach it only once checked. */
function defineSection<P>(parse: (raw: unknown) => P | null, Component: SectionComponent<P>): SectionEntry {
  return {
    render(rawProps, context) {
      const data = parse(rawProps);
      return data ? <Component key={context.sectionId} data={data} {...context} /> : null;
    },
  };
}

/*
  The section registry (spec 5.2): one entry per section type. To add a
  type, add its name to StoreSectionType and its props type in
  app/lib/website/types.ts, a parser in storeSectionSchemas.ts, a
  component in this folder, and one line here.
*/
export const storeSectionRegistry: Record<StoreSectionType, SectionEntry> = {
  hero: defineSection(parseHero, StoreHeroSection),
  featured_products: defineSection(parseFeatured, StoreFeaturedSection),
  product_grid: defineSection(parseProductGrid, StoreProductGridSection),
  text: defineSection(parseText, StoreTextSection),
  newsletter: defineSection(parseNewsletter, StoreNewsletterSection),
};

export function isSectionType(type: string): type is StoreSectionType {
  return Object.hasOwn(storeSectionRegistry, type);
}
