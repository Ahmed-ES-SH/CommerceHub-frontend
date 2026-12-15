import { Archive, ExternalLink, Eye, Pencil, Star, Trash2 } from "lucide-react";
import type { MenuRow } from "@/app/components/ui/Menu";
import type { VendorProductSummary } from "@/app/lib/dashboard/vendorTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

const ICON = { className: "size-5", focusable: false } as const;

type MenuTexts = {
  edit: string;
  viewDetails: string;
  viewInStore: string;
  nominate: string;
  archive: string;
  delete: string;
};

/*
  The rows of a product's "More" menu (build notes 5). A suspended store may
  only look, so it gets one row. The edit page is the product form of T037.
*/
export function vendorProductMenuRows({
  locale,
  product,
  storeSlug,
  readOnly,
  texts,
  onArchive,
  onDelete,
  onNominate,
}: {
  locale: Locale;
  product: VendorProductSummary;
  storeSlug: string;
  readOnly: boolean;
  texts: MenuTexts;
  onArchive: (product: VendorProductSummary) => void;
  onDelete: (product: VendorProductSummary) => void;
  onNominate: (product: VendorProductSummary) => void;
}): MenuRow[] {
  const editHref = routes.vendor.product(locale, product.id);

  if (readOnly) {
    return [{ id: "details", label: texts.viewDetails, icon: <Eye {...ICON} />, href: editHref }];
  }

  const rows: MenuRow[] = [{ id: "edit", label: texts.edit, icon: <Pencil {...ICON} />, href: editHref }];

  // A draft or an archived product has no page in the store to look at.
  if (product.status === "active") {
    rows.push({
      id: "view",
      label: texts.viewInStore,
      icon: <ExternalLink {...ICON} />,
      href: routes.product(locale, storeSlug, product.slug),
    });
    // A product that was not chosen may be nominated again.
    if (product.featured_status === "none" || product.featured_status === "rejected") {
      rows.push({
        id: "nominate",
        label: texts.nominate,
        icon: <Star {...ICON} />,
        onSelect: () => onNominate(product),
      });
    }
  }
  if (product.status !== "archived") {
    rows.push({
      id: "archive",
      label: texts.archive,
      icon: <Archive {...ICON} />,
      onSelect: () => onArchive(product),
    });
  }
  rows.push({
    id: "delete",
    label: texts.delete,
    icon: <Trash2 {...ICON} />,
    onSelect: () => onDelete(product),
    divider: true,
    className: "text-error-brick",
  });
  return rows;
}
