import { EyeOff } from "lucide-react";
import { categoryName } from "@/app/helpers/dashboard/adminCategoryNames";
import type { AdminCategory } from "@/app/lib/dashboard/adminTypes";
import { localeDirection, type Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";

const pill =
  "inline-flex min-h-8 max-w-full items-center gap-1.5 rounded-full border px-3.5 py-1 text-[0.88rem] wrap-anywhere";

/*
  One language of the preview, as the pills of a store's filter. The typed
  name is the tinted one, or dashed when shoppers don't see the category.
*/
export default function AdminCategoryPreviewNames({
  language,
  title,
  emptyText,
  beside,
  typed,
  isUnseen,
}: {
  language: Locale;
  title: string;
  emptyText: string;
  beside: AdminCategory[];
  typed: Pick<AdminCategory, "name" | "name_ar">;
  isUnseen: boolean;
}) {
  const typedName = categoryName(typed, language).trim();

  return (
    <div className="flex flex-col gap-1.5">
      <h4 className="text-[0.86rem] font-semibold text-dusk-ink">{title}</h4>
      {beside.length === 0 && !typedName ? (
        <p className="text-[0.95rem]">{emptyText}</p>
      ) : (
        <ul lang={language} dir={localeDirection(language)} className="flex flex-wrap items-center gap-2">
          {beside.map((category) => (
            <li key={category.id} className={cn(pill, "border-kerb-line font-medium")}>
              {categoryName(category, language)}
            </li>
          ))}
          {typedName && (
            <li
              className={cn(
                pill,
                "font-bold",
                isUnseen ? "border-dashed border-dusk-ink text-dusk-ink" : "border-awning-mist bg-awning-mist",
              )}
            >
              {isUnseen && <EyeOff className="size-3.5 flex-none" aria-hidden="true" focusable="false" />}
              {typedName}
            </li>
          )}
        </ul>
      )}
    </div>
  );
}
