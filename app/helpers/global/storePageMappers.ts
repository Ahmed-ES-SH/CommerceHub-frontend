import { pickImageUrl } from "@/app/helpers/global/pickImageUrl";
import type { DraftSection } from "@/app/lib/dashboard/landingPage";
import type { ImageResource } from "@/app/lib/global/catalogTypes";
import {
  isSectionType,
  storeSectionInputSchema,
  storeSectionPropsSchemas,
  type StoreSectionType,
} from "@/app/lib/global/storeSections/storeSectionSchemas";
import type { ApiPagePhoto } from "@/app/lib/website/catalogSchemas";

/*
  How a landing page's sections and photos map between Laravel and the
  frontend, for the storefront and the builder, on the server and in the
  browser. Ids are integers in Laravel and strings here. Laravel leaves an
  empty optional field out (data-model.md §StorePage, "Stored form"); here
  it is null.
*/

/** One section as Laravel takes and stores it. */
export type ApiSection = {
  id: string;
  type: StoreSectionType;
  props: Record<string, string | boolean | number[] | { question: string; answer: string }[] | undefined>;
};

const PHOTO_SIZE = "800";

function stringIds(ids: unknown): unknown {
  return Array.isArray(ids) ? ids.map((id) => (typeof id === "number" ? String(id) : id)) : ids;
}

/** The props with their picks as strings; the section's own schema then judges them. */
function frontendProps(props: unknown): unknown {
  if (typeof props !== "object" || props === null) return props;
  const picks = props as { product_ids?: unknown; category_ids?: unknown };
  return {
    ...picks,
    product_ids: stringIds(picks.product_ids),
    category_ids: stringIds(picks.category_ids),
  };
}

/** Laravel's sections, typed and checked. An unknown type or props that fail are skipped. */
export function toDraftSections(sections: readonly unknown[]): DraftSection[] {
  return sections.flatMap((raw): DraftSection[] => {
    const section = storeSectionInputSchema.safeParse(raw);
    if (!section.success) return [];
    const { id, type, props } = section.data;
    if (!isSectionType(type)) return [];
    const parsed = storeSectionPropsSchemas[type].safeParse(frontendProps(props));
    return parsed.success ? [{ id, type, props: parsed.data } as DraftSection] : [];
  });
}

/** A required text, trimmed. */
const sentText = (text: string) => text.trim();

/** An optional text: trimmed, and left out when nothing is left. */
const optionalSentText = (text: string | null) => text?.trim() || undefined;

/* Field by field, so only what Laravel stores is sent. */
function storedProps({ type, props }: DraftSection): ApiSection["props"] {
  switch (type) {
    case "hero":
      return {
        heading: sentText(props.heading),
        subheading: sentText(props.subheading),
        cta_label: optionalSentText(props.cta_label),
        cta_href: optionalSentText(props.cta_href),
        image_key: optionalSentText(props.image_key),
      };
    case "featured_products":
      return { heading: sentText(props.heading), product_ids: props.product_ids.map(Number) };
    case "product_grid":
      return {
        heading: sentText(props.heading),
        lede: optionalSentText(props.lede),
        show_filter: props.show_filter,
      };
    case "categories_grid":
      return {
        heading: optionalSentText(props.heading),
        category_ids: props.category_ids.map(Number),
      };
    case "banner":
      return {
        text: sentText(props.text),
        cta_label: optionalSentText(props.cta_label),
        cta_href: optionalSentText(props.cta_href),
      };
    case "text_image": {
      const imageKey = optionalSentText(props.image_key);
      return {
        heading: optionalSentText(props.heading),
        body: sentText(props.body),
        image_key: imageKey,
        image_side: imageKey ? (props.image_side ?? undefined) : undefined,
      };
    }
    case "faq":
      return {
        heading: optionalSentText(props.heading),
        items: props.items.map((item) => ({
          question: sentText(item.question),
          answer: sentText(item.answer),
        })),
      };
    case "newsletter_cta":
      return {
        heading: sentText(props.heading),
        body: sentText(props.body),
        button_label: sentText(props.button_label),
      };
  }
}

/** The sections as Laravel stores them. It doesn't judge them: Laravel does. */
export function toApiSections(sections: readonly DraftSection[]): ApiSection[] {
  return sections.map((section) => ({
    id: section.id,
    type: section.type,
    props: storedProps(section),
  }));
}

/** Equal for two drafts that Laravel would store as the same one. */
export function draftKey(sections: readonly DraftSection[]): string {
  return JSON.stringify(toApiSections(sections));
}

/** A page photo as a section finds it: its `id` is the `image_key` that the section stores. */
export function toPagePhoto(photo: ApiPagePhoto, index: number): ImageResource {
  return {
    id: photo.image_key,
    url: pickImageUrl(photo.urls, PHOTO_SIZE),
    alt_text: photo.alt_text ?? photo.product_name ?? "",
    width: photo.width,
    height: photo.height,
    sort_order: index,
  };
}
