import { buttonProblems } from "@/app/helpers/dashboard/landingPageProblems";
import type { DraftSection } from "@/app/lib/dashboard/landingPage";
import { storeSectionLimits } from "@/app/lib/global/storeSections/storeSectionLimits";

/*
  A button shows only when both its fields are right (build notes 19). The
  storefront's check refuses the whole section over half a button, so without
  this a hero would vanish from the preview while the seller types its label.
*/
export function landingPagePreviewProps(section: DraftSection): DraftSection["props"] {
  if (section.type !== "hero" && section.type !== "banner") return section.props;
  const { cta_label: labelLimit } = storeSectionLimits[section.type];
  if (buttonProblems(section.props, labelLimit).length === 0) return section.props;
  return { ...section.props, cta_label: null, cta_href: null };
}
