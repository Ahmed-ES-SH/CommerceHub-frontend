import type {
  FeaturedSectionProps,
  HeroSectionProps,
  NewsletterSectionProps,
  ProductGridSectionProps,
  StoreSectionInput,
  TextSectionProps,
} from "@/app/lib/website/types";

/*
  Prop checks for each landing page section type (spec 5.2: each section
  type has a schema). A parser returns typed props, or null when the props
  do not pass, and the section is then skipped. Text is plain text with a
  length limit; nothing here is ever rendered as HTML.
  The checks mirror the Laravel rules; swap them for Zod schemas when Zod
  joins the project.
*/

type Fields = Record<string, unknown>;

function isFields(value: unknown): value is Fields {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/** Non-empty text up to `max` characters, trimmed; undefined when invalid. */
function text(value: unknown, max: number): string | undefined {
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim();
  return trimmed && trimmed.length <= max ? trimmed : undefined;
}

/** Optional text: null when absent or empty, undefined when invalid. */
function optionalText(value: unknown, max: number): string | null | undefined {
  if (value === null || value === undefined || value === "") return null;
  return text(value, max);
}

/** A list of 1..maxItems valid texts; undefined when any item fails. */
function textList(value: unknown, max: number, maxItems: number): string[] | undefined {
  if (!Array.isArray(value) || value.length === 0 || value.length > maxItems) return undefined;
  const items = value.map((item) => text(item, max));
  return items.every((item): item is string => item !== undefined) ? items : undefined;
}

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function parseHero(props: unknown): HeroSectionProps | null {
  if (!isFields(props)) return null;
  const headline = text(props.headline, 80);
  const subtext = text(props.subtext, 240);
  return headline && subtext ? { headline, subtext } : null;
}

export function parseFeatured(props: unknown): FeaturedSectionProps | null {
  if (!isFields(props)) return null;
  const heading = text(props.heading, 60);
  const lede = optionalText(props.lede, 200);
  const slugs = textList(props.product_slugs, 120, 8);
  if (!heading || lede === undefined || !slugs || !slugs.every((slug) => SLUG.test(slug))) return null;
  return { heading, lede, product_slugs: slugs };
}

export function parseProductGrid(props: unknown): ProductGridSectionProps | null {
  if (!isFields(props)) return null;
  const heading = text(props.heading, 60);
  const lede = optionalText(props.lede, 200);
  if (!heading || lede === undefined || typeof props.show_filter !== "boolean") return null;
  return { heading, lede, show_filter: props.show_filter };
}

export function parseText(props: unknown): TextSectionProps | null {
  if (!isFields(props)) return null;
  const heading = text(props.heading, 60);
  const paragraphs = textList(props.paragraphs, 1200, 6);
  return heading && paragraphs ? { heading, paragraphs } : null;
}

export function parseNewsletter(props: unknown): NewsletterSectionProps | null {
  if (!isFields(props)) return null;
  const heading = text(props.heading, 60);
  const body = text(props.body, 240);
  const buttonLabel = text(props.button_label, 30);
  return heading && body && buttonLabel ? { heading, body, button_label: buttonLabel } : null;
}

/** The `{ id, type, props }` envelope; null when it is malformed. */
export function parseSectionInput(value: unknown): StoreSectionInput | null {
  if (!isFields(value)) return null;
  const id = text(value.id, 64);
  const type = text(value.type, 40);
  return id && type ? { id, type, props: value.props } : null;
}
