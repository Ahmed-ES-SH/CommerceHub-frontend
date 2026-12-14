import { categoryActions } from "@/app/helpers/dashboard/adminCategoryActions";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { ADMIN_CATEGORY_IDS } from "@/app/lib/dashboard/adminCategoryIds";
import type { AdminCategoryAction } from "@/app/lib/dashboard/adminCategoryTypes";
import type { AdminCategory } from "@/app/lib/dashboard/adminTypes";
import { cn } from "@/app/lib/global/utils";

/* Delete, hide or show, as quiet text buttons under the others. */
export default function AdminCategoryActionButtons({
  category,
  busy,
  onAction,
}: {
  category: AdminCategory;
  busy: boolean;
  onAction: (action: AdminCategoryAction, category: AdminCategory) => void;
}) {
  const t = useTranslation("categories.actions");

  return (
    <div className="flex flex-wrap gap-x-6 border-t border-kerb-line pt-2">
      {categoryActions(category).map((action) => (
        <button
          key={action}
          id={ADMIN_CATEGORY_IDS.action(action)}
          type="button"
          disabled={busy}
          onClick={() => onAction(action, category)}
          className={cn(
            "min-h-11 cursor-pointer text-[0.95rem] font-semibold underline underline-offset-4 hover:no-underline disabled:pointer-events-none disabled:opacity-50",
            action === "delete" ? "text-error-brick" : "text-night-ink",
          )}
        >
          {t[action]}
        </button>
      ))}
    </div>
  );
}
