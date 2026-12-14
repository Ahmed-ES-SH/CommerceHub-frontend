import Image from "next/image";
import AdminCategoryEditButton from "@/app/components/adminDashboard/admin/categories/AdminCategoryEditButton";
import AdminCategoryHiddenBadge from "@/app/components/adminDashboard/admin/categories/AdminCategoryHiddenBadge";
import AdminCategoryName from "@/app/components/adminDashboard/admin/categories/AdminCategoryName";
import { categoryLanguages } from "@/app/helpers/dashboard/adminCategoryNames";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { adminCategoryPhoto } from "@/app/lib/dashboard/adminCategoryPhotos";
import type { AdminCategory } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";

/* The tinted top of a panel. Only the six fixed main categories have a photo. */
export default function AdminCategoryBand({
  locale,
  main,
  titleId,
  busy,
  onEdit,
}: {
  locale: Locale;
  main: AdminCategory;
  titleId: string;
  busy: boolean;
  onEdit: (category: AdminCategory) => void;
}) {
  const t = useTranslation("categories.counts");
  const [own, other] = categoryLanguages(locale);
  const photo = adminCategoryPhoto(main.slug);

  return (
    <div
      className={cn(
        "flex items-center gap-4 bg-awning-mist p-5 max-sm:gap-3 max-sm:p-4",
        main.is_active ? "text-night-ink" : "text-dusk-ink",
      )}
    >
      {photo && (
        <Image
          src={photo}
          alt=""
          width={72}
          height={72}
          className="size-[72px] flex-none rounded-xl object-cover max-sm:size-14"
        />
      )}
      <div className="grid min-w-0 flex-1 items-center gap-x-4 gap-y-1 sm:grid-cols-[fit-content(60%)_minmax(0,1fr)]">
        <div className="flex min-w-0 flex-wrap items-center gap-x-2.5 gap-y-1">
          <h3 id={titleId} className="min-w-0 font-heading text-[1.15rem] leading-snug font-extrabold [font-stretch:115%]">
            <AdminCategoryName category={main} language={own} />
          </h3>
          {!main.is_active && <AdminCategoryHiddenBadge />}
        </div>
        <AdminCategoryName
          category={main}
          language={other}
          className="text-[1.1rem] font-bold max-sm:justify-self-start sm:col-start-2 sm:row-span-2 sm:row-start-1 sm:justify-self-end"
        />
        <p className="tnum text-[0.9rem] font-semibold text-dusk-ink sm:col-start-1">
          {formatPlural(t.products, main.product_count, locale)}
        </p>
      </div>
      <AdminCategoryEditButton locale={locale} category={main} busy={busy} onEdit={onEdit} />
    </div>
  );
}
