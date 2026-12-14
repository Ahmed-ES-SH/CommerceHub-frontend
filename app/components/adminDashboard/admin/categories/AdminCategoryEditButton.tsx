import PillButton from "@/app/components/global/PillButton";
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
    <PillButton
      id={ADMIN_CATEGORY_IDS.edit(category.id)}
      variant="lineSmall"
      disabled={busy}
      onClick={() => onEdit(category)}
      aria-label={formatMessage(t.editNamed, { name: isolate(categoryName(category, locale)) })}
      className="min-h-11 scroll-mt-40"
    >
      {t.edit}
    </PillButton>
  );
}
