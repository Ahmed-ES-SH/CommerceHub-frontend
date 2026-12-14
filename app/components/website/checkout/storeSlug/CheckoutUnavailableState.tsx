"use client";

import type { ReactNode } from "react";
import PillLink from "@/app/components/global/PillLink";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { cn } from "@/app/lib/global/utils";

/**
 * The state of a suspended store (data-model.md, Store.status): its items
 * stay in the cart, but this bag cannot be paid for. The heading is the
 * caller's, because the route's page puts its own in the awning.
 */
export default function CheckoutUnavailableState({
  heading,
  backHref,
}: {
  heading?: ReactNode;
  backHref: string;
}) {
  const t = useTranslation("checkout");
  return (
    <section className="mx-auto max-w-2xl rounded-xl bg-canvas-white p-6 text-center sm:p-10">
      {heading}
      <p className={cn("text-dusk-ink", heading && "mt-3")}>{t.unavailableText}</p>
      <PillLink href={backHref} variant="line" className="mt-6">
        {t.backToCart}
      </PillLink>
    </section>
  );
}
