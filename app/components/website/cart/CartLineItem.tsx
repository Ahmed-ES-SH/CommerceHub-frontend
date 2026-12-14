import Image from "next/image";
import ProductIcon from "@/app/components/global/ProductIcon";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";
import QuantityStepper from "@/app/components/website/shared/QuantityStepper";
import { cn } from "@/app/lib/global/utils";
import type { ResolvedCartLine } from "@/app/helpers/website/resolveCart";
import { MAX_LINE_QTY } from "@/app/lib/global/cartStore";

type Props = {
  line: ResolvedCartLine;
  storeSlug: string;
  locale: Locale;
  disabled: boolean;
  onChange: (quantity: number) => void;
  onRemove: () => void;
};

export default function CartLineItem({
  line,
  storeSlug,
  locale,
  disabled,
  onChange,
  onRemove,
}: Props) {
  const t = useTranslation("cart");
  const productName = <bdi>{line.productName}</bdi>;
  const labels = {
    decrease: formatMessage(t.decreaseQuantity, { product: isolate(line.productName) }),
    increase: formatMessage(t.increaseQuantity, { product: isolate(line.productName) }),
  };

  return (
    <article className={cn(
      "flex flex-wrap items-start gap-3 py-5 first:pt-0 last:pb-0",
      "sm:flex-nowrap sm:items-center sm:gap-5",
    )}>
      {line.image && (
        <Image
          src={line.image.url}
          alt={line.image.alt_text}
          width={112}
          height={112}
          sizes="(max-width: 640px) 96px, 112px"
          className={`size-24 shrink-0 rounded-xl object-cover sm:size-28 ${line.purchasable ? "" : "opacity-50"}`}
        />
      )}
      {!line.image && (
        <div className="grid size-24 shrink-0 place-items-center rounded-xl bg-store-tint text-store-tx sm:size-28">
          <ProductIcon name={line.icon} className="size-16" />
        </div>
      )}
      <div className="min-w-0 flex-1">
        <h3 className="text-title font-semibold text-night-ink" dir="auto">{productName}</h3>
        <p className="mt-1 text-sm text-dusk-ink"><bdi>{line.variantTitle}</bdi></p>
        <p className="mt-1 text-night-ink">
          <bdi dir="ltr">{line.unitPrice}</bdi>
          {line.compareAtPrice && (
            <s className="ms-1 text-dusk-ink"><bdi dir="ltr">{line.compareAtPrice}</bdi></s>
          )}
          <span className="ms-1 text-sm text-dusk-ink">{t.exclTax}</span>
        </p>
        {line.adjustment?.type === "quantity_reduced" && (
          <p className="mt-2 text-sm text-night-ink" role="status">
            {richMessage(t.quantityChanged, { from: line.adjustment.from, to: line.adjustment.to })}
          </p>
        )}
        {!line.purchasable && (
          <p className="mt-2 text-sm text-night-ink">
            {t.notIncluded}
          </p>
        )}
      </div>
      <div className="flex basis-full flex-col items-start gap-2 sm:basis-auto sm:flex-row sm:items-center sm:gap-3">
        <div className="flex w-full items-center justify-between gap-3 sm:w-auto sm:justify-start">
          {line.purchasable ? (
            <QuantityStepper
              value={line.qty}
              limit={Math.min(MAX_LINE_QTY, line.available)}
              locale={locale}
              decreaseLabel={labels.decrease}
              increaseLabel={labels.increase}
              onChange={onChange}
              disabled={disabled}
            />
          ) : (
            <p className="min-h-11 flex items-center font-semibold text-error-brick">{t.soldOut}</p>
          )}
          <p className="w-24 text-end text-title font-bold text-night-ink">
            {line.lineTotal ? <bdi dir="ltr">{line.lineTotal}</bdi> : ""}
          </p>
        </div>
        <button
          type="button"
          id={`cart-remove-${storeSlug}-${line.variantId}`}
          onClick={onRemove}
          className={cn(
            "min-h-11 px-2 font-semibold text-dusk-ink underline underline-offset-2 hover:text-night-ink",
            "self-start",
          )}
        >
          {t.remove}
        </button>
      </div>
    </article>
  );
}
