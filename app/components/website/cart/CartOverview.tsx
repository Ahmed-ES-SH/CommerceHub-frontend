"use client";

import Link from "next/link";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

type Props = {
  bagCount: number;
  amount: string;
  locale: Locale;
  signedOut: boolean;
};

export default function CartOverview({ bagCount, amount, locale, signedOut }: Props) {
  const t = useTranslation("cart");
  return (
    <section className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-canvas-white px-5 py-3">
      <p className="text-night-ink">
        {richMessage(t.overview, {
          bags: formatPlural(t.bags, bagCount, locale),
          amount: <bdi dir="ltr">{amount}</bdi>,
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
