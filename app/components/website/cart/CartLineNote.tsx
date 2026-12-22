import { formatMessage } from "@/app/helpers/global/formatMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { LoweredQuantity } from "@/app/hooks/website/useLoweredQuantities";
import type { CartItem } from "@/app/lib/global/cartTypes";
import { MAX_LINE_QUANTITY } from "@/app/lib/global/shopperCart/cartLines";

type Props = {
  item: CartItem;
  lowered: LoweredQuantity | undefined;
};

/** What the shopper has to know about the quantity of a line. */
export default function CartLineNote({ item, lowered }: Props) {
  const t = useTranslation("cart");
  if (item.available <= 0) {
    return <p className="mt-2 text-sm text-night-ink">{t.notIncluded}</p>;
  }

  let note: string | null = null;
  if (item.available < item.quantity) {
    // Also what stays when the lower quantity couldn't be saved.
    note = formatMessage(t.onlyLeft, { available: item.available });
  } else if (lowered) {
    note = formatMessage(t.quantityChanged, lowered);
  } else if (item.quantity >= MAX_LINE_QUANTITY && item.available > MAX_LINE_QUANTITY) {
    note = t.quantityLimit;
  }
  if (!note) return null;
  return <p className="mt-2 text-sm text-night-ink" role="status">{note}</p>;
}
