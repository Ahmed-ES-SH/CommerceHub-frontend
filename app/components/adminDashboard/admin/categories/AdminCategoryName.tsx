import { categoryName } from "@/app/helpers/dashboard/adminCategoryNames";
import type { AdminCategory } from "@/app/lib/dashboard/adminTypes";
import { localeDirection, type Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";

/* A category's name in one language. It carries that language, because both stand on every page. */
export default function AdminCategoryName({
  category,
  language,
  className,
}: {
  category: Pick<AdminCategory, "name" | "name_ar">;
  language: Locale;
  className?: string;
}) {
  return (
    <span lang={language} dir={localeDirection(language)} className={cn("wrap-anywhere", className)}>
      {categoryName(category, language)}
    </span>
  );
}
