import PillButton from "@/app/components/global/PillButton";
import PillLink from "@/app/components/global/PillLink";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { ResolvedCartStore } from "@/app/helpers/website/resolveCart";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

export default function CartCheckoutAction({
  group,
  locale,
  signedOut,
  primary,
}: {
  group: ResolvedCartStore;
  locale: Locale;
  signedOut: boolean;
  primary: boolean;
}) {
  const t = useTranslation("cart");
  const checkoutDisabled = !group.canSell || group.hasUnavailableItem;
  return (
    <div className="flex flex-col items-center gap-2 lg:order-3">
      {checkoutDisabled ? (
        <PillButton variant="line" disabled className="w-full">
          {t.checkout}
        </PillButton>
      ) : (
        <PillLink
          href={routes.checkout(locale, group.storeSlug)}
          variant={primary ? "accent" : "line"}
          className="w-full"
        >
          {t.checkout}
        </PillLink>
      )}
      {checkoutDisabled && (
        <p className="text-center text-sm text-night-ink">
          {group.canSell ? t.cannotCheckoutSoldOut : t.cannotCheckoutStore}
        </p>
      )}
      {!checkoutDisabled && signedOut && (
        <p className="text-center text-sm text-dusk-ink">{t.signInFirst}</p>
      )}
    </div>
  );
}
