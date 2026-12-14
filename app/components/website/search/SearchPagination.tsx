import ListPagination from "@/app/components/global/ListPagination";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

type SearchPaginationProps = { locale: Locale; term: string; current: number; last: number };

export default function SearchPagination({ locale, term, current, last }: SearchPaginationProps) {
  const t = getTranslations(locale, "search").pagination;

  return (
    <ListPagination
      current={current}
      last={last}
      hrefFor={(page) => `${routes.search(locale, term, page)}#results`}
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
