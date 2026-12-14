import ListPagination from "@/app/components/global/ListPagination";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

type StoresPaginationProps = {
  locale: Locale;
  /** The ?category= slug to keep while paging, or null. */
  category: string | null;
  page: number;
  lastPage: number;
};

export default function StoresPagination({ locale, category, page, lastPage }: StoresPaginationProps) {
  const t = getTranslations(locale, "directory").pagination;

  const hrefFor = (target: number) => {
    const query = new URLSearchParams();
    if (category) query.set("category", category);
    if (target > 1) query.set("page", String(target));
    const search = query.toString();
    return search ? `${routes.stores(locale)}?${search}` : routes.stores(locale);
  };

  return (
    <ListPagination
      current={page}
      last={lastPage}
      hrefFor={hrefFor}
      labels={{
        variant: "compact",
        label: t.label,
        previous: t.previous,
        next: t.next,
        status: formatMessage(t.status, {
          page: formatNumber(page, locale),
          total: formatNumber(lastPage, locale),
        }),
      }}
    />
  );
}
