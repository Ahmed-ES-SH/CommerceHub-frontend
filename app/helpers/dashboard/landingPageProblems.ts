import { countCharacters } from "@/app/helpers/global/countCharacters";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import type { DraftSection } from "@/app/lib/dashboard/landingPage";
import type { Locale } from "@/app/lib/global/locales";
import { storeSectionLimits as limits } from "@/app/lib/global/storeSections/storeSectionLimits";
import { isInternalLink } from "@/app/lib/global/storeSections/storeSectionSchemas";
import type { Messages } from "@/app/lib/global/translations";

/*
  What is still wrong with a section of the draft (build notes 19, "Forms for
  each section"), in the order of its fields. It reads the same limits as the
  schemas, and is stricter than the storefront in one place: a button needs
  both its label and its link, in a banner too.
*/

type ProblemMessages = Messages["landingPage"]["problems"];
type PlainMessage = Exclude<keyof ProblemMessages, "tooLong">;

/** `field` is the path inside the props, such as "heading" or "items.2.answer". */
export type LandingPageProblem =
  | { field: string; message: PlainMessage }
  | { field: string; message: "tooLong"; limit: number };

type ButtonProps = { cta_label: string | null; cta_href: string | null };

/** `missing` is left out for an optional text. */
function textProblems(
  field: string,
  text: string | null,
  limit: number,
  missing?: PlainMessage,
): LandingPageProblem[] {
  const count = countCharacters(text);
  if (count === 0) return missing ? [{ field, message: missing }] : [];
  return count > limit ? [{ field, message: "tooLong", limit }] : [];
}

/** The button of a hero or a banner; an empty pair is no button, and fine. */
export function buttonProblems(
  button: ButtonProps,
  { cta_label: labelLimit, cta_href: linkLimit }: { cta_label: number; cta_href: number },
): LandingPageProblem[] {
  const hasLabel = countCharacters(button.cta_label) > 0;
  const link = button.cta_href?.trim() ?? "";
  const problems = textProblems(
    "cta_label",
    button.cta_label,
    labelLimit,
    link ? "labelMissing" : undefined,
  );
  if (!link && hasLabel) problems.push({ field: "cta_href", message: "linkMissing" });
  if (link && !isInternalLink(link)) problems.push({ field: "cta_href", message: "linkOutside" });
  problems.push(...textProblems("cta_href", link, linkLimit));
  return problems;
}

function pickProblems(field: string, picks: string[], missing: PlainMessage): LandingPageProblem[] {
  return picks.length === 0 ? [{ field, message: missing }] : [];
}

export function landingPageProblems({ type, props }: DraftSection): LandingPageProblem[] {
  switch (type) {
    case "hero":
      return [
        ...textProblems("heading", props.heading, limits.hero.heading, "headline"),
        ...textProblems("subheading", props.subheading, limits.hero.subheading, "shortText"),
        ...buttonProblems(props, limits.hero),
      ];
    case "featured_products":
      return [
        ...textProblems("heading", props.heading, limits.featured_products.heading, "heading"),
        ...pickProblems("product_ids", props.product_ids, "products"),
      ];
    case "product_grid":
      return [
        ...textProblems("heading", props.heading, limits.product_grid.heading, "heading"),
        ...textProblems("lede", props.lede, limits.product_grid.lede),
      ];
    case "categories_grid":
      return [
        ...textProblems("heading", props.heading, limits.categories_grid.heading),
        ...pickProblems("category_ids", props.category_ids, "categories"),
      ];
    case "banner":
      return [
        ...textProblems("text", props.text, limits.banner.text, "text"),
        ...buttonProblems(props, limits.banner),
      ];
    case "text_image":
      return [
        ...textProblems("heading", props.heading, limits.text_image.heading),
        ...textProblems("body", props.body, limits.text_image.body, "text"),
      ];
    case "faq":
      return [
        ...textProblems("heading", props.heading, limits.faq.heading),
        ...(props.items.length === 0 ? [{ field: "items", message: "questions" } as const] : []),
        ...props.items.flatMap((item, index) => [
          ...textProblems(`items.${index}.question`, item.question, limits.faq.question, "question"),
          ...textProblems(`items.${index}.answer`, item.answer, limits.faq.answer, "answer"),
        ]),
      ];
    case "newsletter_cta":
      return [
        ...textProblems("heading", props.heading, limits.newsletter_cta.heading, "heading"),
        ...textProblems("body", props.body, limits.newsletter_cta.body, "shortText"),
        ...textProblems(
          "button_label",
          props.button_label,
          limits.newsletter_cta.button_label,
          "newsletterButton",
        ),
      ];
  }
}

/** The sentence the seller reads, from the "landingPage.problems" texts. */
export function landingPageProblemText(
  messages: ProblemMessages,
  problem: LandingPageProblem,
  locale: Locale,
): string {
  return problem.message === "tooLong"
    ? formatPlural(messages.tooLong, problem.limit, locale)
    : messages[problem.message];
}
