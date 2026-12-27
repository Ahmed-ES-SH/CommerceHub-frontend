/*
  The limits of each landing page section (data-model.md, Landing page
  section), written once: the schemas check with them and the builder counts
  and explains with them. Text limits are characters after trimming, counted
  by countCharacters (app/helpers/global).
*/
export const storeSectionLimits = {
  hero: { heading: 80, subheading: 240, cta_label: 40, cta_href: 500 },
  featured_products: { heading: 60, product_ids: 8 },
  product_grid: { heading: 60, lede: 200 },
  categories_grid: { heading: 120, category_ids: 12 },
  banner: { text: 200, cta_label: 40, cta_href: 500 },
  text_image: { heading: 120, body: 2000 },
  faq: { heading: 120, items: 20, question: 200, answer: 1000 },
  newsletter_cta: { heading: 60, body: 240, button_label: 30 },
} as const;
