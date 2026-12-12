import PillLink from "@/app/components/website/shared/PillLink";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/website/routes";

type StoresPaginationProps = {
  locale: Locale;
  /** The ?category= slug to keep while paging, or null. */
  category: string | null;
  page: number;
  lastPage: number;
};

/*
  Previous and next line pills with "Page 2 of 3" between them, under the
  directory. Renders nothing while every store fits on one page.
*/
export default function StoresPagination({ locale, category, page, lastPage }: StoresPaginationProps) {
  if (lastPage <= 1) return null;
  const t = getTranslations(locale, "directory").pagination;

  const hrefFor = (target: number) => {
    const query = new URLSearchParams();
    if (category) query.set("category", category);
    if (target > 1) query.set("page", String(target));
    const search = query.toString();
    return search ? `${routes.stores(locale)}?${search}` : routes.stores(locale);
  };

  return (
    <nav aria-label={t.label} className="mt-8 grid grid-cols-[1fr_auto_1fr] items-center gap-4">
      <div>
        {page > 1 && (
          <PillLink variant="lineSmall" href={hrefFor(page - 1)} rel="prev">
            {t.previous}
          </PillLink>
        )}
      </div>
      <p className="tnum text-[0.92rem] text-dusk-ink">
        {formatMessage(t.status, {
          page: formatNumber(page, locale),
          total: formatNumber(lastPage, locale),
        })}
      </p>
      <div className="justify-self-end">
        {page < lastPage && (
          <PillLink variant="lineSmall" href={hrefFor(page + 1)} rel="next">
            {t.next}
          </PillLink>
        )}
      </div>
    </nav>
  );
}
