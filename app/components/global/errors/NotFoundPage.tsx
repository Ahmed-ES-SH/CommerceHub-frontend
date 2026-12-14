"use client";

import type { ReactNode } from "react";
import ErrorPageLayout from "@/app/components/global/errors/ErrorPageLayout";
import ErrorPageLookingFor from "@/app/components/global/errors/ErrorPageLookingFor";
import ErrorPageSearch from "@/app/components/global/errors/ErrorPageSearch";
import PillLink from "@/app/components/global/PillLink";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

type NotFoundPageProps = {
  locale: Locale;
  /** The headline in the awning. */
  heading: string;
  /** The line under the headline; it may carry a store name. */
  body: ReactNode;
  /** The pill under the search field. */
  action: { label: ReactNode; href: string };
  /** The street: the fronts and the empty space. */
  street: ReactNode;
  /** "Featured this week", or nothing when the products didn't load. */
  featured?: ReactNode;
};

/*
  Page not found (build notes 15): the awning with the headline, the search
  and the way home, the street with its empty space, and the dark panel.
  The three cases (any address, a wrong store, a wrong product) change the
  headline, the line under it and the words in the empty space.
*/
export default function NotFoundPage({
  locale,
  heading,
  body,
  action,
  street,
  featured,
}: NotFoundPageProps) {
  const t = useTranslation("errorPages");

  return (
    <ErrorPageLayout
      heading={heading}
      body={body}
      actions={
        <>
          <ErrorPageSearch
            action={routes.search(locale)}
            label={t.search.label}
            placeholder={t.search.placeholder}
            submit={t.search.submit}
          />
          <PillLink
            href={action.href}
            className="h-11 border-canvas-white text-canvas-white hover:bg-canvas-white hover:text-night-ink"
          >
            {action.label}
          </PillLink>
        </>
      }
      street={street}
      featured={featured}
      lookingFor={
        <ErrorPageLookingFor
          locale={locale}
          title={t.lookingFor.title}
          order={{ title: t.lookingFor.orderTitle, body: t.lookingFor.orderBody }}
          cart={{ title: t.lookingFor.cartTitle, body: t.lookingFor.cartBody, action: t.lookingFor.cartAction }}
        />
      }
    />
  );
}
