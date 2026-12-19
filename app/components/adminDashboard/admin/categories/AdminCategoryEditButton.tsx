import { Pencil } from "lucide-react";
import { categoryName } from "@/app/helpers/dashboard/adminCategoryNames";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { ADMIN_CATEGORY_IDS } from "@/app/lib/dashboard/adminCategoryIds";
import type { AdminCategory } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";

export default function AdminCategoryEditButton({
  locale,
  category,
  busy,
  onEdit,
}: {
  locale: Locale;
  category: AdminCategory;
  busy: boolean;
  onEdit: (category: AdminCategory) => void;
}) {
  const t = useTranslation("categories.list");

  return (
    <button
      id={ADMIN_CATEGORY_IDS.edit(category.id)}
      type="button"
      aria-haspopup="dialog"
      disabled={busy}
      onClick={() => onEdit(category)}
      aria-label={formatMessage(t.editNamed, { name: isolate(categoryName(category, locale)) })}
      className="inline-flex size-10 scroll-mt-40 cursor-pointer items-center justify-center rounded-full text-night-ink transition-colors duration-150 hover:bg-pavement-deep disabled:pointer-events-none disabled:opacity-50 pointer-coarse:size-11"
    >
      <Pencil className="size-[1.1rem]" aria-hidden="true" focusable="false" />
    </button>
  );
}
