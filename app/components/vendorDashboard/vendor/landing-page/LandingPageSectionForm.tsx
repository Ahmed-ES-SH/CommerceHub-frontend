"use client";

import LandingPageBannerForm from "@/app/components/vendorDashboard/vendor/landing-page/LandingPageBannerForm";
import LandingPageCategoriesForm from "@/app/components/vendorDashboard/vendor/landing-page/LandingPageCategoriesForm";
import LandingPageFaqForm from "@/app/components/vendorDashboard/vendor/landing-page/LandingPageFaqForm";
import LandingPageFeaturedForm from "@/app/components/vendorDashboard/vendor/landing-page/LandingPageFeaturedForm";
import LandingPageHeroForm from "@/app/components/vendorDashboard/vendor/landing-page/LandingPageHeroForm";
import LandingPageNewsletterForm from "@/app/components/vendorDashboard/vendor/landing-page/LandingPageNewsletterForm";
import LandingPageProductGridForm from "@/app/components/vendorDashboard/vendor/landing-page/LandingPageProductGridForm";
import LandingPageTextImageForm from "@/app/components/vendorDashboard/vendor/landing-page/LandingPageTextImageForm";
import {
  landingPageProblemText,
  type LandingPageProblem,
} from "@/app/helpers/dashboard/landingPageProblems";
import { ownHeroPhoto } from "@/app/helpers/global/ownHeroPhoto";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { DraftSection, LandingPage } from "@/app/lib/dashboard/landingPage";
import type { ItemPlaces, SectionFormFields } from "@/app/lib/dashboard/landingPageForm";
import type { StorePageData } from "@/app/lib/global/storeSections/storePageData";

type LandingPageSectionFormProps = {
  section: DraftSection;
  /** The problems the form may show now. */
  problems: LandingPageProblem[];
  /** What Laravel refused of this section. */
  refusedFields: (string | null)[];
  page: LandingPage;
  pageData: StorePageData;
  /** The page is read-only. */
  disabled: boolean;
  onPropsChange: (props: DraftSection["props"]) => void;
  onQuestionsArrange: (places: ItemPlaces) => void;
  onLeaveField: (field: string) => void;
};

/*
  The form of the selected section. The draft itself is the form's state:
  every keystroke goes into it, right or wrong, and the preview follows.
*/
export default function LandingPageSectionForm({
  section,
  problems,
  refusedFields,
  page,
  pageData,
  disabled,
  onPropsChange,
  onQuestionsArrange,
  onLeaveField,
}: LandingPageSectionFormProps) {
  const messages = useTranslation("landingPage.problems");
  const refused = useTranslation("landingPage.refused");
  const locale = useLocale();

  /* A pick that was refused says which kind of thing to change. */
  function refusedText(field: string): string {
    if (field === "product_ids") return refused.products;
    if (field === "category_ids") return refused.categories;
    return field === "image_key" ? refused.photo : refused.field;
  }

  const form: SectionFormFields = {
    sectionId: section.id,
    disabled,
    errorOf: (field) => {
      const problem = problems.find((candidate) => candidate.field === field);
      if (problem) return landingPageProblemText(messages, problem, locale);
      return refusedFields.includes(field) ? refusedText(field) : undefined;
    },
    onLeave: onLeaveField,
  };

  switch (section.type) {
    case "hero":
      return (
        <LandingPageHeroForm
          form={form}
          data={section.props}
          photos={pageData.photos}
          heroPhoto={ownHeroPhoto(page.store)}
          onChange={(change) => onPropsChange({ ...section.props, ...change })}
        />
      );
    case "banner":
      return (
        <LandingPageBannerForm
          form={form}
          data={section.props}
          onChange={(change) => onPropsChange({ ...section.props, ...change })}
        />
      );
    case "text_image":
      return (
        <LandingPageTextImageForm
          form={form}
          data={section.props}
          photos={pageData.photos}
          onChange={(change) => onPropsChange({ ...section.props, ...change })}
        />
      );
    case "newsletter_cta":
      return (
        <LandingPageNewsletterForm
          form={form}
          data={section.props}
          storeName={page.store.name}
          onChange={(change) => onPropsChange({ ...section.props, ...change })}
        />
      );
    case "featured_products":
      return (
        <LandingPageFeaturedForm
          form={form}
          data={section.props}
          products={pageData.products}
          hiddenProducts={page.hidden_products}
          onChange={(change) => onPropsChange({ ...section.props, ...change })}
        />
      );
    case "product_grid":
      return (
        <LandingPageProductGridForm
          form={form}
          data={section.props}
          onChange={(change) => onPropsChange({ ...section.props, ...change })}
        />
      );
    case "categories_grid":
      return (
        <LandingPageCategoriesForm
          form={form}
          data={section.props}
          categories={pageData.categories}
          unusedCategories={page.unused_categories}
          onChange={(change) => onPropsChange({ ...section.props, ...change })}
        />
      );
    case "faq":
      return (
        <LandingPageFaqForm
          form={form}
          data={section.props}
          onArrange={onQuestionsArrange}
          onChange={(change) => onPropsChange({ ...section.props, ...change })}
        />
      );
  }
}
