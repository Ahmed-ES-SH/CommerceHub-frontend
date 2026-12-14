import type { ReactNode } from "react";
import type { ZodType, output } from "zod";
import StoreBannerSection from "@/app/components/website/s/storeSlug/StoreBannerSection";
import StoreCategoriesGridSection from "@/app/components/website/s/storeSlug/StoreCategoriesGridSection";
import StoreFaqSection from "@/app/components/website/s/storeSlug/StoreFaqSection";
import StoreFeaturedSection from "@/app/components/website/s/storeSlug/StoreFeaturedSection";
import StoreHeroSection from "@/app/components/website/s/storeSlug/StoreHeroSection";
import StoreNewsletterSection from "@/app/components/website/s/storeSlug/StoreNewsletterSection";
import StoreProductGridSection from "@/app/components/website/s/storeSlug/StoreProductGridSection";
import StoreTextSection from "@/app/components/website/s/storeSlug/StoreTextSection";
import {
  bannerSectionSchema,
  categoriesGridSectionSchema,
  faqSectionSchema,
  featuredSectionSchema,
  heroSectionSchema,
  newsletterCtaSectionSchema,
  productGridSectionSchema,
  textImageSectionSchema,
} from "@/app/lib/global/storeSections/storeSectionSchemas";
import type { StoreSectionType } from "@/app/lib/global/storeSections/storeSectionSchemas";
import type { StorefrontSearchParams } from "@/app/lib/global/storeSections/storefrontSearchParams";
import type { Locale } from "@/app/lib/global/locales";
import type { StoreCard } from "@/app/lib/global/catalogTypes";

/** What every section component receives besides its own checked props. */
export type SectionContext = {
  store: StoreCard;
  locale: Locale;
  /** The section's id from the page builder, unique on the page. */
  sectionId: string;
};

export type SectionComponent<P> = (props: SectionContext & { data: P }) => ReactNode | Promise<ReactNode>;

/** A section that also needs the address, like the product grid's category. */
export type SearchSectionComponent<P> = (
  props: SectionContext & { data: P; searchParams: StorefrontSearchParams },
) => ReactNode | Promise<ReactNode>;

type SectionEntry = {
  /** Checks the raw props; renders the section, or null when they fail. */
  render: (rawProps: unknown, context: SectionContext, searchParams: StorefrontSearchParams) => ReactNode;
};

/** Pairs a type's schema with its component, so props reach it only once checked. */
function defineSection<S extends ZodType>(schema: S, Component: SectionComponent<output<S>>): SectionEntry {
  return {
    render(rawProps, context) {
      const parsedProps = schema.safeParse(rawProps);
      return parsedProps.success ? <Component key={context.sectionId} data={parsedProps.data} {...context} /> : null;
    },
  };
}

/*
  The same, for a section that reads the page's address. Only this render
  receives the `searchParams` promise, so the rest of the page, including
  the client sections, is not held back by it.
*/
function defineSearchSection<S extends ZodType>(
  schema: S,
  Component: SearchSectionComponent<output<S>>,
): SectionEntry {
  return {
    render(rawProps, context, searchParams) {
      const parsedProps = schema.safeParse(rawProps);
      return parsedProps.success ? (
        <Component key={context.sectionId} data={parsedProps.data} searchParams={searchParams} {...context} />
      ) : null;
    },
  };
}

/*
  The section registry (spec 5.2): one entry per section type. To add a
  type, add its name and schema in
  app/lib/global/storeSections/storeSectionSchemas.ts, its component in
  this folder, and one line here.
*/
export const storeSectionRegistry: Record<StoreSectionType, SectionEntry> = {
  hero: defineSection(heroSectionSchema, StoreHeroSection),
  featured_products: defineSection(featuredSectionSchema, StoreFeaturedSection),
  product_grid: defineSearchSection(productGridSectionSchema, StoreProductGridSection),
  categories_grid: defineSection(categoriesGridSectionSchema, StoreCategoriesGridSection),
  banner: defineSection(bannerSectionSchema, StoreBannerSection),
  text_image: defineSection(textImageSectionSchema, StoreTextSection),
  faq: defineSection(faqSectionSchema, StoreFaqSection),
  newsletter_cta: defineSection(newsletterCtaSectionSchema, StoreNewsletterSection),
};

export function isSectionType(type: string): type is StoreSectionType {
  return Object.hasOwn(storeSectionRegistry, type);
}
