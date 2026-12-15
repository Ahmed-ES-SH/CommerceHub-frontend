import type { ReactNode } from "react";
import type { ZodType, output } from "zod";
import StoreBannerSection from "@/app/components/global/storeSections/StoreBannerSection";
import StoreCategoriesGridSection from "@/app/components/global/storeSections/StoreCategoriesGridSection";
import StoreFaqSection from "@/app/components/global/storeSections/StoreFaqSection";
import StoreFeaturedSection from "@/app/components/global/storeSections/StoreFeaturedSection";
import StoreHeroSection from "@/app/components/global/storeSections/StoreHeroSection";
import StoreNewsletterSection from "@/app/components/global/storeSections/StoreNewsletterSection";
import StoreProductGridSection from "@/app/components/global/storeSections/StoreProductGridSection";
import StoreTextSection from "@/app/components/global/storeSections/StoreTextSection";
import { storeSectionPropsSchemas } from "@/app/lib/global/storeSections/storeSectionSchemas";
import type { StoreSectionType } from "@/app/lib/global/storeSections/storeSectionSchemas";
import type {
  StoreGridProps,
  StorePageData,
} from "@/app/lib/global/storeSections/storePageData";
import type { Locale } from "@/app/lib/global/locales";
import type { StoreCard } from "@/app/lib/global/catalogTypes";

/** What every section component receives besides its own checked props. */
export type SectionContext = {
  store: StoreCard;
  locale: Locale;
  /** The section's id from the page builder, unique on the page. */
  sectionId: string;
};

/**
 * What the page hands a section beyond its own props: the store's goods, and
 * the caller's own product grid, which asks the address for its category.
 * Everything a section needs arrives as a prop, so a section renders the same
 * on the server and inside the builder's live preview.
 */
export type SectionPage = {
  pageData: StorePageData;
  renderGrid: (props: StoreGridProps) => ReactNode;
};

export type SectionComponent<P> = (props: SectionContext & { data: P }) => ReactNode;

/** A section that shows the store's goods. */
type PageSection<P> = (props: SectionContext & { data: P } & { pageData: StorePageData }) => ReactNode;

/** The product grid: it also draws the grid its caller hands it. */
type GridSection<P> = (props: SectionContext & { data: P } & SectionPage) => ReactNode;

type SectionEntry = {
  /** Checks the raw props; renders the section, or null when they fail. */
  render: (rawProps: unknown, context: SectionContext, page: SectionPage) => ReactNode;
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

/** The same, for a section that also shows the store's goods. */
function definePageSection<S extends ZodType>(schema: S, Component: PageSection<output<S>>): SectionEntry {
  return {
    render(rawProps, context, page) {
      const parsedProps = schema.safeParse(rawProps);
      return parsedProps.success ? (
        <Component key={context.sectionId} data={parsedProps.data} pageData={page.pageData} {...context} />
      ) : null;
    },
  };
}

/** The same, for the product grid: the page also hands it the grid to draw. */
function defineGridSection<S extends ZodType>(schema: S, Component: GridSection<output<S>>): SectionEntry {
  return {
    render(rawProps, context, page) {
      const parsedProps = schema.safeParse(rawProps);
      return parsedProps.success ? (
        <Component
          key={context.sectionId}
          data={parsedProps.data}
          pageData={page.pageData}
          renderGrid={page.renderGrid}
          {...context}
        />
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
  hero: definePageSection(storeSectionPropsSchemas.hero, StoreHeroSection),
  featured_products: definePageSection(storeSectionPropsSchemas.featured_products, StoreFeaturedSection),
  product_grid: defineGridSection(storeSectionPropsSchemas.product_grid, StoreProductGridSection),
  categories_grid: definePageSection(storeSectionPropsSchemas.categories_grid, StoreCategoriesGridSection),
  banner: defineSection(storeSectionPropsSchemas.banner, StoreBannerSection),
  text_image: definePageSection(storeSectionPropsSchemas.text_image, StoreTextSection),
  faq: definePageSection(storeSectionPropsSchemas.faq, StoreFaqSection),
  newsletter_cta: defineSection(storeSectionPropsSchemas.newsletter_cta, StoreNewsletterSection),
};
