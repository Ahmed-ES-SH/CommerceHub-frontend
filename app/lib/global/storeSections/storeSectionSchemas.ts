import { z } from "zod";

/*
  Prop checks for each landing page section type (data-model.md, Landing
  page section): one Zod schema per type, and every prop type below is
  inferred from its schema, so a type and its check cannot drift apart.
  A section whose props fail its schema is skipped and the rest of the
  page still shows. Text is plain text with a length limit; nothing here
  is ever rendered as HTML.
  The messages are for the builder (T059), which turns an issue path into
  its own translated field error; the storefront only reads pass or fail.
  They live in lib/ rather than a page folder because the builder reuses
  them (T058).
*/

/** Trimmed text of 1 to `max` characters. */
const requiredText = (max: number) => z.string().trim().min(1).max(max);

/** Text up to `max` characters; absent, null, empty or blank becomes null. */
const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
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

/** A link inside CommerceHub: exactly one leading slash, never empty. */
const internalLink = z
  .string()
  .trim()
  .nullish()
  .transform((link) => link || null)
  .refine(
    (link) => link === null || (/^\/(?!\/)/.test(link) && !unsafeLinkCharacters.test(link)),
    "The link starts with one slash and carries no backslashes or control characters.",
  );

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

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
    heading: requiredText(80),
    subheading: requiredText(240),
    cta_label: optionalText(40),
    cta_href: internalLink,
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

export const featuredSectionSchema = z.object({
  heading: requiredText(60),
  lede: optionalText(200),
  product_slugs: z.array(z.string().trim().max(120).regex(SLUG)).min(1).max(8),
});

export const productGridSectionSchema = z.object({
  heading: requiredText(60),
  lede: optionalText(200),
  show_filter: z.boolean().default(true),
});

export const categoriesGridSectionSchema = z.object({
  heading: requiredText(120),
  category_ids: z.array(z.string().trim().min(1).max(64)).min(1).max(12),
});

/*
  A banner shows its text on its own: without a button label or a link the
  seller gets the line only (build notes 16), so neither one is required
  and a banner never disappears over a missing button.
*/
export const bannerSectionSchema = z.object({
  text: requiredText(200),
  cta_label: optionalText(40),
  cta_href: internalLink,
});

export const textImageSectionSchema = z.object({
  heading: optionalText(120),
  body: requiredText(2000),
  image_key: optionalPhotoKey,
  image_side: z
    .enum(["left", "right"])
    .nullish()
    .transform((side) => side ?? null),
});

export const faqSectionSchema = z.object({
  heading: optionalText(120),
  items: z
    .array(
      z.object({
        question: requiredText(200),
        answer: requiredText(1000),
      }),
    )
    .min(1)
    .max(20),
});

export const newsletterCtaSectionSchema = z.object({
  heading: requiredText(60),
  body: requiredText(240),
  button_label: requiredText(30),
});

export type StoreSectionType = z.infer<typeof storeSectionTypeSchema>;
export type StoreSectionInput = z.infer<typeof storeSectionInputSchema>;
export type HeroSectionProps = z.infer<typeof heroSectionSchema>;
export type FeaturedSectionProps = z.infer<typeof featuredSectionSchema>;
export type ProductGridSectionProps = z.infer<typeof productGridSectionSchema>;
export type CategoriesGridSectionProps = z.infer<typeof categoriesGridSectionSchema>;
export type BannerSectionProps = z.infer<typeof bannerSectionSchema>;
export type TextImageSectionProps = z.infer<typeof textImageSectionSchema>;
export type FaqSectionProps = z.infer<typeof faqSectionSchema>;
export type NewsletterCtaSectionProps = z.infer<typeof newsletterCtaSectionSchema>;
