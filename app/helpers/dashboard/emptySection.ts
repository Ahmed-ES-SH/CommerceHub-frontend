import type { DraftSection } from "@/app/lib/dashboard/landingPage";
import type { StoreSectionType } from "@/app/lib/global/storeSections/storeSectionSchemas";

/*
  A new section starts empty, and the schemas say what is still missing. The
  builder shows a dashed place for it in the preview until its form is
  filled in (build notes 19).
*/
export function newSection(type: StoreSectionType): DraftSection {
  const id = crypto.randomUUID();
  switch (type) {
    case "hero":
      return {
        id,
        type,
        props: { heading: "", subheading: "", cta_label: null, cta_href: null, image_key: null },
      };
    case "featured_products":
      return { id, type, props: { heading: "", lede: null, product_ids: [] } };
    case "product_grid":
      return { id, type, props: { heading: "", lede: null, show_filter: true } };
    case "categories_grid":
      return { id, type, props: { heading: null, category_ids: [] } };
    case "banner":
      return { id, type, props: { text: "", cta_label: null, cta_href: null } };
    case "text_image":
      return { id, type, props: { heading: null, body: "", image_key: null, image_side: "left" } };
    case "faq":
      return { id, type, props: { heading: null, items: [] } };
    case "newsletter_cta":
      return { id, type, props: { heading: "", body: "", button_label: "" } };
  }
}
