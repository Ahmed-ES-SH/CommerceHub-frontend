import StoreDirectory from "@/app/components/website/shared/StoreDirectory";
import StoresEmpty from "@/app/components/website/stores/StoresEmpty";
import StoresFilter from "@/app/components/website/stores/StoresFilter";
import StoresLede from "@/app/components/website/stores/StoresLede";
import StoresLoadFailure from "@/app/components/website/stores/StoresLoadFailure";
import StoresNearby from "@/app/components/website/stores/StoresNearby";
import StoresPagination from "@/app/components/website/stores/StoresPagination";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { isolate } from "@/app/helpers/global/isolate";
import { categoryName } from "@/app/helpers/website/categoryName";
import { findCategory, getCategories } from "@/app/helpers/website/getCategories";
import { getStores } from "@/app/helpers/website/getStores";
import type { Locale } from "@/app/lib/global/locales";
import type { CategoryTree, StoreCard, StoreList } from "@/app/lib/global/catalogTypes";

type StoresListingProps = {
  locale: Locale;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

/** With this many matches or fewer, the page also shows other stores to visit. */
const FEW_MATCHES = 2;
const NEARBY_LIMIT = 5;

/** The asked page of the list. A page past the end shows the last one. */
async function readPage(category: string | null, page: number): Promise<StoreList | null> {
  const list = await getStores({ category, page });
  if (!list || page <= list.meta.last_page) return list;
  return getStores({ category, page: list.meta.last_page });
}

/** For a filter with few matches: others to visit, from the first page of all stores. */
async function otherStores(matches: StoreList): Promise<StoreCard[]> {
  if (matches.meta.total > FEW_MATCHES) return [];
  const shown = new Set(matches.data.map((store) => store.slug));
  const all = await getStores();
  return (all?.data ?? []).filter((store) => !shown.has(store.slug)).slice(0, NEARBY_LIMIT);
}

/** The count at the end of the filter row, when there is one to give. */
function countLine(
  locale: Locale,
  list: StoreList,
  slug: string | null,
  category: CategoryTree | null,
): string | undefined {
  if (!slug) {
    return formatPlural(getTranslations(locale, "common").store.stores, list.meta.all_total, locale);
  }
  if (!category || list.meta.total === 0) return undefined;
  return formatPlural(getTranslations(locale, "directory").filter.inCategory, list.meta.total, locale, {
    total: list.meta.all_total,
    category: isolate(categoryName(locale, category)),
  });
}

/*
  The /stores directory below its heading: reads ?category= and ?page=
  (the URL is the source of truth), then shows the filter, the store rows,
  pagination, or the empty state when no store is in the category. A filter
  that leaves two stores or fewer also shows others to visit. A list that
  can't be read says so.
*/
export default async function StoresListing({ locale, searchParams }: StoresListingProps) {
  const t = getTranslations(locale, "directory");
  const query = await searchParams;
  const slug = typeof query.category === "string" && query.category ? query.category : null;
  const page = Number.parseInt(typeof query.page === "string" ? query.page : "1", 10) || 1;

  const [tree, list] = await Promise.all([getCategories(), readPage(slug, page)]);
  const categories = tree ?? [];
  const category = findCategory(categories, slug);
  const others = slug && list ? await otherStores(list) : [];
  const status = list ? countLine(locale, list, slug, category) : undefined;

  return (
    <StoreDirectory
      locale={locale}
      stores={list?.data ?? []}
      heading={{ level: 1, title: t.page.title, lede: <StoresLede locale={locale} /> }}
      filter={<StoresFilter locale={locale} categories={categories} selected={slug} status={status} />}
      empty={list ? <StoresEmpty locale={locale} category={category} /> : <StoresLoadFailure />}
      className="pt-14 pb-section max-sm:pt-10"
    >
      {list && (
        <StoresPagination
          locale={locale}
          category={slug}
          page={list.meta.current_page}
          lastPage={list.meta.last_page}
        />
      )}
      {others.length > 0 && <StoresNearby locale={locale} stores={others} />}
    </StoreDirectory>
  );
}
