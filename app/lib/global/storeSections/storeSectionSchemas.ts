import { z } from "zod";
import { countCharacters } from "@/app/helpers/global/countCharacters";
import { storeSectionLimits as limits } from "@/app/lib/global/storeSections/storeSectionLimits";

/*
  Prop checks for each landing page section type (data-model.md, Landing
  page section): one Zod schema per type, and every prop type below is
  inferred from its schema, so a type and its check cannot drift apart.
  A section whose props fail its schema is skipped and the rest of the
  page still shows. Text is plain text with a length limit; nothing here
  is ever rendered as HTML.
  The storefront only reads pass or fail; the builder explains a failure in
  its own words (app/helpers/dashboard/landingPageProblems.ts).
  They live in lib/ rather than a page folder because the builder reuses
  them (T058).
*/

/** A trimmed text of at most `max` characters. Zod's own `max` counts an emoji as two. */
const textUpTo = (max: number) =>
  z
    .string()
    .trim()
    .refine((text) => countCharacters(text) <= max, `At most ${max} characters.`);

/** Trimmed text of 1 to `max` characters. */
const requiredText = (max: number) => textUpTo(max).refine((text) => text !== "", "Required.");

/** Text up to `max` characters; absent, null, empty or blank becomes null. */
const optionalText = (max: number) =>
  textUpTo(max)
    .nullish()
    .transform((text) => text || null);

/** A product photo key; the data model limits it to the store's photos, not to a length. */
const optionalPhotoKey = z
  .string()
  .trim()
  .nullish()
  .transform((key) => key || null);

/** Backslashes and control characters can turn an internal path into another host. */
const unsafeLinkCharacters = /\\|[\u0000-\u001F\u007F-\u009F]/;

/** A link inside CommerceHub: exactly one leading slash. */
export function isInternalLink(link: string): boolean {
  return /^\/(?!\/)/.test(link) && !unsafeLinkCharacters.test(link);
}

/** An internal link of at most `max` characters, or null when it is absent or blank. */
const internalLink = (max: number) =>
  optionalText(max).refine(
    (link) => link === null || isInternalLink(link),
    "The link starts with one slash and carries no backslashes or control characters.",
  );

export const storeSectionTypeSchema = z.enum([
  "hero",
  "featured_products",
  "product_grid",
  "categories_grid",
  "banner",
  "text_image",
  "faq",
  "newsletter_cta",
]);

/** The `{ id, type, props }` envelope around every section. */
export const storeSectionInputSchema = z.object({
  id: requiredText(64),
  type: requiredText(40),
  props: z.unknown(),
});

export const heroSectionSchema = z
  .object({
    heading: requiredText(limits.hero.heading),
    subheading: requiredText(limits.hero.subheading),
    cta_label: optionalText(limits.hero.cta_label),
    cta_href: internalLink(limits.hero.cta_href),
    image_key: optionalPhotoKey,
  })
  .superRefine((props, ctx) => {
    if ((props.cta_label === null) !== (props.cta_href === null)) {
      ctx.addIssue({
        code: "custom",
        path: ["cta_href"],
        message: "The button label and link come together.",
      });
    }
  });

/*
  The picks are product ids, not slugs: an id stays right when the seller
  renames a product, and a pick that no longer exists is dropped at render.
*/
export const featuredSectionSchema = z.object({
  heading: requiredText(limits.featured_products.heading),
  product_ids: z
    .array(z.string().trim().min(1).max(64))
    .min(1)
    .max(limits.featured_products.product_ids),
});

export const productGridSectionSchema = z.object({
  heading: requiredText(limits.product_grid.heading),
  lede: optionalText(limits.product_grid.lede),
  show_filter: z.boolean().default(true),
});

/* A heading is optional: without one the tiles stand on their own. */
export const categoriesGridSectionSchema = z.object({
  heading: optionalText(limits.categories_grid.heading),
  category_ids: z
    .array(z.string().trim().min(1).max(64))
    .min(1)
    .max(limits.categories_grid.category_ids),
});

/*
  A banner shows its text on its own: without a button label or a link the
  seller gets the line only (build notes 16), so neither one is required
  and a banner never disappears over a missing button.
*/
export const bannerSectionSchema = z.object({
  text: requiredText(limits.banner.text),
  cta_label: optionalText(limits.banner.cta_label),
  cta_href: internalLink(limits.banner.cta_href),
});

export const textImageSectionSchema = z.object({
  heading: optionalText(limits.text_image.heading),
  body: requiredText(limits.text_image.body),
  image_key: optionalPhotoKey,
  image_side: z
    .enum(["left", "right"])
    .nullish()
    .transform((side) => side ?? null),
});

export const faqSectionSchema = z.object({
  heading: optionalText(limits.faq.heading),
  items: z
    .array(
      z.object({
        question: requiredText(limits.faq.question),
        answer: requiredText(limits.faq.answer),
      }),
    )
    .min(1)
    .max(limits.faq.items),
});

export const newsletterCtaSectionSchema = z.object({
  heading: requiredText(limits.newsletter_cta.heading),
  body: requiredText(limits.newsletter_cta.body),
  button_label: requiredText(limits.newsletter_cta.button_label),
});

/*
  Each type's schema, in one place, so the registry and the builder read the
  same check and a type can never be paired with another one's schema.
*/
export const storeSectionPropsSchemas = {
  hero: heroSectionSchema,
  featured_products: featuredSectionSchema,
  product_grid: productGridSectionSchema,
  categories_grid: categoriesGridSectionSchema,
  banner: bannerSectionSchema,
  text_image: textImageSectionSchema,
  faq: faqSectionSchema,
  newsletter_cta: newsletterCtaSectionSchema,
} as const;

export type StoreSectionType = z.infer<typeof storeSectionTypeSchema>;

/** Whether a name from the API is one of the section types this app knows. */
export function isSectionType(type: string): type is StoreSectionType {
  return Object.hasOwn(storeSectionPropsSchemas, type);
}

/** The checked props of each type, keyed by the type, as the sections read them. */
export type StoreSectionPropsByType = {
  [K in StoreSectionType]: z.infer<(typeof storeSectionPropsSchemas)[K]>;
};
export type HeroSectionProps = z.infer<typeof heroSectionSchema>;
export type FeaturedSectionProps = z.infer<typeof featuredSectionSchema>;
export type ProductGridSectionProps = z.infer<typeof productGridSectionSchema>;
export type CategoriesGridSectionProps = z.infer<typeof categoriesGridSectionSchema>;
export type BannerSectionProps = z.infer<typeof bannerSectionSchema>;
export type TextImageSectionProps = z.infer<typeof textImageSectionSchema>;
export type FaqSectionProps = z.infer<typeof faqSectionSchema>;
export type NewsletterCtaSectionProps = z.infer<typeof newsletterCtaSectionSchema>;
