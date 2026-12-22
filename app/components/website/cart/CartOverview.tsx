"use client";

import Link from "next/link";
import Money from "@/app/components/global/Money";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";
import type { ShopperCartStore } from "@/app/lib/global/shopperCart/shopperCartTypes";
import { cn } from "@/app/lib/global/utils";

type Props = {
  stores: ShopperCartStore[];
  locale: Locale;
  signedOut: boolean;
};

export default function CartOverview({ stores, locale, signedOut }: Props) {
  const t = useTranslation("cart");
  const subtotalCents = stores.reduce((sum, group) => sum + group.subtotalCents, 0);
  const updating = stores.some((group) => group.updating);
  return (
    <section className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-canvas-white px-5 py-3">
      <p aria-busy={updating} className={cn("text-night-ink", updating && "opacity-50")}>
        {richMessage(t.overview, {
          bags: formatPlural(t.bags, stores.length, locale),
          amount: <Money cents={subtotalCents} locale={locale} />,
        })}
      </p>
      {signedOut && (
        <Link
          href={routes.login(locale, routes.cart(locale))}
          className="inline-flex min-h-11 items-center font-semibold text-awning-cobalt underline"
        >
          {t.signInOnce}
        </Link>
      )}
    </section>
  );
}
