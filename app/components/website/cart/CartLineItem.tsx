import Image from "next/image";
import Money from "@/app/components/global/Money";
import ProductIcon from "@/app/components/global/ProductIcon";
import CartLineNote from "@/app/components/website/cart/CartLineNote";
import QuantityStepper from "@/app/components/website/shared/QuantityStepper";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import { cartRemoveButtonId } from "@/app/helpers/website/cartFocus";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { LoweredQuantity } from "@/app/hooks/website/useLoweredQuantities";
import type { CartItem } from "@/app/lib/global/cartTypes";
import type { Locale } from "@/app/lib/global/locales";
import { MAX_LINE_QUANTITY } from "@/app/lib/global/shopperCart/cartLines";
import { cn } from "@/app/lib/global/utils";

type Props = {
  item: CartItem;
  lowered: LoweredQuantity | undefined;
  storeName: string;
  locale: Locale;
  disabled: boolean;
  onChange: (quantity: number) => void;
  onRemove: () => void;
};

export default function CartLineItem({
  item,
  lowered,
  storeName,
  locale,
  disabled,
  onChange,
  onRemove,
}: Props) {
  const t = useTranslation("cart");
  const soldOut = item.available <= 0;
  const wasCents = item.compareAtPriceCents;
  const labels = {
    decrease: formatMessage(t.decreaseQuantity, { product: isolate(item.productName) }),
    increase: formatMessage(t.increaseQuantity, { product: isolate(item.productName) }),
  };
  const removeLabel = formatMessage(t.removeItem, {
    product: isolate(item.productName),
    store: isolate(storeName),
  });

  return (
    <article className="grid grid-cols-[72px_minmax(0,1fr)] items-start gap-x-3 gap-y-3 py-4 sm:grid-cols-[88px_minmax(0,1fr)_136px_96px] sm:grid-rows-[auto_1fr] sm:gap-x-5 sm:gap-y-1">
      {item.image && (
        <Image
          src={item.image.url}
          alt={item.image.alt_text}
          width={88}
          height={88}
          sizes="(max-width: 640px) 72px, 88px"
          className={cn(
            "col-start-1 row-start-1 size-[72px] shrink-0 rounded-xl object-cover sm:row-span-2 sm:size-[88px]",
            soldOut && "opacity-50",
          )}
        />
      )}
      {!item.image && (
        <div className="col-start-1 row-start-1 grid size-[72px] shrink-0 place-items-center rounded-xl bg-store-tint text-store-tx sm:row-span-2 sm:size-[88px]">
          <ProductIcon name={item.icon} className="size-14" />
        </div>
      )}
      <div className="col-start-2 row-start-1 min-w-0 sm:row-span-2">
        <h3 className="text-title font-semibold text-night-ink"><bdi>{item.productName}</bdi></h3>
        {item.variantTitle && (
          <p className="mt-1 text-sm text-dusk-ink"><bdi>{item.variantTitle}</bdi></p>
        )}
        <p className="mt-1 text-night-ink">
          <Money cents={item.unitPriceCents} locale={locale} />
          {wasCents !== null && wasCents > item.unitPriceCents && (
            <>
              {" "}
              <s className="text-dusk-ink"><Money cents={wasCents} locale={locale} /></s>
            </>
          )}
          {" "}
          <span className="whitespace-nowrap text-sm text-dusk-ink">{t.exclTax}</span>
        </p>
        <CartLineNote item={item} lowered={lowered} />
      </div>
      <div className="col-span-2 flex items-center justify-between gap-3 sm:contents">
        {soldOut ? (
          <p className="flex min-h-11 items-center px-2 font-semibold text-error-brick sm:col-start-3 sm:row-start-1">
            {t.soldOut}
          </p>
        ) : (
          <div className="sm:col-start-3 sm:row-start-1">
            <QuantityStepper
              value={item.quantity}
              limit={Math.min(MAX_LINE_QUANTITY, item.available)}
              locale={locale}
              decreaseLabel={labels.decrease}
              increaseLabel={labels.increase}
              onChange={onChange}
              disabled={disabled}
            />
          </div>
        )}
        <button
          type="button"
          id={cartRemoveButtonId(item.variantId)}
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
          {!soldOut && <Money cents={item.unitPriceCents * item.quantity} locale={locale} />}
        </p>
      </div>
    </article>
  );
}
