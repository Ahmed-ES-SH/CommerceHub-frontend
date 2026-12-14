import StoreDirectory from "@/app/components/website/shared/StoreDirectory";
import StoresEmpty from "@/app/components/website/stores/StoresEmpty";
import StoresFilter from "@/app/components/website/stores/StoresFilter";
import StoresPagination from "@/app/components/website/stores/StoresPagination";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { isolate } from "@/app/helpers/global/isolate";
import { getCategories } from "@/app/helpers/website/getCategories";
import { getStoreProducts } from "@/app/helpers/website/getStoreProducts";
import { getStores } from "@/app/helpers/website/getStores";
import type { Locale } from "@/app/lib/global/locales";
import type { CategoryTree, StoreCard } from "@/app/lib/global/catalogTypes";

type StoresListingProps = {
  locale: Locale;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

type Listing = { stores: StoreCard[]; matched: number; total: number; page: number; lastPage: number };

/** Every page of GET /stores, in street order. */
async function everyStore() {
  const first = await getStores(1);
  const rest = await Promise.all(
    Array.from({ length: first.meta.last_page - 1 }, (_, index) => getStores(index + 2)),
  );
  return { stores: [first, ...rest].flatMap((result) => result.data), perPage: first.meta.per_page };
}

/** A store is in a category when it sells a product in it or in one of its children. */
async function sellsIn(store: StoreCard, category: CategoryTree): Promise<boolean> {
  const slugs = [category.slug, ...category.children.map((child) => child.slug)];
  const results = await Promise.all(slugs.map((slug) => getStoreProducts(store.slug, { category: slug })));
  return results.some((result) => (result?.meta.total ?? 0) > 0);
}

/*
  GET /stores takes no category, so the filter is worked out from each
  store's products (GET /stores/{slug}/products?category=) and paged here.
  `category` is null for a slug that names no category: nothing matches.
*/
async function storesIn(category: CategoryTree | null, page: number): Promise<Listing> {
  const { stores, perPage } = await everyStore();
  const sells = category ? await Promise.all(stores.map((store) => sellsIn(store, category))) : [];
  const matches = stores.filter((_, index) => sells[index]);
  const lastPage = Math.max(1, Math.ceil(matches.length / perPage));
  const current = Math.min(Math.max(1, page), lastPage);
  return {
    stores: matches.slice((current - 1) * perPage, current * perPage),
    matched: matches.length,
    total: stores.length,
    page: current,
    lastPage,
  };
}

async function allStores(page: number): Promise<Listing> {
  const { data, meta } = await getStores(page);
  return { stores: data, matched: meta.total, total: meta.total, page: meta.current_page, lastPage: meta.last_page };
}

/*
  The /stores directory below its heading: reads ?category= and ?page=
  (the URL is the source of truth), then shows the filter, the store rows,
  pagination, or the empty state when no store is in the category.
*/
export default async function StoresListing({ locale, searchParams }: StoresListingProps) {
  const t = getTranslations(locale, "directory");
  const common = getTranslations(locale, "common").store;
  const query = await searchParams;
  const slug = typeof query.category === "string" && query.category ? query.category : null;
  const page = Number.parseInt(typeof query.page === "string" ? query.page : "1", 10) || 1;

  const categories = await getCategories();
  const category = categories.find((item) => item.slug === slug) ?? null;
  const listing = slug ? await storesIn(category, page) : await allStores(page);

  const status = !slug
    ? formatPlural(common.stores, listing.total, locale)
    : category && listing.matched > 0
      ? formatPlural(t.filter.inCategory, listing.matched, locale, {
          total: listing.total,
          category: isolate(category.name),
        })
      : undefined;

  return (
    <StoreDirectory
      locale={locale}
      stores={listing.stores}
      heading={{ level: 1, title: t.page.title, lede: t.page.lede }}
      filter={<StoresFilter locale={locale} categories={categories} selected={slug} status={status} />}
      empty={<StoresEmpty locale={locale} category={category} />}
      className="pt-14 pb-28 max-sm:pt-10 max-sm:pb-21"
    >
      <StoresPagination locale={locale} category={slug} page={listing.page} lastPage={listing.lastPage} />
    </StoreDirectory>
  );
}
