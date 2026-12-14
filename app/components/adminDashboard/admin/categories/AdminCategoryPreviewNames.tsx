import { categoryName } from "@/app/helpers/dashboard/adminCategoryNames";
import type { AdminCategory } from "@/app/lib/dashboard/adminTypes";
import { localeDirection, type Locale } from "@/app/lib/global/locales";

const pill =
  "inline-flex min-h-8 max-w-full items-center rounded-full px-3.5 py-1 text-[0.88rem] text-night-ink wrap-anywhere";

/* One language of the preview, as the pills of a store's filter. The typed name is the tinted one. */
export default function AdminCategoryPreviewNames({
  language,
  title,
  emptyText,
  beside,
  typed,
}: {
  language: Locale;
  title: string;
  emptyText: string;
  beside: AdminCategory[];
  typed: Pick<AdminCategory, "name" | "name_ar">;
}) {
  const typedName = categoryName(typed, language).trim();

  return (
    <div className="flex flex-col gap-1.5">
      <h3 className="text-[0.86rem] font-semibold text-ink-haze">{title}</h3>
      {beside.length === 0 && !typedName ? (
        <p className="text-[0.95rem]">{emptyText}</p>
      ) : (
        <ul lang={language} dir={localeDirection(language)} className="flex flex-wrap items-center gap-2">
          {beside.map((category) => (
            <li key={category.id} className={`${pill} bg-canvas-white font-semibold`}>
              {categoryName(category, language)}
            </li>
          ))}
          {typedName && <li className={`${pill} bg-awning-mist font-bold`}>{typedName}</li>}
        </ul>
      )}
    </div>
  );
}
