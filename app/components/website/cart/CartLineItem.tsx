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
  storeName: string;
  locale: Locale;
  disabled: boolean;
  onChange: (quantity: number) => void;
  onRemove: () => void;
};

export default function CartLineItem({
  line,
  storeSlug,
  storeName,
  locale,
  disabled,
  onChange,
  onRemove,
}: Props) {
  const t = useTranslation("cart");
  const labels = {
    decrease: formatMessage(t.decreaseQuantity, { product: isolate(line.productName) }),
    increase: formatMessage(t.increaseQuantity, { product: isolate(line.productName) }),
  };
  const removeLabel = formatMessage(t.removeItem, {
    product: isolate(line.productName),
    store: isolate(storeName),
  });

  return (
    <article className="grid grid-cols-[72px_minmax(0,1fr)] items-start gap-x-3 gap-y-3 py-4 sm:grid-cols-[88px_minmax(0,1fr)_136px_96px] sm:grid-rows-[auto_1fr] sm:gap-x-5 sm:gap-y-1">
      {line.image && (
        <Image
          src={line.image.url}
          alt={line.image.alt_text}
          width={88}
          height={88}
          sizes="(max-width: 640px) 72px, 88px"
          className={cn(
            "col-start-1 row-start-1 size-[72px] shrink-0 rounded-xl object-cover sm:row-span-2 sm:size-[88px]",
            !line.purchasable && "opacity-50",
          )}
        />
      )}
      {!line.image && (
        <div className="col-start-1 row-start-1 grid size-[72px] shrink-0 place-items-center rounded-xl bg-store-tint text-store-tx sm:row-span-2 sm:size-[88px]">
          <ProductIcon name={line.icon} className="size-14" />
        </div>
      )}
      <div className="col-start-2 row-start-1 min-w-0 sm:row-span-2">
        <h3 className="text-title font-semibold text-night-ink"><bdi>{line.productName}</bdi></h3>
        <p className="mt-1 text-sm text-dusk-ink"><bdi>{line.variantTitle}</bdi></p>
        <p className="mt-1 text-night-ink">
          <bdi dir="ltr">{line.unitPrice}</bdi>
          {line.compareAtPrice && (
            <>
              {" "}
              <s className="text-dusk-ink"><bdi dir="ltr">{line.compareAtPrice}</bdi></s>
            </>
          )}
          {" "}
          <span className="whitespace-nowrap text-sm text-dusk-ink">{t.exclTax}</span>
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
      <div className="col-span-2 flex items-center justify-between gap-3 sm:contents">
        {line.purchasable ? (
          <div className="sm:col-start-3 sm:row-start-1">
            <QuantityStepper
              value={line.qty}
              limit={Math.min(MAX_LINE_QTY, line.available)}
              locale={locale}
              decreaseLabel={labels.decrease}
              increaseLabel={labels.increase}
              onChange={onChange}
              disabled={disabled}
            />
          </div>
        ) : (
          <p className="flex min-h-11 items-center px-2 font-semibold text-error-brick sm:col-start-3 sm:row-start-1">
            {t.soldOut}
          </p>
        )}
        <button
          type="button"
          id={`cart-remove-${storeSlug}-${line.variantId}`}
          aria-label={removeLabel}
          onClick={onRemove}
          className={cn(
            "min-h-11 px-2 font-semibold text-dusk-ink underline underline-offset-2 hover:text-night-ink",
            "justify-self-start sm:col-start-3 sm:row-start-2 sm:self-start",
          )}
        >
          {t.remove}
        </button>
        <p className="shrink-0 whitespace-nowrap text-end text-title font-bold text-night-ink tnum sm:col-start-4 sm:row-start-1">
          {line.lineTotal ? <bdi dir="ltr">{line.lineTotal}</bdi> : ""}
        </p>
      </div>
    </article>
  );
}
