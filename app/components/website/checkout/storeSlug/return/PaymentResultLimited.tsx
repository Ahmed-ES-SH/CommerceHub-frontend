"use client";

import PillLink from "@/app/components/global/PillLink";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { PaymentResult } from "@/app/helpers/website/getPaymentResult";
import type { Locale } from "@/app/lib/global/locales";
import type { Session } from "@/app/lib/global/sessionStore";
import { routes } from "@/app/lib/global/routes";
import { PAYMENT_OUTCOME_ICONS } from "@/app/lib/website/paymentOutcomeIcons";

type Props = {
  locale: Locale;
  paymentResult: PaymentResult;
  session: Session["status"];
};

/** What anyone with the address may know: the payment's status and the order number. */
export default function PaymentResultLimited({ locale, paymentResult, session }: Props) {
  const t = useTranslation("paymentResult");
  const { outcome, orderNumber, storeSlug } = paymentResult;
  const Icon = PAYMENT_OUTCOME_ICONS[outcome];
  const title = t.states[outcome].title;

  return (
    <div className="site-wrap py-12">
      <div className="sr-only" role="status" aria-live="polite">
        {title}
      </div>
      <section className="mx-auto flex max-w-xl flex-col items-center gap-4 rounded-2xl bg-canvas-white p-6 text-center sm:p-8">
        <span
          aria-hidden="true"
          className="grid size-12 place-items-center rounded-full bg-marigold text-night-ink"
        >
          <Icon className="size-6" />
        </span>
        <h1 className="text-tool-title">{title}</h1>
        <p className="text-dusk-ink">
          {t.orderNumber}{" "}
          <bdi dir="ltr" className="tnum font-semibold text-night-ink">
            {orderNumber}
          </bdi>
        </p>
        {session === "signedOut" && (
          <>
            <p className="text-dusk-ink">{t.limitedSignIn}</p>
            <PillLink
              href={routes.login(locale, routes.paymentResult(locale, storeSlug, orderNumber))}
              variant="accent"
              className="min-h-12"
            >
              {t.signIn}
            </PillLink>
          </>
        )}
        {session === "signedIn" && (
          <>
            <p className="text-dusk-ink">{t.limitedOther}</p>
            <PillLink href={routes.home(locale)} variant="line" className="min-h-12">
              {t.keepShopping}
            </PillLink>
          </>
        )}
      </section>
    </div>
  );
}
