import ListPagination from "@/app/components/global/ListPagination";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";
import type { SearchSort } from "@/app/lib/website/searchSort";

type SearchPaginationProps = {
  locale: Locale;
  term: string;
  current: number;
  last: number;
  /** Kept in each page link, or null when every store shows. */
  store: string | null;
  sort?: SearchSort;
};

export default function SearchPagination({ locale, term, current, last, store, sort }: SearchPaginationProps) {
  const t = getTranslations(locale, "search").pagination;

  return (
    <ListPagination
      current={current}
      last={last}
      hrefFor={(page) =>
        `${routes.search(locale, term, { page, store: store ?? undefined, sort })}#results`
      }
      labels={{
        variant: "numbered",
        label: t.label,
        previous: t.previous,
        next: t.next,
        pageLabel: (page) => ({
          text: formatNumber(page, locale),
          ariaLabel: formatMessage(t.page, { page: formatNumber(page, locale) }),
        }),
      }}
    />
  );
}
