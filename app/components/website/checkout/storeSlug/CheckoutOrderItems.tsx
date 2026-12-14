import Image from "next/image";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import ProductIcon from "@/app/components/global/ProductIcon";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { isolate } from "@/app/helpers/global/isolate";
import { richMessage } from "@/app/helpers/global/richMessage";
import { storeThemeStyle } from "@/app/helpers/global/storeThemeStyle";
import type { CheckoutData } from "@/app/helpers/website/getCheckoutData";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";

type Props = {
  checkout: CheckoutData;
  locale: Locale;
  editCartHref: string;
  /** The phone's one-line summary, which opens to show the items. */
  compact?: boolean;
  className?: string;
};

/**
 * The items of the bag, with the way back to the cart. The phone shows them
 * inside the summary that opens; the desktop shows them in the receipt panel.
 */
export default function CheckoutOrderItems({
  checkout,
  locale,
  editCartHref,
  compact = false,
  className,
}: Props) {
  const t = useTranslation("checkout");
  const count = formatPlural(t.items, checkout.itemCount, locale);
  const label = formatMessage(t.itemsForStore, { store: isolate(checkout.store.name) });

  const lines = (
    <>
      <ul className="divide-y divide-kerb-line border-b border-kerb-line">
        {checkout.lines.map((line) => (
          <li key={line.variantId} className="flex items-center gap-3 py-4 first:pt-0">
            {line.image ? (
              <Image
                src={line.image.url}
                alt={line.image.alt_text}
                width={64}
                height={64}
                sizes="64px"
                className="size-16 shrink-0 rounded-lg object-cover"
              />
            ) : (
              <div className="grid size-16 shrink-0 place-items-center rounded-lg bg-store-tint text-store-tx">
                <ProductIcon name={line.icon} className="size-10" />
              </div>
            )}
            <div className="min-w-0 flex-1">
              <p className="font-semibold text-night-ink" dir="auto">
                <bdi>{line.productName}</bdi>
              </p>
              <p className="text-sm text-dusk-ink">
                <bdi dir="ltr">{line.qty} × {line.unitPrice}</bdi>
              </p>
            </div>
            <p className="shrink-0 font-semibold text-night-ink">
              {line.lineTotal && <bdi dir="ltr">{line.lineTotal}</bdi>}
            </p>
          </li>
        ))}
      </ul>
      <Link
        href={editCartHref}
        className="inline-flex min-h-12 items-center self-start font-semibold text-awning-cobalt underline underline-offset-4 hover:underline sm:min-h-11"
      >
        {t.editCart}
      </Link>
    </>
  );

  if (compact) {
    return (
      <details
        className={cn("group rounded-xl bg-canvas-white", className)}
        style={storeThemeStyle(checkout.store.theme)}
      >
        <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-4 font-semibold text-night-ink">
          <span>
            {richMessage(t.mobileSummary, {
              items: count,
              total: <bdi dir="ltr">{checkout.totals.total}</bdi>,
            })}
          </span>
          <ChevronDown
            aria-hidden="true"
            className="size-5 shrink-0 transition-transform group-open:rotate-180"
          />
        </summary>
        <div role="group" aria-label={label} className="flex flex-col gap-4 px-4 pb-4">
          {lines}
        </div>
      </details>
    );
  }

  return (
    <div role="group" aria-label={label} className={cn("flex flex-col gap-4", className)}>
      {lines}
    </div>
  );
}
