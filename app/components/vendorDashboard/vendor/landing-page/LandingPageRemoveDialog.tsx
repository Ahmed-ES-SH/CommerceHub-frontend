"use client";

import ConfirmDialog from "@/app/components/global/ConfirmDialog";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { DraftSection } from "@/app/lib/dashboard/landingPage";

/*
  Removing a section asks first (build notes 19). The sentence about shoppers
  shows only for a section they can still see, and the one about products
  only where products are in play.
*/
export default function LandingPageRemoveDialog({
  section,
  published,
  onClose,
  onConfirm,
}: {
  section: DraftSection | null;
  /** Whether the section's id is in the published page. */
  published: boolean;
  onClose: () => void;
  onConfirm: () => void;
}) {
  const t = useTranslation("landingPage");

  if (!section) return null;
  const withProducts = section.type === "featured_products" || section.type === "product_grid";
  const body = [t.remove.body, published && t.remove.published, withProducts && t.remove.products]
    .filter(Boolean)
    .join(" ");

  return (
    <ConfirmDialog
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      variant="destructive"
      title={formatMessage(t.remove.title, { type: t.types[section.type].name })}
      description={body}
      confirmLabel={t.remove.confirm}
      cancelLabel={t.remove.cancel}
      closeLabel={t.picker.close}
      onConfirm={onConfirm}
    />
  );
}
