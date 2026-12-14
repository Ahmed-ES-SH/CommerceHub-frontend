"use client";

import type { ReactNode } from "react";
import NotFoundPage from "@/app/components/global/errors/NotFoundPage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

type NotFoundAddressPageProps = {
  locale: Locale;
  /** The street, built by the route: the shopfronts live in the website area. */
  street: ReactNode;
  /** "Featured this week", or nothing when the products didn't load. */
  featured?: ReactNode;
};

/*
  The page for an address that matches nothing (build notes 15). The other
  two cases, a wrong store and a wrong product, keep their own words and
  stand on the same layout.
*/
export default function NotFoundAddressPage({ locale, street, featured }: NotFoundAddressPageProps) {
  const t = useTranslation("errorPages");

  return (
    <NotFoundPage
      locale={locale}
      heading={t.notFound.title}
      body={t.notFound.body}
      action={{ label: t.notFound.home, href: routes.home(locale) }}
      street={street}
      featured={featured}
    />
  );
}
