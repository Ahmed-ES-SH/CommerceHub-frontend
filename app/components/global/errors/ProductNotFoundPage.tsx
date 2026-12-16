"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import NotFoundPage from "@/app/components/global/errors/NotFoundPage";
import ErrorStreet from "@/app/components/website/shared/ErrorStreet";
import { richMessage } from "@/app/helpers/global/richMessage";
import { storeSlugFromPath } from "@/app/helpers/global/storeSlugFromPath";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { ProductCard } from "@/app/lib/global/catalogTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";
import type { ClosedFrontShop } from "@/app/lib/global/streetFront";

type ProductNotFoundPageProps = {
  locale: Locale;
  /** The shops on the street; the one in the address gives its name. */
  stores: ClosedFrontShop[];
  /** The shops' window products, by store slug. */
  windows?: Record<string, ProductCard[]>;
  /** "Featured this week", or nothing when the products didn't load. */
  featured?: ReactNode;
};

/*
  The page for a product that does not exist, is a draft or is archived
  (build notes 15). The route is a Server Component; this part reads the
  address for the store's name, because a not-found page gets no params. An
  address with no known store falls back to the words for any address.
*/
export default function ProductNotFoundPage({
  locale,
  stores,
  windows,
  featured,
}: ProductNotFoundPageProps) {
  const t = useTranslation("errorPages");
  const pathname = usePathname();
  const slug = storeSlugFromPath(pathname);
  const store = stores.find((candidate) => candidate.slug === slug);
  const storeName = store ? <bdi>{store.name}</bdi> : null;

  const heading = store ? t.productNotFound.title : t.notFound.title;
  const body = store ? richMessage(t.productNotFound.body, { store: storeName }) : t.notFound.body;
  const action = store
    ? {
        label: richMessage(t.productNotFound.visit, { store: storeName }),
        href: routes.store(locale, slug),
      }
    : { label: t.notFound.home, href: routes.home(locale) };

  return (
    <NotFoundPage
      locale={locale}
      heading={heading}
      body={body}
      action={action}
      street={
        <ErrorStreet
          stores={stores}
          windows={windows}
          empty="empty"
          emptyLabel={store ? t.productNotFound.emptyLabel : t.notFound.emptyLabel}
        />
      }
      featured={featured}
    />
  );
}
